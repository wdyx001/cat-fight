import{t as e}from"./cjs-BX0Qwtrs.js";var t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,k=1029,ee=1030,te=1031,ne=1033,A=33776,re=33777,ie=33778,ae=33779,oe=35840,se=35841,ce=35842,le=35843,ue=36196,de=37492,fe=37496,pe=37808,me=37809,he=37810,ge=37811,_e=37812,et=37813,tt=37814,j=37815,nt=37816,rt=37817,it=37818,M=37819,at=37820,N=37821,ot=36492,st=36494,ct=36495,lt=36283,ut=36284,dt=36285,ft=36286,pt=2300,mt=2301,ht=2302,gt=2400,_t=2401,en=2402,tn=3200,nn=3201,rn=`srgb`,an=`srgb-linear`,on=`linear`,sn=`srgb`,cn=7680,ln=35044,un=2e3,dn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},fn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),pn=Math.PI/180,mn=180/Math.PI;function hn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(fn[e&255]+fn[e>>8&255]+fn[e>>16&255]+fn[e>>24&255]+`-`+fn[t&255]+fn[t>>8&255]+`-`+fn[t>>16&15|64]+fn[t>>24&255]+`-`+fn[n&63|128]+fn[n>>8&255]+`-`+fn[n>>16&255]+fn[n>>24&255]+fn[r&255]+fn[r>>8&255]+fn[r>>16&255]+fn[r>>24&255]).toLowerCase()}function gn(e,t,n){return Math.max(t,Math.min(n,e))}function _n(e,t){return(e%t+t)%t}function er(e,t,n){return(1-n)*e+n*t}function tr(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function nr(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var P=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gn(this.x,e.x,t.x),this.y=gn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gn(this.x,e,t),this.y=gn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0)e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;else if(o===1)e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;else{if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ar.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ar.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gn(this.x,e.x,t.x),this.y=gn(this.y,e.y,t.y),this.z=gn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gn(this.x,e,t),this.y=gn(this.y,e,t),this.z=gn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ir.copy(this).projectOnVector(e),this.sub(ir)}reflect(e){return this.sub(ir.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ir=new F,ar=new rr,I=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(or.makeScale(e,t)),this}rotate(e){return this.premultiply(or.makeRotation(-e)),this}translate(e,t){return this.premultiply(or.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},or=new I;function sr(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function cr(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function lr(){let e=cr(`canvas`);return e.style.display=`block`,e}var ur={};function dr(e){e in ur||(ur[e]=!0,console.warn(e))}function fr(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var pr=new I().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mr=new I().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),hr=function(){let e={enabled:!0,workingColorSpace:an,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=gr(e.r),e.g=gr(e.g),e.b=gr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=_r(e.r),e.g=_r(e.g),e.b=_r(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?on:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return dr(`THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return dr(`THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[an]:{primaries:t,whitePoint:r,transfer:on,toXYZ:pr,fromXYZ:mr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:r,transfer:sn,toXYZ:pr,fromXYZ:mr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),e}();function gr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function _r(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ei,ti=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ei===void 0&&(ei=cr(`canvas`)),ei.width=e.width,ei.height=e.height;let t=ei.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ei}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=cr(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=gr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(gr(t[e]/255)*255):t[e]=gr(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ni=0,ri=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ni++}),this.uuid=hn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ii(r[t].image)):e.push(ii(r[t]))}else e=ii(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ii(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ti.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var ai=0,oi=new F,si=class e extends dn{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ai++}),this.uuid=hn(),this.name=``,this.source=new ri(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new P(0,0),this.repeat=new P(1,1),this.center=new P(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new I,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(oi).x}get height(){return this.source.getSize(oi).y}get depth(){return this.source.getSize(oi).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};si.DEFAULT_IMAGE=null,si.DEFAULT_MAPPING=300,si.DEFAULT_ANISOTROPY=1;var ci=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gn(this.x,e.x,t.x),this.y=gn(this.y,e.y,t.y),this.z=gn(this.z,e.z,t.z),this.w=gn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gn(this.x,e,t),this.y=gn(this.y,e,t),this.z=gn(this.z,e,t),this.w=gn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},li=class extends dn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ci(0,0,e,t),this.scissorTest=!1,this.viewport=new ci(0,0,e,t);let r=new si({width:e,height:t,depth:n.depth});this.textures=[];let i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ri(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},ui=class extends li{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},di=class extends si{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},fi=class extends si{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pi=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,hi):hi.fromBufferAttribute(r,t),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),gi.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),gi.copy(e.boundingBox)),gi.applyMatrix4(e.matrixWorld),this.union(gi)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(aa),oa.subVectors(this.max,aa),_i.subVectors(e.a,aa),ea.subVectors(e.b,aa),ta.subVectors(e.c,aa),na.subVectors(ea,_i),ra.subVectors(ta,ea),ia.subVectors(_i,ta);let t=[0,-na.z,na.y,0,-ra.z,ra.y,0,-ia.z,ia.y,na.z,0,-na.x,ra.z,0,-ra.x,ia.z,0,-ia.x,-na.y,na.x,0,-ra.y,ra.x,0,-ia.y,ia.x,0];return!la(t,_i,ea,ta,oa)||(t=[1,0,0,0,1,0,0,0,1],!la(t,_i,ea,ta,oa))?!1:(sa.crossVectors(na,ra),t=[sa.x,sa.y,sa.z],la(t,_i,ea,ta,oa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mi=[new F,new F,new F,new F,new F,new F,new F,new F],hi=new F,gi=new pi,_i=new F,ea=new F,ta=new F,na=new F,ra=new F,ia=new F,aa=new F,oa=new F,sa=new F,ca=new F;function la(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ca.fromArray(e,a);let o=i.x*Math.abs(ca.x)+i.y*Math.abs(ca.y)+i.z*Math.abs(ca.z),s=t.dot(ca),c=n.dot(ca),l=r.dot(ca);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ua=new pi,da=new F,fa=new F,pa=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ua.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;da.subVectors(e,this.center);let t=da.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(da,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(da.copy(e.center).add(fa)),this.expandByPoint(da.copy(e.center).sub(fa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ma=new F,ha=new F,ga=new F,_a=new F,eo=new F,to=new F,no=new F,ro=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ma)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ma.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ma.copy(this.origin).addScaledVector(this.direction,t),ma.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ha.copy(e).add(t).multiplyScalar(.5),ga.copy(t).sub(e).normalize(),_a.copy(this.origin).sub(ha);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ga),o=_a.dot(this.direction),s=-_a.dot(ga),c=_a.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ha).addScaledVector(ga,d),f}intersectSphere(e,t){ma.subVectors(e.center,this.origin);let n=ma.dot(this.direction),r=ma.dot(ma)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ma)!==null}intersectTriangle(e,t,n,r,i){eo.subVectors(t,e),to.subVectors(n,e),no.crossVectors(eo,to);let a=this.direction.dot(no),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;_a.subVectors(this.origin,e);let s=o*this.direction.dot(to.crossVectors(_a,to));if(s<0)return null;let c=o*this.direction.dot(eo.cross(_a));if(c<0||s+c>a)return null;let l=-o*_a.dot(no);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},io=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/ao.setFromMatrixColumn(e,0).length(),i=1/ao.setFromMatrixColumn(e,1).length(),a=1/ao.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(so,e,co)}lookAt(e,t,n){let r=this.elements;return fo.subVectors(e,t),fo.lengthSq()===0&&(fo.z=1),fo.normalize(),lo.crossVectors(n,fo),lo.lengthSq()===0&&(Math.abs(n.z)===1?fo.x+=1e-4:fo.z+=1e-4,fo.normalize(),lo.crossVectors(n,fo)),lo.normalize(),uo.crossVectors(fo,lo),r[0]=lo.x,r[4]=uo.x,r[8]=fo.x,r[1]=lo.y,r[5]=uo.y,r[9]=fo.y,r[2]=lo.z,r[6]=uo.z,r[10]=fo.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],ee=r[6],te=r[10],ne=r[14],A=r[3],re=r[7],ie=r[11],ae=r[15];return i[0]=a*x+o*T+s*k+c*A,i[4]=a*S+o*E+s*ee+c*re,i[8]=a*C+o*D+s*te+c*ie,i[12]=a*w+o*O+s*ne+c*ae,i[1]=l*x+u*T+d*k+f*A,i[5]=l*S+u*E+d*ee+f*re,i[9]=l*C+u*D+d*te+f*ie,i[13]=l*w+u*O+d*ne+f*ae,i[2]=p*x+m*T+h*k+g*A,i[6]=p*S+m*E+h*ee+g*re,i[10]=p*C+m*D+h*te+g*ie,i[14]=p*w+m*O+h*ne+g*ae,i[3]=_*x+v*T+y*k+b*A,i[7]=_*S+v*E+y*ee+b*re,i[11]=_*C+v*D+y*te+b*ie,i[15]=_*w+v*O+y*ne+b*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=ao.set(r[0],r[1],r[2]).length(),a=ao.set(r[4],r[5],r[6]).length(),o=ao.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],oo.copy(this);let s=1/i,c=1/a,l=1/o;return oo.elements[0]*=s,oo.elements[1]*=s,oo.elements[2]*=s,oo.elements[4]*=c,oo.elements[5]*=c,oo.elements[6]*=c,oo.elements[8]*=l,oo.elements[9]*=l,oo.elements[10]*=l,t.setFromRotationMatrix(oo),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=un,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=un,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ao=new F,oo=new io,so=new F(0,0,0),co=new F(1,1,1),lo=new F,uo=new F,fo=new F,po=new io,mo=new rr,ho=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(gn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-gn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(gn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-gn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(gn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-gn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return po.makeRotationFromQuaternion(e),this.setFromRotationMatrix(po,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mo.setFromEuler(this),this.setFromQuaternion(mo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ho.DEFAULT_ORDER=`XYZ`;var go=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},_o=0,es=new F,ts=new rr,ns=new io,rs=new F,is=new F,as=new F,os=new rr,ss=new F(1,0,0),cs=new F(0,1,0),ls=new F(0,0,1),us={type:`added`},ds={type:`removed`},fs={type:`childadded`,child:null},ps={type:`childremoved`,child:null},ms=class e extends dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_o++}),this.uuid=hn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new F,n=new ho,r=new rr,i=new F(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new io},normalMatrix:{value:new I}}),this.matrix=new io,this.matrixWorld=new io,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.multiply(ts),this}rotateOnWorldAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.premultiply(ts),this}rotateX(e){return this.rotateOnAxis(ss,e)}rotateY(e){return this.rotateOnAxis(cs,e)}rotateZ(e){return this.rotateOnAxis(ls,e)}translateOnAxis(e,t){return es.copy(e).applyQuaternion(this.quaternion),this.position.add(es.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ss,e)}translateY(e){return this.translateOnAxis(cs,e)}translateZ(e){return this.translateOnAxis(ls,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?rs.copy(e):rs.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(is,rs,this.up):ns.lookAt(rs,is,this.up),this.quaternion.setFromRotationMatrix(ns),r&&(ns.extractRotation(r.matrixWorld),ts.setFromRotationMatrix(ns),this.quaternion.premultiply(ts.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(us),fs.child=e,this.dispatchEvent(fs),fs.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ds),ps.child=e,this.dispatchEvent(ps),ps.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ns.multiply(e.parent.matrixWorld)),e.applyMatrix4(ns),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(us),fs.child=e,this.dispatchEvent(fs),fs.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,e,as),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,os,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};ms.DEFAULT_UP=new F(0,1,0),ms.DEFAULT_MATRIX_AUTO_UPDATE=!0,ms.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hs=new F,gs=new F,_s=new F,ec=new F,tc=new F,nc=new F,rc=new F,ic=new F,ac=new F,oc=new F,sc=new ci,cc=new ci,lc=new ci,uc=class e{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),hs.subVectors(e,t),r.cross(hs);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){hs.subVectors(r,t),gs.subVectors(n,t),_s.subVectors(e,t);let a=hs.dot(hs),o=hs.dot(gs),s=hs.dot(_s),c=gs.dot(gs),l=gs.dot(_s),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ec)!==null&&ec.x>=0&&ec.y>=0&&ec.x+ec.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ec)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ec.x),s.addScaledVector(a,ec.y),s.addScaledVector(o,ec.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return sc.setScalar(0),cc.setScalar(0),lc.setScalar(0),sc.fromBufferAttribute(e,t),cc.fromBufferAttribute(e,n),lc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(sc,i.x),a.addScaledVector(cc,i.y),a.addScaledVector(lc,i.z),a}static isFrontFacing(e,t,n,r){return hs.subVectors(n,t),gs.subVectors(e,t),hs.cross(gs).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hs.subVectors(this.c,this.b),gs.subVectors(this.a,this.b),hs.cross(gs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;tc.subVectors(r,n),nc.subVectors(i,n),ic.subVectors(e,n);let s=tc.dot(ic),c=nc.dot(ic);if(s<=0&&c<=0)return t.copy(n);ac.subVectors(e,r);let l=tc.dot(ac),u=nc.dot(ac);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(tc,a);oc.subVectors(e,i);let f=tc.dot(oc),p=nc.dot(oc);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(nc,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return rc.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(rc,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(tc,a).addScaledVector(nc,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},dc={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},fc={h:0,s:0,l:0},pc={h:0,s:0,l:0};function mc(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var L=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,hr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=hr.workingColorSpace){return this.r=e,this.g=t,this.b=n,hr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=hr.workingColorSpace){if(e=_n(e,1),t=gn(t,0,1),n=gn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=mc(i,r,e+1/3),this.g=mc(i,r,e),this.b=mc(i,r,e-1/3)}return hr.colorSpaceToWorking(this,r),this}setStyle(e,t=rn){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=dc[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}copyLinearToSRGB(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return hr.workingToColorSpace(hc.copy(this),e),Math.round(gn(hc.r*255,0,255))*65536+Math.round(gn(hc.g*255,0,255))*256+Math.round(gn(hc.b*255,0,255))}getHexString(e=rn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=hr.workingColorSpace){hr.workingToColorSpace(hc.copy(this),t);let n=hc.r,r=hc.g,i=hc.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=hr.workingColorSpace){return hr.workingToColorSpace(hc.copy(this),t),e.r=hc.r,e.g=hc.g,e.b=hc.b,e}getStyle(e=rn){hr.workingToColorSpace(hc.copy(this),e);let t=hc.r,n=hc.g,r=hc.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(fc),this.setHSL(fc.h+e,fc.s+t,fc.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fc),e.getHSL(pc);let n=er(fc.h,pc.h,t),r=er(fc.s,pc.s,t),i=er(fc.l,pc.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hc=new L;L.NAMES=dc;var gc=0,_c=class extends dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gc++}),this.uuid=hn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new L(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cn,this.stencilZFail=cn,this.stencilZPass=cn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},el=class extends _c{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new L(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ho,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tl=new F,nl=new P,rl=0,il=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rl++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ln,this.updateRanges=[],this.gpuType=g,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nl.fromBufferAttribute(this,t),nl.applyMatrix3(e),this.setXY(t,nl.x,nl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tl.fromBufferAttribute(this,t),tl.applyMatrix3(e),this.setXYZ(t,tl.x,tl.y,tl.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tl.fromBufferAttribute(this,t),tl.applyMatrix4(e),this.setXYZ(t,tl.x,tl.y,tl.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tl.fromBufferAttribute(this,t),tl.applyNormalMatrix(e),this.setXYZ(t,tl.x,tl.y,tl.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tl.fromBufferAttribute(this,t),tl.transformDirection(e),this.setXYZ(t,tl.x,tl.y,tl.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=tr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nr(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=tr(t,this.array)),t}setX(e,t){return this.normalized&&(t=nr(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=tr(t,this.array)),t}setY(e,t){return this.normalized&&(t=nr(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=tr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nr(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=tr(t,this.array)),t}setW(e,t){return this.normalized&&(t=nr(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=nr(t,this.array),n=nr(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=nr(t,this.array),n=nr(n,this.array),r=nr(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=nr(t,this.array),n=nr(n,this.array),r=nr(r,this.array),i=nr(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},al=class extends il{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ol=class extends il{constructor(e,t,n){super(new Uint32Array(e),t,n)}},sl=class extends il{constructor(e,t,n){super(new Float32Array(e),t,n)}},cl=0,ll=new io,ul=new ms,dl=new F,fl=new pi,pl=new pi,ml=new F,hl=class e extends dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cl++}),this.uuid=hn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(sr(e)?ol:al)(e,1):e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new I().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ll.makeRotationFromQuaternion(e),this.applyMatrix4(ll),this}rotateX(e){return ll.makeRotationX(e),this.applyMatrix4(ll),this}rotateY(e){return ll.makeRotationY(e),this.applyMatrix4(ll),this}rotateZ(e){return ll.makeRotationZ(e),this.applyMatrix4(ll),this}translate(e,t,n){return ll.makeTranslation(e,t,n),this.applyMatrix4(ll),this}scale(e,t,n){return ll.makeScale(e,t,n),this.applyMatrix4(ll),this}lookAt(e){return ul.lookAt(e),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dl).negate(),this.translate(dl.x,dl.y,dl.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new sl(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn(`THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fl.setFromBufferAttribute(n),this.morphTargetsRelative?(ml.addVectors(this.boundingBox.min,fl.min),this.boundingBox.expandByPoint(ml),ml.addVectors(this.boundingBox.max,fl.max),this.boundingBox.expandByPoint(ml)):(this.boundingBox.expandByPoint(fl.min),this.boundingBox.expandByPoint(fl.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new F,1/0);else if(e){let n=this.boundingSphere.center;if(fl.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];pl.setFromBufferAttribute(n),this.morphTargetsRelative?(ml.addVectors(fl.min,pl.min),fl.expandByPoint(ml),ml.addVectors(fl.max,pl.max),fl.expandByPoint(ml)):(fl.expandByPoint(pl.min),fl.expandByPoint(pl.max))}fl.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ml.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ml));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ml.fromBufferAttribute(a,t),o&&(dl.fromBufferAttribute(e,t),ml.add(dl)),r=Math.max(r,n.distanceToSquared(ml))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new il(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new F,s[e]=new F;let c=new F,l=new F,u=new F,d=new P,f=new P,p=new P,m=new F,h=new F;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new F,y=new F,b=new F,x=new F;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new il(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new F,i=new F,a=new F,o=new F,s=new F,c=new F,l=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ml.fromBufferAttribute(e,t),ml.normalize(),e.setXYZ(t,ml.x,ml.y,ml.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new il(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},gl=new io,_l=new ro,eu=new pa,tu=new F,nu=new F,ru=new F,iu=new F,au=new F,ou=new F,su=new F,cu=new F,R=class extends ms{constructor(e=new hl,t=new el){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ou.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(au.fromBufferAttribute(s,e),a?ou.addScaledVector(au,r):ou.addScaledVector(au.sub(t),r))}t.add(ou)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),eu.copy(n.boundingSphere),eu.applyMatrix4(i),_l.copy(e.ray).recast(e.near),eu.containsPoint(_l.origin)===!1&&(_l.intersectSphere(eu,tu)===null||_l.origin.distanceToSquared(tu)>(e.far-e.near)**2)||(gl.copy(i).invert(),_l.copy(e.ray).applyMatrix4(gl),(n.boundingBox===null||_l.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,_l)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=uu(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=uu(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=uu(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=uu(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function lu(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;cu.copy(s),cu.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(cu);return c<n.near||c>n.far?null:{distance:c,point:cu.clone(),object:e}}function uu(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,nu),e.getVertexPosition(c,ru),e.getVertexPosition(l,iu);let u=lu(e,t,n,r,nu,ru,iu,su);if(u){let e=new F;uc.getBarycoord(su,nu,ru,iu,e),i&&(u.uv=uc.getInterpolatedAttribute(i,s,c,l,e,new P)),a&&(u.uv1=uc.getInterpolatedAttribute(a,s,c,l,e,new P)),o&&(u.normal=uc.getInterpolatedAttribute(o,s,c,l,e,new F),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new F,materialIndex:0};uc.getNormal(nu,ru,iu,t.normal),u.face=t,u.barycoord=e}return u}var z=class e extends hl{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new sl(c,3)),this.setAttribute(`normal`,new sl(l,3)),this.setAttribute(`uv`,new sl(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new F;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function du(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function fu(e){let t={};for(let n=0;n<e.length;n++){let r=du(e[n]);for(let e in r)t[e]=r[e]}return t}function pu(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function mu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:hr.workingColorSpace}var hu={clone:du,merge:fu},gu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_u=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ed=class extends _c{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gu,this.fragmentShader=_u,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=du(e.uniforms),this.uniformsGroups=pu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},td=class extends ms{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new io,this.projectionMatrix=new io,this.projectionMatrixInverse=new io,this.coordinateSystem=un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},nd=new F,rd=new P,id=new P,ad=class extends td{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mn*2*Math.atan(Math.tan(pn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){nd.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(nd.x,nd.y).multiplyScalar(-e/nd.z),nd.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(nd.x,nd.y).multiplyScalar(-e/nd.z)}getViewSize(e,t){return this.getViewBounds(e,rd,id),t.subVectors(id,rd)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},od=-90,sd=1,cd=class extends ms{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ad(od,sd,e,t);r.layers=this.layers,this.add(r);let i=new ad(od,sd,e,t);i.layers=this.layers,this.add(i);let a=new ad(od,sd,e,t);a.layers=this.layers,this.add(a);let o=new ad(od,sd,e,t);o.layers=this.layers,this.add(o);let s=new ad(od,sd,e,t);s.layers=this.layers,this.add(s);let c=new ad(od,sd,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ld=class extends si{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ud=class extends ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ld(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new z(5,5,5),i=new ed({name:`CubemapFromEquirect`,uniforms:du(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new R(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new cd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},B=class extends ms{constructor(){super(),this.isGroup=!0,this.type=`Group`}},dd={type:`move`},fd=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new B,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new B,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new B,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1);o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dd)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new B;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pd=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new L(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},md=class extends ms{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ho,this.environmentIntensity=1,this.environmentRotation=new ho,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},hd=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ln,this.updateRanges=[],this.version=0,this.uuid=hn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},gd=new F,_d=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)gd.fromBufferAttribute(this,t),gd.applyMatrix4(e),this.setXYZ(t,gd.x,gd.y,gd.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gd.fromBufferAttribute(this,t),gd.applyNormalMatrix(e),this.setXYZ(t,gd.x,gd.y,gd.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gd.fromBufferAttribute(this,t),gd.transformDirection(e),this.setXYZ(t,gd.x,gd.y,gd.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=tr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nr(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=nr(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=nr(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=nr(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=nr(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=tr(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=tr(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=tr(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=tr(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=nr(t,this.array),n=nr(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=nr(t,this.array),n=nr(n,this.array),r=nr(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=nr(t,this.array),n=nr(n,this.array),r=nr(r,this.array),i=nr(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){console.log(`THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new il(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log(`THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ef=class extends _c{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new L(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tf,nf=new F,rf=new F,af=new F,of=new P,sf=new P,cf=new io,lf=new F,uf=new F,df=new F,ff=new P,pf=new P,mf=new P,hf=class extends ms{constructor(e=new ef){if(super(),this.isSprite=!0,this.type=`Sprite`,tf===void 0){tf=new hl;let e=new hd(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);tf.setIndex([0,1,2,0,2,3]),tf.setAttribute(`position`,new _d(e,3,0,!1)),tf.setAttribute(`uv`,new _d(e,2,3,!1))}this.geometry=tf,this.material=e,this.center=new P(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error(`THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),rf.setFromMatrixScale(this.matrixWorld),cf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),af.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rf.multiplyScalar(-af.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;gf(lf.set(-.5,-.5,0),af,a,rf,r,i),gf(uf.set(.5,-.5,0),af,a,rf,r,i),gf(df.set(.5,.5,0),af,a,rf,r,i),ff.set(0,0),pf.set(1,0),mf.set(1,1);let o=e.ray.intersectTriangle(lf,uf,df,!1,nf);if(o===null&&(gf(uf.set(-.5,.5,0),af,a,rf,r,i),pf.set(0,1),(o=e.ray.intersectTriangle(lf,df,uf,!1,nf))===null))return;let s=e.ray.origin.distanceTo(nf);s<e.near||s>e.far||t.push({distance:s,point:nf.clone(),uv:uc.getInterpolation(nf,lf,uf,df,ff,pf,mf,new P),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function gf(e,t,n,r,i,a){of.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?sf.copy(of):(sf.x=a*of.x-i*of.y,sf.y=i*of.x+a*of.y),e.copy(t),e.x+=sf.x,e.y+=sf.y,e.applyMatrix4(cf)}var _f=class extends si{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ep=class extends il{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},tp=new io,np=new io,rp=[],ip=new pi,ap=new io,op=new R,sp=new pa,cp=class extends R{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ep(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ap)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tp),ip.copy(e.boundingBox).applyMatrix4(tp),this.boundingBox.union(ip)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tp),sp.copy(e.boundingSphere).applyMatrix4(tp),this.boundingSphere.union(sp)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(op.geometry=this.geometry,op.material=this.material,op.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sp.copy(this.boundingSphere),sp.applyMatrix4(n),e.ray.intersectsSphere(sp)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,tp),np.multiplyMatrices(n,tp),op.matrixWorld=np,op.raycast(e,rp);for(let e=0,n=rp.length;e<n;e++){let n=rp[e];n.instanceId=i,n.object=this,t.push(n)}rp.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ep(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new _f(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;i[s]=o,i.set(n,s+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},lp=new F,up=new F,dp=new I,fp=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=lp.subVectors(n,t).cross(up.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(lp),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||dp.getNormalMatrix(e),r=this.coplanarPoint(lp).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},pp=new pa,mp=new P(.5,.5),hp=new F,gp=class{constructor(e=new fp,t=new fp,n=new fp,r=new fp,i=new fp,a=new fp){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=un,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pp.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pp.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pp)}intersectsSprite(e){return pp.center.set(0,0,0),pp.radius=.7071067811865476+mp.distanceTo(e.center),pp.applyMatrix4(e.matrixWorld),this.intersectsSphere(pp)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(hp.x=r.normal.x>0?e.max.x:e.min.x,hp.y=r.normal.y>0?e.max.y:e.min.y,hp.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(hp)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_p=class extends si{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},em=class extends si{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ri(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},tm=class extends si{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},nm=class e extends hl{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new F,g=new F;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new sl(o,3)),this.setAttribute(`normal`,new sl(s,3)),this.setAttribute(`uv`,new sl(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},rm=class e extends hl{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new F,l=new P;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new sl(a,3)),this.setAttribute(`normal`,new sl(o,3)),this.setAttribute(`uv`,new sl(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},im=class e extends hl{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new F,_=new F,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new sl(u,3)),this.setAttribute(`normal`,new sl(d,3)),this.setAttribute(`uv`,new sl(f,2));function _(n){let i=p,a=new P,m=new F,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},am=class e extends im{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},om=class e extends hl{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new F,r=new F,i=new F;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new F;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new F;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new sl(i,3)),this.setAttribute(`normal`,new sl(i.slice(),3)),this.setAttribute(`uv`,new sl(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new F,t=new F,n=new F,r=new F,o=new P,s=new P,c=new P;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}},sm=class e extends om{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},cm=class e extends hl{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new sl(p,3)),this.setAttribute(`normal`,new sl(m,3)),this.setAttribute(`uv`,new sl(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},lm=class e extends hl{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new F,p=new P;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new sl(s,3)),this.setAttribute(`normal`,new sl(c,3)),this.setAttribute(`uv`,new sl(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},um=class e extends hl{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new F,d=new F,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new sl(p,3)),this.setAttribute(`normal`,new sl(m,3)),this.setAttribute(`uv`,new sl(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},dm=class e extends hl{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],s=[],c=[],l=new F,u=new F,d=new F;for(let a=0;a<=n;a++)for(let f=0;f<=r;f++){let p=f/r*i,m=a/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(p),u.y=(e+t*Math.cos(m))*Math.sin(p),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),l.x=e*Math.cos(p),l.y=e*Math.sin(p),d.subVectors(u,l).normalize(),s.push(d.x,d.y,d.z),c.push(f/r),c.push(a/n)}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,o=(r+1)*(e-1)+t,s=(r+1)*e+t;a.push(n,i,s),a.push(i,o,s)}this.setIndex(a),this.setAttribute(`position`,new sl(o,3)),this.setAttribute(`normal`,new sl(s,3)),this.setAttribute(`uv`,new sl(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},V=class extends _c{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new L(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new L(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new P(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ho,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fm=class extends _c{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=tn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pm=class extends _c{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function mm(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function hm(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var gm=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},_m=class extends gm{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gt,endingEnd:gt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case _t:i=e,o=2*t-n;break;case en:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case _t:a=e,s=2*n-t;break;case en:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},eh=class extends gm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},th=class extends gm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},nh=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=mm(t,this.TimeBufferType),this.values=mm(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mm(e.times,Array),values:mm(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _m(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case pt:t=this.InterpolantFactoryMethodDiscrete;break;case mt:t=this.InterpolantFactoryMethodLinear;break;case ht:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pt;case this.InterpolantFactoryMethodLinear:return mt;case this.InterpolantFactoryMethodSmooth:return ht}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&hm(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ht,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};nh.prototype.ValueTypeName=``,nh.prototype.TimeBufferType=Float32Array,nh.prototype.ValueBufferType=Float32Array,nh.prototype.DefaultInterpolation=mt;var rh=class extends nh{constructor(e,t,n){super(e,t,n)}};rh.prototype.ValueTypeName=`bool`,rh.prototype.ValueBufferType=Array,rh.prototype.DefaultInterpolation=pt,rh.prototype.InterpolantFactoryMethodLinear=void 0,rh.prototype.InterpolantFactoryMethodSmooth=void 0;var ih=class extends nh{constructor(e,t,n,r){super(e,t,n,r)}};ih.prototype.ValueTypeName=`color`;var ah=class extends nh{constructor(e,t,n,r){super(e,t,n,r)}};ah.prototype.ValueTypeName=`number`;var oh=class extends gm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)rr.slerpFlat(i,0,a,c-o,a,c,s);return i}},sh=class extends nh{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new oh(this.times,this.values,this.getValueSize(),e)}};sh.prototype.ValueTypeName=`quaternion`,sh.prototype.InterpolantFactoryMethodSmooth=void 0;var ch=class extends nh{constructor(e,t,n){super(e,t,n)}};ch.prototype.ValueTypeName=`string`,ch.prototype.ValueBufferType=Array,ch.prototype.DefaultInterpolation=pt,ch.prototype.InterpolantFactoryMethodLinear=void 0,ch.prototype.InterpolantFactoryMethodSmooth=void 0;var lh=class extends nh{constructor(e,t,n,r){super(e,t,n,r)}};lh.prototype.ValueTypeName=`vector`;var uh=class extends ms{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new L(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},dh=class extends uh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ms.DEFAULT_UP),this.updateMatrix(),this.groundColor=new L(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},fh=new io,ph=new F,mh=new F,hh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new P(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new io,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gp,this._frameExtents=new P(1,1),this._viewportCount=1,this._viewports=[new ci(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ph.setFromMatrixPosition(e.matrixWorld),t.position.copy(ph),mh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mh),t.updateMatrixWorld(),fh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gh=class extends td{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_h=class extends hh{constructor(){super(new gh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},eg=class extends uh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ms.DEFAULT_UP),this.updateMatrix(),this.target=new ms,this.shadow=new _h}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},tg=class extends ad{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},ng=RegExp(`[\\[\\]\\.:\\/]`,`g`),rg=`[^\\[\\]\\.:\\/]`,ig=`((?:WC+[\\/:])*)`.replace(`WC`,rg),ag=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,rg),og=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,rg),sg=RegExp(`^`+ig+`([^\\[\\]:\\/]+)?`+ag+og+`$`),cg=[`material`,`materials`,`bones`,`map`],lg=class{constructor(e,t,n){let r=n||ug.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ug=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ng,``)}static parseTrackName(e){let t=sg.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);cg.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ug.Composite=lg,ug.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ug.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ug.prototype.GetterByBindingType=[ug.prototype._getValue_direct,ug.prototype._getValue_array,ug.prototype._getValue_arrayElement,ug.prototype._getValue_toArray],ug.prototype.SetterByBindingTypeAndVersioning=[[ug.prototype._setValue_direct,ug.prototype._setValue_direct_setNeedsUpdate,ug.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ug.prototype._setValue_array,ug.prototype._setValue_array_setNeedsUpdate,ug.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ug.prototype._setValue_arrayElement,ug.prototype._setValue_arrayElement_setNeedsUpdate,ug.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ug.prototype._setValue_fromArray,ug.prototype._setValue_fromArray_setNeedsUpdate,ug.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function dg(e,t,n,r){let i=fg(r);switch(n){case C:return e*t;case O:case k:return e*t/i.components*i.byteLength;case ee:case te:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case ne:return e*t*4/i.components*i.byteLength;case A:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ie:case ae:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case se:case le:return Math.max(e,16)*Math.max(t,8)/4;case oe:case ce:return Math.max(e,8)*Math.max(t,8)/2;case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case et:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case tt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case j:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case nt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case rt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case it:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case M:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case at:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case N:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ot:case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*16;case lt:case ut:return Math.ceil(e/4)*Math.ceil(t/4)*8;case dt:case ft:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function fg(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`180`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`180`);function pg(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function mg(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var H={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},U={common:{diffuse:{value:new L(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new I},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new I}},envmap:{envMap:{value:null},envMapRotation:{value:new I},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new I}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new I}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new I},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new I},normalScale:{value:new P(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new I},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new I}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new I}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new I}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new L(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new L(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0},uvTransform:{value:new I}},sprite:{diffuse:{value:new L(0xffffff)},opacity:{value:1},center:{value:new P(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new I},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0}}},hg={basic:{uniforms:fu([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:H.meshbasic_vert,fragmentShader:H.meshbasic_frag},lambert:{uniforms:fu([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new L(0)}}]),vertexShader:H.meshlambert_vert,fragmentShader:H.meshlambert_frag},phong:{uniforms:fu([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new L(0)},specular:{value:new L(1118481)},shininess:{value:30}}]),vertexShader:H.meshphong_vert,fragmentShader:H.meshphong_frag},standard:{uniforms:fu([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new L(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:H.meshphysical_vert,fragmentShader:H.meshphysical_frag},toon:{uniforms:fu([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new L(0)}}]),vertexShader:H.meshtoon_vert,fragmentShader:H.meshtoon_frag},matcap:{uniforms:fu([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:H.meshmatcap_vert,fragmentShader:H.meshmatcap_frag},points:{uniforms:fu([U.points,U.fog]),vertexShader:H.points_vert,fragmentShader:H.points_frag},dashed:{uniforms:fu([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:H.linedashed_vert,fragmentShader:H.linedashed_frag},depth:{uniforms:fu([U.common,U.displacementmap]),vertexShader:H.depth_vert,fragmentShader:H.depth_frag},normal:{uniforms:fu([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:H.meshnormal_vert,fragmentShader:H.meshnormal_frag},sprite:{uniforms:fu([U.sprite,U.fog]),vertexShader:H.sprite_vert,fragmentShader:H.sprite_frag},background:{uniforms:{uvTransform:{value:new I},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:H.background_vert,fragmentShader:H.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new I}},vertexShader:H.backgroundCube_vert,fragmentShader:H.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:H.cube_vert,fragmentShader:H.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:H.equirect_vert,fragmentShader:H.equirect_frag},distanceRGBA:{uniforms:fu([U.common,U.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:H.distanceRGBA_vert,fragmentShader:H.distanceRGBA_frag},shadow:{uniforms:fu([U.lights,U.fog,{color:{value:new L(0)},opacity:{value:1}}]),vertexShader:H.shadow_vert,fragmentShader:H.shadow_frag}};hg.physical={uniforms:fu([hg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new I},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new I},clearcoatNormalScale:{value:new P(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new I},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new I},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new I},sheen:{value:0},sheenColor:{value:new L(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new I},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new I},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new I},transmissionSamplerSize:{value:new P},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new I},attenuationDistance:{value:0},attenuationColor:{value:new L(0)},specularColor:{value:new L(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new I},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new I},anisotropyVector:{value:new P},anisotropyMap:{value:null},anisotropyMapTransform:{value:new I}}]),vertexShader:H.meshphysical_vert,fragmentShader:H.meshphysical_frag};var gg={r:0,b:0,g:0},_g=new ho,e_=new io;function t_(e,t,n,r,i,a,o){let s=new L(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t,n){t.getRGB(gg,mu(e)),r.buffers.color.setClear(gg.r,gg.g,gg.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,h(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,h(s,c)},render:function(t){let n=!1,i=m(t);i===null?h(s,c):i&&i.isColor&&(h(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new R(new z(1,1,1),new ed({name:`BackgroundCubeMaterial`,uniforms:du(hg.backgroundCube.uniforms),vertexShader:hg.backgroundCube.vertexShader,fragmentShader:hg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),_g.copy(n.backgroundRotation),_g.x*=-1,_g.y*=-1,_g.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(_g.y*=-1,_g.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(e_.makeRotationFromEuler(_g)),u.material.toneMapped=hr.getTransfer(r.colorSpace)!==sn,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new R(new cm(2,2),new ed({name:`BackgroundMaterial`,uniforms:du(hg.background.uniforms),vertexShader:hg.background.vertexShader,fragmentShader:hg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=hr.getTransfer(r.colorSpace)!==sn,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function n_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=o[n.id];s===void 0&&(s={},o[n.id]=s);let c=s[a];return c===void 0&&(c=u(e.createVertexArray()),s[a]=c),c}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e.id]},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)c(i[e].object),delete i[e];delete n[e.id]}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function r_(e,t,n){let r;function i(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=i,this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)},this.renderMultiDrawInstances=function(e,a,o,s){if(o===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)i(e[t],a[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,a,0,s,0,o);let t=0;for(let e=0;e<o;e++)t+=a[e]*s[e];n.update(t,r,1)}}}function i_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(console.warn(`THREE.WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,y=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,vertexTextures:v,maxSamples:y}}function a_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new fp,s=new I,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function o_(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(e){let n=e.target;n.removeEventListener(`dispose`,r);let i=t.get(n);i!==void 0&&(t.delete(n),i.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping;if(a===303||a===304){if(t.has(i))return n(t.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new ud(a.height);return o.fromEquirectangularTexture(e,i),t.set(i,o),i.addEventListener(`dispose`,r),n(o.texture,i.mapping)}return null}}}return i},dispose:function(){t=new WeakMap}}}var s_=4,c_=[.125,.215,.35,.446,.526,.582],l_=20,u_=new gh,d_=new L,f_=null,p_=0,m_=0,h_=!1,g_=(1+Math.sqrt(5))/2,__=1/g_,e1=[new F(-g_,__,0),new F(g_,__,0),new F(-__,0,g_),new F(__,0,g_),new F(0,g_,-__),new F(0,g_,__),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],t1=new F,n1=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=t1}=i;f_=this._renderer.getRenderTarget(),p_=this._renderer.getActiveCubeFace(),m_=this._renderer.getActiveMipmapLevel(),h_=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=c1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=s1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(f_,p_,m_),this._renderer.xr.enabled=h_,e.scissorTest=!1,a1(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),f_=this._renderer.getRenderTarget(),p_=this._renderer.getActiveCubeFace(),m_=this._renderer.getActiveMipmapLevel(),h_=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:s,minFilter:s,generateMipmaps:!1,type:_,format:T,colorSpace:an,depthBuffer:!1},r=i1(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=i1(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=r1(r)),this._blurMaterial=o1(r,e,t)}return r}_compileMaterial(e){let t=new R(this._lodPlanes[0],e);this._renderer.compile(t,u_)}_sceneToCubeUV(e,t,n,r,i){let a=new ad(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(d_),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null));let d=new el({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),f=new R(new z,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(d_),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;a1(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(f,a),c.render(e,a)}f.geometry.dispose(),f.material.dispose(),c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=c1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=s1());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new R(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;a1(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,u_)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=e1[(r-t-1)%e1.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new R(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):l_;m>l_&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${l_}`);let h=[],g=0;for(let e=0;e<l_;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];a1(t,3*v*(r>_-s_?r-_+s_:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,u_)}};function r1(e){let t=[],n=[],r=[],i=e,a=e-s_+1+c_.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-s_?s=c_[o-e+s_-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new hl;h.setAttribute(`position`,new il(f,3)),h.setAttribute(`uv`,new il(p,2)),h.setAttribute(`faceIndex`,new il(m,1)),t.push(h),i>s_&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function i1(e,t,n){let r=new ui(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function a1(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function o1(e,t,n){let r=new Float32Array(l_),i=new F(0,1,0);return new ed({name:`SphericalGaussianBlur`,defines:{n:l_,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:l1(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function s1(){return new ed({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:l1(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function c1(){return new ed({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:l1(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function l1(){return`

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
	`}function u1(e){let t=new WeakMap,n=null;function r(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}return{get:function(a){if(a&&a.isTexture){let o=a.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){let o=t.get(a),l=o===void 0?0:o.texture.pmremVersion;if(a.isRenderTargetTexture&&a.pmremVersion!==l)return n===null&&(n=new n1(e)),o=s?n.fromEquirectangular(a,o):n.fromCubemap(a,o),o.texture.pmremVersion=a.pmremVersion,t.set(a,o),o.texture;if(o!==void 0)return o.texture;{let l=a.image;return s&&l&&l.height>0||c&&l&&r(l)?(n===null&&(n=new n1(e)),o=s?n.fromEquirectangular(a):n.fromCubemap(a),o.texture.pmremVersion=a.pmremVersion,t.set(a,o),a.addEventListener(`dispose`,i),o.texture):null}}}return a},dispose:function(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function d1(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&dr(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function f1(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(sr(n)?ol:al)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function p1(e,t,n){let r,i,a;function o(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))}this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=o,this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)},this.renderMultiDrawInstances=function(e,s,c,l){if(c===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)o(e[t]/a,s[t],l[t]);else{u.multiDrawElementsInstancedWEBGL(r,s,0,i,e,0,l,0,c);let t=0;for(let e=0;e<c;e++)t+=s[e]*l[e];n.update(t,r,1)}}}function m1(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}}}function h1(e,t,n){let r=new WeakMap,i=new ci;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new di(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new P(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function g1(e,t,n,r){let i=new WeakMap;function a(e){let t=e.target;t.removeEventListener(`dispose`,a),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(o){let s=r.render.frame,c=o.geometry,l=t.get(o,c);if(i.get(l)!==s&&(t.update(l),i.set(l,s)),o.isInstancedMesh&&(o.hasEventListener(`dispose`,a)===!1&&o.addEventListener(`dispose`,a),i.get(o)!==s&&(n.update(o.instanceMatrix,e.ARRAY_BUFFER),o.instanceColor!==null&&n.update(o.instanceColor,e.ARRAY_BUFFER),i.set(o,s))),o.isSkinnedMesh){let e=o.skeleton;i.get(e)!==s&&(e.update(),i.set(e,s))}return l},dispose:function(){i=new WeakMap}}}var _1=new si,e0=new em(1,1),t0=new di,n0=new fi,r0=new ld,i0=[],a0=[],o0=new Float32Array(16),s0=new Float32Array(9),c0=new Float32Array(4);function l0(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=i0[i];if(a===void 0&&(a=new Float32Array(i),i0[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function u0(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function d0(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function f0(e,t){let n=a0[t];n===void 0&&(n=new Int32Array(t),a0[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function p0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function m0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(u0(n,t))return;e.uniform2fv(this.addr,t),d0(n,t)}}function h0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(u0(n,t))return;e.uniform3fv(this.addr,t),d0(n,t)}}function g0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(u0(n,t))return;e.uniform4fv(this.addr,t),d0(n,t)}}function _0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(u0(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),d0(n,t)}else{if(u0(n,r))return;c0.set(r),e.uniformMatrix2fv(this.addr,!1,c0),d0(n,r)}}function ev(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(u0(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),d0(n,t)}else{if(u0(n,r))return;s0.set(r),e.uniformMatrix3fv(this.addr,!1,s0),d0(n,r)}}function tv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(u0(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),d0(n,t)}else{if(u0(n,r))return;o0.set(r),e.uniformMatrix4fv(this.addr,!1,o0),d0(n,r)}}function nv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function rv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(u0(n,t))return;e.uniform2iv(this.addr,t),d0(n,t)}}function iv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(u0(n,t))return;e.uniform3iv(this.addr,t),d0(n,t)}}function av(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(u0(n,t))return;e.uniform4iv(this.addr,t),d0(n,t)}}function ov(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function sv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(u0(n,t))return;e.uniform2uiv(this.addr,t),d0(n,t)}}function cv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(u0(n,t))return;e.uniform3uiv(this.addr,t),d0(n,t)}}function lv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(u0(n,t))return;e.uniform4uiv(this.addr,t),d0(n,t)}}function uv(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(e0.compareFunction=515,a=e0):a=_1,n.setTexture2D(t||a,i)}function dv(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||n0,i)}function fv(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||r0,i)}function pv(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||t0,i)}function mv(e){switch(e){case 5126:return p0;case 35664:return m0;case 35665:return h0;case 35666:return g0;case 35674:return _0;case 35675:return ev;case 35676:return tv;case 5124:case 35670:return nv;case 35667:case 35671:return rv;case 35668:case 35672:return iv;case 35669:case 35673:return av;case 5125:return ov;case 36294:return sv;case 36295:return cv;case 36296:return lv;case 35678:case 36198:case 36298:case 36306:case 35682:return uv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return fv;case 36289:case 36303:case 36311:case 36292:return pv}}function hv(e,t){e.uniform1fv(this.addr,t)}function gv(e,t){let n=l0(t,this.size,2);e.uniform2fv(this.addr,n)}function _v(e,t){let n=l0(t,this.size,3);e.uniform3fv(this.addr,n)}function ey(e,t){let n=l0(t,this.size,4);e.uniform4fv(this.addr,n)}function ty(e,t){let n=l0(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ny(e,t){let n=l0(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ry(e,t){let n=l0(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function iy(e,t){e.uniform1iv(this.addr,t)}function ay(e,t){e.uniform2iv(this.addr,t)}function oy(e,t){e.uniform3iv(this.addr,t)}function sy(e,t){e.uniform4iv(this.addr,t)}function cy(e,t){e.uniform1uiv(this.addr,t)}function ly(e,t){e.uniform2uiv(this.addr,t)}function uy(e,t){e.uniform3uiv(this.addr,t)}function dy(e,t){e.uniform4uiv(this.addr,t)}function fy(e,t,n){let r=this.cache,i=t.length,a=f0(n,i);u0(r,a)||(e.uniform1iv(this.addr,a),d0(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||_1,a[e])}function py(e,t,n){let r=this.cache,i=t.length,a=f0(n,i);u0(r,a)||(e.uniform1iv(this.addr,a),d0(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||n0,a[e])}function my(e,t,n){let r=this.cache,i=t.length,a=f0(n,i);u0(r,a)||(e.uniform1iv(this.addr,a),d0(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||r0,a[e])}function hy(e,t,n){let r=this.cache,i=t.length,a=f0(n,i);u0(r,a)||(e.uniform1iv(this.addr,a),d0(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||t0,a[e])}function gy(e){switch(e){case 5126:return hv;case 35664:return gv;case 35665:return _v;case 35666:return ey;case 35674:return ty;case 35675:return ny;case 35676:return ry;case 5124:case 35670:return iy;case 35667:case 35671:return ay;case 35668:case 35672:return oy;case 35669:case 35673:return sy;case 5125:return cy;case 36294:return ly;case 36295:return uy;case 36296:return dy;case 35678:case 36198:case 36298:case 36306:case 35682:return fy;case 35679:case 36299:case 36307:return py;case 35680:case 36300:case 36308:case 36293:return my;case 36289:case 36303:case 36311:case 36292:return hy}}var _y=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=mv(t.type)}},e2=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gy(t.type)}},t2=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},n2=/(\w+)(\])?(\[|\.)?/g;function r2(e,t){e.seq.push(t),e.map[t.id]=t}function i2(e,t,n){let r=e.name,i=r.length;for(n2.lastIndex=0;;){let a=n2.exec(r),o=n2.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){r2(n,l===void 0?new _y(s,e,t):new e2(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new t2(s),r2(n,e)),n=e}}}var a2=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);i2(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function o2(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var s2=37297,c2=0;function l2(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var u2=new I;function d2(e){hr._getMatrix(u2,hr.workingColorSpace,e);let t=`mat3( ${u2.elements.map(e=>e.toFixed(4))} )`;switch(hr.getTransfer(e)){case on:return[t,`LinearTransferOETF`];case sn:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function f2(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+l2(e.getShaderSource(t),r)}return i}function p2(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var m2=new F;function h2(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function g2(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function _2(e){return e!==``}function e4(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function t4(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var n4=/^[ \t]*#include +<([\w\d./]+)>/gm;function r4(e){return e.replace(n4,a4)}var i4=new Map;function a4(e,t){let n=H[t];if(n===void 0){let e=i4.get(t);if(e!==void 0)n=H[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return r4(n)}var o4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function s4(e){return e.replace(o4,c4)}function c4(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function l4(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function u4(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function d4(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function f4(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function p4(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function m4(e,t,n,r){var i;let a=e.getContext(),o=n.defines,s=n.vertexShader,c=n.fragmentShader,l=(i=`SHADOWMAP_TYPE_BASIC`,n.shadowMapType===1?i=`SHADOWMAP_TYPE_PCF`:n.shadowMapType===2?i=`SHADOWMAP_TYPE_PCF_SOFT`:n.shadowMapType===3&&(i=`SHADOWMAP_TYPE_VSM`),i),u=u4(n),d=d4(n),f=f4(n),p=p4(n),m=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(_2).join(`
`),h=h2(o),g=a.createProgram(),_,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(_2).join(`
`)).length>0&&(_+=`
`),(v=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(_2).join(`
`)).length>0&&(v+=`
`)):(_=[l4(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(_2).join(`
`),v=[l4(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,p?`#define CUBEUV_TEXEL_WIDTH `+p.texelWidth:``,p?`#define CUBEUV_TEXEL_HEIGHT `+p.texelHeight:``,p?`#define CUBEUV_MAX_MIP `+p.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:H.tonemapping_pars_fragment,n.toneMapping===0?``:p2(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,H.colorspace_pars_fragment,function(e,t){let n=d2(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(hr.getLuminanceCoefficients(m2),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${m2.x.toFixed(4)}, ${m2.y.toFixed(4)}, ${m2.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(_2).join(`
`)),s=r4(s),s=e4(s,n),s=t4(s,n),c=r4(c),c=e4(c,n),c=t4(c,n),s=s4(s),c=s4(c),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[m,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+_,v=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+_+s,x=y+v+c,S=o2(a,a.VERTEX_SHADER,b),C=o2(a,a.FRAGMENT_SHADER,x);a.attachShader(g,S),a.attachShader(g,C),n.index0AttributeName===void 0?n.morphTargets===!0&&a.bindAttribLocation(g,0,`position`):a.bindAttribLocation(g,0,n.index0AttributeName),a.linkProgram(g);function w(t){if(e.debug.checkShaderErrors){let n=a.getProgramInfoLog(g)||``,r=a.getShaderInfoLog(S)||``,i=a.getShaderInfoLog(C)||``,o=n.trim(),s=r.trim(),c=i.trim(),l=!0,u=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(a,g,S,C);else{let e=f2(a,S,`vertex`),n=f2(a,C,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+a.getError()+` - VALIDATE_STATUS `+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:_},fragmentShader:{log:c,prefix:v}})}a.deleteShader(S),a.deleteShader(C),T=new a2(a,g),E=g2(a,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=a.getProgramParameter(g,s2)),D},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=c2++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=C,this}var h4=0,g4=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _4(e),t.set(e,n)),n}},_4=class{constructor(e){this.id=h4++,this.code=e,this.usedTimes=0}};function e3(e,t,n,r,i,a,o){let s=new go,c=new g4,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),t.gradientMap&&s.enable(22),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}return{getParameters:function(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision))!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`);let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,ee;if(y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3),C){let e=hg[C];D=e.vertexShader,O=e.fragmentShader}else D=a.vertexShader,O=a.fragmentShader,c.update(a),k=c.getVertexShaderID(a),ee=c.getFragmentShaderID(a);let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),A=_.isInstancedMesh===!0,re=_.isBatchedMesh===!0,ie=!!a.map,ae=!!a.matcap,oe=!!x,se=!!a.aoMap,ce=!!a.lightMap,le=!!a.bumpMap,ue=!!a.normalMap,de=!!a.displacementMap,fe=!!a.emissiveMap,pe=!!a.metalnessMap,me=!!a.roughnessMap,he=a.anisotropy>0,ge=a.clearcoat>0,_e=a.dispersion>0,et=a.iridescence>0,tt=a.sheen>0,j=a.transmission>0,nt=he&&!!a.anisotropyMap,rt=ge&&!!a.clearcoatMap,it=ge&&!!a.clearcoatNormalMap,M=ge&&!!a.clearcoatRoughnessMap,at=et&&!!a.iridescenceMap,N=et&&!!a.iridescenceThicknessMap,ot=tt&&!!a.sheenColorMap,st=tt&&!!a.sheenRoughnessMap,ct=!!a.specularMap,lt=!!a.specularColorMap,ut=!!a.specularIntensityMap,dt=j&&!!a.transmissionMap,ft=j&&!!a.thicknessMap,pt=!!a.gradientMap,mt=!!a.alphaMap,ht=a.alphaTest>0,gt=!!a.alphaHash,_t=!!a.extensions,en=0;a.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(en=e.toneMapping);let tn={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:ee,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:re,batchingColor:re&&_._colorsTexture!==null,instancing:A,instancingColor:A&&_.instanceColor!==null,instancingMorph:A&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:an,alphaToCoverage:!!a.alphaToCoverage,map:ie,matcap:ae,envMap:oe,envMapMode:oe&&x.mapping,envMapCubeUVHeight:S,aoMap:se,lightMap:ce,bumpMap:le,normalMap:ue,displacementMap:f&&de,emissiveMap:fe,normalMapObjectSpace:ue&&a.normalMapType===1,normalMapTangentSpace:ue&&a.normalMapType===0,metalnessMap:pe,roughnessMap:me,anisotropy:he,anisotropyMap:nt,clearcoat:ge,clearcoatMap:rt,clearcoatNormalMap:it,clearcoatRoughnessMap:M,dispersion:_e,iridescence:et,iridescenceMap:at,iridescenceThicknessMap:N,sheen:tt,sheenColorMap:ot,sheenRoughnessMap:st,specularMap:ct,specularColorMap:lt,specularIntensityMap:ut,transmission:j,transmissionMap:dt,thicknessMap:ft,gradientMap:pt,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:mt,alphaTest:ht,alphaHash:gt,combine:a.combine,mapUv:ie&&h(a.map.channel),aoMapUv:se&&h(a.aoMap.channel),lightMapUv:ce&&h(a.lightMap.channel),bumpMapUv:le&&h(a.bumpMap.channel),normalMapUv:ue&&h(a.normalMap.channel),displacementMapUv:de&&h(a.displacementMap.channel),emissiveMapUv:fe&&h(a.emissiveMap.channel),metalnessMapUv:pe&&h(a.metalnessMap.channel),roughnessMapUv:me&&h(a.roughnessMap.channel),anisotropyMapUv:nt&&h(a.anisotropyMap.channel),clearcoatMapUv:rt&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:it&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:M&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:at&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:N&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:st&&h(a.sheenRoughnessMap.channel),specularMapUv:ct&&h(a.specularMap.channel),specularColorMapUv:lt&&h(a.specularColorMap.channel),specularIntensityMapUv:ut&&h(a.specularIntensityMap.channel),transmissionMapUv:dt&&h(a.transmissionMap.channel),thicknessMapUv:ft&&h(a.thicknessMap.channel),alphaMapUv:mt&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ue||he),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(ie||mt),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0&&a.wireframe===!1,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:en,decodeVideoTexture:ie&&a.map.isVideoTexture===!0&&hr.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:fe&&a.emissiveMap.isVideoTexture===!0&&hr.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:_t&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(_t&&a.extensions.multiDraw===!0||re)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return tn.vertexUv1s=l.has(1),tn.vertexUv2s=l.has(2),tn.vertexUv3s=l.has(3),l.clear(),tn},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=m[e.type],n;if(t){let e=hg[t];n=hu.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new m4(e,n,t,a),u.push(r)),r},releaseProgram:function(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}},releaseShaderCache:function(e){c.remove(e)},programs:u,dispose:function(){c.dispose()}}}function t3(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function n3(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function r3(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function i3(){let e=[],t=0,n=[],r=[],i=[];function a(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.push(u):o.transparent===!0?i.push(u):n.push(u)},unshift:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.unshift(u):o.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||n3),r.length>1&&r.sort(t||r3),i.length>1&&i.sort(t||r3)}}}function a3(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new i3,e.set(t,[i])):n>=r.length?(i=new i3,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function o3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new F,color:new L};break;case`SpotLight`:n={position:new F,direction:new F,color:new L,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new F,color:new L,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new F,skyColor:new L,groundColor:new L};break;case`RectAreaLight`:n={color:new L,position:new F,halfWidth:new F,halfHeight:new F}}return e[t.id]=n,n}}}function s3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var c3=0;function l3(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function u3(e){let t=new o3,n=s3(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new F);let i=new F,a=new io,o=new io;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(l3);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=U.LTC_FLOAT_1,r.rectAreaLTC2=U.LTC_FLOAT_2):(r.rectAreaLTC1=U.LTC_HALF_1,r.rectAreaLTC2=U.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=c3++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}},state:r}}function d3(e){let t=new u3(e),n=[],r=[],i={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(e){i.camera=e,n.length=0,r.length=0},state:i,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)}}}function f3(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new d3(e),t.set(n,[a])):r>=i.length?(a=new d3(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var p3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m3=`uniform sampler2D shadow_pass;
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
}`;function h3(e,t,n){let r=new gp,a=new P,o=new P,s=new ci,c=new fm({depthPacking:nn}),l=new pm,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new ed({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new P},radius:{value:4}},vertexShader:p3,fragmentShader:m3}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new hl;h.setAttribute(`position`,new il(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new R(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,c){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=v!==3&&this.type===3,h=v===3&&this.type!==3;for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){console.warn(`THREE.WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;a.copy(f.mapSize);let g=f.getFrameExtents();if(a.multiply(g),o.copy(f.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(o.x=Math.floor(d/g.x),a.x=o.x*g.x,f.mapSize.x=o.x),a.y>d&&(o.y=Math.floor(d/g.y),a.y=o.y*g.y,f.mapSize.y=o.y)),f.map===null||m===!0||h===!0){let e=this.type===3?{}:{minFilter:i,magFilter:i};f.map!==null&&f.map.dispose(),f.map=new ui(a.x,a.y,e),f.map.texture.name=u.name+`.shadowMap`,f.camera.updateProjectionMatrix()}e.setRenderTarget(f.map),e.clear();let _=f.getViewportCount();for(let e=0;e<_;e++){let t=f.getViewport(e);s.set(o.x*t.x,o.y*t.y,o.x*t.z,o.y*t.w),p.viewport(s),f.updateMatrices(u,e),r=f.getFrustum(),x(n,c,f.camera,u,this.type)}f.isPointLightShadow!==!0&&this.type===3&&y(f,c),f.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(l,u,f)};function y(n,r){let i=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new ui(a.x,a.y)),p.uniforms.shadow_pass.value=n.map.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,m,g,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=b(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)x(c[e],i,a,o,s)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var g3={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function _3(e,t){let n=new function(){let t=!1,n=new ci,r=null,i=new ci(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=g3[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new L(0,0,0),x=0,S=!1,C=null,w=null,T=null,E=null,D=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,ee=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=ee>=1);let ne=null,A={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new ci().fromArray(re),oe=new ci().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),le(e.DEPTH_TEST),r.setFunc(3),me(!1),he(1),le(e.CULL_FACE),pe(0);function le(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ue(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)f===!0&&(ue(e.BLEND),f=!1);else if(f===!1&&(le(e.BLEND),f=!0),t!==5){if(t!==p||u!==S){if((m!==100||_!==100)&&(e.blendEquation(e.FUNC_ADD),m=100,_=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:console.error(`THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:console.error(`THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}h=null,g=null,v=null,y=null,b.set(0,0,0),x=0,p=t,S=u}}else a||=n,o||=r,s||=i,(n!==m||a!==_)&&(e.blendEquationSeparate(de[n],de[a]),m=n,_=a),(r!==h||i!==g||o!==v||s!==y)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),h=r,g=i,v=o,y=s),(c.equals(b)===!1||l!==x)&&(e.blendColor(c.r,c.g,c.b,l),b.copy(c),x=l),p=t,S=!1}function me(t){C!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),C=t)}function he(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==w&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),w=t}function ge(t,n,r){t?(le(e.POLYGON_OFFSET_FILL),(E!==n||D!==r)&&(e.polygonOffset(n,r),E=n,D=r)):ue(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:le,disable:ue,bindFramebuffer:function(t,n){return c[t]!==n&&(e.bindFramebuffer(t,n),c[t]=n,t===e.DRAW_FRAMEBUFFER&&(c[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(c[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=u,i=!1;if(t){(r=l.get(n))===void 0&&(r=[],l.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return d!==t&&(e.useProgram(t),d=t,!0)},setBlending:pe,setMaterial:function(t,a){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let o=t.side===1;a&&(o=!o),me(o),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:me,setCullFace:he,setLineWidth:function(t){t!==T&&(k&&e.lineWidth(t),T=t)},setPolygonOffset:ge,setScissorTest:function(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),ne!==t&&(e.activeTexture(t),ne=t)},bindTexture:function(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+O-1:ne);let i=A[r];i===void 0&&(i={type:void 0,texture:void 0},A[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=A[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),s={},ne=null,A={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new L(0,0,0),x=0,S=!1,C=null,w=null,T=null,E=null,D=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function e6(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new P,y=new WeakMap,b,x=new WeakMap,S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):cr(`canvas`)}function w(e,t,n){let r=1,i=ot(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);b===void 0&&(b=C(n,a));let o=t?C(n,a):b;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.generateMipmaps}function E(t){e.generateMipmap(t)}function O(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function k(t,n,r,i,a=!1){if(t!==null){if(e[t]!==void 0)return e[t];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let o=n;if(n===e.RED&&(r===e.FLOAT&&(o=e.R32F),r===e.HALF_FLOAT&&(o=e.R16F),r===e.UNSIGNED_BYTE&&(o=e.R8)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(o=e.R8UI),r===e.UNSIGNED_SHORT&&(o=e.R16UI),r===e.UNSIGNED_INT&&(o=e.R32UI),r===e.BYTE&&(o=e.R8I),r===e.SHORT&&(o=e.R16I),r===e.INT&&(o=e.R32I)),n===e.RG&&(r===e.FLOAT&&(o=e.RG32F),r===e.HALF_FLOAT&&(o=e.RG16F),r===e.UNSIGNED_BYTE&&(o=e.RG8)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(o=e.RG8UI),r===e.UNSIGNED_SHORT&&(o=e.RG16UI),r===e.UNSIGNED_INT&&(o=e.RG32UI),r===e.BYTE&&(o=e.RG8I),r===e.SHORT&&(o=e.RG16I),r===e.INT&&(o=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(o=e.RGB8UI),r===e.UNSIGNED_SHORT&&(o=e.RGB16UI),r===e.UNSIGNED_INT&&(o=e.RGB32UI),r===e.BYTE&&(o=e.RGB8I),r===e.SHORT&&(o=e.RGB16I),r===e.INT&&(o=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(o=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(o=e.RGBA16UI),r===e.UNSIGNED_INT&&(o=e.RGBA32UI),r===e.BYTE&&(o=e.RGBA8I),r===e.SHORT&&(o=e.RGBA16I),r===e.INT&&(o=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_INT_5_9_9_9_REV&&(o=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(o=e.R11F_G11F_B10F)),n===e.RGBA){let t=a?on:hr.getTransfer(i);r===e.FLOAT&&(o=e.RGBA32F),r===e.HALF_FLOAT&&(o=e.RGBA16F),r===e.UNSIGNED_BYTE&&(o=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT_4_4_4_4&&(o=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(o=e.RGB5_A1)}return(o===e.R16F||o===e.R32F||o===e.RG16F||o===e.RG32F||o===e.RGBA16F||o===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),o}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function te(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=e.target;t.removeEventListener(`dispose`,ne),re(t),t.isVideoTexture&&y.delete(t)}function A(e){let t=e.target;t.removeEventListener(`dispose`,A),ae(t)}function re(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=x.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ie(e),Object.keys(r).length===0&&x.delete(n)}f.remove(e)}function ie(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=x.get(r);delete i[n.__cacheKey],h.memory.textures--}function ae(t){let n=f.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),f.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let r=t.textures;for(let t=0,n=r.length;t<n;t++){let n=f.get(r[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(r[t])}f.remove(t)}let oe=0;function se(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ce(t,n){let r=f.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{ge(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}let le={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},ue={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},de={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function fe(t,n){if(n.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(n.magFilter===1006||n.magFilter===1007||n.magFilter===1005||n.magFilter===1008||n.minFilter===1006||n.minFilter===1007||n.minFilter===1005||n.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,le[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,le[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,le[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,ue[n.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,ue[n.minFilter]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,de[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function pe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne));let i=n.source,a=x.get(i);a===void 0&&(a={},x.set(i,a));let o=se(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ie(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=me(r.start,n.width,4),c=me(t.start,n.width,4);r.start<=i+1&&s===c&&me(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=e.getParameter(e.UNPACK_ROW_LENGTH),c=e.getParameter(e.UNPACK_SKIP_PIXELS),l=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;e.pixelStorei(e.UNPACK_SKIP_PIXELS,l),e.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,s),e.pixelStorei(e.UNPACK_SKIP_PIXELS,c),e.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function ge(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=pe(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){d.activeTexture(e.TEXTURE0+r);let t=hr.getPrimaries(hr.workingColorSpace),c=n.colorSpace===``?null:hr.getPrimaries(n.colorSpace),l=n.colorSpace===``||t===c?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=w(n.image,!1,p.maxTextureSize);u=N(n,u);let f=m.convert(n.format,n.colorSpace),h=m.convert(n.type),g=k(n.internalFormat,f,h,n.colorSpace,n.isVideoTexture);fe(i,n);let _,v=n.mipmaps,y=n.isVideoTexture!==!0,b=s.__version===void 0||a===!0,x=o.dataReady,S=te(n,u);if(n.isDepthTexture)g=ee(n.format===D,n.type),b&&(y?d.texStorage2D(e.TEXTURE_2D,1,g,u.width,u.height):d.texImage2D(e.TEXTURE_2D,0,g,u.width,u.height,0,f,h,null));else if(n.isDataTexture){if(v.length>0){y&&b&&d.texStorage2D(e.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let t=0,n=v.length;t<n;t++)_=v[t],y?x&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,f,h,_.data):d.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,f,h,_.data);n.generateMipmaps=!1}else y?(b&&d.texStorage2D(e.TEXTURE_2D,S,g,u.width,u.height),x&&he(n,u,f,h)):d.texImage2D(e.TEXTURE_2D,0,g,u.width,u.height,0,f,h,u.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){y&&b&&d.texStorage3D(e.TEXTURE_2D_ARRAY,S,g,v[0].width,v[0].height,u.depth);for(let t=0,r=v.length;t<r;t++)if(_=v[t],n.format!==1023){if(f!==null){if(y){if(x){if(n.layerUpdates.size>0){let r=dg(_.width,_.height,n.format,n.type);for(let i of n.layerUpdates){let n=_.data.subarray(i*r/_.data.BYTES_PER_ELEMENT,(i+1)*r/_.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,_.width,_.height,1,f,n)}n.clearLayerUpdates()}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,u.depth,f,_.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,u.depth,0,_.data,0,0)}else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?x&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,u.depth,f,h,_.data):d.texImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,u.depth,0,f,h,_.data)}else{y&&b&&d.texStorage2D(e.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,f,h,_.data):d.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,f,h,_.data):f===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,f,_.data):d.compressedTexImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,_.data)}}else if(n.isDataArrayTexture){if(y){if(b&&d.texStorage3D(e.TEXTURE_2D_ARRAY,S,g,u.width,u.height,u.depth),x){if(n.layerUpdates.size>0){let t=dg(u.width,u.height,n.format,n.type);for(let r of n.layerUpdates){let n=u.data.subarray(r*t/u.data.BYTES_PER_ELEMENT,(r+1)*t/u.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,u.width,u.height,1,f,h,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,u.width,u.height,u.depth,f,h,u.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,g,u.width,u.height,u.depth,0,f,h,u.data)}else if(n.isData3DTexture)y?(b&&d.texStorage3D(e.TEXTURE_3D,S,g,u.width,u.height,u.depth),x&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,u.width,u.height,u.depth,f,h,u.data)):d.texImage3D(e.TEXTURE_3D,0,g,u.width,u.height,u.depth,0,f,h,u.data);else if(n.isFramebufferTexture){if(b){if(y)d.texStorage2D(e.TEXTURE_2D,S,g,u.width,u.height);else{let t=u.width,n=u.height;for(let r=0;r<S;r++)d.texImage2D(e.TEXTURE_2D,r,g,t,n,0,f,h,null),t>>=1,n>>=1}}}else if(v.length>0){if(y&&b){let t=ot(v[0]);d.texStorage2D(e.TEXTURE_2D,S,g,t.width,t.height)}for(let t=0,n=v.length;t<n;t++)_=v[t],y?x&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f,h,_):d.texImage2D(e.TEXTURE_2D,t,g,f,h,_);n.generateMipmaps=!1}else if(y){if(b){let t=ot(u);d.texStorage2D(e.TEXTURE_2D,S,g,t.width,t.height)}x&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,f,h,u)}else d.texImage2D(e.TEXTURE_2D,0,g,f,h,u);T(n)&&E(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function _e(t,n,r){if(n.image.length!==6)return;let i=pe(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=hr.getPrimaries(hr.workingColorSpace),s=n.colorSpace===``?null:hr.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=w(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=N(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=k(n.internalFormat,g,_,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=te(n,h),C;if(fe(e.TEXTURE_CUBE_MAP,n),l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=ot(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}T(n)&&E(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function et(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=k(r.internalFormat,s,c,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),at(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,M(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function tt(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,c=M(n);at(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,c,o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,c,o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=k(a.internalFormat,o,s,a.colorSpace),l=M(n);r&&at(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,n.width,n.height):at(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,l,c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function j(t,n){if(n&&n.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let r=f.get(n.depthTexture);r.__renderTarget=n,r.__webglTexture&&n.depthTexture.image.width===n.width&&n.depthTexture.image.height===n.height||(n.depthTexture.image.width=n.width,n.depthTexture.image.height=n.height,n.depthTexture.needsUpdate=!0),ce(n.depthTexture,0);let i=r.__webglTexture,a=M(n);if(n.depthTexture.format===1026)at(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,i,0,a):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,i,0);else if(n.depthTexture.format===1027)at(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,i,0,a):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,i,0);else throw Error(`Unknown depthTexture format`)}function nt(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)throw Error(`target.depthTexture not supported in Cube render targets`);let e=t.texture.mipmaps;e&&e.length>0?j(n.__webglFramebuffer[0],t):j(n.__webglFramebuffer,t)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),tt(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),tt(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}}d.bindFramebuffer(e.FRAMEBUFFER,null)}let rt=[],it=[];function M(e){return Math.min(p.maxSamples,e.samples)}function at(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function N(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(hr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function ot(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=oe;return e>=p.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+p.maxTextures),oe+=1,e},this.resetTextureUnits=function(){oe=0},this.setTexture2D=ce,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?ge(r,t,n):d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n)},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?ge(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=function(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?_e(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)},this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&et(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&nt(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,A);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps&&n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps&&n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&at(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=k(i.internalFormat,o,s,i.colorSpace,t.isXRRenderTarget===!0),l=M(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),tt(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),fe(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps&&n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)et(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else et(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);T(n)&&E(e.TEXTURE_CUBE_MAP),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),fe(s,i),et(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),T(i)&&E(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),fe(a,n),n.mipmaps&&n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)et(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else et(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);T(n)&&E(a),d.unbindTexture()}t.depthBuffer&&nt(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(T(r)){let t=O(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),E(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(at(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer);let l=t.texture.mipmaps;l&&l.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(rt.length=0,it.length=0,rt.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.resolveDepthBuffer===!1&&(rt.push(o),it.push(o),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,it)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,rt))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=at}function t6(e,t){return{convert:function(n,r=``){let i,a=hr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var n6=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r6=`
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

}`,i6=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new tm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ed({vertexShader:n6,fragmentShader:r6,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new R(new cm(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},a6=class extends dn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new i6,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new P,k=null,ee=new ad;ee.viewport=new ci;let te=new ad;te.viewport=new ci;let ne=[ee,te],A=new tg,re=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new fd,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new fd,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new fd,C[e]=t),t.getHandSpace()};function ae(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function oe(){r.removeEventListener(`select`,ae),r.removeEventListener(`selectstart`,ae),r.removeEventListener(`selectend`,ae),r.removeEventListener(`squeeze`,ae),r.removeEventListener(`squeezestart`,ae),r.removeEventListener(`squeezeend`,ae),r.removeEventListener(`end`,oe),r.removeEventListener(`inputsourceschange`,se);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}re=null,ie=null,_.reset();for(let e in v)delete v[e];e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ae),r.addEventListener(`selectstart`,ae),r.addEventListener(`selectend`,ae),r.addEventListener(`squeeze`,ae),r.addEventListener(`squeezestart`,ae),r.addEventListener(`squeezeend`,ae),r.addEventListener(`end`,oe),r.addEventListener(`inputsourceschange`,se),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ui(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new em(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ui(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),me.setContext(r),me.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function se(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let ce=new F,le=new F;function ue(e,t,n){ce.setFromMatrixPosition(t.matrixWorld),le.setFromMatrixPosition(n.matrixWorld);let r=ce.distanceTo(le),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function de(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),A.near=te.near=ee.near=t,A.far=te.far=ee.far=n,(re!==A.near||ie!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),re=A.near,ie=A.far),A.layers.mask=e.layers.mask|6,ee.layers.mask=A.layers.mask&3,te.layers.mask=A.layers.mask&5;let i=e.parent,a=A.cameras;de(A,i);for(let e=0;e<a.length;e++)de(a[e],i);a.length===2?ue(A,ee,te):A.projectionMatrix.copy(ee.projectionMatrix),fe(e,A,i)};function fe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=mn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)},this.getCameraTexture=function(e){return v[e]};let pe=null,me=new pg;me.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ne[n];o===void 0&&(o=new ad,o.layers.enable(n),o.viewport=new ci,ne[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new tm,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}pe&&pe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){pe=e},this.dispose=function(){}}},o6=new ho,s6=new io;function c6(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,o6.copy(o),o6.x*=-1,o6.y*=-1,o6.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(o6.y*=-1,o6.z*=-1),e.envMapRotation.value.setFromMatrix4(s6.makeRotationFromEuler(o6)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,mu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isMeshBasicMaterial||c.isMeshLambertMaterial?r(e,c):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function l6(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(t){let n=l();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function l(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function u(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(d(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=p(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function f(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=p(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function p(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function m(t){let n=t.target;n.removeEventListener(`dispose`,m);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(e,n){let o=i[e.id];o===void 0&&(f(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,m));let s=n.program;r.updateUBOMapping(e,s);let l=t.render.frame;a[e.id]!==l&&(u(e),a[e.id]=l)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var u6=class{constructor(e={}){let{canvas:t=lr(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=n.getContextAttributes().alpha}else m=a;let h=new Uint32Array(4),g=new Int32Array(4),v=null,y=null,b=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,C=!1;this._outputColorSpace=rn;let w=0,T=0,E=null,D=-1,O=null,k=new ci,ee=new ci,te=null,ne=new L(0),A=0,re=t.width,ie=t.height,ae=1,oe=null,se=null,ce=new ci(0,0,re,ie),le=new ci(0,0,re,ie),ue=!1,de=new gp,fe=!1,pe=!1,me=new io,he=new F,ge=new ci,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function tt(){return E===null?ae:1}let j=n;function nt(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r180`),t.addEventListener(`webglcontextlost`,pn,!1),t.addEventListener(`webglcontextrestored`,mn,!1),t.addEventListener(`webglcontextcreationerror`,hn,!1),j===null){let t=`webgl2`;if((j=nt(t,e))===null)throw nt(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let rt,it,M,at,N,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,en,tn,nn,on,sn,cn,ln;function dn(){rt=new d1(j),rt.init(),sn=new t6(j,rt),it=new i_(j,rt,e,sn),M=new _3(j,rt),it.reversedDepthBuffer&&p&&M.buffers.depth.setReversed(!0),at=new m1(j),N=new t3,ot=new e6(j,rt,M,N,it,sn,at),st=new o_(S),ct=new u1(S),lt=new mg(j),cn=new n_(j,lt),ut=new f1(j,lt,at,cn),dt=new g1(j,ut,lt,at),tn=new h1(j,it,ot),gt=new a_(N),ft=new e3(S,st,ct,rt,it,cn,gt),pt=new c6(S,N),mt=new a3,ht=new f3(rt),en=new t_(S,st,ct,M,dt,m,s),_t=new h3(S,dt,it),ln=new l6(j,at,it,M),nn=new r_(j,rt,at),on=new p1(j,rt,at),at.programs=ft.programs,S.capabilities=it,S.extensions=rt,S.properties=N,S.renderLists=mt,S.shadowMap=_t,S.state=M,S.info=at}dn();let fn=new a6(S,j);this.xr=fn,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let e=rt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=rt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(e){e!==void 0&&(ae=e,this.setSize(re,ie,!1))},this.getSize=function(e){return e.set(re,ie)},this.setSize=function(e,n,r=!0){fn.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(re=e,ie=n,t.width=Math.floor(e*ae),t.height=Math.floor(n*ae),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(re*ae,ie*ae).floor()},this.setDrawingBufferSize=function(e,n,r){re=e,ie=n,ae=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(k)},this.getViewport=function(e){return e.copy(ce)},this.setViewport=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),M.viewport(k.copy(ce).multiplyScalar(ae).round())},this.getScissor=function(e){return e.copy(le)},this.setScissor=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),M.scissor(ee.copy(le).multiplyScalar(ae).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(e){M.setScissorTest(ue=e)},this.setOpaqueSort=function(e){oe=e},this.setTransparentSort=function(e){se=e},this.getClearColor=function(e){return e.copy(en.getClearColor())},this.setClearColor=function(){en.setClearColor(...arguments)},this.getClearAlpha=function(){return en.getClearAlpha()},this.setClearAlpha=function(){en.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(E!==null){let t=E.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=E.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=en.getClearColor(),r=en.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(h[0]=i,h[1]=a,h[2]=o,h[3]=r,j.clearBufferuiv(j.COLOR,0,h)):(g[0]=i,g[1]=a,g[2]=o,g[3]=r,j.clearBufferiv(j.COLOR,0,g))}else r|=j.COLOR_BUFFER_BIT}t&&(r|=j.DEPTH_BUFFER_BIT),n&&(r|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),j.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,hn,!1),en.dispose(),mt.dispose(),ht.dispose(),N.dispose(),st.dispose(),ct.dispose(),dt.dispose(),cn.dispose(),ln.dispose(),ft.dispose(),fn.dispose(),fn.removeEventListener(`sessionstart`,tr),fn.removeEventListener(`sessionend`,nr),P.stop()};function pn(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),C=!0}function mn(){console.log(`THREE.WebGLRenderer: Context Restored.`),C=!1;let e=at.autoReset,t=_t.enabled,n=_t.autoUpdate,r=_t.needsUpdate,i=_t.type;dn(),at.autoReset=e,_t.enabled=t,_t.autoUpdate=n,_t.needsUpdate=r,_t.type=i}function hn(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function gn(e){let t=e.target;t.removeEventListener(`dispose`,gn),function(e){(function(e){let t=N.get(e).programs;t!==void 0&&(t.forEach(function(e){ft.releaseProgram(e)}),e.isShaderMaterial&&ft.releaseShaderCache(e))})(e),N.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=_e);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=pr(e,t,n,r,i);M.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ut.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;cn.setup(i,r,s,n,c);let h,g=nn;if(c!==null&&(h=lt.get(c),(g=on).setIndex(h)),i.isMesh)r.wireframe===!0?(M.setLineWidth(r.wireframeLinewidth*tt()),g.setMode(j.LINES)):g.setMode(j.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),M.setLineWidth(e*tt()),i.isLineSegments?g.setMode(j.LINES):i.isLineLoop?g.setMode(j.LINE_LOOP):g.setMode(j.LINE_STRIP)}else i.isPoints?g.setMode(j.POINTS):i.isSprite&&g.setMode(j.TRIANGLES);if(i.isBatchedMesh){if(i._multiDrawInstances!==null)dr(`THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.`),g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(rt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?lt.get(c).bytesPerElement:1,o=N.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(j,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function _n(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,sr(e,t,n),e.side=0,e.needsUpdate=!0,sr(e,t,n),e.side=2):sr(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),y=ht.get(n),y.init(t),x.push(y),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(y.pushLight(e),e.castShadow&&y.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(y.pushLight(e),e.castShadow&&y.pushShadow(e))}),y.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];_n(a,n,e),r.add(a)}else _n(t,n,e),r.add(t)}}),y=x.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){N.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}rt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let er=null;function tr(){P.stop()}function nr(){P.start()}let P=new pg;P.setAnimationLoop(function(e){er&&er(e)}),typeof self<`u`&&P.setContext(self),this.setAnimationLoop=function(e){er=e,fn.setAnimationLoop(e),e===null?P.stop():P.start()},fn.addEventListener(`sessionstart`,tr),fn.addEventListener(`sessionend`,nr),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(C===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),fn.enabled===!0&&fn.isPresenting===!0&&(fn.cameraAutoUpdate===!0&&fn.updateCamera(t),t=fn.getCamera()),e.isScene===!0&&e.onBeforeRender(S,e,t,E),y=ht.get(e,x.length),y.init(t),x.push(y),me.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),de.setFromProjectionMatrix(me,un,t.reversedDepth),pe=this.localClippingEnabled,fe=gt.init(this.clippingPlanes,pe),v=mt.get(e,b.length),v.init(),b.push(v),fn.enabled===!0&&fn.isPresenting===!0){let e=S.xr.getDepthSensingMesh();e!==null&&rr(e,t,-1/0,S.sortObjects)}rr(e,t,0,S.sortObjects),v.finish(),S.sortObjects===!0&&v.sort(oe,se),(et=fn.enabled===!1||fn.isPresenting===!1||fn.hasDepthSensing()===!1)&&en.addToRenderList(v,e),this.info.render.frame++,fe===!0&&gt.beginShadows();let n=y.state.shadowsArray;_t.render(n,e,t),fe===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=v.opaque,i=v.transmissive;if(y.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++)ar(r,i,e,n[t]);et&&en.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];ir(v,e,r,r.viewport)}}else i.length>0&&ar(r,i,e,t),et&&en.render(e),ir(v,e,t);E!==null&&T===0&&(ot.updateMultisampleRenderTarget(E),ot.updateRenderTargetMipmap(E)),e.isScene===!0&&e.onAfterRender(S,e,t),cn.resetDefaultState(),D=-1,O=null,x.pop(),x.length>0?(y=x[x.length-1],fe===!0&&gt.setGlobalState(S.clippingPlanes,y.state.camera)):y=null,b.pop(),v=b.length>0?b[b.length-1]:null};function rr(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)y.pushLight(e),e.castShadow&&y.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||de.intersectsSprite(e)){r&&ge.setFromMatrixPosition(e.matrixWorld).applyMatrix4(me);let t=dt.update(e),i=e.material;i.visible&&v.push(e,t,i,n,ge.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||de.intersectsObject(e))){let t=dt.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),ge.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ge.copy(e.boundingSphere.center)),ge.applyMatrix4(e.matrixWorld).applyMatrix4(me)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&v.push(e,t,s,n,ge.z,o)}}else i.visible&&v.push(e,t,i,n,ge.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)rr(i[e],t,n,r)}function ir(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;y.setupLightsView(n),fe===!0&&gt.setGlobalState(S.clippingPlanes,n),r&&M.viewport(k.copy(r)),i.length>0&&I(i,t,n),a.length>0&&I(a,t,n),o.length>0&&I(o,t,n),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function ar(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[r.id]===void 0&&(y.state.transmissionRenderTarget[r.id]=new ui(1,1,{generateMipmaps:!0,type:rt.has(`EXT_color_buffer_half_float`)||rt.has(`EXT_color_buffer_float`)?_:u,minFilter:l,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:hr.workingColorSpace}));let a=y.state.transmissionRenderTarget[r.id],o=r.viewport||k;a.setSize(o.z*S.transmissionResolutionScale,o.w*S.transmissionResolutionScale);let s=S.getRenderTarget(),c=S.getActiveCubeFace(),d=S.getActiveMipmapLevel();S.setRenderTarget(a),S.getClearColor(ne),(A=S.getClearAlpha())<1&&S.setClearColor(0xffffff,.5),S.clear(),et&&en.render(n);let f=S.toneMapping;S.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),y.setupLightsView(r),fe===!0&&gt.setGlobalState(S.clippingPlanes,r),I(e,n,r),ot.updateMultisampleRenderTarget(a),ot.updateRenderTargetMipmap(a),rt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,or(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(ot.updateMultisampleRenderTarget(a),ot.updateRenderTargetMipmap(a))}S.setRenderTarget(s,c,d),S.setClearColor(ne,A),p!==void 0&&(r.viewport=p),S.toneMapping=f}function I(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=a.group,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&or(o,t,n,s,l,c)}}function or(e,t,n,r,i,a){e.onBeforeRender(S,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(S,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,S.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,S.renderBufferDirect(n,t,r,i,e,a),i.side=2):S.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(S,t,n,r,i,a)}function sr(e,t,n){t.isScene!==!0&&(t=_e);let r=N.get(e),i=y.state.lights,a=y.state.shadowsArray,o=i.state.version,s=ft.getParameters(e,i.state,a,t,n),c=ft.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?ct:st).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,gn),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return ur(e,s),u}else s.uniforms=ft.getUniforms(e),e.onBeforeCompile(s,S),u=ft.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=gt.uniform),ur(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function cr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=a2.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ur(e,t){let n=N.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function pr(e,t,n,r,i){t.isScene!==!0&&(t=_e),ot.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=E===null?S.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:an,c=(r.isMeshStandardMaterial?ct:st).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(m=S.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,g=h===void 0?0:h.length,_=N.get(r),v=y.state.lights;if(fe===!0&&(pe===!0||e!==O)){let t=e===O&&r.id===D;gt.setState(r,e,t)}let b=!1;r.version===_.__version?_.needsLights&&_.lightsStateVersion!==v.state.version?b=!0:_.outputColorSpace===s?i.isBatchedMesh&&_.batching===!1||!i.isBatchedMesh&&_.batching===!0||i.isBatchedMesh&&_.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&_.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&_.instancing===!1||!i.isInstancedMesh&&_.instancing===!0||i.isSkinnedMesh&&_.skinning===!1||!i.isSkinnedMesh&&_.skinning===!0||i.isInstancedMesh&&_.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&_.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&_.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&_.instancingMorph===!1&&i.morphTexture!==null?b=!0:_.envMap===c?r.fog===!0&&_.fog!==a||_.numClippingPlanes!==void 0&&(_.numClippingPlanes!==gt.numPlanes||_.numIntersection!==gt.numIntersection)?b=!0:_.vertexAlphas===l&&_.vertexTangents===u&&_.morphTargets===d&&_.morphNormals===f&&_.morphColors===p&&_.toneMapping===m?_.morphTargetsCount!==g&&(b=!0):b=!0:b=!0:b=!0:(b=!0,_.__version=r.version);let x=_.currentProgram;b===!0&&(x=sr(r,t,i));let C=!1,w=!1,T=!1,k=x.getUniforms(),ee=_.uniforms;if(M.useProgram(x.program)&&(T=w=C=!0),r.id!==D&&(D=r.id,w=!0),C||O!==e){M.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(j,`projectionMatrix`,e.projectionMatrix),k.setValue(j,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(j,he.setFromMatrixPosition(e.matrixWorld)),it.logarithmicDepthBuffer&&k.setValue(j,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(j,`isOrthographic`,e.isOrthographicCamera===!0),O!==e&&(O=e,T=w=!0)}if(i.isSkinnedMesh){k.setOptional(j,i,`bindMatrix`),k.setOptional(j,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(j,`boneTexture`,e.boneTexture,ot))}i.isBatchedMesh&&(k.setOptional(j,i,`batchingTexture`),k.setValue(j,`batchingTexture`,i._matricesTexture,ot),k.setOptional(j,i,`batchingIdTexture`),k.setValue(j,`batchingIdTexture`,i._indirectTexture,ot),k.setOptional(j,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(j,`batchingColorTexture`,i._colorsTexture,ot));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&tn.update(i,n,x),(w||_.receiveShadow!==i.receiveShadow)&&(_.receiveShadow=i.receiveShadow,k.setValue(j,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(ee.envMap.value=c,ee.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(ee.envMapIntensity.value=t.environmentIntensity),w&&(k.setValue(j,`toneMappingExposure`,S.toneMappingExposure),_.needsLights&&mr(ee,T),a&&r.fog===!0&&pt.refreshFogUniforms(ee,a),pt.refreshMaterialUniforms(ee,r,ae,ie,y.state.transmissionRenderTarget[e.id]),a2.upload(j,cr(_),ee,ot)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(a2.upload(j,cr(_),ee,ot),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(j,`center`,i.center),k.setValue(j,`modelViewMatrix`,i.modelViewMatrix),k.setValue(j,`normalMatrix`,i.normalMatrix),k.setValue(j,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ln.update(n,x),ln.bind(n,x)}}return x}function mr(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(e,t,n){let r=N.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),N.get(e.texture).__webglTexture=t,N.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=N.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let gr=j.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){E=e,w=t,T=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=N.get(e);if(s.__useDefaultFramebuffer!==void 0)M.bindFramebuffer(j.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)ot.setupRenderTarget(e);else if(s.__hasExternalTextures)ot.rebindTextures(e,N.get(e.texture).__webglTexture,N.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&N.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);ot.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=N.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&ot.useMultisampledRTT(e)===!1?N.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,k.copy(e.viewport),ee.copy(e.scissor),te=e.scissorTest}else k.copy(ce).multiplyScalar(ae).floor(),ee.copy(le).multiplyScalar(ae).floor(),te=ue;if(n!==0&&(i=gr),M.bindFramebuffer(j.FRAMEBUFFER,i)&&r&&M.drawBuffers(e,i),M.viewport(k),M.scissor(ee),M.setScissorTest(te),a){let r=N.get(e.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=t;for(let t=0;t<e.textures.length;t++){let i=N.get(e.textures[t]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=N.get(e.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,t.__webglTexture,n)}D=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=N.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){M.bindFramebuffer(j.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(!it.textureFormatReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!it.textureTypeReadable(l)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&(e.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+s),j.readPixels(t,n,r,i,sn.convert(c),sn.convert(l),a))}finally{let e=E===null?null:N.get(E).__webglFramebuffer;M.bindFramebuffer(j.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=N.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){M.bindFramebuffer(j.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(!it.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!it.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,d),j.bufferData(j.PIXEL_PACK_BUFFER,a.byteLength,j.STREAM_READ),e.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+s),j.readPixels(t,n,r,i,sn.convert(l),sn.convert(u),0);let f=E===null?null:N.get(E).__webglFramebuffer;M.bindFramebuffer(j.FRAMEBUFFER,f);let p=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await fr(j,p,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,d),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,a),j.deleteBuffer(d),j.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ot.setTexture2D(e,0),j.copyTexSubImage2D(j.TEXTURE_2D,n,0,0,o,s,i,a),M.unbindTexture()};let _r=j.createFramebuffer(),ei=j.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){a===null&&(i===0?a=0:(dr(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=sn.convert(t.format),_=sn.convert(t.type),v;t.isData3DTexture?(ot.setTexture3D(t,0),v=j.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ot.setTexture2DArray(t,0),v=j.TEXTURE_2D_ARRAY):(ot.setTexture2D(t,0),v=j.TEXTURE_2D),j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,t.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,t.unpackAlignment);let y=j.getParameter(j.UNPACK_ROW_LENGTH),b=j.getParameter(j.UNPACK_IMAGE_HEIGHT),x=j.getParameter(j.UNPACK_SKIP_PIXELS),S=j.getParameter(j.UNPACK_SKIP_ROWS),C=j.getParameter(j.UNPACK_SKIP_IMAGES);j.pixelStorei(j.UNPACK_ROW_LENGTH,h.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,h.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,l),j.pixelStorei(j.UNPACK_SKIP_ROWS,u),j.pixelStorei(j.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=N.get(e),r=N.get(t),h=N.get(n.__renderTarget),g=N.get(r.__renderTarget);M.bindFramebuffer(j.READ_FRAMEBUFFER,h.__webglFramebuffer),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,N.get(e).__webglTexture,i,d+n),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,N.get(t).__webglTexture,a,m+n)),j.blitFramebuffer(l,u,o,s,f,p,o,s,j.DEPTH_BUFFER_BIT,j.NEAREST);M.bindFramebuffer(j.READ_FRAMEBUFFER,null),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||N.has(e)){let n=N.get(e),r=N.get(t);M.bindFramebuffer(j.READ_FRAMEBUFFER,_r),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,ei);for(let e=0;e<c;e++)w?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,n.__webglTexture,i),T?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,r.__webglTexture,a),i===0?T?j.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):j.copyTexSubImage2D(v,a,f,p,l,u,o,s):j.blitFramebuffer(l,u,o,s,f,p,o,s,j.COLOR_BUFFER_BIT,j.NEAREST);M.bindFramebuffer(j.READ_FRAMEBUFFER,null),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?j.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?j.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):j.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):j.texSubImage2D(j.TEXTURE_2D,a,f,p,o,s,g,_,h);j.pixelStorei(j.UNPACK_ROW_LENGTH,y),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,b),j.pixelStorei(j.UNPACK_SKIP_PIXELS,x),j.pixelStorei(j.UNPACK_SKIP_ROWS,S),j.pixelStorei(j.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&j.generateMipmap(v),M.unbindTexture()},this.initRenderTarget=function(e){N.get(e).__webglFramebuffer===void 0&&ot.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ot.setTextureCube(e,0):e.isData3DTexture?ot.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ot.setTexture2DArray(e,0):ot.setTexture2D(e,0),M.unbindTexture()},this.resetState=function(){w=0,T=0,E=null,M.reset(),cn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=hr._getDrawingBufferColorSpace(e),t.unpackColorSpace=hr._getUnpackColorSpace()}},d6=[`meow_1`,`meow_2`,`meow_3`,`meow_4`,`meow_5`,`meow_6`,`meow_7`,`meow_8`,`meow_sad`,`hiss_1`,`yowl_1`,`yowl_2`,`purr_loop`,`purr_loop2`,`chatter_1`,`chatter_2`,`chatter_3`,`chatter_4`,`laowu_1`,`laowu_2`,`laowu_3`],f6=`catfight-garden-voice-v1`,p6={explore:{stepDur:.3125,melody:[0,2,4,-1,4,2,0,-1,1,3,5,-1,4,2,0,-1],harmony:[-1,-1,2,-1,-1,4,-1,-1,-1,-1,3,-1,-1,4,-1,2],melodyHz:[523.25,587.33,659.25,783.99,880,1046.5],bass:[130.81,130.81,110,110,87.31,87.31,98,98],leadVol:.045,bassVol:.06},battle:{stepDur:.2083,melody:[0,0,3,0,4,0,3,2,0,0,3,0,5,4,3,2],harmony:[-1,-1,-1,2,-1,-1,1,-1,-1,-1,-1,2,-1,3,-1,1],melodyHz:[220,261.63,293.66,329.63,392,440],bass:[110,110,87.31,87.31,98,98,82.41,82.41],leadVol:.055,bassVol:.075}},m6={kick:[{text:`去去去！`,rate:1.25,pitch:.85,prefer:`male`},{text:`走开！`,rate:1.3,pitch:.95,prefer:`male`},{text:`哎哟喂！`,rate:1.15,pitch:1.05,prefer:`female`}],laugh:[{text:`哈哈哈哈！`,rate:1.2,pitch:1.15,prefer:`female`},{text:`这猫真逗！`,rate:1.15,pitch:1.05,prefer:`male`}],dance:[{text:`来，一起跳！`,rate:1.1,pitch:1.2,prefer:`female`},{text:`动次打次！`,rate:1.2,pitch:1.1,prefer:`female`}],give:[{text:`给你吃！`,rate:1.1,pitch:1,prefer:`male`},{text:`接着！`,rate:1.2,pitch:1.05,prefer:`any`}],flee:[{text:`妈呀！`,rate:1.3,pitch:1.2,prefer:`female`},{text:`救命啊！`,rate:1.35,pitch:1.1,prefer:`any`}],red:[{text:`反了你了！`,rate:1.1,pitch:.85,prefer:`male`},{text:`岂有此理！`,rate:1.05,pitch:.9,prefer:`male`}],bless:[{text:`善哉，善哉。`,rate:.85,pitch:.9,prefer:`male`},{text:`有慧根。`,rate:.9,pitch:1,prefer:`male`}]},h6=class{ctx=null;master=null;musicBus=null;sfxBus=null;voiceBus=null;noiseBuffer=null;muted=!1;voiceEnabled=!0;speechAvailable=!1;lastSpeechAt=0;chosenVoice=null;chosenVoiceName=null;musicMode=`off`;musicStep=0;nextNoteAt=0;ambientEnabled=!1;ambientAt=3;lastCatMeowAt=0;duckUntil=0;ducked=!1;voiceCues=0;voiceSkipped=0;sfxCues=0;lastVoice=``;samples=new Map;samplesRequested=!1;samplesLoaded=0;samplesFailed=0;shapedCues=0;sampleLog=[];chantSources=[];constructor(){this.speechAvailable=typeof window<`u`&&`speechSynthesis`in window;try{window.localStorage.getItem(f6)===`off`&&(this.voiceEnabled=!1)}catch{}if(this.speechAvailable){this.refreshVoices();try{window.speechSynthesis.addEventListener(`voiceschanged`,()=>this.refreshVoices())}catch{}}}refreshVoices(){if(this.speechAvailable)try{let e=window.speechSynthesis.getVoices().filter(e=>(e.lang||``).toLowerCase().startsWith(`zh`)),t=e.find(e=>/Xiaoxiao|Xiaoyi|Yunxi|Yunyang|Huihui|Kangkang/i.test(e.name))??e.find(e=>/Chinese|中文|普通话/i.test(e.name+e.lang))??e[0]??null;this.chosenVoice=t,this.chosenVoiceName=t?.name??null}catch{this.chosenVoice=null,this.chosenVoiceName=null}}pickVoice(e){if(!this.speechAvailable)return null;try{let t=window.speechSynthesis.getVoices().filter(e=>(e.lang||``).toLowerCase().startsWith(`zh`));return t.length?e===`male`?t.find(e=>/Yunxi|Yunyang|Kangkang|Yunjian|男/i.test(e.name))??this.chosenVoice??t[0]:e===`female`?t.find(e=>/Xiaoxiao|Xiaoyi|Huihui|Yaoyao|Tingting|女/i.test(e.name))??this.chosenVoice??t[0]:this.chosenVoice??t[0]:null}catch{return null}}get isMuted(){return this.muted}get isVoiceEnabled(){return this.voiceEnabled}get mode(){return this.musicMode}async init(){if(this.ctx){this.ctx.state===`suspended`&&await this.ctx.resume();return}let e=window.AudioContext??window.webkitAudioContext;if(e)try{let t=new e,n=t.createGain();n.gain.value=this.muted?0:.6,n.connect(t.destination);let r=t.createGain();r.gain.value=.62,r.connect(n);let i=t.createGain();i.gain.value=1,i.connect(n);let a=t.createGain();a.gain.value=+!!this.voiceEnabled,a.connect(n),this.ctx=t,this.master=n,this.musicBus=r,this.sfxBus=i,this.voiceBus=a;let o=t.createBuffer(1,t.sampleRate,t.sampleRate),s=o.getChannelData(0);for(let e=0;e<s.length;e++)s[e]=Math.random()*2-1;this.noiseBuffer=o,t.state===`suspended`&&await t.resume(),this.loadSamples()}catch{}}async loadSamples(){let e=this.ctx;e&&!this.samplesRequested&&(this.samplesRequested=!0,await Promise.all(d6.map(async t=>{try{let n=await fetch(`/cat-fight/sounds/cats/${t}.mp3`);if(!n.ok)throw Error(`HTTP ${n.status}`);let r=await n.arrayBuffer(),i=await e.decodeAudioData(r);this.samples.set(t,i),this.samplesLoaded=this.samples.size}catch{this.samplesFailed+=1}})))}playSample(e,t={}){let n=this.ctx,r=this.samples.get(e),i=t.bus??this.sfxBus;if(!n||!r||!i)return!1;try{let a=n.currentTime+Math.max(0,t.delay??0),o=n.createBufferSource();o.buffer=r,o.playbackRate.value=Math.max(.5,Math.min(2,t.rate??1));let s=n.createGain(),c=Math.max(.001,t.volume??1);if(o.connect(s).connect(i),t.loopSeconds){let e=t.loopSeconds;o.loop=!0,s.gain.setValueAtTime(1e-4,a),s.gain.exponentialRampToValueAtTime(c,a+.14),s.gain.setValueAtTime(c,a+Math.max(.2,e-.45)),s.gain.exponentialRampToValueAtTime(1e-4,a+e),o.start(a),o.stop(a+e+.06)}else s.gain.value=c,o.start(a);if(t.track){let e={src:o,gain:s};this.chantSources.push(e),o.onended=()=>{let t=this.chantSources.indexOf(e);t>=0&&this.chantSources.splice(t,1)}}return this.sampleLog.push(e),this.sampleLog.length>24&&this.sampleLog.shift(),!0}catch{return!1}}playFormantSample(e,t){let n=this.ctx,r=this.samples.get(e),i=this.sfxBus;if(!n||!r||!i)return!1;try{let a=n.currentTime+Math.max(0,t.delay??0),o=e=>Math.max(.5,Math.min(2,e)),s=o(t.rateCurve?.[0]??t.rate??1),c=o(t.rateCurve?.[1]??s),l=o(t.rateCurve?.[2]??s),u=(s+c+l)/3,d=Math.max(0,Math.min(r.duration-.03,t.offset??0)),f=Math.max(.05,t.duration??(r.duration-d)/u),p=Math.max(.001,t.volume??1),m=n.createBufferSource();m.buffer=r,t.rateCurve?(m.playbackRate.setValueAtTime(s,a),m.playbackRate.linearRampToValueAtTime(c,a+f*.4),m.playbackRate.linearRampToValueAtTime(l,a+f)):m.playbackRate.value=s;let h=n.createGain();h.gain.setValueAtTime(1e-4,a),h.gain.exponentialRampToValueAtTime(p,a+.014),h.gain.setValueAtTime(p,a+Math.max(.03,f-.07)),h.gain.exponentialRampToValueAtTime(1e-4,a+f),h.connect(i);let g=(e,t,r)=>{let i=n.createBiquadFilter();i.type=`bandpass`,i.Q.value=t,i.frequency.setValueAtTime(e[0],a),i.frequency.linearRampToValueAtTime(e[1],a+f*.45),i.frequency.linearRampToValueAtTime(e[2],a+f);let o=n.createGain();o.gain.value=r,m.connect(i),i.connect(o).connect(h)};g(t.f1,t.q?.[0]??6,4.8),g(t.f2,t.q?.[1]??9,2.85),g(t.f3??[2700,2500,2300],t.q?.[2]??11,1);let _=n.createGain();if(_.gain.value=t.direct??.45,m.connect(_).connect(h),m.start(a,d,f*u+.03),m.stop(a+f+.08),t.track){let e={src:m,gain:h};this.chantSources.push(e),m.onended=()=>{let t=this.chantSources.indexOf(e);t>=0&&this.chantSources.splice(t,1)}}return this.shapedCues+=1,this.sampleLog.push(e),this.sampleLog.length>24&&this.sampleLog.shift(),!0}catch{return!1}}stopChantSamples(){for(;this.chantSources.length;){let e=this.chantSources.pop();if(e)try{e.src.onended=null,e.src.stop()}catch{}}}randomBetween(e,t){return e+Math.random()*(t-e)}randomPick(e){return e[Math.floor(Math.random()*e.length)]}playRealCatVoice(e,t){switch(e){case`short`:return this.playSample(this.randomPick([`meow_1`,`meow_2`,`meow_4`,`meow_6`]),{volume:t,rate:this.randomBetween(.96,1.08)});case`long`:return this.playSample(this.randomPick([`meow_5`,`meow_6`,`meow_7`]),{volume:t,rate:this.randomBetween(.94,1.02)});case`kitten`:return this.playSample(this.randomPick([`meow_4`,`meow_8`,`meow_1`]),{volume:t*.85,rate:this.randomBetween(1.22,1.4)});case`trill`:return this.playSample(`meow_8`,{volume:t,rate:this.randomBetween(1.08,1.18)});case`happy`:return this.playSample(this.randomPick([`meow_2`,`meow_3`,`meow_7`]),{volume:t,rate:this.randomBetween(1.02,1.14)});case`sad`:return this.playSample(`meow_sad`,{volume:t,rate:this.randomBetween(.94,1.04)});case`angry`:return this.playSample(this.randomPick([`yowl_2`,`hiss_1`]),{volume:t*.9,rate:this.randomBetween(.95,1.06)});case`yowl`:return this.playSample(this.randomPick([`yowl_1`,`yowl_2`]),{volume:t,rate:this.randomBetween(.96,1.1)});case`growl`:return this.playSample(`hiss_1`,{volume:t*.7,rate:this.randomBetween(.86,.96)});case`purr`:return this.playSample(this.randomPick([`purr_loop`,`purr_loop2`]),{volume:t*.9,rate:this.randomBetween(.95,1.05),loopSeconds:2.4})}}setMuted(e){this.muted=e,this.master&&this.ctx&&this.master.gain.setTargetAtTime(e?0:.6,this.ctx.currentTime,.03),e&&this.speechAvailable&&window.speechSynthesis.cancel()}toggleMute(){return this.setMuted(!this.muted),this.muted}setVoiceEnabled(e){this.voiceEnabled=e;try{window.localStorage.setItem(f6,e?`on`:`off`)}catch{}this.voiceBus&&this.ctx&&this.voiceBus.gain.setTargetAtTime(+!!e,this.ctx.currentTime,.04),!e&&this.speechAvailable&&window.speechSynthesis.cancel()}toggleVoice(){return this.setVoiceEnabled(!this.voiceEnabled),this.voiceEnabled}debugState(){return{hasContext:!!this.ctx,contextState:this.ctx?.state??`none`,muted:this.muted,voiceEnabled:this.voiceEnabled,musicMode:this.musicMode,voiceCues:this.voiceCues,voiceSkipped:this.voiceSkipped,sfxCues:this.sfxCues,lastVoice:this.lastVoice,speechVoice:this.chosenVoiceName,busesReady:!!(this.musicBus&&this.sfxBus&&this.voiceBus),samplesLoaded:this.samplesLoaded,samplesFailed:this.samplesFailed,sampleLog:[...this.sampleLog],shapedCues:this.shapedCues}}setMusic(e){this.musicMode!==e&&(this.musicMode=e,this.musicStep=0,this.nextNoteAt=this.ctx?this.ctx.currentTime+.08:0)}setAmbient(e){this.ambientEnabled=e}duckMusic(e=.9){this.ctx&&(this.duckUntil=Math.max(this.duckUntil,this.ctx.currentTime+e))}update(e){let t=this.ctx,n=this.master;if(t&&n){if(this.musicBus){let e=t.currentTime,n=e<this.duckUntil;n!==this.ducked&&(this.ducked=n,this.musicBus.gain.setTargetAtTime(n?.26:.62,e,n?.05:.25))}if(!this.muted){if(this.musicMode!==`off`&&t.state===`running`){let e=p6[this.musicMode];this.nextNoteAt<t.currentTime-.4&&(this.nextNoteAt=t.currentTime+.05);let n=0;for(;this.nextNoteAt<t.currentTime+.2&&n++<8;)this.scheduleMusicStep(this.nextNoteAt,this.musicStep),this.nextNoteAt+=e.stepDur,this.musicStep++}if(this.ambientEnabled&&(this.ambientAt-=e,this.ambientAt<=0)){this.ambientAt=2.6+Math.random()*4.8;let e=performance.now();if(Math.random()<.24&&e-this.lastCatMeowAt>11e3){this.lastCatMeowAt=e;let t=[`short`,`kitten`,`long`,`trill`,`happy`];this.catVoice(t[Math.floor(Math.random()*t.length)],.42,1)}else if(Math.random()<.08)this.barkAt(t.currentTime+.02,.35);else{let e=1750+Math.random()*900;this.noteAt(e,.07,`sine`,.022,t.currentTime+.02,e*1.28,this.sfxBus),this.noteAt(e*1.12,.06,`sine`,.018,t.currentTime+.11,e*.9,this.sfxBus),Math.random()<.5&&this.noteAt(e*1.2,.05,`sine`,.014,t.currentTime+.2,e*1.35,this.sfxBus)}}}}}scheduleMusicStep(e,t){let n=this.musicMode===`battle`?p6.battle:p6.explore,r=t%16,i=Math.floor(t/16),a=this.musicBus??void 0,o=n.melody[r];if(o>=0){let t=n.melodyHz[o]??440;this.noteAt(t,n.stepDur*.86,`triangle`,n.leadVol,e,void 0,a),this.musicMode===`battle`?this.noteAt(t*2,n.stepDur*.5,`square`,n.leadVol*.24,e,void 0,a):r%4==0&&this.noteAt(t*2,n.stepDur*.35,`sine`,n.leadVol*.3,e,void 0,a),(r===0||r===8)&&this.noteAt(t*.5,n.stepDur*2.4,`sine`,n.leadVol*.6,e,void 0,a)}let s=n.harmony[r];if(s>=0){let t=n.melodyHz[s]??440;this.noteAt(t*1.5,n.stepDur*.6,`triangle`,n.leadVol*.34,e+n.stepDur*.5,void 0,a)}let c=Math.floor(r/4)%8,l=n.bass[(c+i*2)%n.bass.length];r%4==0&&(this.noteAt(l,n.stepDur*3.4,`triangle`,n.bassVol,e,void 0,a),this.musicMode===`battle`&&this.noteAt(l*2,n.stepDur*.7,`sawtooth`,n.bassVol*.25,e,void 0,a)),this.musicMode===`battle`?(r%4==0&&this.kickAt(e,.14),r%4==2&&this.noiseAt(.07,.05,1600,e,5200,a),this.noiseAt(.025,.014,6e3,e,void 0,a)):(r%4==2&&this.noiseAt(.035,.022,4500,e,void 0,a),r%8==0&&this.kickAt(e,.055),r%2==1&&this.noiseAt(.02,.01,7e3,e,void 0,a))}kickAt(e,t){let n=this.ctx,r=this.musicBus??this.master;if(!n||!r)return;let i=n.createOscillator(),a=n.createGain();i.type=`sine`,i.frequency.setValueAtTime(120,e),i.frequency.exponentialRampToValueAtTime(46,e+.12),a.gain.setValueAtTime(1e-4,e),a.gain.exponentialRampToValueAtTime(t,e+.008),a.gain.exponentialRampToValueAtTime(1e-4,e+.14),i.connect(a).connect(r),i.start(e),i.stop(e+.18)}noteAt(e,t,n,r,i,a,o=this.sfxBus){let s=this.ctx;if(!s||!o||r<=0)return;let c=s.createOscillator(),l=s.createGain();c.type=n,c.frequency.setValueAtTime(Math.max(20,e),i),a&&c.frequency.exponentialRampToValueAtTime(Math.max(20,a),i+t),l.gain.setValueAtTime(1e-4,i),l.gain.exponentialRampToValueAtTime(r,i+.014),l.gain.exponentialRampToValueAtTime(1e-4,i+t),c.connect(l).connect(o),c.start(i),c.stop(i+t+.05)}noiseAt(e,t,n,r,i,a=this.sfxBus){let o=this.ctx,s=this.noiseBuffer;if(!o||!a||!s||t<=0)return;let c=o.createBufferSource();c.buffer=s;let l=o.createGain();l.gain.setValueAtTime(1e-4,r),l.gain.exponentialRampToValueAtTime(t,r+.012),l.gain.exponentialRampToValueAtTime(1e-4,r+e);let u=c;if(n){let e=o.createBiquadFilter();e.type=`highpass`,e.frequency.value=n,u=u.connect(e)}if(i){let e=o.createBiquadFilter();e.type=`lowpass`,e.frequency.value=i,u=u.connect(e)}u.connect(l).connect(a),c.start(r),c.stop(r+e+.05)}tone(e,t,n=`sine`,r=.22,i=0,a,o=this.sfxBus){let s=this.ctx;s&&(this.sfxCues+=1,this.noteAt(e,t,n,r,s.currentTime+i,a,o))}noise(e,t=.18,n,r=0,i){let a=this.ctx;a&&this.noiseAt(e,t,n,a.currentTime+r,i,this.sfxBus)}formantSyllable(e){let t=this.ctx,n=e.bus??this.sfxBus;if(!t||!n||e.volume<=0)return;let{at:r,duration:i}=e,a=t.createOscillator();if(a.type=e.wave??`sawtooth`,a.frequency.setValueAtTime(e.f0[0],r),a.frequency.linearRampToValueAtTime(e.f0[1],r+i*.45),a.frequency.linearRampToValueAtTime(e.f0[2],r+i),e.vibrato){let n=t.createOscillator();n.frequency.value=6.5;let o=t.createGain();o.gain.value=e.vibrato,n.connect(o).connect(a.frequency),n.start(r),n.stop(r+i+.05)}let o=t.createGain();o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(e.volume,r+.025),o.gain.setValueAtTime(e.volume,r+i*.55),o.gain.exponentialRampToValueAtTime(1e-4,r+i),o.connect(n);let s=t.createGain();s.gain.value=.16,a.connect(s).connect(o);let c=[[e.f1,6,1],[e.f2,9,.62],[e.f3,11,.28]];for(let[e,n,s]of c){let c=t.createBiquadFilter();c.type=`bandpass`,c.Q.value=n,c.frequency.setValueAtTime(e[0],r),c.frequency.linearRampToValueAtTime(e[1],r+i*.5),c.frequency.linearRampToValueAtTime(e[2]??e[1],r+i);let l=t.createGain();l.gain.value=s*2.2,a.connect(c),c.connect(l).connect(o)}e.breath&&this.noiseAt(i,e.breath,1400,r,5200,n),a.start(r),a.stop(r+i+.06)}catVoice(e,t=1,n=0){let r=this.ctx,i=this.sfxBus;if(!r||!i)return;let a=Math.max(.05,t);if(this.playRealCatVoice(e,Math.min(1.25,.78*a))){this.sfxCues+=1;return}let o=r.currentTime+.01;switch(this.sfxCues+=1,e){case`short`:{let e=560+n*35;this.formantSyllable({at:o,duration:.16,f0:[e,e*1.35,e*.85],f1:[520,980,640],f2:[2100,1300,1050],f3:[3300,3900],volume:.2*a,breath:.05*a}),this.formantSyllable({at:o+.14,duration:.24,f0:[e*.95,e*1.15,e*.7],f1:[760,620,480],f2:[1400,1150,900],f3:[3600,3e3],volume:.18*a,breath:.04*a});break}case`long`:{let e=470+n*25;this.formantSyllable({at:o,duration:.22,f0:[e,e*1.3,e*1.1],f1:[500,820,700],f2:[1900,1400,1200],f3:[3200,3600],volume:.19*a,breath:.05*a}),this.formantSyllable({at:o+.2,duration:.55,f0:[e*1.1,e*1.05,e*.62],f1:[700,560,420],f2:[1350,1100,820],f3:[3400,2700,2500],volume:.17*a,vibrato:8,breath:.04*a});break}case`kitten`:{let e=860+n*40;this.formantSyllable({at:o,duration:.13,f0:[e,e*1.45,e*1.05],f1:[700,1100,820],f2:[2400,1700,1400],f3:[4e3,4500],volume:.16*a,breath:.05*a}),this.formantSyllable({at:o+.15,duration:.2,f0:[e*1.1,e*1.2,e*.85],f1:[850,700,560],f2:[1800,1500,1200],f3:[4200,3600],volume:.13*a});break}case`trill`:{let e=620+n*25;for(let t=0;t<4;t++)this.formantSyllable({at:o+t*.085,duration:.085,f0:[e*(1+t*.05),e*1.25,e*(.95+t*.03)],f1:[650,850,700],f2:[1800,1600,1450],f3:[3500,3800],volume:.1*a});break}case`happy`:{let e=700+n*30;this.formantSyllable({at:o,duration:.14,f0:[e,e*1.5,e*1.15],f1:[600,1e3,760],f2:[2e3,1500,1300],f3:[3500,4200],volume:.17*a,breath:.04*a}),this.formantSyllable({at:o+.16,duration:.3,f0:[e*1.15,e*1.3,e*.9],f1:[820,700,560],f2:[1700,1400,1100],f3:[3800,3200],volume:.16*a,vibrato:7,breath:.04*a});break}case`sad`:{let e=520+n*20;this.formantSyllable({at:o,duration:.35,f0:[e,e*.95,e*.7],f1:[560,500,420],f2:[1500,1300,1050],f3:[3e3,2500,2300],volume:.16*a,vibrato:5,breath:.05*a}),this.formantSyllable({at:o+.36,duration:.5,f0:[e*.75,e*.72,e*.5],f1:[460,400,330],f2:[1200,1e3,820],f3:[2600,2200,2e3],volume:.14*a,vibrato:6,breath:.05*a});break}case`angry`:{let e=420+n*20;this.formantSyllable({at:o,duration:.2,f0:[e*1.1,e*1.5,e*.95],f1:[520,760,520],f2:[1500,1100,850],f3:[2800,2200],volume:.2*a,wave:`square`,breath:.1*a}),this.formantSyllable({at:o+.17,duration:.28,f0:[e,e*1.2,e*.72],f1:[620,480,380],f2:[1300,1e3,780],f3:[2500,2e3],volume:.18*a,wave:`sawtooth`,breath:.08*a}),this.noiseAt(.3,.12*a,2300,o,6e3);break}case`yowl`:{let e=480+n*20;this.formantSyllable({at:o,duration:.45,f0:[e,e*1.45,e*1.35],f1:[500,950,850],f2:[1900,1500,1300],f3:[3400,3800],volume:.22*a,vibrato:9,breath:.07*a}),this.formantSyllable({at:o+.4,duration:.55,f0:[e*1.3,e*1.1,e*.55],f1:[800,640,380],f2:[1400,1100,800],f3:[3200,2500,2100],volume:.2*a,vibrato:12,breath:.07*a});break}case`purr`:{let e=o;for(let t=0;t<7;t++)this.noiseAt(.09,.07*a,120,e+t*.13,420),this.noteAt(74,.09,`triangle`,.05*a,e+t*.13,66,i);break}case`growl`:this.formantSyllable({at:o,duration:.4,f0:[150,170,120],f1:[420,500,380],f2:[900,800,700],f3:[2200,1900],volume:.15*a,wave:`sawtooth`,vibrato:14,breath:.08*a}),this.noiseAt(.35,.08*a,90,o,380)}}logVoiceCue(e){return this.voiceEnabled?(this.voiceCues+=1,this.lastVoice=e,!0):(this.voiceSkipped+=1,!1)}speak(e,t=1.15,n=1.1,r=.75,i=`any`,a=!1){if(!this.speechAvailable||this.muted||!this.voiceEnabled)return!1;try{a||window.speechSynthesis.cancel();let o=new SpeechSynthesisUtterance(e);o.lang=`zh-CN`,o.rate=t,o.pitch=n,o.volume=Math.min(1,r);let s=this.pickVoice(i);return s&&(o.voice=s),window.speechSynthesis.speak(o),this.lastSpeechAt=performance.now(),!0}catch{return!1}}speechBusy(){if(!this.speechAvailable)return!1;try{return window.speechSynthesis.speaking||window.speechSynthesis.pending}catch{return!1}}laoWu(){let e=this.ctx;if(!e||(this.stopChantSamples(),this.sfxCues+=1,this.duckMusic(1.8),this.playSample(this.randomPick([`laowu_1`,`laowu_2`,`laowu_3`]),{volume:.98,rate:this.randomBetween(.96,1.04),track:!0})))return;let t=e.currentTime+.01;this.formantSyllable({at:t,duration:.3,f0:[260,420,380],f1:[700,920,780],f2:[1600,1900,1400],f3:[3300,3700],volume:.17,vibrato:8,breath:.05}),this.formantSyllable({at:t+.27,duration:.7,f0:[380,360,220],f1:[780,560,360],f2:[1300,1e3,720],f3:[3200,2600,2250],volume:.17,vibrato:10,breath:.05})}neiGe(){let e=this.ctx;if(!e)return;this.stopChantSamples(),this.sfxCues+=1,this.duckMusic(1.8);let t=!1;for(let e=0;e<5;e++){let n=.45+e*.012;t=this.playFormantSample(this.randomPick([`meow_8`,`meow_6`]),{volume:.95-e*.02,rateCurve:[n,n+.07,n],offset:this.randomBetween(0,.02),duration:.29,delay:e*.31,f1:[480,500,450],f2:[1950,1650,1150],f3:[2800,2650,2400],direct:.56,track:!0})||t}if(t)return;let n=e.currentTime+.01;for(let e=0;e<5;e++){let t=300+e*8,r=n+e*.31;this.formantSyllable({at:r,duration:.13,f0:[t,t*1.12,t],f1:[480,520,450],f2:[1850,2e3,1600],f3:[2800,2900],volume:.15,wave:`sawtooth`,breath:.03}),this.formantSyllable({at:r+.14,duration:.12,f0:[t*.95,t*.9,t*.8],f1:[520,460,400],f2:[1300,1200,1050],f3:[2500,2400],volume:.14,wave:`sawtooth`,breath:.03})}}chantStop(){if(this.stopChantSamples(),this.speechAvailable&&!this.muted)try{window.speechSynthesis.cancel()}catch{}}announce(e,t=1.05,n=1){if(!this.voiceEnabled||performance.now()-this.lastSpeechAt<800)return;this.voiceCues+=1,this.lastVoice=`announce`;let r=this.ctx,i=r?r.currentTime+.01:0;r&&(this.noteAt(880,.35,`sine`,.1,i,void 0,this.voiceBus),this.noteAt(660,.45,`sine`,.1,i+.26,void 0,this.voiceBus),this.noiseAt(.3,.02,800,i,3500,this.voiceBus)),this.speak(e,t,n,.8,`any`)||r&&[523,659,784,659,523].forEach((e,t)=>this.noteAt(e,.22,`triangle`,.1,r.currentTime+.7+t*.2,void 0,this.voiceBus)),this.duckMusic(2.2)}residentVoice(e,t){if(!this.logVoiceCue(`resident:${e}`))return;let n=this.ctx;if(!n)return;let r=m6[e]??m6.laugh,i=r[Math.floor(Math.random()*r.length)];this.speak(i.text,i.rate,i.pitch,.85,i.prefer)||this.babble(e,n.currentTime+.01),this.duckMusic(1)}babble(e,t){let n=e===`laugh`||e===`dance`||e===`give`||e===`bless`,r=n?3:2;for(let e=0;e<r;e++){let r=(n?330:230)*(1+e*.08);this.formantSyllable({at:t+e*.17,duration:.13,f0:[r,r*1.12,r*.92],f1:[n?620:480,n?820:520,500],f2:[n?1600:1150,n?1900:1200,1200],f3:[2700,2800],volume:.11,wave:`sawtooth`,bus:this.voiceBus,breath:.02})}}uiClick(){this.tone(640,.07,`triangle`,.12,0,760)}meow(e=!1,t=1){let n=e?[`kitten`,`happy`,`short`]:[`short`,`long`,`trill`];this.catVoice(n[Math.floor(Math.random()*n.length)],t,Math.floor(Math.random()*3))}catMood(e,t=1){this.catVoice(e,t,Math.floor(Math.random()*3))}hiss(){this.playSample(`hiss_1`,{volume:.92,rate:this.randomBetween(.94,1.08)})?(this.noise(.16,.06,2400),this.sfxCues+=1):(this.noise(.4,.24,2300),this.tone(120,.24,`sawtooth`,.06,0,70),this.catVoice(`growl`,.9,0))}gum(){this.tone(360,.18,`sine`,.1,0,620),this.tone(620,.28,`sine`,.12,.2,870),this.noise(.08,.05,900,.12,2400),this.noise(.06,.07,500,.05,1800),this.noise(.05,.05,600,.32,1900)}heal(){[523,659,784].forEach((e,t)=>this.tone(e,.2,`triangle`,.1,t*.08)),this.catVoice(`trill`,.7,1)}whack(e=!1){this.noise(e?.16:.1,e?.3:.2,320,0,2800),this.tone(e?140:190,e?.2:.12,`sine`,e?.34:.25,0,55),this.noise(.045,e?.2:.13,1500,.005,6500)}crit(){this.whack(!0),this.tone(880,.16,`square`,.08,.02,1320),this.tone(1320,.25,`triangle`,.09,.08,1760),this.noise(.3,.12,1400,.02,6e3),this.catVoice(`yowl`,.75,1)}block(){this.hiss(),this.tone(230,.1,`square`,.1,0,150)}counter(){this.block(),this.tone(880,.14,`triangle`,.08,.05,1240)}click(){this.tone(270,.04,`square`,.09,0,300)}fightStart(){this.tone(196,.22,`sawtooth`,.1,0,220),this.tone(293,.28,`sawtooth`,.1,.18,330),this.tone(392,.4,`sawtooth`,.09,.36,440),this.catVoice(`angry`,.9,Math.floor(Math.random()*3))}win(){[523,659,784,1046].forEach((e,t)=>this.tone(e,.24,`triangle`,.12,t*.11)),[1318,1568].forEach((e,t)=>this.tone(e,.3,`triangle`,.08,.48+t*.1)),this.catVoice(`happy`,.8,0)}lose(){[392,330,262].forEach((e,t)=>this.tone(e,.28,`triangle`,.12,t*.14)),this.catVoice(`sad`,.75,1)}faceUp(){this.tone(660,.12,`triangle`,.1,0,880),this.tone(990,.18,`triangle`,.08,.1)}faceDown(){this.tone(440,.15,`triangle`,.1,0,300)}eventBell(){[523,659,784,1046].forEach((e,t)=>this.tone(e,.4,`sine`,.08,t*.08))}kick(){this.noise(.2,.3,150,0,1600),this.tone(110,.25,`sine`,.32,0,45),this.tone(700,.3,`triangle`,.08,.05,140),this.catVoice(`yowl`,.8,2)}eat(){this.noise(.11,.14,700,0,2800),this.noise(.1,.11,500,.13,2200),this.tone(440,.12,`sine`,.05,.14,620)}sleep(){this.tone(330,.7,`sine`,.06,0,220),this.tone(260,.9,`sine`,.05,.5,170),this.catVoice(`purr`,.8,0)}dash(){this.noise(.22,.12,900,0,4200),this.tone(300,.16,`sine`,.1,0,520)}swing(){this.noise(.14,.13,1100,0,4600),this.tone(420,.12,`sine`,.06,0,250)}bubblePop(){this.tone(900,.08,`sine`,.14,0,320),this.noise(.05,.1,1200,.01,4e3)}combo(e=0){let t=520+e%6*70;this.tone(t,.06,`square`,.07,0,t*1.35)}clash(){this.noise(.08,.16,600,0,3600),this.tone(240,.1,`triangle`,.14,0,120),this.catVoice(`short`,.45,Math.floor(Math.random()*3))}cheer(){this.noise(.5,.07,700,0,2600),[660,880,1100].forEach((e,t)=>this.tone(e,.22,`triangle`,.05,t*.08))}bark(){this.barkAt(this.ctx?this.ctx.currentTime+.01:0,1)}barkAt(e,t){let n=this.sfxBus;this.ctx&&n&&(this.noiseAt(.06,.1*t,300,e,1600,n),this.noteAt(290,.1,`sawtooth`,.12*t,e,160,n),this.noteAt(250,.1,`sawtooth`,.1*t,e+.16,140,n),this.noiseAt(.05,.08*t,400,e+.16,1500,n))}purr(){this.catVoice(`purr`,1,0)}footstep(e=`road`){let t=this.ctx;if(!t)return;let n=t.currentTime+.005;e===`grass`?this.noiseAt(.06,.035,600,n,2400,this.sfxBus):(this.noiseAt(.035,.04,900,n,3200,this.sfxBus),this.noteAt(e===`stone`?110:85,.04,`sine`,.03,n,60,this.sfxBus)),this.sfxCues+=1}},W={maxHp:105,maxMorale:100,gazeMs:1e3,gazeRadius:3.4,gazeHalfAngleDeg:25,noticeRadius:4.8,noticeHalfAngleDeg:38,q:{morale:7,castMs:450,cooldownMs:220},c:{morale:18,castMs:1050,cooldownMs:350},x:{activeStartMs:80,activeEndMs:420,totalMs:560,cooldownMs:2200,counterWindowMs:2500,staggerMs:750,moraleGain:6},g:{castMs:1350,heal:28,cooldownMs:4e3},attack:{lightWindupMs:160,lightRecoveryMs:300,heavyWindupMs:240,heavyRecoveryMs:420,heavyMultiplier:1.45,heavyFlat:2,critMultiplier:1.6,lightMoraleCost:12,heavyMoraleCost:35,range:3.3},hitStaggerMs:320,escapeHoldMs:1500,grapple:{holdMs:650,durationMs:3e3,minClickIntervalMs:80,maxClicks:37,baseDamage:10,perDiff:1.4,maxDamage:42,winnerMorale:18,winnerFace:2,loserStaggerMs:1200},face:{win:5,lose:-3,escape:-3,hahakiSuccess:1,residentKick:-3,residentGift:1,residentHappy:1,residentAngry:-1,litterSeen:-2},battleCooldownMs:3500,npcRecoverMs:7e3};function G(e,t,n){return Math.min(n,Math.max(t,e))}function g6(e){let t=function(e){return G(e,0,W.maxMorale)}(e);return Math.round(t<=52?3+23/52*t:26+.3125*(t-52))}function _6(e,t={}){let n=g6(e);return t.heavy&&(n=Math.round(n*W.attack.heavyMultiplier+W.attack.heavyFlat)),t.crit&&(n=Math.round(n*W.attack.critMultiplier)),n}function eb(e,t){let n=G(Math.floor(e),0,W.grapple.maxClicks)-G(Math.floor(t),0,W.grapple.maxClicks);if(n===0)return{winner:`draw`,damage:0,diff:0};let r=Math.min(W.grapple.maxDamage,W.grapple.baseDamage+Math.floor(Math.abs(n)*W.grapple.perDiff));return{winner:n>0?`self`:`enemy`,damage:r,diff:n}}function tb(e){return e>=100?`幸福花园传说`:e>=60?`幸福花园猫霸`:e>=30?`有点名堂的猫`:e>=0?`小区新面孔`:`远近闻名的显眼包`}var nb=[{value:`#f1e2c8`,label:`奶油白`},{value:`#e89a52`,label:`橘子汽水`},{value:`#a56c45`,label:`焦糖狸花`},{value:`#8c929c`,label:`水泥灰`},{value:`#3b3532`,label:`煤球黑`},{value:`#f7f1e7`,label:`云朵白`}],rb=[{value:`#e8b53f`,label:`琥珀`},{value:`#73bf6b`,label:`薄荷绿`},{value:`#66a9e8`,label:`湖水蓝`},{value:`#c96d3d`,label:`铜橙`}],ib=[{value:`tabby`,label:`虎斑`},{value:`cow`,label:`奶牛`},{value:`calico`,label:`三花`},{value:`solid`,label:`纯色`}],ab=[{value:`none`,label:`不戴`},{value:`collar`,label:`项圈`},{value:`strawhat`,label:`草帽`},{value:`sunglasses`,label:`墨镜`},{value:`backpack`,label:`小书包`},{value:`scarf`,label:`红围巾`}],ob=[{value:.9,label:`小巧`},{value:1,label:`标准`},{value:1.1,label:`壮实`}],sb=[{value:`long`,label:`长尾`},{value:`short`,label:`短尾`}],cb=[{value:`normal`,label:`标准耳`},{value:`tall`,label:`大耳朵`}],lb={name:`小橘`,fur:`#e89a52`,pattern:`tabby`,eye:`#e8b53f`,accessory:`collar`,size:1,tail:`long`,ears:`normal`},ub=[{id:`peilian`,name:`陪练猫`,title:`广场常驻陪练 · 新人友好`,quote:`来嘛，先学哈气，再学还手。`,fur:`#969ca7`,pattern:`tabby`,eye:`#e8b53f`,accessory:`none`,size:1,tail:`long`,ears:`normal`,home:[2,21],aggression:.68,skill:.25,chantPreference:.22,healer:.22},{id:`louzhang`,name:`楼长橘`,title:`榕树广场话事猫`,quote:`面子不是给的，是拍出来的。`,fur:`#e89a52`,pattern:`tabby`,eye:`#e8b53f`,accessory:`collar`,size:1.04,tail:`long`,ears:`normal`,home:[-4,4],aggression:.88,skill:.38,chantPreference:.48,healer:.35},{id:`meiqiu`,name:`三单元煤球`,title:`夜间巡逻队队长`,quote:`你瞅啥？我瞅你咋地？`,fur:`#3b3532`,pattern:`solid`,eye:`#e8b53f`,accessory:`none`,size:.96,tail:`long`,ears:`normal`,home:[9,28],aggression:1.08,skill:.46,chantPreference:.55,healer:.42},{id:`ahuang`,name:`车棚阿黄`,title:`面包车看护员`,quote:`这片车位，归我管。`,fur:`#d4a85f`,pattern:`cow`,eye:`#c96d3d`,accessory:`backpack`,size:1.02,tail:`short`,ears:`normal`,home:[33,26],aggression:.95,skill:.34,chantPreference:.36,healer:.38},{id:`kuaidi`,name:`快递柜常客`,title:`纸箱鉴赏家`,quote:`纸箱不咬人，但我会。`,fur:`#f0e4d1`,pattern:`cow`,eye:`#66a9e8`,accessory:`sunglasses`,size:1,tail:`long`,ears:`normal`,home:[42,-15],aggression:.78,skill:.55,chantPreference:.42,healer:.5},{id:`dun`,name:`花坛墩墩`,title:`花坛压边大师`,quote:`别挤，我的肚子没有挪窝键。`,fur:`#f3e8d8`,pattern:`calico`,eye:`#73bf6b`,accessory:`collar`,size:1.1,tail:`short`,ears:`normal`,home:[-20,38],aggression:.64,skill:.32,chantPreference:.3,healer:.55},{id:`zhexue`,name:`车顶哲学家`,title:`喜欢站高处的猫`,quote:`万物皆可猫抓板。`,fur:`#8c929c`,pattern:`tabby`,eye:`#e8b53f`,accessory:`strawhat`,size:1,tail:`long`,ears:`normal`,home:[32,31],aggression:.58,skill:.64,chantPreference:.58,healer:.48},{id:`banban`,name:`广场舞跟班`,title:`音响旁的节奏猫`,quote:`动次打次，爪子跟上。`,fur:`#a56c45`,pattern:`tabby`,eye:`#73bf6b`,accessory:`none`,size:.95,tail:`long`,ears:`tall`,home:[13,13],aggression:.9,skill:.41,chantPreference:.4,healer:.3},{id:`baoan`,name:`小卖部保安`,title:`火腿肠守护者`,quote:`先证明你不是来偷火腿肠的。`,fur:`#f7f1e7`,pattern:`solid`,eye:`#66a9e8`,accessory:`sunglasses`,size:1.02,tail:`long`,ears:`normal`,home:[-13,27],aggression:.82,skill:.5,chantPreference:.46,healer:.36}],db=[{id:`grandpa`,name:`纳凉大爷`,title:`榕树广场 · 资深乘凉选手`,style:`grandpa`,home:[-14,17],patrolRadius:4,shirt:`#e6dcc8`,pants:`#4d5966`},{id:`auntieA`,name:`广场舞大妈`,title:`音响一开，谁也不爱`,style:`auntie`,home:[8,15],patrolRadius:4.5,shirt:`#e56f8d`,pants:`#5a3d4a`},{id:`auntieB`,name:`遛弯阿姨`,title:`篮球场边的情报中心`,style:`auntie`,home:[33,13],patrolRadius:5,shirt:`#67b28f`,pants:`#3f4c5b`},{id:`delivery`,name:`外卖小哥`,title:`电瓶车还没熄火`,style:`delivery`,home:[20,48],patrolRadius:4.5,shirt:`#f1bc30`,pants:`#2d3c4a`},{id:`courier`,name:`快递小哥`,title:`快递柜附近常住人口`,style:`courier`,home:[41,-21],patrolRadius:4,shirt:`#3d77b9`,pants:`#2d3c4a`},{id:`shopkeeper`,name:`小卖部老板`,title:`什么都有，就是没有赊账`,style:`shopkeeper`,home:[-16,35],patrolRadius:2.5,shirt:`#c96b4b`,pants:`#463f3a`},{id:`whiteRobe`,name:`白衣居士`,title:`精神状态：深不可测`,style:`whiteRobe`,home:[0,55],patrolRadius:8,shirt:`#f2f0e9`,pants:`#e7e3d8`},{id:`walker`,name:`遛狗大叔`,title:`柯基的专职铲屎官`,style:`walker`,home:[22,38],patrolRadius:6,shirt:`#7f9a6a`,pants:`#4a4f58`}],fb={grandpa:[{id:`kick`,weight:.2,mental:`正在活动筋骨`,line:`大爷抬腿就是一脚：“去去去，别耽误我下棋！”`},{id:`give`,weight:.26,mental:`想喂你`,line:`大爷从兜里摸出半根火腿肠：“瘦了。”`},{id:`happy`,weight:.22,mental:`笑得很有节奏`,line:`大爷笑得蒲扇直抖：“这猫还会哈气！”`},{id:`red`,weight:.17,mental:`已红温`,line:`大爷把棋盘一拍：“我让你哈！”`},{id:`callCats`,weight:.15,mental:`准备摇猫`,line:`大爷朝树荫下喊了一嗓子：“楼长！有人砸场子！”`}],auntie:[{id:`dance`,weight:.34,mental:`正在等下一拍`,line:`大妈当场扭了一段：“来，跟姐跳！”`},{id:`happy`,weight:.2,mental:`已笑出鹅叫`,line:`大妈笑到音响都破音了。`},{id:`kick`,weight:.14,mental:`准备踢你一脚`,line:`大妈小碎步上前：“别碰我音响！”`},{id:`give`,weight:.12,mental:`想喂你`,line:`大妈塞给你一块小饼干：“会哈气的小猫有零食。”`},{id:`callCats`,weight:.12,mental:`准备摇猫`,line:`大妈对着花坛喊：“墩墩！出来评评理！”`},{id:`flee`,weight:.08,mental:`被吓了一跳`,line:`大妈拎着音响退了两步，又觉得没面子。`}],delivery:[{id:`give`,weight:.42,mental:`手上正好有吃的`,line:`外卖小哥从保温箱里摸出个鸡腿：“别给差评啊。”`},{id:`flee`,weight:.18,mental:`还有三单要超时`,line:`外卖小哥边跑边喊：“猫哥让让！”`},{id:`kick`,weight:.14,mental:`正在赶时间`,line:`外卖小哥脚尖一点，你起飞了。`},{id:`red`,weight:.14,mental:`已红温`,line:`外卖小哥看了一眼倒计时，脸都绿了。`},{id:`happy`,weight:.12,mental:`发现新乐子`,line:`外卖小哥掏出手机：“这猫成精了。”`}],courier:[{id:`give`,weight:.32,mental:`准备拆箱`,line:`快递小哥塞给你一小袋冻干：“赠品，不算钱。”`},{id:`kick`,weight:.2,mental:`纸箱不能挠`,line:`快递小哥护着包裹，一脚下意识就出去了。`},{id:`happy`,weight:.2,mental:`已经笑麻了`,line:`快递小哥笑得扫码枪都拿反了。`},{id:`red`,weight:.16,mental:`已红温`,line:`快递小哥把三轮车锁一拧：“今天谁都别想下班。”`},{id:`flee`,weight:.12,mental:`快递柜还没关`,line:`快递小哥头也不回地冲向了快递柜。`}],shopkeeper:[{id:`give`,weight:.36,mental:`想做你生意`,line:`小卖部老板扔来一根淀粉肠：“开业大酬宾。”`},{id:`kick`,weight:.2,mental:`正在护货架`,line:`老板一脚把门口的纸箱踢飞，你顺势被送走了。`},{id:`red`,weight:.2,mental:`已红温`,line:`老板把计算器拍得啪啪响：“这猫又来拆台！”`},{id:`happy`,weight:.24,mental:`看热闹不嫌事大`,line:`老板笑得直拍柜台：“表演一个，给你免单。”`}],whiteRobe:[{id:`bless`,weight:.4,mental:`深不可测`,line:`白衣居士点点头：“你这一哈，有慧根。”`},{id:`happy`,weight:.2,mental:`已经看开了`,line:`白衣居士笑了笑，衣角被风吹得很有戏。`},{id:`give`,weight:.2,mental:`想喂你`,line:`白衣居士递来一块小鱼干：“缘。”`},{id:`kick`,weight:.2,mental:`在人间修行`,line:`白衣居士抬脚轻点，你被一股神秘力量送走了。`}],walker:[{id:`give`,weight:.28,mental:`想喂你`,line:`遛狗大叔掏出狗狗零食：“柯基能吃，你也能吃。”`},{id:`happy`,weight:.24,mental:`笑得狗都懵了`,line:`遛狗大叔笑得牵引绳直抖，柯基跟着汪汪叫。`},{id:`kick`,weight:.16,mental:`正在护狗`,line:`遛狗大叔下意识一脚：“别吓着我家柯基！”`},{id:`flee`,weight:.16,mental:`狗遛人`,line:`柯基拽着牵引绳就跑，大叔被拖出去三米远。`},{id:`red`,weight:.16,mental:`已红温`,line:`遛狗大叔把牵引绳往手上一缠：“今天必须说道说道。”`}]},pb=[{value:`easy`,label:`轻松`},{value:`normal`,label:`标准`},{value:`hard`,label:`困难`}],mb={easy:{label:`轻松`,hint:`AI 反应慢、不主动出爪，回血最多 1 次 —— 适合先练哈气`,skill:.55,aggression:.6,healer:.55,reaction:.45,cooldown:1.55,healMax:1,npcDuel:.8},normal:{label:`标准`,hint:`AI 数值比旧版下调约 20%，会读条、会哈气、会回血`,skill:.8,aggression:.82,healer:.75,reaction:.78,cooldown:1.15,healMax:2,npcDuel:1},hard:{label:`困难`,hint:`AI 数值高于旧版：出爪更勤、哈气更准、冷却更短`,skill:1.15,aggression:1.12,healer:1.1,reaction:1.12,cooldown:.82,healMax:2,npcDuel:1.15}};function hb(e,t,n){let r=e===`q`?W.q.morale:W.c.morale;return t&&(r*=.8),n&&(r*=.8),Math.max(1,Math.round(r))}function gb(e){let t=1;return e.hunger<15&&(t*=.82),e.water<12&&(t*=.84),e.energy<12&&(t*=.86),e.needLitter>92&&(t*=.92),t}function _b(e,t,n){let r=new L(e),i=new L(t);return`#`+r.lerp(i,n).getHexString()}function e8(e){let t=new L(e);return .2126*t.r+.7152*t.g+.0722*t.b}function K(e,t={}){return new V({color:e,roughness:.82,metalness:0,...t})}function q(e,t,n,r,i){let a=new R(e,t);return a.position.set(...n),r&&a.scale.set(...r),i&&a.rotation.set(...i),a.castShadow=!0,a.receiveShadow=!0,a}function J(e,t,n,r,i=14){return q(new um(1,i,Math.max(8,Math.round(i*.7))),e,t,n,r)}var t8=new F(0,.95,.53),n8=.72,r8=class{group=new B;rig=new B;appearance;height;torso=new B;furMat;furMaterials=[];head=new B;earL;earR;eyeL=new B;eyeR=new B;mouth=new R;bubble;bubbleMat;tailJoints=[];tailRadius=[];legFL=new B;legFR=new B;legBL=new B;legBR=new B;tailPivot=new B;pose=`idle`;poseT=0;time=0;flashT=0;blinkAt=2;blinkT=0;earTwitchAt=4;earTwitchT=0;phase;constructor(e){this.appearance=e,this.phase=Math.random()*Math.PI*2;let t=_b(e.fur,`#2f2822`,.24);this.furMat=K(t,{roughness:.7,metalness:.02}),this.furMaterials.push(this.furMat);let n=_b(e.fur,`#e6dcc6`,.62),r=_b(e.fur,`#d6cbb4`,.5),i=_b(e.fur,`#1a1410`,.55),a=K(n,{roughness:.88}),o=K(r,{roughness:.88}),s=K(i,{roughness:.92});this.furMaterials.push(a,o);let c=n;this.group.add(this.rig);let l=new R(new rm(.5,18),new el({color:`#1e2c1c`,transparent:!0,opacity:.2,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=.015,l.renderOrder=1,this.group.add(l),this.group.scale.setScalar(e.size),this.height=1.32*e.size,this.rig.add(this.torso),this.torso.add(J(this.furMat,[0,.64,-.05],[.225,.25,.4]),J(this.furMat,[0,.66,.27],[.205,.235,.22]),J(this.furMat,[0,.64,-.36],[.235,.25,.235]),J(o,[0,.54,0],[.185,.2,.34]),J(o,[0,.61,.38],[.155,.18,.115])),this.torso.add(q(new nm(.13,.16,6,12),this.furMat,[0,.83,.44],[.95,1,1],[.85,0,0]),J(a,[0,.77,.39],[.15,.105,.105]),J(a,[0,.72,.46],[.115,.085,.085]),J(a,[-.07,.79,.4],[.072,.068,.078]),J(a,[.07,.79,.4],[.072,.068,.078])),this.addPattern(e.pattern,s,K,a);let u=K(c,{roughness:.9}),d=new nm(.058,.2,5,10),f=t=>{let n=new B;n.position.set(t,.58,.29);let r=q(d,this.furMat,[0,-.14,0]);if(n.add(r),e.pattern===`tabby`)for(let e of[-.08,-.19]){let t=J(s,[0,e,0],[.065,.014,.065],void 0,10);t.castShadow=!1,n.add(t)}n.add(J(a,[0,-.29,0],[.062,.1,.066])),n.add(J(u,[0,-.4,.035],[.078,.05,.11]));for(let e of[-.045,-.015,.015,.045])n.add(J(u,[e,-.407,.118],[.022,.026,.034],void 0,8));let i=K(`#cfc2a6`,{roughness:.45});for(let e of[-.045,-.015,.015,.045]){let t=q(new am(.01,.05,4),i,[e,-.418,.15],void 0,[Math.PI/2,0,0]);t.castShadow=!1,n.add(t)}let o=q(new am(.05,.15,5),this.furMat,[t>0?.045:-.045,-.2,-.02],void 0,[.25,0,t>0?-1.15:1.15]);return o.castShadow=!1,n.add(o),n.add(q(new im(.068,.072,.075,10,1,!0),K(`#4a3524`,{roughness:.85}),[0,-.22,0],void 0,[.05,0,0]),q(new dm(.07,.008,4,10),K(`#8a7448`,{metalness:.5,roughness:.4}),[0,-.18,0],void 0,[Math.PI/2,0,0])),this.rig.add(n),n},p=t=>{let n=new B;if(n.position.set(t,.62,-.35),n.add(J(this.furMat,[0,-.1,.02],[.105,.165,.16],[.25,0,0])),e.pattern===`tabby`)for(let e of[-.17,-.33]){let t=J(s,[0,e,-.05],[.066,.014,.066],void 0,10);t.castShadow=!1,n.add(t)}n.add(q(d,this.furMat,[0,-.27,-.05],[.95,1,.95])),n.add(J(a,[0,-.4,-.03],[.06,.095,.066])),n.add(J(u,[0,-.51,.025],[.08,.05,.115]));for(let e of[-.045,-.015,.015,.045])n.add(J(u,[e,-.516,.114],[.023,.027,.036],void 0,8));let r=K(`#cfc2a6`,{roughness:.45});for(let e of[-.045,-.015,.015,.045]){let t=q(new am(.01,.05,4),r,[e,-.525,.148],void 0,[Math.PI/2,0,0]);t.castShadow=!1,n.add(t)}let i=q(new am(.055,.16,5),s,[t>0?.07:-.07,-.3,-.12],void 0,[.35,0,t>0?-1:1]);return i.castShadow=!1,n.add(i),n.add(q(new im(.062,.066,.07,10,1,!0),K(`#4a3524`,{roughness:.85}),[0,-.34,-.03]),q(new dm(.064,.007,4,10),K(`#8a7448`,{metalness:.5,roughness:.4}),[0,-.305,-.025],void 0,[Math.PI/2,0,0])),this.rig.add(n),n},m=f(-.135),h=f(.135),g=p(-.155),_=p(.155);this.legFL=m,this.legFR=h,this.legBL=g,this.legBR=_,this.tailPivot.position.set(0,.73,-.5),this.rig.add(this.tailPivot);let v=e.tail===`short`,y=v?5:8,b=v?.095:.125,x=this.tailPivot;for(let t=0;t<y;t++){let n=new B;n.position.set(0,0,t===0?0:-b);let r=(.062-t/(y-1)*.03)*(v?1.08:1),i=e.pattern===`tabby`&&t>0&&t%2==0,a=t===y-1,o=a?K(c,{roughness:.9}):i?s:this.furMat,l=q(new nm(r,b*.9,4,8),o,[0,0,-b/2],void 0,[Math.PI/2,0,0]);n.add(l),a&&(n.add(J(K(c,{roughness:.9}),[0,0,-b*.92],[r*1.5,r*1.5,r*1.9],void 0,8)),n.add(q(new am(r*.9,b*1.6,5),K(c,{roughness:.9}),[0,0,-b*1.25],void 0,[-Math.PI/2,0,0]),q(new am(r*.6,b*1.3,5),K(c,{roughness:.9}),[.03,.01,-b*1.1],void 0,[-Math.PI/2,0,.5]))),x.add(n),x=n,this.tailJoints.push(n),this.tailRadius.push(r)}this.head.position.copy(t8),this.rig.add(this.head),this.head.add(J(this.furMat,[0,0,0],[.195,.18,.19]),J(a,[-.115,-.045,.02],[.108,.098,.1]),J(a,[.115,-.045,.02],[.108,.098,.1]),J(a,[0,-.06,.16],[.088,.068,.088]),J(a,[0,-.1,.115],[.07,.055,.075]),J(a,[-.172,-.045,-.01],[.052,.068,.056],[0,0,.5]),J(a,[.172,-.045,-.01],[.052,.068,.056],[0,0,-.5]));for(let e of[-1,1])for(let t=0;t<3;t++)this.head.add(J(s,[e*(.046+t*.014),-.072-t%2*.013,.224],[.006,.006,.004],void 0,6));if(this.head.add(J(K(`#e88b8e`,{roughness:.5}),[0,-.02,.238],[.03,.022,.022],void 0,10)),this.head.add(J(K(`#6d3f3c`,{roughness:.7}),[0,-.085,.206],[.028,.007,.016],void 0,8)),this.mouth=J(K(`#4d2224`,{roughness:.7}),[0,-.095,.2],[.001,.001,.001],void 0,10),this.mouth.castShadow=!1,this.head.add(this.mouth),e.pattern===`tabby`){let e=s;this.head.add(J(e,[0,.165,.04],[.024,.014,.075],void 0,8),J(e,[-.062,.158,.05],[.018,.012,.065],[0,0,-.25],8),J(e,[.062,.158,.05],[.018,.012,.065],[0,0,.25],8))}let S=K(e.eye,{roughness:.22,emissive:e.eye,emissiveIntensity:.4}),C=K(`#100e0d`,{roughness:.2}),w=new el({color:`#ffffff`});for(let t of[-1,1]){let n=t===-1?this.eyeL:this.eyeR;n.position.set(t*.088,.032,.152);let r=q(new um(.056,14,12),S,[0,0,0],[.94,1.08,.52]);r.castShadow=!1;let i=q(new um(.036,12,10),K(_b(e.eye,`#1c1410`,.35),{roughness:.3}),[0,0,.026],[.94,1.08,.36]);i.castShadow=!1;let a=q(new um(.03,10,8),C,[0,0,.036],[.36,1.25,.3]);a.castShadow=!1;let o=q(new um(.011,8,6),w,[t*-.014,.02,.046]);o.castShadow=!1,n.add(r,i,a,o);let c=q(new um(.006,6,5),w,[t*.012,-.014,.048]);c.castShadow=!1;let l=J(s,[0,.05,.03],[.058,.018,.032],[.2,0,0],8);l.castShadow=!1,n.add(c,l),this.head.add(n),this.head.add(J(s,[t*.09,.095,.135],[.045,.012,.04],[0,0,t*-.3],8));for(let e=0;e<4;e++){let n=q(new im(.0028,.0018,.18,4),new el({color:`#fffaf0`,transparent:!0,opacity:.9}),[t*.155,-.05-e*.014,.17],void 0,[0,0,t*(Math.PI/2-.35+e*.16)]);n.rotation.y=t*-.25,n.castShadow=!1,n.receiveShadow=!1,this.head.add(n)}let u=q(new im(.0026,.0016,.22,4),new el({color:`#fffaf0`,transparent:!0,opacity:.85}),[t*.16,-.088,.165],void 0,[0,0,t*(Math.PI/2-.06)]);u.rotation.y=t*-.32,u.castShadow=!1,u.receiveShadow=!1,this.head.add(u)}let T=e.ears===`tall`?1.3:1,E=K(`#e9a7a4`,{roughness:.9}),D=e=>{let t=new B;t.position.set(e*.112,.13,-.015);let n=q(new am(.082,.17,4),this.furMat,[0,.075,0]),r=q(new am(.048,.105,3),E,[0,.055,.02]);r.castShadow=!1;let i=J(a,[0,.04,.035],[.024,.052,.022],void 0,8);i.castShadow=!1,t.add(n,r,i);let o=q(new am(.014,.075,4),a,[0,0,.03],void 0,[Math.PI,0,0]);return o.castShadow=!1,t.add(o,q(new am(.02,.07,4),s,[0,.165,-.005],void 0,[-.1,0,0])),t.rotation.set(-.08,e*.2,e*-.3),t.scale.setScalar(T),this.head.add(t),t};this.earL=D(-1),this.earR=D(1),this.addHeadPattern(e.pattern,s,K),this.addAccessory(e.accessory);let O=(e,t,n,r,i)=>{let a=q(new am(n,r,5),e,t,void 0,i);return a.castShadow=!1,a};this.torso.add(O(a,[-.11,.63,.4],.055,.19,[2.5,0,.25]),O(a,[-.04,.6,.43],.06,.21,[2.65,0,.1]),O(a,[.04,.6,.43],.06,.21,[2.65,0,-.1]),O(a,[.11,.63,.4],.055,.19,[2.5,0,-.25]),O(a,[0,.57,.44],.05,.18,[2.8,0,0]),O(this.furMat,[-.21,.78,.18],.05,.15,[.2,0,-1.15]),O(this.furMat,[.21,.78,.18],.05,.15,[.2,0,1.15]),O(this.furMat,[-.2,.7,-.3],.055,.16,[.1,0,-1]),O(this.furMat,[.2,.7,-.3],.055,.16,[.1,0,1]),O(s,[0,.89,.34],.045,.13,[-.5,0,0]),O(s,[0,.9,.1],.05,.15,[-.55,0,0]),O(s,[0,.89,-.15],.05,.15,[-.55,0,0]),O(s,[0,.87,-.38],.045,.13,[-.6,0,0])),this.head.add(O(a,[-.185,-.055,0],.05,.16,[0,0,1.75]),O(a,[.185,-.055,0],.05,.16,[0,0,-1.75]),O(a,[-.09,-.15,.13],.038,.11,[2.9,0,.25]),O(a,[.09,-.15,.13],.038,.11,[2.9,0,-.25]),O(this.furMat,[0,.185,.05],.04,.12,[-.45,0,0]));for(let e of[-1,1]){let t=J(s,[e*.088,.04,.128],[.085,.08,.035],void 0,8);t.castShadow=!1,this.head.add(t)}this.head.add(q(new z(.007,.085,.012),s,[-.072,.085,.176],void 0,[0,0,.55]),q(new z(.007,.06,.012),s,[-.045,.1,.176],void 0,[0,0,.55])),this.torso.add(q(new z(.012,.1,.02),s,[.205,.7,-.02],void 0,[0,0,.3]),q(new z(.012,.075,.02),s,[.195,.71,.08],void 0,[0,0,.3]));let k=K(`#4d5158`,{metalness:.65,roughness:.45}),ee=K(`#4a3524`,{roughness:.85}),te=K(`#3c2520`,{roughness:.95});this.torso.add(J(k,[-.205,.855,.14],[.115,.08,.14],[.1,0,.35],10),q(new am(.045,.13,5),k,[-.25,.94,.13],void 0,[-.3,0,.6]),q(new dm(.245,.018,5,16),ee,[0,.65,.02],[1,1,.92],[Math.PI/2,0,.62]));for(let[e,t,n]of[[-.095,-.5,.14],[0,-.54,0],[.095,-.5,-.14]])this.torso.add(q(new z(.115,.36,.02),te,[e,.52,t],void 0,[.16,0,n]));this.torso.add(q(new dm(.238,.02,5,18),ee,[0,.6,0],[1,.86,.96],[Math.PI/2,0,0]),q(new z(.07,.055,.02),K(`#b08d4e`,{metalness:.5,roughness:.45}),[0,.6,.355]),q(new z(.1,.11,.07),K(`#3a2c1e`,{roughness:.9}),[.225,.56,.12]),O(a,[-.15,.74,.3],.045,.15,[2.4,0,.5]),O(a,[.15,.74,.3],.045,.15,[2.4,0,-.5]),O(a,[-.08,.48,.06],.04,.12,[2.9,0,.3]),O(a,[.08,.48,.06],.04,.12,[2.9,0,-.3]),O(a,[0,.46,-.1],.045,.13,[2.9,0,0]),O(s,[0,.84,.24],.04,.11,[-.4,0,0]),O(s,[0,.84,-.02],.042,.12,[-.45,0,0]),O(s,[0,.83,-.26],.04,.11,[-.5,0,0])),this.head.add(q(new am(.012,.05,4),K(`#e8e0cf`,{roughness:.4}),[-.032,-.115,.2],void 0,[Math.PI,0,0]),q(new am(.012,.05,4),K(`#e8e0cf`,{roughness:.4}),[.032,-.115,.2],void 0,[Math.PI,0,0])),this.head.add(O(a,[-.1,.135,.14],.03,.085,[.2,0,.9]),O(a,[.1,.135,.14],.03,.085,[.2,0,-.9]),O(a,[0,-.15,.13],.032,.085,[2.95,0,0]),J(a,[-.11,-.075,.18],[.05,.04,.04],[0,0,-.2],8),J(a,[.11,-.075,.18],[.05,.04,.04],[0,0,.2],8)),this.bubbleMat=K(`#ffd0e6`,{transparent:!0,opacity:.84,roughness:.2}),this.bubble=q(new um(.12,16,12),this.bubbleMat,[0,-.14,.32],[.001,.001,.001]),this.bubble.castShadow=!1,this.bubble.visible=!1,this.head.add(this.bubble),this.group.traverse(e=>{let t=e;t.isMesh&&(t.castShadow=t.castShadow!==!1,t.receiveShadow=!0)})}addPattern(e,t,n,r){if(e===`tabby`){let e=new um(1,16,6,0,Math.PI*2,0,Math.PI*.52);for(let[n,r,i]of[[-.3,.226,.25],[-.18,.236,.262],[-.06,.24,.265],[.07,.236,.26],[.18,.224,.248],[.28,.213,.238]]){let a=q(e,t,[0,.635,n],[r*1.01,i*1.01,.022],[.14,0,0]);a.castShadow=!1,this.torso.add(a)}return}if(e===`solid`)return;let i=e===`cow`,a=e8(this.appearance.fur)>.55,o=i?a?`#2f2b2a`:`#f3eadb`:`#d7893f`,s=i?o:`#322a25`,c=n(o,{roughness:.9}),l=n(s,{roughness:.9});this.furMaterials.push(c,l);let u=[[c,.15,.76,-.2,.125,.115,.17],[l,-.16,.72,.02,.11,.13,.15],[c,.04,.78,.2,.12,.09,.13],[l,-.14,.68,-.34,.12,.14,.13],[c,.17,.66,-.02,.075,.12,.11]];for(let[e,t,n,r,i,a,o]of u){let s=J(e,[t,n,r],[i,a,o],void 0,10);s.castShadow=!1,this.torso.add(s)}let d=J(c,[.1,.08,.1],[.085,.07,.085],[0,0,-.3],10);d.castShadow=!1,this.torso.add(d)}addHeadPattern(e,t,n){if(e===`tabby`){let e=t,n=J(e,[-.155,0,.075],[.022,.06,.075],[0,0,.3],8),r=J(e,[.155,0,.075],[.022,.06,.075],[0,0,-.3],8);n.castShadow=!1,r.castShadow=!1,this.head.add(n,r);return}if(e===`solid`)return;let r=e===`cow`,i=e8(this.appearance.fur)>.55,a=J(n(r?i?`#2f2b2a`:`#f3eadb`:`#d7893f`,{roughness:.9}),[-.07,.1,.075],[.1,.085,.1],[0,0,.25],10);a.castShadow=!1,this.head.add(a)}addAccessory(e){if(e!==`none`){if(e===`collar`){let e=K(`#3a2a1d`,{roughness:.85}),t=K(`#c9a35a`,{metalness:.7,roughness:.35}),n=q(new dm(.158,.026,6,18),e,[0,.81,.35],[1,1,1],[Math.PI/2-.35,0,0]),r=q(new dm(.038,.008,5,12),t,[0,.7,.48],void 0,[.2,0,0]),i=q(new um(.03,10,8),t,[0,.668,.5]);this.rig.add(n,r,i);for(let e=-1;e<=1;e++)this.rig.add(q(new am(.02,.07,5),t,[e*.09,.855,.33+Math.abs(e)*.01],void 0,[Math.PI*.1,0,e*.5]))}else if(e===`strawhat`){let e=new B;e.position.set(0,.18,-.01),e.rotation.x=-.1,e.add(q(new im(.31,.32,.022,18),K(`#a98d55`),[0,0,0])),e.add(q(new am(.185,.14,16),K(`#b99e63`),[0,.08,0])),e.add(q(new im(.192,.2,.03,16,1,!0),K(`#6e2a23`),[0,.02,0])),this.head.add(e)}else if(e===`sunglasses`){let e=K(`#151414`,{roughness:.2,metalness:.35});for(let t of[-1,1])this.head.add(q(new z(.15,.065,.022),e,[t*.088,.04,.205],void 0,[0,0,t*-.08]));this.head.add(q(new z(.06,.018,.02),e,[0,.048,.21])),this.eyeL.visible=!1,this.eyeR.visible=!1}else if(e===`backpack`){let e=new B;e.position.set(0,.67,-.56),e.add(q(new z(.3,.34,.14),K(`#3e6fa4`),[0,0,0])),e.add(q(new z(.2,.13,.035),K(`#f1c14b`),[0,-.07,-.085])),e.add(q(new z(.24,.07,.16),K(`#2c5076`),[0,.17,0])),this.rig.add(e)}else if(e===`scarf`){let e=K(`#7e2b26`,{roughness:.92});this.rig.add(q(new dm(.168,.05,8,20),e,[0,.83,.36],[1,1,1],[Math.PI/2-.35,0,0]),q(new z(.1,.24,.035),e,[.09,.69,.46],void 0,[.2,0,.12]),q(new z(.1,.02,.04),K(`#b99755`),[.09,.585,.485],void 0,[.2,0,.12]),q(new z(.055,.2,.03),e,[-.085,.69,.47],void 0,[.3,0,-.16]))}}}setPose(e){this.pose!==e&&(this.pose=e,this.poseT=0)}flash(){this.flashT=.13}get currentPose(){return this.pose}update(e){this.time+=e,this.poseT+=e;let t=this.time+this.phase,n=this.pose,r=Math.sin(t*10.5);Math.sin(t*6.2),this.rig.position.set(0,0,0),this.rig.rotation.set(0,0,0),this.rig.scale.set(1,1,1),this.torso.position.set(0,0,0),this.torso.rotation.set(0,0,0),this.torso.scale.set(1,1,1),this.head.position.copy(t8),this.head.rotation.set(0,0,0),this.head.scale.set(1,1,1),this.mouth.scale.set(.001,.001,.001),this.bubble.visible=!1,this.earL.rotation.set(-.08,-.2,.3),this.earR.rotation.set(-.08,.2,-.3),this.legFL.rotation.set(0,0,0),this.legFR.rotation.set(0,0,0),this.legBL.rotation.set(0,0,0),this.legBR.rotation.set(0,0,0),this.tailPivot.rotation.set(n8,0,0),this.tailPivot.scale.setScalar(1);for(let e=0;e<this.tailJoints.length;e++){let t=this.tailJoints[e];t.rotation.set(-.16-(e>3?.06:0),0,0),t.scale.setScalar(1)}let i=Math.sin(t*2.2)*.012;this.torso.scale.set(1+i*.7,1+i,1+i*.4),this.head.rotation.y=Math.sin(t*.75)*.09,this.head.rotation.x=Math.sin(t*1.1)*.02;for(let e=0;e<this.tailJoints.length;e++){let n=this.tailJoints[e];n.position.set(0,0,e===0?0:-(this.appearance.tail===`short`?.095:.125)),n.rotation.y=Math.sin(t*2.3-e*.55)*(.1+e*.018),n.rotation.x+=Math.sin(t*1.4-e*.4)*.025}this.blinkAt-=e,this.blinkAt<=0&&(this.blinkAt=2.2+Math.random()*3.2,this.blinkT=.13),this.blinkT>0?(this.blinkT-=e,this.eyeL.scale.y=.1,this.eyeR.scale.y=.1):(this.eyeL.scale.y=1,this.eyeR.scale.y=1),this.earTwitchAt-=e,this.earTwitchAt<=0&&(this.earTwitchAt=3.5+Math.random()*5,this.earTwitchT=.24),this.earTwitchT>0&&(this.earTwitchT-=e,this.earL.rotation.z+=Math.sin(this.earTwitchT*50)*.16);let a=e=>{this.mouth.scale.set(.05*e,.062*e,.05*e),this.mouth.position.set(0,-.1,.205)};if(n===`walk`){this.legFL.rotation.x=r*.62,this.legBR.rotation.x=r*.62,this.legFR.rotation.x=-r*.62,this.legBL.rotation.x=-r*.62,this.rig.position.y=Math.abs(r)*.032,this.torso.rotation.x=Math.sin(t*10.5)*.02,this.rig.rotation.z=Math.sin(t*10.5)*.022,this.head.rotation.x=.04+Math.sin(t*21)*.025,this.head.rotation.z=Math.sin(t*10.5)*.02;for(let e=0;e<this.tailJoints.length;e++)this.tailJoints[e].rotation.y=Math.sin(t*7-e*.5)*.15;this.tailPivot.rotation.x=.8999999999999999}else if(n===`sit`){this.rig.position.set(0,-.06,-.03),this.rig.rotation.x=-.1,this.legBL.rotation.x=-1.18,this.legBR.rotation.x=-1.18,this.legFL.rotation.x=.08,this.legFR.rotation.x=.08,this.head.rotation.x-=.04,this.tailPivot.rotation.x=.28;for(let e=0;e<this.tailJoints.length;e++)this.tailJoints[e].rotation.y=Math.sin(t*1.8-e*.4)*.16;this.tailPivot.rotation.y=.55}else if(n===`sleep`){this.rig.position.set(0,-.34,-.02),this.rig.rotation.z=.16,this.legFL.rotation.set(-1.3,0,.2),this.legFR.rotation.set(-1.3,0,-.2),this.legBL.rotation.set(1.25,0,.1),this.legBR.rotation.set(1.25,0,-.1),this.head.position.set(0,.78,.5),this.head.rotation.set(.42,.5,.1),this.torso.scale.set(1.04,.94+i*1.8,1.02),this.tailPivot.rotation.x=.1;for(let e=0;e<this.tailJoints.length;e++)this.tailJoints[e].rotation.y=.34,this.tailJoints[e].rotation.x=-.05;this.eyeL.scale.y=.08,this.eyeR.scale.y=.08}else if(n===`stare`){this.rig.position.set(0,-.02,.02),this.rig.rotation.x=.06,this.head.position.set(0,.9,.55),this.head.rotation.x=-.05,this.head.rotation.y=0,this.legFL.rotation.x=-.12,this.legFR.rotation.x=.1,this.tailPivot.rotation.x=1.05;for(let e=0;e<this.tailJoints.length;e++)this.tailJoints[e].rotation.x=.1+(e>2?.14:0),this.tailJoints[e].rotation.y=Math.sin(t*5-e*.6)*.12;this.earL.rotation.set(-.1,-.3,.22),this.earR.rotation.set(-.1,.3,-.22)}else if(n===`dance`){let e=Math.sin(t*8);this.rig.position.y=Math.abs(e)*.1,this.rig.rotation.z=e*.14,this.rig.rotation.y=Math.sin(t*4)*.2,this.head.rotation.z=e*.22,this.head.rotation.x=-.12+Math.sin(t*16)*.06,this.legFR.rotation.x=-.95-e*.35,this.legFL.rotation.x=-.4+e*.25,this.tailPivot.rotation.x=.95;for(let t=0;t<this.tailJoints.length;t++)this.tailJoints[t].rotation.y=e*.35;a(.5+Math.abs(e)*.4)}else if(n===`talk`)this.head.rotation.x=-.16+Math.sin(t*13)*.07,this.head.rotation.z=Math.sin(t*6)*.05,this.rig.position.y=Math.abs(Math.sin(t*6))*.025,this.legFR.rotation.x=-.75+Math.sin(t*9)*.2,this.tailPivot.rotation.x=.9,a(.35+Math.abs(Math.sin(t*12))*.45);else if(n===`eat`||n===`drink`)this.rig.position.set(0,-.1,.02),this.rig.rotation.x=.12,this.head.position.set(0,.76,.52),this.head.rotation.x=.58+Math.sin(t*12)*.07,this.legFL.rotation.x=-.16,this.legFR.rotation.x=-.16,this.legBL.rotation.x=.16,this.legBR.rotation.x=.16,this.tailPivot.rotation.x=1.05,this.tailPivot.rotation.y=Math.sin(t*3)*.2,a(n===`eat`?.25+Math.abs(Math.sin(t*12))*.3:.1);else if(n===`groom`){this.rig.position.set(0,-.06,-.03),this.rig.rotation.x=-.1,this.legBL.rotation.x=-1.18,this.legBR.rotation.x=-1.18,this.legFR.rotation.x=-2.05+Math.sin(t*7)*.14,this.legFR.rotation.z=-.3,this.head.rotation.x=.36+Math.sin(t*7)*.1,this.head.rotation.z=.3,this.tailPivot.rotation.x=.35,this.tailPivot.rotation.y=.5;for(let e=0;e<this.tailJoints.length;e++)this.tailJoints[e].rotation.y=Math.sin(t*2-e*.4)*.18;this.mouth.scale.set(.02,.01,.02)}else if(n===`stretch`){let e=1-(1-Math.min(this.poseT/.5,1))**2;this.rig.position.set(0,-.04*e,0),this.rig.rotation.x=.06*e,this.torso.rotation.x=.16*e,this.head.position.set(0,.92-.18*e,.56),this.head.rotation.x=.35*e,this.legFR.rotation.x=-1.25*e,this.legFL.rotation.x=-1.1*e,this.legFR.rotation.z=-.14*e,this.legFL.rotation.z=.14*e,this.tailPivot.rotation.x=n8+.55*e;for(let t=0;t<this.tailJoints.length;t++)this.tailJoints[t].rotation.x=-.05+.14*e}else if(n===`stagger`)this.rig.position.y=.015,this.rig.rotation.z=Math.sin(t*38)*.085,this.rig.rotation.x=-.14,this.head.rotation.z=Math.sin(t*38)*.18,this.head.rotation.x=-.1,this.earL.rotation.x=-.75,this.earR.rotation.x=-.75,this.flashEars(),a(.35),this.tailPivot.rotation.x=.4;else if(n===`dead`){this.rig.rotation.z=-Math.PI/2,this.rig.position.set(0,.26,0),this.legFL.rotation.x=-.45,this.legBR.rotation.x=.45,this.legFR.rotation.x=.3,this.legBL.rotation.x=-.3,this.head.rotation.z=.35,this.eyeL.scale.y=.08,this.eyeR.scale.y=.08,this.tailPivot.rotation.x=.2;for(let e of this.tailJoints)e.rotation.y=.24}else if(n===`grapple`){this.rig.position.y=.12+Math.abs(Math.sin(t*18))*.025,this.rig.rotation.x=-.32,this.legFL.rotation.set(-1.35,0,.18),this.legFR.rotation.set(-1.35,0,-.18),this.legBL.rotation.x=.5,this.legBR.rotation.x=.5,this.head.rotation.x=-.2+Math.sin(t*22)*.07,this.head.rotation.z=Math.sin(t*15)*.12,this.tailPivot.rotation.x=1.1,this.tailPivot.scale.setScalar(1.14);for(let e of this.tailJoints)e.rotation.y=Math.sin(t*20)*.26,e.scale.setScalar(1.16);this.rig.rotation.y=Math.sin(t*15)*.14,a(.55+Math.abs(Math.sin(t*22))*.3)}else if(n===`attack`||n===`heavy`||n===`crit`){let e=n===`crit`,t=n===`heavy`,r=Math.min(this.poseT/(e||t?.3:.24),1),i=Math.sin(r*Math.PI),o=e?1.22:t?1.1:1;this.rig.position.y=.05*i*o,this.rig.position.z=.14*i*o,this.rig.rotation.x=-.16*i,this.rig.rotation.y=-.22*i,this.torso.rotation.x=-.1*i,this.legFR.rotation.x=-1.75*i*o,this.legFR.rotation.z=-.18*i,this.legFL.rotation.x=-.3*i,this.legBL.rotation.x=.3*i,this.legBR.rotation.x=-.15*i,this.head.rotation.x=-.12*i,this.head.rotation.z=.1*i*(e?1.6:1),this.tailPivot.rotation.x=.6+.5*i,this.earL.rotation.x=-.3*i,this.earR.rotation.x=-.3*i,a(.3+.5*i),e&&this.torso.scale.set(1.04,1.05,1.04)}else if(n===`q`)this.head.rotation.x=-.32+Math.sin(t*16)*.06,this.rig.position.y=Math.abs(Math.sin(t*14))*.05,this.rig.rotation.x=.08,this.earL.rotation.x=.2,this.earR.rotation.x=.2,this.legFR.rotation.x=-.45,this.tailPivot.rotation.x=1,a(.55+Math.abs(Math.sin(t*16))*.4);else if(n===`c`)this.head.rotation.z=Math.sin(t*19)*.16,this.head.rotation.x=-.1,this.rig.position.y=Math.abs(Math.sin(t*16))*.045,this.rig.rotation.y=Math.sin(t*19)*.12,this.legFR.rotation.x=-.65+Math.sin(t*19)*.25,this.earL.rotation.x=.1,this.earR.rotation.x=.1,a(.45+Math.abs(Math.sin(t*19))*.45);else if(n===`g`){let e=Math.min(1,this.poseT/1.05);this.bubble.visible=!0,this.bubble.scale.setScalar(.12+e*1.32),this.bubble.position.set(0,-.15+e*.03,.32+e*.08),this.head.rotation.x=-.14-e*.1,this.head.rotation.z=Math.sin(t*3.2)*.08,this.legFL.rotation.x=-.55,this.legFR.rotation.x=-.55,this.rig.position.y=Math.sin(t*4)*.015,this.tailPivot.rotation.x=.9,this.tailPivot.rotation.y=Math.sin(t*3.5)*.3,a(.3)}else if(n===`x`){this.rig.scale.set(1.035,1.02,1.035),this.rig.position.y=.035,this.rig.rotation.x=-.14,this.rig.rotation.z=Math.sin(t*36)*.03,this.torso.rotation.x=-.06,this.head.position.set(0,.86,.54),this.head.rotation.x=.08,this.earL.rotation.set(-.55,-.5,.9),this.earR.rotation.set(-.55,.5,-.9),this.legFL.rotation.x=-.55,this.legFR.rotation.x=-.55,this.legBL.rotation.x=.3,this.legBR.rotation.x=.3,this.tailPivot.scale.setScalar(1.16),this.tailPivot.rotation.x=1.35;for(let e of this.tailJoints)e.scale.setScalar(1.3),e.rotation.x=.04,e.rotation.y=Math.sin(t*30)*.08;a(.65+Math.abs(Math.sin(t*26))*.35)}if(this.flashT>0){this.flashT=Math.max(0,this.flashT-e);let t=this.flashT>0;for(let e of this.furMaterials)e.emissive.setHex(t?0xff3a22:0),e.emissiveIntensity=t?.72:0;this.bubbleMat.emissive.setHex(t?0xff3a22:0),this.bubbleMat.emissiveIntensity=t?.5:0}}flashEars(){this.earL.rotation.x=Math.min(this.earL.rotation.x,-.75),this.earR.rotation.x=Math.min(this.earR.rotation.x,-.75)}dispose(){this.group.traverse(e=>{let t=e;t.isMesh&&(t.geometry.dispose(),Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material.dispose())})}},i8=class{group=new B;rig=new B;height=2.15;style;legL;legR;armL;armR;torso;head;eyeGroups=[];blinkAt=2+Math.random()*3;blinkT=0;time;phase;constructor(e,t,n){this.style=e,this.time=0,this.phase=Math.random()*10;let r=e===`grandpa`,i=e===`auntie`,a=e===`whiteRobe`,o=e===`walker`,s=e===`delivery`,c=e===`courier`,l=e===`shopkeeper`,u=K(t,{roughness:.88}),d=K(n,{roughness:.9}),f=K(`#e9bd96`,{roughness:.82}),p=K(`#d9a77e`,{roughness:.85}),m=K(r?`#4a382c`:`#2f2b28`,{roughness:.72}),h=K(`#e6e0d4`,{roughness:.85}),g=K(i?`#f6f1e7`:`#f2ede2`,{roughness:.9}),_=K(r||a||o?`#dcd9d1`:i?`#3a2c2a`:`#2c2420`,{roughness:.95}),v=K(`#3a2a22`,{roughness:.8}),y=K(`#f7f3ea`,{roughness:.85});this.group.add(this.rig);let b=(e,t)=>{let n=new B;n.position.set(e,.9,0),n.add(J(d,[0,-.1,0],[.092,.17,.1])),i?(n.add(q(new nm(.058,.32,5,10),f,[0,-.54,.005])),n.add(q(new im(.062,.058,.1,10),g,[0,-.725,.005]))):o||l?(n.add(q(new nm(.075,.16,5,10),d,[0,-.24,0])),n.add(q(new nm(.06,.24,5,10),f,[0,-.56,.005])),n.add(q(new im(.064,.06,.14,10),g,[0,-.71,.005]))):(n.add(q(new nm(.076,.4,5,10),d,[0,-.44,0])),n.add(q(new im(.06,.056,.1,8),g,[0,-.745,.005]))),n.add(q(new z(.17,.06,.33),h,[0,-.87,.065]));let r=o?K(`#ece7dc`,{roughness:.8}):m;return n.add(J(r,[0,-.815,.075],[.085,.068,.145])),n.add(J(r,[0,-.83,.2],[.072,.045,.055])),o&&n.add(q(new z(.1,.012,.16),K(`#d85a4a`,{roughness:.8}),[0,-.78,.12])),this.rig.add(n),n};this.legL=b(-.135,-1),this.legR=b(.135,1),this.torso=new B,this.rig.add(this.torso);let x=this.torso;if(a){let e=K(`#f3f0e8`,{roughness:.9});x.add(q(new im(.2,.42,1.36,18),e,[0,.86,0])),x.add(q(new im(.205,.225,.3,16),e,[0,1.34,0])),x.add(q(new dm(.212,.032,8,22),K(`#c8b58c`,{roughness:.8}),[0,1.08,0],[1,.84,1],[Math.PI/2,0,0])),x.add(q(new z(.065,.42,.035),K(`#e5dfd0`,{roughness:.9}),[-.075,1.39,.17],void 0,[0,0,.32]),q(new z(.065,.42,.035),K(`#e5dfd0`,{roughness:.9}),[.075,1.39,.17],void 0,[0,0,-.32])),x.add(q(new z(.06,.44,.025),K(`#c8b58c`,{roughness:.85}),[.16,.86,.19],void 0,[.06,0,.08]),q(new z(.05,.38,.022),K(`#b8a479`,{roughness:.85}),[.1,.88,.21],void 0,[.05,0,-.06]))}else{if(x.add(J(u,[0,1.2,0],[.228,.245,.155]),J(u,[0,1.02,.005],[.19,.16,.14]),J(u,[-.238,1.41,0],[.068,.064,.075]),J(u,[.238,1.41,0],[.068,.064,.075])),i){x.add(q(new im(.205,.37,.62,18),K(n,{roughness:.9}),[0,.62,0])),x.add(q(new im(.21,.215,.09,16),K(_b(n,`#3b2a2a`,.35),{roughness:.85}),[0,.93,0]));let e=[`#f6e0a8`,`#f3b6c2`,`#fff4e6`];for(let t=0;t<12;t++){let n=t/12*Math.PI*2+t%2*.26,r=.42+t%4*.105,i=.37-(r-.31)*(.165/.62)+.008,a=J(K(e[t%3],{roughness:.9}),[Math.cos(n)*i,r,Math.sin(n)*i],[.028,.028,.012],[0,Math.PI/2-n,0],8);a.castShadow=!1,x.add(a)}x.add(q(new z(.045,.34,.03),K(_b(t,`#fff6e6`,.45),{roughness:.85}),[-.072,1.2,.152],void 0,[0,0,.04]),q(new z(.045,.34,.03),K(_b(t,`#fff6e6`,.45),{roughness:.85}),[.072,1.2,.152],void 0,[0,0,-.04])),x.add(q(new dm(.07,.012,5,14,Math.PI),K(`#f0c14a`,{roughness:.4,metalness:.35}),[0,1.44,.115],void 0,[.35,0,0]))}else x.add(J(d,[0,.9,0],[.19,.13,.145])),x.add(q(new im(.197,.203,.06,18),K(`#3a2f27`,{roughness:.75}),[0,.99,.005])),x.add(q(new z(.06,.05,.025),K(`#d9b45a`,{roughness:.4,metalness:.3}),[0,.99,.152]));if(r){let e=K(`#8a755a`,{roughness:.95});x.add(J(e,[0,1.18,.015],[.238,.225,.168]),q(new z(.2,.02,.02),K(`#6d5b45`,{roughness:.9}),[-.095,1.25,.168],void 0,[0,0,.45]),q(new z(.2,.02,.02),K(`#6d5b45`,{roughness:.9}),[.095,1.25,.168],void 0,[0,0,-.45]),q(new z(.14,.12,.025),K(`#6d5b45`,{roughness:.9}),[-.1,1.02,.162]));for(let e=0;e<3;e++)x.add(J(K(`#e8d7ad`,{roughness:.5}),[0,1.3-e*.11,.172],[.015,.015,.01],void 0,8));x.add(q(new z(.11,.07,.03),y,[-.07,1.43,.12],void 0,[0,0,.35]),q(new z(.11,.07,.03),y,[.07,1.43,.12],void 0,[0,0,-.35]))}else if(s)x.add(q(new z(.4,.055,.03),K(`#edf3f5`,{roughness:.5,emissive:`#9fb6c2`,emissiveIntensity:.18}),[0,1.28,.146]),q(new z(.36,.045,.03),K(`#edf3f5`,{roughness:.5,emissive:`#9fb6c2`,emissiveIntensity:.18}),[0,1.08,.138]),q(new z(.02,.46,.02),K(`#2c3f55`,{roughness:.8}),[0,1.18,.155]),q(new z(.08,.4,.03),K(`#2c3f55`,{roughness:.8}),[-.17,1.22,.085],void 0,[0,-.6,0]),q(new z(.08,.4,.03),K(`#2c3f55`,{roughness:.8}),[.17,1.22,.085],void 0,[0,.6,0]));else if(c)x.add(q(new z(.15,.06,.03),K(`#e8c14b`,{roughness:.7}),[-.17,1.43,.05]),q(new z(.15,.06,.03),K(`#e8c14b`,{roughness:.7}),[.17,1.43,.05]),q(new z(.15,.12,.025),K(_b(t,`#1e2f44`,.25),{roughness:.85}),[.11,1.16,.15]),q(new z(.05,.72,.03),K(`#6b4c33`,{roughness:.85}),[.02,1.2,.16],void 0,[0,0,.72])),x.add(q(new z(.3,.24,.14),K(`#a97b52`,{roughness:.9}),[.3,.95,.02]));else if(l)x.add(q(new z(.34,.62,.035),K(`#efe5d0`,{roughness:.9}),[0,.94,.148]),q(new z(.16,.13,.03),K(`#d9cdb4`,{roughness:.9}),[-.06,.86,.172]),q(new z(.035,.36,.03),K(`#e3d7bf`,{roughness:.9}),[-.09,1.36,.14],void 0,[.2,0,.08]),q(new z(.035,.36,.03),K(`#e3d7bf`,{roughness:.9}),[.09,1.36,.14],void 0,[.2,0,-.08]),q(new z(.36,.035,.03),K(`#e3d7bf`,{roughness:.9}),[0,1.14,.152]));else if(o)x.add(J(K(`#7f9a6a`,{roughness:.92}),[0,1.19,.005],[.243,.215,.172]),q(new z(.1,.075,.035),y,[-.065,1.43,.115],void 0,[0,0,.35]),q(new z(.1,.075,.035),y,[.065,1.43,.115],void 0,[0,0,-.35]),q(new z(.05,.78,.028),K(`#8d7555`,{roughness:.85}),[.01,1.2,.162],void 0,[0,0,.72]),q(new z(.28,.26,.15),K(`#c9b28a`,{roughness:.92}),[.32,.93,.03]),q(new z(.24,.07,.16),K(`#b39a70`,{roughness:.92}),[.32,1.04,.03]));else{for(let e=0;e<3;e++)x.add(J(K(`#f0d9a8`,{roughness:.5}),[0,1.34-e*.13,.155],[.018,.018,.012],void 0,8));x.add(q(new z(.1,.065,.035),K(_b(t,`#fff6e6`,.4),{roughness:.85}),[-.06,1.43,.115],void 0,[0,0,.35]),q(new z(.1,.065,.035),K(_b(t,`#fff6e6`,.4),{roughness:.85}),[.06,1.43,.115],void 0,[0,0,-.35]))}}this.rig.add(q(new im(.066,.08,.16,12),p,[0,1.5,0])),this.head=new B,this.head.position.set(0,1.74,.015),this.rig.add(this.head);let S=this.head;S.add(J(f,[0,0,0],[.185,.205,.18],void 0,18),J(f,[0,-.105,.04],[.125,.095,.115],void 0,14));for(let e of[-1,1])S.add(J(f,[e*.184,-.015,0],[.036,.062,.04],void 0,10),J(p,[e*.196,-.015,.012],[.018,.036,.02],void 0,8));let C=r||a?y:_;for(let e of[-1,1])S.add(q(new z(.072,.016,.022),C,[e*.072,.074,.168],void 0,[0,0,e*.12]));let w=K(a||r?`#4a3a2c`:i?`#5a3a2c`:`#3b2a20`,{roughness:.35});for(let e of[-1,1]){let t=new B;t.position.set(e*.07,.028,.013),t.add(J(y,[0,0,.145],[.035,.028,.02],void 0,10),J(w,[0,0,.162],[.018,.019,.012],void 0,8),J(K(`#141110`,{roughness:.2}),[0,0,.171],[.008,.01,.005],void 0,6),J(K(`#ffffff`,{roughness:.2}),[e*-.006,.007,.175],[.004,.004,.003],void 0,6)),S.add(t),this.eyeGroups.push(t),S.add(J(f,[e*.07,.049,.163],[.04,.017,.027],[.28,0,e*.08],10),J(p,[e*.07,.006,.166],[.032,.006,.02],void 0,8))}S.add(J(p,[0,-.03,.185],[.03,.042,.04],void 0,10),J(p,[0,-.055,.195],[.034,.022,.03],void 0,8));let T=K(`#a8524a`,{roughness:.7});if(!r&&!a){S.add(J(T,[0,-.1,.161],[.036,.009,.018],void 0,10));let e=q(new dm(.036,.0065,6,12,Math.PI),T,[0,-.1,.168],[1,.55,1],[0,0,Math.PI]);e.castShadow=!1,S.add(e),i&&S.add(J(K(`#d8586a`,{roughness:.5}),[0,-.092,.169],[.032,.009,.013],void 0,8))}if(i)for(let e of[-1,1])S.add(J(K(`#f2b3a4`,{roughness:.9}),[e*.115,-.04,.125],[.04,.03,.02],void 0,8));let E=(e,t=Math.PI*.38)=>q(new um(e,18,12,0,Math.PI*2,0,t),_,[0,.03,-.032]),D=(e=.183)=>J(_,[0,.015,-.095],[e,.155,.095],void 0,12);if(a){S.add(E(.196),D(),J(_,[0,.27,-.02],[.08,.075,.08],void 0,12));let e=q(new im(.012,.012,.34,6),K(`#c9a86a`,{roughness:.4,metalness:.3}),[0,.275,-.02]);e.rotation.z=Math.PI/2-.15,S.add(e),S.add(q(new z(.11,.02,.03),y,[-.072,.085,.165],void 0,[0,0,-.25]),q(new z(.11,.02,.03),y,[.072,.085,.165],void 0,[0,0,.25]),J(y,[0,-.235,.09],[.085,.115,.062],void 0,14),J(y,[-.055,-.09,.155],[.06,.022,.03],void 0,8),J(y,[.055,-.09,.155],[.06,.022,.03],void 0,8))}else if(r){S.add(J(_,[-.165,.02,-.04],[.055,.09,.09],void 0,10),J(_,[.165,.02,-.04],[.055,.09,.09],void 0,10),J(y,[0,-.165,.1],[.105,.07,.07],void 0,14),J(y,[-.05,-.085,.16],[.06,.022,.03],void 0,8),J(y,[.05,-.085,.16],[.06,.022,.03],void 0,8));let e=K(`#2c2622`,{roughness:.4,metalness:.3});for(let t of[-1,1]){let n=new R(new dm(.055,.008,6,18),e);n.position.set(t*.07,.03,.182),S.add(n),S.add(q(new z(.012,.012,.12),e,[t*.185,.04,.1]))}S.add(q(new z(.032,.01,.012),e,[0,.036,.185])),S.add(q(new im(.196,.208,.085,18),K(`#6f665b`,{roughness:.9}),[0,.195,0]),q(new um(.2,18,10,0,Math.PI*2,0,Math.PI*.42),K(`#6f665b`,{roughness:.9}),[0,.185,0]),q(new z(.24,.022,.15),K(`#5d554b`,{roughness:.9}),[0,.16,.2]))}else if(i){S.add(E(.198),D(.19),J(_,[-.158,.02,-.01],[.045,.085,.075],void 0,10),J(_,[.158,.02,-.01],[.045,.085,.075],void 0,10),J(_,[0,.235,-.075],[.115,.105,.105],void 0,12),J(K(`#f0627f`,{roughness:.8}),[.13,.14,.09],[.05,.05,.04],void 0,8),J(K(`#f8d35e`,{roughness:.8}),[.13,.14,.125],[.022,.022,.022],void 0,8));let e=K(`#f0c14a`,{roughness:.35,metalness:.4});for(let t of[-1,1])S.add(J(e,[t*.188,-.085,.02],[.02,.036,.02],void 0,8))}else if(s){let e=K(`#f0b429`,{roughness:.5});S.add(q(new um(.208,18,12,0,Math.PI*2,0,Math.PI*.4),e,[0,.065,-.01]),J(e,[0,.02,-.065],[.21,.2,.165],void 0,14),q(new z(.28,.025,.16),e,[0,.105,.19]),q(new dm(.209,.022,6,22),K(`#2c3f55`,{roughness:.7}),[0,.06,-.02],[1,1,1],[Math.PI/2,0,0]),q(new z(.02,.16,.02),v,[.176,-.02,.02],void 0,[0,0,-.2]),q(new z(.02,.16,.02),v,[-.176,-.02,.02],void 0,[0,0,.2]))}else if(c)S.add(E(.196),D(),q(new im(.196,.205,.1,18),K(`#2f5f99`,{roughness:.85}),[0,.18,0]),q(new z(.25,.022,.14),K(`#28507f`,{roughness:.85}),[0,.135,.19]),J(K(`#e8c14b`,{roughness:.5}),[0,.18,.2],[.03,.03,.012],void 0,8));else if(o){let e=K(`#6f8f5e`,{roughness:.9});S.add(E(.194),J(_,[-.168,0,-.03],[.05,.08,.08],void 0,10),J(_,[.168,0,-.03],[.05,.08,.08],void 0,10),q(new im(.185,.235,.15,18),e,[0,.185,0]),q(new im(.31,.33,.03,20),e,[0,.115,.01]),q(new im(.238,.24,.04,18),K(`#b9925a`,{roughness:.85}),[0,.15,0]))}else S.add(E(.194),J(_,[0,.02,-.09],[.185,.16,.1],void 0,12),J(T,[0,-.085,.163],[.06,.022,.03],void 0,10),q(new im(.19,.203,.07,18),K(`#d9c9a8`,{roughness:.9}),[0,.155,-.005]),J(K(`#d9c9a8`,{roughness:.9}),[.166,.16,-.055],[.036,.03,.032],void 0,8),J(K(`#c9b795`,{roughness:.9}),[.19,.125,-.07],[.026,.045,.022],[.2,0,-.4],8));let O=a?K(`#f3f0e8`,{roughness:.9}):u,k=(e,n)=>{let u=new B;u.position.set(e,1.4,0),u.add(q(new nm(a?.078:.056,.22,5,10),O,[0,-.15,0])),u.add(J(O,[0,-.3,0],[.056,.056,.056],void 0,10));let d=new B;if(d.position.set(0,-.31,0),d.rotation.x=-.3,d.add(q(new nm(a?.07:.046,.22,5,10),a||l||s||c?O:f,[0,-.12,0]),J(f,[0,-.265,.012],[.048,.055,.04],void 0,10),J(f,[-.023,-.33,.024],[.0135,.042,.017],[.14,0,.05],8),J(f,[0,-.338,.028],[.0135,.046,.017],[.14,0,0],8),J(f,[.023,-.33,.024],[.0135,.042,.017],[.14,0,-.05],8),J(f,[-.052,-.272,.04],[.015,.034,.019],[.28,0,.55],8)),a||d.add(q(new dm(.056,.016,5,14),K(t,{roughness:.9}),[0,-.02,0],void 0,[Math.PI/2,0,0])),u.add(d),n===1){if(r){let e=new B;e.position.set(0,-.34,.02);let t=q(new im(.012,.014,.3,6),K(`#8f6a3f`,{roughness:.85}),[0,0,.05],void 0,[Math.PI/2,0,0]),n=q(new im(.23,.23,.018,16),K(`#d8b16e`,{roughness:.9}),[0,0,.28],void 0,[Math.PI/2,0,0]),r=q(new dm(.23,.012,5,18),K(`#b98c4e`,{roughness:.9}),[0,0,.28]);e.add(t,n,r),d.add(e)}else if(l){let e=new B;e.position.set(0,-.3,.02),e.add(q(new im(.02,.022,1.3,6),K(`#8b6a42`,{roughness:.9}),[0,0,0])),e.add(q(new z(.34,.16,.1),K(`#c9a25f`,{roughness:.95}),[0,-.66,.02])),d.add(e)}else s||c?d.add(q(new z(.06,.115,.016),K(`#20262b`,{roughness:.3}),[0,-.31,.06])):o?d.add(q(new dm(.05,.015,6,16),K(`#b94a3a`,{roughness:.8}),[-.01,-.3,.05],void 0,[0,Math.PI/2,0]),q(new im(.012,.012,.26,6),K(`#b94a3a`,{roughness:.85}),[-.06,-.43,.05],void 0,[.1,0,.15])):i&&d.add(q(new im(.012,.012,.22,6),K(`#b33a3a`,{roughness:.85}),[0,-.34,.1],void 0,[Math.PI/2,0,0]),q(new z(.26,.02,.24),K(`#e2545a`,{roughness:.85}),[0,-.34,.3],void 0,[.4,0,0]))}return u.rotation.z=n*.1,this.rig.add(u),u};this.armL=k(-.265,-1),this.armR=k(.265,1),this.group.scale.setScalar(e===`auntie`?.95:e===`walker`?1.02:1)}update(e,t,n,r,i=`none`){this.time+=e;let a=this.time+this.phase,o=Math.sin(a*8.5);this.rig.position.set(0,0,0),this.rig.rotation.set(0,0,0),this.head.rotation.set(0,0,0),this.armL.rotation.set(0,0,-.1),this.armR.rotation.set(0,0,.1),this.legL.rotation.set(0,0,0),this.legR.rotation.set(0,0,0),this.torso.rotation.set(0,0,0),this.head.rotation.y=Math.sin(a*.7)*.14,this.head.rotation.x=Math.sin(a*1.1)*.025,this.rig.position.y=Math.sin(a*2)*.008,this.blinkAt-=e,this.blinkAt<=0&&(this.blinkAt=2.4+Math.random()*3.4,this.blinkT=.16);let s=1;this.blinkT>0&&(this.blinkT-=e,s=.14);for(let e of this.eyeGroups)e.scale.y=s;if(this.rig.rotation.z=Math.sin(a*.9)*.008,t===`walk`)this.legL.rotation.x=o*.6,this.legR.rotation.x=-o*.6,this.armL.rotation.x=-o*.42,this.armR.rotation.x=o*.42,this.rig.position.y=Math.abs(o)*.035,this.rig.rotation.z=Math.sin(a*8.5)*.025;else if(i===`phone`)this.armR.rotation.x=-1.4,this.armR.rotation.z=.26,this.armL.rotation.x=-.25,this.head.rotation.x=.3+Math.sin(a*2.2)*.03,this.torso.rotation.x=.05;else if(i===`sweep`){let e=Math.sin(a*3.8);this.armR.rotation.x=-.72+e*.22,this.armR.rotation.z=.34+e*.24,this.armL.rotation.x=-.35,this.armL.rotation.z=-.16,this.torso.rotation.y=e*.16,this.head.rotation.x=.16,this.head.rotation.y=e*.22}else if(i===`fan`){let e=Math.sin(a*3.2);this.armR.rotation.x=-.95,this.armR.rotation.z=.2+e*.28,this.head.rotation.y=Math.sin(a*.5)*.24}else i===`chat`&&(this.armL.rotation.x=-.5+Math.sin(a*2.6)*.25,this.armL.rotation.z=-.3,this.armR.rotation.x=-.35+Math.sin(a*2.2+1)*.2,this.head.rotation.y=Math.sin(a*1.3)*.25);if(n===`dance`){let e=Math.sin(a*7.5);this.rig.rotation.z=e*.13,this.rig.position.y=Math.abs(e)*.055,this.armL.rotation.z=-2.25+e*.25,this.armR.rotation.z=2.25+e*.25,this.armL.rotation.x=-.2,this.armR.rotation.x=-.2,this.legL.rotation.x=e*.22,this.legR.rotation.x=-e*.22,this.head.rotation.z=e*.16}else if(n===`kick`){let e=Math.sin(Math.min(r/.45,1)*Math.PI);this.legR.rotation.x=-1.45*e,this.legL.rotation.x=.25*e,this.rig.rotation.x=-.2*e,this.armL.rotation.x=-.9*e,this.armR.rotation.x=-.9*e}else if(n===`give`){let e=Math.min(r/.25,1);this.armR.rotation.x=-1.35*e,this.armL.rotation.x=-.35*e,this.head.rotation.x=.12*e}else if(n===`laugh`){let e=Math.abs(Math.sin(a*10));this.rig.position.y=e*.07,this.head.rotation.x=-.25-e*.1,this.torso.rotation.x=-.08,this.armL.rotation.x=-.7,this.armR.rotation.x=-.7}else if(n===`flee`){let e=Math.sin(a*18);this.legL.rotation.x=e*.9,this.legR.rotation.x=-e*.9,this.armL.rotation.x=-e*.6,this.armR.rotation.x=e*.6,this.rig.rotation.x=-.16,this.rig.position.y=Math.abs(e)*.05}else if(n===`bless`)this.armR.rotation.x=-1.4,this.armR.rotation.z=.2,this.head.rotation.x=Math.sin(r*3)*.08,this.armL.rotation.x=-.25;else if(n===`red`){let e=Math.sin(a*16)*.08;this.head.rotation.z=e,this.armL.rotation.z=-.6,this.armR.rotation.z=.6,this.armL.rotation.x=-.35,this.armR.rotation.x=-.35,this.rig.position.y=Math.abs(Math.sin(a*12))*.035}}dispose(){this.group.traverse(e=>{let t=e;t.isMesh&&(t.geometry.dispose(),Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material.dispose())})}},a8=class{group=new B;rig=new B;height=.78;head=new B;legFL=new B;legFR=new B;legBL=new B;legBR=new B;tail=new B;mouth;tongue;time=0;phase=Math.random()*Math.PI*2;pose=`idle`;poseT=0;constructor(){let e=K(`#d18f4d`,{roughness:.9}),t=K(`#f6ead7`,{roughness:.9});this.group.add(this.rig);let n=new R(new rm(.3,14),new el({color:`#1e2c1c`,transparent:!0,opacity:.2,depthWrite:!1}));n.rotation.x=-Math.PI/2,n.position.y=.015,n.renderOrder=1,this.group.add(n),this.rig.add(J(e,[0,.36,-.02],[.15,.145,.3]),J(t,[0,.33,.11],[.105,.11,.2]),J(t,[0,.4,.27],[.105,.095,.085]),J(t,[0,.35,.32],[.085,.075,.07]),J(t,[0,.3,.02],[.09,.07,.2])),this.head.position.set(0,.56,.3),this.rig.add(this.head),this.head.add(J(e,[0,0,0],[.115,.105,.11]),J(t,[0,-.025,.09],[.062,.05,.08]),J(t,[0,.07,.075],[.022,.05,.03]),J(t,[-.1,-.03,0],[.045,.055,.05],[0,0,.4]),J(t,[.1,-.03,0],[.045,.055,.05],[0,0,-.4]),J(K(`#2b2420`,{roughness:.4}),[0,-.005,.165],[.022,.018,.016],void 0,8));for(let n of[-1,1]){let r=q(new am(.062,.155,4),e,[n*.078,.115,0],void 0,[0,0,n*-.22]),i=q(new am(.034,.095,4),K(`#e4a99c`,{roughness:.85}),[n*.075,.115,.032],void 0,[0,0,n*-.22]);i.castShadow=!1,this.head.add(r,i),this.head.add(J(K(`#f7f2e8`,{roughness:.5}),[n*.06,.025,.094],[.025,.024,.018],void 0,8),J(K(`#2b1d14`,{roughness:.3}),[n*.06,.025,.105],[.015,.016,.01],void 0,8),J(K(`#ffffff`,{roughness:.2}),[n*.06-.006,.033,.11],[.004,.004,.003],void 0,6),J(t,[n*.055,.073,.07],[.024,.011,.02],[0,0,n*-.2],8))}this.mouth=J(K(`#4d2224`,{roughness:.7}),[0,-.055,.13],[.001,.001,.001],void 0,8),this.head.add(this.mouth),this.tongue=J(K(`#ef8d9b`,{roughness:.6}),[0,-.07,.15],[.001,.001,.001],void 0,8),this.head.add(this.tongue);let r=(n,r,i)=>{let a=new B;a.position.set(n,i?.28:.3,r),a.add(q(new nm(.042,.16,4,8),e,[0,-.1,0])),a.add(J(t,[0,-.17,.01],[.046,.07,.05])),a.add(J(t,[0,-.22,.02],[.052,.04,.068]));for(let e of[-.022,0,.022])a.add(J(t,[e,-.225,.078],[.018,.02,.028],void 0,8));return this.rig.add(a),a};this.legFL=r(-.085,.19,!0),this.legFR=r(.085,.19,!0),this.legBL=r(-.095,-.2,!1),this.legBR=r(.095,-.2,!1),this.tail.position.set(0,.46,-.28),this.rig.add(this.tail),this.tail.add(J(e,[0,.05,-.03],[.045,.09,.05]),J(t,[0,.115,-.045],[.038,.05,.042]));let i=q(new dm(.1,.018,5,14),K(`#d84a3d`),[0,.48,.24],[1,1,1],[1.15,0,0]);this.rig.add(i),this.rig.add(J(K(`#f0c14a`,{roughness:.35,metalness:.35}),[0,.42,.32],[.026,.03,.026],void 0,10))}setPose(e){this.pose!==e&&(this.pose=e,this.poseT=0)}update(e){this.time+=e,this.poseT+=e;let t=this.time+this.phase,n=Math.sin(t*12);if(this.rig.position.set(0,0,0),this.rig.rotation.set(0,0,0),this.head.rotation.set(0,0,0),this.legFL.rotation.set(0,0,0),this.legFR.rotation.set(0,0,0),this.legBL.rotation.set(0,0,0),this.legBR.rotation.set(0,0,0),this.tail.rotation.set(0,0,0),this.mouth.scale.set(.001,.001,.001),this.tongue.scale.set(.001,.001,.001),this.rig.position.y=Math.sin(t*2.4)*.008,this.head.rotation.y=Math.sin(t*.9)*.16,this.tail.rotation.z=Math.sin(t*9)*.5,this.pose===`walk`)this.legFL.rotation.x=n*.65,this.legBR.rotation.x=n*.65,this.legFR.rotation.x=-n*.65,this.legBL.rotation.x=-n*.65,this.rig.position.y=Math.abs(n)*.03,this.head.rotation.x=Math.sin(t*24)*.04,this.tail.rotation.z=Math.sin(t*8)*.4;else if(this.pose===`sit`)this.rig.position.set(0,-.1,-.02),this.rig.rotation.x=-.18,this.legBL.rotation.x=-1.1,this.legBR.rotation.x=-1.1,this.head.rotation.x=-.08;else if(this.pose===`bark`){let e=Math.abs(Math.sin(t*14));this.head.rotation.x=-.32-e*.12,this.rig.position.y=e*.035,this.mouth.scale.set(.055,.06*e,.05),this.tongue.scale.set(.028,.07*e,.03),this.tail.rotation.z=Math.sin(t*16)*.6}else this.head.rotation.x=.04+Math.sin(t*1.6)*.03,this.tail.rotation.z=Math.sin(t*7)*.35}dispose(){this.group.traverse(e=>{let t=e;t.isMesh&&(t.geometry.dispose(),Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material.dispose())})}},o8=`catfight-garden-profile-v1`;function s8(){return{face:20,stats:{wins:0,losses:0,escapes:0,hahaCount:0,grappleWins:0,events:0,duelsWatched:0,bestFace:20,streak:0,bestStreak:0,npcShares:0}}}function c8(e,t,n=0,r=1e5){return Math.min(r,Math.max(n,Math.round(typeof e==`number`&&Number.isFinite(e)?e:t)))}function l8(){try{let e=window.localStorage.getItem(o8);if(!e)return s8();let t=JSON.parse(e),n=s8();if(!t||typeof t!=`object`)return n;let r=t.stats??{};return{face:c8(t.face,n.face,-999,999),stats:{wins:c8(r.wins,0),losses:c8(r.losses,0),escapes:c8(r.escapes,0),hahaCount:c8(r.hahaCount,0),grappleWins:c8(r.grappleWins,0),events:c8(r.events,0),duelsWatched:c8(r.duelsWatched,0),bestFace:c8(r.bestFace,20,-999,999),streak:c8(r.streak,0),bestStreak:c8(r.bestStreak,0),npcShares:c8(r.npcShares,0)}}}catch{return s8()}}function u8(e){try{window.localStorage.setItem(o8,JSON.stringify(e))}catch{}}function d8(){try{window.localStorage.removeItem(o8)}catch{}}var f8=[{id:`newcomer`,name:`小区新面孔`,desc:`刚搬进幸福花园`,unlocked:()=>!0},{id:`firstWin`,name:`首战告捷`,desc:`赢下第一场猫猫斗`,unlocked:e=>e.stats.wins>=1},{id:`streak3`,name:`三连胜`,desc:`最高连胜达到 3 场`,unlocked:e=>e.stats.bestStreak>=3},{id:`hahaMaster`,name:`哈气大师`,desc:`哈气防反成功 10 次`,unlocked:e=>e.stats.hahaCount>=10},{id:`grappleKing`,name:`缠斗王`,desc:`缠斗获胜 3 次`,unlocked:e=>e.stats.grappleWins>=3},{id:`eventWitness`,name:`神人见证者`,desc:`亲历 10 个随机神人事件`,unlocked:e=>e.stats.events>=10},{id:`spectator`,name:`爱看热闹`,desc:`围观 5 场猫猫互殴`,unlocked:e=>e.stats.duelsWatched>=5},{id:`catFish`,name:`喵友`,desc:`被别的猫投喂 3 次小鱼干`,unlocked:e=>e.stats.npcShares>=3},{id:`face60`,name:`幸福花园猫霸`,desc:`历史最高面子达到 60`,unlocked:e=>e.stats.bestFace>=60},{id:`face100`,name:`幸福花园传说`,desc:`历史最高面子达到 100`,unlocked:e=>e.stats.bestFace>=100},{id:`neverSayDie`,name:`屡败屡战`,desc:`被拍飞 5 次仍然在小区晃悠`,unlocked:e=>e.stats.losses>=5},{id:`runner`,name:`溜之大吉`,desc:`长按 T 成功逃跑 3 次`,unlocked:e=>e.stats.escapes>=3}],p8=new Map;function m8(e,t,n){let r=`${e}|${t}|${n}`,i=p8.get(r);if(i)return i;let a=document.createElement(`canvas`),o=a.getContext(`2d`);if(!o)throw Error(`2D canvas unavailable`);let s=`900 104px "Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif`;o.font=s;let c=o.measureText(e);a.width=Math.ceil(c.width+68),a.height=138;let l=o;l.font=s,l.textAlign=`center`,l.textBaseline=`middle`,l.lineJoin=`round`,l.lineCap=`round`,l.strokeStyle=n,l.lineWidth=20,l.strokeText(e,a.width/2,a.height/2+4),l.fillStyle=t,l.fillText(e,a.width/2,a.height/2+4);let u=l.createLinearGradient(0,10,0,a.height*.55);u.addColorStop(0,`rgba(255,255,255,0.34)`),u.addColorStop(1,`rgba(255,255,255,0)`),l.fillStyle=u,l.fillText(e,a.width/2,a.height/2+4);let d=new _p(a);d.colorSpace=rn,d.anisotropy=2;let f={texture:d,aspect:a.width/a.height};return p8.set(r,f),f}var h8=class{group=new B;floats=[];particles=[];rings=[];slashes=[];particleGeo=new um(1,6,4);ringGeo=new lm(.72,1,28);tmpColor=new L;time=0;constructor(e){e.add(this.group)}text(e,t,n={}){let{texture:r,aspect:i}=m8(e,n.color??`#fff3c4`,n.outline??`#241a12`),a=new ef({map:r,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1}),o=new hf(a),s=n.size??.62;o.position.copy(t),o.scale.set(s*i,s,1),o.renderOrder=60,this.group.add(o);let c=n.life??.95;this.floats.push({sprite:o,material:a,maxLife:c,life:c,vy:n.rise??1.15,drift:n.drift??(Math.random()-.5)*.6,baseSize:s,aspect:i,sway:Math.random()*Math.PI*2})}burst(e,t={}){let n=t.colors??[`#fff0a8`,`#ffd24a`,`#ff9a52`],r=t.count??14,i=t.speed??3.2,a=t.life??.5,o=t.size??.07,s=t.spread??.25;for(let c=0;c<r;c++){let r=new el({color:n[c%n.length],transparent:!0,opacity:1,depthWrite:!1}),l=new R(this.particleGeo,r),u=o*(.6+Math.random()*.8);l.scale.setScalar(u),l.position.set(e.x+(Math.random()-.5)*s,e.y+(Math.random()-.5)*s,e.z+(Math.random()-.5)*s);let d=Math.random()*Math.PI*2,f=(Math.random()-.25)*Math.PI*.8,p=i*(.45+Math.random()*.75),m=new F(Math.cos(d)*Math.cos(f)*p,Math.sin(f)*p+(t.up??1.1),Math.sin(d)*Math.cos(f)*p);this.group.add(l),this.particles.push({mesh:l,material:r,vel:m,spin:new F((Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8),life:a*(.65+Math.random()*.55),maxLife:a,gravity:t.gravity??7.5,drag:1.6,baseScale:u})}}ring(e,t={}){let n=new el({color:t.color??`#ffe9a8`,transparent:!0,opacity:.9,side:2,depthWrite:!1}),r=new R(this.ringGeo,n);r.rotation.x=-Math.PI/2,r.position.set(e.x,.07,e.z),r.scale.setScalar(t.from??.5),r.renderOrder=5,this.group.add(r),this.rings.push({mesh:r,material:n,life:t.life??.42,maxLife:t.life??.42,from:t.from??.5,to:t.to??2.6,flat:!0})}slash(e,t,n=`#fff6dc`){let r=new dm(.46,.036,5,18,Math.PI*.9),i=new el({color:n,transparent:!0,opacity:1,depthWrite:!1,side:2,blending:2}),a=new R(r,i);a.position.copy(e),a.rotation.set(.2,t+Math.PI*.55,(Math.random()<.5?-1:1)*(.7+Math.random()*.5)),a.scale.setScalar(.65),a.renderOrder=8,this.group.add(a),this.slashes.push({mesh:a,material:i,life:.24,maxLife:.24,from:.65,to:1.35})}confetti(e){this.burst(e,{colors:[`#ffd54a`,`#ff7b8f`,`#7fd1ff`,`#9be38a`,`#c8a4ff`,`#ffffff`],count:34,speed:4.6,life:1.15,size:.075,gravity:5.2,up:2.8,spread:.5})}dust(e,t=8){this.burst(e,{colors:[`#e6dcc6`,`#cbbfa7`,`#f2ead7`],count:t,speed:1.5,life:.55,size:.085,gravity:.8,up:.4,spread:.35})}bubbles(e,t=[`#ffd3e8`,`#ffffff`,`#ffb7d9`]){this.burst(e,{colors:t,count:10,speed:1.2,life:.7,size:.055,gravity:-1.4,up:.8,spread:.2})}clear(){for(let e of this.floats)this.group.remove(e.sprite),e.material.dispose();this.floats.length=0;for(let e of this.particles)this.group.remove(e.mesh),e.material.dispose();this.particles.length=0;for(let e of this.rings)this.group.remove(e.mesh),e.material.dispose();this.rings.length=0;for(let e of this.slashes)this.group.remove(e.mesh),e.mesh.geometry.dispose(),e.material.dispose();this.slashes.length=0}update(e){this.time+=e;for(let t=this.floats.length-1;t>=0;t--){let n=this.floats[t];if(n.life-=e,n.life<=0){this.group.remove(n.sprite),n.material.dispose(),this.floats.splice(t,1);continue}let r=1-n.life/n.maxLife,i=r<.16?.55+r/.16*.62:1.17-Math.min(1,(r-.16)/.2)*.17,a=r<.68?1:1-(r-.68)/.32;n.sprite.position.y+=n.vy*e,n.sprite.position.x+=n.drift*e,n.sprite.scale.set(n.baseSize*n.aspect*i,n.baseSize*i,1),n.material.opacity=Math.max(0,a),n.material.rotation=Math.sin(n.sway+r*4)*.06}for(let t=this.particles.length-1;t>=0;t--){let n=this.particles[t];if(n.life-=e,n.life<=0){this.group.remove(n.mesh),n.material.dispose(),this.particles.splice(t,1);continue}n.vel.y-=n.gravity*e,n.vel.multiplyScalar(Math.max(0,1-n.drag*e)),n.mesh.position.addScaledVector(n.vel,e),n.mesh.position.y<.04&&(n.mesh.position.y=.04,n.vel.y=Math.abs(n.vel.y)*.28,n.vel.x*=.7,n.vel.z*=.7),n.mesh.rotation.x+=n.spin.x*e,n.mesh.rotation.y+=n.spin.y*e,n.mesh.rotation.z+=n.spin.z*e;let r=n.life/n.maxLife;n.material.opacity=Math.max(0,Math.min(1,r*1.7)),n.mesh.scale.setScalar(n.baseScale*(.45+r*.75))}for(let t=this.rings.length-1;t>=0;t--){let n=this.rings[t];if(n.life-=e,n.life<=0){this.group.remove(n.mesh),n.material.dispose(),this.rings.splice(t,1);continue}let r=1-n.life/n.maxLife,i=1-(1-r)**2.2;n.mesh.scale.setScalar(n.from+(n.to-n.from)*i),n.material.opacity=(1-r)*.9}for(let t=this.slashes.length-1;t>=0;t--){let n=this.slashes[t];if(n.life-=e,n.life<=0){this.group.remove(n.mesh),n.mesh.geometry.dispose(),n.material.dispose(),this.slashes.splice(t,1);continue}let r=1-n.life/n.maxLife;n.mesh.scale.setScalar(n.from+(n.to-n.from)*r),n.material.opacity=1-r,n.mesh.rotation.z+=e*5}}},g8=typeof window<`u`?window.matchMedia(`(pointer: coarse)`):null,_8=!1,ex=typeof window<`u`?window.innerWidth:1280,tx=typeof window<`u`?window.innerHeight:720;function nx(){return{width:ex,height:tx}}function rx(){let e=!!g8?.matches&&window.innerHeight>window.innerWidth,t=e!==_8;_8=e,ex=e?window.innerHeight:window.innerWidth,tx=e?window.innerWidth:window.innerHeight;let n=document.documentElement;return n.classList.toggle(`force-landscape`,e),n.style.setProperty(`--app-vw`,`${ex}px`),n.style.setProperty(`--app-vh`,`${tx}px`),t}function ix(e,t){return _8?{dx:t,dy:-e}:{dx:e,dy:t}}var ax=4.15,ox=200,sx=650,cx=12,lx=.16,ux=.00235,dx={hunger:.12,water:.15,energy:.075,mood:.03,needLitter:.1},fx={hunger:82,water:78,energy:88,mood:70,needLitter:38};function px(e,t,n){let r=(t-e+Math.PI)%(Math.PI*2);return r<0&&(r+=Math.PI*2),r-=Math.PI,e+r*G(n,0,1)}function mx(e,t){return Math.hypot(e.x-t.x,e.z-t.z)}function hx(e){return{name:e.name,fur:e.fur,pattern:e.pattern,eye:e.eye,accessory:e.accessory,size:e.size,tail:e.tail,ears:e.ears}}function gx(e){return e[Math.floor(Math.random()*e.length)]}var _x=class{scene;world;ui;audio;player;npcs=[];residents=[];started=!1;state=`menu`;time=0;battle=null;gazeNpc=null;gazeLockUntil=0;cameraYaw=Math.PI;cameraPitch=.28;firstPerson=!1;shake=0;hitStop=0;camPunch=0;vfx;duels=[];profile;stats;aiDifficulty=`normal`;online=!1;remotePlayers=new Map;netBridge=null;netSelfId=``;netBattle=!1;netSnapshot=null;netLastServerTime=0;netLastRecvAt=0;netJitter=0;netTHold=!1;netFDown=!1;netLocalEscape=0;moveKeys={forward:!1,back:!1,left:!1,right:!1};touchMove={x:0,y:0};fHeld=!1;fHoldTime=0;lastHissAt=-10;manualLookUntil=0;footstepAcc=0;downTimer=0;lastDownTick=-1;nextEventAt=1/0;nextManualEventAt=0;nextDuelAt=24;nextNpcShareAt=30;nextAmbientAt=6;lastDuelToastAt=-10;lastEventId=``;eventDefs;fallingEntries=[];tempHumans=[];tempProps=[];warned={hunger:!1,water:!1,energy:!1,litter:!1};hudAcc=1;mapAcc=1;tmpProject=new F;tmpCameraSpace=new F;tmpVec=new F;constructor(e,t,n,r){this.scene=e,this.world=t,this.ui=n,this.audio=r,this.vfx=new h8(e),this.profile=l8(),this.stats=this.profile.stats;let i=new r8(lb);this.player={name:lb.name,pos:t.spawnPoint.clone(),heading:Math.PI,targetHeading:Math.PI,model:i,life:{...fx},face:20,hp:W.maxHp,busy:null,flight:null,moving:!1},i.group.position.copy(this.player.pos),i.group.rotation.y=this.player.heading,this.scene.add(i.group);for(let e of ub){let t=this.createNpc(e);this.npcs.push(t),this.ui.addNameplate(`npc-${e.id}`,`cat`,e.name,e.title)}for(let e of db){let t=this.createResident(e);this.residents.push(t),this.ui.addNameplate(`resident-${e.id}`,`resident`,e.name,e.title)}this.eventDefs=this.buildEventDefs(),this.ui.setCareer(this.profile)}createNpc(e){let t=new r8(hx(e)),n=new F(e.home[0],0,e.home[1]);this.world.isBlocked(n.x,n.z,.45)&&(n=this.findOpenPoint(e.home[0],e.home[1],5)??this.world.spawnPoint.clone());let r=n.clone();t.group.position.copy(r);let i=Math.random()*Math.PI*2;return t.group.rotation.y=i,this.scene.add(t.group),{def:e,model:t,home:n,pos:r,yaw:i,state:`wander`,target:null,wanderPause:1+Math.random()*3,gazeTimer:0,cooldownUntil:0,downTimer:0,forcedPose:null,forcedUntil:0,forcePos:null,eventReturn:!1,idlePose:`idle`,idlePoseUntil:2+Math.random()*4,goal:null,goalTarget:null,goalEntry:null,goalTimer:0,needs:{hunger:35+Math.random()*50,water:35+Math.random()*50,energy:35+Math.random()*50},emote:``,emoteUntil:0,face:20}}createResident(e){let t=new i8(e.style,e.shirt,e.pants),n=new F(e.home[0],0,e.home[1]);this.world.isBlocked(n.x,n.z,.42)&&(n=this.findOpenPoint(e.home[0],e.home[1],4)??n);let r=n.clone();t.group.position.copy(r);let i=Math.random()*Math.PI*2;t.group.rotation.y=i,this.scene.add(t.group);let a=null;if(e.style===`walker`){let e=new a8,t=new F(r.x-Math.sin(i)*1.1,0,r.z-Math.cos(i)*1.1);this.world.isBlocked(t.x,t.z,.3)&&t.copy(r),e.group.position.copy(t),e.group.rotation.y=i,this.scene.add(e.group),a={model:e,pos:t,yaw:i,pose:`idle`}}return{def:e,model:t,home:n,pos:r,yaw:i,target:null,wanderPause:1+Math.random()*4,action:`none`,actionUntil:0,actionStartedAt:0,mental:e.title,mentalUntil:0,cooldownUntil:0,ambient:`none`,ambientUntil:1+Math.random()*5,dog:a}}syncProfile(){this.profile.face=this.player.face,this.profile.stats=this.stats,this.player.face>this.stats.bestFace&&(this.stats.bestFace=this.player.face),u8(this.profile),this.ui.setCareer(this.profile)}refreshProfile(){this.profile=l8(),this.stats=this.profile.stats}resetProfile(){d8(),this.profile=s8(),this.stats=this.profile.stats,this.player.face=20,this.syncProfile(),this.ui.setPlayerInfo(this.player.name,tb(this.player.face),this.player.face),this.ui.toast(`重开猫生：面子与战绩已清零，你还是小区新面孔。`,``,3600),this.pushHud()}rebuildPlayerModel(e){let t=this.player.model;this.scene.remove(t.group),t.dispose();let n=new r8(e);this.player.model=n,n.group.position.copy(this.player.pos),n.group.rotation.y=this.player.heading,this.scene.add(n.group)}begin(e){if(!this.started){this.started=!0,this.time=0,this.state=`explore`,this.battle=null,this.gazeNpc=null,this.gazeLockUntil=0,this.player.name=e.name,this.rebuildPlayerModel(e),this.player.pos.copy(this.world.spawnPoint),this.player.pos.y=0,this.player.life={...fx},this.refreshProfile(),this.player.face=this.profile.face,this.stats=this.profile.stats,this.stats.bestFace<this.player.face&&(this.stats.bestFace=this.player.face),this.player.hp=W.maxHp,this.player.busy=null,this.player.flight=null,this.player.moving=!1,this.player.heading=Math.PI,this.player.targetHeading=Math.PI,this.cameraYaw=Math.PI,this.cameraPitch=.28,this.firstPerson=!1,this.shake=0,this.downTimer=0,this.lastDownTick=-1,this.fHeld=!1,this.fHoldTime=0,this.lastHissAt=-10,this.warned.hunger=!1,this.warned.water=!1,this.warned.energy=!1,this.warned.litter=!1,this.lastEventId=``,this.nextEventAt=25,this.nextManualEventAt=0,this.nextDuelAt=24,this.nextNpcShareAt=30,this.nextAmbientAt=6,this.lastDuelToastAt=-10,this.hitStop=0,this.camPunch=0,this.vfx.clear(),this.cancelAllDuels(),this.world.clearDynamicFood(),this.clearTemporaryActors();for(let e of this.npcs)e.state=`wander`,e.pos.copy(e.home),e.pos.y=0,e.yaw=Math.random()*Math.PI*2,e.target=null,e.gazeTimer=0,e.cooldownUntil=0,e.downTimer=0,e.forcedPose=null,e.forcedUntil=0,e.forcePos=null,e.eventReturn=!1,e.wanderPause=1+Math.random()*3,e.goal=null,e.goalTarget=null,e.goalEntry=null,e.goalTimer=0,e.needs={hunger:35+Math.random()*50,water:35+Math.random()*50,energy:35+Math.random()*50},e.emote=``,e.emoteUntil=0,e.face=20,e.model.group.visible=!0,e.model.group.position.copy(e.pos),e.model.group.rotation.y=e.yaw;for(let e of this.residents)if(e.pos.copy(e.home),e.pos.y=0,e.yaw=Math.random()*Math.PI*2,e.target=null,e.wanderPause=1+Math.random()*4,e.action=`none`,e.actionUntil=0,e.mental=e.def.title,e.mentalUntil=0,e.cooldownUntil=0,e.ambient=`none`,e.ambientUntil=1+Math.random()*5,e.model.group.position.copy(e.pos),e.model.group.rotation.y=e.yaw,e.dog){let t=e.dog;t.pos.set(e.pos.x-Math.sin(e.yaw)*1.1,0,e.pos.z-Math.cos(e.yaw)*1.1),this.world.isBlocked(t.pos.x,t.pos.z,.3)&&t.pos.copy(e.pos),t.yaw=e.yaw,t.pose=`idle`,t.model.group.position.copy(t.pos),t.model.group.rotation.y=t.yaw}this.audio.setMusic(`explore`),this.audio.setAmbient(!0),this.ui.setBattle(null),this.ui.setGrapple(null),this.ui.setDownOverlay(!1),this.ui.hideProgressUi(),this.ui.toast(`先干饭、喝水、睡猫窝；盯住别的猫 1 秒就会开打。`,`good`,6200),this.ui.showCenterBanner(`幸福花园`,`先过日子，再 1 秒对视开打`,`calm`,2400),this.pushHud()}}setDifficulty(e){this.aiDifficulty=e}getTitle(){return tb(this.player.face)}tunedSkill(e){return G(e.skill*mb[this.aiDifficulty].skill,0,1)}setMoveKey(e,t){this.moveKeys[e]=t}setTouchMove(e,t){this.touchMove.x=G(e,-1,1),this.touchMove.y=G(t,-1,1)}look(e,t){if(!this.started||this.state===`down`||this.state===`menu`)return;if(this.cameraYaw-=e*ux,this.state===`battle`&&this.battle){this.cameraPitch=G(this.cameraPitch+t*ux,-.05,.85),this.manualLookUntil=this.time+1.6;return}let n=this.firstPerson?-.95:-.1,r=this.firstPerson?.95:.9;this.cameraPitch=G(this.cameraPitch+t*ux,n,r)}resetCamera(){this.started&&this.state!==`down`&&(this.manualLookUntil=0,this.state===`battle`&&this.battle?(this.cameraPitch=.24,this.cameraYaw=Math.atan2(this.battle.npc.pos.x-this.player.pos.x,this.battle.npc.pos.z-this.player.pos.z)):(this.cameraYaw=this.player.heading,this.cameraPitch=this.firstPerson?0:.28))}toggleView(){if(!this.started||this.state===`down`)return;this.firstPerson=!this.firstPerson;let e=this.firstPerson?-.95:-.1,t=this.firstPerson?.95:.9;this.cameraPitch=G(this.cameraPitch,e,t),this.ui.toast(this.firstPerson?`第一人称：贴地视角。`:`第三人称：跟着猫屁股走。`,``,1800)}actionDown(e){if(!this.started)return;if(this.netBattle&&this.online&&this.battle){if(this.battle.finishing)return;e===`q`||e===`c`||e===`g`||e===`x`?this.netBridge?.sendAction(e):e===`f`?this.netFDown||(this.netFDown=!0,this.netBridge?.sendF(!0)):e===`t`&&(this.netTHold=!0,this.netLocalEscape=0,this.netBridge?.sendT(!0));return}if(this.state===`explore`){e===`x`&&this.hissResident();return}if(this.state!==`battle`||!this.battle)return;let t=this.battle;t.finishing||(e===`f`?t.grapple?this.registerGrappleClick():this.fHeld||(this.fHeld=!0,this.fHoldTime=0):e===`t`?this.startEscapeHold():t.grapple||(e===`q`||e===`c`||e===`g`?this.playerStartCast(e):e===`x`&&this.playerStartX()))}actionUp(e){if(!this.started||this.online&&(e===`f`&&this.netFDown?(this.netFDown=!1,this.netBridge?.sendF(!1)):e===`t`&&this.netTHold&&(this.netTHold=!1,this.netLocalEscape=0,this.netBridge?.sendT(!1)),!this.netBattle)||this.state!==`battle`||!this.battle)return;let t=this.battle;if(e===`t`)t.escapeHolding=!1,t.escapeHold=0;else if(e===`f`){if(t.grapple||!this.fHeld)return;let e=this.fHoldTime;this.fHeld=!1,this.fHoldTime=0,e<.42&&this.playerFAttack()}}interact(){if(!this.started||this.state!==`explore`)return;let e=this.player;if(e.busy||e.flight)return;let t=this.world.nearestInteractable(e.pos,2.6);if(!t||t.cooldownUntil!==void 0&&t.cooldownUntil>this.time)return;this.releaseGaze();let n=t.kind===`bed`?`sleep`:t.kind===`rest`||t.kind===`litter`||t.kind===`notice`?`sit`:`eat`;e.busy={entry:t,elapsed:0,duration:t.duration,pose:n},e.moving=!1,this.ui.setPrompt(null),this.ui.setResidentHint(null),this.world.setHighlight(t),this.ui.setInteractProgress(this.interactLabel(t),0),t.kind===`food`||t.kind===`water`||t.kind===`litter`?this.audio.eat():t.kind===`bed`&&this.audio.sleep()}interactLabel(e){switch(e.kind){case`food`:return`干饭中…`;case`water`:return`喝水 / 吨吨吨…`;case`bed`:return`在猫窝里摊成猫饼…`;case`litter`:return`在草丛里解决猫生大事…`;case`rest`:return`瘫在长椅上歇一会儿…`;case`notice`:return`凑近公告栏看看…`}}updateBusy(e){let t=this.player.busy;if(!t)return;t.elapsed+=e;let n=G(t.elapsed/t.duration,0,1);if(this.ui.setInteractProgress(this.interactLabel(t.entry),n),t.elapsed<t.duration)return;let r=t.entry;this.player.busy=null,this.world.setHighlight(null),this.ui.setInteractProgress(null,null),this.applyLifeEffects(r.effects),this.ui.toast(r.toast,r.effects.face&&r.effects.face<0?`bad`:`good`,4200);let i=new F(r.position.x,.75,r.position.z);if(r.kind===`food`?(this.vfx.burst(i,{colors:[`#e8b76a`,`#ffd98c`,`#b77e45`],count:9,speed:1.8,life:.5,size:.055,up:.9}),this.vfx.text(r.dynamic?`好吃！`:`干饭！`,new F(this.player.pos.x,1.9,this.player.pos.z),{color:`#ffe08a`,size:.3,life:.9}),this.audio.eat()):r.kind===`water`?(this.vfx.bubbles(new F(r.position.x,.45,r.position.z),[`#bfe9ff`,`#ffffff`,`#8ed2ff`]),this.vfx.text(`吨吨吨…`,new F(this.player.pos.x,1.9,this.player.pos.z),{color:`#a9e4ff`,size:.3,life:.9})):r.kind===`bed`?(this.vfx.text(`Zzz…`,new F(this.player.pos.x,1.8,this.player.pos.z),{color:`#ffffff`,size:.36,life:1.4,rise:.7}),this.audio.purr()):r.kind===`litter`&&this.vfx.dust(new F(this.player.pos.x,.25,this.player.pos.z),8),r.kind===`litter`){let e=this.nearestResident(this.player.pos,7.5);e&&this.time>=e.actionUntil&&(this.setResidentAction(e,`red`,1.8,`瞳孔地震`,`有人看见你在草丛里方便了！面子 -2。`),this.addFace(W.face.litterSeen,!0),this.ui.toast(`被居民看见了！面子 -2。`,`bad`,3600),this.audio.faceDown())}r.kind===`notice`&&(r.cooldownUntil=this.time+12),r.remainingUses!==void 0&&(--r.remainingUses,r.remainingUses<=0&&this.world.removeInteractable(r)),this.player.targetHeading=Math.PI}updateExplore(e){let t=this.player;if(t.flight?(this.updateFlight(e),t.moving=!1):t.busy?(t.moving=!1,this.updateBusy(e)):this.updateMovement(e),this.updateLife(e,1),!t.flight&&!t.busy?this.updateGaze(e):this.releaseGaze(),t.moving&&!t.busy&&!t.flight){if(this.footstepAcc+=e,this.footstepAcc>=.3){this.footstepAcc=0;let e=Math.hypot(t.pos.x,t.pos.z-8)<17.2,n=Math.abs(t.pos.x)<3.6||t.pos.x>-43&&t.pos.x<-11&&t.pos.z>28&&t.pos.z<36;this.audio.footstep(e||n?`stone`:`grass`)}}else this.footstepAcc=.18;this.state===`explore`&&(this.time>=this.nextEventAt&&this.triggerEvent(),this.updateProximityUi())}updateMovement(e){let t=this.player,n=+!!this.moveKeys.forward-!!this.moveKeys.back+this.touchMove.y,r=+!!this.moveKeys.right-!!this.moveKeys.left+this.touchMove.x;n=G(n,-1,1),r=G(r,-1,1);let i=Math.hypot(n,r);if(i<.08){t.moving=!1,t.targetHeading=this.cameraYaw,t.heading=px(t.heading,t.targetHeading,e*9);return}let a=Math.max(1,i);n/=a,r/=a;let o=Math.sin(this.cameraYaw),s=Math.cos(this.cameraYaw),c=o*n-s*r,l=s*n+o*r,u=Math.hypot(c,l);if(u<.001){t.moving=!1;return}let d=c/u,f=l/u,p=ax*gb(t.life),m=this.world.resolveMovement(t.pos.x,t.pos.z,d*p*e,f*p*e,.34);t.moving=Math.hypot(m.x-t.pos.x,m.z-t.pos.z)>5e-4,t.pos.x=m.x,t.pos.z=m.z,t.pos.y=0,t.targetHeading=Math.atan2(d,f),t.heading=px(t.heading,t.targetHeading,e*12)}updateLife(e,t){let n=this.player.life;n.hunger=G(n.hunger-dx.hunger*e*t,0,100),n.water=G(n.water-dx.water*e*t,0,100),n.energy=G(n.energy-dx.energy*e*t,0,100),n.mood=G(n.mood-dx.mood*e*t,0,100),n.needLitter=G(n.needLitter+dx.needLitter*e*t,0,100),n.hunger<15&&!this.warned.hunger?(this.warned.hunger=!0,this.ui.toast(`饿成纸片猫了！去猫饭盆或菜市场转一圈。`,`bad`,3800)):n.hunger>30&&(this.warned.hunger=!1),n.water<12&&!this.warned.water?(this.warned.water=!0,this.ui.toast(`渴成咸鱼了！找水碗或小卖部汽水。`,`bad`,3800)):n.water>28&&(this.warned.water=!1),n.energy<12&&!this.warned.energy?(this.warned.energy=!0,this.ui.toast(`困得睁不开眼，回猫窝睡一觉。`,`bad`,3800)):n.energy>28&&(this.warned.energy=!1),n.needLitter>92&&!this.warned.litter?(this.warned.litter=!0,this.ui.toast(`憋得走路夹尾巴，去草丛解决一下。`,`bad`,3800)):n.needLitter<60&&(this.warned.litter=!1)}applyLifeEffects(e){let t=this.player.life;e.hunger!==void 0&&(t.hunger=G(t.hunger+e.hunger,0,100)),e.water!==void 0&&(t.water=G(t.water+e.water,0,100)),e.energy!==void 0&&(t.energy=G(t.energy+e.energy,0,100)),e.mood!==void 0&&(t.mood=G(t.mood+e.mood,0,100)),e.needLitter!==void 0&&(t.needLitter=G(t.needLitter+e.needLitter,0,100)),e.face&&this.addFace(e.face)}lifeWarning(){let e=this.player.life;return e.hunger<15?`饿成纸片猫 · 跑得慢 / 攒士气少`:e.water<12?`渴成咸鱼 · 跑得慢`:e.energy<12?`困成猫饼 · 攒士气少`:e.needLitter>92?`憋得夹尾巴 · 跑得慢`:``}addFace(e,t=!1){e&&(this.player.face=G(this.player.face+e,-999,999),t||(e>0?this.audio.faceUp():this.audio.faceDown()),this.ui.setPlayerInfo(this.player.name,tb(this.player.face),this.player.face),this.syncProfile())}startPlayerFlight(e){let t=this.player,n=Math.hypot(e.x,e.z)||1,r=e.x/n,i=e.z/n,a=7.2,o=t.pos.x,s=t.pos.z;for(let e=0;e<18;e++){let e=this.world.resolveMovement(o,s,r*a/18,i*a/18,.36);o=e.x,s=e.z}t.pos.y=0,t.flight={start:t.pos.clone(),end:new F(o,0,s),elapsed:0,duration:.9,heading:Math.atan2(r,i)},t.busy=null,t.moving=!1,t.heading=Math.atan2(r,i),t.targetHeading=t.heading,this.firstPerson=!1,this.releaseGaze(),this.ui.hideProgressUi()}updateFlight(e){let t=this.player.flight;if(!t)return;t.elapsed+=e;let n=G(t.elapsed/t.duration,0,1);this.player.pos.lerpVectors(t.start,t.end,n),this.player.pos.y=Math.sin(n*Math.PI)*2.25,n>=1&&(this.player.pos.copy(t.end),this.player.pos.y=0,this.player.flight=null,this.player.targetHeading=this.cameraYaw)}updateGaze(e){let t=this.player;if(this.time<this.gazeLockUntil||t.moving){this.releaseGaze();return}let n=Math.sin(this.cameraYaw),r=Math.cos(this.cameraYaw),i=null,a=-1/0;for(let e of this.npcs){if(e.state!==`wander`||e.forcedUntil>this.time||e.cooldownUntil>this.time||this.time<e.downTimer)continue;let o=e.pos.x-t.pos.x,s=e.pos.z-t.pos.z,c=Math.hypot(o,s);if(c>W.noticeRadius||c<.65)continue;let l=(o*n+s*r)/c;if(l<Math.cos(W.noticeHalfAngleDeg*Math.PI/180))continue;let u=l-c*.02;u>a&&(a=u,i=e)}if(!i){this.releaseGaze();return}this.gazeNpc!==i&&(this.gazeNpc&&(this.gazeNpc.gazeTimer=0),this.gazeNpc=i,i.gazeTimer=0);let o=i.pos.x-t.pos.x,s=i.pos.z-t.pos.z,c=Math.hypot(o,s),l=(o*n+s*r)/Math.max(1e-4,c),u=Math.sin(i.yaw),d=Math.cos(i.yaw),f=(-o*u-s*d)/Math.max(1e-4,c),p=l>=Math.cos(W.gazeHalfAngleDeg*Math.PI/180),m=f>=Math.cos(W.gazeHalfAngleDeg*Math.PI/180);c<=W.gazeRadius&&p&&m?(i.gazeTimer+=e,i.gazeTimer>=W.gazeMs/1e3&&this.beginBattle(i)):i.gazeTimer=0}releaseGaze(){this.gazeNpc&&(this.gazeNpc.gazeTimer=0),this.gazeNpc=null}updateProximityUi(){let e=this.player;if(e.busy||e.flight){this.world.setHighlight(null),this.ui.setPrompt(null),this.ui.setResidentHint(null);return}let t=this.world.nearestInteractable(e.pos,2.6);this.world.setHighlight(t),this.ui.setPrompt(t?t.label:null);let n=this.nearestResident(e.pos,3.6);this.ui.setResidentHint(n?`抽查${n.def.name}的精神状态`:null)}updateNpcs(e){for(let t of this.npcs){if(t.state===`battle`||t.state===`duel`)continue;let n=t.model;if(t.state===`down`){t.downTimer-=e,t.model.setPose(`dead`),n.group.position.copy(t.pos),n.group.position.y=0,n.group.rotation.y=t.yaw,n.update(e),t.downTimer<=0&&(t.state=`wander`,t.pos.copy(t.home),t.pos.y=0,t.yaw=Math.random()*Math.PI*2,t.target=null,t.forcedPose=null,t.forcedUntil=0,t.forcePos=null,t.eventReturn=!1,t.wanderPause=1+Math.random()*2,t.goal=null,t.goalTarget=null,t.goalEntry=null,t.goalTimer=0,t.needs.energy=Math.max(t.needs.energy,70),t.model.group.position.copy(t.pos),t.model.group.rotation.y=t.yaw,n.setPose(`idle`),n.update(e));continue}if(t.forcedUntil>0&&this.time>=t.forcedUntil&&(t.forcedUntil=0,t.forcedPose=null,(t.eventReturn||t.forcePos)&&(t.eventReturn=!1,t.pos.copy(t.home),t.pos.y=0,t.yaw=Math.random()*Math.PI*2,t.target=null,t.wanderPause=1+Math.random()*2),t.forcePos=null,t.state===`event`&&(t.state=`wander`)),t.forcedUntil>this.time&&t.forcedPose){t.forcePos&&t.pos.copy(t.forcePos),n.group.position.copy(t.pos),n.group.rotation.y=t.yaw,n.setPose(t.forcedPose),n.update(e);continue}if(this.gazeNpc===t){let r=this.player.pos.x-t.pos.x,i=this.player.pos.z-t.pos.z,a=Math.atan2(r,i);t.yaw=px(t.yaw,a,e*8),t.target=null,n.group.position.copy(t.pos),n.group.rotation.y=t.yaw,n.setPose(`stare`),n.update(e);continue}if(t.goal&&t.goalTimer>0){t.goalTimer-=e;let r=e*22;t.goal===`eat`&&(t.needs.hunger=G(t.needs.hunger+r,0,100)),t.goal===`drink`&&(t.needs.water=G(t.needs.water+r,0,100)),t.goal===`sleep`&&(t.needs.energy=G(t.needs.energy+r,0,100));let i=t.goal===`eat`?`eat`:t.goal===`drink`?`drink`:`sleep`;n.group.position.copy(t.pos),n.group.rotation.y=t.yaw,n.setPose(i),n.update(e),t.goalTimer<=0&&(t.emote=t.goal===`sleep`?`呼噜呼噜…`:`吃饱喝足！`,t.emoteUntil=this.time+2.4,t.goal=null,t.goalEntry=null,t.goalTarget=null,t.target=null,t.wanderPause=.8+Math.random()*2);continue}if(t.goal&&t.goalTarget){let r=t.goalTarget.x-t.pos.x,i=t.goalTarget.z-t.pos.z;if(Math.hypot(r,i)<.6){t.goalTimer=3.6,t.target=null,t.wanderPause=0,t.goalEntry&&(t.yaw=Math.atan2(t.goalEntry.position.x-t.pos.x,t.goalEntry.position.z-t.pos.z)),n.group.rotation.y=t.yaw,n.setPose(t.goal===`eat`?`eat`:t.goal===`drink`?`drink`:`sleep`),n.update(e);continue}t.target||=t.goalTarget.clone()}if(!t.target){if(t.wanderPause-=e,this.time>t.idlePoseUntil){let e=Math.random();t.idlePose=e<.2?`sit`:e<.28?`sleep`:e<.36?`groom`:e<.42?`stretch`:`idle`,t.idlePoseUntil=this.time+3+Math.random()*5}t.wanderPause<=0&&(t.target=this.findOpenPoint(t.home.x,t.home.z,4.5)??null,t.target||(t.wanderPause=2))}let r=!1;if(t.target){let n=t.target.x-t.pos.x,i=t.target.z-t.pos.z,a=Math.hypot(n,i);if(a<.24)t.target=null,t.wanderPause=1.2+Math.random()*3,t.pos.y=0,r=!1;else{let o=t.goal?1.5:1.08,s=this.world.resolveMovement(t.pos.x,t.pos.z,n/a*o*e,i/a*o*e,.32);Math.hypot(s.x-t.pos.x,s.z-t.pos.z)<4e-4?(t.target=null,t.wanderPause=1.5):(t.pos.x=s.x,t.pos.z=s.z,t.pos.y=0,t.yaw=px(t.yaw,Math.atan2(n,i),e*7),r=!0)}}n.group.position.copy(t.pos),n.group.rotation.y=t.yaw;let i=(t.idlePose===`sleep`||t.idlePose===`groom`)&&this.gazeNpc===t?`stare`:t.idlePose;n.setPose(r?`walk`:i),n.update(e)}}updateNpcEcology(e){for(let t of this.npcs){if(t.state===`battle`||t.state===`duel`||(t.needs.hunger=G(t.needs.hunger-.09*e,0,100),t.needs.water=G(t.needs.water-.11*e,0,100),t.needs.energy=G(t.needs.energy-.075*e,0,100),t.state!==`wander`||t.goal||t.forcedUntil>this.time||t===this.gazeNpc)||this.time<t.downTimer)continue;let n=null;if(t.needs.hunger<34?n=`eat`:t.needs.water<32?n=`drink`:t.needs.energy<28&&(n=`sleep`),!n)continue;let r=n===`eat`?`food`:n===`drink`?`water`:`bed`,i=null,a=1/0;for(let e of this.world.interactables){if(e.kind!==r||e.dynamic||e.cooldownUntil!==void 0&&e.cooldownUntil>this.time)continue;let n=mx(e.position,t.pos);n<a&&(i=e,a=n)}if(!i)continue;let o=t.pos.x-i.position.x,s=t.pos.z-i.position.z,c=Math.hypot(o,s)||1,l=new F(i.position.x+o/c*.95,0,i.position.z+s/c*.95);this.world.isBlocked(l.x,l.z,.4)&&(l=this.findOpenPoint(i.position.x,i.position.z,1.6)??l),t.goal=n,t.goalEntry=i,t.goalTarget=l,t.target=l.clone(),t.wanderPause=0,t.emote=n===`eat`?`🍚 饿了，去干饭`:n===`drink`?`💧 渴了，去喝水`:`💤 困了，去睡觉`,t.emoteUntil=this.time+4}if(this.state===`explore`&&this.time>=this.nextDuelAt){this.nextDuelAt=this.time+26+Math.random()*22;let e=this.npcs.filter(e=>e.state===`wander`&&!e.goal&&e.forcedUntil<=this.time&&e.cooldownUntil<=this.time&&e!==this.gazeNpc&&e.downTimer<=this.time),t=null,n=0;for(let r=0;r<e.length;r++)for(let i=r+1;i<e.length;i++){let a=e[r],o=e[i],s=mx(a.pos,o.pos);if(s>12||s<.8||mx(a.pos,this.player.pos)>38)continue;let c=a.def.aggression+o.def.aggression+(a.def.skill+o.def.skill)*.6-s*.05;c>n&&(n=c,t=[a,o])}t&&this.startNpcDuel(t[0],t[1])}for(let t of[...this.duels])this.updateNpcDuel(t,e);if(this.state===`explore`&&this.time>=this.nextNpcShareAt&&this.player.life.hunger<45&&!this.player.busy&&!this.player.flight){this.nextNpcShareAt=this.time+50+Math.random()*20;let e=this.npcs.filter(e=>e.state===`wander`&&!e.goal&&e.forcedUntil<=this.time&&e.cooldownUntil<=this.time&&e!==this.gazeNpc&&mx(e.pos,this.player.pos)<8.5).sort((e,t)=>mx(e.pos,this.player.pos)-mx(t.pos,this.player.pos))[0];if(e){this.gazeNpc===e&&this.releaseGaze(),this.forceNpcPose(e,`talk`,2.4,{lookAt:this.player.pos});let t=Math.sin(this.cameraYaw),n=Math.cos(this.cameraYaw),r=this.findOpenPoint(this.player.pos.x+t*1.3,this.player.pos.z+n*1.3,1.2)??this.player.pos.clone();this.spawnEventFood(`fish`,r.x,r.z,`${e.def.name}叼来的小鱼干`,{hunger:26,mood:6},`别的猫叼来一条小鱼干，饱食 +26，心情 +6，面子 +1。`,34),this.addFace(1),this.stats.npcShares+=1,this.syncProfile(),this.audio.meow(),this.vfx.text(`叼来一条小鱼干`,new F(e.pos.x,1.8,e.pos.z),{color:`#ffe9b0`,size:.28,life:1.6}),this.ui.toast(`${e.def.name}叼来一条小鱼干放在你面前，面子 +1。`,`good`,3600)}}if(this.time>=this.nextAmbientAt){this.nextAmbientAt=this.time+14+Math.random()*14;let e=gx(this.residents);e.action===`none`&&e.dog&&e.actionUntil<=this.time&&mx(e.pos,this.player.pos)<18&&this.audio.bark()}}startNpcDuel(e,t){if(e.state!==`wander`||t.state!==`wander`||this.duels.some(n=>n.a===e||n.b===t||n.a===t||n.b===e)||this.gazeNpc===e||this.gazeNpc===t)return!1;let n=t.pos.x-e.pos.x,r=t.pos.z-e.pos.z,i=Math.hypot(n,r)||1,a=n/i,o=r/i,s=(e.pos.x+t.pos.x)/2,c=(e.pos.z+t.pos.z)/2,l=2.35,u=s-a*l*.5,d=c-o*l*.5,f=s+a*l*.5,p=c+o*l*.5,m=this.world.bounds-1;return Math.abs(u)<m&&Math.abs(d)<m&&Math.abs(f)<m&&Math.abs(p)<m&&!this.world.isBlocked(u,d,.34)&&!this.world.isBlocked(f,p,.34)&&(e.pos.set(u,0,d),t.pos.set(f,0,p)),e.state=`duel`,t.state=`duel`,e.target=null,t.target=null,e.forcedPose=null,t.forcedPose=null,e.yaw=Math.atan2(t.pos.x-e.pos.x,t.pos.z-e.pos.z),t.yaw=Math.atan2(e.pos.x-t.pos.x,e.pos.z-t.pos.z),e.emote=`⚔ 对上眼了`,t.emote=`⚔ 对上眼了`,e.emoteUntil=this.time+6,t.emoteUntil=this.time+6,this.duels.push({a:e,b:t,phase:`gaze`,t:0,nextHitAt:.5,attackerIsA:Math.random()<e.def.aggression/(e.def.aggression+t.def.aggression),hpA:(46+e.def.skill*26)*mb[this.aiDifficulty].npcDuel,hpB:(46+t.def.skill*26)*mb[this.aiDifficulty].npcDuel,poseA:`stare`,poseB:`stare`,poseUntilA:0,poseUntilB:0,watched:!1,announced:!1}),!0}updateNpcDuel(e,t){let{a:n,b:r}=e;if(n.state!==`duel`||r.state!==`duel`||(e.t+=t,mx(n.pos,r.pos)>4.5)){this.cancelDuel(e);return}let i=()=>{n.yaw=px(n.yaw,Math.atan2(r.pos.x-n.pos.x,r.pos.z-n.pos.z),t*8),r.yaw=px(r.yaw,Math.atan2(n.pos.x-r.pos.x,n.pos.z-r.pos.z),t*8)};if(e.phase===`gaze`){if(i(),e.poseA=`stare`,e.poseB=`stare`,!e.announced&&mx(n.pos,this.player.pos)<26&&this.time-this.lastDuelToastAt>4&&(e.announced=!0,this.lastDuelToastAt=this.time,this.ui.toast(`${n.def.name}和${r.def.name}对上了眼，1 秒后开打！`,``,3200)),e.t>=1&&(e.phase=`fight`,e.t=0,e.nextHitAt=.25,this.audio.fightStart(),mx(n.pos,this.player.pos)<30)){let e=new F((n.pos.x+r.pos.x)/2,1.4,(n.pos.z+r.pos.z)/2);this.vfx.text(`猫猫斗！`,e,{color:`#ffe05a`,size:.42,life:1.1}),this.vfx.ring(e,{color:`#ffd86b`,to:2.2})}}else if(i(),this.time>=e.poseUntilA&&(e.poseA=`idle`),this.time>=e.poseUntilB&&(e.poseB=`idle`),this.time>=e.nextHitAt){e.nextHitAt=this.time+.42+Math.random()*.36;let t=e.attackerIsA?n:r,i=e.attackerIsA?r:n;if((e.attackerIsA?e.hpB:e.hpA)>0){let a=Math.random()<.24,o=Math.round(((a?12:7)+t.def.skill*7+Math.random()*4)*mb[this.aiDifficulty].npcDuel);e.attackerIsA?e.hpB=Math.max(0,e.hpB-o):e.hpA=Math.max(0,e.hpA-o);let s=new F(i.pos.x,1.15,i.pos.z);if(this.vfx.text(`-${o}`,s,{color:a?`#ffe05a`:`#ffffff`,size:a?.38:.3,life:.7}),this.vfx.burst(s,{count:8,colors:[`#ffe6a8`,`#ffb35c`,`#ffffff`],speed:2.4,life:.36,size:.055}),this.vfx.slash(s,Math.atan2(i.pos.x-t.pos.x,i.pos.z-t.pos.z),`#fff1cf`),i.model.flash(),this.time-this.lastDuelToastAt>9&&mx(i.pos,this.player.pos)<20&&this.audio.clash(),e.attackerIsA?(e.poseA=a?`heavy`:`attack`,e.poseUntilA=this.time+.34,e.poseB=`stagger`,e.poseUntilB=this.time+.34):(e.poseB=a?`heavy`:`attack`,e.poseUntilB=this.time+.34,e.poseA=`stagger`,e.poseUntilA=this.time+.34),e.hpA<=0||e.hpB<=0){this.finishNpcDuel(e,e.hpB<=0?n:r,e.hpB<=0?r:n);return}}e.attackerIsA=!e.attackerIsA}let a=(e,n)=>{e.model.group.position.copy(e.pos),e.model.group.position.y=0,e.model.group.rotation.y=e.yaw,e.model.setPose(n),e.model.update(t),n===`stagger`&&e.model.flash()};a(n,e.poseA),a(r,e.poseB),!e.watched&&this.state===`explore`&&mx(n.pos,this.player.pos)<16&&(e.watched=!0,this.stats.duelsWatched+=1,this.syncProfile())}finishNpcDuel(e,t,n){let r=this.duels.indexOf(e);if(r>=0&&this.duels.splice(r,1),t.state=`wander`,t.target=null,t.wanderPause=2.5,t.cooldownUntil=this.time+8,t.face+=3,t.forcedPose=`talk`,t.forcedUntil=this.time+2.4,t.eventReturn=!1,t.forcePos=null,t.yaw=Math.atan2(n.pos.x-t.pos.x,n.pos.z-t.pos.z),t.emote=`🏆 拿下！`,t.emoteUntil=this.time+3.5,n.state=`down`,n.downTimer=W.npcRecoverMs/1e3,n.cooldownUntil=this.time+6,n.target=null,n.goal=null,n.goalEntry=null,n.goalTarget=null,n.goalTimer=0,n.forcedPose=null,n.forcedUntil=0,n.forcePos=null,n.eventReturn=!1,n.model.setPose(`dead`),n.model.group.position.copy(n.pos),n.model.group.rotation.y=n.yaw,mx(n.pos,this.player.pos)<26){let e=new F(n.pos.x,1.3,n.pos.z);this.vfx.text(`拍趴！`,e,{color:`#ffd54a`,size:.4,life:.9}),this.vfx.burst(e,{count:14,colors:[`#ffe6a8`,`#ffb35c`,`#ffffff`],speed:3.2,life:.5}),this.audio.cheer(),this.ui.toast(`${t.def.name}把${n.def.name}拍趴了！${t.def.name}面子 +3。`,``,3600)}}cancelDuel(e){let t=this.duels.indexOf(e);if(t<0)return!1;this.duels.splice(t,1);for(let t of[e.a,e.b])t.state===`duel`&&(t.state=`wander`,t.target=null,t.wanderPause=1.5+Math.random()*2,t.cooldownUntil=this.time+5,t.model.setPose(`idle`));return!0}cancelAllDuels(){for(let e of[...this.duels])this.cancelDuel(e)}cancelDuelFor(e){for(let t of[...this.duels])(t.a===e||t.b===e)&&this.cancelDuel(t);e.state===`duel`&&(e.state=`wander`,e.target=null,e.cooldownUntil=this.time+5,e.model.setPose(`idle`))}updateResidents(e){for(let t of this.residents){let n=`none`;this.time<t.actionUntil?n=t.action:t.action!==`none`&&(t.action=`none`);let r=this.time-t.actionStartedAt,i=!1;if(n===`flee`){let n=t.pos.x-this.player.pos.x,r=t.pos.z-this.player.pos.z,a=Math.hypot(n,r)||1,o=this.world.resolveMovement(t.pos.x,t.pos.z,n/a*2*e,r/a*2*e,.36);t.pos.x=o.x,t.pos.z=o.z,t.yaw=px(t.yaw,Math.atan2(n,r),e*8),i=!0}else if(n===`none`&&(t.target||(t.wanderPause-=e,t.wanderPause<=0&&(t.target=this.findOpenPoint(t.home.x,t.home.z,t.def.patrolRadius)??null,t.target||(t.wanderPause=2))),t.target)){let n=t.target.x-t.pos.x,r=t.target.z-t.pos.z,a=Math.hypot(n,r);if(a<.25)t.target=null,t.wanderPause=1.2+Math.random()*3;else{let o=this.world.resolveMovement(t.pos.x,t.pos.z,n/a*.92*e,r/a*.92*e,.36);Math.hypot(o.x-t.pos.x,o.z-t.pos.z)<4e-4?(t.target=null,t.wanderPause=1.8):(t.pos.x=o.x,t.pos.z=o.z,t.yaw=px(t.yaw,Math.atan2(n,r),e*6),i=!0)}}if(t.pos.y=0,t.model.group.position.copy(t.pos),t.model.group.rotation.y=t.yaw,n===`none`&&!i){if(this.time>=t.ambientUntil){let e=t.def.style===`grandpa`?`fan`:t.def.style===`delivery`||t.def.style===`courier`?`phone`:t.def.style===`shopkeeper`?`sweep`:t.def.style===`auntie`?`chat`:`none`;t.ambient=t.ambient===e?`none`:e,t.ambientUntil=this.time+(t.ambient===`none`?2+Math.random()*3:3.5+Math.random()*4)}}else t.ambient=`none`;if(t.model.update(e,i?`walk`:`idle`,n,r,t.ambient),t.dog){let r=t.dog,i=-Math.sin(t.yaw)*1.05,a=-Math.cos(t.yaw)*1.05,o=t.pos.x+i+Math.cos(t.yaw)*.55,s=t.pos.z+a-Math.sin(t.yaw)*.55;this.world.isBlocked(o,s,.25)&&(o=t.pos.x+i,s=t.pos.z+a);let c=o-r.pos.x,l=s-r.pos.z,u=Math.hypot(c,l),d=!1;if(u>8)r.pos.set(o,0,s);else if(u>.25){let t=Math.min(u,3.4*e),n=this.world.resolveMovement(r.pos.x,r.pos.z,c/u*t,l/u*t,.24);r.pos.x=n.x,r.pos.z=n.z,r.yaw=px(r.yaw,Math.atan2(c,l),e*8),d=!0}let f=d?`walk`:`idle`;n===`kick`||n===`red`||n===`flee`?f=`bark`:!d&&t.ambient===`none`&&n===`none`&&(f=Math.sin(this.time*.4+r.pos.x)>.55?`sit`:`idle`),r.pose=f,r.pos.y=0,r.model.group.position.copy(r.pos),r.model.group.rotation.y=d||f===`bark`?r.yaw:t.yaw,r.model.setPose(f),r.model.update(e)}}}nearestResident(e,t){let n=null,r=t;for(let t of this.residents){let i=mx(e,t.pos);i<r&&(n=t,r=i)}return n}setResidentAction(e,t,n,r,i=``){e.action=t,e.actionStartedAt=this.time,e.actionUntil=this.time+n,e.mental=r,e.mentalUntil=this.time+n+1.4,e.target=null}hissResident(){if(this.state!==`explore`||this.time-this.lastHissAt<.45||(this.lastHissAt=this.time,this.player.busy||this.player.flight))return;this.audio.hiss();let e=this.nearestResident(this.player.pos,3.6);if(!e){this.ui.toast(`附近没有居民可以抽查。`,``,1800);return}if(e.cooldownUntil>this.time){this.ui.toast(`${e.def.name}刚被你哈过，还在缓神。`,``,1900);return}let t=fb[e.def.style],n=t.reduce((e,t)=>e+t.weight,0),r=Math.random()*n,i=t[0];for(let e of t)if((r-=e.weight)<=0){i=e;break}let a={kick:`kick`,give:`give`,happy:`laugh`,dance:`dance`,flee:`flee`,angry:`red`,callCats:`red`,bless:`bless`,red:`red`},o={kick:.8,give:1.6,happy:1.6,dance:2.6,flee:1.3,angry:1.8,callCats:1.7,bless:2,red:1.8},s=a[i.id]??`laugh`,c=o[i.id]??1.6;this.setResidentAction(e,s,c,i.mental,i.line),e.cooldownUntil=this.time+3.2,e.yaw=Math.atan2(this.player.pos.x-e.pos.x,this.player.pos.z-e.pos.z);let l=0,u=``;if(i.id===`kick`){l=W.face.residentKick;let t=new F(this.player.pos.x-e.pos.x,0,this.player.pos.z-e.pos.z);this.startPlayerFlight(t),this.shake=.45,this.camPunch=1,this.vfx.burst(new F(this.player.pos.x,.7,this.player.pos.z),{colors:[`#ffffff`,`#ffe9b0`,`#f2d6a2`,`#ffb35c`],count:20,speed:4.4,life:.75,size:.075,up:2.2,gravity:4.5}),this.vfx.text(`你被一脚送走了！`,new F(this.player.pos.x,2.3,this.player.pos.z),{color:`#ffe05a`,outline:`#5b2312`,size:.4,life:1.5}),this.ui.flash(`#ffd27a`,.55,380),this.audio.kick(),(e.dog||e.def.style===`walker`)&&(this.audio.bark(),e.dog&&(e.dog.pose=`bark`)),u=`bad`,this.ui.toast(`你被一脚送走了！`,`bad`,3600)}else i.id===`give`?(l=W.face.residentGift,this.applyLifeEffects({hunger:30,mood:3}),u=`good`):i.id===`bless`?(this.applyLifeEffects({mood:20}),l=2,u=`good`):i.id===`happy`||i.id===`dance`?(this.applyLifeEffects({mood:i.id===`dance`?12:15}),l=W.face.residentHappy,u=`good`):(i.id===`red`||i.id===`angry`||i.id===`callCats`)&&(l=W.face.residentAngry,this.applyLifeEffects({mood:-4}),u=`bad`);l&&this.addFace(l,!0),i.id!==`kick`&&i.id!==`flee`&&this.audio.meow();let d=s===`none`?`laugh`:s;if(this.audio.residentVoice(d,e.def.style),this.ui.toast(`${i.line}${l?`（面子 ${l>0?`+`:``}${l}）`:``}`,u,4300),i.id===`callCats`){let e=this.nearestNpc(this.player.pos,16);e&&e.state===`wander`&&e.forcedUntil<=this.time&&(this.forceNpcPose(e,`q`,1.5,{lookAt:this.player.pos}),this.ui.toast(`${e.def.name}在远处回了一嗓子，先别急着对视。`,``,2600))}i.id===`dance`&&(e.actionStartedAt=this.time)}nearestNpc(e,t){let n=null,r=t;for(let t of this.npcs){if(t.state===`down`||t.state===`battle`||t.state===`duel`)continue;let i=mx(e,t.pos);i<r&&(n=t,r=i)}return n}forceNpcPose(e,t,n,r={}){return e.state===`battle`||e.state===`down`?!1:(e.state===`duel`&&(this.cancelDuelFor(e),e.cooldownUntil=this.time+5),e.state=`event`,e.target=null,e.forcedPose=t,e.forcedUntil=this.time+n,e.forcePos=r.position?r.position.clone():null,e.eventReturn=r.returnHome??!!r.position,r.position&&(e.pos.copy(r.position),e.pos.y=r.position.y),r.lookAt&&(e.yaw=Math.atan2(r.lookAt.x-e.pos.x,r.lookAt.z-e.pos.z)),!0)}findOpenPoint(e,t,n){for(let r=0;r<20;r++){let r=Math.random()*Math.PI*2,i=Math.sqrt(Math.random())*n,a=e+Math.cos(r)*i,o=t+Math.sin(r)*i;if(!(Math.abs(a)>this.world.bounds-2||Math.abs(o)>this.world.bounds-2)&&!this.world.isBlocked(a,o,.45))return new F(a,0,o)}return null}updatePlayerVisual(e){let t=this.player,n=this.battle,r=`idle`;t.flight?r=`stagger`:this.state===`down`?r=`dead`:t.busy?r=t.busy.pose:n?r=this.fighterPose(n.self):t.moving?r=`walk`:this.gazeNpc&&(r=`stare`),t.model.group.position.copy(t.pos),t.model.group.rotation.y=t.heading,t.model.setPose(r),t.model.update(e),t.model.group.visible=!(this.firstPerson&&this.started)}updateEnemyVisual(e){let t=this.battle;if(!t)return;let n=t.npc;n.model.group.position.copy(n.pos),n.model.group.position.y=n.pos.y,n.model.group.rotation.y=n.yaw,n.model.setPose(this.fighterPose(t.enemy)),n.model.update(e)}fighterPose(e){if(e.hp<=0)return`dead`;if(this.battle?.grapple)return`grapple`;if(e.stagger>0)return`stagger`;let t=e.action;if(!t)return`idle`;switch(t.type){case`q`:return`q`;case`c`:return`c`;case`g`:return`g`;case`x`:return`x`;case`attack`:return e.morale>=W.maxMorale?`crit`:`attack`;case`heavy`:return`heavy`;default:return`idle`}}fighterStatus(e){if(this.battle?.grapple)return`缠斗中`;if(e.stagger>0)return`硬直中`;let t=e.action;if(!t)return``;switch(t.type){case`q`:return`老吴读条中`;case`c`:return`内个连发中（可打断）`;case`g`:return`嚼口香糖中（可打断）`;case`x`:{let e=t.t*1e3;return e>=W.x.activeStartMs&&e<=W.x.activeEndMs?`哈气防御中`:`准备哈气`}case`attack`:return e.morale>=W.maxMorale?`暴击出爪`:`出爪`;case`heavy`:return`重拍反击`;default:return``}}battleHudView(){let e=this.battle;if(!e)throw Error(`battle HUD requested without battle`);return{self:{name:e.self.name,tag:tb(this.player.face),hp:e.self.hp,maxHp:W.maxHp,morale:e.self.morale,damage:g6(e.self.morale),critReady:e.self.morale>=W.maxMorale,counterReady:e.self.counterReady>0,status:this.fighterStatus(e.self)},enemy:{name:e.enemy.name,tag:e.enemy.tag,hp:e.enemy.hp,maxHp:W.maxHp,morale:e.enemy.morale,damage:g6(e.enemy.morale),critReady:e.enemy.morale>=W.maxMorale,status:this.fighterStatus(e.enemy)},face:this.player.face}}hotkeyView(){let e=this.battle,t=e?.self,n=`轻拍`;return e?.grapple?n=`狂点`:t&&t.morale>=W.maxMorale?n=`暴击`:t&&t.counterReady>0&&(n=`重拍`),{inBattle:!!e,fLabel:n,critReady:!!(t&&t.morale>=W.maxMorale),counterReady:!!(t&&t.counterReady>0),grappleActive:!!e?.grapple,defending:t?.action?.type===`x`,cooling:{q:!!(t&&t.cooldowns.q>0),c:!!(t&&t.cooldowns.c>0),g:!!(t&&t.cooldowns.g>0),x:!!(t&&t.cooldowns.x>0)},cooldownRatio:{q:t?G(t.cooldowns.q/(W.q.cooldownMs/1e3),0,1):0,c:t?G(t.cooldowns.c/(W.c.cooldownMs/1e3),0,1):0,g:t?G(t.cooldowns.g/(W.g.cooldownMs/1e3),0,1):0,x:t?G(t.cooldowns.x/(W.x.cooldownMs/1e3),0,1):0}}}pushHud(){if(!this.started)return;let e=this.lifeWarning();if(this.ui.setPlayerInfo(this.player.name,tb(this.player.face),this.player.face),this.ui.setLife(this.player.life,this.player.face,Math.max(0,this.player.hp),W.maxHp,e),this.ui.setBattle(this.battle?this.battleHudView():null),this.ui.updateHotkeys(this.hotkeyView()),this.battle?.grapple){let e=this.battle.grapple;this.ui.setGrapple({self:e.selfClicks,enemy:e.enemyClicks,remaining:Math.max(0,W.grapple.durationMs/1e3-e.t)})}else this.ui.setGrapple(null)}updateHud(e){if(this.started){if(this.state===`down`){let e=Math.ceil(this.downTimer);e!==this.lastDownTick&&(this.lastDownTick=e,this.ui.setDownOverlay(!0,`${Math.max(0,e)} 秒后自己爬起来…`))}this.hudAcc+=e,this.hudAcc>=.05&&(this.hudAcc=0,this.pushHud()),this.battle&&this.updateEscapeProgressUi(),this.mapAcc+=e,this.mapAcc>=.12&&(this.mapAcc=0,this.state!==`battle`&&this.state!==`menu`&&this.drawMinimap())}}updateEscapeProgressUi(){let e=this.battle;e&&(this.netBattle||(e.escapeHolding&&!e.grapple?this.ui.setInteractProgress(`长按 T 脱离战斗…`,G(e.escapeHold/(W.escapeHoldMs/1e3),0,1)):e.escapeHolding||this.player.busy||this.ui.setInteractProgress(null,null)))}drawMinimap(){let e=this.ui.getMinimapContext();if(!e)return;let t=this.npcs.map(e=>({x:e.pos.x,z:e.pos.z,active:e.state!==`down`}));for(let e of this.remotePlayers.values())t.push({x:e.pos.x,z:e.pos.z,active:e.state!==`down`});this.world.drawMinimap(e.ctx,e.width,e.height,{x:this.player.pos.x,z:this.player.pos.z,yaw:this.player.heading},t,this.residents.map(e=>({x:e.pos.x,z:e.pos.z})),this.time)}updateNameplates(e){if(!this.started||this.state===`battle`||this.state===`menu`)return;let{width:t,height:n}=nx();for(let r of this.npcs){let i=this.tmpVec.set(r.pos.x,r.pos.y+r.model.height+.32,r.pos.z),a=this.nameplateVisible(i,e,30),o=0,s=0;a&&(this.tmpProject.copy(i).project(e),o=(this.tmpProject.x*.5+.5)*t,s=(-this.tmpProject.y*.5+.5)*n),this.ui.placeNameplate(`npc-${r.def.id}`,{x:o,y:s,visible:a&&o>70&&o<t-70&&s>34&&s<n-90,target:r===this.gazeNpc,gaze:r.gazeTimer/(W.gazeMs/1e3),sub:this.npcSubtitle(r),down:r.state===`down`})}for(let r of this.residents){let i=this.tmpVec.set(r.pos.x,r.model.height,r.pos.z),a=this.nameplateVisible(i,e,27),o=0,s=0;a&&(this.tmpProject.copy(i).project(e),o=(this.tmpProject.x*.5+.5)*t,s=(-this.tmpProject.y*.5+.5)*n);let c=this.time<r.mentalUntil?`精神状态：${r.mental}`:r.def.title;this.ui.placeNameplate(`resident-${r.def.id}`,{x:o,y:s,visible:a&&o>70&&o<t-70&&s>34&&s<n-90,sub:c})}for(let r of this.remotePlayers.values()){let i=this.tmpVec.set(r.pos.x,r.pos.y+r.model.height+.32,r.pos.z),a=this.nameplateVisible(i,e,38),o=0,s=0;a&&(this.tmpProject.copy(i).project(e),o=(this.tmpProject.x*.5+.5)*t,s=(-this.tmpProject.y*.5+.5)*n);let c=r.state===`down`?`被拍飞了 · 过会儿回来`:r.state===`battle`?`⚔ 联机猫猫斗中`:`🌐 联机 · ${r.title}`;this.ui.placeNameplate(`player-${r.id}`,{x:o,y:s,visible:a&&o>70&&o<t-70&&s>34&&s<n-90,sub:c})}}npcSubtitle(e){return e.state===`down`?`被拍飞了 · 过会儿回来`:e.state===`duel`?e.emoteUntil>this.time&&e.emote?e.emote:`⚔ 猫猫斗中`:e.goal&&e.goalTimer>0?e.goal===`eat`?`🍚 干饭中`:e.goal===`drink`?`💧 吨吨吨`:`💤 睡觉中`:e.emoteUntil>this.time&&e.emote?e.emote:e.def.title}nameplateVisible(e,t,n){let r=e.x-t.position.x,i=e.y-t.position.y,a=e.z-t.position.z;return r*r+i*i+a*a>n*n?!1:(this.tmpCameraSpace.copy(e).applyMatrix4(t.matrixWorldInverse),this.tmpCameraSpace.z<-.2)}updateDynamicEntries(e){for(let t of[...this.world.interactables])t.dynamic&&this.player.busy?.entry!==t&&t.ttl!==void 0&&(t.ttl-=e,t.ttl<=0&&this.world.removeInteractable(t))}updateFallingEntries(e){for(let t=this.fallingEntries.length-1;t>=0;t--){let n=this.fallingEntries[t];if(!n.entry.mesh){this.fallingEntries.splice(t,1);continue}n.elapsed+=e;let r=G(n.elapsed/n.duration,0,1);n.entry.mesh.position.y=n.startY*(1-r*r),r>=1&&(n.entry.mesh.position.y=0,this.fallingEntries.splice(t,1))}}clearTemporaryActors(){for(let e of this.tempHumans)this.scene.remove(e.model.group),e.model.dispose();this.tempHumans.length=0;for(let e of this.tempProps)this.scene.remove(e.object);this.tempProps.length=0,this.fallingEntries.length=0}updateTemporaryActors(e){for(let t=this.tempHumans.length-1;t>=0;t--){let n=this.tempHumans[t];n.elapsed+=e;let r=G(n.elapsed/n.duration,0,1);n.model.group.position.lerpVectors(n.start,n.end,r),n.model.group.rotation.y=n.yaw,n.model.update(e,`walk`,r>.35&&r<.7?`bless`:`none`,n.elapsed),r>=1&&(this.scene.remove(n.model.group),n.model.dispose(),this.tempHumans.splice(t,1))}for(let t=this.tempProps.length-1;t>=0;t--){let n=this.tempProps[t];n.elapsed+=e;let r=G(n.elapsed/n.duration,0,1);n.object.position.lerpVectors(n.start,n.end,r),n.object.rotation.x+=n.spin.x*e,n.object.rotation.y+=n.spin.y*e,n.object.rotation.z+=n.spin.z*e,r>=1&&(this.scene.remove(n.object),this.tempProps.splice(t,1))}}update(e){e=Math.min(e,.05),this.vfx.update(e),this.audio.update(e),this.camPunch=Math.max(0,this.camPunch-e*3.2),this.started?this.hitStop>0?this.hitStop-=e:(this.time+=e,this.shake=Math.max(0,this.shake-e*1.5),this.state===`battle`&&this.battle?this.netBattle?this.updateNetBattle(e):this.updateBattle(e):this.state===`explore`?this.updateExplore(e):this.state===`down`&&(this.online||this.updateDown(e)),this.updateNpcEcology(e),this.updateNpcs(e),this.updateResidents(e),this.updateNetRemotes(e),this.updatePlayerVisual(e),this.updateEnemyVisual(e),this.updateDynamicEntries(e),this.updateFallingEntries(e),this.updateTemporaryActors(e),this.updateHud(e),this.online&&this.state===`explore`&&this.netBridge?.sendMove(this.player.pos.x,this.player.pos.z,this.player.heading,this.player.moving||!!this.player.flight,tb(this.player.face))):(this.time+=e,this.updateNpcs(e),this.updateResidents(e),this.updatePlayerVisual(e),this.updateFallingEntries(e),this.updateTemporaryActors(e))}beginBattle(e){if(this.state!==`explore`||this.time<this.gazeLockUntil||e.state!==`wander`||e.cooldownUntil>this.time)return;this.releaseGaze();let t=this.player;t.busy=null,t.flight=null,t.moving=!1;let n=e.pos.x-t.pos.x,r=e.pos.z-t.pos.z,i=Math.hypot(n,r);i<.2&&(n=Math.sin(this.cameraYaw),r=Math.cos(this.cameraYaw),i=1);let a=n/i,o=r/i,s=(t.pos.x+e.pos.x)/2,c=(t.pos.z+e.pos.z)/2,l=2.7,u=s-l/2*a,d=c-l/2*o,f=s+l/2*a,p=c+l/2*o,m=this.world.bounds-1;Math.abs(u)<m&&Math.abs(d)<m&&Math.abs(f)<m&&Math.abs(p)<m&&!this.world.isBlocked(u,d,.34)&&!this.world.isBlocked(f,p,.34)&&(t.pos.set(u,0,d),e.pos.set(f,0,p)),t.pos.y=0,e.pos.y=0,t.heading=Math.atan2(e.pos.x-t.pos.x,e.pos.z-t.pos.z),t.targetHeading=t.heading,e.yaw=Math.atan2(t.pos.x-e.pos.x,t.pos.z-e.pos.z),e.state=`battle`,e.gazeTimer=0,e.target=null,e.forcedPose=null,e.forcedUntil=0,e.forcePos=null,e.eventReturn=!1,this.cameraYaw=t.heading,this.cameraPitch=.24,this.manualLookUntil=0,this.fHeld=!1,this.fHoldTime=0,this.player.hp=W.maxHp;let h=this.makeFighter(t.name,tb(t.face),!0,t.model),g=this.makeFighter(e.def.name,e.def.title,!1,e.model);this.battle={npc:e,self:h,enemy:g,aiCooldown:.75,aiPlan:null,grapple:null,grappleCooldown:0,escapeHolding:!1,escapeHold:0,enemyHeals:0,finishing:null,finishTimer:0},this.state=`battle`,this.ui.setPrompt(null),this.ui.setResidentHint(null),this.ui.setInteractProgress(null,null),this.ui.setDownOverlay(!1),this.world.setHighlight(null),this.audio.chantStop(),this.audio.fightStart(),this.audio.setMusic(`battle`),this.vfx.clear(),this.vfx.ring(t.pos,{color:`#ffe9a8`,to:2.4,life:.5}),this.vfx.ring(e.pos,{color:`#ffb4c2`,to:2.4,life:.5}),this.vfx.burst(new F(s,1.2,c),{colors:[`#ffe9a8`,`#ffd24a`,`#ffffff`],count:16,speed:3.2,life:.5,size:.06}),this.camPunch=.9,this.ui.showCenterBanner(`猫猫斗！`,`${t.name} vs ${e.def.name}`,``,1500),this.pushHud()}makeFighter(e,t,n,r){return{name:e,tag:t,isPlayer:n,model:r,hp:W.maxHp,morale:0,action:null,stagger:0,counterReady:0,cooldowns:{q:0,c:0,g:0,x:0}}}updateBattle(e){let t=this.battle;if(!t)return;t.grappleCooldown=Math.max(0,t.grappleCooldown-e);for(let n of[t.self,t.enemy])n.stagger=Math.max(0,n.stagger-e),n.counterReady=Math.max(0,n.counterReady-e),n.cooldowns.q=Math.max(0,n.cooldowns.q-e),n.cooldowns.c=Math.max(0,n.cooldowns.c-e),n.cooldowns.g=Math.max(0,n.cooldowns.g-e),n.cooldowns.x=Math.max(0,n.cooldowns.x-e);let n=Math.atan2(t.npc.pos.x-this.player.pos.x,t.npc.pos.z-this.player.pos.z);if(this.player.heading=px(this.player.heading,n,e*10),this.time>=this.manualLookUntil&&(this.cameraYaw=px(this.cameraYaw,n,e*5),this.cameraPitch+=(.24-this.cameraPitch)*G(e*4,0,1)),t.finishing)t.finishTimer-=e,this.ui.setGrapple(null),t.finishTimer<=0&&this.endBattle(t.finishing);else if(this.updateLife(e,.35),t.grapple)this.updateGrapple(e);else if(t.self.action&&this.updateFighterAction(t.self,t.enemy,e),!t.finishing&&(t.enemy.action&&this.updateFighterAction(t.enemy,t.self,e),!t.finishing&&(t.self.action&&(t.self.action.type===`q`||t.self.action.type===`c`||t.self.action.type===`g`)&&this.isHahakiActive(t.enemy)?this.hahakiSuccess(t.enemy,t.self):t.enemy.action&&(t.enemy.action.type===`q`||t.enemy.action.type===`c`||t.enemy.action.type===`g`)&&this.isHahakiActive(t.self)&&this.hahakiSuccess(t.self,t.enemy),!t.finishing))){if(this.fHeld&&t.self.action===null&&t.self.stagger<=0&&(this.fHoldTime+=e,this.fHoldTime>=W.grapple.holdMs/1e3))this.startGrapple();else{if(t.escapeHolding){if(t.self.stagger>0)t.escapeHolding=!1,t.escapeHold=0;else if(t.escapeHold+=e,t.escapeHold>=W.escapeHoldMs/1e3){this.endBattle(`escape`);return}}else t.escapeHold=0;if(t.aiCooldown=Math.max(0,t.aiCooldown-e),t.aiPlan){let e=t.aiPlan;if(this.time>=e.at){t.aiPlan=null;let n=e.target,r=t.enemy,i=t.self.action===n,a=r.action===null&&r.stagger<=0&&r.cooldowns.x<=0;i&&a&&(n.type===`q`||n.type===`c`||n.type===`g`||(n.type===`attack`||n.type===`heavy`)&&!n.resolved&&n.t<n.windup)&&this.enemyStartX()}}else this.updateEnemyAI(e)}}}updateFighterAction(e,t,n){let r=e.action;if(r){if(r.t+=n,r.type===`q`||r.type===`c`||r.type===`g`)!r.resolved&&r.t>=r.duration&&(r.resolved=!0,this.completeCast(e,r));else if(r.type===`attack`||r.type===`heavy`){if(!r.resolved&&r.t>=r.windup&&(r.resolved=!0,this.resolveActionHit(e,t,r),e.action!==r))return;e.action===r&&r.t>=r.duration&&(e.action=null)}else e.action===r&&r.t>=r.duration&&(e.action=null)}}completeCast(e,t){if(e.action!==t)return;e.action=null;let n=this.fighterFloatPos(e);if(t.type===`q`||t.type===`c`){let r=t.type===`q`?W.q.morale:W.c.morale;if(e.isPlayer){let e=this.player.life.hunger<15,n=this.player.life.energy<12;r=hb(t.type,e,n)}this.vfx.text(`士气 +${r}`,n,{color:e.isPlayer?`#ffe05a`:`#ffb8c4`,size:.28,life:.8,rise:.8}),this.audio.combo(r),this.changeMorale(e,r)}else if(t.type===`g`){let t=e.hp;e.hp=Math.min(W.maxHp,e.hp+W.g.heal);let r=Math.round(e.hp-t);this.vfx.bubbles(new F(n.x,n.y-.25,n.z),e.isPlayer?[`#ffd3e8`,`#ffffff`,`#b9f5c4`]:void 0),this.audio.bubblePop(),r>0&&this.vfx.text(`+${r} 战意`,n,{color:`#9df59a`,size:.3,life:.9}),e.isPlayer?(this.audio.heal(),r>0&&this.ui.toast(`嚼完口香糖，战意 +${r}。`,`good`,2400)):r>0&&this.ui.toast(`对方嚼完口香糖，战意回复了。`,`bad`,2200)}}fighterFloatPos(e){let t=e.model;return new F(t.group.position.x,t.group.position.y+t.height+.28,t.group.position.z)}castShout(e,t){let n=this.fighterFloatPos(e),r=new F(n.x,n.y-.1,n.z);t===`q`?this.vfx.text(`老吴～`,r,{color:`#ffd76b`,outline:`#4a2a12`,size:.3,life:.72,rise:.85}):t===`c`?this.vfx.text(`内个内个内个`,r,{color:`#d8beff`,outline:`#33204f`,size:.25,life:.85,rise:.7}):this.vfx.text(`嚼嚼嚼…`,r,{color:`#ffc3df`,outline:`#4d2438`,size:.26,life:.8,rise:.6})}changeMorale(e,t){let n=e.morale;e.morale=G(e.morale+t,0,W.maxMorale),n<W.maxMorale&&e.morale>=W.maxMorale&&(e.isPlayer?(this.audio.faceUp(),this.ui.showCenterBanner(`士气拉满！`,`下一巴掌必定暴击`,``,1e3),this.ui.toast(`士气 100：下一巴掌必暴击，按 F 拍出去！`,`good`,3e3)):this.ui.toast(`对方士气已满，下一巴掌要暴击了！`,`bad`,3e3))}isHahakiActive(e){let t=e.action;if(!t||t.type!==`x`)return!1;let n=t.t*1e3;return n>=W.x.activeStartMs&&n<=W.x.activeEndMs}playerStartCast(e){let t=this.battle;if(!t||t.finishing||t.grapple)return!1;let n=t.self;if(n.action||n.stagger>0||n.cooldowns[e]>0)return!1;if(e!==`g`&&n.morale>=W.maxMorale)return this.ui.toast(`士气已满，先拍出去，别浪费吼叫。`,``,2200),!1;if(e===`g`&&n.hp>=W.maxHp)return this.ui.toast(`战意已满，不用嚼口香糖。`,``,2e3),!1;this.cancelEscape(),this.fHoldTime=0;let r=e===`q`?W.q:e===`c`?W.c:W.g;return n.action={type:e,t:0,duration:r.castMs/1e3,windup:0,resolved:!1},n.cooldowns[e]=r.cooldownMs/1e3,e===`q`?this.audio.laoWu():e===`c`?this.audio.neiGe():this.audio.gum(),this.castShout(n,e),this.isHahakiActive(t.enemy)?(this.hahakiSuccess(t.enemy,n),!0):(this.scheduleEnemyReaction(n.action,`cast`),!0)}playerStartX(){let e=this.battle;if(!e||e.finishing||e.grapple)return!1;let t=e.self;if(t.action||t.stagger>0||t.cooldowns.x>0)return!1;this.cancelEscape(),this.fHoldTime=0,t.action={type:`x`,t:0,duration:W.x.totalMs/1e3,windup:0,resolved:!1},t.cooldowns.x=W.x.cooldownMs/1e3,this.audio.hiss();let n=e.enemy.action;return n&&(n.type===`q`||n.type===`c`||n.type===`g`)&&this.hahakiSuccess(t,e.enemy),!0}playerFAttack(){let e=this.battle;if(!e||e.finishing||e.grapple)return!1;let t=e.self;if(t.action||t.stagger>0)return!1;let n=t.counterReady>0,r=W.attack,i=(n?r.heavyWindupMs:r.lightWindupMs)/1e3,a=(n?r.heavyRecoveryMs:r.lightRecoveryMs)/1e3;return t.action={type:n?`heavy`:`attack`,t:0,duration:i+a,windup:i,resolved:!1},n&&(t.counterReady=0),this.cancelEscape(),this.fHoldTime=0,this.audio.swing(),this.scheduleEnemyReaction(t.action,`attack`),!0}startGrapple(){let e=this.battle;if(!e||e.finishing||e.grapple||e.grappleCooldown>0)return!1;let t=e.self,n=e.enemy;if(t.stagger>0||n.stagger>0||this.isHahakiActive(n))return!1;this.cancelEscape(),t.action=null,n.action=null,e.aiPlan=null;let r=new F((this.player.pos.x+e.npc.pos.x)/2,1.5,(this.player.pos.z+e.npc.pos.z)/2);return this.vfx.ring(r,{color:`#ffd86b`,to:2.3,life:.45}),this.vfx.text(`缠斗！`,r,{color:`#ffd54a`,outline:`#5b2312`,size:.4,life:.9}),this.camPunch=Math.max(this.camPunch,.5),e.grapple={t:0,selfClicks:0,enemyClicks:0,lastSelfClick:-99,nextEnemyClick:this.time+.15},this.fHeld=!1,this.fHoldTime=0,this.audio.meow(!0),this.ui.showCenterBanner(`缠斗！`,`狂点 F！`,``,1e3),!0}registerGrappleClick(){let e=this.battle,t=e?.grapple;if(!e||!t||e.finishing||t.selfClicks>=W.grapple.maxClicks)return;let n=W.grapple.minClickIntervalMs/1e3;if(!(this.time-t.lastSelfClick<n)&&(t.lastSelfClick=this.time,t.selfClicks+=1,this.audio.combo(t.selfClicks),t.selfClicks%4==0)){let t=this.fighterFloatPos(e.enemy);this.vfx.burst(new F(t.x,t.y-.75,t.z),{colors:[`#fff2c4`,`#ffd24a`],count:5,speed:2.2,life:.3,size:.05,up:1})}}updateGrapple(e){let t=this.battle,n=t?.grapple;if(t&&n){for(n.t+=e;this.time>=n.nextEnemyClick&&n.enemyClicks<W.grapple.maxClicks;){n.enemyClicks+=1;let e=Math.max(.095,.18-this.tunedSkill(t.npc.def)*.075+Math.random()*.045);n.nextEnemyClick+=e}n.t>=W.grapple.durationMs/1e3&&this.resolveGrapple()}}resolveGrapple(){let e=this.battle,t=e?.grapple;if(!e||!t)return;let n=eb(t.selfClicks,t.enemyClicks);if(e.grapple=null,e.grappleCooldown=1.4,e.self.action=null,e.enemy.action=null,this.fHeld=!1,this.fHoldTime=0,this.ui.setGrapple(null),n.winner===`draw`){e.self.stagger=Math.max(e.self.stagger,.35),e.enemy.stagger=Math.max(e.enemy.stagger,.35),this.audio.meow();let n=new F((e.self.model.group.position.x+e.enemy.model.group.position.x)/2,1.4,(e.self.model.group.position.z+e.enemy.model.group.position.z)/2);this.vfx.text(`平局！`,n,{color:`#ffffff`,size:.38,life:.9}),this.camPunch=Math.max(this.camPunch,.4),this.ui.toast(`缠斗平局 ${t.selfClicks}:${t.enemyClicks}，双方弹开。`,``,2400);return}if(n.winner===`self`){e.enemy.hp=Math.max(0,e.enemy.hp-n.damage),e.enemy.stagger=Math.max(e.enemy.stagger,W.grapple.loserStaggerMs/1e3),e.enemy.model.flash();let r=this.fighterFloatPos(e.enemy);this.vfx.text(`-${n.damage}`,new F(r.x,r.y,r.z),{color:`#ffe05a`,size:.62,life:1,rise:1.3}),this.vfx.text(`甩飞！`,new F(r.x,r.y+.5,r.z),{color:`#ff8a4a`,outline:`#fff2c4`,size:.44,life:1}),this.vfx.burst(new F(r.x,r.y-.5,r.z),{colors:[`#ffe05a`,`#ffb35c`,`#ffffff`],count:22,speed:4.6,life:.6,size:.085}),this.vfx.ring(e.enemy.model.group.position,{color:`#ffd24a`,to:2.8,life:.45}),this.hitStop=Math.max(this.hitStop,.1),this.camPunch=1,this.stats.grappleWins+=1,this.syncProfile(),this.changeMorale(e.self,W.grapple.winnerMorale),this.addFace(W.grapple.winnerFace,!0),this.audio.whack(!0),this.audio.faceUp(),this.shake=.3,this.ui.flash(`#ffe6a4`,.3,200),this.ui.showCenterBanner(`甩飞！`,`${n.damage} 伤害 · 士气 +18 · 面子 +2`,``,1200),this.ui.toast(`缠斗获胜 ${t.selfClicks}:${t.enemyClicks}，把对面甩出去了！`,`good`,3e3),e.enemy.hp<=0&&this.beginFinish(`self`);return}e.self.hp=Math.max(0,e.self.hp-n.damage),e.self.stagger=Math.max(e.self.stagger,W.grapple.loserStaggerMs/1e3),e.self.model.flash();let r=this.fighterFloatPos(e.self);this.vfx.text(`-${n.damage}`,new F(r.x,r.y,r.z),{color:`#ff8f7a`,size:.6,life:1,rise:1.3}),this.vfx.burst(new F(r.x,r.y-.5,r.z),{colors:[`#ffb35c`,`#ffe05a`,`#ffffff`],count:20,speed:4.2,life:.55,size:.08}),this.hitStop=Math.max(this.hitStop,.1),this.camPunch=1,this.changeMorale(e.enemy,W.grapple.winnerMorale),this.addFace(-1,!0),this.interruptPlayerInputs(),this.audio.whack(!0),this.audio.faceDown(),this.shake=.4,this.ui.flash(`#ff7b66`,.42,260),this.ui.toast(`缠斗输了 ${t.selfClicks}:${t.enemyClicks}，被甩了出去！`,`bad`,3e3),e.self.hp<=0&&this.beginFinish(`enemy`)}startEscapeHold(){let e=this.battle;!e||e.finishing||e.grapple||(e.escapeHolding=!0,e.escapeHold=0,this.fHeld=!1,this.fHoldTime=0,e.self.action&&((e.self.action.type===`q`||e.self.action.type===`c`)&&this.audio.chantStop(),e.self.action=null))}cancelEscape(){let e=this.battle;e&&(e.escapeHolding=!1,e.escapeHold=0)}interruptPlayerInputs(){let e=this.battle;e&&(e.escapeHolding=!1,e.escapeHold=0),this.fHeld=!1,this.fHoldTime=0}scheduleEnemyReaction(e,t){let n=this.battle;if(!n||n.aiPlan||n.finishing||n.grapple)return;let r=n.enemy;if(r.action||r.stagger>0||r.cooldowns.x>0)return;let i=mb[this.aiDifficulty],a=this.tunedSkill(n.npc.def),o=t===`attack`?.18+a*.55:.32+a*.5;if(t===`cast`&&e.type===`q`&&(o-=.08),o*=i.reaction,Math.random()>G(o,0,.9))return;let s=Math.max(.07,(.31-a*.26+Math.random()*.1)/Math.max(.4,i.reaction));n.aiPlan={target:e,at:this.time+s}}enemyStartX(){let e=this.battle;if(!e||e.finishing||e.grapple)return!1;let t=e.enemy;if(t.action||t.stagger>0||t.cooldowns.x>0)return!1;t.action={type:`x`,t:0,duration:W.x.totalMs/1e3,windup:0,resolved:!1},t.cooldowns.x=W.x.cooldownMs/1e3,e.aiCooldown=Math.max(e.aiCooldown,.18),this.audio.hiss();let n=e.self.action;return n&&(n.type===`q`||n.type===`c`||n.type===`g`)&&this.hahakiSuccess(t,e.self),!0}enemyStartCast(e){let t=this.battle;if(!t||t.finishing||t.grapple)return!1;let n=t.enemy;if(n.action||n.stagger>0||n.cooldowns[e]>0)return!1;let r=mb[this.aiDifficulty];if(e!==`g`&&n.morale>=W.maxMorale||e===`g`&&(n.hp>=W.maxHp||t.enemyHeals>=r.healMax))return!1;let i=e===`q`?W.q:e===`c`?W.c:W.g;return n.action={type:e,t:0,duration:i.castMs/1e3,windup:0,resolved:!1},n.cooldowns[e]=i.cooldownMs/1e3,t.aiCooldown=(e===`q`?.55+Math.random()*.25:e===`c`?.62+Math.random()*.35:1.1+Math.random()*.4)*r.cooldown,e===`g`?(t.enemyHeals+=1,this.audio.gum()):e===`q`?this.audio.meow(!0):this.audio.meow(!1),this.castShout(n,e),this.isHahakiActive(t.self)&&this.hahakiSuccess(t.self,n),!0}enemyStartAttack(){let e=this.battle;if(!e||e.finishing||e.grapple)return!1;let t=e.enemy;if(t.action||t.stagger>0)return!1;let n=t.counterReady>0,r=W.attack,i=(n?r.heavyWindupMs:r.lightWindupMs)/1e3,a=(n?r.heavyRecoveryMs:r.lightRecoveryMs)/1e3;return t.action={type:n?`heavy`:`attack`,t:0,duration:i+a,windup:i,resolved:!1},n&&(t.counterReady=0),e.aiCooldown=(.55+Math.random()*.4)*mb[this.aiDifficulty].cooldown,this.audio.swing(),!0}updateEnemyAI(e){let t=this.battle;if(!t||t.finishing||t.grapple)return;let n=t.enemy;if(n.action||n.stagger>0||t.aiCooldown>0)return;let r=mb[this.aiDifficulty];if(n.hp/W.maxHp<.46&&t.enemyHeals<r.healMax&&Math.random()<G(.35+t.npc.def.healer*r.healer*.55,0,.95)&&this.enemyStartCast(`g`)||n.counterReady>0&&this.enemyStartAttack()||n.morale>=W.maxMorale&&this.enemyStartAttack())return;let i=t.self.hp<35,a=t.npc.def.aggression*r.aggression;if(n.morale>=20||i){let e=(.48+a*.25+(i?.16:0))*(.6+.4*r.aggression);if(Math.random()<e&&this.enemyStartAttack())return}if(Math.random()<t.npc.def.chantPreference){if(this.enemyStartCast(`c`)||this.enemyStartCast(`q`))return}else if(this.enemyStartCast(`q`)||this.enemyStartCast(`c`))return;this.enemyStartAttack()}hahakiSuccess(e,t){let n=this.battle;if(!n)return;let r=t.action;if(!r||r.type!==`q`&&r.type!==`c`&&r.type!==`g`&&r.type!==`attack`&&r.type!==`heavy`)return;(r.type===`q`||r.type===`c`)&&this.audio.chantStop(),t.action=null,t.stagger=Math.max(t.stagger,W.x.staggerMs/1e3),t.counterReady=0,e.counterReady=W.x.counterWindowMs/1e3,this.changeMorale(e,W.x.moraleGain),e.isPlayer&&this.addFace(W.face.hahakiSuccess,!0),t.isPlayer&&this.interruptPlayerInputs(),t.model.flash(),e.model.flash();let i=this.fighterFloatPos(e),a=this.fighterFloatPos(t);this.vfx.text(`哈气！`,new F(i.x,i.y-.2,i.z),{color:`#aef0ff`,outline:`#123243`,size:.42,life:.85}),this.vfx.ring(e.model.group.position,{color:`#aef0ff`,to:2.1,life:.42}),this.vfx.burst(new F(i.x,i.y-.5,i.z),{colors:[`#d9f7ff`,`#ffffff`,`#a9e2ff`],count:10,speed:2.2,life:.4,size:.05}),this.vfx.text(`防住了！`,new F(a.x,a.y,a.z),{color:`#ffe05a`,size:.32,life:.95}),this.camPunch=Math.max(this.camPunch,e.isPlayer?.75:.4),this.hitStop=Math.max(this.hitStop,.045),e.isPlayer&&(this.stats.hahaCount+=1,this.syncProfile()),this.audio.counter(),this.ui.flash(e.isPlayer?`#c7f2ff`:`#ffd6aa`,.34,240),this.ui.toast(e.isPlayer?`哈气成功！打断施法，免费还他一巴掌。`:`对方哈气防住了，你的动作被噎了回去。`,e.isPlayer?`good`:`bad`,3200),n.aiPlan=null,e.isPlayer||(n.aiCooldown=.05)}resolveActionHit(e,t,n){let r=this.battle;if(!r||r.finishing)return;if(this.isHahakiActive(t)){this.hahakiSuccess(t,e);return}let i=e.morale>=W.maxMorale,a=n.type===`heavy`,o=_6(e.morale,{heavy:a,crit:i});if(t.hp=Math.max(0,t.hp-o),t.model.flash(),t.action&&=((t.action.type===`q`||t.action.type===`c`)&&this.audio.chantStop(),null),t.stagger=Math.max(t.stagger,W.hitStaggerMs/1e3),i)e.morale=0;else{let t=a?W.attack.heavyMoraleCost:W.attack.lightMoraleCost;e.morale=G(e.morale-t,0,W.maxMorale)}let s=this.fighterFloatPos(t),c=new F(t.model.group.position.x,.85,t.model.group.position.z);this.vfx.text(`-${o}`,new F(s.x,s.y-.05,s.z),{color:i?`#ffe05a`:a?`#ffd08a`:`#ffffff`,outline:i?`#8c2a10`:`#231a12`,size:i?.8:a?.58:.48,life:i?1.1:.85,rise:i?1.5:1.05}),i&&this.vfx.text(`暴击！`,new F(s.x-.1,s.y+.55,s.z),{color:`#ff5a3c`,outline:`#fff2c4`,size:.42,life:1.05,rise:1.1});let l=Math.atan2(t.model.group.position.x-e.model.group.position.x,t.model.group.position.z-e.model.group.position.z);this.vfx.slash(c,l,i?`#ffd24a`:`#fff6dc`),this.vfx.burst(c,{colors:i?[`#ffe05a`,`#ff9a52`,`#ffffff`,`#ff5a3c`]:a?[`#ffe6a8`,`#ffb35c`,`#ffffff`]:[`#fff6dc`,`#ffd98c`,`#ffffff`],count:i?26:a?16:11,speed:i?5:a?3.8:3,life:i?.65:.45,size:i?.09:.07,up:i?1.8:1.2}),this.vfx.ring(t.model.group.position,{color:i?`#ffd24a`:`#fff0c4`,to:i?2.6:1.7,life:.36}),this.hitStop=Math.max(this.hitStop,i?.11:a?.06:.025),this.camPunch=Math.max(this.camPunch,i?1:a?.65:.35),t.isPlayer?(this.interruptPlayerInputs(),this.shake=Math.max(this.shake,i?.45:.32),this.ui.flash(`#ff7b66`,i?.45:.34,240)):(this.shake=Math.max(this.shake,i?.35:.2),this.ui.flash(`#ffe9b0`,i?.3:.18,170),r.aiPlan=null),i?this.audio.crit():this.audio.whack(n.type===`heavy`),i?e.isPlayer||this.ui.showCenterBanner(`挨了暴击！`,`-${o}`,`danger`,850):e.isPlayer&&n.type===`heavy`&&this.ui.toast(`免费还他一巴掌，重拍命中！`,`good`,1800),t.hp<=0&&this.beginFinish(e.isPlayer?`self`:`enemy`)}beginFinish(e){let t=this.battle;if(!t||t.finishing)return;t.finishing=e===`self`?`win`:`lose`,t.finishTimer=.85,t.grapple=null,t.aiPlan=null,t.self.action=null,t.enemy.action=null,t.escapeHolding=!1,t.escapeHold=0,this.fHeld=!1,this.fHoldTime=0,this.ui.setGrapple(null),this.ui.setInteractProgress(null,null),this.audio.chantStop(),this.hitStop=Math.max(this.hitStop,.16),this.camPunch=1.25,this.shake=Math.max(this.shake,.5);let n=e===`self`?t.enemy:t.self,r=e===`self`?t.self:t.enemy,i=this.fighterFloatPos(n);this.vfx.ring(n.model.group.position,{color:`#ffd24a`,to:3.2,life:.55}),this.vfx.text(`KO！`,new F(i.x,i.y+.3,i.z),{color:`#ff5a3c`,outline:`#fff2c4`,size:.8,life:1.25,rise:.9}),this.vfx.burst(i,{colors:[`#ffe05a`,`#ffb35c`,`#ffffff`],count:26,speed:5.2,life:.7,size:.095,up:1.8}),e===`self`&&this.vfx.confetti(new F(r.model.group.position.x,1.6,r.model.group.position.z)),this.audio.crit()}endBattle(e){let t=this.battle;if(t){if(this.audio.chantStop(),this.audio.setMusic(`explore`),this.battle=null,this.fHeld=!1,this.fHoldTime=0,this.player.busy=null,this.player.flight=null,this.player.moving=!1,this.ui.setBattle(null),this.ui.setGrapple(null),this.ui.setInteractProgress(null,null),this.gazeLockUntil=this.time+W.battleCooldownMs/1e3,this.nextEventAt<this.time+10&&(this.nextEventAt=this.time+10),e===`win`)this.state=`explore`,this.player.hp=W.maxHp,this.player.life.mood=G(this.player.life.mood+8,0,100),this.player.life.energy=G(this.player.life.energy-4,0,100),this.stats.wins+=1,this.stats.streak+=1,this.stats.streak>this.stats.bestStreak&&(this.stats.bestStreak=this.stats.streak),(this.stats.streak===3||this.stats.streak===5)&&this.vfx.text(`${this.stats.streak} 连胜！`,new F(this.player.pos.x,2.3,this.player.pos.z),{color:`#ffd54a`,outline:`#5b2312`,size:.42,life:1.6}),this.addFace(W.face.win,!0),this.syncProfile(),this.audio.win(),this.audio.cheer(),this.audio.faceUp(),t.npc.state=`down`,t.npc.downTimer=W.npcRecoverMs/1e3,t.npc.cooldownUntil=this.time+5,t.npc.target=null,t.npc.goal=null,t.npc.goalTarget=null,t.npc.goalEntry=null,t.npc.goalTimer=0,t.npc.model.setPose(`dead`),this.ui.showCenterBanner(`拿下！`,`面子 +5`,``,1500),this.ui.toast(`你把${t.npc.def.name}拍趴了！面子 +5。`,`good`,3600),this.player.model.setPose(`idle`);else if(e===`lose`)this.state=`down`,this.downTimer=2.8,this.lastDownTick=-1,this.firstPerson=!1,this.player.hp=0,this.player.life.mood=G(this.player.life.mood-12,0,100),this.player.life.energy=G(this.player.life.energy-10,0,100),this.stats.losses+=1,this.stats.streak=0,this.addFace(W.face.lose,!0),this.syncProfile(),this.vfx.dust(new F(this.player.pos.x,.3,this.player.pos.z),14),this.audio.lose(),this.audio.faceDown(),t.npc.state=`wander`,t.npc.cooldownUntil=this.time+5,t.npc.target=null,t.npc.model.setPose(`idle`),this.player.model.setPose(`dead`),this.ui.setDownOverlay(!0,`3 秒后自己爬起来…`),this.ui.toast(`你被拍飞了…面子 -3。`,`bad`,3200);else{this.state=`explore`,this.player.hp=W.maxHp,this.player.life.mood=G(this.player.life.mood-4,0,100),this.stats.escapes+=1,this.stats.streak=0,this.addFace(W.face.escape,!0),this.syncProfile(),this.vfx.dust(new F(this.player.pos.x,.3,this.player.pos.z),12),this.vfx.text(`溜了溜了`,new F(this.player.pos.x,2,this.player.pos.z),{color:`#e8f4ff`,size:.36,life:1.1}),this.audio.faceDown();let e=this.player.pos.x-t.npc.pos.x,n=this.player.pos.z-t.npc.pos.z,r=Math.hypot(e,n)||1;e/=r,n/=r;let i=this.world.resolveMovement(this.player.pos.x,this.player.pos.z,e*3.2,n*3.2,.34);this.player.pos.set(i.x,0,i.z),t.npc.state=`wander`,t.npc.cooldownUntil=this.time+4,t.npc.target=null,t.npc.model.setPose(`idle`),this.player.model.setPose(`idle`),this.ui.showCenterBanner(`溜了溜了`,`面子 -3`,``,1200),this.ui.toast(`你成功脱离战斗，面子 -3。`,`bad`,3e3)}this.cameraPitch=.28,this.manualLookUntil=0,this.player.targetHeading=this.cameraYaw,this.ui.hideProgressUi(),this.pushHud()}}updateDown(e){this.downTimer-=e,this.downTimer>0||(this.state=`explore`,this.player.hp=W.maxHp,this.player.pos.copy(this.world.spawnPoint),this.player.pos.y=0,this.player.heading=Math.PI,this.player.targetHeading=Math.PI,this.player.busy=null,this.player.flight=null,this.firstPerson=!1,this.cameraYaw=Math.PI,this.cameraPitch=.28,this.downTimer=0,this.gazeLockUntil=this.time+2.5,this.ui.setDownOverlay(!1),this.ui.toast(`你抖了抖毛，又是一条好猫。`,`good`,3200))}buildEventDefs(){return[{id:`squareDance`,title:`广场舞突然开跳`,desc:`音响一开，整个广场都开始抖腿。`,run:()=>{let e=this.time+7;for(let t of this.residents)t.def.style===`auntie`&&(t.action=`dance`,t.actionStartedAt=this.time,t.actionUntil=e,t.target=null,t.mental=`正在等下一拍`,t.mentalUntil=e+1.5);let t=this.npcs.find(e=>e.def.id===`banban`);t&&this.forceNpcPose(t,`dance`,6,{lookAt:this.player.pos}),this.applyLifeEffects({mood:12}),mx(this.player.pos,new F(0,8,0))<28&&this.addFace(1),this.ui.toast(`阿姨们把音响开到最大，你忍不住跟着抖了两下。`,`good`,3800)}},{id:`catStare`,title:`猫群集体对视`,desc:`没有一只猫知道接下来该干嘛，但气氛已经到位了。`,run:()=>{let e=this.npcs.filter(e=>e.state===`wander`&&e.forcedUntil<=this.time&&e.cooldownUntil<=this.time&&e!==this.gazeNpc).sort((e,t)=>mx(e.pos,this.player.pos)-mx(t.pos,this.player.pos)).slice(0,4);for(let t=0;t+1<e.length;t+=2){let n=e[t],r=e[t+1];this.forceNpcPose(n,`stare`,4.4,{lookAt:r.pos}),this.forceNpcPose(r,`stare`,4.4,{lookAt:n.pos})}this.applyLifeEffects({mood:5}),this.ui.toast(e.length>=2?`几只猫突然开始两两对视，空气安静得能听见尾巴甩。`:`附近没有足够的猫，只有一只猫对空气发了会儿呆。`,``,3800)}},{id:`deliverySpill`,title:`外卖小哥把饭撒了一地`,desc:`八栋楼的外卖同时扣在地上，猫的年度盛宴。`,run:()=>{let e=this.residents.find(e=>e.def.id===`delivery`);e&&this.setResidentAction(e,`red`,1.8,`正在捡饭`);for(let e=0;e<4;e++){let e=this.findOpenPoint(0,12,7);e&&this.spawnEventFood(`dish`,e.x,e.z,`撒在地上的外卖`,{hunger:24,mood:3},`外卖虽然撒了，但猫不管这个。饱食 +24。`,34)}this.ui.toast(`外卖小哥原地破防，猫们已经围了过去。`,`good`,3600)}},{id:`fishDrop`,title:`菜市场鱼掉出来了`,desc:`一条、两条、三条……小猫钓鱼，愿者上钩。`,run:()=>{for(let e=0;e<3;e++){let e=this.findOpenPoint(-27,34,5.5);e&&this.spawnEventFood(`fish`,e.x,e.z,`市场掉出来的鱼`,{hunger:28,mood:4},`鱼还是新鲜的！饱食 +28，心情 +4。`,34)}this.ui.toast(`菜市场一阵骚动，猫的鼻子先动了。`,`good`,3600)}},{id:`whiteRobePass`,title:`神秘白衣居士路过`,desc:`他什么都没说，但你觉得今天会有好运。`,run:()=>{this.spawnWhiteRobePass(),this.applyLifeEffects({mood:15}),this.addFace(2),this.ui.toast(`白衣居士从广场边飘过，你感觉自己被开了光。`,`good`,3800)}},{id:`broadcast`,title:`小区广播找猫`,desc:`幸福花园广播站：请某某小猫到广场领取小鱼干。`,run:()=>{this.audio.announce(`幸福花园广播：${this.player.name}，请到广场领小鱼干。`);let e=this.findOpenPoint(0,18,5);e&&this.spawnEventFood(`fish`,e.x,e.z,`广播里的小鱼干`,{hunger:30,mood:5},`广播都念你名字了，面子 +1。饱食 +30。`,34),this.addFace(1),this.ui.toast(`全小区都听见了你的名字。`,`good`,3600)}},{id:`boxRain`,title:`天降纸箱`,desc:`收废品的大爷一哆嗦，纸箱从天而降，里面还掉出零食。`,run:()=>{for(let e=0;e<3;e++){let e=Math.random()*Math.PI*2,t=2.8+Math.random()*5.5,n=this.player.pos.x+Math.cos(e)*t,r=this.player.pos.z+Math.sin(e)*t;Math.abs(n)>this.world.bounds-3||Math.abs(r)>this.world.bounds-3||this.world.isBlocked(n,r,.6)||this.spawnEventFood(`box`,n,r,`天降纸箱里的零食`,{hunger:26,mood:4},`纸箱里居然有吃的。饱食 +26。`,30,!0)}this.ui.toast(`纸箱落地砰砰响，没有一个砸到猫。`,``,3600)}},{id:`catSpeech`,title:`某猫站在车顶演讲`,desc:`车顶哲学家发表重要讲话：猫生而平等，但饭盆要分大小。`,run:()=>{let e=this.npcs.find(e=>e.def.id===`zhexue`)??this.npcs.find(e=>e.state===`wander`);if(e){this.gazeNpc===e&&this.releaseGaze(),this.forceNpcPose(e,`talk`,8,{position:this.world.vanRoof,lookAt:new F(0,0,20),returnHome:!0});for(let t of this.residents)mx(t.pos,e.pos)<16&&t.actionUntil<=this.time&&this.setResidentAction(t,`laugh`,3,`正在听演讲`);let t=this.findOpenPoint(34,27,5);t&&this.spawnEventFood(`fish`,t.x,t.z,`车顶演讲的贡品`,{hunger:24,mood:5},`听完演讲还有鱼吃。饱食 +24，心情 +5。`,36)}this.addFace(1),this.applyLifeEffects({mood:5}),this.ui.toast(`面包车顶传来抑扬顿挫的猫叫，居民们居然听懂了。`,``,4e3)}},{id:`massStare`,title:`居民集体围观`,desc:`你成了全小区最靓的仔，虽然不知道他们到底在看什么。`,run:()=>{for(let e of this.residents)e.action=`laugh`,e.actionStartedAt=this.time,e.actionUntil=this.time+4,e.target=null,e.mental=`正在围观`,e.mentalUntil=this.time+5.5,e.yaw=Math.atan2(this.player.pos.x-e.pos.x,this.player.pos.z-e.pos.z);this.applyLifeEffects({mood:5}),this.addFace(2),this.ui.toast(`居民们整齐地转过头，你下意识坐直了一点。`,`good`,3800)}},{id:`catKing`,title:`猫王争霸赛预告`,desc:`居委会公告：猫王争霸赛即将开始，冠军奖品已放在广场。`,run:()=>{let e=this.findOpenPoint(0,15,3);e&&this.spawnEventFood(`fish`,e.x,e.z,`猫王争霸赛奖品`,{hunger:60,mood:8,face:2},`你把冠军奖品吃了！饱食 +60，心情 +8，面子 +2。`,48),this.ui.toast(`广场中央出现一条超级大鱼，写着“冠军奖品”。`,`good`,3600);let t=this.npcs.filter(e=>e.state===`wander`&&!e.goal&&e.forcedUntil<=this.time&&e.cooldownUntil<=this.time&&e!==this.gazeNpc).sort((e,t)=>mx(e.pos,new F(0,0,15))-mx(t.pos,new F(0,0,15)));t.length>=2&&(this.startNpcDuel(t[0],t[1]),this.ui.toast(`${t[0].def.name}和${t[1].def.name}已经为了奖品先打起来了！`,``,4200))}},{id:`windLid`,title:`垃圾桶盖被风吹走了`,desc:`一个盖子飞过整个广场，后面追着一位大爷。`,run:()=>{let e=new B,t=new R(new im(.55,.55,.08,14),new V({color:`#4f5558`,roughness:.65,metalness:.15,flatShading:!0})),n=new R(new dm(.12,.035,5,10),new V({color:`#34383a`,roughness:.7,flatShading:!0}));n.position.y=.13,e.add(t,n);let r=new F(-46,1.25,28),i=new F(28,.25,38);e.position.copy(r),this.scene.add(e),this.tempProps.push({object:e,start:r,end:i,elapsed:0,duration:9,spin:new F(3.1,1.4,2.4)});let a=this.residents.find(e=>e.def.id===`grandpa`);a&&this.setResidentAction(a,`flee`,2.2,`正在追桶盖`),this.applyLifeEffects({mood:5}),this.ui.toast(`桶盖“哐当”一声飞走，大爷在后面追出了残影。`,``,3800)}},{id:`treeCut`,title:`绿化工砍树`,desc:`树枝掉了一地，没有猫受伤，只有猫薄荷被震出来了。`,run:()=>{let e=new F(18,7.2,39),t=new F(17.2,.3,38.2),n=new B,r=new R(new im(.14,.2,3.4,6),new V({color:`#705035`,roughness:1,flatShading:!0}));r.rotation.z=Math.PI/2;let i=new R(new sm(.9,1),new V({color:`#4f8140`,roughness:1,flatShading:!0}));i.position.x=1.4,n.add(r,i),n.position.copy(e),this.scene.add(n),this.tempProps.push({object:n,start:e,end:t,elapsed:0,duration:2.2,spin:new F(0,.4,-1.25)});for(let e=0;e<3;e++){let e=this.findOpenPoint(18,37,5.5);e&&this.spawnEventFood(`box`,e.x,e.z,`树枝堆里的猫薄荷`,{hunger:16,mood:8},`你在树枝堆里翻到了猫薄荷。心情 +8。`,30)}this.ui.toast(`树枝倒下的声音很吓人，但没人受伤，猫薄荷倒是掉了一地。`,``,3800)}}]}spawnEventFood(e,t,n,r,i,a,o=30,s=!1){let c=this.world.spawnDynamicFood(e,t,n,r,i,a);if(c.ttl=o,s&&c.mesh){let e=c.mesh;e.position.y=9,e.rotation.y=Math.random()*Math.PI*2,this.fallingEntries.push({entry:c,elapsed:0,duration:.72,startY:9}),c.cooldownUntil=this.time+.9}else c.mesh&&(c.mesh.rotation.y=Math.random()*Math.PI*2);return c}spawnWhiteRobePass(){let e=Math.sin(this.cameraYaw),t=Math.cos(this.cameraYaw),n=this.findOpenPoint(this.player.pos.x+e*4.5,this.player.pos.z+t*4.5,3.2)??this.player.pos.clone(),r=-Math.cos(this.cameraYaw),i=Math.sin(this.cameraYaw),a=new F(n.x+r*4.2,0,n.z+i*4.2),o=new F(n.x-r*4.2,0,n.z-i*4.2),s=new i8(`whiteRobe`,`#f2f0e9`,`#e7e3d8`);s.group.position.copy(a);let c=Math.atan2(o.x-a.x,o.z-a.z);s.group.rotation.y=c,this.scene.add(s.group),this.tempHumans.push({model:s,start:a,end:o,elapsed:0,duration:7.2,yaw:c})}triggerEvent(e){if(this.state!==`explore`)return!1;let t;if(e)t=this.eventDefs.find(t=>t.id===e);else{let e=this.eventDefs.filter(e=>e.id!==this.lastEventId);t=gx(e.length?e:this.eventDefs)}return t?(this.cancelAllDuels(),this.lastEventId=t.id,this.stats.events+=1,this.syncProfile(),t.run(),this.ui.showEvent(t.title,t.desc,4700),this.audio.eventBell(),this.audio.cheer(),this.vfx.ring(new F(this.player.pos.x,0,this.player.pos.z),{color:`#ffd86b`,to:3.4,life:.6}),this.vfx.confetti(new F(this.player.pos.x,2.2,this.player.pos.z)),this.nextEventAt=this.time+120+Math.random()*180,this.pushHud(),!0):!1}triggerDemoEvent(){if(this.state!==`explore`)return!1;if(this.time<this.nextManualEventAt)return this.ui.toast(`神人事件冷却中，还要 ${Math.ceil(this.nextManualEventAt-this.time)} 秒。`,``,1800),!1;let e=this.triggerEvent();return e&&(this.nextManualEventAt=this.time+30),e}setOnline(e,t=``){if(e)this.online=!0,this.netBridge=e,this.netSelfId=t||e.sessionId,this.releaseGaze(),this.netFDown=!1,this.netTHold=!1,this.netLocalEscape=0,this.ui.setNetStatus(`联机中`,`online`),this.ui.toast(`已进入联机小区：和其他猫对视 1 秒自动开战！`,`good`,4200),this.vfx.text(`联机模式！`,new F(this.player.pos.x,2.2,this.player.pos.z),{color:`#a9ecff`,outline:`#123243`,size:.42,life:1.5});else{let e=this.netBattle;this.online=!1,this.netBridge=null,this.netSelfId=``,this.netSnapshot=null;for(let e of[...this.remotePlayers.keys()])this.removeRemote(e);e&&(this.endNetBattleLocal(),this.state===`battle`&&(this.state=`explore`),this.ui.setDownOverlay(!1)),this.netFDown=!1,this.netTHold=!1,this.netLocalEscape=0,this.ui.setNetStatus(null)}}createRemote(e){let t=e.appearance??{fur:`#e89a52`,pattern:`tabby`,eye:`#e8b53f`,accessory:`none`,size:1,tail:`long`,ears:`normal`},n=new r8({name:e.name,fur:t.fur,pattern:t.pattern,eye:t.eye,accessory:t.accessory,size:t.size,tail:t.tail,ears:t.ears}),r=new F(e.x,0,e.z);return n.group.position.copy(r),n.group.rotation.y=e.yaw,this.scene.add(n.group),this.ui.addNameplate(`player-${e.id}`,`cat`,e.name,e.title),{id:e.id,name:e.name,title:e.title,model:n,pos:r,yaw:e.yaw,targetYaw:e.yaw,tx:e.x,tz:e.z,state:e.state,moving:e.moving,actionType:e.action?.type??null,stagger:0,hp:e.hp,morale:e.morale,opponentId:e.opponentId,grapple:!1,samples:[],smoothSpeed:0,appliedPose:`idle`,pendingPose:null,pendingPoseSince:0}}removeRemote(e){let t=this.remotePlayers.get(e);t&&(this.scene.remove(t.model.group),t.model.dispose(),this.ui.removeNameplate(`player-${e}`),this.remotePlayers.delete(e))}applyNetSnapshot(e){if(!this.online)return;this.netSnapshot=e;let t=performance.now();if(this.netLastRecvAt>0&&this.netLastServerTime>0){let n=t-this.netLastRecvAt,r=e.serverTime-this.netLastServerTime,i=Math.abs(n-r);this.netJitter=this.netJitter>0?this.netJitter*.8+i*.2:i}this.netLastServerTime=e.serverTime,this.netLastRecvAt=t,e.selfId&&(this.netSelfId=e.selfId);let n=new Set,r=e.battle?.grapple?new Set([e.battle.grapple.a,e.battle.grapple.b]):null;for(let t of e.players){if(t.id===this.netSelfId)continue;n.add(t.id);let i=this.remotePlayers.get(t.id);i||(i=this.createRemote(t),this.remotePlayers.set(t.id,i)),i.name=t.name,i.title=t.title,i.tx=t.x,i.tz=t.z,i.targetYaw=t.yaw,i.state=t.state,i.moving=t.moving,i.actionType=t.action?.type??null,i.stagger=t.stagger,i.hp=t.hp,i.morale=t.morale,i.opponentId=t.opponentId,i.grapple=!!(r&&r.has(t.id)),i.samples.push({t:e.serverTime,x:t.x,z:t.z,yaw:t.yaw}),i.samples.length>cx&&i.samples.shift()}for(let e of[...this.remotePlayers.keys()])n.has(e)||this.removeRemote(e);let i=e.players.find(e=>e.id===this.netSelfId);i&&this.syncNetSelf(i,e),this.ui.setNetStatus(`联机 · ${e.room.players}/${e.room.max}`,`online`)}syncNetSelf(e,t){let n=this.player;if(e.state===`down`)(this.state!==`down`||this.netBattle)&&(this.netBattle&&this.endNetBattleLocal(),this.state=`down`,this.battle=null,this.netBattle=!1,this.ui.setBattle(null),this.ui.setGrapple(null),this.ui.setInteractProgress(null,null),this.audio.chantStop(),this.audio.setMusic(`explore`),this.firstPerson=!1),n.pos.set(e.x,0,e.z),n.heading=e.yaw,n.targetHeading=e.yaw,n.hp=0,this.downTimer=e.downRemaining,this.ui.setDownOverlay(!0,`${Math.max(0,Math.ceil(e.downRemaining))} 秒后自己爬起来…`);else if(this.state===`down`&&e.state===`explore`&&(this.state=`explore`,n.pos.set(e.x,0,e.z),n.hp=W.maxHp,this.downTimer=0,this.gazeLockUntil=this.time+1.5,this.ui.setDownOverlay(!1),this.ui.toast(`你抖了抖毛，又是一条好猫。`,`good`,2800)),e.state===`battle`&&e.opponentId)this.state!==`battle`||!this.netBattle||!this.battle||this.battle.npc.def.id!==e.opponentId?this.beginNetBattle(e,t):this.syncNetBattle(e,t);else if(this.state===`battle`&&this.netBattle&&(this.endNetBattleLocal(),this.state=`explore`,this.player.hp=W.maxHp),this.state===`explore`){let t=e.x-n.pos.x,r=e.z-n.pos.z;Math.hypot(t,r)>8&&!n.busy&&!n.flight&&(n.pos.set(e.x,0,e.z),n.heading=e.yaw,n.targetHeading=e.yaw),n.hp=W.maxHp}}beginNetBattle(e,t){let n=e.opponentId?this.remotePlayers.get(e.opponentId):void 0,r=t.players.find(t=>t.id===e.opponentId);if(!n||!r)return;this.releaseGaze();let i=this.player;i.busy=null,i.flight=null,i.moving=!1,i.pos.set(e.x,0,e.z),i.heading=e.yaw,i.targetHeading=e.yaw,n.pos.set(r.x,0,r.z),n.yaw=r.yaw,n.targetYaw=r.yaw,this.cameraYaw=e.yaw,this.cameraPitch=.24,this.manualLookUntil=0,this.fHeld=!1,this.fHoldTime=0,this.netFDown=!1,this.netTHold=!1,this.netLocalEscape=0;let a={def:{...ub[0],id:n.id,name:n.name,title:n.title,home:[n.tx,n.tz]},model:n.model,home:n.pos.clone(),pos:n.pos,yaw:n.yaw,state:`battle`,target:null,wanderPause:0,gazeTimer:0,cooldownUntil:0,downTimer:0,forcedPose:null,forcedUntil:0,forcePos:null,eventReturn:!1,idlePose:`idle`,idlePoseUntil:0,goal:null,goalTarget:null,goalEntry:null,goalTimer:0,needs:{hunger:80,water:80,energy:80},emote:``,emoteUntil:0,face:20},o=this.makeFighter(i.name,tb(i.face),!0,i.model),s=this.makeFighter(n.name,n.title,!1,n.model);this.battle={npc:a,self:o,enemy:s,aiCooldown:0,aiPlan:null,grapple:null,grappleCooldown:0,escapeHolding:!1,escapeHold:0,enemyHeals:0,finishing:null,finishTimer:0},this.netBattle=!0,this.state=`battle`,this.ui.setPrompt(null),this.ui.setResidentHint(null),this.ui.setInteractProgress(null,null),this.ui.setDownOverlay(!1),this.world.setHighlight(null),this.audio.chantStop(),this.audio.fightStart(),this.audio.setMusic(`battle`),this.vfx.clear(),this.vfx.ring(i.pos,{color:`#9fe8ff`,to:2.4,life:.5}),this.vfx.ring(n.pos,{color:`#ffb4c2`,to:2.4,life:.5}),this.camPunch=.9,this.ui.showCenterBanner(`联机猫猫斗！`,`${i.name} vs ${n.name}`,``,1500),this.syncNetBattle(e,t),this.pushHud()}syncNetBattle(e,t){let n=this.battle;if(!n)return;let r=e.opponentId?t.players.find(t=>t.id===e.opponentId):void 0,i=e.opponentId?this.remotePlayers.get(e.opponentId):void 0;if(!r||!i)return;let a=this.player;Math.hypot(e.x-a.pos.x,e.z-a.pos.z)>.6&&(a.pos.set(e.x,0,e.z),a.heading=e.yaw,a.targetHeading=e.yaw),i.targetYaw=r.yaw,n.npc.pos=i.pos,n.npc.yaw=i.yaw;let o=(e,t)=>{e.hp=t.hp,e.morale=t.morale,e.stagger=t.stagger,e.counterReady=t.counterReady,e.cooldowns.q=t.cooldowns.q,e.cooldowns.c=t.cooldowns.c,e.cooldowns.g=t.cooldowns.g,e.cooldowns.x=t.cooldowns.x,e.action=t.action?{type:t.action.type,t:t.action.t,duration:t.action.duration,windup:t.action.windup,resolved:!1}:null};o(n.self,e),o(n.enemy,r);let s=t.battle?.grapple??null;if(s){let e=t.battle.a===this.netSelfId,r=e?s.aClicks:s.bClicks,i=e?s.bClicks:s.aClicks,a=Math.max(0,W.grapple.durationMs/1e3-s.remaining);n.grapple?(n.grapple.t=Math.max(n.grapple.t,a),n.grapple.selfClicks=r,n.grapple.enemyClicks=i):n.grapple={t:a,selfClicks:r,enemyClicks:i,lastSelfClick:-99,nextEnemyClick:2**53-1}}else n.grapple&&=null;let c=t.battle?.finishing??null;n.finishing=c?c.winnerId===this.netSelfId?`win`:`lose`:null}updateNetBattle(e){let t=this.battle;if(!t)return;let n=Math.atan2(t.npc.pos.x-this.player.pos.x,t.npc.pos.z-this.player.pos.z);this.player.heading=px(this.player.heading,n,e*10),this.time>=this.manualLookUntil&&(this.cameraYaw=px(this.cameraYaw,n,e*5),this.cameraPitch+=(.24-this.cameraPitch)*G(e*4,0,1)),this.updateLife(e,.35),t.finishing?this.ui.setGrapple(null):this.netTHold&&!t.grapple&&t.self.stagger<=0?(this.netLocalEscape+=e,this.ui.setInteractProgress(`长按 T 脱离战斗…`,G(this.netLocalEscape/(W.escapeHoldMs/1e3),0,1))):(this.netLocalEscape=0,this.ui.setInteractProgress(null,null))}endNetBattleLocal(){this.battle=null,this.netBattle=!1,this.netFDown=!1,this.netTHold=!1,this.netLocalEscape=0,this.ui.setBattle(null),this.ui.setGrapple(null),this.ui.setInteractProgress(null,null),this.audio.chantStop(),this.audio.setMusic(`explore`),this.gazeLockUntil=this.time+2.5,this.cameraPitch=.28,this.player.targetHeading=this.cameraYaw,this.fHeld=!1,this.fHoldTime=0}updateNetRemotes(e){if(!this.online)return;let t=performance.now(),n=t/1e3,r=G(150+(this.netBridge?.getRttMs?.()??240)*.8+this.netJitter*2,ox,sx),i=this.netLastServerTime+(t-this.netLastRecvAt)-r;for(let t of this.remotePlayers.values()){let r=t.samples,a=t.pos.x,o=t.pos.z,s=t.yaw;if(r.length===1)a=r[0].x,o=r[0].z,s=r[0].yaw;else if(r.length>1){let e=r.length-1;for(;e>0&&r[e-1].t>i;)e--;let t=r[Math.max(0,e-1)],n=r[e];if(i<=r[0].t)a=r[0].x,o=r[0].z,s=r[0].yaw;else if(i>=n.t){let e=Math.max(1,n.t-t.t),r=Math.min(i-n.t,120)/e;a=n.x+(n.x-t.x)*r,o=n.z+(n.z-t.z)*r,s=n.yaw}else{let e=G((i-t.t)/Math.max(1,n.t-t.t),0,1);a=t.x+(n.x-t.x)*e,o=t.z+(n.z-t.z)*e,s=px(t.yaw,n.yaw,e)}}let c=t.pos.x,l=t.pos.z,u=Math.min(1,e*20);t.pos.x+=(a-t.pos.x)*u,t.pos.z+=(o-t.pos.z)*u;let d=Math.hypot(t.pos.x-c,t.pos.z-l)/Math.max(e,.001);t.smoothSpeed+=(d-t.smoothSpeed)*Math.min(1,e*6),t.yaw=s,t.pos.y=0,t.model.group.position.copy(t.pos),t.model.group.rotation.y=t.yaw;let f=`idle`;t.state===`down`?f=`dead`:t.state===`battle`?f=t.grapple?`grapple`:t.stagger>0?`stagger`:t.actionType===`q`?`q`:t.actionType===`c`?`c`:t.actionType===`g`?`g`:t.actionType===`x`?`x`:t.actionType===`attack`?t.morale>=W.maxMorale?`crit`:`attack`:t.actionType===`heavy`?`heavy`:`idle`:t.smoothSpeed>(t.appliedPose===`walk`?.35:.8)&&(f=`walk`),this.applyRemotePose(t,f,n),t.model.update(e)}}applyRemotePose(e,t,n){t===e.appliedPose?e.pendingPose=null:t!==`walk`&&t!==`idle`?(e.model.setPose(t),e.appliedPose=t,e.pendingPose=null):(e.pendingPose!==t&&(e.pendingPose=t,e.pendingPoseSince=n),n-e.pendingPoseSince>=lx&&(e.model.setPose(t),e.appliedPose=t,e.pendingPose=null))}netModelOf(e){return e?e===this.netSelfId?this.player.model:this.remotePlayers.get(e)?.model??null:null}netFloat(e){let t=e.group.position;return new F(t.x,t.y+e.height+.28,t.z)}netBody(e){return new F(e.group.position.x,.85,e.group.position.z)}handleNetEvent(e){if(this.online)switch(e.kind){case`toast`:e.text&&this.ui.toast(e.text,e.tone??``,3200);break;case`cast_start`:{let t=this.netModelOf(e.actorId);if(!t||!e.action)break;let n=this.netFloat(t),r=new F(n.x,n.y-.1,n.z);e.action===`q`?(this.audio.laoWu(),this.vfx.text(`老吴～`,r,{color:`#ffd76b`,outline:`#4a2a12`,size:.3,life:.72,rise:.85})):e.action===`c`?(this.audio.neiGe(),this.vfx.text(`内个内个内个`,r,{color:`#d8beff`,outline:`#33204f`,size:.25,life:.85,rise:.7})):e.action===`g`?(this.audio.gum(),this.vfx.text(`嚼嚼嚼…`,r,{color:`#ffc3df`,outline:`#4d2438`,size:.26,life:.8,rise:.6})):e.action===`x`?this.audio.hiss():this.audio.swing();break}case`cast_done`:{let t=this.netModelOf(e.actorId);if(!t)break;let n=e.gain??0;n>0&&(this.vfx.text(`士气 +${n}`,this.netFloat(t),{color:e.actorId===this.netSelfId?`#ffe05a`:`#ffb8c4`,size:.28,life:.8,rise:.8}),this.audio.combo(n));break}case`heal`:{let t=this.netModelOf(e.actorId);if(!t)break;let n=this.netFloat(t);this.vfx.bubbles(new F(n.x,n.y-.25,n.z),e.actorId===this.netSelfId?[`#ffd3e8`,`#ffffff`,`#b9f5c4`]:void 0),this.audio.bubblePop(),(e.amount??0)>0&&this.vfx.text(`+${e.amount} 战意`,n,{color:`#9df59a`,size:.3,life:.9}),e.actorId===this.netSelfId&&this.audio.heal();break}case`hit`:{let t=this.netModelOf(e.targetId),n=this.netModelOf(e.actorId);if(!t)break;let r=e.targetId===this.netSelfId,i=e.damage??0,a=!!e.crit,o=!!e.heavy,s=this.netFloat(t),c=this.netBody(t);t.flash(),this.vfx.text(`-${i}`,new F(s.x,s.y-.05,s.z),{color:a?`#ffe05a`:o?`#ffd08a`:`#ffffff`,outline:a?`#8c2a10`:`#231a12`,size:a?.8:o?.58:.48,life:a?1.1:.85,rise:a?1.5:1.05}),a&&this.vfx.text(`暴击！`,new F(s.x-.1,s.y+.55,s.z),{color:`#ff5a3c`,outline:`#fff2c4`,size:.42,life:1.05,rise:1.1});let l=n?.group.position.x??0,u=n?.group.position.z??0,d=t.group.position.x,f=t.group.position.z;this.vfx.slash(c,Math.atan2(d-l,f-u),a?`#ffd24a`:`#fff6dc`),this.vfx.burst(c,{colors:a?[`#ffe05a`,`#ff9a52`,`#ffffff`,`#ff5a3c`]:o?[`#ffe6a8`,`#ffb35c`,`#ffffff`]:[`#fff6dc`,`#ffd98c`,`#ffffff`],count:a?26:o?16:11,speed:a?5:o?3.8:3,life:a?.65:.45,size:a?.09:.07,up:a?1.8:1.2}),this.vfx.ring(t.group.position,{color:a?`#ffd24a`:`#fff0c4`,to:a?2.6:1.7,life:.36}),this.hitStop=Math.max(this.hitStop,a?.11:o?.06:.025),this.camPunch=Math.max(this.camPunch,a?1:o?.65:.35),a?this.audio.crit():this.audio.whack(o),r?(this.shake=Math.max(this.shake,a?.45:.32),this.ui.flash(`#ff7b66`,a?.45:.34,240),a&&this.ui.showCenterBanner(`挨了暴击！`,`-${i}`,`danger`,850)):(this.shake=Math.max(this.shake,a?.35:.2),this.ui.flash(`#ffe9b0`,a?.3:.18,170));break}case`haha`:{let t=this.netModelOf(e.actorId),n=this.netModelOf(e.targetId);if(!t)break;t.flash(),n?.flash();let r=e.actorId===this.netSelfId,i=this.netFloat(t),a=n?this.netFloat(n):i.clone();this.vfx.text(`哈气！`,new F(i.x,i.y-.2,i.z),{color:`#aef0ff`,outline:`#123243`,size:.42,life:.85}),this.vfx.ring(t.group.position,{color:`#aef0ff`,to:2.1,life:.42}),this.vfx.burst(new F(i.x,i.y-.5,i.z),{colors:[`#d9f7ff`,`#ffffff`,`#a9e2ff`],count:10,speed:2.2,life:.4,size:.05}),this.vfx.text(`防住了！`,new F(a.x,a.y,a.z),{color:`#ffe05a`,size:.32,life:.95}),this.camPunch=Math.max(this.camPunch,r?.75:.4),this.hitStop=Math.max(this.hitStop,.045),r?(this.stats.hahaCount+=1,this.addFace(W.face.hahakiSuccess,!0),this.syncProfile(),this.ui.toast(`哈气成功！打断施法，免费还他一巴掌。`,`good`,2800)):e.targetId===this.netSelfId&&this.ui.toast(`对方哈气防住了，你的动作被噎了回去。`,`bad`,2800),this.audio.counter(),this.ui.flash(r?`#c7f2ff`:`#ffd6aa`,.34,240);break}case`grapple_start`:{let t=this.netModelOf(e.actorId),n=this.netModelOf(e.targetId);if(this.audio.meow(!0),t&&n){let e=new F((t.group.position.x+n.group.position.x)/2,1.5,(t.group.position.z+n.group.position.z)/2);this.vfx.ring(e,{color:`#ffd86b`,to:2.3,life:.45}),this.vfx.text(`缠斗！`,e,{color:`#ffd54a`,outline:`#5b2312`,size:.4,life:.9})}this.camPunch=Math.max(this.camPunch,.5);break}case`grapple_end`:{if(e.tie){let e=this.netModelOf(this.netSelfId);e&&this.vfx.text(`平局！`,new F(e.group.position.x,1.4,e.group.position.z),{color:`#ffffff`,size:.38,life:.9}),this.camPunch=Math.max(this.camPunch,.4),this.audio.meow(),this.ui.toast(`缠斗平局，双方弹开。`,``,2400);break}let t=this.netModelOf(e.winnerId),n=this.netModelOf(e.loserId);if(!t||!n)break;let r=this.netFloat(n),i=e.damage??0;this.vfx.text(`-${i}`,new F(r.x,r.y,r.z),{color:`#ffe05a`,size:.62,life:1,rise:1.3}),this.vfx.text(`甩飞！`,new F(r.x,r.y+.5,r.z),{color:`#ff8a4a`,outline:`#fff2c4`,size:.44,life:1}),this.vfx.burst(new F(r.x,r.y-.5,r.z),{colors:[`#ffe05a`,`#ffb35c`,`#ffffff`],count:22,speed:4.6,life:.6,size:.085}),this.vfx.ring(n.group.position,{color:`#ffd24a`,to:2.8,life:.45}),this.hitStop=Math.max(this.hitStop,.1),this.camPunch=1,this.audio.whack(!0),e.winnerId===this.netSelfId?(this.stats.grappleWins+=1,this.addFace(W.grapple.winnerFace,!0),this.syncProfile(),this.audio.faceUp(),this.ui.flash(`#ffe6a4`,.3,200),this.ui.showCenterBanner(`甩飞！`,`${i} 伤害 · 士气 +18 · 面子 +2`,``,1200),this.ui.toast(`缠斗获胜，把对面甩出去了！`,`good`,2800)):e.loserId===this.netSelfId&&(this.addFace(-1,!0),this.syncProfile(),this.audio.faceDown(),this.shake=Math.max(this.shake,.4),this.ui.flash(`#ff7b66`,.42,260),this.ui.toast(`缠斗输了，被甩了出去！`,`bad`,2800));break}case`finish_start`:{let t=this.netModelOf(e.winnerId),n=this.netModelOf(e.loserId);if(!n)break;this.hitStop=Math.max(this.hitStop,.16),this.camPunch=1.25,this.shake=Math.max(this.shake,.5);let r=this.netFloat(n);this.vfx.ring(n.group.position,{color:`#ffd24a`,to:3.2,life:.55}),this.vfx.text(`KO！`,new F(r.x,r.y+.3,r.z),{color:`#ff5a3c`,outline:`#fff2c4`,size:.8,life:1.25,rise:.9}),this.vfx.burst(r,{colors:[`#ffe05a`,`#ffb35c`,`#ffffff`],count:26,speed:5.2,life:.7,size:.095,up:1.8}),e.winnerId===this.netSelfId&&t&&this.vfx.confetti(new F(t.group.position.x,1.6,t.group.position.z)),this.audio.crit();break}case`battle_end`:this.applyNetBattleEnd(e)}}applyNetBattleEnd(e){let t=this.netSelfId;if(e.winnerId!==t&&e.loserId!==t)return;let n=e.outcome===`escape`?`escape`:`win`;this.netBattle&&this.endNetBattleLocal(),e.winnerId===t?(this.state=`explore`,this.player.hp=W.maxHp,this.ui.setDownOverlay(!1),n===`win`?(this.stats.wins+=1,this.stats.streak+=1,this.stats.streak>this.stats.bestStreak&&(this.stats.bestStreak=this.stats.streak),this.addFace(W.face.win,!0),this.player.life.mood=G(this.player.life.mood+8,0,100),this.player.life.energy=G(this.player.life.energy-4,0,100),this.audio.win(),this.audio.cheer(),this.vfx.confetti(new F(this.player.pos.x,1.6,this.player.pos.z)),this.ui.showCenterBanner(`拿下！`,`面子 +5`,``,1500),this.ui.toast(`你拿下了联机猫猫斗！面子 +5。`,`good`,3200)):(this.vfx.text(`对面溜了！`,new F(this.player.pos.x,2.1,this.player.pos.z),{color:`#ffe9b0`,size:.36,life:1.2}),this.ui.toast(`对手长按 T 逃跑了，你拿下这场！`,`good`,2800),this.audio.cheer()),this.syncProfile()):e.loserId===t&&(n===`escape`?(this.state=`explore`,this.player.hp=W.maxHp,this.stats.escapes+=1,this.stats.streak=0,this.addFace(W.face.escape,!0),this.player.life.mood=G(this.player.life.mood-4,0,100),this.syncProfile(),this.vfx.dust(new F(this.player.pos.x,.3,this.player.pos.z),12),this.vfx.text(`溜了溜了`,new F(this.player.pos.x,2,this.player.pos.z),{color:`#e8f4ff`,size:.36,life:1.1}),this.audio.faceDown(),this.ui.showCenterBanner(`溜了溜了`,`面子 -3`,``,1200),this.ui.toast(`你成功脱离战斗，面子 -3。`,`bad`,3e3)):(this.state=`down`,this.downTimer=2.8,this.lastDownTick=-1,this.firstPerson=!1,this.player.hp=0,this.player.life.mood=G(this.player.life.mood-12,0,100),this.player.life.energy=G(this.player.life.energy-10,0,100),this.stats.losses+=1,this.stats.streak=0,this.addFace(W.face.lose,!0),this.syncProfile(),this.vfx.dust(new F(this.player.pos.x,.3,this.player.pos.z),14),this.audio.lose(),this.audio.faceDown(),this.ui.setDownOverlay(!0,`3 秒后自己爬起来…`),this.ui.toast(`你被拍飞了…面子 -3。`,`bad`,3200)))}debugPlacePlayer(e,t,n=this.cameraYaw){this.player.pos.set(e,0,t),this.player.heading=n,this.player.targetHeading=n,this.cameraYaw=n,this.player.flight=null,this.player.busy=null,this.releaseGaze()}debugPlaceNearNpc(e,t=2.8){let n=this.npcs.find(t=>t.def.id===e);if(!n)return!1;for(let e=0;e<24;e++){let e=Math.random()*Math.PI*2,r=n.pos.x+Math.sin(e)*t,i=n.pos.z+Math.cos(e)*t;if(Math.abs(r)>this.world.bounds-2||Math.abs(i)>this.world.bounds-2||this.world.isBlocked(r,i,.4))continue;let a=Math.atan2(n.pos.x-r,n.pos.z-i);return this.debugPlacePlayer(r,i,a),!0}return!1}debugStartBattle(e){if(this.state!==`explore`)return!1;let t=this.npcs.find(t=>t.def.id===e);return!t||t.state===`down`||t.state===`battle`?!1:(this.cancelDuelFor(t),this.gazeLockUntil=0,t.cooldownUntil=0,t.forcedUntil=0,t.forcedPose=null,t.forcePos=null,t.eventReturn=!1,t.goal=null,t.goalEntry=null,t.goalTarget=null,t.goalTimer=0,t.state=`wander`,this.beginBattle(t),this.battle!==null)}debugStartNpcDuel(e,t){if(this.state!==`explore`)return!1;let n=this.npcs.find(t=>t.def.id===e),r=this.npcs.find(e=>e.def.id===t);return!n||!r||n===r||n.state===`down`||r.state===`down`?!1:(this.cancelDuelFor(n),this.cancelDuelFor(r),(this.gazeNpc===n||this.gazeNpc===r)&&this.releaseGaze(),n.state!==`wander`&&(n.forcedUntil=0,n.forcedPose=null,n.forcePos=null,n.eventReturn=!1,n.state=`wander`),r.state!==`wander`&&(r.forcedUntil=0,r.forcedPose=null,r.forcePos=null,r.eventReturn=!1,r.state=`wander`),n.goal=null,r.goal=null,n.goalTimer=0,r.goalTimer=0,n.cooldownUntil=0,r.cooldownUntil=0,this.startNpcDuel(n,r))}debugGetProfile(){return{face:this.player.face,stats:{...this.stats}}}debugAddFace(e){this.addFace(e,!0)}debugGetNetState(){let e=this.netSnapshot;return{online:this.online,selfId:this.netSelfId,netBattle:this.netBattle,remotes:[...this.remotePlayers.values()].map(e=>({id:e.id,name:e.name,x:e.pos.x,z:e.pos.z,state:e.state,yaw:e.yaw})),selfNet:e?.players.find(e=>e.id===this.netSelfId)??null}}debugSetLife(e){Object.assign(this.player.life,e);for(let e of Object.keys(this.player.life))this.player.life[e]=G(this.player.life[e],0,100);this.pushHud()}debugSetFighter(e,t){if(!this.battle)return;let n=e===`self`?this.battle.self:this.battle.enemy;t.hp!==void 0&&(n.hp=G(t.hp,0,W.maxHp)),t.morale!==void 0&&(n.morale=G(t.morale,0,W.maxMorale)),this.pushHud()}debugSetEnemyPassive(e){let t=this.battle;t&&(e?(t.aiCooldown=999,t.aiPlan=null,t.enemy.action=null,t.enemy.stagger=0,t.enemy.cooldowns.q=999,t.enemy.cooldowns.c=999,t.enemy.cooldowns.g=999,t.enemy.cooldowns.x=999):(t.aiCooldown=.6,t.enemy.cooldowns.q=0,t.enemy.cooldowns.c=0,t.enemy.cooldowns.g=0,t.enemy.cooldowns.x=0),this.pushHud())}debugEnemyStartCast(e){let t=this.battle;if(!t)return!1;let n=t.enemy;return n.action=null,n.stagger=0,n.cooldowns[e]=0,e===`g`&&(t.enemyHeals=0),t.aiPlan=null,t.aiCooldown=99,this.enemyStartCast(e)}debugEnemyStartAttack(){let e=this.battle;if(!e)return!1;let t=e.enemy;t.action=null,t.stagger=0,t.counterReady=0,e.aiPlan=null,e.aiCooldown=99;let n=this.enemyStartAttack();return e.aiCooldown=99,n}debugTriggerEvent(e){return this.triggerEvent(e)}debugGetEventIds(){return this.eventDefs.map(e=>e.id)}},e5=e(),t5=`garden3d`;function n5(){let e=new URLSearchParams(window.location.search).get(`server`);if(e)return e;let t=window.location.protocol===`https:`?`wss:`:`ws:`;return window.location.port===`5173`?`${t}//${window.location.hostname}:2567`:`${t}//${window.location.host}`}function r5(){let e=new URLSearchParams(window.location.search).get(`server`);if(!e)return``;try{let t=new URL(e);return t.protocol=t.protocol===`wss:`?`https:`:`http:`,t.origin}catch{return``}}var i5=class{client;room=null;reconnectionToken=null;pingTimer=null;lastMoveSentAt=0;rttMs=0;leaving=!1;reconnecting=!1;sessionId=``;status=`idle`;snapshot=null;onSnapshot=null;onEvent=null;onStatus=null;constructor(e=n5()){this.client=new e5.Client(e)}async createRoom(e,t,n){this.leaving=!1,this.setStatus(`connecting`,`正在创建房间…`);let r={name:e,title:t,appearance:n};try{let e=await this.client.create(t5,r);this.attachRoom(e),this.setStatus(`online`,`联机中`)}catch(e){throw this.setStatus(`error`,`创建房间失败（服务器没开或连接失败）`),e}}async joinRoomByCode(e,t,n,r){this.leaving=!1;let i=e.trim().toUpperCase();if(!/^[A-Z0-9]{4,6}$/.test(i))throw this.setStatus(`error`,`房间码格式不对（4–6 位字母数字）`),Error(`bad room code`);this.setStatus(`connecting`,`正在查找房间 ${i}…`);let a=``;try{let e=await fetch(`${r5()}/api/room-code/${encodeURIComponent(i)}`,{cache:`no-store`});if(!e.ok)throw Error(`not found`);let t=await e.json();if(!t.roomId)throw Error(`not found`);a=t.roomId}catch{throw this.setStatus(`error`,`房间不存在或已关闭`),Error(`room not found`)}try{let e=await this.client.joinById(a,{name:t,title:n,appearance:r});this.attachRoom(e),this.setStatus(`online`,`联机中`)}catch(e){throw this.setStatus(`error`,`加入房间失败（房间可能已满或已关闭）`),e}}async join(e,t,n){try{await this.createRoom(e,t,n)}catch(e){throw e}}setStatus(e,t){this.status=e,this.onStatus?.(e,t)}attachRoom(e){this.room=e,this.sessionId=e.sessionId,this.reconnectionToken=e.reconnectionToken??this.reconnectionToken,this.reconnecting=!1,e.onMessage(`snapshot`,e=>{this.snapshot=e,this.onSnapshot?.(e)}),e.onMessage(`event`,e=>{this.onEvent?.(e)}),e.onMessage(`pong`,e=>{let t=Math.max(0,Date.now()-(e?.clientTime??Date.now()));t<5e3&&(this.rttMs=this.rttMs>0?this.rttMs*.7+t*.3:t)}),e.onError((e,t)=>{console.warn(`[garden3d] room error`,e,t)}),e.onLeave(()=>{this.stopPing(),this.room=null,this.leaving?this.setStatus(`left`,`已离开联机`):this.handleUnexpectedLeave()}),this.startPing();try{e.send(`ping`,{clientTime:Date.now()})}catch{}}startPing(){this.stopPing(),this.pingTimer=window.setInterval(()=>{try{this.room?.send(`ping`,{clientTime:Date.now()})}catch{}},2e3)}getRttMs(){return this.rttMs>0?this.rttMs:null}stopPing(){this.pingTimer!==null&&(window.clearInterval(this.pingTimer),this.pingTimer=null)}handleUnexpectedLeave(){if(this.reconnecting)return;this.reconnecting=!0;let e=this.reconnectionToken;this.setStatus(`reconnecting`,`联机断开，正在重连…`),e?(async()=>{for(let t=0;t<8;t++)try{let t=await this.client.reconnect(e);this.attachRoom(t),this.setStatus(`online`,`已重连`);return}catch{await new Promise(e=>window.setTimeout(e,400))}this.reconnecting=!1,this.reconnectionToken=null,this.setStatus(`error`,`联机重连失败，已切回单机`)})():(this.reconnecting=!1,this.setStatus(`error`,`联机已断开`))}sendMove(e,t,n,r,i){let a=this.room;if(!a)return;let o=performance.now();if(!(o-this.lastMoveSentAt<88)){this.lastMoveSentAt=o;try{a.send(`move`,{x:e,z:t,yaw:n,moving:r,title:i})}catch{}}}sendAction(e){try{this.room?.send(`action`,{action:e})}catch{}}sendF(e){try{this.room?.send(`f`,{down:e})}catch{}}sendT(e){try{this.room?.send(`t`,{down:e})}catch{}}leave(){this.leaving=!0,this.stopPing(),this.setStatus(`left`,`已离开联机`);let e=this.room;this.room=null,e&&e.leave()}},a5=class{canvas;renderer;scene=new md;camera=new ad(34,1,.1,30);model=null;time=0;blob;constructor(e){this.canvas=e,this.renderer=new u6({canvas:e,antialias:!0,alpha:!0,powerPreference:`high-performance`}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=rn,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.02,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=2,this.renderer.setSize(e.clientWidth||360,e.clientHeight||198,!1),this.camera.position.set(1.72,1.12,2.42),this.camera.lookAt(0,.7,0),this.scene.add(new dh(`#edf8ff`,`#6e8358`,1.25));let t=new eg(`#fff0cb`,2.5);t.position.set(4,8,6),t.castShadow=!0,t.shadow.mapSize.set(512,512),t.shadow.camera.left=-3,t.shadow.camera.right=3,t.shadow.camera.top=3,t.shadow.camera.bottom=-3,t.shadow.camera.near=.1,t.shadow.camera.far=20,t.shadow.bias=-5e-4,this.scene.add(t,t.target),this.blob=new R(new rm(.9,24),new el({color:`#315c30`,transparent:!0,opacity:.28,depthWrite:!1})),this.blob.rotation.x=-Math.PI/2,this.blob.position.set(0,.006,.05),this.blob.scale.set(1,.55,1),this.scene.add(this.blob)}setAppearance(e){this.model&&(this.scene.remove(this.model.group),this.model.dispose()),this.model=new r8(e),this.model.group.position.set(0,0,0),this.scene.add(this.model.group),this.resize()}resize(){let e=this.canvas.clientWidth||360,t=this.canvas.clientHeight||198;this.renderer.setSize(e,t,!1),this.camera.aspect=e/Math.max(1,t),this.camera.fov=e<360?40:34,this.camera.updateProjectionMatrix()}render(e){this.time+=e,this.model&&(this.model.group.rotation.y=this.time*.36+.25,this.model.setPose(`idle`),this.model.update(e)),this.blob.material.opacity=.27+Math.sin(this.time*2)*.015,this.renderer.render(this.scene,this.camera)}setVisible(e){this.canvas.style.visibility=e?`visible`:`hidden`}get isDisposed(){return this.disposed}disposed=!1;dispose(){this.disposed||(this.disposed=!0,this.model?.dispose(),this.renderer.dispose())}},o5=`catfight-garden-appearance-v1`,s5=`catfight-garden-difficulty-v1`,c5=[`小橘`,`年糕`,`阿福`,`土豆`,`旺仔`,`麻薯`,`花卷`,`豆包`,`板栗`,`糯米`];function l5(){try{let e=window.localStorage.getItem(s5);if(e===`easy`||e===`normal`||e===`hard`)return e}catch{}return`normal`}function Y(e){let t=document.getElementById(e);if(!t)throw Error(`Missing #${e} in garden.html`);return t}function u5(e){return Y(e)}function d5(){try{let e=window.localStorage.getItem(o5);if(!e)return{...lb};let t=JSON.parse(e);return{name:typeof t.name==`string`&&t.name.trim()?t.name.slice(0,8):lb.name,fur:nb.some(e=>e.value===t.fur)?t.fur:lb.fur,pattern:[`tabby`,`cow`,`calico`,`solid`].includes(t.pattern)?t.pattern:lb.pattern,eye:rb.some(e=>e.value===t.eye)?t.eye:lb.eye,accessory:[`none`,`collar`,`strawhat`,`sunglasses`,`backpack`,`scarf`].includes(t.accessory)?t.accessory:lb.accessory,size:[.9,1,1.1].includes(t.size)?t.size:lb.size,tail:[`long`,`short`].includes(t.tail)?t.tail:lb.tail,ears:[`normal`,`tall`].includes(t.ears)?t.ears:lb.ears}}catch{return{...lb}}}var f5=class{onStart;onActionDown;onActionUp;onAppearanceChange;onToggleView;onToggleMute;onTouchInteract;onUiClick;onRandomEvent;onResetProfile;onStartOnline;onJoinRoom;onDifficultyChange;onToggleVoice;appearance;difficulty;hotkeyButtons=[];startScreen;hud;hotkeys;battleHud;grappleUi;eventBanner;centerBanner;promptEl;residentHintEl;interactProgress;toasts;helpOverlay;pointerHint;downOverlay;flashEl;nameplates;nameInput;optionsHost;startBtn;startProfile;careerStats;careerTitles;lowHpVignette;mobileMenu;difficultyHost;difficultyHint;startOnlineBtn;netBadge;roomCodeInput;joinRoomBtn;roomCodeEl;roomCodeText;roomCodeCopyBtn;roomCode=``;eventTimer=0;centerTimer=0;flashTimer=0;helpOpen=!1;nameplateEls=new Map;constructor(){this.appearance=d5(),this.difficulty=l5(),this.startScreen=Y(`start-screen`),this.hud=Y(`hud`),this.hotkeys=Y(`hotkeys`),this.battleHud=Y(`battle-hud`),this.grappleUi=Y(`grapple-ui`),this.eventBanner=Y(`event-banner`),this.centerBanner=Y(`center-banner`),this.promptEl=Y(`prompt`),this.residentHintEl=Y(`resident-hint`),this.interactProgress=Y(`interact-progress`),this.toasts=Y(`toasts`),this.helpOverlay=Y(`help-overlay`),this.pointerHint=Y(`pointer-hint`),this.downOverlay=Y(`down-overlay`),this.flashEl=Y(`fight-shake`),this.nameplates=Y(`nameplates`),this.nameInput=Y(`cat-name`),this.optionsHost=Y(`customize-options`),this.startBtn=u5(`start-btn`),this.startProfile=Y(`start-profile`),this.careerStats=Y(`career-stats`),this.careerTitles=Y(`career-titles`),this.lowHpVignette=Y(`low-hp-vignette`),this.mobileMenu=Y(`mobile-menu`),this.difficultyHost=Y(`difficulty-options`),this.difficultyHint=Y(`difficulty-hint`),this.startOnlineBtn=u5(`start-online-btn`),this.netBadge=Y(`net-badge`),this.roomCodeInput=Y(`room-code-input`),this.joinRoomBtn=u5(`join-room-btn`),this.roomCodeEl=Y(`room-code`),this.roomCodeText=Y(`room-code-text`),this.roomCodeCopyBtn=u5(`room-code-copy`),this.nameInput.value=this.appearance.name,this.buildCustomizeOptions(),this.buildDifficultyOptions(),this.bindStaticUi()}getAppearance(){return{...this.appearance}}getDifficulty(){return this.difficulty}buildDifficultyOptions(){this.difficultyHost.innerHTML=``;for(let e of pb){let t=document.createElement(`button`);t.type=`button`,t.className=`chip difficulty-chip`,t.textContent=e.label,t.dataset.difficulty=e.value,t.title=mb[e.value].hint,this.difficulty===e.value&&t.classList.add(`is-active`),t.addEventListener(`click`,()=>{this.onUiClick?.(),this.setDifficulty(e.value,!0)}),this.difficultyHost.append(t)}this.refreshDifficultyHint()}refreshDifficultyHint(){this.difficultyHint.textContent=mb[this.difficulty].hint}setDifficulty(e,t=!1){this.difficulty=e;for(let t of Array.from(this.difficultyHost.querySelectorAll(`[data-difficulty]`)))t.classList.toggle(`is-active`,t.dataset.difficulty===e);this.refreshDifficultyHint();try{window.localStorage.setItem(s5,e)}catch{}t&&this.onDifficultyChange?.(e)}buildCustomizeOptions(){this.optionsHost.innerHTML=``,this.optionsHost.append(this.makeColorRow(`毛色`,`fur`,nb),this.makeColorRow(`眼睛`,`eye`,rb),this.makeChoiceRow(`花纹`,`pattern`,ib),this.makeChoiceRow(`配饰`,`accessory`,ab),this.makeChoiceRow(`体型`,`size`,ob),this.makeChoiceRow(`尾巴`,`tail`,sb),this.makeChoiceRow(`耳朵`,`ears`,cb))}makeColorRow(e,t,n){let r=document.createElement(`div`);r.className=`opt-row`;let i=document.createElement(`span`);i.className=`opt-label`,i.textContent=e;let a=document.createElement(`div`);a.className=`opt-chips`;for(let e of n){let n=document.createElement(`button`);n.type=`button`,n.className=`swatch`,n.style.background=e.value,n.title=e.label,n.setAttribute(`aria-label`,e.label),n.dataset.optionKey=t,n.dataset.value=e.value,this.appearance[t]===e.value&&n.classList.add(`is-active`),n.addEventListener(`click`,()=>{this.appearance[t]=e.value,this.onUiClick?.(),this.refreshOptionSelection(),this.onAppearanceChange?.(this.getAppearance())}),a.append(n)}return r.append(i,a),r}makeChoiceRow(e,t,n){let r=document.createElement(`div`);r.className=`opt-row`;let i=document.createElement(`span`);i.className=`opt-label`,i.textContent=e;let a=document.createElement(`div`);a.className=`opt-chips`;for(let e of n){let n=document.createElement(`button`);n.type=`button`,n.className=`chip`,n.textContent=e.label,n.dataset.optionKey=t,n.dataset.value=String(e.value),String(this.appearance[t])===String(e.value)&&n.classList.add(`is-active`),n.addEventListener(`click`,()=>{this.appearance[t]=e.value,this.onUiClick?.(),this.refreshOptionSelection(),this.onAppearanceChange?.(this.getAppearance())}),a.append(n)}return r.append(i,a),r}refreshOptionSelection(){for(let e of this.optionsHost.querySelectorAll(`[data-option-key]`)){let t=e.dataset.optionKey,n=e.dataset.value;if(!t||n===void 0)continue;let r=String(this.appearance[t])===n;e.classList.toggle(`is-active`,r)}}randomizeAppearance(){let e=e=>e[Math.floor(Math.random()*e.length)];this.appearance.fur=e(nb).value,this.appearance.eye=e(rb).value,this.appearance.pattern=e(ib).value,this.appearance.accessory=e(ab).value,this.appearance.size=e(ob).value,this.appearance.tail=e(sb).value,this.appearance.ears=e(cb).value,this.appearance.name=e(c5),this.nameInput.value=this.appearance.name,this.refreshOptionSelection(),this.onAppearanceChange?.(this.getAppearance())}startFromUi(e=`single`,t=``){let n=this.nameInput.value.trim().slice(0,8)||`小橘`;this.appearance.name=n,this.nameInput.value=n;try{window.localStorage.setItem(o5,JSON.stringify(this.appearance))}catch{}this.startBtn.disabled=!0,this.startOnlineBtn.disabled=!0,this.joinRoomBtn.disabled=!0,e===`join`&&this.onJoinRoom?this.onJoinRoom(t):e===`create`&&this.onStartOnline?this.onStartOnline():this.onStart?.()}hideStartScreen(){this.startScreen.classList.add(`hidden`),this.hud.classList.remove(`hidden`)}bindStaticUi(){this.nameInput.addEventListener(`input`,()=>{this.appearance.name=this.nameInput.value.slice(0,8),this.onAppearanceChange?.(this.getAppearance())}),u5(`randomize-btn`).addEventListener(`click`,()=>{this.onUiClick?.(),this.randomizeAppearance()}),this.startBtn.addEventListener(`click`,()=>this.startFromUi(`single`)),this.startOnlineBtn.addEventListener(`click`,()=>{this.onUiClick?.(),this.startFromUi(`create`)}),this.joinRoomBtn.addEventListener(`click`,()=>{let e=this.roomCodeInput.value.trim().toUpperCase();e?(this.onUiClick?.(),this.startFromUi(`join`,e)):(this.toast(`先输入朋友给的房间码`,`bad`,1800),this.roomCodeInput.focus())}),this.roomCodeInput.addEventListener(`keydown`,e=>{e.key===`Enter`&&this.joinRoomBtn.click()}),this.roomCodeCopyBtn.addEventListener(`click`,()=>{if(!this.roomCode)return;let e=this.roomCode,t=()=>this.toast(`房间码已复制：${e}`,`good`,2e3),n=()=>this.toast(`复制失败，请手动抄写房间码：${e}`,`bad`,2400);try{if(navigator.clipboard?.writeText){navigator.clipboard.writeText(e).then(t,n);return}}catch{}n()}),this.nameInput.addEventListener(`keydown`,e=>{e.key===`Enter`&&this.startFromUi(`single`)});for(let e of this.hotkeys.querySelectorAll(`button.key`)){let t=e.dataset.action;if(!t)continue;this.hotkeyButtons.push({el:e,action:t});let n=n=>{if(n.preventDefault(),!e.classList.contains(`is-cooling`)){try{e.setPointerCapture(n.pointerId)}catch{}e.classList.add(`is-down`),this.onUiClick?.(),this.onActionDown?.(t)}},r=n=>{n.preventDefault(),e.classList.contains(`is-down`)&&(e.classList.remove(`is-down`),this.onActionUp?.(t))};e.addEventListener(`pointerdown`,n),e.addEventListener(`pointerup`,r),e.addEventListener(`pointercancel`,r),e.addEventListener(`lostpointercapture`,()=>e.classList.remove(`is-down`)),e.addEventListener(`contextmenu`,e=>e.preventDefault())}u5(`view-btn`).addEventListener(`click`,()=>{this.onUiClick?.(),this.onToggleView?.()}),u5(`touch-view`).addEventListener(`click`,()=>{this.onUiClick?.(),this.onToggleView?.()}),u5(`mute-btn`).addEventListener(`click`,()=>{let e=this.onToggleMute?.();e!==void 0&&this.setMuteLabel(e)}),u5(`touch-interact`).addEventListener(`click`,()=>{this.onUiClick?.(),this.onTouchInteract?.()}),u5(`help-btn`).addEventListener(`click`,()=>this.toggleHelp()),u5(`event-btn`).addEventListener(`click`,()=>{this.onUiClick?.(),this.onRandomEvent?.()}),u5(`help-close`).addEventListener(`click`,()=>this.toggleHelp(!1)),this.helpOverlay.addEventListener(`click`,e=>{e.target===this.helpOverlay&&this.toggleHelp(!1)}),u5(`help-event-btn`).addEventListener(`click`,()=>{this.onUiClick?.(),this.toggleHelp(!1),this.onRandomEvent?.()}),u5(`voice-btn`).addEventListener(`click`,()=>{this.onUiClick?.();let e=this.onToggleVoice?.();e!==void 0&&this.setVoiceLabel(e)}),u5(`help-reset-btn`).addEventListener(`click`,()=>{(typeof window.confirm!=`function`||window.confirm(`确定重开猫生吗？面子、战绩、称号都会清零（外观保留）。`))&&(this.onUiClick?.(),this.onResetProfile?.(),this.toggleHelp(!1))}),u5(`mobile-menu-btn`).addEventListener(`click`,e=>{e.stopPropagation(),this.onUiClick?.(),this.mobileMenu.classList.toggle(`hidden`)});for(let e of Array.from(this.mobileMenu.querySelectorAll(`[data-mobile-action]`)))e.addEventListener(`click`,()=>{let t=e.dataset.mobileAction;if(this.onUiClick?.(),this.mobileMenu.classList.add(`hidden`),t===`view`)this.onToggleView?.();else if(t===`mute`){let e=this.onToggleMute?.();e!==void 0&&this.setMuteLabel(e)}else t===`event`?this.onRandomEvent?.():t===`help`&&this.toggleHelp(!0)});document.getElementById(`game-canvas`)?.addEventListener(`pointerdown`,()=>this.mobileMenu.classList.add(`hidden`))}toggleHelp(e){this.helpOpen=e??!this.helpOpen,this.helpOverlay.classList.toggle(`hidden`,!this.helpOpen),this.helpOpen&&this.mobileMenu.classList.add(`hidden`)}get isHelpOpen(){return this.helpOpen}setMuteLabel(e){u5(`mute-btn`).textContent=e?`🔇 静音`:`🔊 音效`;let t=this.mobileMenu.querySelector(`[data-mobile-action="mute"]`);t&&(t.textContent=e?`🔇 取消静音`:`🔊 音效`)}setCareer(e){let t=e.stats,n=[[`面子`,e.face],[`历史最高面子`,t.bestFace],[`猫猫斗胜场`,t.wins],[`败场`,t.losses],[`逃跑`,t.escapes],[`当前连胜`,t.streak],[`最高连胜`,t.bestStreak],[`哈气防反`,t.hahaCount],[`缠斗获胜`,t.grappleWins],[`亲历事件`,t.events],[`围观互殴`,t.duelsWatched],[`被猫投喂`,t.npcShares]];this.careerStats.innerHTML=n.map(([e,t])=>`<div class="career-stat"><span>${e}</span><b>${t}</b></div>`).join(``);let r=f8.filter(t=>t.unlocked(e));this.careerTitles.innerHTML=`<div class="titles-head">已解锁称号 <b>${r.length}/${f8.length}</b></div>`+f8.map(t=>{let n=t.unlocked(e);return`<span class="title-chip ${n?`on`:`off`}" title="${t.desc}">${n?`🏅 `:`🔒 `}${t.name}</span>`}).join(``);let i=e.face!==20||t.wins+t.losses+t.escapes+t.events+t.hahaCount+t.duelsWatched+t.grappleWins+t.npcShares>0;if(this.startProfile.classList.toggle(`hidden`,!i),i){let n=r[r.length-1]?.name??`小区新面孔`;this.startProfile.innerHTML=`<span>🐾 上次战绩</span> 面子 <b>${e.face}</b> · 胜 <b>${t.wins}</b> / 败 <b>${t.losses}</b> · 最高连胜 <b>${t.bestStreak}</b> · 称号「<b>${n}</b>」`}}setPlayerInfo(e,t,n){Y(`hud-name`).textContent=e,Y(`hud-title`).textContent=t,Y(`face-value`).textContent=String(n),Y(`battle-face`).textContent=String(n),Y(`battle-self-name`).textContent=e,Y(`battle-self-tag`).textContent=t}setLife(e,t,n,r,i=``){let a=(e,t)=>{let n=document.getElementById(e);n&&(n.style.width=`${Math.max(0,Math.min(100,t))}%`)};a(`life-hunger`,e.hunger),a(`life-water`,e.water),a(`life-energy`,e.energy),a(`life-mood`,e.mood),a(`life-litter`,e.needLitter);let o=(e,t)=>{let n=document.getElementById(e);n&&(n.textContent=String(Math.round(t)))};o(`life-hunger-num`,e.hunger),o(`life-water-num`,e.water),o(`life-energy-num`,e.energy),o(`life-mood-num`,e.mood),o(`life-litter-num`,e.needLitter),a(`life-hp`,n/r*100),Y(`life-hp-text`).textContent=String(Math.max(0,Math.round(n))),Y(`life-warn`).textContent=i,Y(`face-value`).textContent=String(t),Y(`battle-face`).textContent=String(t)}setBattle(e){this.battleHud.classList.toggle(`hidden`,!e),this.lowHpVignette.classList.toggle(`on`,!!(e&&e.self.hp>0&&e.self.hp/Math.max(1,e.self.maxHp)<.3)),e?(this.hud.classList.add(`in-battle`),this.hotkeys.classList.add(`in-battle`),this.battleHud.classList.toggle(`self-low`,e.self.hp>0&&e.self.hp/Math.max(1,e.self.maxHp)<.3),this.setBar(`battle-self-hp`,e.self.hp,e.self.maxHp),this.setBar(`battle-enemy-hp`,e.enemy.hp,e.enemy.maxHp),this.setBar(`battle-self-morale`,e.self.morale,100),this.setBar(`battle-enemy-morale`,e.enemy.morale,100),Y(`battle-self-name`).textContent=e.self.name,Y(`battle-self-tag`).textContent=e.self.tag,Y(`battle-enemy-name`).textContent=e.enemy.name,Y(`battle-enemy-tag`).textContent=e.enemy.tag,Y(`battle-self-hp-text`).textContent=String(Math.max(0,Math.round(e.self.hp))),Y(`battle-enemy-hp-text`).textContent=String(Math.max(0,Math.round(e.enemy.hp))),Y(`battle-self-morale-text`).textContent=String(Math.round(e.self.morale)),Y(`battle-enemy-morale-text`).textContent=String(Math.round(e.enemy.morale)),Y(`battle-self-damage`).textContent=String(e.self.damage),Y(`battle-enemy-damage`).textContent=String(e.enemy.damage),Y(`battle-self-crit`).classList.toggle(`hidden`,!e.self.critReady),Y(`battle-enemy-crit`).classList.toggle(`hidden`,!e.enemy.critReady),Y(`battle-self-counter`).classList.toggle(`hidden`,!e.self.counterReady),this.setStatusFlag(`battle-self-status`,e.self.status),this.setStatusFlag(`battle-enemy-status`,e.enemy.status),Y(`battle-face`).textContent=String(e.face)):(this.hud.classList.remove(`in-battle`),this.hotkeys.classList.remove(`in-battle`),this.grappleUi.classList.add(`hidden`))}setStatusFlag(e,t){let n=document.getElementById(e);n&&(n.classList.toggle(`hidden`,!t),t&&(n.textContent=t))}setBar(e,t,n){let r=document.getElementById(e);r&&(r.style.width=`${Math.max(0,Math.min(100,t/Math.max(1,n)*100))}%`)}updateHotkeys(e){this.hotkeys.classList.toggle(`in-battle`,e.inBattle);let t=e=>this.hotkeyButtons.find(t=>t.action===e)?.el,n=t(`q`),r=t(`c`),i=t(`g`),a=t(`x`),o=t(`f`);n&&n.classList.toggle(`is-cooling`,e.cooling.q),r&&r.classList.toggle(`is-cooling`,e.cooling.c),i&&i.classList.toggle(`is-cooling`,e.cooling.g),a&&(a.classList.toggle(`is-cooling`,e.cooling.x),a.classList.toggle(`defend`,e.defending));let s=e.cooldownRatio;if(s){let e=(e,t)=>{e&&e.style.setProperty(`--cd-angle`,`${Math.round(Math.max(0,Math.min(1,t??0))*360)}deg`)};e(n,s.q),e(r,s.c),e(i,s.g),e(a,s.x)}let c=Y(`f-key-name`);c&&(c.textContent=e.inBattle?e.fLabel:`轻拍`);let l=Y(`x-key-name`);l&&(l.textContent=e.inBattle?`哈气`:`抽查`),o&&(o.classList.toggle(`crit`,e.inBattle&&e.critReady&&!e.grappleActive),o.classList.toggle(`counter`,e.inBattle&&!e.critReady&&e.counterReady&&!e.grappleActive),o.classList.toggle(`grapple`,e.inBattle&&e.grappleActive))}setGrapple(e){if(this.grappleUi.classList.toggle(`hidden`,!e),!e)return;Y(`grapple-self`).textContent=String(e.self),Y(`grapple-enemy`).textContent=String(e.enemy),Y(`grapple-timer`).textContent=`${Math.max(0,e.remaining).toFixed(1)}s`;let t=Math.max(1,e.self+e.enemy),n=Y(`grapple-fill`);n.style.width=`${e.self/t*100}%`}setPrompt(e,t=`E`){if(this.promptEl.classList.toggle(`hidden`,!e),e){let n=this.promptEl.querySelector(`kbd`);n&&(n.textContent=t),Y(`prompt-text`).textContent=e}}setResidentHint(e){this.residentHintEl.classList.toggle(`hidden`,!e),e&&(Y(`resident-hint-text`).textContent=e)}setInteractProgress(e,t){if(this.interactProgress.classList.toggle(`hidden`,!e),e){Y(`interact-label`).textContent=e;let n=Y(`interact-fill`);n&&(n.style.width=`${Math.max(0,Math.min(100,(t??0)*100))}%`)}}setPointerLocked(e){this.pointerHint.classList.toggle(`hidden`,e)}setDownOverlay(e,t=``){this.downOverlay.classList.toggle(`hidden`,!e),e&&(Y(`down-sub`).textContent=t)}showEvent(e,t,n=4200){Y(`event-title`).textContent=e,Y(`event-desc`).textContent=t,this.eventBanner.classList.remove(`hidden`),window.clearTimeout(this.eventTimer),this.eventTimer=window.setTimeout(()=>this.eventBanner.classList.add(`hidden`),n)}showCenterBanner(e,t=``,n=``,r=1500){let i=Y(`center-banner-title`),a=Y(`center-banner-sub`);i.textContent=e,a.textContent=t,a.style.display=t?``:`none`,this.centerBanner.classList.remove(`hidden`,`danger`,`calm`),n&&this.centerBanner.classList.add(n),window.clearTimeout(this.centerTimer),this.centerTimer=window.setTimeout(()=>this.centerBanner.classList.add(`hidden`),r)}toast(e,t=``,n=4400){let r=document.createElement(`div`);r.className=`toast ${t}`,r.textContent=e,this.toasts.append(r);let i=Array.from(this.toasts.children);i.length>4&&i[0].remove(),window.setTimeout(()=>r.classList.add(`fade`),n-400),window.setTimeout(()=>r.remove(),n)}flash(e,t=.45,n=160){window.clearTimeout(this.flashTimer),this.flashEl.style.transition=`none`,this.flashEl.style.background=e,this.flashEl.style.opacity=String(t),requestAnimationFrame(()=>{this.flashEl.style.transition=`opacity ${n}ms ease-out`,this.flashEl.style.opacity=`0`})}addNameplate(e,t,n,r){if(this.nameplateEls.has(e))return;let i=document.createElement(`div`);i.className=`nameplate ${t}`;let a=document.createElement(`span`);a.className=`np-name`,a.textContent=n;let o=document.createElement(`span`);o.className=`np-sub`,o.textContent=r,i.append(a,o);let s=null,c=null;t===`cat`&&(s=document.createElement(`span`),s.className=`np-gaze hidden`,c=document.createElement(`i`),s.append(c),i.append(s)),this.nameplates.append(i),this.nameplateEls.set(e,{el:i,sub:o,meter:s,fill:c})}placeNameplate(e,t){let n=this.nameplateEls.get(e);n&&(n.el.style.display=t.visible?`flex`:`none`,t.visible&&(n.el.style.transform=`translate3d(${t.x.toFixed(1)}px, ${t.y.toFixed(1)}px, 0) translate(-50%, -100%)`,n.el.classList.toggle(`target`,!!t.target),n.el.classList.toggle(`down`,!!t.down),t.sub!==void 0&&(n.sub.textContent=t.sub),t.target&&n.meter&&n.fill?(n.meter.classList.remove(`hidden`),n.fill.style.width=`${Math.max(0,Math.min(1,t.gaze??0))*100}%`):n.meter&&n.meter.classList.add(`hidden`)))}removeNameplate(e){let t=this.nameplateEls.get(e);t&&(t.el.remove(),this.nameplateEls.delete(e))}setVoiceLabel(e){let t=u5(`voice-btn`);t.textContent=e?`🗣 语音：开`:`🔇 语音：关`,t.classList.toggle(`is-off`,!e)}setNetStatus(e,t=`online`){this.netBadge.classList.toggle(`hidden`,!e),e&&(this.netBadge.textContent!==e&&(this.netBadge.textContent=e),this.netBadge.dataset.kind=t)}setRoomCode(e){this.roomCode=e??``,this.roomCodeEl.classList.toggle(`hidden`,!e),e&&this.roomCodeText.textContent!==e&&(this.roomCodeText.textContent=e)}getMinimapContext(){let e=document.getElementById(`minimap`),t=e?.getContext(`2d`);return!e||!t?null:{ctx:t,width:e.width,height:e.height}}hideProgressUi(){this.setInteractProgress(null,null),this.setPrompt(null),this.setResidentHint(null)}};function p5(e){let t=e>>>0;return()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296}function m5(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t;let i=r.getContext(`2d`);if(!i)throw Error(`2D canvas is not available`);n(i,e,t);let a=new _p(r);return a.colorSpace=rn,a.anisotropy=4,a}function h5(e,t=0){let n=new L(e);return t>0&&n.lerp(new L(`#ffffff`),t),`#`+n.getHexString()}function g5(e,t,n,r){let i=p5(r);return m5(384,768,(r,a,o)=>{r.fillStyle=e,r.fillRect(0,0,a,o);for(let e=0;e<18;e++)r.fillStyle=i()>.5?`rgba(255,255,255,0.035)`:`rgba(60,40,25,0.035)`,r.fillRect(i()*a,i()*o,18+i()*50,40+i()*130);let s=(o-10)/t,c=(a-44)/n;r.fillStyle=`rgba(80,54,37,0.18)`;for(let e=1;e<t;e++)r.fillRect(0,o-e*s,a,3);for(let e=0;e<t;e++){let t=o-(e+1)*s;for(let e=0;e<n;e++){let n=22+e*c+c*.22,a=c*.56,o=s*.5,l=t+s*.22;r.fillStyle=`rgba(255,247,225,0.55)`,r.fillRect(n-4,l-4,a+8,o+8);let u=i()<.2,d=r.createLinearGradient(n,l,n+a,l+o);if(u?(d.addColorStop(0,`#ffe7a8`),d.addColorStop(1,`#f4c978`)):(d.addColorStop(0,`#6f93a8`),d.addColorStop(.55,`#43677b`),d.addColorStop(1,`#2f4a5d`)),r.fillStyle=d,r.fillRect(n,l,a,o),r.strokeStyle=`rgba(255,248,230,0.75)`,r.lineWidth=2,r.beginPath(),r.moveTo(n+a/2,l),r.lineTo(n+a/2,l+o),r.stroke(),r.beginPath(),r.moveTo(n,l+o*.55),r.lineTo(n+a,l+o*.55),r.stroke(),i()<.42){r.fillStyle=`rgba(240,237,225,0.75)`,r.fillRect(n-3,l+o+4,a+6,4),r.strokeStyle=`rgba(70,70,70,0.6)`,r.lineWidth=2;for(let e=0;e<5;e++){let t=n-3+(a+6)/4*e;r.beginPath(),r.moveTo(t,l+o+4),r.lineTo(t,l+o+26),r.stroke()}r.beginPath(),r.moveTo(n-3,l+o+26),r.lineTo(n+a+3,l+o+26),r.stroke(),r.fillStyle=[`#e6a4a4`,`#91b8d5`,`#efd58f`,`#a9c9a1`][Math.floor(i()*4)],r.fillRect(n+a*.2,l+o+6,a*.3,o*.35)}i()<.28&&(r.fillStyle=`#dedbd1`,r.fillRect(n+a-16,l+o-6,17,12),r.fillStyle=`#b8b3a7`,r.fillRect(n+a-12,l+o-3,9,6))}}r.fillStyle=`rgba(255,248,232,0.2)`,r.fillRect(0,0,a,8)})}function _5(e,t={}){let n=t.width??512,r=t.height??180;return{texture:m5(n,r,(n,r,i)=>{n.fillStyle=t.bg??`#f5e6c7`,n.fillRect(0,0,r,i),t.border&&(n.strokeStyle=t.border,n.lineWidth=10,n.strokeRect(6,6,r-12,i-12)),n.fillStyle=t.color??`#3c2c21`,n.font=t.font??`900 ${Math.floor(i*.6)}px "Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,r/2,i/2+3)}),aspect:n/r}}function e7(e,t,n={}){let{texture:r,aspect:i}=_5(e,n),a=t/i,o=new B,s=new cm(t,a),c=new R(new z(t+.06,a+.06,.035),new V({color:n.border??`#3c2c21`,roughness:.9,flatShading:!0}));c.castShadow=!0,c.receiveShadow=!0,o.add(c);for(let e of[1,-1]){let t=new R(s,new V({map:r,roughness:.72,emissive:`#ffffff`,emissiveMap:r,emissiveIntensity:.08}));t.position.z=e*.02,e===-1&&(t.rotation.y=Math.PI),t.castShadow=!1,o.add(t)}return o}function X(e,t,n,r,i,a,o,s={}){let c=new V({color:r,roughness:.9,metalness:0,flatShading:!0,...s}),l=new R(new z(e,t,n),c);return l.position.set(i,a,o),l.castShadow=!0,l.receiveShadow=!0,l}function Z(e,t,n,r,i,a,o,s,c={}){let l=new R(new im(e,t,n,r,1,!1),new V({color:i,roughness:.92,flatShading:!0,...c}));return l.position.set(a,o,s),l.castShadow=!0,l.receiveShadow=!0,l}var t7=class{scene;interactables=[];colliders=[];spawnPoint=new F(0,0,36.5);vanRoof=new F(38,2.45,29.8);mapBuildings=[];mapTrees=[];bounds=85.5;sun;highlightRing;highlightMat;swaying=[];clouds=[];waterMeshes=[];dynamicGroup=new B;birds=[];leaves=[];butterflies=[];swingingProps=[];time=0;constructor(e){this.scene=e,e.background=new L(`#1c2430`),e.fog=new pd(`#3a4352`,95,230),e.add(new dh(`#a9bad6`,`#5a5246`,.95));let t=new eg(`#ffd6a0`,2.6);t.position.set(55,70,42);let n=new eg(`#8aa3d0`,.38);n.position.set(-45,30,-32),e.add(n),t.castShadow=!0,t.shadow.mapSize.set(2048,2048),t.shadow.camera.left=-92,t.shadow.camera.right=92,t.shadow.camera.top=92,t.shadow.camera.bottom=-92,t.shadow.camera.near=1,t.shadow.camera.far=220,t.shadow.bias=-2e-4,t.shadow.normalBias=.035,e.add(t,t.target),t.target.position.set(0,0,0),this.sun=t,this.buildSky(),this.buildGround(),this.buildBoundary(),this.buildPlaza(),this.buildBuildings(),this.buildMarket(),this.buildBasketballCourt(),this.buildProps(),this.buildInteractables(),this.buildSkyline(),this.buildClouds(),this.buildBirds(),this.buildFlowerLife(),this.buildGrassTufts(),this.buildFlowerPatches(),e.add(this.dynamicGroup);let r=new lm(.68,.84,28);this.highlightMat=new el({color:`#ffe15a`,transparent:!0,opacity:.88,depthWrite:!1,side:2}),this.highlightRing=new R(r,this.highlightMat),this.highlightRing.rotation.x=-Math.PI/2,this.highlightRing.position.y=.055,this.highlightRing.visible=!1,this.highlightRing.renderOrder=2,e.add(this.highlightRing)}buildSkyline(){let e=p5(2207),t=[`#c9b8a6`,`#d6c3ae`,`#bcae9e`,`#c2b6a4`,`#d2bfa4`,`#b9c0ba`,`#cdb6a0`];for(let n=0;n<36;n++){let r=n/36*Math.PI*2+(e()-.5)*.09,i=122+e()*34,a=11+e()*12,o=9+e()*6,s=13+e()*24,c=Math.cos(r)*i,l=Math.sin(r)*i,u=X(a,s,o,t[n%t.length],c,s/2,l,{roughness:1});if(u.rotation.y=-r+Math.PI/2,u.castShadow=!1,u.receiveShadow=!1,this.scene.add(u),e()<.5){let e=X(a*.22,1.8,o*.36,`#9aa1a3`,c,s+.9,l,{roughness:.95});e.rotation.y=u.rotation.y,e.castShadow=!1,e.receiveShadow=!1,this.scene.add(e)}}}buildSky(){let e=m5(32,512,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#18213a`),r.addColorStop(.42,`#2a3654`),r.addColorStop(.62,`#535b72`),r.addColorStop(.74,`#96775f`),r.addColorStop(1,`#c79a68`),e.fillStyle=r,e.fillRect(0,0,t,n)}),t=new R(new um(310,24,18),new el({map:e,side:1,fog:!1,depthWrite:!1}));t.renderOrder=-10,this.scene.add(t);let n=new F(55,70,42).normalize().multiplyScalar(285),r=new R(new rm(12,28),new el({color:`#ffd2a2`,fog:!1}));r.position.copy(n),r.lookAt(0,0,0),this.scene.add(r);let i=new hf(new ef({map:m5(128,128,(e,t,n)=>{let r=e.createRadialGradient(t/2,n/2,0,t/2,n/2,t/2);r.addColorStop(0,`rgba(255,206,150,0.95)`),r.addColorStop(.35,`rgba(238,164,100,0.44)`),r.addColorStop(1,`rgba(238,164,100,0)`),e.fillStyle=r,e.fillRect(0,0,t,n)}),transparent:!0,depthWrite:!1,fog:!1,blending:2}));i.position.copy(n).multiplyScalar(.99),i.scale.setScalar(120),this.scene.add(i)}buildGround(){let e=m5(512,512,(e,t,n)=>{e.fillStyle=`#7ba464`,e.fillRect(0,0,t,n);let r=p5(1337);for(let i=0;i<64;i++){let i=r()*t,a=r()*n,o=30+r()*70,s=e.createRadialGradient(i,a,0,i,a,o);s.addColorStop(0,r()>.5?`rgba(154,190,112,0.34)`:`rgba(84,122,68,0.36)`),s.addColorStop(1,`rgba(0,0,0,0)`),e.fillStyle=s,e.beginPath(),e.arc(i,a,o,0,Math.PI*2),e.fill()}for(let i=0;i<1700;i++)e.fillStyle=r()>.5?`rgba(62,102,52,0.34)`:`rgba(170,200,120,0.3)`,e.fillRect(r()*t,r()*n,1+r()*2,2+r()*4);for(let i=0;i<46;i++)e.fillStyle=[`#f3e08a`,`#ffffff`,`#f4b8cf`][i%3],e.beginPath(),e.arc(r()*t,r()*n,1.5+r()*1.5,0,Math.PI*2),e.fill()});e.wrapS=t,e.wrapT=t,e.repeat.set(14,14),e.anisotropy=8;let n=new R(new cm(210,210,1,1),new V({map:e,color:`#ffffff`,roughness:1}));n.rotation.x=-Math.PI/2,n.receiveShadow=!0,this.scene.add(n);for(let[e,t,n,r,i]of[[0,48,6.5,78,`#737675`],[0,-25,6.5,82,`#777a78`],[-30,34.5,27,3.6,`#d7c6a5`],[14,10,25,2.4,`#d9caac`],[-28,29.5,26,1.8,`#d3c2a1`],[0,30,2.8,6,`#d6c6a8`]]){let a=X(n,.025,r,i,e,.012,t,{roughness:1});a.castShadow=!1,this.scene.add(a)}for(let e of[-1,1]){let t=X(.34,.11,60,`#cfc9bb`,e*3.43,.055,56.5,{roughness:.95});t.castShadow=!1,this.scene.add(t)}for(let e=28;e<=84;e+=4.2){let t=X(.14,.02,2,`#ece7db`,0,.045,e,{roughness:.9});t.castShadow=!1,this.scene.add(t)}for(let e=0;e<6;e++){let t=X(.52,.015,3.2,`#e7e3d8`,-2.4+e*.96,.03,72,{roughness:.9});t.castShadow=!1,this.scene.add(t)}for(let[e,t]of[[2.6,45],[-2.5,58]]){let n=Z(.45,.45,.025,12,`#545858`,e,.03,t);n.castShadow=!1,this.scene.add(n)}}buildBoundary(){let e=new V({color:`#4f7f45`,roughness:1,flatShading:!0}),t=(t,n,r,i)=>{let a=new R(new z(t,1.5,n),e);a.position.set(r,.75,i),a.castShadow=!0,a.receiveShadow=!0,this.scene.add(a)};t(174,1.2,0,-87.3),t(1.2,174,-87.3,0),t(1.2,174,87.3,0),t(80,1.2,-47,87.3),t(80,1.2,47,87.3);for(let e of[-4.6,4.6]){this.scene.add(Z(.28,.34,.55,10,`#c9c2b4`,e,.275,80.2));let t=new R(new um(.3,12,10),new V({color:`#d6cfc2`,roughness:.95,flatShading:!0}));t.position.set(e,.72,80.2),t.castShadow=!0,this.scene.add(t),this.colliders.push({kind:`circle`,x:e,z:80.2,r:.36,label:`石墩`})}let n=new B;n.position.set(0,0,82.5);for(let e of[-5.7,5.7])n.add(X(1.1,5.3,1.1,`#c9b190`,e,2.65,0)),n.add(X(1.5,.4,1.5,`#8f7259`,e,5.4,0)),this.colliders.push({kind:`box`,minX:e-.7,maxX:e+.7,minZ:81.7,maxZ:83.3,label:`南门柱`});let r=e7(`幸福花园`,8.4,{width:640,height:160,bg:`#8f3b30`,color:`#ffe3a0`,border:`#e0b367`,font:`900 96px "STKaiti", "KaiTi", "Microsoft YaHei", sans-serif`});r.position.set(0,5,.58),n.add(r),n.add(X(10.6,.28,.6,`#755b47`,0,5.45,0)),this.scene.add(n)}buildPlaza(){let e=m5(512,512,(e,t,n)=>{let r=p5(2077);e.fillStyle=`#cdb997`,e.fillRect(0,0,t,n);let i=n/8,a=t/4;for(let t=0;t<8;t++){let n=t%2*a*.5;for(let o=-1;o<=4;o++){let s=o*a+n,c=.9+r()*.18;e.fillStyle=`#`+new L(`#d8c6a5`).multiplyScalar(c).getHexString(),e.fillRect(s+1.5,t*i+1.5,a-3,i-3),e.fillStyle=`rgba(120,100,75,0.13)`;for(let n=0;n<5;n++)e.fillRect(s+r()*a,t*i+r()*i,4+r()*10,2+r()*4)}}e.strokeStyle=`rgba(120,104,82,0.32)`,e.lineWidth=2;for(let n=0;n<=8;n++)e.beginPath(),e.moveTo(0,n*i),e.lineTo(t,n*i),e.stroke()});e.wrapS=t,e.wrapT=t,e.repeat.set(6,6);let n=new R(new rm(17,40),new V({map:e,color:`#ffffff`,roughness:1}));n.rotation.x=-Math.PI/2,n.position.set(0,.025,8),n.receiveShadow=!0,this.scene.add(n);let r=new R(new lm(17.1,17.7,40),new V({color:`#b49c7c`,roughness:1}));r.rotation.x=-Math.PI/2,r.position.set(0,.03,8),this.scene.add(r);let i=new B;i.position.set(-10,0,4);let a=new V({color:`#6b4c35`,roughness:1,flatShading:!0}),o=new R(new im(.75,1.15,6.5,9),a);o.position.y=3.25,o.castShadow=!0,o.receiveShadow=!0,i.add(o);for(let e=0;e<5;e++){let t=e/5*Math.PI*2+.5,n=new R(new im(.16,.25,3.4+e%2*.7,6),a);n.position.set(Math.cos(t)*1.1,1.7,Math.sin(t)*1.1),n.rotation.z=Math.cos(t)*.18,n.rotation.x=Math.sin(t)*.18,n.castShadow=!0,i.add(n)}let s=new B;s.position.y=7.1;let c=[`#4d7e3e`,`#598c47`,`#3f7037`],l=[[0,.2,0,3.4,c[0]],[-3,.1,.3,2.6,c[1]],[3.1,.2,-.2,2.7,c[2]],[.5,1.3,2.4,2.3,c[1]],[-.4,1,-2.5,2.5,c[2]],[2,-.2,2.1,2,c[0]]];for(let[e,t,n,r,i]of l){let a=new R(new sm(r,1),new V({color:i,roughness:1,flatShading:!0}));a.position.set(e,t,n),a.scale.y=.72,a.castShadow=!0,a.receiveShadow=!0,s.add(a)}i.add(s),this.scene.add(i),this.swaying.push({group:s,phase:.2,amp:.018}),this.colliders.push({kind:`circle`,x:-10,z:4,r:1.55,label:`大榕树`}),this.mapTrees.push({x:-10,z:4,r:4.2}),this.addBench(-16,11.5,Math.PI/2,`长椅`),this.addBench(-3.3,13.3,-.4,`长椅`),this.addBench(7,2.2,Math.PI+.2,`长椅`),this.addBench(37.5,23,-Math.PI/2,`长椅`),this.addFlowerbed(-32,48,2.4),this.addFlowerbed(9,24,1.5);let u=new B;u.position.set(5.2,0,16.4),u.rotation.y=-.5,u.add(X(.78,.95,.44,`#24292e`,0,.52,0,{roughness:.55,flatShading:!0}));for(let[e,t,n]of[[-.18,.38,.15],[.18,.38,.15],[-.18,.72,.09],[.18,.72,.09]]){let r=new R(new dm(n,.025,6,14),new V({color:`#565e66`,roughness:.5,metalness:.25,flatShading:!0}));r.position.set(e,t,.23),u.add(r);let i=new R(new rm(n*.82,14),new V({color:`#3b4147`,roughness:.6}));i.position.set(e,t,.238),u.add(i)}let d=new R(new dm(.2,.028,6,14,Math.PI),new V({color:`#3a3f44`,roughness:.6}));d.position.set(0,1,0),u.add(d),u.add(X(.14,.035,.02,`#ff5a3c`,.25,.92,.226,{emissive:`#ff3a22`,emissiveIntensity:.7}));let f=Z(.012,.015,.75,5,`#9aa1a8`,-.28,1.35,-.05);u.add(f),u.traverse(e=>{let t=e;t.isMesh&&(t.castShadow=!0,t.receiveShadow=!0)}),this.scene.add(u),this.colliders.push({kind:`circle`,x:5.2,z:16.4,r:.45,label:`广场音响`})}addBench(e,t,n,r){let i=new B;i.position.set(e,0,t),i.rotation.y=n;let a=new V({color:`#8a5e3c`,roughness:.9,flatShading:!0}),o=new V({color:`#3e4448`,roughness:.7,metalness:.15,flatShading:!0});i.add((()=>{let e=new R(new z(1.9,.12,.58),a);return e.position.set(0,.52,0),e.castShadow=!0,e.receiveShadow=!0,e})());let s=new R(new z(1.9,.62,.12),a);s.position.set(0,.9,-.29),s.rotation.x=-.12,s.castShadow=!0,i.add(s);for(let e of[-.75,.75]){let t=new R(new z(.09,.5,.52),o);t.position.set(e,.25,0),t.castShadow=!0,i.add(t)}this.scene.add(i),this.colliders.push({kind:`circle`,x:e,z:t,r:.55,label:`长椅`}),this.addInteractable({id:`bench-${e}-${t}`,kind:`rest`,label:`坐长椅歇一会儿`,position:new F(e,0,t),radius:2.5,duration:1.5,effects:{energy:18,mood:4},toast:`你在长椅上瘫成一张猫饼，精力 +18，心情 +4。`})}addFlowerbed(e,t,n){let r=new B;r.position.set(e,0,t);let i=new R(new im(n,n+.2,.35,12),new V({color:`#7c5a3f`,roughness:1,flatShading:!0}));i.position.y=.17,i.receiveShadow=!0,r.add(i);let a=new R(new dm(n,.14,5,14),new V({color:`#c8b49b`,roughness:1,flatShading:!0}));a.rotation.x=Math.PI/2,a.position.y=.34,r.add(a);let o=p5(Math.floor(e*19+t*7));for(let e=0;e<12;e++){let e=o()*Math.PI*2,t=o()*(n-.35),i=new R(new sm(.12+o()*.08,0),new V({color:[`#f3b8cf`,`#f5dc6c`,`#f5f0e6`,`#e98282`][Math.floor(o()*4)],roughness:.85,flatShading:!0}));i.position.set(Math.cos(e)*t,.5,Math.sin(e)*t),r.add(i)}this.scene.add(r),this.colliders.push({kind:`circle`,x:e,z:t,r:n-.1,label:`花坛`})}buildBuildings(){let e=[{x:-56,z:-64,w:22,d:11,h:18,floors:6,color:`#d99c83`,label:`1号楼`,seed:11},{x:-30,z:-64,w:22,d:11,h:21,floors:7,color:`#e1ae8e`,label:`2号楼`,seed:23},{x:-4,z:-65,w:22,d:11,h:15,floors:5,color:`#e2cf9c`,label:`3号楼`,seed:37},{x:22,z:-64,w:20,d:11,h:18,floors:6,color:`#cf927a`,label:`4号楼`,seed:41},{x:47,z:-64,w:18,d:11,h:22,floors:7,color:`#d9c0a6`,label:`5号楼`,seed:53},{x:-66,z:-28,w:12,d:20,h:18,floors:6,color:`#dca68e`,label:`6号楼`,rot:Math.PI/2,seed:67},{x:-66,z:2,w:12,d:20,h:15,floors:5,color:`#dec39d`,label:`7号楼`,rot:Math.PI/2,seed:71},{x:66,z:-24,w:12,d:20,h:19,floors:6,color:`#d9a68b`,label:`8号楼`,rot:-Math.PI/2,seed:83},{x:66,z:8,w:12,d:18,h:15,floors:5,color:`#e0c9a6`,label:`9号楼`,rot:-Math.PI/2,seed:97}];for(let t of e)this.addApartment(t)}addApartment(e){let{x:t,z:n,w:r,d:i,h:a,floors:o,color:s,label:c,seed:l}=e,u=e.rot??0,d=new B;d.position.set(t,0,n),d.rotation.y=u;let f=Math.max(3,Math.round(r/3.1)),p=Math.max(2,Math.round(i/3.1)),m=g5(s,o,f,l),h=g5(h5(s,.04),o,p,l+17),g=new V({map:m,roughness:.95}),_=new V({map:h,roughness:.95}),v=new V({color:h5(s,-.35),roughness:.95}),y=new R(new z(r,a,i),[_,_,v,v,g,g]);y.position.y=a/2,y.castShadow=!0,y.receiveShadow=!0,d.add(y);for(let e of[-r/2+.3,r/2-.3])d.add(Z(.07,.08,a-.5,6,`#b6a898`,e,(a-.5)/2+.1,i/2+.13));d.add(X(r+.5,.35,i+.5,h5(s,.25),0,a+.17,0)),d.add(X(1.4,1.1,1.4,`#9ca2a4`,r*.18,a+.85,-i*.15));let b=p5(l+41);for(let e=0;e<2;e++){let e=(b()*2-1)*(r*.3),t=(b()*2-1)*(i*.18),n=new B;n.position.set(e,a+.42,t),n.rotation.y=b()*Math.PI*2;let o=X(1.9,.07,1.35,`#284d72`,0,.1,.1,{roughness:.45,metalness:.25});o.rotation.x=-.62;let s=Z(.26,.26,1.8,10,`#cfd3d2`,0,.72,-.45,{metalness:.25,roughness:.45});s.rotation.z=Math.PI/2,n.add(o,s);for(let e of[-.75,.75])for(let t of[-.5,.5])n.add(X(.06,.6,.06,`#7b8388`,e,0,t));d.add(n)}let x=new B;x.position.set(-r*.32,a+.3,i*.12),x.add(Z(.025,.035,3.2,6,`#4b5156`,0,1.6,0));for(let e=0;e<3;e++)x.add(X(.9-e*.2,.04,.04,`#4b5156`,0,1.4+e*.5,0));d.add(x);let S=a/o,C=p5(l+5);for(let e=1;e<o;e++){let t=Math.max(1,Math.floor(f/2));for(let n=0;n<t;n++){if(C()<.25)continue;let a=-r/2+r/(t+1)*(n+1)+(C()-.5)*.8,o=e*S+.35,c=new B;c.position.set(a,o,i/2+.3);let l=X(1.9,.13,.75,h5(s,.2),0,0,.12);c.add(l);let u=`#d8d4c8`,f=X(1.9,.08,.06,u,0,.78,.47),p=X(.06,.78,.06,u,-.92,.39,.47),m=X(.06,.78,.06,u,.92,.39,.47),h=X(.06,.78,.66,u,-.93,.39,.16),g=X(.06,.78,.66,u,.93,.39,.16);c.add(f,p,m,h,g);let _=C();if(_<.42){let e=[`#e6a4a4`,`#91b8d5`,`#efd58f`,`#a9c9a1`,`#f5f2ea`],t=_<.2?2:1;for(let n=0;n<t;n++){let t=.4+C()*.18,r=.5+C()*.28,i=X(t,r,.035,e[Math.floor(C()*e.length)],-.42+n*.78+C()*.12,.86-r/2,.52);i.castShadow=!1,c.add(i)}}else if(_<.64){let e=new B;e.position.set(-.5+C()*1,.07,.24),e.add(Z(.13,.1,.2,8,`#b96a4a`,0,.1,0));let t=new R(new sm(.2,1),new V({color:C()>.5?`#4f8140`:`#5e9147`,roughness:1,flatShading:!0}));t.position.y=.32,t.castShadow=!0,e.add(t),c.add(e)}d.add(c)}}let w=p5(l+71);for(let e=0;e<o;e++)for(let t=0;t<f;t++){if(w()<.62)continue;let n=-r/2+(t+.5)/f*r+(w()>.5?.95:-.95);if(Math.abs(n)>r/2-.45)continue;let a=e*S+S*.48;d.add(X(.62,.42,.3,`#dcddd8`,n,a,i/2+.17,{roughness:.7})),d.add(X(.46,.26,.02,`#9aa1a4`,n,a,i/2+.33,{roughness:.8}))}d.add(X(1.55,2.25,.18,`#5c4636`,0,1.12,i/2+.08)),d.add(X(2,.16,1.1,`#9c8771`,0,2.42,i/2+.45));let T=e7(`${c} · 2单元`,2.6,{width:420,height:140,bg:`#f1e5cc`,color:`#7b3a2e`,border:`#b38a58`,font:`900 64px "Microsoft YaHei", "PingFang SC", sans-serif`});T.position.set(0,3.05,i/2+.08),d.add(T),this.scene.add(d);let E=Math.abs(Math.sin(u))>.5,D=(E?i:r)/2+.25,O=(E?r:i)/2+.25;this.colliders.push({kind:`box`,minX:t-D,maxX:t+D,minZ:n-O,maxZ:n+O,label:c}),this.mapBuildings.push({x:t,z:n,w:E?i:r,d:E?r:i,color:s})}buildMarket(){let e=[{x:-36,name:`幸福鱼摊`,accent:`#3f8fa3`,goods:[`#d8e7ef`,`#e88961`,`#f0d37e`],foodLabel:`鱼摊试吃小鱼干`,foodHint:`干饭`,effects:{hunger:44,mood:4},toast:`你叼走一条小鱼干，饱食 +44，心情 +4。`},{x:-30,name:`阿婆蔬菜`,accent:`#7aa85c`,goods:[`#77b35e`,`#e9c64f`,`#d96b5d`],foodLabel:`偷吃一口黄瓜`,foodHint:`补水`,effects:{hunger:18,water:16,mood:2},toast:`黄瓜嘎嘣脆。饱食 +18，水分 +16。`},{x:-24,name:`老面早点`,accent:`#d48a45`,goods:[`#f1d3a0`,`#e9b36b`,`#f4e6c9`],foodLabel:`叼一个肉包`,foodHint:`干饭`,effects:{hunger:36,mood:3},toast:`肉包还热乎，饱食 +36，心情 +3。`},{x:-18,name:`幸福小卖部`,accent:`#c4544a`,goods:[`#d96a5b`,`#5da0c2`,`#ead35f`],foodLabel:`喝一口汽水`,foodHint:`补水`,effects:{water:38,mood:3},toast:`汽水冲鼻，水分 +38，心情 +3。`}];for(let t=0;t<e.length;t++){let n=e[t];this.addStall(n.x,30.4,n.name,n.accent,n.goods),this.addInteractable({id:`market-${t}`,kind:n.foodLabel.includes(`喝`)||n.foodLabel.includes(`黄瓜`)?`water`:`food`,label:n.foodLabel,position:new F(n.x,0,33.2),radius:2.7,duration:1.25,effects:n.effects,toast:n.toast})}let t=e7(`幸福菜市场`,7.4,{width:620,height:130,bg:`#efe1c4`,color:`#913a2e`,border:`#2e7d65`,font:`900 84px "STKaiti", "KaiTi", "Microsoft YaHei", sans-serif`});t.position.set(-27,4.35,29.6),this.scene.add(t);for(let e of[-40.1,-13.9]){let t=Z(.12,.15,4.4,8,`#726657`,e,2.2,29.6);this.scene.add(t),this.colliders.push({kind:`circle`,x:e,z:29.6,r:.25,label:`市场立杆`})}}addStall(e,t,n,r,i){let a=new B;a.position.set(e,0,t);let o=4.1,s=2.4,c=`#8a6144`;a.add(X(o,.72,.9,c,0,.36,.62)),a.add(X(o,.12,1.05,`#d4b48c`,0,.8,.62));for(let e of[-2.05+.08,o/2-.08])for(let t of[-1.2+.08,s/2-.08])a.add(X(.12,2.6,.12,c,e,1.3,t));for(let e=0;e<4;e++)a.add(X(o/4,.11,2.75,e%2==0?r:`#f2e6cf`,-1.5374999999999999+o/4*e,2.72,.05,{roughness:.95}));let l=e7(n,3.6999999999999997,{width:380,height:110,bg:`#f7ecd5`,color:`#4a3224`,border:r,font:`900 64px "Microsoft YaHei", "PingFang SC", sans-serif`});l.position.set(0,2.24,1.26),a.add(l);for(let e=0;e<3;e++){let t=X(.7,.26,.5,`#b9966e`,-1.35+e*1.3,.99,.55);a.add(t);for(let t=0;t<3;t++){let n=new R(new sm(.15+t%2*.05,0),new V({color:i[(e+t)%i.length],roughness:.8,flatShading:!0}));n.position.set(-1.55+e*1.3+t*.2,1.19,.5+t%2*.16),n.castShadow=!0,a.add(n)}}a.add(X(.42,.5,.06,`#3b3530`,o/2-.35,1.3,.95)),this.scene.add(a),this.colliders.push({kind:`box`,minX:e-o/2,maxX:e+o/2,minZ:t-s/2,maxZ:t+s/2,label:n})}buildBasketballCourt(){let e=X(14,.03,22,`#c77856`,27,.035,10,{roughness:.95});e.castShadow=!1,this.scene.add(e);let t=`#f1e6d2`;for(let[e,n,r,i]of[[14.3,.05,0,.1],[.1,22.2,7.1,0],[.1,22.2,-7.1,0],[14.3,.05,0,11.1],[14.3,.05,0,-11.1],[.1,5.8,7.1,6.4],[.1,5.8,-7.1,6.4],[.1,5.8,7.1,-6.4],[.1,5.8,-7.1,-6.4],[5.8,.05,4.1,6.4],[5.8,.05,-4.1,6.4],[5.8,.05,4.1,-6.4],[5.8,.05,-4.1,-6.4]]){let a=X(e,.02,n,t,27+r,.06,10+i,{roughness:.9});a.castShadow=!1,this.scene.add(a)}let n=new R(new lm(1.75,1.88,24),new V({color:t,roughness:.9}));n.rotation.x=-Math.PI/2,n.position.set(27,.061,10),this.scene.add(n);for(let e of[-1,1]){let t=10+e*11.2,n=Z(.1,.12,3.2,8,`#464c52`,27,1.6,t),r=X(.12,.12,1.1,`#464c52`,27,3.15,t-e*.45);n.castShadow=!0,this.scene.add(n,r);let i=X(1.5,1,.08,`#f1ece2`,27,3.25,t-+e);this.scene.add(i);let a=new R(new dm(.33,.035,6,14),new V({color:`#d46432`,roughness:.5,metalness:.2}));a.position.set(27,2.78,t-e*1.25),a.rotation.x=Math.PI/2,this.scene.add(a),this.colliders.push({kind:`circle`,x:27,z:t,r:.28,label:`篮球架`})}let r=new R(new um(.28,12,8),new V({color:`#c96332`,roughness:.9,flatShading:!0}));r.position.set(30.5,.32,7),r.castShadow=!0,this.scene.add(r);let i=new B;i.position.set(36,0,.2),i.add(X(.15,4.5,.15,`#5e6061`,0,2.25,0)),i.add(X(2.8,1.3,.18,`#2e393f`,0,4.15,0));let a=e7(`猫王争霸赛 筹备中`,2.4,{width:512,height:140,bg:`#2e393f`,color:`#ffd968`,font:`900 48px "Microsoft YaHei", "PingFang SC", sans-serif`});a.position.set(0,4.15,.1),i.add(a),this.scene.add(i),this.colliders.push({kind:`circle`,x:36,z:.2,r:.3,label:`记分牌`})}buildProps(){for(let e of[{x:-30,z:44,scale:1.1},{x:18,z:39,scale:1},{x:37,z:41,scale:1.15},{x:-40,z:14,scale:.95},{x:-45,z:50,scale:1.05},{x:46,z:2,scale:.95},{x:12,z:54,scale:1},{x:-14,z:55,scale:1.12},{x:51,z:48,scale:1},{x:28,z:58,scale:.92},{x:-50,z:30,scale:.9},{x:5,z:-12,scale:1.05},{x:51,z:-12,scale:.9},{x:-44,z:-32,scale:.9}])this.addTree(e.x,e.z,e.scale??1);this.addVan(38,29.8),this.addCar(-8,58,`#5d8f7b`),this.addCar(51,34,`#b64f43`);for(let[e,t]of[[-7.5,27],[7.5,27],[-18,43],[17,38],[16,8],[38,10],[40,39],[-38,24],[-38,43],[2,65],[-2,64]])this.addLamp(e,t);this.addLockers(45,-21.8),this.addTrashStation(-42,40);let e=new B;e.position.set(2.4,0,29.3),e.add(X(2.4,1.6,.16,`#735a42`,0,1.75,0));for(let t of[-1.05,1.05])e.add(X(.12,1.4,.12,`#4c3a2a`,t,.6,0));let t=e7(`公告：猫王争霸赛筹备中`,2.15,{width:520,height:190,bg:`#f0e4ca`,color:`#5e3d29`,border:`#b08c5c`,font:`700 46px "Microsoft YaHei", "PingFang SC", sans-serif`});t.position.set(0,1.75,.1),e.add(t),this.scene.add(e),this.colliders.push({kind:`box`,minX:1.1,maxX:3.7,minZ:29.1,maxZ:29.5,label:`公告栏`});for(let[e,t,n]of[[-33,15,1.1],[-22,20,.9],[44,42,1.1],[14,44,.8],[52,12,.9],[-48,22,1.2],[22,-28,1],[-20,-22,.9]]){let r=new R(new sm(.75*n,1),new V({color:`#527d43`,roughness:1,flatShading:!0}));r.position.set(e,.55*n,t),r.scale.y=.7,r.castShadow=!0,this.scene.add(r)}this.buildBanner(),this.buildFitnessCorner(),this.buildStoneTable(11,4.4),this.buildBikeShed(46,14),this.buildSharedBikes(),this.buildFireHydrant(7.8,58.5),this.buildLandmark(),this.buildGatehouse(),this.buildStorefronts(),this.buildSpeedBumps()}buildLandmark(){let e=8.2,t=10.6,n=new B;n.position.set(e,0,t),n.add(Z(2,2.15,.42,24,`#c9bfae`,0,.21,0),Z(1.9,1.9,.08,24,`#ddd5c6`,0,.46,0),Z(1.78,1.78,.06,22,`#7a6247`,0,.5,0));let r=p5(8811),i=[`#f4a9c4`,`#f6e27a`,`#ffffff`,`#ff9a6b`,`#c9a6f2`];for(let e=0;e<28;e++){let t=e/28*Math.PI*2+r()*.12,a=1.28+r()*.42,o=Math.cos(t)*a,s=Math.sin(t)*a;n.add(Z(.02,.02,.22,4,`#4f7f3d`,o,.63,s));let c=new R(new sm(.12+r()*.05,0),new V({color:i[e%i.length],roughness:.8,flatShading:!0}));c.position.set(o,.78+r()*.08,s),c.castShadow=!0,n.add(c)}for(let e=0;e<6;e++){let t=e/6*Math.PI*2+.4,i=new R(new sm(.28+r()*.1,1),new V({color:r()>.5?`#4f8140`:`#5e9147`,roughness:1,flatShading:!0}));i.position.set(Math.cos(t)*1.05,.66,Math.sin(t)*1.05),i.scale.y=.75,i.castShadow=!0,n.add(i)}n.add(Z(.52,.66,.75,14,`#b9b0a0`,0,.88,0),Z(.62,.56,.12,14,`#d6cebf`,0,1.3,0));let a=new r8({name:`幸福招财猫`,fur:`#d9d1c0`,pattern:`solid`,eye:`#d9a53a`,accessory:`collar`,size:1.45,tail:`long`,ears:`normal`});a.setPose(`sit`),a.update(.016),a.group.position.set(0,1.34,.05),n.add(a.group);let o=e7(`幸福花园 · 招财猫`,1.9,{width:420,height:96,bg:`#f3ead6`,color:`#7b5a36`,border:`#c9a86a`,font:`900 52px "Microsoft YaHei", "PingFang SC", sans-serif`});o.position.set(0,.74,2.16),n.add(o),n.traverse(e=>{let t=e;t.isMesh&&(t.receiveShadow=!0)}),this.scene.add(n),this.colliders.push({kind:`circle`,x:e,z:t,r:2.05,label:`招财猫花坛`})}buildGatehouse(){let e=new B;e.position.set(8.9,0,79.4),e.add(X(2.9,2.5,2.4,`#e6dcc6`,0,1.25,0,{roughness:.9}),X(3.3,.18,2.9,`#7f5f48`,0,2.68,0,{roughness:.9}),X(3.4,.12,3,`#6d5140`,0,2.56,0,{roughness:.9})),e.add(X(1.75,1.05,.06,`#9fd0e6`,0,1.62,-1.22,{roughness:.25})),e.add(X(1.9,.08,.1,`#f5f1e8`,0,2.18,-1.24),X(1.9,.08,.1,`#f5f1e8`,0,1.08,-1.24),X(.07,1.1,.1,`#f5f1e8`,0,1.62,-1.24),X(.05,.6,.42,`#b08a5e`,-.72,1.1,-1.3)),e.add(X(.08,2,.95,`#6b4d3a`,1.48,1,.25,{roughness:.8}));let t=e7(`幸福花园 · 门卫室`,2.4,{width:520,height:110,bg:`#2f5f8f`,color:`#fff1c9`,border:`#e8b53f`,font:`900 58px "Microsoft YaHei", "PingFang SC", sans-serif`});t.position.set(0,3,0),e.add(t),e.traverse(e=>{let t=e;t.isMesh&&(t.castShadow=!0,t.receiveShadow=!0)}),this.scene.add(e),this.colliders.push({kind:`box`,minX:7.300000000000001,maxX:10.5,minZ:78.05000000000001,maxZ:80.75,label:`门卫室`})}buildStorefronts(){for(let e of[{x:-30.5,z:-59.25,name:`老李早点铺`,color:`#d8a23f`,tint:`#fff3d0`},{x:-24.2,z:-59.25,name:`快递代收`,color:`#3f8f8a`,tint:`#e8f6f4`},{x:-8.6,z:-59.25,name:`幸福蔬果`,color:`#4c8f58`,tint:`#ecf6e8`},{x:-2.4,z:-59.25,name:`老李修车`,color:`#3f6f9e`,tint:`#e8f0f8`},{x:19.2,z:-59.25,name:`便民超市`,color:`#c4573f`,tint:`#fbeae4`},{x:25.4,z:-59.25,name:`爱心驿站`,color:`#d28b3f`,tint:`#fdf1e2`}]){let t=new B;t.position.set(e.x,0,e.z),t.add(X(4.6,2.7,.18,e.tint,0,1.45,.02,{roughness:.9}));let n=X(4.8,.1,1.5,e.color,0,2.92,.78,{roughness:.85});n.rotation.x=.22,t.add(n);for(let e=-1;e<=1;e++){let n=X(.5,.025,1.46,`#fff6e6`,e*1.5,2.99,.8,{roughness:.85});n.rotation.x=.22,t.add(n)}t.add(X(1.9,1.5,.08,`#9fd0e6`,-1,1.5,.15,{roughness:.25})),t.add(X(.12,1.6,.1,`#f5f1e8`,-1,1.5,.17)),t.add(X(1.05,2.05,.1,`#5a4433`,1.4,1.05,.15,{roughness:.7})),t.add(X(.86,.5,.05,`#9fd0e6`,1.4,1.55,.2,{roughness:.3})),t.add(X(.62,.42,.5,`#b98c5b`,-2.75,.21,.55,{roughness:.95})),t.add(X(.5,.34,.44,`#c9a06e`,-2.72,.6,.55,{roughness:.95}));let r=Z(.18,.22,.3,8,`#b96a4a`,2.75,.15,.55);t.add(r);let i=new R(new sm(.26,1),new V({color:`#5c9047`,roughness:1,flatShading:!0}));i.position.set(2.75,.52,.55),i.castShadow=!0,t.add(i);let a=e7(e.name,3.1,{width:520,height:120,bg:`#fff6e2`,color:`#4a3322`,border:e.color,font:`900 66px "Microsoft YaHei", "PingFang SC", sans-serif`});a.position.set(0,3.72,.16),t.add(a),t.traverse(e=>{let t=e;t.isMesh&&(t.castShadow=!0,t.receiveShadow=!0)}),this.scene.add(t)}}buildSpeedBumps(){for(let e of[62,41.5])for(let t=0;t<9;t++){let n=X(.72,.055,.52,t%2==0?`#e8c33a`:`#2e2e2e`,-2.88+t*.72,.035,e,{roughness:.85});n.castShadow=!1,this.scene.add(n)}}buildFlowerPatches(){let e=new cp(new sm(.085,0),new V({color:`#ffffff`,roughness:.85,flatShading:!0}),240),t=[`#f6e27a`,`#ffffff`,`#f4a9c4`,`#c9a6f2`,`#ff9a6b`,`#9fd8ff`],n=p5(5521),r=new ms,i=new L,a=0,o=0;for(;a<240&&o<6e3;){o++;let s=(n()*2-1)*80,c=(n()*2-1)*80;if(Math.abs(s)<4.2||Math.hypot(s,c-8)<17.4||s>18&&s<35&&c>-2&&c<22||s>-42&&s<-12&&c>28&&c<34||s>2&&s<8&&c>35&&c<41||this.isBlocked(s,c,.45))continue;r.position.set(s,.2+n()*.1,c),r.rotation.set(n()*.6,n()*Math.PI*2,n()*.6);let l=.75+n()*.9;r.scale.set(l,l*.8,l),r.updateMatrix(),e.setMatrixAt(a,r.matrix),i.set(t[Math.floor(n()*t.length)]),e.setColorAt(a,i),a++}e.count=a,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=!1,e.receiveShadow=!1,this.scene.add(e)}addTree(e,t,n){let r=new B;r.position.set(e,0,t);let i=new R(new im(.3*n,.46*n,3.3*n,7),new V({color:`#785436`,roughness:1,flatShading:!0}));i.position.y=1.65*n,i.castShadow=!0,i.receiveShadow=!0,r.add(i);let a=new V({color:`#6f4c31`,roughness:1,flatShading:!0});for(let e=0;e<3;e++){let t=e/3*Math.PI*2+.7,i=new R(new im(.08*n,.15*n,1.7*n,5),a);i.position.set(Math.cos(t)*.42*n,(3.35+e*.12)*n,Math.sin(t)*.42*n),i.rotation.z=Math.cos(t)*.62,i.rotation.x=Math.sin(t)*.62,i.castShadow=!0,r.add(i)}let o=new B;o.position.y=4.15*n;let s=Math.abs(Math.sin(e*12.9898+t*78.233)*43758.5453)%1,c=new L(`#ffffff`).lerp(s>.5?new L(`#e8f2c4`):new L(`#ffe9c9`),.28),l=[`#4f8140`,`#5e9147`,`#43723b`,`#6a9a4f`],u=Math.floor(s*4),d=l.map((e,t)=>`#`+new L(l[(t+u)%4]).multiply(c).getHexString()),f=[[0,.3,0,1.55,d[0]],[-1,.1,.3,1.2,d[1]],[1,.15,-.2,1.25,d[2]],[.4,.9,.8,1.05,d[3]],[-.5,.8,-.9,1.1,d[2]],[.2,-.25,1.25,.95,d[1]]];for(let[e,t,r,i,a]of f){let s=new R(new sm(i*n,1),new V({color:a,roughness:1,flatShading:!0}));s.position.set(e*n,t*n,r*n),s.scale.y=.78,s.castShadow=!0,s.receiveShadow=!0,o.add(s)}r.add(o);let p=new R(new lm(.6*n,.96*n,18),new V({color:`#b8a488`,roughness:1}));p.rotation.x=-Math.PI/2,p.position.y=.04,p.receiveShadow=!0,r.add(p);let m=new R(new rm(.6*n,16),new V({color:`#7a6247`,roughness:1}));m.rotation.x=-Math.PI/2,m.position.y=.035,r.add(m),this.scene.add(r),this.swaying.push({group:o,phase:e*.2+t*.1,amp:.024}),this.colliders.push({kind:`circle`,x:e,z:t,r:.48*n,label:`树`}),this.mapTrees.push({x:e,z:t,r:1.1*n})}addVan(e,t){let n=new B;n.position.set(e,0,t),n.add(X(2.2,1.65,4.4,`#e6e0d2`,0,1.2,0)),n.add(X(2.22,.5,4.42,`#a94c3e`,0,.72,0)),n.add(X(1.85,.55,1.5,`#42657f`,0,1.82,1.25)),n.add(X(1.85,.55,1.3,`#3b5a70`,0,1.82,-.5));for(let e of[-1.35,1.35])for(let t of[-1.12,1.12]){let r=Z(.42,.42,.26,12,`#2e2e2d`,t,.42,e);r.rotation.z=Math.PI/2,n.add(r)}let r=e7(`幸福搬家`,1.8,{width:380,height:90,bg:`#e6e0d2`,color:`#76a1c3`,font:`900 54px "Microsoft YaHei", sans-serif`});r.position.set(1.12,1.16,.2),r.rotation.y=Math.PI/2,n.add(r),this.scene.add(n),this.colliders.push({kind:`box`,minX:e-1.25,maxX:e+1.25,minZ:t-2.35,maxZ:t+2.35,label:`面包车`})}addCar(e,t,n){let r=new B;r.position.set(e,0,t),r.add(X(1.9,.78,4,n,0,.78,0)),r.add(X(1.65,.65,2,`#445c6d`,0,1.48,-.15)),r.add(X(1.7,.14,2.05,n,0,1.86,-.15));for(let e of[-1.25,1.25])for(let t of[-.98,.98]){let n=Z(.35,.35,.22,10,`#292929`,t,.35,e);n.rotation.z=Math.PI/2,r.add(n)}this.scene.add(r),this.colliders.push({kind:`box`,minX:e-1.05,maxX:e+1.05,minZ:t-2.1,maxZ:t+2.1,label:`汽车`})}addLamp(e,t){this.scene.add(Z(.075,.11,4.9,8,`#4c5357`,e,2.45,t));let n=X(.55,.2,.3,`#e8e0c8`,e,4.95,t);this.scene.add(n);let r=new R(new um(.16,8,6),new V({color:`#fff2bb`,emissive:`#ffdf88`,emissiveIntensity:.65,roughness:.5}));r.position.set(e,4.76,t),this.scene.add(r),this.colliders.push({kind:`circle`,x:e,z:t,r:.22,label:`路灯`})}addLockers(e,t){let n=new B;n.position.set(e,0,t);let r=[`#e9a34a`,`#5d97c3`,`#d4665d`,`#e2c65f`,`#72aa81`,`#8f79bd`];for(let e=0;e<2;e++)for(let t=0;t<3;t++){let i=X(1.25,1,.7,r[e*3+t],-1.6+t*1.6,.7+e*1.05,0);n.add(i);let a=X(.35,.16,.02,`#2f363b`,-1.6+t*1.6,.56+e*1.05,.36);n.add(a)}n.add(X(5,.3,1,`#7b8083`,0,2.2,-.1));let i=e7(`幸福快递柜`,2.6,{width:360,height:90,bg:`#f3e9d7`,color:`#b34f3c`,font:`900 54px "Microsoft YaHei", sans-serif`});i.position.set(0,2.2,.42),n.add(i),this.scene.add(n),this.colliders.push({kind:`box`,minX:e-2.6,maxX:e+2.6,minZ:t-.5,maxZ:t+.5,label:`快递柜`})}addTrashStation(e,t){let n=new B;n.position.set(e,0,t);let r=[`#3f7f99`,`#4d8f57`,`#6e7275`];for(let e=0;e<3;e++){let t=new B;t.position.set(-1.5+e*1.5,0,0),t.add(Z(.53,.45,1.05,10,r[e],0,.53,0)),t.add(Z(.58,.58,.1,10,`#3c4144`,0,1.12,0)),t.add(X(.58,.16,.04,`#e7e2d4`,0,.72,.49)),n.add(t)}n.add(X(2.6,.15,.9,`#6f6253`,0,1.7,-.65)),this.scene.add(n);for(let n=0;n<3;n++)this.colliders.push({kind:`circle`,x:e-1.5+n*1.5,z:t,r:.6,label:`垃圾桶`})}buildInteractables(){let e=new B;e.position.set(4.5,0,38.2);let t=X(3.6,.06,2.4,`#b9c2a0`,0,.08,0,{roughness:1});t.castShadow=!1,e.add(t),this.scene.add(e),this.addFoodBowl(3.2,36.8,`猫饭盆`,42,4,`埋头干饭，饱食 +42，心情 +4。`),this.addWaterBowl(6.4,36.8),this.addBed(5.3,39),this.addLitterPatch(-5.2,39);let n=new B;n.position.set(7.2,0,38.6),n.add(X(.52,.08,.52,`#b58f63`,0,.04,0)),n.add(Z(.1,.11,1,8,`#d8c59b`,0,.56,0)),n.add(Z(.2,.2,.08,10,`#b58f63`,0,1.1,0)),n.add(X(.3,.04,.04,`#8a6a45`,.22,1.02,0));let r=new R(new um(.09,10,8),new V({color:`#e8707a`,roughness:.9,flatShading:!0}));r.position.set(.34,.9,0),n.add(r),n.traverse(e=>{let t=e;t.isMesh&&(t.castShadow=!0,t.receiveShadow=!0)}),this.scene.add(n),this.colliders.push({kind:`circle`,x:7.2,z:38.6,r:.3,label:`猫抓柱`});let i=new R(new um(.1,10,8),new V({color:`#5aa9d6`,roughness:.9,flatShading:!0}));i.position.set(4.5,.1,37.35),i.castShadow=!0,this.scene.add(i),this.addWaterBowl(12.5,20.5,`公共水碗`),this.addInteractable({id:`notice`,kind:`notice`,label:`看小区公告`,position:new F(2.4,0,29.3),radius:2.5,duration:1,effects:{mood:3},toast:`公告：第一届幸福花园猫王争霸赛筹备中，欢迎各位基米报名。`,noticeText:`猫王争霸赛筹备中`})}addFoodBowl(e,t,n,r,i,a){let o=new B;o.position.set(e,0,t),o.add(Z(.38,.31,.16,10,`#3e8c82`,0,.1,0));let s=new V({color:`#b77e45`,roughness:1});for(let e=0;e<7;e++){let t=new R(new sm(.065+e%3*.012,0),s),n=e/7*Math.PI*2;t.position.set(Math.cos(n)*.16,.18,Math.sin(n)*.16),t.castShadow=!0,o.add(t)}this.scene.add(o),this.addInteractable({id:`food-${e}-${t}`,kind:`food`,label:n,position:new F(e,0,t),radius:2.3,duration:1.2,effects:{hunger:r,mood:i},toast:a})}addWaterBowl(e,t,n=`喝水`){let r=new B;r.position.set(e,0,t),r.add(Z(.4,.3,.14,10,`#7c8e97`,0,.09,0));let i=new R(new rm(.31,18),new V({color:`#72b6d6`,transparent:!0,opacity:.85,roughness:.25}));i.rotation.x=-Math.PI/2,i.position.y=.18,r.add(i),this.waterMeshes.push({mesh:i,baseY:.18}),this.scene.add(r),this.addInteractable({id:`water-${e}-${t}`,kind:`water`,label:n,position:new F(e,0,t),radius:2.3,duration:1.05,effects:{water:50,mood:2},toast:`吨吨吨。水分 +50，心情 +2。`})}addBed(e,t){let n=new B;n.position.set(e,0,t),n.add(X(1.05,.14,1.35,`#8f6247`,0,.17,0)),n.add(X(.92,.17,1.2,`#d85f70`,0,.3,0)),n.add(X(.72,.12,.35,`#f2ded2`,0,.44,-.38));let r=new R(new um(.23,10,6),new V({color:`#fff1dc`,roughness:.9,flatShading:!0}));r.position.set(-.18,.49,.38),r.scale.set(1.2,.55,1),r.castShadow=!0,n.add(r),this.scene.add(n),this.addInteractable({id:`bed-${e}-${t}`,kind:`bed`,label:`猫窝睡一觉`,position:new F(e,0,t),radius:2.3,duration:1.8,effects:{energy:68,mood:6},toast:`你在猫窝里睡成一团，精力 +68，心情 +6。`})}addLitterPatch(e,t){let n=new B;n.position.set(e,0,t);let r=new R(new rm(1.15,14),new V({color:`#82735a`,roughness:1}));r.rotation.x=-Math.PI/2,r.position.y=.05,n.add(r);let i=new V({color:`#5c8748`,roughness:1,flatShading:!0});for(let e=0;e<14;e++){let t=e/14*Math.PI*2,r=new R(new am(.075,.35+e%3*.08,4),i);r.position.set(+Math.cos(t),.18,+Math.sin(t)),r.castShadow=!0,n.add(r)}this.scene.add(n),this.addInteractable({id:`litter-${e}-${t}`,kind:`litter`,label:`草丛里方便一下`,position:new F(e,0,t),radius:2.1,duration:1.35,effects:{needLitter:-100,mood:6},toast:`一身轻松。便意清零，心情 +6。`})}addInteractable(e){this.interactables.push(e)}buildClouds(){let e=new el({color:`#6d7484`,transparent:!0,opacity:.62,fog:!1});for(let t=0;t<11;t++){let n=new B,r=3+t%3;for(let t=0;t<r;t++){let i=new R(new sm(3.1+t%2*1.8,1),e);i.position.set((t-r/2)*4.1,t%2*1.1,t%3*1.6-1.5),i.scale.y=.52,n.add(i)}n.position.set(-95+t*19,42+t%3*7,-78+t*37%140),this.scene.add(n),this.clouds.push({group:n,speed:.5+t%3*.16,phase:t})}}buildBirds(){let e=new el({color:`#39424c`,side:2});for(let t=0;t<11;t++){let n=new B,r=new R(new um(.16,6,5),e);r.scale.set(.55,.5,1.4);let i=new cm(.95,.3),a=new R(i,e);a.position.x=-.46;let o=new R(i,e);o.position.x=.46,n.add(r,a,o);let s=16+t%4*7;this.scene.add(n),this.birds.push({group:n,wingL:a,wingR:o,radius:s,height:19+t%3*5+(t>3?6:0),speed:.14+t%3*.04,angle:t/11*Math.PI*2+t,flap:t*1.3})}}buildFlowerLife(){let e=new cm(.2,.12),t=[`#5f8f45`,`#7fa951`,`#d8b64b`,`#c9873f`],n=p5(9127);for(let r=0;r<48;r++){let i=this.mapTrees[Math.floor(n()*Math.max(1,this.mapTrees.length))],a=new R(e,new el({color:t[r%t.length],side:2,transparent:!0,opacity:.92}));this.scene.add(a),this.leaves.push({mesh:a,cx:i?.x??0,cz:i?.z??8,r:1.5+n()*4,phase:n()*10,speed:.22+n()*.2,fall:.07+n()*.07,spin:1.5+n()*2.5})}let r=[[-32,48],[9,24],[-10,4],[44,42]],i=[`#fff4c4`,`#ffd1e2`,`#ffd98c`,`#d9ecff`];for(let e=0;e<14;e++){let t=new B,n=new el({color:i[e%i.length],side:2}),a=new R(new cm(.2,.16),n);a.position.x=-.1;let o=new R(new cm(.2,.16),n);o.position.x=.1;let s=new R(new nm(.012,.1,2,4),new el({color:`#3c3227`}));s.rotation.x=Math.PI/2,t.add(a,o,s),this.scene.add(t);let c=r[e%r.length];this.butterflies.push({group:t,wingL:a,wingR:o,cx:c[0],cz:c[1],r:1.2+e%3*.8,phase:e*1.7,speed:.5+e%4*.16})}}buildGrassTufts(){let e=new cp(new am(.07,.36,4),new V({color:`#5f8f4a`,roughness:1,flatShading:!0}),260),t=p5(4471),n=new ms,r=0,i=0;for(;r<260&&i<4e3;){i++;let a=(t()*2-1)*82,o=(t()*2-1)*82;if(Math.abs(a)<5.2||Math.hypot(a,o-8)<18.5||a>18&&a<35&&o>-2&&o<22||a>-42&&a<-12&&o>28&&o<34||a>2&&a<8&&o>35&&o<41||this.isBlocked(a,o,.4))continue;n.position.set(a,.14+t()*.06,o),n.rotation.set(0,t()*Math.PI,0);let s=.7+t()*.9;n.scale.set(s,s,s),n.updateMatrix(),e.setMatrixAt(r,n.matrix),r++}e.count=r,e.instanceMatrix.needsUpdate=!0,e.receiveShadow=!0,e.castShadow=!1,this.scene.add(e)}buildFitnessCorner(){let e=17.5,t=new R(new rm(5.6,28),new V({color:`#c9bea8`,roughness:1,flatShading:!0}));t.rotation.x=-Math.PI/2,t.position.set(-25,.02,e),t.receiveShadow=!0,this.scene.add(t);let n=new R(new lm(5.6,6,28),new V({color:`#a8916f`,roughness:1}));n.rotation.x=-Math.PI/2,n.position.set(-25,.025,e),this.scene.add(n);let r=`#3f7fb8`,i=`#e8b53f`,a=`#7a8288`,o=new B;o.position.set(-27.2,0,16.4),o.rotation.y=.5,o.add(Z(.09,.11,1.55,8,r,0,.78,0)),o.add(X(1.5,.08,.08,r,0,1.55,0));for(let e of[-1,1]){let t=new B;t.position.set(e*.55,1.5,0),t.add(X(.035,.95,.035,a,0,-.48,0)),t.add(X(.24,.05,.42,i,0,-.95,.12)),o.add(t),this.swingingProps.push({group:t,phase:e*1.4,amp:.34})}this.scene.add(o),this.colliders.push({kind:`circle`,x:-27.2,z:16.4,r:.75,label:`漫步机`});let s=new B;s.position.set(-24.4,0,15.2),s.add(Z(.09,.11,1.5,8,r,0,.75,0));for(let e of[-1,1]){let t=new R(new dm(.36,.055,8,20),new V({color:i,roughness:.6,metalness:.15}));t.position.set(e*.5,1.22,0),t.rotation.y=Math.PI/2,t.castShadow=!0,s.add(t);for(let t=0;t<3;t++){let n=X(.4,.035,.035,a,e*.5,1.22,0);n.rotation.x=t/3*Math.PI,s.add(n)}s.add(X(.34,.05,.05,a,e*.3,1.22,0))}this.scene.add(s),this.colliders.push({kind:`circle`,x:-24.4,z:15.2,r:.7,label:`太极揉推器`});let c=new B;c.position.set(-22.1,0,18.1);for(let e of[-1,1])c.add(Z(.07,.08,2.3,8,r,e*1.1,1.15,0)),c.add(X(.1,.05,.5,r,e*1.1,.03,0));let l=Z(.045,.045,2.5,8,a,0,2.28,0);l.rotation.z=Math.PI/2,c.add(l);for(let e of[-1,1]){let t=Z(.04,.04,1.5,8,i,e*.35,1.2,.9);t.rotation.x=Math.PI/2,c.add(t);for(let t of[.2,1.6])c.add(Z(.06,.07,1.2,8,r,e*.35,.6,t))}this.scene.add(c),this.colliders.push({kind:`box`,minX:-23.4,maxX:-20.8,minZ:17.7,maxZ:20.1,label:`健身单杠`});let u=e7(`幸福健身角`,2.2,{width:420,height:120,bg:`#2f6d9e`,color:`#fff1c9`,border:`#e8b53f`,font:`900 68px "Microsoft YaHei", "PingFang SC", sans-serif`});u.position.set(-25,2.6,14.1),u.rotation.y=.45,this.scene.add(u);let d=Z(.06,.07,2.7,6,`#6c6259`,-25,1.35,14.1);this.scene.add(d),this.colliders.push({kind:`circle`,x:-25,z:14.1,r:.25,label:`健身角牌`})}buildStoneTable(e,t){let n=new B;n.position.set(e,0,t);let r=Z(.8,.8,.14,16,`#c7c2b5`,0,.78,0),i=Z(.26,.36,.72,10,`#aca698`,0,.36,0),a=new B;a.add(r,i),n.add(a);for(let e=0;e<4;e++){let t=e/4*Math.PI*2+Math.PI/4,r=new B;r.position.set(Math.cos(t)*1.35,0,Math.sin(t)*1.35),r.add(Z(.27,.3,.42,10,`#c7c2b5`,0,.21,0)),n.add(r)}let o=X(.9,.03,.9,`#d9b57a`,0,.86,0,{roughness:.85});n.add(o);let s=p5(Math.floor(e*31+t*7));for(let e=0;e<8;e++){let t=Z(.075,.075,.035,12,e%2==0?`#b5432f`:`#2f3b33`,(s()-.5)*.7,.9,(s()-.5)*.7);t.castShadow=!1,n.add(t)}n.traverse(e=>{let t=e;t.isMesh&&(t.castShadow=!0,t.receiveShadow=!0)}),this.scene.add(n),this.colliders.push({kind:`circle`,x:e,z:t,r:.95,label:`石桌`}),this.addInteractable({id:`stone-table-${e}-${t}`,kind:`rest`,label:`围观石桌下象棋`,position:new F(e,0,t),radius:3,duration:1.3,effects:{mood:8,energy:4},toast:`你蹲在石桌旁看了半盘残局，虽然没看懂，但心情 +8。`})}addBicycle(e,t,n,r,i){let a=new B;a.position.set(t,0,n),a.rotation.y=r,new V({color:i,roughness:.55,metalness:.2,flatShading:!0});let o=new V({color:`#26282a`,roughness:.9,flatShading:!0});for(let e of[-.52,.52]){let t=new R(new dm(.31,.045,6,16),o);t.position.set(0,.33,e),t.rotation.y=Math.PI/2,t.castShadow=!0,a.add(t);let n=Z(.05,.05,.05,8,`#c9c9c9`,0,.33,e);n.rotation.z=Math.PI/2,a.add(n)}let s=X(.04,.04,.9,i,0,.62,0,{metalness:.2,roughness:.55});s.rotation.x=.25;let c=X(.04,.4,.04,`#3c3f42`,0,.68,-.12),l=X(.5,.04,.04,`#3c3f42`,0,.92,.38),u=X(.16,.05,.26,`#2c2c2c`,0,.9,-.14);a.add(s,c,l,u);let d=X(.04,.6,.04,i,0,.62,.42,{roughness:.55,metalness:.2});d.rotation.x=-.2,a.add(d),e.add(a)}buildBikeShed(e,t){let n=new B;n.position.set(e,0,t);let r=X(4.2,.14,7.4,`#4b7ea6`,0,2.55,0,{roughness:.7});r.rotation.z=.08,n.add(r);for(let e of[-1.85,1.85])for(let t of[-3.4,0,3.4])n.add(Z(.07,.08,2.45,8,`#5d6670`,e,1.22,t));let i=[`#e8b53f`,`#3f8fa3`,`#d4665d`,`#6aa878`,`#8f79bd`,`#d9d2c2`];for(let e=0;e<5;e++)this.addBicycle(n,e%2==0?-.8:.8,-2.7+e*1.35,.08*(e%2==0?1:-1),i[e]);let a=e7(`便民停车棚`,2.4,{width:420,height:110,bg:`#f3ead6`,color:`#33587a`,border:`#4b7ea6`,font:`900 66px "Microsoft YaHei", "PingFang SC", sans-serif`});a.position.set(0,2.95,3.72),n.add(a),this.scene.add(n),this.colliders.push({kind:`box`,minX:e-2.1,maxX:e+2.1,minZ:t-3.6,maxZ:t+3.6,label:`停车棚`})}buildBanner(){let e=23.8,t=3.55;for(let n of[-3.55,t])this.scene.add(Z(.075,.095,4.6,8,`#8a8378`,n,2.3,e)),this.colliders.push({kind:`circle`,x:n,z:e,r:.22,label:`横幅立杆`});let n=e7(`幸福花园是我家  文明养宠靠大家`,t*2,{width:900,height:112,bg:`#c7392f`,color:`#ffe9a8`,border:`#f0c35e`,font:`900 68px "Microsoft YaHei", "PingFang SC", sans-serif`});n.position.set(0,4.05,e),this.scene.add(n);let r=X(7.3999999999999995,.07,.07,`#6c655b`,0,4.62,e);this.scene.add(r)}buildSharedBikes(){let e=new B,t=[`#f0c53a`,`#4b9bdb`,`#f0c53a`];for(let n=0;n<3;n++)this.addBicycle(e,-8+n*1.1,67.5,.25,t[n]);this.scene.add(e),this.colliders.push({kind:`box`,minX:-8.6,maxX:-5.6,minZ:67,maxZ:68.6,label:`共享单车`});let n=e7(`共享单车 停放点`,2,{width:420,height:110,bg:`#fff1c9`,color:`#b34f3c`,border:`#e8b53f`,font:`900 52px "Microsoft YaHei", "PingFang SC", sans-serif`});n.position.set(-7.1,1.5,66.6),this.scene.add(n),this.scene.add(Z(.045,.055,1.5,6,`#7a746b`,-7.1,.75,66.62))}buildFireHydrant(e,t){let n=new B;n.position.set(e,0,t);let r=`#c84434`;n.add(Z(.14,.17,.62,10,r,0,.31,0)),n.add(Z(.11,.15,.15,10,r,0,.68,0));let i=new R(new um(.12,10,6),new V({color:r,roughness:.6,flatShading:!0}));i.position.y=.78,i.castShadow=!0,n.add(i);for(let e of[-1,1]){let t=Z(.05,.05,.14,8,`#9e3529`,e*.18,.44,0);t.rotation.z=Math.PI/2,n.add(t)}this.scene.add(n),this.colliders.push({kind:`circle`,x:e,z:t,r:.24,label:`消防栓`})}isBlocked(e,t,n=.35){for(let r of this.colliders)if(r.kind===`box`){if(e>r.minX-n&&e<r.maxX+n&&t>r.minZ-n&&t<r.maxZ+n)return!0}else{let i=e-r.x,a=t-r.z,o=r.r+n;if(i*i+a*a<o*o)return!0}return!1}resolveMovement(e,t,n,r,i=.33){let a=e+n,o=t;this.isBlocked(a,o,i)&&(a=e),o=t+r,this.isBlocked(a,o,i)&&(o=t);let s=this.bounds;return a=Math.max(-s,Math.min(s,a)),o=Math.max(-s,Math.min(s,o)),{x:a,z:o}}nearestInteractable(e,t=2.6){let n=null,r=t;for(let t of this.interactables){if(t.remainingUses!==void 0&&t.remainingUses<=0||t.ttl!==void 0&&t.ttl<=0)continue;let i=Math.hypot(t.position.x-e.x,t.position.z-e.z);i<r&&i<=t.radius&&(n=t,r=i)}return n}setHighlight(e){e?(this.highlightRing.visible=!0,this.highlightRing.position.set(e.position.x,.055,e.position.z)):this.highlightRing.visible=!1}spawnDynamicFood(e,t,n,r,i,a){let o=new B;if(o.position.set(t,0,n),e===`dish`){o.add(Z(.33,.28,.06,10,`#eef1ef`,0,.05,0));let e=new R(new um(.2,9,6),new V({color:`#c6843f`,roughness:.9,flatShading:!0}));e.position.y=.2,e.scale.y=.55,e.castShadow=!0,o.add(e)}else if(e===`fish`){let e=new V({color:`#b6d4e2`,roughness:.55,metalness:.1,flatShading:!0}),t=new R(new um(.26,10,6),e);t.scale.set(.72,.55,1.55),t.position.y=.2,t.castShadow=!0,o.add(t);let n=new R(new am(.2,.34,4),e);n.rotation.x=Math.PI/2,n.position.set(0,.2,-.5),n.castShadow=!0,o.add(n);let r=new R(new um(.035,6,5),new V({color:`#151515`}));r.position.set(.13,.31,.27),o.add(r)}else o.add(X(.9,.62,.72,`#b98e60`,0,.31,0)),o.add(X(.42,.28,.32,`#d7ae78`,.1,.64,.1,{roughness:.95}));this.dynamicGroup.add(o);let s={id:`dynamic-${Math.random().toString(36).slice(2,9)}`,kind:`food`,label:r,position:new F(t,0,n),radius:2.5,duration:1.1,effects:i,toast:a,dynamic:!0,ttl:26,remainingUses:1};return s.mesh=o,this.interactables.push(s),s}removeInteractable(e){let t=this.interactables.indexOf(e);t>=0&&this.interactables.splice(t,1),e.dynamic&&e.mesh&&this.dynamicGroup.remove(e.mesh),this.highlightRing.visible&&this.highlightRing.position.x===e.position.x&&this.highlightRing.position.z===e.position.z&&(this.highlightRing.visible=!1)}clearDynamicFood(){for(let e of[...this.interactables])e.dynamic&&this.removeInteractable(e)}update(e,t){this.time=t;for(let e of this.swaying)e.group.rotation.z=Math.sin(t*.85+e.phase)*e.amp,e.group.rotation.x=Math.cos(t*.7+e.phase)*e.amp*.6;for(let t of this.clouds)t.group.position.x+=t.speed*e,t.group.position.x>96&&(t.group.position.x=-96);for(let e of this.waterMeshes)e.mesh.position.y=e.baseY+Math.sin(t*2.2)*.004;let n=1+Math.sin(t*5)*.06;this.highlightRing.scale.set(n,n,1),this.highlightMat.opacity=.62+Math.sin(t*5)*.2;for(let n of this.birds){n.angle+=n.speed*e;let r=Math.cos(n.angle)*n.radius,i=14+Math.sin(n.angle)*n.radius*.8;n.group.position.set(r,n.height+Math.sin(t*.9+n.flap)*1.4,i),n.group.rotation.y=-n.angle+Math.PI;let a=Math.sin(t*9+n.flap)*.65;n.wingL.rotation.z=a,n.wingR.rotation.z=-a}for(let e of this.leaves){let n=t*e.speed+e.phase,r=(t*e.fall+e.phase*.13)%1,i=e.cx+Math.cos(n)*e.r,a=e.cz+Math.sin(n*1.3)*e.r;e.mesh.position.set(i,7.4*(1-r)+.12,a),e.mesh.rotation.set(n*e.spin,n*.7,n*e.spin*.6)}for(let e of this.butterflies){let n=t*e.speed+e.phase;e.group.position.set(e.cx+Math.sin(n)*e.r,.6+Math.abs(Math.sin(n*2.3))*.5,e.cz+Math.sin(n*2)*e.r*.55),e.group.rotation.y=n*.8;let r=.35+Math.abs(Math.sin(t*14+e.phase))*.85;e.wingL.rotation.y=r,e.wingR.rotation.y=-r}for(let e of this.swingingProps)e.group.rotation.x=Math.sin(t*1.7+e.phase)*e.amp}drawMinimap(e,t,n,r,i,a,o){let s=t/190,c=e=>(e+95)*s,l=e=>(e+95)*s;e.clearRect(0,0,t,n),e.fillStyle=`#789c62`,e.fillRect(0,0,t,n),e.fillStyle=`#c9bb9f`,e.fillRect(c(-3.4),l(8),6.8*s,77*s),e.fillStyle=`#d6c4a4`,e.beginPath(),e.arc(c(0),l(8),17*s,0,Math.PI*2),e.fill(),e.fillStyle=`#c77654`,e.fillRect(c(20),l(-1),14*s,22*s),e.fillStyle=`#d4a66f`,e.fillRect(c(-38),l(29.2),24*s,2.4*s),e.fillStyle=`#c2b79e`,e.beginPath(),e.arc(c(-25),l(17.5),5.6*s,0,Math.PI*2),e.fill(),e.fillStyle=`#4b7ea6`,e.fillRect(c(43.9),l(10.4),4.2*s,7.4*s),e.fillStyle=`#a9a396`,e.beginPath(),e.arc(c(11),l(4.4),1.4*s,0,Math.PI*2),e.fill();for(let t of this.mapBuildings)e.fillStyle=t.color,e.fillRect(c(t.x-t.w/2),l(t.z-t.d/2),t.w*s,t.d*s);for(let t of this.mapTrees)e.fillStyle=`rgba(56, 99, 50, 0.85)`,e.beginPath(),e.arc(c(t.x),l(t.z),Math.max(2.2,t.r*s*.5),0,Math.PI*2),e.fill();e.fillStyle=`#8f3b30`,e.fillRect(c(-4),l(81.5),8*s,1.5*s);let u=(t,n,r,i)=>{e.fillStyle=r,e.beginPath(),e.arc(c(t),l(n),i,0,Math.PI*2),e.fill(),e.strokeStyle=`rgba(30,25,20,0.6)`,e.lineWidth=1,e.stroke()};for(let e of a)u(e.x,e.z,`#5fa4e6`,2.2);for(let e of i){if(!e.active)continue;let t=.7+Math.sin(o*4+e.x)*.2;u(e.x,e.z,`rgba(255,171,78,${t})`,2.4)}e.font=`900 7px "Microsoft YaHei", sans-serif`,e.textAlign=`center`,e.lineWidth=1.5;let d=(t,n,r)=>{e.strokeStyle=`rgba(255,250,235,0.7)`,e.strokeText(t,c(n),l(r)),e.fillStyle=`#3c3227`,e.fillText(t,c(n),l(r))};d(`广场`,0,-1.2),d(`菜市场`,-27,25.2),d(`篮球场`,27,14.2),d(`猫窝`,4.8,44.6),d(`健身角`,-25,9.6);let f=c(r.x),p=l(r.z),m=Math.sin(r.yaw),h=Math.cos(r.yaw),g=-h*4,_=m*4;e.beginPath(),e.moveTo(f+m*8,p+h*8),e.lineTo(f-m*4+g,p-h*4+_),e.lineTo(f-m*4-g,p-h*4-_),e.closePath(),e.fillStyle=`#ffe45a`,e.fill(),e.strokeStyle=`#3b2c1f`,e.lineWidth=1.6,e.stroke()}},n7=document.getElementById(`game-canvas`),r7=document.getElementById(`preview-canvas`),i7=window.matchMedia(`(pointer: coarse)`).matches,a7=i7?1.5:2,o7=!1,s7=!1;async function c7(){if(!i7||o7||s7)return o7;s7=!0;let e=screen.orientation,t=async()=>{if(!e?.lock)return!1;try{return await e.lock(`landscape`),!0}catch{return!1}};try{if(!(o7=await t())){try{let e=document.documentElement;!document.fullscreenElement&&e.requestFullscreen&&await e.requestFullscreen({navigationUI:`hide`}).catch(()=>void 0)}catch{}!o7&&document.fullscreenElement&&(o7=await t())}}catch{o7=!1}finally{s7=!1}return o7}if(i7){let e=()=>{o7||c7()};document.addEventListener(`pointerdown`,e,{passive:!0}),document.addEventListener(`touchend`,e,{passive:!0})}document.addEventListener(`fullscreenchange`,()=>{!document.fullscreenElement&&o7&&(o7=!1)}),rx();var l7=new u6({canvas:n7,antialias:!0,powerPreference:`high-performance`});l7.setPixelRatio(Math.min(window.devicePixelRatio||1,a7));var u7=nx();l7.setSize(u7.width,u7.height,!1),l7.outputColorSpace=rn,l7.toneMapping=4,l7.toneMappingExposure=1.05,l7.shadowMap.enabled=!0,l7.shadowMap.type=2;var d7=new md,f7=new t7(d7),p7=new ad(58,u7.width/Math.max(1,u7.height),.08,340);d7.add(p7);var m7=new h6,Q=new f5;if(window.location.hostname.endsWith(`.github.io`)&&!new URLSearchParams(window.location.search).get(`server`)){let e=document.getElementById(`start-online-btn`);if(e){e.disabled=!0;let t=e.querySelector(`span`);t&&(t.textContent=`🌐 联机猫猫斗（需要云端服务器）`);let n=e.querySelector(`b`);n&&(n.textContent=`当前是静态单机版；完整联机请使用云端服务器版`)}document.querySelector(`.room-join-row`)?.classList.add(`hidden`)}var h7=new a5(r7);h7.setAppearance(Q.getAppearance());var $=new _x(d7,f7,Q,m7);$.setDifficulty(Q.getDifficulty()),Q.onDifficultyChange=e=>$.setDifficulty(e);var g7=null,_7=new B,e9=new B,t9=new B;{let e=new V({color:`#f7efe0`,roughness:.86}),t=new V({color:`#d9a066`,roughness:.86}),n=(n,r)=>{let i=new R(new nm(.055,.24,4,8),t);i.position.set(0,.12,.1),i.rotation.x=1.05;let a=new R(new um(1,12,10),e);a.scale.set(.095,.06,.145),a.position.set(0,0,0),n.add(i,a);for(let t=-1;t<=1;t++){let r=new R(new um(.036,8,6),e);r.position.set(t*.052,.012,.115),n.add(r)}n.position.set(r*.6,-.49,-1.05),n.rotation.set(-.35,r*.16,r*.08),_7.add(n)};n(e9,-1),n(t9,1),_7.scale.setScalar(.55),p7.add(_7)}function n9(e){let t=$.started&&$.firstPerson&&$.state!==`down`&&!($.player.busy&&$.player.busy.pose===`sleep`);if(_7.visible=t,!t)return;let n=$.player.moving?Math.sin(e*11):0,r=Math.sin(e*2.2)*.006;e9.position.set(-.6,-.49+r+n*.045,-1.05+n*.07),t9.position.set(.6,-.49+r-n*.045,-1.05-n*.07),e9.rotation.set(-.35,-.16+n*.08,-.08),t9.rotation.set(-.35,.16-n*.08,.08);let i=$.battle?.self.action;if(i&&(i.type===`attack`||i.type===`heavy`)){let e=Math.min(1,i.t/Math.max(.01,i.duration)),t=Math.sin(e*Math.PI);t9.position.set(.52-t*.3,-.47+t*.34,-1.05-t*.42),t9.rotation.set(-.35-t*.95,.34-t*.5,.08)}else if(i&&i.type===`x`){let e=Math.min(1,i.t/Math.max(.01,i.duration)),t=Math.sin(e*Math.PI);e9.position.y+=t*.14,t9.position.y+=t*.14,e9.position.z-=t*.16,t9.position.z-=t*.16}else if($.battle?.grapple){let t=Math.abs(Math.sin(e*14));t9.position.z-=t*.22,e9.position.z-=(1-t)*.16}else i&&i.type===`g`&&(e9.position.y+=.1+Math.sin(e*4)*.015,t9.position.y+=.1+Math.sin(e*4+1)*.015);let a=$.player.model.appearance.fur,o=e9.children[0];o&&o.material instanceof V&&o.material.color.set(a).lerp(new L(`#fff3e2`),.25)}var r9=!1,i9=0,a9=null,o9=0,s9=0,c9=0,l9=!1,u9={KeyW:`forward`,ArrowUp:`forward`,KeyS:`back`,ArrowDown:`back`,KeyA:`left`,ArrowLeft:`left`,KeyD:`right`,ArrowRight:`right`},d9={KeyQ:`q`,KeyC:`c`,KeyG:`g`,KeyX:`x`,KeyF:`f`,KeyT:`t`};function f9(){if(!i7&&$.started)try{let e=n7.requestPointerLock();e&&typeof e.catch==`function`&&e.catch(()=>void 0)}catch{}}function p9(){if(!r9){r9=!0,c7();try{let e=n7.requestPointerLock();e&&typeof e.catch==`function`&&e.catch(()=>void 0)}catch{}m7.init(),$.begin(Q.getAppearance()),Q.hideStartScreen(),h7.setVisible(!1),n7.focus(),m9()}}function m9(){if(!$.started)return;if(i7){Q.setPointerLocked(!0);return}let e=document.pointerLockElement===n7;Q.setPointerLocked(e)}Q.onStart=p9,Q.onActionDown=e=>{Q.isHelpOpen||$.actionDown(e)},Q.onActionUp=e=>$.actionUp(e),Q.onAppearanceChange=e=>h7.setAppearance(e),Q.onToggleView=()=>$.toggleView(),Q.onToggleMute=()=>{let e=m7.toggleMute();return e&&m7.chantStop(),e},Q.onTouchInteract=()=>{Q.isHelpOpen||$.interact()},Q.onUiClick=()=>m7.uiClick(),Q.onRandomEvent=()=>{Q.isHelpOpen||$.triggerDemoEvent()},Q.onResetProfile=()=>$.resetProfile(),Q.setVoiceLabel(m7.isVoiceEnabled),Q.onToggleVoice=()=>{let e=m7.toggleVoice();return e||m7.chantStop(),e};async function h9(e=`create`,t=``){if(g7||$.online)return;Q.setNetStatus(e===`join`?`加入房间中…`:`创建房间中…`,`warn`);let n=new i5;n.onSnapshot=e=>{$.applyNetSnapshot(e),e.roomCode&&Q.setRoomCode(e.roomCode)},n.onEvent=e=>$.handleNetEvent(e),n.onStatus=(e,t)=>{e===`online`?Q.setNetStatus(`联机中`,`online`):e===`connecting`||e===`reconnecting`?Q.setNetStatus(t,`warn`):e===`error`?(Q.setNetStatus(null),Q.setRoomCode(null),Q.toast(`${t}，已留在单机模式（刷新页面可重试）。`,`bad`,4600),$.online&&$.setOnline(null),g7=null):e===`left`&&(Q.setNetStatus(null),Q.setRoomCode(null))};try{e===`join`?await n.joinRoomByCode(t,$.player.name,$.getTitle(),Q.getAppearance()):await n.createRoom($.player.name,$.getTitle(),Q.getAppearance()),g7=n,$.setOnline(n,n.sessionId)}catch{g7=null,Q.setNetStatus(null),Q.setRoomCode(null),Q.toast(e===`join`?`加入房间失败：房间码不存在或房间已关闭。`:`联机服务器没开或创建房间失败，已留在单机模式。`,`bad`,4200)}}Q.onStartOnline=()=>{p9(),h9(`create`)},Q.onJoinRoom=e=>{p9(),h9(`join`,e)},n7.addEventListener(`click`,()=>{$.started&&(Q.isHelpOpen||performance.now()<i9||document.pointerLockElement!==n7&&f9())}),n7.addEventListener(`contextmenu`,e=>e.preventDefault()),document.addEventListener(`pointerlockchange`,()=>{m9()}),document.addEventListener(`pointerlockerror`,()=>{m9()}),document.addEventListener(`mousemove`,e=>{document.pointerLockElement===n7&&$.started&&!Q.isHelpOpen&&$.look(e.movementX,e.movementY)}),window.addEventListener(`keydown`,e=>{if(e.code===`Escape`&&Q.isHelpOpen){Q.toggleHelp(!1);return}if(e.code===`KeyH`&&$.started&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault(),e.repeat||Q.toggleHelp();return}if(!$.started||Q.isHelpOpen||e.ctrlKey||e.metaKey||e.altKey)return;let t=u9[e.code];if(t){e.preventDefault(),$.setMoveKey(t,!0);return}if(e.repeat)return;let n=d9[e.code];if(n)e.preventDefault(),m7.uiClick(),$.actionDown(n);else switch(e.code){case`KeyE`:e.preventDefault(),$.interact();break;case`KeyV`:e.preventDefault(),$.toggleView();break;case`KeyR`:e.preventDefault(),$.resetCamera();break;case`KeyM`:{e.preventDefault();let t=m7.toggleMute();t&&m7.chantStop(),Q.setMuteLabel(t);break}case`KeyN`:{e.preventDefault();let t=m7.toggleVoice();t||m7.chantStop(),Q.setVoiceLabel(t),Q.toast(t?`语音已开启`:`语音已关闭（猫叫 / 音效 / BGM 不受影响）`,``,1800)}}}),window.addEventListener(`keyup`,e=>{let t=u9[e.code];if(t){$.setMoveKey(t,!1);return}let n=d9[e.code];n&&$.actionUp(n)});function g9(){$.setMoveKey(`forward`,!1),$.setMoveKey(`back`,!1),$.setMoveKey(`left`,!1),$.setMoveKey(`right`,!1),$.setTouchMove(0,0),$.actionUp(`f`),$.actionUp(`t`),tS!==null&&(tS=null,eS.style.transform=`translate(0px, 0px)`),a9=null,c9=0}window.addEventListener(`blur`,g9),document.addEventListener(`visibilitychange`,()=>{document.hidden&&g9()});var _9=document.getElementById(`touch-stick`),eS=document.getElementById(`touch-knob`),tS=null;function nS(e){let t=_9.getBoundingClientRect(),n=t.left+t.width/2,r=t.top+t.height/2,i=ix(e.clientX-n,e.clientY-r),a=i.dx/(t.width/2),o=-i.dy/(t.height/2),s=Math.hypot(a,o);s>1&&(a/=s,o/=s),$.setTouchMove(a,o),eS.style.transform=`translate(${(a*30).toFixed(1)}px, ${(-o*30).toFixed(1)}px)`}_9.addEventListener(`pointerdown`,e=>{if($.started){e.preventDefault(),tS=e.pointerId;try{_9.setPointerCapture(e.pointerId)}catch{}nS(e)}}),_9.addEventListener(`pointermove`,e=>{e.pointerId===tS&&nS(e)});function rS(e){e.pointerId===tS&&(tS=null,$.setTouchMove(0,0),eS.style.transform=`translate(0px, 0px)`)}_9.addEventListener(`pointerup`,rS),_9.addEventListener(`pointercancel`,rS),n7.addEventListener(`pointerdown`,e=>{if($.started&&!Q.isHelpOpen&&document.pointerLockElement!==n7&&(e.pointerType!==`mouse`||e.button===0||e.button===2)&&a9===null){e.pointerType===`touch`&&e.preventDefault(),a9=e.pointerId,o9=e.clientX,s9=e.clientY,c9=0,l9=e.pointerType===`mouse`;try{n7.setPointerCapture(e.pointerId)}catch{}}}),n7.addEventListener(`pointermove`,e=>{if(e.pointerId!==a9)return;let t=ix(e.clientX-o9,e.clientY-s9);if(o9=e.clientX,s9=e.clientY,t.dx===0&&t.dy===0)return;c9+=Math.hypot(t.dx,t.dy);let n=e.pointerType===`touch`?1.35:1.12;$.look(t.dx*n,t.dy*n)});function iS(e){e.pointerId===a9&&(a9=null,l9&&c9>6&&(i9=performance.now()+350),c9=0)}n7.addEventListener(`pointerup`,iS),n7.addEventListener(`pointercancel`,iS),n7.addEventListener(`lostpointercapture`,iS);var aS=new F,oS=new F,sS=new F,cS=58;function lS(e,t){if(!$.started){_7.visible=!1,_7.position.set(0,0,0);let e=t*.036+.5;p7.position.set(Math.sin(e)*47,15.5,8+Math.cos(e)*47),p7.lookAt(0,4.6,7),p7.fov=46,Math.abs(p7.fov-cS)>.01&&(cS=p7.fov,p7.updateProjectionMatrix()),p7.updateMatrixWorld();return}let n=p7.aspect<.78,r=$.cameraYaw,i=$.cameraPitch,a=Math.cos(i),o=Math.sin(i);aS.set(Math.sin(r)*a,-o,Math.cos(r)*a);let s=$.player.model.appearance.size,c=$.player.pos,l=$.state===`battle`,u=$.camPunch;if($.firstPerson){let e=1.02*s;p7.position.set(c.x+Math.sin(r)*.14,c.y+e,c.z+Math.cos(r)*.14),p7.lookAt(p7.position.x+aS.x,p7.position.y+aS.y,p7.position.z+aS.z),p7.fov=72-u*3,_7.position.set(0,Math.sin(t*11)*0,0)}else if(l&&$.battle){let e=$.battle.npc.pos;oS.set((c.x+e.x)/2,c.y+1.04*s+.08,(c.z+e.z)/2);let t=-Math.sin(r),i=-Math.cos(r),l=-Math.cos(r),d=Math.sin(r),f=(n?5.15:4.85)-u*.55,p=n?.45:1.08,m=f;for(let e=1;e<=12;e++){let n=f*e/12,r=oS.x+t*a*n+l*p,o=oS.z+i*a*n+d*p;if(f7.isBlocked(r,o,.28)){m=Math.max(.9,n-.55);break}}sS.set(oS.x+t*a*m+l*p,oS.y+o*m+.22,oS.z+i*a*m+d*p),sS.y<.38&&(sS.y=.38),p7.position.copy(sS),p7.lookAt(oS),p7.fov=(n?76:58)-u*3.2}else{oS.set(c.x,c.y+1.02*s,c.z);let e=6.35,t=e;for(let n=1;n<=12;n++){let i=e*n/12,o=oS.x-Math.sin(r)*a*i,s=oS.z-Math.cos(r)*a*i;if(f7.isBlocked(o,s,.28)){t=Math.max(.9,i-.55);break}}sS.set(oS.x-aS.x*t,oS.y-aS.y*t,oS.z-aS.z*t),sS.y<.38&&(sS.y=.38),p7.position.copy(sS),p7.lookAt(oS),p7.fov=(n?64:58)-u*2.4}if($.shake>0){let e=$.shake;p7.position.x+=(Math.random()-.5)*e*.36,p7.position.y+=(Math.random()-.5)*e*.32,p7.rotateZ((Math.random()-.5)*e*.045)}n9(t),Math.abs(p7.fov-cS)>.01&&(cS=p7.fov,p7.updateProjectionMatrix()),p7.updateMatrixWorld()}function uS(){rx();let{width:e,height:t}=nx();l7.setPixelRatio(Math.min(window.devicePixelRatio||1,a7)),l7.setSize(e,t,!1),p7.aspect=e/Math.max(1,t),p7.updateProjectionMatrix(),h7.resize()}window.addEventListener(`resize`,uS),uS();var dS=performance.now(),fS=0;function pS(e){requestAnimationFrame(pS);let t=(e-dS)/1e3;dS=e;let n=Math.min(Math.max(t,0),.05);Q.isHelpOpen||(fS+=n,$.update(n),f7.update(n,fS)),lS(n,fS),$.started?$.updateNameplates(p7):h7.render(n),l7.render(d7,p7)}requestAnimationFrame(pS),window.__garden={game:$,world:f7,ui:Q,audio:m7,renderer:l7,camera:p7,preview:h7,start:p9,connectOnline:h9,getNet:()=>g7};