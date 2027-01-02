/* 3D: three.js r180
The MIT License

Copyright © 2010-2025 three.js authors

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
var gc="180",Jn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},$n={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},vc=0,Ga=1,_c=2;var Va=1,yc=2,Rn=3,Qn=0,nn=1,Zt=2,ei=0,bs=1,Wa=2,ja=3,Xa=4,Mr=5,Xi=100,xc=101,bc=102,Mc=103,Sc=104,wc=200,Sr=201,Tc=202,Ec=203,Ac=204,wr=205,Rc=206,Cc=207,kc=208,Pc=209,Ic=210,Dc=211,zc=212,Lc=213,Uc=214,Tr=0,Er=1,Ar=2,Ms=3,Rr=4,Cr=5,Zi=6,kr=7,Nc=0,Fc=1,Oc=2,bn=0,Bc=1,Hc=2,Gc=3,Vc=4,Wc=5,jc=6,Xc=7;var qi=301,ui=302,Yi=303,Pr=304,Ss=306,ws=1000,Zc=1001,qc=1002,Ki=1003,Yc=1004;var Ts=1005;var Cn=1006,Ir=1007;var Ji=1008;var ti=1009,Kc=1010,Jc=1011,Es=1012,Za=1013,$i=1014,kn=1015,As=1016,qa=1017,Ya=1018,Qi=1020,$c=35902,Qc=35899,eh=1021,th=1022,sn=1023,Dr=1026,Rs=1027,nh=1028,Ka=1029,ih=1030,Ja=1031;var $a=1033,zr=33776,Lr=33777,Ur=33778,Nr=33779,Qa=35840,eo=35841,to=35842,no=35843,io=36196,so=37492,ro=37496,ao=37808,oo=37809,lo=37810,co=37811,ho=37812,uo=37813,fo=37814,po=37815,mo=37816,go=37817,vo=37818,_o=37819,yo=37820,xo=37821,bo=36492,Mo=36494,So=36495,wo=36283,To=36284,Eo=36285,Ao=36286;var sh=3201;var rh=0,ah=1,fi="",Fr="srgb",Cs="srgb-linear",Ro="linear",ft="srgb";var oh=512,lh=513,ch=514,Co=515,hh=516,dh=517,uh=518,fh=519;var ko="300 es",Po=2000;class Hn{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kl=1234567,ys=Math.PI/180,Vi=180/Math.PI;function es(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(It[e&255]+It[e>>8&255]+It[e>>16&255]+It[e>>24&255]+"-"+It[t&255]+It[t>>8&255]+"-"+It[t>>16&15|64]+It[t>>24&255]+"-"+It[n&63|128]+It[n>>8&255]+"-"+It[n>>16&255]+It[n>>24&255]+It[i&255]+It[i>>8&255]+It[i>>16&255]+It[i>>24&255]).toLowerCase()}function qe(e,t,n){return Math.max(t,Math.min(n,e))}function Io(e,t){return(e%t+t)%t}function gu(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function vu(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function xs(e,t,n){return(1-n)*e+n*t}function _u(e,t,n,i){return xs(e,t,1-Math.exp(-n*i))}function yu(e,t=1){return t-Math.abs(Io(e,t*2)-t)}function xu(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function bu(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function Mu(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Su(e,t){return e+Math.random()*(t-e)}function wu(e){return e*(0.5-Math.random())}function Tu(e){if(e!==void 0)Kl=e;let t=Kl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Eu(e){return e*ys}function Au(e){return e*Vi}function Ru(e){return(e&e-1)===0&&e!==0}function Cu(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function ku(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Pu(e,t,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),l=a(n/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),m=r((i-t)/2),v=a((i-t)/2);switch(s){case"XYX":e.set(o*h,l*d,l*u,o*c);break;case"YZY":e.set(l*u,o*h,l*d,o*c);break;case"ZXZ":e.set(l*d,l*u,o*h,o*c);break;case"XZX":e.set(o*h,l*v,l*m,o*c);break;case"YXY":e.set(l*m,o*h,l*v,o*c);break;case"ZYZ":e.set(l*v,l*m,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hi(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error("Invalid component type.")}}function Ot(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error("Invalid component type.")}}var Do={DEG2RAD:ys,RAD2DEG:Vi,generateUUID:es,clamp:qe,euclideanModulo:Io,mapLinear:gu,inverseLerp:vu,lerp:xs,damp:_u,pingpong:yu,smoothstep:xu,smootherstep:bu,randInt:Mu,randFloat:Su,randFloatSpread:wu,seededRandom:Tu,degToRad:Eu,radToDeg:Au,isPowerOfTwo:Ru,ceilPowerOfTwo:Cu,floorPowerOfTwo:ku,setQuaternionFromProperEuler:Pu,normalize:Ot,denormalize:Hi};class Ge{constructor(e=0,t=0){Ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Mn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],d=s[r+0],u=s[r+1],m=s[r+2],v=s[r+3];if(a===0){e[t+0]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=u,e[t+2]=m,e[t+3]=v;return}if(h!==v||o!==d||l!==u||c!==m){let _=1-a,f=o*d+l*u+c*m+h*v,p=f>=0?1:-1,R=1-f*f;if(R>Number.EPSILON){let w=Math.sqrt(R),P=Math.atan2(w,f*p);_=Math.sin(_*P)/w,a=Math.sin(a*P)/w}let b=a*p;if(o=o*_+d*b,l=l*_+u*b,c=c*_+m*b,h=h*_+v*b,_===1-a){let w=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=w,l*=w,c*=w,h*=w}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=s[r],d=s[r+1],u=s[r+2],m=s[r+3];return e[t]=a*m+c*h+o*u-l*d,e[t+1]=o*m+c*d+l*h-a*u,e[t+2]=l*m+c*u+a*d-o*h,e[t+3]=c*m-a*h-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),h=a(s/2),d=o(n/2),u=o(i/2),m=o(s/2);switch(r){case"XYZ":this._x=d*c*h+l*u*m,this._y=l*u*h-d*c*m,this._z=l*c*m+d*u*h,this._w=l*c*h-d*u*m;break;case"YXZ":this._x=d*c*h+l*u*m,this._y=l*u*h-d*c*m,this._z=l*c*m-d*u*h,this._w=l*c*h+d*u*m;break;case"ZXY":this._x=d*c*h-l*u*m,this._y=l*u*h+d*c*m,this._z=l*c*m+d*u*h,this._w=l*c*h-d*u*m;break;case"ZYX":this._x=d*c*h-l*u*m,this._y=l*u*h+d*c*m,this._z=l*c*m-d*u*h,this._w=l*c*h+d*u*m;break;case"YZX":this._x=d*c*h+l*u*m,this._y=l*u*h+d*c*m,this._z=l*c*m-d*u*h,this._w=l*c*h-d*u*m;break;case"XZY":this._x=d*c*h-l*u*m,this._y=l*u*h-d*c*m,this._z=l*c*m+d*u*h,this._w=l*c*h+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10],d=n+a+h;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(c-o)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>a&&n>h){let u=2*Math.sqrt(1+n-a-h);this._w=(c-o)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(a>h){let u=2*Math.sqrt(1+a-n-h);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+h-n-a);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(o+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,r=this._w,a=r*e._w+n*e._x+i*e._y+s*e._z;if(a<0)this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a;else this.copy(e);if(a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let o=1-a*a;if(o<=Number.EPSILON){let u=1-t;return this._w=u*r+t*this._w,this._x=u*n+t*this._x,this._y=u*i+t*this._y,this._z=u*s+t*this._z,this.normalize(),this}let l=Math.sqrt(o),c=Math.atan2(l,a),h=Math.sin((1-t)*c)/l,d=Math.sin(t*c)/l;return this._w=r*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,n=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),h=2*(s*n-r*t);return this.x=t+o*l+r*h-a*c,this.y=n+o*c+a*l-s*h,this.z=i+o*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xa.copy(this).projectOnVector(e),this.sub(xa)}reflect(e){return this.sub(xa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var xa=new I,Jl=new Mn;class Ve{constructor(e,t,n,i,s,r,a,o,l){if(Ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],d=n[2],u=n[5],m=n[8],v=i[0],_=i[3],f=i[6],p=i[1],R=i[4],b=i[7],w=i[2],P=i[5],A=i[8];return s[0]=r*v+a*p+o*w,s[3]=r*_+a*R+o*P,s[6]=r*f+a*b+o*A,s[1]=l*v+c*p+h*w,s[4]=l*_+c*R+h*P,s[7]=l*f+c*b+h*A,s[2]=d*v+u*p+m*w,s[5]=d*_+u*R+m*P,s[8]=d*f+u*b+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=c*r-a*l,d=a*o-c*s,u=l*s-r*o,m=t*h+n*d+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=h*v,e[1]=(i*l-c*n)*v,e[2]=(a*n-i*r)*v,e[3]=d*v,e[4]=(c*t-i*o)*v,e[5]=(i*s-a*t)*v,e[6]=u*v,e[7]=(n*o-l*t)*v,e[8]=(r*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ba.makeScale(e,t)),this}rotate(e){return this.premultiply(ba.makeRotation(-e)),this}translate(e,t){return this.premultiply(ba.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var ba=new Ve;function zo(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Wi(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function ph(){let e=Wi("canvas");return e.style.display="block",e}var $l={};function ji(e){if(e in $l)return;$l[e]=!0,console.warn(e)}function mh(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Ql=new Ve().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),ec=new Ve().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Iu(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=On(s.r),s.g=On(s.g),s.b=On(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ji("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ji("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,r)}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:Ql,fromXYZ:ec,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:Ql,fromXYZ:ec,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var $e=Iu();function On(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Gi(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Ri;class Lo{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Ri===void 0)Ri=Wi("canvas");Ri.width=e.width,Ri.height=e.height;let i=Ri.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Ri}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Wi("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=On(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(On(t[n]/255)*255);else t[n]=On(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Du=0;class ks{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(t instanceof VideoFrame)e.set(t.displayHeight,t.displayWidth,0);else if(t!==null)e.set(t.width,t.height,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Ma(i[r].image));else s.push(Ma(i[r]))}else s=Ma(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Ma(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return Lo.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var zu=0,Sa=new I;class Ct extends Hn{constructor(e=Ct.DEFAULT_IMAGE,t=Ct.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Ct.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=es(),this.name="",this.source=new ks(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(Sa).x}get height(){return this.source.getSize(Sa).y}get depth(){return this.source.getSize(Sa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=300;Ct.DEFAULT_ANISOTROPY=1;class xt{constructor(e=0,t=0,n=0,i=1){xt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);if(t<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/t,this.y=e.y/t,this.z=e.z/t;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],h=o[8],d=o[1],u=o[5],m=o[9],v=o[2],_=o[6],f=o[10];if(Math.abs(c-d)<0.01&&Math.abs(h-v)<0.01&&Math.abs(m-_)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(h+v)<0.1&&Math.abs(m+_)<0.1&&Math.abs(l+u+f-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(l+1)/2,b=(u+1)/2,w=(f+1)/2,P=(c+d)/4,A=(h+v)/4,k=(m+_)/4;if(R>b&&R>w)if(R<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(R),i=P/n,s=A/n;else if(b>w)if(b<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(b),n=P/i,s=k/i;else if(w<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(w),n=A/s,i=k/s;return this.set(n,i,s,t),this}let p=Math.sqrt((_-m)*(_-m)+(h-v)*(h-v)+(d-c)*(d-c));if(Math.abs(p)<0.001)p=1;return this.x=(_-m)/p,this.y=(h-v)/p,this.z=(d-c)/p,this.w=Math.acos((l+u+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Uo extends Hn{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new Ct(i);this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(e!==null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new ks(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null)this.depthTexture=e.depthTexture.clone();return this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gn extends Uo{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class Or extends Ct{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ps extends Ct{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pn{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gn.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,gn);else gn.fromBufferAttribute(s,r);gn.applyMatrix4(e.matrixWorld),this.expandByPoint(gn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();ir.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();ir.copy(n.boundingBox)}ir.applyMatrix4(e.matrixWorld),this.union(ir)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gn),gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ms),sr.subVectors(this.max,ms),Ci.subVectors(e.a,ms),ki.subVectors(e.b,ms),Pi.subVectors(e.c,ms),jn.subVectors(ki,Ci),Xn.subVectors(Pi,ki),li.subVectors(Ci,Pi);let t=[0,-jn.z,jn.y,0,-Xn.z,Xn.y,0,-li.z,li.y,jn.z,0,-jn.x,Xn.z,0,-Xn.x,li.z,0,-li.x,-jn.y,jn.x,0,-Xn.y,Xn.x,0,-li.y,li.x,0];if(!wa(t,Ci,ki,Pi,sr))return!1;if(t=[1,0,0,0,1,0,0,0,1],!wa(t,Ci,ki,Pi,sr))return!1;return rr.crossVectors(jn,Xn),t=[rr.x,rr.y,rr.z],wa(t,Ci,ki,Pi,sr)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(gn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Dn),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Dn=[new I,new I,new I,new I,new I,new I,new I,new I],gn=new I,ir=new Pn,Ci=new I,ki=new I,Pi=new I,jn=new I,Xn=new I,li=new I,ms=new I,sr=new I,rr=new I,ci=new I;function wa(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){ci.fromArray(e,r);let o=s.x*Math.abs(ci.x)+s.y*Math.abs(ci.y)+s.z*Math.abs(ci.z),l=t.dot(ci),c=n.dot(ci),h=i.dot(ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Lu=new Pn,gs=new I,Ta=new I;class Is{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Lu.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gs.subVectors(e,this.center);let t=gs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(gs,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Ta.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gs.copy(e.center).add(Ta)),this.expandByPoint(gs.copy(e.center).sub(Ta));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var zn=new I,Ea=new I,ar=new I,Zn=new I,Aa=new I,or=new I,Ra=new I;class ts{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zn.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return zn.copy(this.origin).addScaledVector(this.direction,t),zn.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Ea.copy(e).add(t).multiplyScalar(0.5),ar.copy(t).sub(e).normalize(),Zn.copy(this.origin).sub(Ea);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(ar),a=Zn.dot(this.direction),o=-Zn.dot(ar),l=Zn.lengthSq(),c=Math.abs(1-r*r),h,d,u,m;if(c>0)if(h=r*o-a,d=r*a-o,m=s*c,h>=0)if(d>=-m)if(d<=m){let v=1/c;h*=v,d*=v,u=h*(h+r*d+2*a)+d*(r*h+d+2*o)+l}else d=s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;else d=-s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;else if(d<=-m)h=Math.max(0,-(-r*s+a)),d=h>0?-s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else if(d<=m)h=0,d=Math.min(Math.max(-s,-o),s),u=d*(d+2*o)+l;else h=Math.max(0,-(r*s+a)),d=h>0?s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else d=r>0?-s:s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(Ea).addScaledVector(ar,d);return u}intersectSphere(e,t){zn.subVectors(e.center,this.origin);let n=zn.dot(this.direction),i=zn.dot(zn)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;if(l>=0)n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l;else n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l;if(c>=0)s=(e.min.y-d.y)*c,r=(e.max.y-d.y)*c;else s=(e.max.y-d.y)*c,r=(e.min.y-d.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)a=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h;else a=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,zn)!==null}intersectTriangle(e,t,n,i,s){Aa.subVectors(t,e),or.subVectors(n,e),Ra.crossVectors(Aa,or);let r=this.direction.dot(Ra),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Zn.subVectors(this.origin,e);let o=a*this.direction.dot(or.crossVectors(Zn,or));if(o<0)return null;let l=a*this.direction.dot(Aa.cross(Zn));if(l<0)return null;if(o+l>r)return null;let c=-a*Zn.dot(Ra);if(c<0)return null;return this.at(c/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ot{constructor(e,t,n,i,s,r,a,o,l,c,h,d,u,m,v,_){if(ot.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,h,d,u,m,v,_)}set(e,t,n,i,s,r,a,o,l,c,h,d,u,m,v,_){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=s,f[5]=r,f[9]=a,f[13]=o,f[2]=l,f[6]=c,f[10]=h,f[14]=d,f[3]=u,f[7]=m,f[11]=v,f[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ot().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ii.setFromMatrixColumn(e,0).length(),s=1/Ii.setFromMatrixColumn(e,1).length(),r=1/Ii.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=r*c,u=r*h,m=a*c,v=a*h;t[0]=o*c,t[4]=-o*h,t[8]=l,t[1]=u+m*l,t[5]=d-v*l,t[9]=-a*o,t[2]=v-d*l,t[6]=m+u*l,t[10]=r*o}else if(e.order==="YXZ"){let d=o*c,u=o*h,m=l*c,v=l*h;t[0]=d+v*a,t[4]=m*a-u,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-a,t[2]=u*a-m,t[6]=v+d*a,t[10]=r*o}else if(e.order==="ZXY"){let d=o*c,u=o*h,m=l*c,v=l*h;t[0]=d-v*a,t[4]=-r*h,t[8]=m+u*a,t[1]=u+m*a,t[5]=r*c,t[9]=v-d*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let d=r*c,u=r*h,m=a*c,v=a*h;t[0]=o*c,t[4]=m*l-u,t[8]=d*l+v,t[1]=o*h,t[5]=v*l+d,t[9]=u*l-m,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let d=r*o,u=r*l,m=a*o,v=a*l;t[0]=o*c,t[4]=v-d*h,t[8]=m*h+u,t[1]=h,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=u*h+m,t[10]=d-v*h}else if(e.order==="XZY"){let d=r*o,u=r*l,m=a*o,v=a*l;t[0]=o*c,t[4]=-h,t[8]=l*c,t[1]=d*h+v,t[5]=r*c,t[9]=u*h-m,t[2]=m*h-u,t[6]=a*c,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Uu,e,Nu)}lookAt(e,t,n){let i=this.elements;if(en.subVectors(e,t),en.lengthSq()===0)en.z=1;if(en.normalize(),qn.crossVectors(n,en),qn.lengthSq()===0){if(Math.abs(n.z)===1)en.x+=0.0001;else en.z+=0.0001;en.normalize(),qn.crossVectors(n,en)}return qn.normalize(),lr.crossVectors(en,qn),i[0]=qn.x,i[4]=lr.x,i[8]=en.x,i[1]=qn.y,i[5]=lr.y,i[9]=en.y,i[2]=qn.z,i[6]=lr.z,i[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],d=n[9],u=n[13],m=n[2],v=n[6],_=n[10],f=n[14],p=n[3],R=n[7],b=n[11],w=n[15],P=i[0],A=i[4],k=i[8],B=i[12],M=i[1],x=i[5],E=i[9],O=i[13],X=i[2],H=i[6],Y=i[10],j=i[14],ee=i[3],G=i[7],z=i[11],J=i[15];return s[0]=r*P+a*M+o*X+l*ee,s[4]=r*A+a*x+o*H+l*G,s[8]=r*k+a*E+o*Y+l*z,s[12]=r*B+a*O+o*j+l*J,s[1]=c*P+h*M+d*X+u*ee,s[5]=c*A+h*x+d*H+u*G,s[9]=c*k+h*E+d*Y+u*z,s[13]=c*B+h*O+d*j+u*J,s[2]=m*P+v*M+_*X+f*ee,s[6]=m*A+v*x+_*H+f*G,s[10]=m*k+v*E+_*Y+f*z,s[14]=m*B+v*O+_*j+f*J,s[3]=p*P+R*M+b*X+w*ee,s[7]=p*A+R*x+b*H+w*G,s[11]=p*k+R*E+b*Y+w*z,s[15]=p*B+R*O+b*j+w*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],h=e[6],d=e[10],u=e[14],m=e[3],v=e[7],_=e[11],f=e[15];return m*(+s*o*h-i*l*h-s*a*d+n*l*d+i*a*u-n*o*u)+v*(+t*o*u-t*l*d+s*r*d-i*r*u+i*l*c-s*o*c)+_*(+t*l*h-t*a*u-s*r*h+n*r*u+s*a*c-n*l*c)+f*(-i*a*c-t*o*h+t*a*d+i*r*h-n*r*d+n*o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=e[9],d=e[10],u=e[11],m=e[12],v=e[13],_=e[14],f=e[15],p=h*_*l-v*d*l+v*o*u-a*_*u-h*o*f+a*d*f,R=m*d*l-c*_*l-m*o*u+r*_*u+c*o*f-r*d*f,b=c*v*l-m*h*l+m*a*u-r*v*u-c*a*f+r*h*f,w=m*h*o-c*v*o-m*a*d+r*v*d+c*a*_-r*h*_,P=t*p+n*R+i*b+s*w;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/P;return e[0]=p*A,e[1]=(v*d*s-h*_*s-v*i*u+n*_*u+h*i*f-n*d*f)*A,e[2]=(a*_*s-v*o*s+v*i*l-n*_*l-a*i*f+n*o*f)*A,e[3]=(h*o*s-a*d*s-h*i*l+n*d*l+a*i*u-n*o*u)*A,e[4]=R*A,e[5]=(c*_*s-m*d*s+m*i*u-t*_*u-c*i*f+t*d*f)*A,e[6]=(m*o*s-r*_*s-m*i*l+t*_*l+r*i*f-t*o*f)*A,e[7]=(r*d*s-c*o*s+c*i*l-t*d*l-r*i*u+t*o*u)*A,e[8]=b*A,e[9]=(m*h*s-c*v*s-m*n*u+t*v*u+c*n*f-t*h*f)*A,e[10]=(r*v*s-m*a*s+m*n*l-t*v*l-r*n*f+t*a*f)*A,e[11]=(c*a*s-r*h*s-c*n*l+t*h*l+r*n*u-t*a*u)*A,e[12]=w*A,e[13]=(c*v*i-m*h*i+m*n*d-t*v*d-c*n*_+t*h*_)*A,e[14]=(m*a*i-r*v*i-m*n*o+t*v*o+r*n*_-t*a*_)*A,e[15]=(r*h*i-c*a*i+c*n*o-t*h*o-r*n*d+t*a*d)*A,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,h=a+a,d=s*l,u=s*c,m=s*h,v=r*c,_=r*h,f=a*h,p=o*l,R=o*c,b=o*h,{x:w,y:P,z:A}=n;return i[0]=(1-(v+f))*w,i[1]=(u+b)*w,i[2]=(m-R)*w,i[3]=0,i[4]=(u-b)*P,i[5]=(1-(d+f))*P,i[6]=(_+p)*P,i[7]=0,i[8]=(m+R)*A,i[9]=(_-p)*A,i[10]=(1-(d+v))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Ii.set(i[0],i[1],i[2]).length(),r=Ii.set(i[4],i[5],i[6]).length(),a=Ii.set(i[8],i[9],i[10]).length();if(this.determinant()<0)s=-s;e.x=i[12],e.y=i[13],e.z=i[14],vn.copy(this);let l=1/s,c=1/r,h=1/a;return vn.elements[0]*=l,vn.elements[1]*=l,vn.elements[2]*=l,vn.elements[4]*=c,vn.elements[5]*=c,vn.elements[6]*=c,vn.elements[8]*=h,vn.elements[9]*=h,vn.elements[10]*=h,t.setFromRotationMatrix(vn),n.x=s,n.y=r,n.z=a,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),m,v;if(o)m=s/(r-s),v=r*s/(r-s);else if(a===2000)m=-(r+s)/(r-s),v=-2*r*s/(r-s);else if(a===2001)m=-r/(r-s),v=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),u=-(n+i)/(n-i),m,v;if(o)m=1/(r-s),v=r/(r-s);else if(a===2000)m=-2/(r-s),v=-(r+s)/(r-s);else if(a===2001)m=-1/(r-s),v=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Ii=new I,vn=new ot,Uu=new I(0,0,0),Nu=new I(1,1,1),qn=new I,lr=new I,en=new I,tc=new ot,nc=new Mn;class xn{constructor(e=0,t=0,n=0,i=xn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],d=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(qe(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-qe(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(qe(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-h,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-qe(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(qe(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(a,u);break;case"XZY":if(this._z=Math.asin(-qe(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return tc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nc.setFromEuler(this),this.setFromQuaternion(nc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xn.DEFAULT_ORDER="XYZ";class Ds{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Fu=0,ic=new I,Di=new Mn,Ln=new ot,cr=new I,vs=new I,Ou=new I,Bu=new Mn,sc=new I(1,0,0),rc=new I(0,1,0),ac=new I(0,0,1),oc={type:"added"},Hu={type:"removed"},zi={type:"childadded",child:null},Ca={type:"childremoved",child:null};class Ht extends Hn{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ht.DEFAULT_UP.clone();let e=new I,t=new xn,n=new Mn,i=new I(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ot},normalMatrix:{value:new Ve}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=Ht.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.multiply(Di),this}rotateOnWorldAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.premultiply(Di),this}rotateX(e){return this.rotateOnAxis(sc,e)}rotateY(e){return this.rotateOnAxis(rc,e)}rotateZ(e){return this.rotateOnAxis(ac,e)}translateOnAxis(e,t){return ic.copy(e).applyQuaternion(this.quaternion),this.position.add(ic.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sc,e)}translateY(e){return this.translateOnAxis(rc,e)}translateZ(e){return this.translateOnAxis(ac,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)cr.copy(e);else cr.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Ln.lookAt(vs,cr,this.up);else Ln.lookAt(cr,vs,this.up);if(this.quaternion.setFromRotationMatrix(Ln),i)Ln.extractRotation(i.matrixWorld),Di.setFromRotationMatrix(Ln),this.quaternion.premultiply(Di.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(oc),zi.child=e,this.dispatchEvent(zi),zi.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hu),Ca.child=e,this.dispatchEvent(Ca),Ca.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Ln.multiply(e.parent.matrixWorld);return e.applyMatrix4(Ln),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(oc),zi.child=e,this.dispatchEvent(zi),zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,e,Ou),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,Bu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null)n.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(t===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,this.name!=="")i.name=this.name;if(this.castShadow===!0)i.castShadow=!0;if(this.receiveShadow===!0)i.receiveShadow=!0;if(this.visible===!1)i.visible=!1;if(this.frustumCulled===!1)i.frustumCulled=!1;if(this.renderOrder!==0)i.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1)i.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];s(e.shapes,h)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),d=r(e.skeletons),u=r(e.animations),m=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(m.length>0)n.nodes=m}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}}Ht.DEFAULT_UP=new I(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=new I,Un=new I,ka=new I,Nn=new I,Li=new I,Ui=new I,lc=new I,Pa=new I,Ia=new I,Da=new I,za=new xt,La=new xt,Ua=new xt;class cn{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),_n.subVectors(e,t),i.cross(_n);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){_n.subVectors(i,t),Un.subVectors(n,t),ka.subVectors(e,t);let r=_n.dot(_n),a=_n.dot(Un),o=_n.dot(ka),l=Un.dot(Un),c=Un.dot(ka),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,u=(l*o-a*c)*d,m=(r*c-a*o)*d;return s.set(1-u-m,m,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Nn)===null)return!1;return Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,Nn)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Nn.x),o.addScaledVector(r,Nn.y),o.addScaledVector(a,Nn.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return za.setScalar(0),La.setScalar(0),Ua.setScalar(0),za.fromBufferAttribute(e,t),La.fromBufferAttribute(e,n),Ua.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(za,s.x),r.addScaledVector(La,s.y),r.addScaledVector(Ua,s.z),r}static isFrontFacing(e,t,n,i){return _n.subVectors(n,t),Un.subVectors(e,t),_n.cross(Un).dot(i)<0?!0:!1}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),_n.cross(Un).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return cn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return cn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return cn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return cn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return cn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;Li.subVectors(i,n),Ui.subVectors(s,n),Pa.subVectors(e,n);let o=Li.dot(Pa),l=Ui.dot(Pa);if(o<=0&&l<=0)return t.copy(n);Ia.subVectors(e,i);let c=Li.dot(Ia),h=Ui.dot(Ia);if(c>=0&&h<=c)return t.copy(i);let d=o*h-c*l;if(d<=0&&o>=0&&c<=0)return r=o/(o-c),t.copy(n).addScaledVector(Li,r);Da.subVectors(e,s);let u=Li.dot(Da),m=Ui.dot(Da);if(m>=0&&u<=m)return t.copy(s);let v=u*l-o*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Ui,a);let _=c*m-u*h;if(_<=0&&h-c>=0&&u-m>=0)return lc.subVectors(s,i),a=(h-c)/(h-c+(u-m)),t.copy(i).addScaledVector(lc,a);let f=1/(_+v+d);return r=v*f,a=d*f,t.copy(n).addScaledVector(Li,r).addScaledVector(Ui,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}var gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},hr={h:0,s:0,l:0};function Na(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class Ye{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=$e.workingColorSpace){if(e=Io(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Na(r,s,e+0.3333333333333333),this.g=Na(r,s,e),this.b=Na(r,s,e-0.3333333333333333)}return $e.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=gh[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else console.warn("THREE.Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=On(e.r),this.g=On(e.g),this.b=On(e.b),this}copyLinearToSRGB(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return $e.workingToColorSpace(Dt.copy(this),e),Math.round(qe(Dt.r*255,0,255))*65536+Math.round(qe(Dt.g*255,0,255))*256+Math.round(qe(Dt.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(Dt.copy(this),t);let{r:n,g:i,b:s}=Dt,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let h=r-a;switch(l=c<=0.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e="srgb"){$e.workingToColorSpace(Dt.copy(this),e);let{r:t,g:n,b:i}=Dt;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL(hr);let n=xs(Yn.h,hr.h,t),i=xs(Yn.s,hr.s,t),s=xs(Yn.l,hr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Dt=new Ye;Ye.NAMES=gh;var Gu=0;class pi extends Hn{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=es(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!=="")n.name=this.name;if(this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)n.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.shadowSide!==null)n.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)n.blending=this.blending;if(this.side!==0)n.side=this.side;if(this.vertexColors===!0)n.vertexColors=!0;if(this.opacity<1)n.opacity=this.opacity;if(this.transparent===!0)n.transparent=!0;if(this.blendSrc!==204)n.blendSrc=this.blendSrc;if(this.blendDst!==205)n.blendDst=this.blendDst;if(this.blendEquation!==100)n.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)n.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)n.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)n.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)n.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)n.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)n.depthFunc=this.depthFunc;if(this.depthTest===!1)n.depthTest=this.depthTest;if(this.depthWrite===!1)n.depthWrite=this.depthWrite;if(this.colorWrite===!1)n.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)n.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)n.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)n.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)n.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)n.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)n.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)n.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)n.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)n.rotation=this.rotation;if(this.polygonOffset===!0)n.polygonOffset=!0;if(this.polygonOffsetFactor!==0)n.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)n.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)n.linewidth=this.linewidth;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.dithering===!0)n.dithering=!0;if(this.alphaTest>0)n.alphaTest=this.alphaTest;if(this.alphaHash===!0)n.alphaHash=!0;if(this.alphaToCoverage===!0)n.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)n.premultipliedAlpha=!0;if(this.forceSinglePass===!0)n.forceSinglePass=!0;if(this.wireframe===!0)n.wireframe=!0;if(this.wireframeLinewidth>1)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)n.flatShading=!0;if(this.visible===!1)n.visible=!1;if(this.toneMapped===!1)n.toneMapped=!1;if(this.fog===!1)n.fog=!1;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}class ns extends pi{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Mt=new I,dr=new Ge,Vu=0;class bt{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyMatrix3(e),this.setXY(t,dr.x,dr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=Hi(n,this.array);return n}setComponent(e,t,n){if(this.normalized)n=Ot(n,this.array);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=Hi(t,this.array);return t}setX(e,t){if(this.normalized)t=Ot(t,this.array);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=Hi(t,this.array);return t}setY(e,t){if(this.normalized)t=Ot(t,this.array);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=Hi(t,this.array);return t}setZ(e,t){if(this.normalized)t=Ot(t,this.array);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=Hi(t,this.array);return t}setW(e,t){if(this.normalized)t=Ot(t,this.array);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=Ot(t,this.array),n=Ot(n,this.array);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=Ot(t,this.array),n=Ot(n,this.array),i=Ot(i,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=Ot(t,this.array),n=Ot(n,this.array),i=Ot(i,this.array),s=Ot(s,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")e.name=this.name;if(this.usage!==35044)e.usage=this.usage;return e}}class Br extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Hr extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Bn extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Wu=0,ln=new ot,Fa=new Ht,Ni=new I,tn=new Pn,_s=new Pn,Et=new I;class hn extends Hn{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((zo(e))?Hr:Br)(e,1);else this.index=e;return this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Ve().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,n){return ln.makeTranslation(e,t,n),this.applyMatrix4(ln),this}scale(e,t,n){return ln.makeScale(e,t,n),this.applyMatrix4(ln),this}lookAt(e){return Fa.lookAt(e),Fa.updateMatrix(),this.applyMatrix4(Fa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ni).negate(),this.translate(Ni.x,Ni.y,Ni.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Bn(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Pn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(tn.setFromBufferAttribute(s),this.morphTargetsRelative)Et.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Et);else this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Is;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(_s.setFromBufferAttribute(a),this.morphTargetsRelative)Et.addVectors(tn.min,_s.min),tn.expandByPoint(Et),Et.addVectors(tn.max,_s.max),tn.expandByPoint(Et);else tn.expandByPoint(_s.min),tn.expandByPoint(_s.max)}tn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Et.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Et));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(Et.fromBufferAttribute(a,l),o)Ni.fromBufferAttribute(e,l),Et.add(Ni);i=Math.max(i,n.distanceToSquared(Et))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new bt(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],o=[];for(let k=0;k<n.count;k++)a[k]=new I,o[k]=new I;let l=new I,c=new I,h=new I,d=new Ge,u=new Ge,m=new Ge,v=new I,_=new I;function f(k,B,M){l.fromBufferAttribute(n,k),c.fromBufferAttribute(n,B),h.fromBufferAttribute(n,M),d.fromBufferAttribute(s,k),u.fromBufferAttribute(s,B),m.fromBufferAttribute(s,M),c.sub(l),h.sub(l),u.sub(d),m.sub(d);let x=1/(u.x*m.y-m.x*u.y);if(!isFinite(x))return;v.copy(c).multiplyScalar(m.y).addScaledVector(h,-u.y).multiplyScalar(x),_.copy(h).multiplyScalar(u.x).addScaledVector(c,-m.x).multiplyScalar(x),a[k].add(v),a[B].add(v),a[M].add(v),o[k].add(_),o[B].add(_),o[M].add(_)}let p=this.groups;if(p.length===0)p=[{start:0,count:e.count}];for(let k=0,B=p.length;k<B;++k){let M=p[k],{start:x,count:E}=M;for(let O=x,X=x+E;O<X;O+=3)f(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let R=new I,b=new I,w=new I,P=new I;function A(k){w.fromBufferAttribute(i,k),P.copy(w);let B=a[k];R.copy(B),R.sub(w.multiplyScalar(w.dot(B))).normalize(),b.crossVectors(P,B);let x=b.dot(o[k])<0?-1:1;r.setXYZW(k,R.x,R.y,R.z,x)}for(let k=0,B=p.length;k<B;++k){let M=p[k],{start:x,count:E}=M;for(let O=x,X=x+E;O<X;O+=3)A(e.getX(O+0)),A(e.getX(O+1)),A(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new I,s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I;if(e)for(let d=0,u=e.count;d<u;d+=3){let m=e.getX(d+0),v=e.getX(d+1),_=e.getX(d+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,_),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(n,m),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,_),a.add(c),o.add(c),l.add(c),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:h}=a,d=new l.constructor(o.length*c),u=0,m=0;for(let v=0,_=o.length;v<_;v++){if(a.isInterleavedBufferAttribute)u=o[v]*a.data.stride+a.offset;else u=o[v]*c;for(let f=0;f<c;f++)d[m++]=l[u++]}return new bt(d,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new hn,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,h=l.length;c<h;c++){let d=l[c],u=e(d,n);o.push(u)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!=="")e.name=this.name;if(Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,d=l.length;h<d;h++){let u=l[h];c.push(u.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let d=0,u=h.length;d<u;d++)c.push(h[d].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var cc=new ot,hi=new ts,ur=new Is,hc=new I,fr=new I,pr=new I,mr=new I,Oa=new I,gr=new I,dc=new I,vr=new I;class kt extends Ht{constructor(e=new hn,t=new ns){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){gr.set(0,0,0);for(let o=0,l=s.length;o<l;o++){let c=a[o],h=s[o];if(c===0)continue;if(Oa.fromBufferAttribute(h,e),r)gr.addScaledVector(Oa,c);else gr.addScaledVector(Oa.sub(t),c)}t.add(gr)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(ur.copy(n.boundingSphere),ur.applyMatrix4(s),hi.copy(e.ray).recast(e.near),ur.containsPoint(hi.origin)===!1){if(hi.intersectSphere(ur,hc)===null)return;if(hi.origin.distanceToSquared(hc)>(e.far-e.near)**2)return}if(cc.copy(s).invert(),hi.copy(e.ray).applyMatrix4(cc),n.boundingBox!==null){if(hi.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,hi)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:d,drawRange:u}=s;if(a!==null)if(Array.isArray(r))for(let m=0,v=d.length;m<v;m++){let _=d[m],f=r[_.materialIndex],p=Math.max(_.start,u.start),R=Math.min(a.count,Math.min(_.start+_.count,u.start+u.count));for(let b=p,w=R;b<w;b+=3){let P=a.getX(b),A=a.getX(b+1),k=a.getX(b+2);if(i=_r(this,f,e,n,l,c,h,P,A,k),i)i.faceIndex=Math.floor(b/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let m=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let _=m,f=v;_<f;_+=3){let p=a.getX(_),R=a.getX(_+1),b=a.getX(_+2);if(i=_r(this,r,e,n,l,c,h,p,R,b),i)i.faceIndex=Math.floor(_/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let m=0,v=d.length;m<v;m++){let _=d[m],f=r[_.materialIndex],p=Math.max(_.start,u.start),R=Math.min(o.count,Math.min(_.start+_.count,u.start+u.count));for(let b=p,w=R;b<w;b+=3){let P=b,A=b+1,k=b+2;if(i=_r(this,f,e,n,l,c,h,P,A,k),i)i.faceIndex=Math.floor(b/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let m=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let _=m,f=v;_<f;_+=3){let p=_,R=_+1,b=_+2;if(i=_r(this,r,e,n,l,c,h,p,R,b),i)i.faceIndex=Math.floor(_/3),t.push(i)}}}}function ju(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;vr.copy(o),vr.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(vr);if(c<n.near||c>n.far)return null;return{distance:c,point:vr.clone(),object:e}}function _r(e,t,n,i,s,r,a,o,l,c){e.getVertexPosition(o,fr),e.getVertexPosition(l,pr),e.getVertexPosition(c,mr);let h=ju(e,t,n,i,fr,pr,mr,dc);if(h){let d=new I;if(cn.getBarycoord(dc,fr,pr,mr,d),s)h.uv=cn.getInterpolatedAttribute(s,o,l,c,d,new Ge);if(r)h.uv1=cn.getInterpolatedAttribute(r,o,l,c,d,new Ge);if(a){if(h.normal=cn.getInterpolatedAttribute(a,o,l,c,d,new I),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let u={a:o,b:l,c,normal:new I,materialIndex:0};cn.getNormal(fr,pr,mr,u.normal),h.face=u,h.barycoord=d}return h}class is extends hn{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],h=[],d=0,u=0;m("z","y","x",-1,-1,n,t,e,r,s,0),m("z","y","x",1,-1,n,t,-e,r,s,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new Bn(l,3)),this.setAttribute("normal",new Bn(c,3)),this.setAttribute("uv",new Bn(h,2));function m(v,_,f,p,R,b,w,P,A,k,B){let M=b/A,x=w/k,E=b/2,O=w/2,X=P/2,H=A+1,Y=k+1,j=0,ee=0,G=new I;for(let z=0;z<Y;z++){let J=z*x-O;for(let ie=0;ie<H;ie++){let ue=ie*M-E;G[v]=ue*p,G[_]=J*R,G[f]=X,l.push(G.x,G.y,G.z),G[v]=0,G[_]=0,G[f]=P>0?1:-1,c.push(G.x,G.y,G.z),h.push(ie/A),h.push(1-z/k),j+=1}}for(let z=0;z<k;z++)for(let J=0;J<A;J++){let ie=d+J+H*z,ue=d+J+H*(z+1),we=d+(J+1)+H*(z+1),Te=d+(J+1)+H*z;o.push(ie,ue,Te),o.push(ue,we,Te),ee+=6}a.addGroup(u,ee,B),u+=ee,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new is(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function mi(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion))if(s.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))t[n][i]=s.slice();else t[n][i]=s}}return t}function zt(e){let t={};for(let n=0;n<e.length;n++){let i=mi(e[n]);for(let s in i)t[s]=i[s]}return t}function Xu(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function No(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return $e.workingColorSpace}var vh={clone:mi,merge:zt},Zu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class dn extends pi{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zu,this.fragmentShader=qu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mi(e.uniforms),this.uniformsGroups=Xu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}}class Gr extends Ht{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var Kn=new I,uc=new Ge,fc=new Ge;class Bt extends Gr{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=Vi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ys*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return Vi*2*Math.atan(Math.tan(ys*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Kn.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z),Kn.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z)}getViewSize(e,t){return this.getViewBounds(e,uc,fc),t.subVectors(fc,uc)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ys*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}var Fi=-90,Oi=1;class Fo extends Ht{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Bt(Fi,Oi,e,t);i.layers=this.layers,this.add(i);let s=new Bt(Fi,Oi,e,t);s.layers=this.layers,this.add(s);let r=new Bt(Fi,Oi,e,t);r.layers=this.layers,this.add(r);let a=new Bt(Fi,Oi,e,t);a.layers=this.layers,this.add(a);let o=new Bt(Fi,Oi,e,t);o.layers=this.layers,this.add(o);let l=new Bt(Fi,Oi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,o),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,c),e.setRenderTarget(h,d,u),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Vr extends Ct{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Oo extends Gn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Vr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new is(5,5,5),s=new dn({name:"CubemapFromEquirect",uniforms:mi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let r=new kt(i,s),a=t.minFilter;if(t.minFilter===1008)t.minFilter=1006;return new Fo(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Fn extends Ht{constructor(){super();this.isGroup=!0,this.type="Group"}}var Yu={type:"move"};class zs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let v of e.hand.values()){let _=t.getJointPose(v,n),f=this._getHandJoint(l,v);if(_!==null)f.matrix.fromArray(_.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=_.radius;f.visible=_!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=0.02,m=0.005;if(l.inputState.pinching&&d>u+m)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&d<=u-m)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(Yu)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Fn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Ls extends Ht{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){if(super.copy(e,t),e.background!==null)this.background=e.background.clone();if(e.environment!==null)this.environment=e.environment.clone();if(e.fog!==null)this.fog=e.fog.clone();if(this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null)this.overrideMaterial=e.overrideMaterial.clone();return this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)t.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)t.object.backgroundIntensity=this.backgroundIntensity;if(t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)t.object.environmentIntensity=this.environmentIntensity;return t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Wr extends Ct{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,h,d){super(null,r,a,o,l,c,i,s,h,d);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var Ba=new I,Ku=new I,Ju=new Ve;class yn{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ba.subVectors(n,t).cross(Ku.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ba),i=this.normal.dot(n);if(i===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let s=-(e.start.dot(this.normal)+this.constant)/i;if(s<0||s>1)return null;return t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ju.getNormalMatrix(e),i=this.coplanarPoint(Ba).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}var di=new Is,$u=new Ge(0.5,0.5),yr=new I;class jr{constructor(e=new yn,t=new yn,n=new yn,i=new yn,s=new yn,r=new yn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],m=s[8],v=s[9],_=s[10],f=s[11],p=s[12],R=s[13],b=s[14],w=s[15];if(i[0].setComponents(l-r,u-c,f-m,w-p).normalize(),i[1].setComponents(l+r,u+c,f+m,w+p).normalize(),i[2].setComponents(l+a,u+h,f+v,w+R).normalize(),i[3].setComponents(l-a,u-h,f-v,w-R).normalize(),n)i[4].setComponents(o,d,_,b).normalize(),i[5].setComponents(l-o,u-d,f-_,w-b).normalize();else if(i[4].setComponents(l-o,u-d,f-_,w-b).normalize(),t===2000)i[5].setComponents(l+o,u+d,f+_,w+b).normalize();else if(t===2001)i[5].setComponents(o,d,_,b).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(e){di.center.set(0,0,0);let t=$u.distanceTo(e.center);return di.radius=0.7071067811865476+t,di.applyMatrix4(e.matrixWorld),this.intersectsSphere(di)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(yr.x=i.normal.x>0?e.max.x:e.min.x,yr.y=i.normal.y>0?e.max.y:e.min.y,yr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(yr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Xr extends Ct{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ks(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);if(this.compareFunction!==null)t.compareFunction=this.compareFunction;return t}}class Zr extends Ct{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class gi extends hn{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=e/a,d=t/o,u=[],m=[],v=[],_=[];for(let f=0;f<c;f++){let p=f*d-r;for(let R=0;R<l;R++){let b=R*h-s;m.push(b,-p,0),v.push(0,0,1),_.push(R/a),_.push(1-f/o)}}for(let f=0;f<o;f++)for(let p=0;p<a;p++){let R=p+l*f,b=p+l*(f+1),w=p+1+l*(f+1),P=p+1+l*f;u.push(R,b,P),u.push(b,w,P)}this.setIndex(u),this.setAttribute("position",new Bn(m,3)),this.setAttribute("normal",new Bn(v,3)),this.setAttribute("uv",new Bn(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gi(e.width,e.height,e.widthSegments,e.heightSegments)}}class qr extends pi{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Bo extends pi{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ho extends pi{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function xr(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Qu(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}class ss{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class Go extends ss{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-t)/(i-t),v=m*m,_=v*m,f=-d*_+2*d*v-d*m,p=(1+d)*_+(-1.5-2*d)*v+(-0.5+d)*m+1,R=(-1-u)*_+(1.5+u)*v+0.5*m,b=u*_-u*v;for(let w=0;w!==a;++w)s[w]=f*r[c+w]+p*r[l+w]+R*r[o+w]+b*r[h+w];return s}}class Vo extends ss{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),h=1-c;for(let d=0;d!==a;++d)s[d]=r[l+d]*h+r[o+d]*c;return s}}class Wo extends ss{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class un{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xr(t,this.TimeBufferType),this.values=xr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xr(e.times,Array),values:xr(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Go(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(Qu(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let h=a*n,d=h-n,u=h+n;for(let m=0;m!==n;++m){let v=t[h+m];if(v!==t[d+m]||v!==t[u+m]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let h=a*n,d=r*n;for(let u=0;u!==n;++u)t[d+u]=t[h+u]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=2301;class vi extends un{constructor(e,t,n){super(e,t,n)}}vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=2300;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;class jo extends un{constructor(e,t,n,i){super(e,t,n,i)}}jo.prototype.ValueTypeName="color";class Xo extends un{constructor(e,t,n,i){super(e,t,n,i)}}Xo.prototype.ValueTypeName="number";class Zo extends ss{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)Mn.slerpFlat(s,0,r,l-a,r,l,o);return s}}class Yr extends un{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Zo(this.times,this.values,this.getValueSize(),e)}}Yr.prototype.ValueTypeName="quaternion";Yr.prototype.InterpolantFactoryMethodSmooth=void 0;class _i extends un{constructor(e,t,n){super(e,t,n)}}_i.prototype.ValueTypeName="string";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=2300;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;class qo extends un{constructor(e,t,n,i){super(e,t,n,i)}}qo.prototype.ValueTypeName="vector";var br={enabled:!1,files:{},add:function(e,t){if(this.enabled===!1)return;this.files[e]=t},get:function(e){if(this.enabled===!1)return;return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};class Yo{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],m=l[h+1];if(u.global)u.lastIndex=0;if(u.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var _h=new Yo;class Us{constructor(e){this.manager=e!==void 0?e:_h,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Us.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bi=new WeakMap;class Ko extends Us{constructor(e){super(e)}load(e,t,n,i){if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=this,r=br.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){if(t)t(r);s.manager.itemEnd(e)},0);else{let h=Bi.get(r);if(h===void 0)h=[],Bi.set(r,h);h.push({onLoad:t,onError:i})}return r}let a=Wi("img");function o(){if(c(),t)t(this);let h=Bi.get(this)||[];for(let d=0;d<h.length;d++){let u=h[d];if(u.onLoad)u.onLoad(this)}Bi.delete(this),s.manager.itemEnd(e)}function l(h){if(c(),i)i(h);br.remove(`image:${e}`);let d=Bi.get(this)||[];for(let u=0;u<d.length;u++){let m=d[u];if(m.onError)m.onError(h)}Bi.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function c(){a.removeEventListener("load",o,!1),a.removeEventListener("error",l,!1)}if(a.addEventListener("load",o,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)a.crossOrigin=this.crossOrigin}return br.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}}class Kr extends Us{constructor(e){super(e)}load(e,t,n,i){let s=new Ct,r=new Ko(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){if(s.image=a,s.needsUpdate=!0,t!==void 0)t(s)},n,i),s}}class Jo extends Ht{constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);if(t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0)t.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)t.object.distance=this.distance;if(this.angle!==void 0)t.object.angle=this.angle;if(this.decay!==void 0)t.object.decay=this.decay;if(this.penumbra!==void 0)t.object.penumbra=this.penumbra;if(this.shadow!==void 0)t.object.shadow=this.shadow.toJSON();if(this.target!==void 0)t.object.target=this.target.uuid;return t}}class $o extends Gr{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Jr extends Jo{constructor(e,t){super(e,t);this.isAmbientLight=!0,this.type="AmbientLight"}}class Qo extends Bt{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}var el="\\[\\]\\.:\\/",ef=new RegExp("["+el+"]","g"),tl="[^"+el+"]",tf="[^"+el.replace("\\.","")+"]",nf=/((?:WC+[\/:])*)/.source.replace("WC",tl),sf=/(WCOD+)?/.source.replace("WCOD",tf),rf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tl),af=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tl),of=new RegExp("^"+nf+sf+rf+af+"$"),lf=["material","materials","bones","map"];class yh{constructor(e,t,n){let i=n||it.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class it{constructor(e,t,n){this.path=t,this.parsedPath=n||it.parseTrackName(t),this.node=it.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new it(e,t,n);else return new it.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ef,"")}static parseTrackName(e){let t=of.exec(e);if(t===null)throw Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(lf.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=it.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}it.Composite=yh;it.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};it.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};it.prototype.GetterByBindingType=[it.prototype._getValue_direct,it.prototype._getValue_array,it.prototype._getValue_arrayElement,it.prototype._getValue_toArray];it.prototype.SetterByBindingTypeAndVersioning=[[it.prototype._setValue_direct,it.prototype._setValue_direct_setNeedsUpdate,it.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[it.prototype._setValue_array,it.prototype._setValue_array_setNeedsUpdate,it.prototype._setValue_array_setMatrixWorldNeedsUpdate],[it.prototype._setValue_arrayElement,it.prototype._setValue_arrayElement_setNeedsUpdate,it.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[it.prototype._setValue_fromArray,it.prototype._setValue_fromArray_setNeedsUpdate,it.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var W_=new Float32Array(1);var pc=new ot;class $r{constructor(e,t,n=0,i=1/0){this.ray=new ts(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ds,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return pc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pc),this}intersectObject(e,t=!0,n=[]){return Ha(e,this,n,t),n.sort(mc),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Ha(e[i],this,n,t);return n.sort(mc),n}}function mc(e,t){return e.distance-t.distance}function Ha(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let a=0,o=r.length;a<o;a++)Ha(r[a],t,n,!0)}}class Ns{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=qe(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){if(this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(e,n),this.phi=Math.acos(qe(t/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class Qr extends Hn{constructor(e,t=null){super();this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}if(this.domElement!==null)this.disconnect();this.domElement=e}disconnect(){}dispose(){}update(){}}function nl(e,t,n,i){let s=cf(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function cf(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="180";function Vh(){let e=null,t=!1,n=null,i=null;function s(r,a){n(r,a),i=e.requestAnimationFrame(s)}return{start:function(){if(t===!0)return;if(n===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function hf(e){let t=new WeakMap;function n(o,l){let{array:c,usage:h}=o,d=c.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=e.HALF_FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute)m=e.HALF_FLOAT;else m=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=e.SHORT;else if(c instanceof Uint32Array)m=e.UNSIGNED_INT;else if(c instanceof Int32Array)m=e.INT;else if(c instanceof Int8Array)m=e.BYTE;else if(c instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let{array:h,updateRanges:d}=l;if(e.bindBuffer(c,o),d.length===0)e.bufferSubData(c,0,h);else{d.sort((m,v)=>m.start-v.start);let u=0;for(let m=1;m<d.length;m++){let v=d[u],_=d[m];if(_.start<=v.start+v.count+1)v.count=Math.max(v.count,_.start+_.count-v.start);else++u,d[u]=_}d.length=u+1;for(let m=0,v=d.length;m<v;m++){let _=d[m];e.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){if(o.isInterleavedBufferAttribute)o=o.data;return t.get(o)}function r(o){if(o.isInterleavedBufferAttribute)o=o.data;let l=t.get(o);if(l)e.deleteBuffer(l.buffer),t.delete(o)}function a(o,l){if(o.isInterleavedBufferAttribute)o=o.data;if(o.isGLBufferAttribute){let h=t.get(o);if(!h||h.version<o.version)t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var df=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uf=`#ifdef USE_ALPHAHASH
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
#endif`,ff=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vf=`#ifdef USE_AOMAP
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
#endif`,_f=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yf=`#ifdef USE_BATCHING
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
#endif`,xf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wf=`#ifdef USE_IRIDESCENCE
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
#endif`,Tf=`#ifdef USE_BUMPMAP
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
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zf=`#define PI 3.141592653589793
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
} // validated`,Lf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Uf=`vec3 transformedNormal = objectNormal;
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
#endif`,Nf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ff=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Of=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jf=`#ifdef USE_ENVMAP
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
#endif`,Xf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zf=`#ifdef USE_ENVMAP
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
#endif`,qf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$f=`#ifdef USE_GRADIENTMAP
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
}`,Qf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ep=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,np=`uniform bool receiveShadow;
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
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lp=`PhysicalMaterial material;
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
#endif`,cp=`struct PhysicalMaterial {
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
}`,hp=`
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
#endif`,dp=`#if defined( RE_IndirectDiffuse )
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
#endif`,up=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xp=`#if defined( USE_POINTS_UV )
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
#endif`,bp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ep=`#ifdef USE_MORPHTARGETS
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
#endif`,Ap=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ip=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dp=`#ifdef USE_NORMALMAP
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
#endif`,zp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Up=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Np=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Op=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yp=`float getShadowMask() {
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
}`,Kp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jp=`#ifdef USE_SKINNING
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
#endif`,$p=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qp=`#ifdef USE_SKINNING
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
#endif`,em=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,im=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sm=`#ifdef USE_TRANSMISSION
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
#endif`,rm=`#ifdef USE_TRANSMISSION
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dm=`uniform sampler2D t2D;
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
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gm=`#include <common>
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
}`,vm=`#if DEPTH_PACKING == 3200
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
}`,_m=`#define DISTANCE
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
}`,ym=`#define DISTANCE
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
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`uniform float scale;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,wm=`#include <common>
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Em=`#define LAMBERT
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
}`;var Am=`#define LAMBERT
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
}`,Rm=`#define MATCAP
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
}`,Cm=`#define MATCAP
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
}`,km=`#define NORMAL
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
}`,Pm=`#define NORMAL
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
}`,Im=`#define PHONG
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
}`,Dm=`#define PHONG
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
}`,zm=`#define STANDARD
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
}`,Lm=`#define STANDARD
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
}`,Um=`#define TOON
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
}`,Nm=`#define TOON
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
}`,Fm=`uniform float size;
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
}`,Om=`uniform vec3 diffuse;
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
}`,Bm=`#include <common>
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
}`,Hm=`uniform vec3 color;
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
}`,Gm=`uniform float rotation;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:df,alphahash_pars_fragment:uf,alphamap_fragment:ff,alphamap_pars_fragment:pf,alphatest_fragment:mf,alphatest_pars_fragment:gf,aomap_fragment:vf,aomap_pars_fragment:_f,batching_pars_vertex:yf,batching_vertex:xf,begin_vertex:bf,beginnormal_vertex:Mf,bsdfs:Sf,iridescence_fragment:wf,bumpmap_pars_fragment:Tf,clipping_planes_fragment:Ef,clipping_planes_pars_fragment:Af,clipping_planes_pars_vertex:Rf,clipping_planes_vertex:Cf,color_fragment:kf,color_pars_fragment:Pf,color_pars_vertex:If,color_vertex:Df,common:zf,cube_uv_reflection_fragment:Lf,defaultnormal_vertex:Uf,displacementmap_pars_vertex:Nf,displacementmap_vertex:Ff,emissivemap_fragment:Of,emissivemap_pars_fragment:Bf,colorspace_fragment:Hf,colorspace_pars_fragment:Gf,envmap_fragment:Vf,envmap_common_pars_fragment:Wf,envmap_pars_fragment:jf,envmap_pars_vertex:Xf,envmap_physical_pars_fragment:ip,envmap_vertex:Zf,fog_vertex:qf,fog_pars_vertex:Yf,fog_fragment:Kf,fog_pars_fragment:Jf,gradientmap_pars_fragment:$f,lightmap_pars_fragment:Qf,lights_lambert_fragment:ep,lights_lambert_pars_fragment:tp,lights_pars_begin:np,lights_toon_fragment:sp,lights_toon_pars_fragment:rp,lights_phong_fragment:ap,lights_phong_pars_fragment:op,lights_physical_fragment:lp,lights_physical_pars_fragment:cp,lights_fragment_begin:hp,lights_fragment_maps:dp,lights_fragment_end:up,logdepthbuf_fragment:fp,logdepthbuf_pars_fragment:pp,logdepthbuf_pars_vertex:mp,logdepthbuf_vertex:gp,map_fragment:vp,map_pars_fragment:_p,map_particle_fragment:yp,map_particle_pars_fragment:xp,metalnessmap_fragment:bp,metalnessmap_pars_fragment:Mp,morphinstance_vertex:Sp,morphcolor_vertex:wp,morphnormal_vertex:Tp,morphtarget_pars_vertex:Ep,morphtarget_vertex:Ap,normal_fragment_begin:Rp,normal_fragment_maps:Cp,normal_pars_fragment:kp,normal_pars_vertex:Pp,normal_vertex:Ip,normalmap_pars_fragment:Dp,clearcoat_normal_fragment_begin:zp,clearcoat_normal_fragment_maps:Lp,clearcoat_pars_fragment:Up,iridescence_pars_fragment:Np,opaque_fragment:Fp,packing:Op,premultiplied_alpha_fragment:Bp,project_vertex:Hp,dithering_fragment:Gp,dithering_pars_fragment:Vp,roughnessmap_fragment:Wp,roughnessmap_pars_fragment:jp,shadowmap_pars_fragment:Xp,shadowmap_pars_vertex:Zp,shadowmap_vertex:qp,shadowmask_pars_fragment:Yp,skinbase_vertex:Kp,skinning_pars_vertex:Jp,skinning_vertex:$p,skinnormal_vertex:Qp,specularmap_fragment:em,specularmap_pars_fragment:tm,tonemapping_fragment:nm,tonemapping_pars_fragment:im,transmission_fragment:sm,transmission_pars_fragment:rm,uv_pars_fragment:am,uv_pars_vertex:om,uv_vertex:lm,worldpos_vertex:cm,background_vert:hm,background_frag:dm,backgroundCube_vert:um,backgroundCube_frag:fm,cube_vert:pm,cube_frag:mm,depth_vert:gm,depth_frag:vm,distanceRGBA_vert:_m,distanceRGBA_frag:ym,equirect_vert:xm,equirect_frag:bm,linedashed_vert:Mm,linedashed_frag:Sm,meshbasic_vert:wm,meshbasic_frag:Tm,meshlambert_vert:Em,meshlambert_frag:Am,meshmatcap_vert:Rm,meshmatcap_frag:Cm,meshnormal_vert:km,meshnormal_frag:Pm,meshphong_vert:Im,meshphong_frag:Dm,meshphysical_vert:zm,meshphysical_frag:Lm,meshtoon_vert:Um,meshtoon_frag:Nm,points_vert:Fm,points_frag:Om,shadow_vert:Bm,shadow_frag:Hm,sprite_vert:Gm,sprite_frag:Vm},de={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Ge(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},In={basic:{uniforms:zt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:zt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ye(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:zt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:zt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:zt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Ye(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:zt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:zt([de.points,de.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:zt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:zt([de.common,de.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:zt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:zt([de.sprite,de.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:zt([de.common,de.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:zt([de.lights,de.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};In.physical={uniforms:zt([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var ea={r:0,b:0,g:0},yi=new xn,Wm=new ot;function jm(e,t,n,i,s,r,a){let o=new Ye(0),l=r===!0?0:1,c,h,d=null,u=0,m=null;function v(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture)w=(b.backgroundBlurriness>0?n:t).get(w);return w}function _(b){let w=!1,P=v(b);if(P===null)p(o,l);else if(P&&P.isColor)p(P,1),w=!0;let A=e.xr.getEnvironmentBlendMode();if(A==="additive")i.buffers.color.setClear(0,0,0,1,a);else if(A==="alpha-blend")i.buffers.color.setClear(0,0,0,0,a);if(e.autoClear||w)i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function f(b,w){let P=v(w);if(P&&(P.isCubeTexture||P.mapping===Ss)){if(h===void 0)h=new kt(new is(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:mi(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,k,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h);if(yi.copy(w.backgroundRotation),yi.x*=-1,yi.y*=-1,yi.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1)yi.y*=-1,yi.z*=-1;if(h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Wm.makeRotationFromEuler(yi)),h.material.toneMapped=$e.getTransfer(P.colorSpace)!==ft,d!==P||u!==P.version||m!==e.toneMapping)h.material.needsUpdate=!0,d=P,u=P.version,m=e.toneMapping;h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)}else if(P&&P.isTexture){if(c===void 0)c=new kt(new gi(2,2),new dn({name:"BackgroundMaterial",uniforms:mi(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c);if(c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=$e.getTransfer(P.colorSpace)!==ft,P.matrixAutoUpdate===!0)P.updateMatrix();if(c.material.uniforms.uvTransform.value.copy(P.matrix),d!==P||u!==P.version||m!==e.toneMapping)c.material.needsUpdate=!0,d=P,u=P.version,m=e.toneMapping;c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)}}function p(b,w){b.getRGB(ea,No(e)),i.buffers.color.setClear(ea.r,ea.g,ea.b,w,a)}function R(){if(h!==void 0)h.geometry.dispose(),h.material.dispose(),h=void 0;if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0}return{getClearColor:function(){return o},setClearColor:function(b,w=1){o.set(b),l=w,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:_,addToRenderList:f,dispose:R}}function Xm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(x,E,O,X,H){let Y=!1,j=d(X,O,E);if(r!==j)r=j,c(r.object);if(Y=m(x,X,O,H),Y)v(x,X,O,H);if(H!==null)t.update(H,e.ELEMENT_ARRAY_BUFFER);if(Y||a){if(a=!1,w(x,E,O,X),H!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(H).buffer)}}function l(){return e.createVertexArray()}function c(x){return e.bindVertexArray(x)}function h(x){return e.deleteVertexArray(x)}function d(x,E,O){let X=O.wireframe===!0,H=i[x.id];if(H===void 0)H={},i[x.id]=H;let Y=H[E.id];if(Y===void 0)Y={},H[E.id]=Y;let j=Y[X];if(j===void 0)j=u(l()),Y[X]=j;return j}function u(x){let E=[],O=[],X=[];for(let H=0;H<n;H++)E[H]=0,O[H]=0,X[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:O,attributeDivisors:X,object:x,attributes:{},index:null}}function m(x,E,O,X){let H=r.attributes,Y=E.attributes,j=0,ee=O.getAttributes();for(let G in ee)if(ee[G].location>=0){let J=H[G],ie=Y[G];if(ie===void 0){if(G==="instanceMatrix"&&x.instanceMatrix)ie=x.instanceMatrix;if(G==="instanceColor"&&x.instanceColor)ie=x.instanceColor}if(J===void 0)return!0;if(J.attribute!==ie)return!0;if(ie&&J.data!==ie.data)return!0;j++}if(r.attributesNum!==j)return!0;if(r.index!==X)return!0;return!1}function v(x,E,O,X){let H={},Y=E.attributes,j=0,ee=O.getAttributes();for(let G in ee)if(ee[G].location>=0){let J=Y[G];if(J===void 0){if(G==="instanceMatrix"&&x.instanceMatrix)J=x.instanceMatrix;if(G==="instanceColor"&&x.instanceColor)J=x.instanceColor}let ie={};if(ie.attribute=J,J&&J.data)ie.data=J.data;H[G]=ie,j++}r.attributes=H,r.attributesNum=j,r.index=X}function _(){let x=r.newAttributes;for(let E=0,O=x.length;E<O;E++)x[E]=0}function f(x){p(x,0)}function p(x,E){let O=r.newAttributes,X=r.enabledAttributes,H=r.attributeDivisors;if(O[x]=1,X[x]===0)e.enableVertexAttribArray(x),X[x]=1;if(H[x]!==E)e.vertexAttribDivisor(x,E),H[x]=E}function R(){let x=r.newAttributes,E=r.enabledAttributes;for(let O=0,X=E.length;O<X;O++)if(E[O]!==x[O])e.disableVertexAttribArray(O),E[O]=0}function b(x,E,O,X,H,Y,j){if(j===!0)e.vertexAttribIPointer(x,E,O,H,Y);else e.vertexAttribPointer(x,E,O,X,H,Y)}function w(x,E,O,X){_();let H=X.attributes,Y=O.getAttributes(),j=E.defaultAttributeValues;for(let ee in Y){let G=Y[ee];if(G.location>=0){let z=H[ee];if(z===void 0){if(ee==="instanceMatrix"&&x.instanceMatrix)z=x.instanceMatrix;if(ee==="instanceColor"&&x.instanceColor)z=x.instanceColor}if(z!==void 0){let J=z.normalized,ie=z.itemSize,ue=t.get(z);if(ue===void 0)continue;let{buffer:we,type:Te,bytesPerElement:F}=ue,U=Te===e.INT||Te===e.UNSIGNED_INT||z.gpuType===Za;if(z.isInterleavedBufferAttribute){let q=z.data,re=q.stride,ge=z.offset;if(q.isInstancedInterleavedBuffer){for(let xe=0;xe<G.locationSize;xe++)p(G.location+xe,q.meshPerAttribute);if(x.isInstancedMesh!==!0&&X._maxInstanceCount===void 0)X._maxInstanceCount=q.meshPerAttribute*q.count}else for(let xe=0;xe<G.locationSize;xe++)f(G.location+xe);e.bindBuffer(e.ARRAY_BUFFER,we);for(let xe=0;xe<G.locationSize;xe++)b(G.location+xe,ie/G.locationSize,Te,J,re*F,(ge+ie/G.locationSize*xe)*F,U)}else{if(z.isInstancedBufferAttribute){for(let q=0;q<G.locationSize;q++)p(G.location+q,z.meshPerAttribute);if(x.isInstancedMesh!==!0&&X._maxInstanceCount===void 0)X._maxInstanceCount=z.meshPerAttribute*z.count}else for(let q=0;q<G.locationSize;q++)f(G.location+q);e.bindBuffer(e.ARRAY_BUFFER,we);for(let q=0;q<G.locationSize;q++)b(G.location+q,ie/G.locationSize,Te,J,ie*F,ie/G.locationSize*q*F,U)}}else if(j!==void 0){let J=j[ee];if(J!==void 0)switch(J.length){case 2:e.vertexAttrib2fv(G.location,J);break;case 3:e.vertexAttrib3fv(G.location,J);break;case 4:e.vertexAttrib4fv(G.location,J);break;default:e.vertexAttrib1fv(G.location,J)}}}}R()}function P(){B();for(let x in i){let E=i[x];for(let O in E){let X=E[O];for(let H in X)h(X[H].object),delete X[H];delete E[O]}delete i[x]}}function A(x){if(i[x.id]===void 0)return;let E=i[x.id];for(let O in E){let X=E[O];for(let H in X)h(X[H].object),delete X[H];delete E[O]}delete i[x.id]}function k(x){for(let E in i){let O=i[E];if(O[x.id]===void 0)continue;let X=O[x.id];for(let H in X)h(X[H].object),delete X[H];delete O[x.id]}}function B(){if(M(),a=!0,r===s)return;r=s,c(r.object)}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:M,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:k,initAttributes:_,enableAttribute:f,disableUnusedAttributes:R}}function Zm(e,t,n){let i;function s(c){i=c}function r(c,h){e.drawArrays(i,c,h),n.update(h,i,1)}function a(c,h,d){if(d===0)return;e.drawArraysInstanced(i,c,h,d),n.update(h,i,d)}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let m=0;for(let v=0;v<d;v++)m+=h[v];n.update(m,i,1)}function l(c,h,d,u){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<c.length;v++)a(c[v],h[v],u[v]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let v=0;for(let _=0;_<d;_++)v+=h[_]*u[_];n.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function qm(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let k=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(k){if(k!==sn&&i.convert(k)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(k){let B=k===As&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(k!==ti&&i.convert(k)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==kn&&!B)return!1;return!0}function l(k){if(k==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";k="mediump"}if(k==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let d=n.logarithmicDepthBuffer===!0,u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),R=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),w=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),P=v>0,A=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:R,maxVaryings:b,maxFragmentUniforms:w,vertexTextures:P,maxSamples:A}}function Ym(e){let t=this,n=null,i=0,s=!1,r=!1,a=new yn,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||i!==0||s;return s=u,i=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,m){let{clippingPlanes:v,clipIntersection:_,clipShadows:f}=d,p=e.get(d);if(!s||v===null||v.length===0||r&&!f)if(r)h(null);else c();else{let R=r?0:i,b=R*4,w=p.clippingState||null;l.value=w,w=h(v,u,b,m);for(let P=0;P!==b;++P)w[P]=n[P];p.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=R}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(d,u,m,v){let _=d!==null?d.length:0,f=null;if(_!==0){if(f=l.value,v!==!0||f===null){let p=m+_*4,R=u.matrixWorldInverse;if(o.getNormalMatrix(R),f===null||f.length<p)f=new Float32Array(p);for(let b=0,w=m;b!==_;++b,w+=4)a.copy(d[b]).applyMatrix4(R,o),a.normal.toArray(f,w),f[w+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}function Km(e){let t=new WeakMap;function n(a,o){if(o===Yi)a.mapping=qi;else if(o===Pr)a.mapping=ui;return a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Yi||o===Pr)if(t.has(a)){let l=t.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Oo(l.height);return c.fromEquirectangularTexture(e,a),t.set(a,c),a.addEventListener("dispose",s),n(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);if(l!==void 0)t.delete(o),l.dispose()}function r(){t=new WeakMap}return{get:i,dispose:r}}var as=4,xh=[0.125,0.215,0.35,0.446,0.526,0.582],Mi=20,il=new $o,bh=new Ye,sl=null,rl=0,al=0,ol=!1,bi=(1+Math.sqrt(5))/2,rs=1/bi,Mh=[new I(-bi,rs,0),new I(bi,rs,0),new I(-rs,0,bi),new I(rs,0,bi),new I(0,bi,-rs),new I(0,bi,rs),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Jm=new I;class Bs{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=Jm}=s;sl=this._renderer.getRenderTarget(),rl=this._renderer.getActiveCubeFace(),al=this._renderer.getActiveMipmapLevel(),ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let o=this._allocateTargets();if(o.depthBuffer=!0,this._sceneToCubeUV(e,n,i,o,a),t>0)this._blur(o,0,0,t);return this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Th(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=wh(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sl,rl,al),this._renderer.xr.enabled=ol,e.scissorTest=!1,ta(e,0,0,e.width,e.height)}_fromTexture(e,t){if(e.mapping===qi||e.mapping===ui)this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);sl=this._renderer.getRenderTarget(),rl=this._renderer.getActiveCubeFace(),al=this._renderer.getActiveMipmapLevel(),ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:As,format:sn,colorSpace:Cs,depthBuffer:!1},i=Sh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=Sh(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$m(s)),this._blurMaterial=Qm(s,e,t)}return i}_compileMaterial(e){let t=new kt(this._lodPlanes[0],e);this._renderer.compile(t,il)}_sceneToCubeUV(e,t,n,i,s){let o=new Bt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,{autoClear:d,toneMapping:u}=h;if(h.getClearColor(bh),h.toneMapping=bn,h.autoClear=!1,h.state.buffers.depth.getReversed())h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null);let v=new ns({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),_=new kt(new is,v),f=!1,p=e.background;if(p){if(p.isColor)v.color.copy(p),e.background=null,f=!0}else v.color.copy(bh),f=!0;for(let R=0;R<6;R++){let b=R%3;if(b===0)o.up.set(0,l[R],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x+c[R],s.y,s.z);else if(b===1)o.up.set(0,0,l[R]),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y+c[R],s.z);else o.up.set(0,l[R],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y,s.z+c[R]);let w=this._cubeSize;if(ta(i,b*w,R>2?w:0,w,w),h.setRenderTarget(i),f)h.render(_,o);h.render(e,o)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===qi||e.mapping===ui;if(i){if(this._cubemapMaterial===null)this._cubemapMaterial=Th();this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=wh();let s=i?this._cubemapMaterial:this._equirectMaterial,r=new kt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let o=this._cubeSize;ta(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(r,il)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Mh[(i-s-1)%Mh.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,r,a){let o=this._renderer,l=this._blurMaterial;if(r!=="latitudinal"&&r!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let c=3,h=new kt(this._lodPlanes[i],l),d=l.uniforms,u=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*Mi-1),v=s/m,_=isFinite(s)?1+Math.floor(c*v):Mi;if(_>Mi)console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Mi}`);let f=[],p=0;for(let A=0;A<Mi;++A){let k=A/v,B=Math.exp(-k*k/2);if(f.push(B),A===0)p+=B;else if(A<_)p+=2*B}for(let A=0;A<f.length;A++)f[A]=f[A]/p;if(d.envMap.value=e.texture,d.samples.value=_,d.weights.value=f,d.latitudinal.value=r==="latitudinal",a)d.poleAxis.value=a;let{_lodMax:R}=this;d.dTheta.value=m,d.mipInt.value=R-n;let b=this._sizeLods[i],w=3*b*(i>R-as?i-R+as:0),P=4*(this._cubeSize-b);ta(t,w,P,3*b,2*b),o.setRenderTarget(t),o.render(h,il)}}function $m(e){let t=[],n=[],i=[],s=e,r=e-as+1+xh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);n.push(o);let l=1/o;if(a>e-as)l=xh[a-e+as-1];else if(a===0)l=0;i.push(l);let c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,v=6,_=3,f=2,p=1,R=new Float32Array(_*v*m),b=new Float32Array(f*v*m),w=new Float32Array(p*v*m);for(let A=0;A<m;A++){let k=A%3*2/3-1,B=A>2?0:-1,M=[k,B,0,k+0.6666666666666666,B,0,k+0.6666666666666666,B+1,0,k,B,0,k+0.6666666666666666,B+1,0,k,B+1,0];R.set(M,_*v*A),b.set(u,f*v*A);let x=[A,A,A,A,A,A];w.set(x,p*v*A)}let P=new hn;if(P.setAttribute("position",new bt(R,_)),P.setAttribute("uv",new bt(b,f)),P.setAttribute("faceIndex",new bt(w,p)),t.push(P),s>as)s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Sh(e,t,n){let i=new Gn(e,t,n);return i.texture.mapping=Ss,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ta(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function Qm(e,t,n){let i=new Float32Array(Mi),s=new I(0,1,0);return new dn({name:"SphericalGaussianBlur",defines:{n:Mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hl(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function wh(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hl(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Th(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function hl(){return`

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
	`}function eg(e){let t=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Yi||l===Pr,h=l===qi||l===ui;if(c||h){let d=t.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u){if(n===null)n=new Bs(e);return d=c?n.fromEquirectangular(o,d):n.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture}else if(d!==void 0)return d.texture;else{let m=o.image;if(c&&m&&m.height>0||h&&m&&s(m)){if(n===null)n=new Bs(e);return d=c?n.fromEquirectangular(o):n.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)if(o[h]!==void 0)l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);if(c!==void 0)t.delete(l),c.dispose()}function a(){if(t=new WeakMap,n!==null)n.dispose(),n=null}return{get:i,dispose:a}}function tg(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)ji("THREE.WebGLRenderer: "+i+" extension not supported.");return s}}}function ng(e,t,n,i){let s={},r=new WeakMap;function a(d){let u=d.target;if(u.index!==null)t.remove(u.index);for(let v in u.attributes)t.remove(u.attributes[v]);u.removeEventListener("dispose",a),delete s[u.id];let m=r.get(u);if(m)t.remove(m),r.delete(u);if(i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0)delete u._maxInstanceCount;n.memory.geometries--}function o(d,u){if(s[u.id]===!0)return u;return u.addEventListener("dispose",a),s[u.id]=!0,n.memory.geometries++,u}function l(d){let u=d.attributes;for(let m in u)t.update(u[m],e.ARRAY_BUFFER)}function c(d){let u=[],m=d.index,v=d.attributes.position,_=0;if(m!==null){let R=m.array;_=m.version;for(let b=0,w=R.length;b<w;b+=3){let P=R[b+0],A=R[b+1],k=R[b+2];u.push(P,A,A,k,k,P)}}else if(v!==void 0){let R=v.array;_=v.version;for(let b=0,w=R.length/3-1;b<w;b+=3){let P=b+0,A=b+1,k=b+2;u.push(P,A,A,k,k,P)}}else return;let f=new((zo(u))?Hr:Br)(u,1);f.version=_;let p=r.get(d);if(p)t.remove(p);r.set(d,f)}function h(d){let u=r.get(d);if(u){let m=d.index;if(m!==null){if(u.version<m.version)c(d)}}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function ig(e,t,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,m){e.drawElements(i,m,r,u*a),n.update(m,i,1)}function c(u,m,v){if(v===0)return;e.drawElementsInstanced(i,m,r,u*a,v),n.update(m,i,v)}function h(u,m,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,u,0,v);let f=0;for(let p=0;p<v;p++)f+=m[p];n.update(f,i,1)}function d(u,m,v,_){if(v===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<u.length;p++)c(u[p]/a,m[p],_[p]);else{f.multiDrawElementsInstancedWEBGL(i,m,0,r,u,0,_,0,v);let p=0;for(let R=0;R<v;R++)p+=m[R]*_[R];n.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function sg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function rg(e,t,n){let i=new WeakMap,s=new xt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let M=function(){k.dispose(),i.delete(o),o.removeEventListener("dispose",M)};if(u!==void 0)u.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],R=o.morphAttributes.color||[],b=0;if(m===!0)b=1;if(v===!0)b=2;if(_===!0)b=3;let w=o.attributes.position.count*b,P=1;if(w>t.maxTextureSize)P=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize;let A=new Float32Array(w*P*4*d),k=new Or(A,w,P,d);k.type=kn,k.needsUpdate=!0;let B=b*4;for(let x=0;x<d;x++){let E=f[x],O=p[x],X=R[x],H=w*P*4*x;for(let Y=0;Y<E.count;Y++){let j=Y*B;if(m===!0)s.fromBufferAttribute(E,Y),A[H+j+0]=s.x,A[H+j+1]=s.y,A[H+j+2]=s.z,A[H+j+3]=0;if(v===!0)s.fromBufferAttribute(O,Y),A[H+j+4]=s.x,A[H+j+5]=s.y,A[H+j+6]=s.z,A[H+j+7]=0;if(_===!0)s.fromBufferAttribute(X,Y),A[H+j+8]=s.x,A[H+j+9]=s.y,A[H+j+10]=s.z,A[H+j+11]=X.itemSize===4?s.w:1}}u={count:d,texture:k,size:new Ge(w,P)},i.set(o,u),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function ag(e,t,n,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c)t.update(d),s.set(d,c);if(l.isInstancedMesh){if(l.hasEventListener("dispose",o)===!1)l.addEventListener("dispose",o);if(s.get(l)!==c){if(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null)n.update(l.instanceColor,e.ARRAY_BUFFER);s.set(l,c)}}if(l.isSkinnedMesh){let u=l.skeleton;if(s.get(u)!==c)u.update(),s.set(u,c)}return d}function a(){s=new WeakMap}function o(l){let c=l.target;if(c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null)n.remove(c.instanceColor)}return{update:r,dispose:a}}var Wh=new Ct,Eh=new Xr(1,1),jh=new Or,Xh=new Ps,Zh=new Vr,Ah=[],Rh=[],Ch=new Float32Array(16),kh=new Float32Array(9),Ph=new Float32Array(4);function os(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Ah[s];if(r===void 0)r=new Float32Array(s),Ah[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function St(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function wt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function ia(e,t){let n=Rh[t];if(n===void 0)n=new Int32Array(t),Rh[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function og(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function lg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(St(n,t))return;e.uniform2fv(this.addr,t),wt(n,t)}}function cg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(St(n,t))return;e.uniform3fv(this.addr,t),wt(n,t)}}function hg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(St(n,t))return;e.uniform4fv(this.addr,t),wt(n,t)}}function dg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(St(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),wt(n,t)}else{if(St(n,i))return;Ph.set(i),e.uniformMatrix2fv(this.addr,!1,Ph),wt(n,i)}}function ug(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(St(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),wt(n,t)}else{if(St(n,i))return;kh.set(i),e.uniformMatrix3fv(this.addr,!1,kh),wt(n,i)}}function fg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(St(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),wt(n,t)}else{if(St(n,i))return;Ch.set(i),e.uniformMatrix4fv(this.addr,!1,Ch),wt(n,i)}}function pg(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function mg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(St(n,t))return;e.uniform2iv(this.addr,t),wt(n,t)}}function gg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(St(n,t))return;e.uniform3iv(this.addr,t),wt(n,t)}}function vg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(St(n,t))return;e.uniform4iv(this.addr,t),wt(n,t)}}function _g(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function yg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(St(n,t))return;e.uniform2uiv(this.addr,t),wt(n,t)}}function xg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(St(n,t))return;e.uniform3uiv(this.addr,t),wt(n,t)}}function bg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(St(n,t))return;e.uniform4uiv(this.addr,t),wt(n,t)}}function Mg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)Eh.compareFunction=Co,r=Eh;else r=Wh;n.setTexture2D(t||r,s)}function Sg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Xh,s)}function wg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTextureCube(t||Zh,s)}function Tg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||jh,s)}function Eg(e){switch(e){case 5126:return og;case 35664:return lg;case 35665:return cg;case 35666:return hg;case 35674:return dg;case 35675:return ug;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return vg;case 5125:return _g;case 36294:return yg;case 36295:return xg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Tg}}function Ag(e,t){e.uniform1fv(this.addr,t)}function Rg(e,t){let n=os(t,this.size,2);e.uniform2fv(this.addr,n)}function Cg(e,t){let n=os(t,this.size,3);e.uniform3fv(this.addr,n)}function kg(e,t){let n=os(t,this.size,4);e.uniform4fv(this.addr,n)}function Pg(e,t){let n=os(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ig(e,t){let n=os(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Dg(e,t){let n=os(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function zg(e,t){e.uniform1iv(this.addr,t)}function Lg(e,t){e.uniform2iv(this.addr,t)}function Ug(e,t){e.uniform3iv(this.addr,t)}function Ng(e,t){e.uniform4iv(this.addr,t)}function Fg(e,t){e.uniform1uiv(this.addr,t)}function Og(e,t){e.uniform2uiv(this.addr,t)}function Bg(e,t){e.uniform3uiv(this.addr,t)}function Hg(e,t){e.uniform4uiv(this.addr,t)}function Gg(e,t,n){let i=this.cache,s=t.length,r=ia(n,s);if(!St(i,r))e.uniform1iv(this.addr,r),wt(i,r);for(let a=0;a!==s;++a)n.setTexture2D(t[a]||Wh,r[a])}function Vg(e,t,n){let i=this.cache,s=t.length,r=ia(n,s);if(!St(i,r))e.uniform1iv(this.addr,r),wt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Xh,r[a])}function Wg(e,t,n){let i=this.cache,s=t.length,r=ia(n,s);if(!St(i,r))e.uniform1iv(this.addr,r),wt(i,r);for(let a=0;a!==s;++a)n.setTextureCube(t[a]||Zh,r[a])}function jg(e,t,n){let i=this.cache,s=t.length,r=ia(n,s);if(!St(i,r))e.uniform1iv(this.addr,r),wt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||jh,r[a])}function Xg(e){switch(e){case 5126:return Ag;case 35664:return Rg;case 35665:return Cg;case 35666:return kg;case 35674:return Pg;case 35675:return Ig;case 35676:return Dg;case 5124:case 35670:return zg;case 35667:case 35671:return Lg;case 35668:case 35672:return Ug;case 35669:case 35673:return Ng;case 5125:return Fg;case 36294:return Og;case 36295:return Bg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return jg}}class qh{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Eg(t.type)}}class Yh{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xg(t.type)}}class Kh{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var ll=/(\w+)(\])?(\[|\.)?/g;function Ih(e,t){e.seq.push(t),e.map[t.id]=t}function Zg(e,t,n){let i=e.name,s=i.length;ll.lastIndex=0;while(!0){let r=ll.exec(i),a=ll.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){Ih(n,c===void 0?new qh(o,e,t):new Yh(o,e,t));break}else{let d=n.map[o];if(d===void 0)d=new Kh(o),Ih(n,d);n=d}}}class Os{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);Zg(s,r,this)}}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Dh(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var qg=37297,Yg=0;function Kg(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var zh=new Ve;function Jg(e){$e._getMatrix(zh,$e.workingColorSpace,e);let t=`mat3( ${zh.elements.map((n)=>n.toFixed(4))} )`;switch($e.getTransfer(e)){case Ro:return[t,"LinearTransferOETF"];case ft:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Lh(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+Kg(e.getShaderSource(t),o)}else return r}function $g(e,t){let n=Jg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function Qg(e,t){let n;switch(t){case Bc:n="Linear";break;case Hc:n="Reinhard";break;case Gc:n="Cineon";break;case Vc:n="ACESFilmic";break;case jc:n="AgX";break;case Xc:n="Neutral";break;case Wc:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var na=new I;function ev(){$e.getLuminanceCoefficients(na);let e=na.x.toFixed(4),t=na.y.toFixed(4),n=na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function tv(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fs).join(`
`)}function nv(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function iv(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Fs(e){return e!==""}function Uh(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function cl(e){return e.replace(sv,av)}var rv=new Map;function av(e,t){let n=je[t];if(n===void 0){let i=rv.get(t);if(i!==void 0)n=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw Error("Can not resolve #include <"+t+">")}return cl(n)}var ov=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fh(e){return e.replace(ov,lv)}function lv(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Oh(e){let t=`precision ${e.precision} float;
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
	`;if(e.precision==="highp")t+=`
#define HIGH_PRECISION`;else if(e.precision==="mediump")t+=`
#define MEDIUM_PRECISION`;else if(e.precision==="lowp")t+=`
#define LOW_PRECISION`;return t}function cv(e){let t="SHADOWMAP_TYPE_BASIC";if(e.shadowMapType===Va)t="SHADOWMAP_TYPE_PCF";else if(e.shadowMapType===yc)t="SHADOWMAP_TYPE_PCF_SOFT";else if(e.shadowMapType===Rn)t="SHADOWMAP_TYPE_VSM";return t}function hv(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case qi:case ui:t="ENVMAP_TYPE_CUBE";break;case Ss:t="ENVMAP_TYPE_CUBE_UV";break}return t}function dv(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case ui:t="ENVMAP_MODE_REFRACTION";break}return t}function uv(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Nc:t="ENVMAP_BLENDING_MULTIPLY";break;case Fc:t="ENVMAP_BLENDING_MIX";break;case Oc:t="ENVMAP_BLENDING_ADD";break}return t}function fv(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function pv(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=cv(n),c=hv(n),h=dv(n),d=uv(n),u=fv(n),m=tv(n),v=nv(r),_=s.createProgram(),f,p,R=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Fs).join(`
`),f.length>0)f+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Fs).join(`
`),p.length>0)p+=`
`}else f=[Oh(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Fs).join(`
`),p=[Oh(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==bn?"#define TONE_MAPPING":"",n.toneMapping!==bn?je.tonemapping_pars_fragment:"",n.toneMapping!==bn?Qg("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,$g("linearToOutputTexel",n.outputColorSpace),ev(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Fs).join(`
`);if(a=cl(a),a=Uh(a,n),a=Nh(a,n),o=cl(o),o=Uh(o,n),o=Nh(o,n),a=Fh(a),o=Fh(o),n.isRawShaderMaterial!==!0)R=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,p=["#define varying in",n.glslVersion===ko?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===ko?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let b=R+f+a,w=R+p+o,P=Dh(s,s.VERTEX_SHADER,b),A=Dh(s,s.FRAGMENT_SHADER,w);if(s.attachShader(_,P),s.attachShader(_,A),n.index0AttributeName!==void 0)s.bindAttribLocation(_,0,n.index0AttributeName);else if(n.morphTargets===!0)s.bindAttribLocation(_,0,"position");s.linkProgram(_);function k(E){if(e.debug.checkShaderErrors){let O=s.getProgramInfoLog(_)||"",X=s.getShaderInfoLog(P)||"",H=s.getShaderInfoLog(A)||"",Y=O.trim(),j=X.trim(),ee=H.trim(),G=!0,z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,_,P,A);else{let J=Lh(s,P,"vertex"),ie=Lh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+Y+`
`+J+`
`+ie)}else if(Y!=="")console.warn("THREE.WebGLProgram: Program Info Log:",Y);else if(j===""||ee==="")z=!1;if(z)E.diagnostics={runnable:G,programLog:Y,vertexShader:{log:j,prefix:f},fragmentShader:{log:ee,prefix:p}}}s.deleteShader(P),s.deleteShader(A),B=new Os(s,_),M=iv(s,_)}let B;this.getUniforms=function(){if(B===void 0)k(this);return B};let M;this.getAttributes=function(){if(M===void 0)k(this);return M};let x=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(x===!1)x=s.getProgramParameter(_,qg);return x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Yg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=A,this}var mv=0;class Jh{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let{vertexShader:t,fragmentShader:n}=e,i=this._getShaderStage(t),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);if(r.has(i)===!1)r.add(i),i.usedTimes++;if(r.has(s)===!1)r.add(s),s.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new $h(e),t.set(e,n);return n}}class $h{constructor(e){this.id=mv++,this.code=e,this.usedTimes=0}}function gv(e,t,n,i,s,r,a){let o=new Ds,l=new Jh,c=new Set,h=[],{logarithmicDepthBuffer:d,vertexTextures:u,precision:m}=s,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){if(c.add(M),M===0)return"uv";return`uv${M}`}function f(M,x,E,O,X){let H=O.fog,Y=X.geometry,j=M.isMeshStandardMaterial?O.environment:null,ee=(M.isMeshStandardMaterial?n:t).get(M.envMap||j),G=!!ee&&ee.mapping===Ss?ee.image.height:null,z=v[M.type];if(M.precision!==null){if(m=s.getMaxPrecision(M.precision),m!==M.precision)console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead.")}let J=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ie=J!==void 0?J.length:0,ue=0;if(Y.morphAttributes.position!==void 0)ue=1;if(Y.morphAttributes.normal!==void 0)ue=2;if(Y.morphAttributes.color!==void 0)ue=3;let we,Te,F,U;if(z){let rt=In[z];we=rt.vertexShader,Te=rt.fragmentShader}else we=M.vertexShader,Te=M.fragmentShader,l.update(M),F=l.getVertexShaderID(M),U=l.getFragmentShaderID(M);let q=e.getRenderTarget(),re=e.state.buffers.depth.getReversed(),ge=X.isInstancedMesh===!0,xe=X.isBatchedMesh===!0,_e=!!M.map,S=!!M.matcap,fe=!!ee,Me=!!M.aoMap,ke=!!M.lightMap,be=!!M.bumpMap,We=!!M.normalMap,Z=!!M.displacementMap,te=!!M.emissiveMap,Ue=!!M.metalnessMap,Xe=!!M.roughnessMap,tt=M.anisotropy>0,T=M.clearcoat>0,g=M.dispersion>0,N=M.iridescence>0,Q=M.sheen>0,se=M.transmission>0,K=tt&&!!M.anisotropyMap,Se=T&&!!M.clearcoatMap,ce=T&&!!M.clearcoatNormalMap,Pe=T&&!!M.clearcoatRoughnessMap,Oe=N&&!!M.iridescenceMap,le=N&&!!M.iridescenceThicknessMap,ve=Q&&!!M.sheenColorMap,Ie=Q&&!!M.sheenRoughnessMap,De=!!M.specularMap,ye=!!M.specularColorMap,Ze=!!M.specularIntensityMap,C=se&&!!M.transmissionMap,pe=se&&!!M.thicknessMap,he=!!M.gradientMap,Ae=!!M.alphaMap,ae=M.alphaTest>0,ne=!!M.alphaHash,Ce=!!M.extensions,He=bn;if(M.toneMapped){if(q===null||q.isXRRenderTarget===!0)He=e.toneMapping}let dt={shaderID:z,shaderType:M.type,shaderName:M.name,vertexShader:we,fragmentShader:Te,defines:M.defines,customVertexShaderID:F,customFragmentShaderID:U,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:xe,batchingColor:xe&&X._colorsTexture!==null,instancing:ge,instancingColor:ge&&X.instanceColor!==null,instancingMorph:ge&&X.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:q===null?e.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Cs,alphaToCoverage:!!M.alphaToCoverage,map:_e,matcap:S,envMap:fe,envMapMode:fe&&ee.mapping,envMapCubeUVHeight:G,aoMap:Me,lightMap:ke,bumpMap:be,normalMap:We,displacementMap:u&&Z,emissiveMap:te,normalMapObjectSpace:We&&M.normalMapType===ah,normalMapTangentSpace:We&&M.normalMapType===rh,metalnessMap:Ue,roughnessMap:Xe,anisotropy:tt,anisotropyMap:K,clearcoat:T,clearcoatMap:Se,clearcoatNormalMap:ce,clearcoatRoughnessMap:Pe,dispersion:g,iridescence:N,iridescenceMap:Oe,iridescenceThicknessMap:le,sheen:Q,sheenColorMap:ve,sheenRoughnessMap:Ie,specularMap:De,specularColorMap:ye,specularIntensityMap:Ze,transmission:se,transmissionMap:C,thicknessMap:pe,gradientMap:he,opaque:M.transparent===!1&&M.blending===bs&&M.alphaToCoverage===!1,alphaMap:Ae,alphaTest:ae,alphaHash:ne,combine:M.combine,mapUv:_e&&_(M.map.channel),aoMapUv:Me&&_(M.aoMap.channel),lightMapUv:ke&&_(M.lightMap.channel),bumpMapUv:be&&_(M.bumpMap.channel),normalMapUv:We&&_(M.normalMap.channel),displacementMapUv:Z&&_(M.displacementMap.channel),emissiveMapUv:te&&_(M.emissiveMap.channel),metalnessMapUv:Ue&&_(M.metalnessMap.channel),roughnessMapUv:Xe&&_(M.roughnessMap.channel),anisotropyMapUv:K&&_(M.anisotropyMap.channel),clearcoatMapUv:Se&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:ce&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:le&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&_(M.sheenRoughnessMap.channel),specularMapUv:De&&_(M.specularMap.channel),specularColorMapUv:ye&&_(M.specularColorMap.channel),specularIntensityMapUv:Ze&&_(M.specularIntensityMap.channel),transmissionMapUv:C&&_(M.transmissionMap.channel),thicknessMapUv:pe&&_(M.thicknessMap.channel),alphaMapUv:Ae&&_(M.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(We||tt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!Y.attributes.uv&&(_e||Ae),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:re,skinning:X.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:ue,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:e.shadowMap.enabled&&E.length>0,shadowMapType:e.shadowMap.type,toneMapping:He,decodeVideoTexture:_e&&M.map.isVideoTexture===!0&&$e.getTransfer(M.map.colorSpace)===ft,decodeVideoTextureEmissive:te&&M.emissiveMap.isVideoTexture===!0&&$e.getTransfer(M.emissiveMap.colorSpace)===ft,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Zt,flipSided:M.side===nn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ce&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&M.extensions.multiDraw===!0||xe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt}function p(M){let x=[];if(M.shaderID)x.push(M.shaderID);else x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID);if(M.defines!==void 0)for(let E in M.defines)x.push(E),x.push(M.defines[E]);if(M.isRawShaderMaterial===!1)R(x,M),b(x,M),x.push(e.outputColorSpace);return x.push(M.customProgramCacheKey),x.join()}function R(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function b(M,x){if(o.disableAll(),x.supportsVertexTextures)o.enable(0);if(x.instancing)o.enable(1);if(x.instancingColor)o.enable(2);if(x.instancingMorph)o.enable(3);if(x.matcap)o.enable(4);if(x.envMap)o.enable(5);if(x.normalMapObjectSpace)o.enable(6);if(x.normalMapTangentSpace)o.enable(7);if(x.clearcoat)o.enable(8);if(x.iridescence)o.enable(9);if(x.alphaTest)o.enable(10);if(x.vertexColors)o.enable(11);if(x.vertexAlphas)o.enable(12);if(x.vertexUv1s)o.enable(13);if(x.vertexUv2s)o.enable(14);if(x.vertexUv3s)o.enable(15);if(x.vertexTangents)o.enable(16);if(x.anisotropy)o.enable(17);if(x.alphaHash)o.enable(18);if(x.batching)o.enable(19);if(x.dispersion)o.enable(20);if(x.batchingColor)o.enable(21);if(x.gradientMap)o.enable(22);if(M.push(o.mask),o.disableAll(),x.fog)o.enable(0);if(x.useFog)o.enable(1);if(x.flatShading)o.enable(2);if(x.logarithmicDepthBuffer)o.enable(3);if(x.reversedDepthBuffer)o.enable(4);if(x.skinning)o.enable(5);if(x.morphTargets)o.enable(6);if(x.morphNormals)o.enable(7);if(x.morphColors)o.enable(8);if(x.premultipliedAlpha)o.enable(9);if(x.shadowMapEnabled)o.enable(10);if(x.doubleSided)o.enable(11);if(x.flipSided)o.enable(12);if(x.useDepthPacking)o.enable(13);if(x.dithering)o.enable(14);if(x.transmission)o.enable(15);if(x.sheen)o.enable(16);if(x.opaque)o.enable(17);if(x.pointsUvs)o.enable(18);if(x.decodeVideoTexture)o.enable(19);if(x.decodeVideoTextureEmissive)o.enable(20);if(x.alphaToCoverage)o.enable(21);M.push(o.mask)}function w(M){let x=v[M.type],E;if(x){let O=In[x];E=vh.clone(O.uniforms)}else E=M.uniforms;return E}function P(M,x){let E;for(let O=0,X=h.length;O<X;O++){let H=h[O];if(H.cacheKey===x){E=H,++E.usedTimes;break}}if(E===void 0)E=new pv(e,x,M,r),h.push(E);return E}function A(M){if(--M.usedTimes===0){let x=h.indexOf(M);h[x]=h[h.length-1],h.pop(),M.destroy()}}function k(M){l.remove(M)}function B(){l.dispose()}return{getParameters:f,getProgramCacheKey:p,getUniforms:w,acquireProgram:P,releaseProgram:A,releaseShaderCache:k,programs:h,dispose:B}}function vv(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function _v(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Bh(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function Hh(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(d,u,m,v,_,f){let p=e[t];if(p===void 0)p={id:d.id,object:d,geometry:u,material:m,groupOrder:v,renderOrder:d.renderOrder,z:_,group:f},e[t]=p;else p.id=d.id,p.object=d,p.geometry=u,p.material=m,p.groupOrder=v,p.renderOrder=d.renderOrder,p.z=_,p.group=f;return t++,p}function o(d,u,m,v,_,f){let p=a(d,u,m,v,_,f);if(m.transmission>0)i.push(p);else if(m.transparent===!0)s.push(p);else n.push(p)}function l(d,u,m,v,_,f){let p=a(d,u,m,v,_,f);if(m.transmission>0)i.unshift(p);else if(m.transparent===!0)s.unshift(p);else n.unshift(p)}function c(d,u){if(n.length>1)n.sort(d||_v);if(i.length>1)i.sort(u||Bh);if(s.length>1)s.sort(u||Bh)}function h(){for(let d=t,u=e.length;d<u;d++){let m=e[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function yv(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new Hh,e.set(i,[a]);else if(s>=r.length)a=new Hh,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function xv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new I,color:new Ye};break;case"SpotLight":n={position:new I,direction:new I,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new I,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":n={direction:new I,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":n={color:new Ye,position:new I,halfWidth:new I,halfHeight:new I};break}return e[t.id]=n,n}}}function bv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var Mv=0;function Sv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function wv(e){let t=new xv,n=bv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);let s=new I,r=new ot,a=new ot;function o(c){let h=0,d=0,u=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let m=0,v=0,_=0,f=0,p=0,R=0,b=0,w=0,P=0,A=0,k=0;c.sort(Sv);for(let M=0,x=c.length;M<x;M++){let E=c[M],{color:O,intensity:X,distance:H}=E,Y=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=O.r*X,d+=O.g*X,u+=O.b*X;else if(E.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(E.sh.coefficients[j],X);k++}else if(E.isDirectionalLight){let j=t.get(E);if(j.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let ee=E.shadow,G=n.get(E);G.shadowIntensity=ee.intensity,G.shadowBias=ee.bias,G.shadowNormalBias=ee.normalBias,G.shadowRadius=ee.radius,G.shadowMapSize=ee.mapSize,i.directionalShadow[m]=G,i.directionalShadowMap[m]=Y,i.directionalShadowMatrix[m]=E.shadow.matrix,R++}i.directional[m]=j,m++}else if(E.isSpotLight){let j=t.get(E);j.position.setFromMatrixPosition(E.matrixWorld),j.color.copy(O).multiplyScalar(X),j.distance=H,j.coneCos=Math.cos(E.angle),j.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),j.decay=E.decay,i.spot[_]=j;let ee=E.shadow;if(E.map){if(i.spotLightMap[P]=E.map,P++,ee.updateMatrices(E),E.castShadow)A++}if(i.spotLightMatrix[_]=ee.matrix,E.castShadow){let G=n.get(E);G.shadowIntensity=ee.intensity,G.shadowBias=ee.bias,G.shadowNormalBias=ee.normalBias,G.shadowRadius=ee.radius,G.shadowMapSize=ee.mapSize,i.spotShadow[_]=G,i.spotShadowMap[_]=Y,w++}_++}else if(E.isRectAreaLight){let j=t.get(E);j.color.copy(O).multiplyScalar(X),j.halfWidth.set(E.width*0.5,0,0),j.halfHeight.set(0,E.height*0.5,0),i.rectArea[f]=j,f++}else if(E.isPointLight){let j=t.get(E);if(j.color.copy(E.color).multiplyScalar(E.intensity),j.distance=E.distance,j.decay=E.decay,E.castShadow){let ee=E.shadow,G=n.get(E);G.shadowIntensity=ee.intensity,G.shadowBias=ee.bias,G.shadowNormalBias=ee.normalBias,G.shadowRadius=ee.radius,G.shadowMapSize=ee.mapSize,G.shadowCameraNear=ee.camera.near,G.shadowCameraFar=ee.camera.far,i.pointShadow[v]=G,i.pointShadowMap[v]=Y,i.pointShadowMatrix[v]=E.shadow.matrix,b++}i.point[v]=j,v++}else if(E.isHemisphereLight){let j=t.get(E);j.skyColor.copy(E.color).multiplyScalar(X),j.groundColor.copy(E.groundColor).multiplyScalar(X),i.hemi[p]=j,p++}}if(f>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2;else i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let B=i.hash;if(B.directionalLength!==m||B.pointLength!==v||B.spotLength!==_||B.rectAreaLength!==f||B.hemiLength!==p||B.numDirectionalShadows!==R||B.numPointShadows!==b||B.numSpotShadows!==w||B.numSpotMaps!==P||B.numLightProbes!==k)i.directional.length=m,i.spot.length=_,i.rectArea.length=f,i.point.length=v,i.hemi.length=p,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=R,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=w+P-A,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=k,B.directionalLength=m,B.pointLength=v,B.spotLength=_,B.rectAreaLength=f,B.hemiLength=p,B.numDirectionalShadows=R,B.numPointShadows=b,B.numSpotShadows=w,B.numSpotMaps=P,B.numLightProbes=k,i.version=Mv++}function l(c,h){let d=0,u=0,m=0,v=0,_=0,f=h.matrixWorldInverse;for(let p=0,R=c.length;p<R;p++){let b=c[p];if(b.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),d++}else if(b.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),m++}else if(b.isRectAreaLight){let w=i.rectArea[v];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(f),a.identity(),r.copy(b.matrixWorld),r.premultiply(f),a.extractRotation(r),w.halfWidth.set(b.width*0.5,0,0),w.halfHeight.set(0,b.height*0.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let w=i.point[u];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(f),u++}else if(b.isHemisphereLight){let w=i.hemi[_];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(f),_++}}}return{setup:o,setupView:l,state:i}}function Gh(e){let t=new wv(e),n=[],i=[];function s(h){c.camera=h,n.length=0,i.length=0}function r(h){n.push(h)}function a(h){i.push(h)}function o(){t.setup(n)}function l(h){t.setupView(n,h)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Tv(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new Gh(e),t.set(s,[o]);else if(r>=a.length)o=new Gh(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var Ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Av=`uniform sampler2D shadow_pass;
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
}`;function Rv(e,t,n){let i=new jr,s=new Ge,r=new Ge,a=new xt,o=new Bo({depthPacking:sh}),l=new Ho,c={},h=n.maxTextureSize,d={[Qn]:nn,[nn]:Qn,[Zt]:Zt},u=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:Ev,fragmentShader:Av}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let v=new hn;v.setAttribute("position",new bt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let _=new kt(v,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Va;let p=this.type;this.render=function(A,k,B){if(f.enabled===!1)return;if(f.autoUpdate===!1&&f.needsUpdate===!1)return;if(A.length===0)return;let M=e.getRenderTarget(),x=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),O=e.state;if(O.setBlending(ei),O.buffers.depth.getReversed()===!0)O.buffers.color.setClear(0,0,0,0);else O.buffers.color.setClear(1,1,1,1);O.buffers.depth.setTest(!0),O.setScissorTest(!1);let X=p!==Rn&&this.type===Rn,H=p===Rn&&this.type!==Rn;for(let Y=0,j=A.length;Y<j;Y++){let ee=A[Y],G=ee.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let z=G.getFrameExtents();if(s.multiply(z),r.copy(G.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/z.x),s.x=r.x*z.x,G.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/z.y),s.y=r.y*z.y,G.mapSize.y=r.y}if(G.map===null||X===!0||H===!0){let ie=this.type!==Rn?{minFilter:Ki,magFilter:Ki}:{};if(G.map!==null)G.map.dispose();G.map=new Gn(s.x,s.y,ie),G.map.texture.name=ee.name+".shadowMap",G.camera.updateProjectionMatrix()}e.setRenderTarget(G.map),e.clear();let J=G.getViewportCount();for(let ie=0;ie<J;ie++){let ue=G.getViewport(ie);a.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),O.viewport(a),G.updateMatrices(ee,ie),i=G.getFrustum(),w(k,B,G.camera,ee,this.type)}if(G.isPointLightShadow!==!0&&this.type===Rn)R(G,B);G.needsUpdate=!1}p=this.type,f.needsUpdate=!1,e.setRenderTarget(M,x,E)};function R(A,k){let B=t.update(_);if(u.defines.VSM_SAMPLES!==A.blurSamples)u.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new Gn(s.x,s.y);u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(k,null,B,u,_,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(k,null,B,m,_,null)}function b(A,k,B,M){let x=null,E=B.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(E!==void 0)x=E;else if(x=B.isPointLight===!0?l:o,e.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0||k.alphaToCoverage===!0){let O=x.uuid,X=k.uuid,H=c[O];if(H===void 0)H={},c[O]=H;let Y=H[X];if(Y===void 0)Y=x.clone(),H[X]=Y,k.addEventListener("dispose",P);x=Y}if(x.visible=k.visible,x.wireframe=k.wireframe,M===Rn)x.side=k.shadowSide!==null?k.shadowSide:k.side;else x.side=k.shadowSide!==null?k.shadowSide:d[k.side];if(x.alphaMap=k.alphaMap,x.alphaTest=k.alphaToCoverage===!0?0.5:k.alphaTest,x.map=k.map,x.clipShadows=k.clipShadows,x.clippingPlanes=k.clippingPlanes,x.clipIntersection=k.clipIntersection,x.displacementMap=k.displacementMap,x.displacementScale=k.displacementScale,x.displacementBias=k.displacementBias,x.wireframeLinewidth=k.wireframeLinewidth,x.linewidth=k.linewidth,B.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let O=e.properties.get(x);O.light=B}return x}function w(A,k,B,M,x){if(A.visible===!1)return;if(A.layers.test(k.layers)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&x===Rn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,A.matrixWorld);let X=t.update(A),H=A.material;if(Array.isArray(H)){let Y=X.groups;for(let j=0,ee=Y.length;j<ee;j++){let G=Y[j],z=H[G.materialIndex];if(z&&z.visible){let J=b(A,z,M,x);A.onBeforeShadow(e,A,k,B,X,J,G),e.renderBufferDirect(B,null,X,J,A,G),A.onAfterShadow(e,A,k,B,X,J,G)}}}else if(H.visible){let Y=b(A,H,M,x);A.onBeforeShadow(e,A,k,B,X,Y,null),e.renderBufferDirect(B,null,X,Y,A,null),A.onAfterShadow(e,A,k,B,X,Y,null)}}}let O=A.children;for(let X=0,H=O.length;X<H;X++)w(O[X],k,B,M,x)}function P(A){A.target.removeEventListener("dispose",P);for(let B in c){let M=c[B],x=A.target.uuid;if(x in M)M[x].dispose(),delete M[x]}}}var Cv={[Tr]:Er,[Ar]:Zi,[Rr]:kr,[Ms]:Cr,[Er]:Tr,[Zi]:Ar,[kr]:Rr,[Cr]:Ms};function kv(e,t){function n(){let C=!1,pe=new xt,he=null,Ae=new xt(0,0,0,0);return{setMask:function(ae){if(he!==ae&&!C)e.colorMask(ae,ae,ae,ae),he=ae},setLocked:function(ae){C=ae},setClear:function(ae,ne,Ce,He,dt){if(dt===!0)ae*=He,ne*=He,Ce*=He;if(pe.set(ae,ne,Ce,He),Ae.equals(pe)===!1)e.clearColor(ae,ne,Ce,He),Ae.copy(pe)},reset:function(){C=!1,he=null,Ae.set(-1,0,0,0)}}}function i(){let C=!1,pe=!1,he=null,Ae=null,ae=null;return{setReversed:function(ne){if(pe!==ne){let Ce=t.get("EXT_clip_control");if(ne)Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT);else Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT);pe=ne;let He=ae;ae=null,this.setClear(He)}},getReversed:function(){return pe},setTest:function(ne){if(ne)q(e.DEPTH_TEST);else re(e.DEPTH_TEST)},setMask:function(ne){if(he!==ne&&!C)e.depthMask(ne),he=ne},setFunc:function(ne){if(pe)ne=Cv[ne];if(Ae!==ne){switch(ne){case Tr:e.depthFunc(e.NEVER);break;case Er:e.depthFunc(e.ALWAYS);break;case Ar:e.depthFunc(e.LESS);break;case Ms:e.depthFunc(e.LEQUAL);break;case Rr:e.depthFunc(e.EQUAL);break;case Cr:e.depthFunc(e.GEQUAL);break;case Zi:e.depthFunc(e.GREATER);break;case kr:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Ae=ne}},setLocked:function(ne){C=ne},setClear:function(ne){if(ae!==ne){if(pe)ne=1-ne;e.clearDepth(ne),ae=ne}},reset:function(){C=!1,he=null,Ae=null,ae=null,pe=!1}}}function s(){let C=!1,pe=null,he=null,Ae=null,ae=null,ne=null,Ce=null,He=null,dt=null;return{setTest:function(rt){if(!C)if(rt)q(e.STENCIL_TEST);else re(e.STENCIL_TEST)},setMask:function(rt){if(pe!==rt&&!C)e.stencilMask(rt),pe=rt},setFunc:function(rt,En,An){if(he!==rt||Ae!==En||ae!==An)e.stencilFunc(rt,En,An),he=rt,Ae=En,ae=An},setOp:function(rt,En,An){if(ne!==rt||Ce!==En||He!==An)e.stencilOp(rt,En,An),ne=rt,Ce=En,He=An},setLocked:function(rt){C=rt},setClear:function(rt){if(dt!==rt)e.clearStencil(rt),dt=rt},reset:function(){C=!1,pe=null,he=null,Ae=null,ae=null,ne=null,Ce=null,He=null,dt=null}}}let r=new n,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,m=[],v=null,_=!1,f=null,p=null,R=null,b=null,w=null,P=null,A=null,k=new Ye(0,0,0),B=0,M=!1,x=null,E=null,O=null,X=null,H=null,Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ee=0,G=e.getParameter(e.VERSION);if(G.indexOf("WebGL")!==-1)ee=parseFloat(/^WebGL (\d)/.exec(G)[1]),j=ee>=1;else if(G.indexOf("OpenGL ES")!==-1)ee=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),j=ee>=2;let z=null,J={},ie=e.getParameter(e.SCISSOR_BOX),ue=e.getParameter(e.VIEWPORT),we=new xt().fromArray(ie),Te=new xt().fromArray(ue);function F(C,pe,he,Ae){let ae=new Uint8Array(4),ne=e.createTexture();e.bindTexture(C,ne),e.texParameteri(C,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(C,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ce=0;Ce<he;Ce++)if(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)e.texImage3D(pe,0,e.RGBA,1,1,Ae,0,e.RGBA,e.UNSIGNED_BYTE,ae);else e.texImage2D(pe+Ce,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ae);return ne}let U={};U[e.TEXTURE_2D]=F(e.TEXTURE_2D,e.TEXTURE_2D,1),U[e.TEXTURE_CUBE_MAP]=F(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[e.TEXTURE_2D_ARRAY]=F(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),U[e.TEXTURE_3D]=F(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),q(e.DEPTH_TEST),a.setFunc(Ms),be(!1),We(Ga),q(e.CULL_FACE),Me(ei);function q(C){if(h[C]!==!0)e.enable(C),h[C]=!0}function re(C){if(h[C]!==!1)e.disable(C),h[C]=!1}function ge(C,pe){if(d[C]!==pe){if(e.bindFramebuffer(C,pe),d[C]=pe,C===e.DRAW_FRAMEBUFFER)d[e.FRAMEBUFFER]=pe;if(C===e.FRAMEBUFFER)d[e.DRAW_FRAMEBUFFER]=pe;return!0}return!1}function xe(C,pe){let he=m,Ae=!1;if(C){if(he=u.get(pe),he===void 0)he=[],u.set(pe,he);let ae=C.textures;if(he.length!==ae.length||he[0]!==e.COLOR_ATTACHMENT0){for(let ne=0,Ce=ae.length;ne<Ce;ne++)he[ne]=e.COLOR_ATTACHMENT0+ne;he.length=ae.length,Ae=!0}}else if(he[0]!==e.BACK)he[0]=e.BACK,Ae=!0;if(Ae)e.drawBuffers(he)}function _e(C){if(v!==C)return e.useProgram(C),v=C,!0;return!1}let S={[Xi]:e.FUNC_ADD,[xc]:e.FUNC_SUBTRACT,[bc]:e.FUNC_REVERSE_SUBTRACT};S[Mc]=e.MIN,S[Sc]=e.MAX;let fe={[wc]:e.ZERO,[Sr]:e.ONE,[Tc]:e.SRC_COLOR,[Ac]:e.SRC_ALPHA,[Ic]:e.SRC_ALPHA_SATURATE,[kc]:e.DST_COLOR,[Rc]:e.DST_ALPHA,[Ec]:e.ONE_MINUS_SRC_COLOR,[wr]:e.ONE_MINUS_SRC_ALPHA,[Pc]:e.ONE_MINUS_DST_COLOR,[Cc]:e.ONE_MINUS_DST_ALPHA,[Dc]:e.CONSTANT_COLOR,[zc]:e.ONE_MINUS_CONSTANT_COLOR,[Lc]:e.CONSTANT_ALPHA,[Uc]:e.ONE_MINUS_CONSTANT_ALPHA};function Me(C,pe,he,Ae,ae,ne,Ce,He,dt,rt){if(C===ei){if(_===!0)re(e.BLEND),_=!1;return}if(_===!1)q(e.BLEND),_=!0;if(C!==Mr){if(C!==f||rt!==M){if(p!==Xi||w!==Xi)e.blendEquation(e.FUNC_ADD),p=Xi,w=Xi;if(rt)switch(C){case bs:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Wa:e.blendFunc(e.ONE,e.ONE);break;case ja:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Xa:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case bs:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Wa:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case ja:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xa:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}R=null,b=null,P=null,A=null,k.set(0,0,0),B=0,f=C,M=rt}return}if(ae=ae||pe,ne=ne||he,Ce=Ce||Ae,pe!==p||ae!==w)e.blendEquationSeparate(S[pe],S[ae]),p=pe,w=ae;if(he!==R||Ae!==b||ne!==P||Ce!==A)e.blendFuncSeparate(fe[he],fe[Ae],fe[ne],fe[Ce]),R=he,b=Ae,P=ne,A=Ce;if(He.equals(k)===!1||dt!==B)e.blendColor(He.r,He.g,He.b,dt),k.copy(He),B=dt;f=C,M=!1}function ke(C,pe){C.side===Zt?re(e.CULL_FACE):q(e.CULL_FACE);let he=C.side===nn;if(pe)he=!he;be(he),C.blending===bs&&C.transparent===!1?Me(ei):Me(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let Ae=C.stencilWrite;if(o.setTest(Ae),Ae)o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass);te(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?q(e.SAMPLE_ALPHA_TO_COVERAGE):re(e.SAMPLE_ALPHA_TO_COVERAGE)}function be(C){if(x!==C){if(C)e.frontFace(e.CW);else e.frontFace(e.CCW);x=C}}function We(C){if(C!==vc){if(q(e.CULL_FACE),C!==E)if(C===Ga)e.cullFace(e.BACK);else if(C===_c)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else re(e.CULL_FACE);E=C}function Z(C){if(C!==O){if(j)e.lineWidth(C);O=C}}function te(C,pe,he){if(C){if(q(e.POLYGON_OFFSET_FILL),X!==pe||H!==he)e.polygonOffset(pe,he),X=pe,H=he}else re(e.POLYGON_OFFSET_FILL)}function Ue(C){if(C)q(e.SCISSOR_TEST);else re(e.SCISSOR_TEST)}function Xe(C){if(C===void 0)C=e.TEXTURE0+Y-1;if(z!==C)e.activeTexture(C),z=C}function tt(C,pe,he){if(he===void 0)if(z===null)he=e.TEXTURE0+Y-1;else he=z;let Ae=J[he];if(Ae===void 0)Ae={type:void 0,texture:void 0},J[he]=Ae;if(Ae.type!==C||Ae.texture!==pe){if(z!==he)e.activeTexture(he),z=he;e.bindTexture(C,pe||U[C]),Ae.type=C,Ae.texture=pe}}function T(){let C=J[z];if(C!==void 0&&C.type!==void 0)e.bindTexture(C.type,null),C.type=void 0,C.texture=void 0}function g(){try{e.compressedTexImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function N(){try{e.compressedTexImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Q(){try{e.texSubImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function se(){try{e.texSubImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function K(){try{e.compressedTexSubImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Se(){try{e.compressedTexSubImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ce(){try{e.texStorage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Pe(){try{e.texStorage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Oe(){try{e.texImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function le(){try{e.texImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ve(C){if(we.equals(C)===!1)e.scissor(C.x,C.y,C.z,C.w),we.copy(C)}function Ie(C){if(Te.equals(C)===!1)e.viewport(C.x,C.y,C.z,C.w),Te.copy(C)}function De(C,pe){let he=c.get(pe);if(he===void 0)he=new WeakMap,c.set(pe,he);let Ae=he.get(C);if(Ae===void 0)Ae=e.getUniformBlockIndex(pe,C.name),he.set(C,Ae)}function ye(C,pe){let Ae=c.get(pe).get(C);if(l.get(pe)!==Ae)e.uniformBlockBinding(pe,Ae,C.__bindingPointIndex),l.set(pe,Ae)}function Ze(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},z=null,J={},d={},u=new WeakMap,m=[],v=null,_=!1,f=null,p=null,R=null,b=null,w=null,P=null,A=null,k=new Ye(0,0,0),B=0,M=!1,x=null,E=null,O=null,X=null,H=null,we.set(0,0,e.canvas.width,e.canvas.height),Te.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:q,disable:re,bindFramebuffer:ge,drawBuffers:xe,useProgram:_e,setBlending:Me,setMaterial:ke,setFlipSided:be,setCullFace:We,setLineWidth:Z,setPolygonOffset:te,setScissorTest:Ue,activeTexture:Xe,bindTexture:tt,unbindTexture:T,compressedTexImage2D:g,compressedTexImage3D:N,texImage2D:Oe,texImage3D:le,updateUBOMapping:De,uniformBlockBinding:ye,texStorage2D:ce,texStorage3D:Pe,texSubImage2D:Q,texSubImage3D:se,compressedTexSubImage2D:K,compressedTexSubImage3D:Se,scissor:ve,viewport:Ie,reset:Ze}}function Pv(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ge,h=new WeakMap,d,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function v(T,g){return m?new OffscreenCanvas(T,g):Wi("canvas")}function _(T,g,N){let Q=1,se=tt(T);if(se.width>N||se.height>N)Q=N/Math.max(se.width,se.height);if(Q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let K=Math.floor(Q*se.width),Se=Math.floor(Q*se.height);if(d===void 0)d=v(K,Se);let ce=g?v(K,Se):d;return ce.width=K,ce.height=Se,ce.getContext("2d").drawImage(T,0,0,K,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+K+"x"+Se+")."),ce}else{if("data"in T)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+").");return T}return T}function f(T){return T.generateMipmaps}function p(T){e.generateMipmap(T)}function R(T){if(T.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(T.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function b(T,g,N,Q,se=!1){if(T!==null){if(e[T]!==void 0)return e[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let K=g;if(g===e.RED){if(N===e.FLOAT)K=e.R32F;if(N===e.HALF_FLOAT)K=e.R16F;if(N===e.UNSIGNED_BYTE)K=e.R8}if(g===e.RED_INTEGER){if(N===e.UNSIGNED_BYTE)K=e.R8UI;if(N===e.UNSIGNED_SHORT)K=e.R16UI;if(N===e.UNSIGNED_INT)K=e.R32UI;if(N===e.BYTE)K=e.R8I;if(N===e.SHORT)K=e.R16I;if(N===e.INT)K=e.R32I}if(g===e.RG){if(N===e.FLOAT)K=e.RG32F;if(N===e.HALF_FLOAT)K=e.RG16F;if(N===e.UNSIGNED_BYTE)K=e.RG8}if(g===e.RG_INTEGER){if(N===e.UNSIGNED_BYTE)K=e.RG8UI;if(N===e.UNSIGNED_SHORT)K=e.RG16UI;if(N===e.UNSIGNED_INT)K=e.RG32UI;if(N===e.BYTE)K=e.RG8I;if(N===e.SHORT)K=e.RG16I;if(N===e.INT)K=e.RG32I}if(g===e.RGB_INTEGER){if(N===e.UNSIGNED_BYTE)K=e.RGB8UI;if(N===e.UNSIGNED_SHORT)K=e.RGB16UI;if(N===e.UNSIGNED_INT)K=e.RGB32UI;if(N===e.BYTE)K=e.RGB8I;if(N===e.SHORT)K=e.RGB16I;if(N===e.INT)K=e.RGB32I}if(g===e.RGBA_INTEGER){if(N===e.UNSIGNED_BYTE)K=e.RGBA8UI;if(N===e.UNSIGNED_SHORT)K=e.RGBA16UI;if(N===e.UNSIGNED_INT)K=e.RGBA32UI;if(N===e.BYTE)K=e.RGBA8I;if(N===e.SHORT)K=e.RGBA16I;if(N===e.INT)K=e.RGBA32I}if(g===e.RGB){if(N===e.UNSIGNED_INT_5_9_9_9_REV)K=e.RGB9_E5;if(N===e.UNSIGNED_INT_10F_11F_11F_REV)K=e.R11F_G11F_B10F}if(g===e.RGBA){let Se=se?Ro:$e.getTransfer(Q);if(N===e.FLOAT)K=e.RGBA32F;if(N===e.HALF_FLOAT)K=e.RGBA16F;if(N===e.UNSIGNED_BYTE)K=Se===ft?e.SRGB8_ALPHA8:e.RGBA8;if(N===e.UNSIGNED_SHORT_4_4_4_4)K=e.RGBA4;if(N===e.UNSIGNED_SHORT_5_5_5_1)K=e.RGB5_A1}if(K===e.R16F||K===e.R32F||K===e.RG16F||K===e.RG32F||K===e.RGBA16F||K===e.RGBA32F)t.get("EXT_color_buffer_float");return K}function w(T,g){let N;if(T){if(g===null||g===$i||g===Qi)N=e.DEPTH24_STENCIL8;else if(g===kn)N=e.DEPTH32F_STENCIL8;else if(g===Es)N=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(g===null||g===$i||g===Qi)N=e.DEPTH_COMPONENT24;else if(g===kn)N=e.DEPTH_COMPONENT32F;else if(g===Es)N=e.DEPTH_COMPONENT16;return N}function P(T,g){if(f(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ki&&T.minFilter!==Cn)return Math.log2(Math.max(g.width,g.height))+1;else if(T.mipmaps!==void 0&&T.mipmaps.length>0)return T.mipmaps.length;else if(T.isCompressedTexture&&Array.isArray(T.image))return g.mipmaps.length;else return 1}function A(T){let g=T.target;if(g.removeEventListener("dispose",A),B(g),g.isVideoTexture)h.delete(g)}function k(T){let g=T.target;g.removeEventListener("dispose",k),x(g)}function B(T){let g=i.get(T);if(g.__webglInit===void 0)return;let N=T.source,Q=u.get(N);if(Q){let se=Q[g.__cacheKey];if(se.usedTimes--,se.usedTimes===0)M(T);if(Object.keys(Q).length===0)u.delete(N)}i.remove(T)}function M(T){let g=i.get(T);e.deleteTexture(g.__webglTexture);let N=T.source,Q=u.get(N);delete Q[g.__cacheKey],a.memory.textures--}function x(T){let g=i.get(T);if(T.depthTexture)T.depthTexture.dispose(),i.remove(T.depthTexture);if(T.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(g.__webglFramebuffer[Q]))for(let se=0;se<g.__webglFramebuffer[Q].length;se++)e.deleteFramebuffer(g.__webglFramebuffer[Q][se]);else e.deleteFramebuffer(g.__webglFramebuffer[Q]);if(g.__webglDepthbuffer)e.deleteRenderbuffer(g.__webglDepthbuffer[Q])}else{if(Array.isArray(g.__webglFramebuffer))for(let Q=0;Q<g.__webglFramebuffer.length;Q++)e.deleteFramebuffer(g.__webglFramebuffer[Q]);else e.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer)e.deleteRenderbuffer(g.__webglDepthbuffer);if(g.__webglMultisampledFramebuffer)e.deleteFramebuffer(g.__webglMultisampledFramebuffer);if(g.__webglColorRenderbuffer){for(let Q=0;Q<g.__webglColorRenderbuffer.length;Q++)if(g.__webglColorRenderbuffer[Q])e.deleteRenderbuffer(g.__webglColorRenderbuffer[Q])}if(g.__webglDepthRenderbuffer)e.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let N=T.textures;for(let Q=0,se=N.length;Q<se;Q++){let K=i.get(N[Q]);if(K.__webglTexture)e.deleteTexture(K.__webglTexture),a.memory.textures--;i.remove(N[Q])}i.remove(T)}let E=0;function O(){E=0}function X(){let T=E;if(T>=s.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures);return E+=1,T}function H(T){let g=[];return g.push(T.wrapS),g.push(T.wrapT),g.push(T.wrapR||0),g.push(T.magFilter),g.push(T.minFilter),g.push(T.anisotropy),g.push(T.internalFormat),g.push(T.format),g.push(T.type),g.push(T.generateMipmaps),g.push(T.premultiplyAlpha),g.push(T.flipY),g.push(T.unpackAlignment),g.push(T.colorSpace),g.join()}function Y(T,g){let N=i.get(T);if(T.isVideoTexture)Ue(T);if(T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&N.__version!==T.version){let Q=T.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(N,T,g);return}}else if(T.isExternalTexture)N.__webglTexture=T.sourceTexture?T.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,N.__webglTexture,e.TEXTURE0+g)}function j(T,g){let N=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&N.__version!==T.version){U(N,T,g);return}n.bindTexture(e.TEXTURE_2D_ARRAY,N.__webglTexture,e.TEXTURE0+g)}function ee(T,g){let N=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&N.__version!==T.version){U(N,T,g);return}n.bindTexture(e.TEXTURE_3D,N.__webglTexture,e.TEXTURE0+g)}function G(T,g){let N=i.get(T);if(T.version>0&&N.__version!==T.version){q(N,T,g);return}n.bindTexture(e.TEXTURE_CUBE_MAP,N.__webglTexture,e.TEXTURE0+g)}let z={[ws]:e.REPEAT,[Zc]:e.CLAMP_TO_EDGE,[qc]:e.MIRRORED_REPEAT},J={[Ki]:e.NEAREST,[Yc]:e.NEAREST_MIPMAP_NEAREST,[Ts]:e.NEAREST_MIPMAP_LINEAR,[Cn]:e.LINEAR,[Ir]:e.LINEAR_MIPMAP_NEAREST,[Ji]:e.LINEAR_MIPMAP_LINEAR},ie={[oh]:e.NEVER,[fh]:e.ALWAYS,[lh]:e.LESS,[Co]:e.LEQUAL,[ch]:e.EQUAL,[uh]:e.GEQUAL,[hh]:e.GREATER,[dh]:e.NOTEQUAL};function ue(T,g){if(g.type===kn&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===Cn||g.magFilter===Ir||g.magFilter===Ts||g.magFilter===Ji||g.minFilter===Cn||g.minFilter===Ir||g.minFilter===Ts||g.minFilter===Ji))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(T,e.TEXTURE_WRAP_S,z[g.wrapS]),e.texParameteri(T,e.TEXTURE_WRAP_T,z[g.wrapT]),T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY)e.texParameteri(T,e.TEXTURE_WRAP_R,z[g.wrapR]);if(e.texParameteri(T,e.TEXTURE_MAG_FILTER,J[g.magFilter]),e.texParameteri(T,e.TEXTURE_MIN_FILTER,J[g.minFilter]),g.compareFunction)e.texParameteri(T,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(T,e.TEXTURE_COMPARE_FUNC,ie[g.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Ki)return;if(g.minFilter!==Ts&&g.minFilter!==Ji)return;if(g.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||i.get(g).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");e.texParameterf(T,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),i.get(g).__currentAnisotropy=g.anisotropy}}}function we(T,g){let N=!1;if(T.__webglInit===void 0)T.__webglInit=!0,g.addEventListener("dispose",A);let Q=g.source,se=u.get(Q);if(se===void 0)se={},u.set(Q,se);let K=H(g);if(K!==T.__cacheKey){if(se[K]===void 0)se[K]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,N=!0;se[K].usedTimes++;let Se=se[T.__cacheKey];if(Se!==void 0){if(se[T.__cacheKey].usedTimes--,Se.usedTimes===0)M(g)}T.__cacheKey=K,T.__webglTexture=se[K].texture}return N}function Te(T,g,N){return Math.floor(Math.floor(T/N)/g)}function F(T,g,N,Q){let K=T.updateRanges;if(K.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,g.width,g.height,N,Q,g.data);else{K.sort((le,ve)=>le.start-ve.start);let Se=0;for(let le=1;le<K.length;le++){let ve=K[Se],Ie=K[le],De=ve.start+ve.count,ye=Te(Ie.start,g.width,4),Ze=Te(ve.start,g.width,4);if(Ie.start<=De+1&&ye===Ze&&Te(Ie.start+Ie.count-1,g.width,4)===ye)ve.count=Math.max(ve.count,Ie.start+Ie.count-ve.start);else++Se,K[Se]=Ie}K.length=Se+1;let ce=e.getParameter(e.UNPACK_ROW_LENGTH),Pe=e.getParameter(e.UNPACK_SKIP_PIXELS),Oe=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,g.width);for(let le=0,ve=K.length;le<ve;le++){let Ie=K[le],De=Math.floor(Ie.start/4),ye=Math.ceil(Ie.count/4),Ze=De%g.width,C=Math.floor(De/g.width),pe=ye,he=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ze),e.pixelStorei(e.UNPACK_SKIP_ROWS,C),n.texSubImage2D(e.TEXTURE_2D,0,Ze,C,pe,1,N,Q,g.data)}T.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ce),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Pe),e.pixelStorei(e.UNPACK_SKIP_ROWS,Oe)}}function U(T,g,N){let Q=e.TEXTURE_2D;if(g.isDataArrayTexture||g.isCompressedArrayTexture)Q=e.TEXTURE_2D_ARRAY;if(g.isData3DTexture)Q=e.TEXTURE_3D;let se=we(T,g),K=g.source;n.bindTexture(Q,T.__webglTexture,e.TEXTURE0+N);let Se=i.get(K);if(K.version!==Se.__version||se===!0){n.activeTexture(e.TEXTURE0+N);let ce=$e.getPrimaries($e.workingColorSpace),Pe=g.colorSpace===fi?null:$e.getPrimaries(g.colorSpace),Oe=g.colorSpace===fi||ce===Pe?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let le=_(g.image,!1,s.maxTextureSize);le=Xe(g,le);let ve=r.convert(g.format,g.colorSpace),Ie=r.convert(g.type),De=b(g.internalFormat,ve,Ie,g.colorSpace,g.isVideoTexture);ue(Q,g);let ye,Ze=g.mipmaps,C=g.isVideoTexture!==!0,pe=Se.__version===void 0||se===!0,he=K.dataReady,Ae=P(g,le);if(g.isDepthTexture){if(De=w(g.format===Rs,g.type),pe)if(C)n.texStorage2D(e.TEXTURE_2D,1,De,le.width,le.height);else n.texImage2D(e.TEXTURE_2D,0,De,le.width,le.height,0,ve,Ie,null)}else if(g.isDataTexture)if(Ze.length>0){if(C&&pe)n.texStorage2D(e.TEXTURE_2D,Ae,De,Ze[0].width,Ze[0].height);for(let ae=0,ne=Ze.length;ae<ne;ae++)if(ye=Ze[ae],C){if(he)n.texSubImage2D(e.TEXTURE_2D,ae,0,0,ye.width,ye.height,ve,Ie,ye.data)}else n.texImage2D(e.TEXTURE_2D,ae,De,ye.width,ye.height,0,ve,Ie,ye.data);g.generateMipmaps=!1}else if(C){if(pe)n.texStorage2D(e.TEXTURE_2D,Ae,De,le.width,le.height);if(he)F(g,le,ve,Ie)}else n.texImage2D(e.TEXTURE_2D,0,De,le.width,le.height,0,ve,Ie,le.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){if(C&&pe)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ae,De,Ze[0].width,Ze[0].height,le.depth);for(let ae=0,ne=Ze.length;ae<ne;ae++)if(ye=Ze[ae],g.format!==sn)if(ve!==null)if(C){if(he)if(g.layerUpdates.size>0){let Ce=nl(ye.width,ye.height,g.format,g.type);for(let He of g.layerUpdates){let dt=ye.data.subarray(He*Ce/ye.data.BYTES_PER_ELEMENT,(He+1)*Ce/ye.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ae,0,0,He,ye.width,ye.height,1,ve,dt)}g.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ae,0,0,0,ye.width,ye.height,le.depth,ve,ye.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ae,De,ye.width,ye.height,le.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(C){if(he)n.texSubImage3D(e.TEXTURE_2D_ARRAY,ae,0,0,0,ye.width,ye.height,le.depth,ve,Ie,ye.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,ae,De,ye.width,ye.height,le.depth,0,ve,Ie,ye.data)}else{if(C&&pe)n.texStorage2D(e.TEXTURE_2D,Ae,De,Ze[0].width,Ze[0].height);for(let ae=0,ne=Ze.length;ae<ne;ae++)if(ye=Ze[ae],g.format!==sn)if(ve!==null)if(C){if(he)n.compressedTexSubImage2D(e.TEXTURE_2D,ae,0,0,ye.width,ye.height,ve,ye.data)}else n.compressedTexImage2D(e.TEXTURE_2D,ae,De,ye.width,ye.height,0,ye.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(C){if(he)n.texSubImage2D(e.TEXTURE_2D,ae,0,0,ye.width,ye.height,ve,Ie,ye.data)}else n.texImage2D(e.TEXTURE_2D,ae,De,ye.width,ye.height,0,ve,Ie,ye.data)}else if(g.isDataArrayTexture)if(C){if(pe)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ae,De,le.width,le.height,le.depth);if(he)if(g.layerUpdates.size>0){let ae=nl(le.width,le.height,g.format,g.type);for(let ne of g.layerUpdates){let Ce=le.data.subarray(ne*ae/le.data.BYTES_PER_ELEMENT,(ne+1)*ae/le.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ne,le.width,le.height,1,ve,Ie,Ce)}g.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,ve,Ie,le.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,De,le.width,le.height,le.depth,0,ve,Ie,le.data);else if(g.isData3DTexture)if(C){if(pe)n.texStorage3D(e.TEXTURE_3D,Ae,De,le.width,le.height,le.depth);if(he)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,ve,Ie,le.data)}else n.texImage3D(e.TEXTURE_3D,0,De,le.width,le.height,le.depth,0,ve,Ie,le.data);else if(g.isFramebufferTexture){if(pe)if(C)n.texStorage2D(e.TEXTURE_2D,Ae,De,le.width,le.height);else{let ae=le.width,ne=le.height;for(let Ce=0;Ce<Ae;Ce++)n.texImage2D(e.TEXTURE_2D,Ce,De,ae,ne,0,ve,Ie,null),ae>>=1,ne>>=1}}else if(Ze.length>0){if(C&&pe){let ae=tt(Ze[0]);n.texStorage2D(e.TEXTURE_2D,Ae,De,ae.width,ae.height)}for(let ae=0,ne=Ze.length;ae<ne;ae++)if(ye=Ze[ae],C){if(he)n.texSubImage2D(e.TEXTURE_2D,ae,0,0,ve,Ie,ye)}else n.texImage2D(e.TEXTURE_2D,ae,De,ve,Ie,ye);g.generateMipmaps=!1}else if(C){if(pe){let ae=tt(le);n.texStorage2D(e.TEXTURE_2D,Ae,De,ae.width,ae.height)}if(he)n.texSubImage2D(e.TEXTURE_2D,0,0,0,ve,Ie,le)}else n.texImage2D(e.TEXTURE_2D,0,De,ve,Ie,le);if(f(g))p(Q);if(Se.__version=K.version,g.onUpdate)g.onUpdate(g)}T.__version=g.version}function q(T,g,N){if(g.image.length!==6)return;let Q=we(T,g),se=g.source;n.bindTexture(e.TEXTURE_CUBE_MAP,T.__webglTexture,e.TEXTURE0+N);let K=i.get(se);if(se.version!==K.__version||Q===!0){n.activeTexture(e.TEXTURE0+N);let Se=$e.getPrimaries($e.workingColorSpace),ce=g.colorSpace===fi?null:$e.getPrimaries(g.colorSpace),Pe=g.colorSpace===fi||Se===ce?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let Oe=g.isCompressedTexture||g.image[0].isCompressedTexture,le=g.image[0]&&g.image[0].isDataTexture,ve=[];for(let ne=0;ne<6;ne++){if(!Oe&&!le)ve[ne]=_(g.image[ne],!0,s.maxCubemapSize);else ve[ne]=le?g.image[ne].image:g.image[ne];ve[ne]=Xe(g,ve[ne])}let Ie=ve[0],De=r.convert(g.format,g.colorSpace),ye=r.convert(g.type),Ze=b(g.internalFormat,De,ye,g.colorSpace),C=g.isVideoTexture!==!0,pe=K.__version===void 0||Q===!0,he=se.dataReady,Ae=P(g,Ie);ue(e.TEXTURE_CUBE_MAP,g);let ae;if(Oe){if(C&&pe)n.texStorage2D(e.TEXTURE_CUBE_MAP,Ae,Ze,Ie.width,Ie.height);for(let ne=0;ne<6;ne++){ae=ve[ne].mipmaps;for(let Ce=0;Ce<ae.length;Ce++){let He=ae[Ce];if(g.format!==sn)if(De!==null)if(C){if(he)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ce,0,0,He.width,He.height,De,He.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ce,Ze,He.width,He.height,0,He.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(C){if(he)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ce,0,0,He.width,He.height,De,ye,He.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ce,Ze,He.width,He.height,0,De,ye,He.data)}}}else{if(ae=g.mipmaps,C&&pe){if(ae.length>0)Ae++;let ne=tt(ve[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Ae,Ze,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(le){if(C){if(he)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ve[ne].width,ve[ne].height,De,ye,ve[ne].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ze,ve[ne].width,ve[ne].height,0,De,ye,ve[ne].data);for(let Ce=0;Ce<ae.length;Ce++){let dt=ae[Ce].image[ne].image;if(C){if(he)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ce+1,0,0,dt.width,dt.height,De,ye,dt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ce+1,Ze,dt.width,dt.height,0,De,ye,dt.data)}}else{if(C){if(he)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,De,ye,ve[ne])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ze,De,ye,ve[ne]);for(let Ce=0;Ce<ae.length;Ce++){let He=ae[Ce];if(C){if(he)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ce+1,0,0,De,ye,He.image[ne])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ce+1,Ze,De,ye,He.image[ne])}}}if(f(g))p(e.TEXTURE_CUBE_MAP);if(K.__version=se.version,g.onUpdate)g.onUpdate(g)}T.__version=g.version}function re(T,g,N,Q,se,K){let Se=r.convert(N.format,N.colorSpace),ce=r.convert(N.type),Pe=b(N.internalFormat,Se,ce,N.colorSpace),Oe=i.get(g),le=i.get(N);if(le.__renderTarget=g,!Oe.__hasExternalTextures){let ve=Math.max(1,g.width>>K),Ie=Math.max(1,g.height>>K);if(se===e.TEXTURE_3D||se===e.TEXTURE_2D_ARRAY)n.texImage3D(se,K,Pe,ve,Ie,g.depth,0,Se,ce,null);else n.texImage2D(se,K,Pe,ve,Ie,0,Se,ce,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,T),te(g))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Q,se,le.__webglTexture,0,Z(g));else if(se===e.TEXTURE_2D||se>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,Q,se,le.__webglTexture,K);n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(T,g,N){if(e.bindRenderbuffer(e.RENDERBUFFER,T),g.depthBuffer){let Q=g.depthTexture,se=Q&&Q.isDepthTexture?Q.type:null,K=w(g.stencilBuffer,se),Se=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ce=Z(g);if(te(g))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ce,K,g.width,g.height);else if(N)e.renderbufferStorageMultisample(e.RENDERBUFFER,ce,K,g.width,g.height);else e.renderbufferStorage(e.RENDERBUFFER,K,g.width,g.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,Se,e.RENDERBUFFER,T)}else{let Q=g.textures;for(let se=0;se<Q.length;se++){let K=Q[se],Se=r.convert(K.format,K.colorSpace),ce=r.convert(K.type),Pe=b(K.internalFormat,Se,ce,K.colorSpace),Oe=Z(g);if(N&&te(g)===!1)e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe,Pe,g.width,g.height);else if(te(g))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe,Pe,g.width,g.height);else e.renderbufferStorage(e.RENDERBUFFER,Pe,g.width,g.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function xe(T,g){if(g&&g.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,T),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(g.depthTexture);if(Q.__renderTarget=g,!Q.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0;Y(g.depthTexture,0);let se=Q.__webglTexture,K=Z(g);if(g.depthTexture.format===Dr)if(te(g))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,se,0,K);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,se,0);else if(g.depthTexture.format===Rs)if(te(g))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,se,0,K);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,se,0);else throw Error("Unknown depthTexture format")}function _e(T){let g=i.get(T),N=T.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==T.depthTexture){let Q=T.depthTexture;if(g.__depthDisposeCallback)g.__depthDisposeCallback();if(Q){let se=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,Q.removeEventListener("dispose",se)};Q.addEventListener("dispose",se),g.__depthDisposeCallback=se}g.__boundDepthTexture=Q}if(T.depthTexture&&!g.__autoAllocateDepthBuffer){if(N)throw Error("target.depthTexture not supported in Cube render targets");let Q=T.texture.mipmaps;if(Q&&Q.length>0)xe(g.__webglFramebuffer[0],T);else xe(g.__webglFramebuffer,T)}else if(N){g.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[Q]),g.__webglDepthbuffer[Q]===void 0)g.__webglDepthbuffer[Q]=e.createRenderbuffer(),ge(g.__webglDepthbuffer[Q],T,!1);else{let se=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,K=g.__webglDepthbuffer[Q];e.bindRenderbuffer(e.RENDERBUFFER,K),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,K)}}else{let Q=T.texture.mipmaps;if(Q&&Q.length>0)n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer);if(g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=e.createRenderbuffer(),ge(g.__webglDepthbuffer,T,!1);else{let se=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,K=g.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,K),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,K)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function S(T,g,N){let Q=i.get(T);if(g!==void 0)re(Q.__webglFramebuffer,T,T.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(N!==void 0)_e(T)}function fe(T){let g=T.texture,N=i.get(T),Q=i.get(g);T.addEventListener("dispose",k);let se=T.textures,K=T.isWebGLCubeRenderTarget===!0,Se=se.length>1;if(!Se){if(Q.__webglTexture===void 0)Q.__webglTexture=e.createTexture();Q.__version=g.version,a.memory.textures++}if(K){N.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(g.mipmaps&&g.mipmaps.length>0){N.__webglFramebuffer[ce]=[];for(let Pe=0;Pe<g.mipmaps.length;Pe++)N.__webglFramebuffer[ce][Pe]=e.createFramebuffer()}else N.__webglFramebuffer[ce]=e.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){N.__webglFramebuffer=[];for(let ce=0;ce<g.mipmaps.length;ce++)N.__webglFramebuffer[ce]=e.createFramebuffer()}else N.__webglFramebuffer=e.createFramebuffer();if(Se)for(let ce=0,Pe=se.length;ce<Pe;ce++){let Oe=i.get(se[ce]);if(Oe.__webglTexture===void 0)Oe.__webglTexture=e.createTexture(),a.memory.textures++}if(T.samples>0&&te(T)===!1){N.__webglMultisampledFramebuffer=e.createFramebuffer(),N.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let ce=0;ce<se.length;ce++){let Pe=se[ce];N.__webglColorRenderbuffer[ce]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,N.__webglColorRenderbuffer[ce]);let Oe=r.convert(Pe.format,Pe.colorSpace),le=r.convert(Pe.type),ve=b(Pe.internalFormat,Oe,le,Pe.colorSpace,T.isXRRenderTarget===!0),Ie=Z(T);e.renderbufferStorageMultisample(e.RENDERBUFFER,Ie,ve,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.RENDERBUFFER,N.__webglColorRenderbuffer[ce])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),T.depthBuffer)N.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(N.__webglDepthRenderbuffer,T,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(K){n.bindTexture(e.TEXTURE_CUBE_MAP,Q.__webglTexture),ue(e.TEXTURE_CUBE_MAP,g);for(let ce=0;ce<6;ce++)if(g.mipmaps&&g.mipmaps.length>0)for(let Pe=0;Pe<g.mipmaps.length;Pe++)re(N.__webglFramebuffer[ce][Pe],T,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Pe);else re(N.__webglFramebuffer[ce],T,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);if(f(g))p(e.TEXTURE_CUBE_MAP);n.unbindTexture()}else if(Se){for(let ce=0,Pe=se.length;ce<Pe;ce++){let Oe=se[ce],le=i.get(Oe),ve=e.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)ve=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(ve,le.__webglTexture),ue(ve,Oe),re(N.__webglFramebuffer,T,Oe,e.COLOR_ATTACHMENT0+ce,ve,0),f(Oe))p(ve)}n.unbindTexture()}else{let ce=e.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)ce=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(ce,Q.__webglTexture),ue(ce,g),g.mipmaps&&g.mipmaps.length>0)for(let Pe=0;Pe<g.mipmaps.length;Pe++)re(N.__webglFramebuffer[Pe],T,g,e.COLOR_ATTACHMENT0,ce,Pe);else re(N.__webglFramebuffer,T,g,e.COLOR_ATTACHMENT0,ce,0);if(f(g))p(ce);n.unbindTexture()}if(T.depthBuffer)_e(T)}function Me(T){let g=T.textures;for(let N=0,Q=g.length;N<Q;N++){let se=g[N];if(f(se)){let K=R(T),Se=i.get(se).__webglTexture;n.bindTexture(K,Se),p(K),n.unbindTexture()}}}let ke=[],be=[];function We(T){if(T.samples>0){if(te(T)===!1){let{textures:g,width:N,height:Q}=T,se=e.COLOR_BUFFER_BIT,K=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Se=i.get(T),ce=g.length>1;if(ce)for(let Oe=0;Oe<g.length;Oe++)n.bindFramebuffer(e.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);let Pe=T.texture.mipmaps;if(Pe&&Pe.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Oe=0;Oe<g.length;Oe++){if(T.resolveDepthBuffer){if(T.depthBuffer)se|=e.DEPTH_BUFFER_BIT;if(T.stencilBuffer&&T.resolveStencilBuffer)se|=e.STENCIL_BUFFER_BIT}if(ce){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Se.__webglColorRenderbuffer[Oe]);let le=i.get(g[Oe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,le,0)}if(e.blitFramebuffer(0,0,N,Q,0,0,N,Q,se,e.NEAREST),l===!0){if(ke.length=0,be.length=0,ke.push(e.COLOR_ATTACHMENT0+Oe),T.depthBuffer&&T.resolveDepthBuffer===!1)ke.push(K),be.push(K),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,be);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ke)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ce)for(let Oe=0;Oe<g.length;Oe++){n.bindFramebuffer(e.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.RENDERBUFFER,Se.__webglColorRenderbuffer[Oe]);let le=i.get(g[Oe]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.TEXTURE_2D,le,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let g=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[g])}}}function Z(T){return Math.min(s.maxSamples,T.samples)}function te(T){let g=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Ue(T){let g=a.render.frame;if(h.get(T)!==g)h.set(T,g),T.update()}function Xe(T,g){let{colorSpace:N,format:Q,type:se}=T;if(T.isCompressedTexture===!0||T.isVideoTexture===!0)return g;if(N!==Cs&&N!==fi)if($e.getTransfer(N)===ft){if(Q!==sn||se!==ti)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",N);return g}function tt(T){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement)c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height;else if(typeof VideoFrame<"u"&&T instanceof VideoFrame)c.width=T.displayWidth,c.height=T.displayHeight;else c.width=T.width,c.height=T.height;return c}this.allocateTextureUnit=X,this.resetTextureUnits=O,this.setTexture2D=Y,this.setTexture2DArray=j,this.setTexture3D=ee,this.setTextureCube=G,this.rebindTextures=S,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=re,this.useMultisampledRTT=te}function Iv(e,t){function n(i,s=fi){let r,a=$e.getTransfer(s);if(i===ti)return e.UNSIGNED_BYTE;if(i===qa)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Ya)return e.UNSIGNED_SHORT_5_5_5_1;if(i===$c)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Qc)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Kc)return e.BYTE;if(i===Jc)return e.SHORT;if(i===Es)return e.UNSIGNED_SHORT;if(i===Za)return e.INT;if(i===$i)return e.UNSIGNED_INT;if(i===kn)return e.FLOAT;if(i===As)return e.HALF_FLOAT;if(i===eh)return e.ALPHA;if(i===th)return e.RGB;if(i===sn)return e.RGBA;if(i===Dr)return e.DEPTH_COMPONENT;if(i===Rs)return e.DEPTH_STENCIL;if(i===nh)return e.RED;if(i===Ka)return e.RED_INTEGER;if(i===ih)return e.RG;if(i===Ja)return e.RG_INTEGER;if(i===$a)return e.RGBA_INTEGER;if(i===zr||i===Lr||i===Ur||i===Nr)if(a===ft)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qa||i===eo||i===to||i===no)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===to)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===no)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===io||i===so||i===ro)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===io||i===so)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ro)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ao||i===oo||i===lo||i===co||i===ho||i===uo||i===fo||i===po||i===mo||i===go||i===vo||i===_o||i===yo||i===xo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ao)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===oo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===lo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===co)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ho)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===po)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===mo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===go)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_o)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bo||i===Mo||i===So)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===bo)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===So)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wo||i===To||i===Eo||i===Ao)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===wo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===To)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ao)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Qi)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var Dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zv=`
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

}`;class Qh{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Zr(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new dn({vertexShader:Dv,fragmentShader:zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new kt(new gi(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ed extends Hn{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,h=null,d=null,u=null,m=null,v=typeof XRWebGLBinding<"u",_=new Qh,f={},p=t.getContextAttributes(),R=null,b=null,w=[],P=[],A=new Ge,k=null,B=new Bt;B.viewport=new xt;let M=new Bt;M.viewport=new xt;let x=[B,M],E=new Qo,O=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let U=w[F];if(U===void 0)U=new zs,w[F]=U;return U.getTargetRaySpace()},this.getControllerGrip=function(F){let U=w[F];if(U===void 0)U=new zs,w[F]=U;return U.getGripSpace()},this.getHand=function(F){let U=w[F];if(U===void 0)U=new zs,w[F]=U;return U.getHandSpace()};function H(F){let U=P.indexOf(F.inputSource);if(U===-1)return;let q=w[U];if(q!==void 0)q.update(F.inputSource,F.frame,l||r),q.dispatchEvent({type:F.type,data:F.inputSource})}function Y(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",j);for(let F=0;F<w.length;F++){let U=P[F];if(U===null)continue;P[F]=null,w[F].disconnect(U)}O=null,X=null,_.reset();for(let F in f)delete f[F];e.setRenderTarget(R),u=null,d=null,h=null,i=null,b=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){if(s=F,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){if(a=F,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(h===null&&v)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(F){if(i=F,i!==null){if(R=e.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",j),p.xrCompatible!==!0)await t.makeXRCompatible();if(k=e.getPixelRatio(),e.getSize(A),!(v&&("createProjectionLayer"in XRWebGLBinding.prototype))){let q={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,q),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new Gn(u.framebufferWidth,u.framebufferHeight,{format:sn,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let q=null,re=null,ge=null;if(p.depth)ge=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=p.stencil?Rs:Dr,re=p.stencil?Qi:$i;let xe={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(xe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Gn(d.textureWidth,d.textureHeight,{format:sn,type:ti,depthTexture:new Xr(d.textureWidth,d.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),Te.setContext(i),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(F){for(let U=0;U<F.removed.length;U++){let q=F.removed[U],re=P.indexOf(q);if(re>=0)P[re]=null,w[re].disconnect(q)}for(let U=0;U<F.added.length;U++){let q=F.added[U],re=P.indexOf(q);if(re===-1){for(let xe=0;xe<w.length;xe++)if(xe>=P.length){P.push(q),re=xe;break}else if(P[xe]===null){P[xe]=q,re=xe;break}if(re===-1)break}let ge=w[re];if(ge)ge.connect(q)}}let ee=new I,G=new I;function z(F,U,q){ee.setFromMatrixPosition(U.matrixWorld),G.setFromMatrixPosition(q.matrixWorld);let re=ee.distanceTo(G),ge=U.projectionMatrix.elements,xe=q.projectionMatrix.elements,_e=ge[14]/(ge[10]-1),S=ge[14]/(ge[10]+1),fe=(ge[9]+1)/ge[5],Me=(ge[9]-1)/ge[5],ke=(ge[8]-1)/ge[0],be=(xe[8]+1)/xe[0],We=_e*ke,Z=_e*be,te=re/(-ke+be),Ue=te*-ke;if(U.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(Ue),F.translateZ(te),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),ge[10]===-1)F.projectionMatrix.copy(U.projectionMatrix),F.projectionMatrixInverse.copy(U.projectionMatrixInverse);else{let Xe=_e+te,tt=S+te,T=We-Ue,g=Z+(re-Ue),N=fe*S/tt*Xe,Q=Me*S/tt*Xe;F.projectionMatrix.makePerspective(T,g,N,Q,Xe,tt),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function J(F,U){if(U===null)F.matrixWorld.copy(F.matrix);else F.matrixWorld.multiplyMatrices(U.matrixWorld,F.matrix);F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(i===null)return;let{near:U,far:q}=F;if(_.texture!==null){if(_.depthNear>0)U=_.depthNear;if(_.depthFar>0)q=_.depthFar}if(E.near=M.near=B.near=U,E.far=M.far=B.far=q,O!==E.near||X!==E.far)i.updateRenderState({depthNear:E.near,depthFar:E.far}),O=E.near,X=E.far;E.layers.mask=F.layers.mask|6,B.layers.mask=E.layers.mask&3,M.layers.mask=E.layers.mask&5;let re=F.parent,ge=E.cameras;J(E,re);for(let xe=0;xe<ge.length;xe++)J(ge[xe],re);if(ge.length===2)z(E,B,M);else E.projectionMatrix.copy(B.projectionMatrix);ie(F,E,re)};function ie(F,U,q){if(q===null)F.matrix.copy(U.matrixWorld);else F.matrix.copy(q.matrixWorld),F.matrix.invert(),F.matrix.multiply(U.matrixWorld);if(F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(U.projectionMatrix),F.projectionMatrixInverse.copy(U.projectionMatrixInverse),F.isPerspectiveCamera)F.fov=Vi*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1}this.getCamera=function(){return E},this.getFoveation=function(){if(d===null&&u===null)return;return o},this.setFoveation=function(F){if(o=F,d!==null)d.fixedFoveation=F;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=F},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(E)},this.getCameraTexture=function(F){return f[F]};let ue=null;function we(F,U){if(c=U.getViewerPose(l||r),m=U,c!==null){let q=c.views;if(u!==null)e.setRenderTargetFramebuffer(b,u.framebuffer),e.setRenderTarget(b);let re=!1;if(q.length!==E.cameras.length)E.cameras.length=0,re=!0;for(let S=0;S<q.length;S++){let fe=q[S],Me=null;if(u!==null)Me=u.getViewport(fe);else{let be=h.getViewSubImage(d,fe);if(Me=be.viewport,S===0)e.setRenderTargetTextures(b,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(b)}let ke=x[S];if(ke===void 0)ke=new Bt,ke.layers.enable(S),ke.viewport=new xt,x[S]=ke;if(ke.matrix.fromArray(fe.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(fe.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Me.x,Me.y,Me.width,Me.height),S===0)E.matrix.copy(ke.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale);if(re===!0)E.cameras.push(ke)}let ge=i.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let S=h.getDepthInformation(q[0]);if(S&&S.isValid&&S.texture)_.init(S,i.renderState)}if(ge&&ge.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let S=0;S<q.length;S++){let fe=q[S].camera;if(fe){let Me=f[fe];if(!Me)Me=new Zr,f[fe]=Me;let ke=h.getCameraImage(fe);Me.sourceTexture=ke}}}}for(let q=0;q<w.length;q++){let re=P[q],ge=w[q];if(re!==null&&ge!==void 0)ge.update(re,U,l||r)}if(ue)ue(F,U);if(U.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:U});m=null}let Te=new Vh;Te.setAnimationLoop(we),this.setAnimationLoop=function(F){ue=F},this.dispose=function(){}}}var xi=new xn,Lv=new ot;function Uv(e,t){function n(f,p){if(f.matrixAutoUpdate===!0)f.updateMatrix();p.value.copy(f.matrix)}function i(f,p){if(p.color.getRGB(f.fogColor.value,No(e)),p.isFog)f.fogNear.value=p.near,f.fogFar.value=p.far;else if(p.isFogExp2)f.fogDensity.value=p.density}function s(f,p,R,b,w){if(p.isMeshBasicMaterial)r(f,p);else if(p.isMeshLambertMaterial)r(f,p);else if(p.isMeshToonMaterial)r(f,p),d(f,p);else if(p.isMeshPhongMaterial)r(f,p),h(f,p);else if(p.isMeshStandardMaterial){if(r(f,p),u(f,p),p.isMeshPhysicalMaterial)m(f,p,w)}else if(p.isMeshMatcapMaterial)r(f,p),v(f,p);else if(p.isMeshDepthMaterial)r(f,p);else if(p.isMeshDistanceMaterial)r(f,p),_(f,p);else if(p.isMeshNormalMaterial)r(f,p);else if(p.isLineBasicMaterial){if(a(f,p),p.isLineDashedMaterial)o(f,p)}else if(p.isPointsMaterial)l(f,p,R,b);else if(p.isSpriteMaterial)c(f,p);else if(p.isShadowMaterial)f.color.value.copy(p.color),f.opacity.value=p.opacity;else if(p.isShaderMaterial)p.uniformsNeedUpdate=!1}function r(f,p){if(f.opacity.value=p.opacity,p.color)f.diffuse.value.copy(p.color);if(p.emissive)f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity);if(p.map)f.map.value=p.map,n(p.map,f.mapTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.bumpMap){if(f.bumpMap.value=p.bumpMap,n(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===nn)f.bumpScale.value*=-1}if(p.normalMap){if(f.normalMap.value=p.normalMap,n(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===nn)f.normalScale.value.negate()}if(p.displacementMap)f.displacementMap.value=p.displacementMap,n(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias;if(p.emissiveMap)f.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,f.emissiveMapTransform);if(p.specularMap)f.specularMap.value=p.specularMap,n(p.specularMap,f.specularMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest;let R=t.get(p),{envMap:b,envMapRotation:w}=R;if(b){if(f.envMap.value=b,xi.copy(w),xi.x*=-1,xi.y*=-1,xi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1)xi.y*=-1,xi.z*=-1;f.envMapRotation.value.setFromMatrix4(Lv.makeRotationFromEuler(xi)),f.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio}if(p.lightMap)f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,f.lightMapTransform);if(p.aoMap)f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,f.aoMapTransform)}function a(f,p){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map)f.map.value=p.map,n(p.map,f.mapTransform)}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,R,b){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*R,f.scale.value=b*0.5,p.map)f.map.value=p.map,n(p.map,f.uvTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest}function c(f,p){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map)f.map.value=p.map,n(p.map,f.mapTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest}function h(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,0.0001)}function d(f,p){if(p.gradientMap)f.gradientMap.value=p.gradientMap}function u(f,p){if(f.metalness.value=p.metalness,p.metalnessMap)f.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,f.metalnessMapTransform);if(f.roughness.value=p.roughness,p.roughnessMap)f.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,f.roughnessMapTransform);if(p.envMap)f.envMapIntensity.value=p.envMapIntensity}function m(f,p,R){if(f.ior.value=p.ior,p.sheen>0){if(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap)f.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,f.sheenColorMapTransform);if(p.sheenRoughnessMap)f.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,f.sheenRoughnessMapTransform)}if(p.clearcoat>0){if(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap)f.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,f.clearcoatMapTransform);if(p.clearcoatRoughnessMap)f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform);if(p.clearcoatNormalMap){if(f.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn)f.clearcoatNormalScale.value.negate()}}if(p.dispersion>0)f.dispersion.value=p.dispersion;if(p.iridescence>0){if(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap)f.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,f.iridescenceMapTransform);if(p.iridescenceThicknessMap)f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform)}if(p.transmission>0){if(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=R.texture,f.transmissionSamplerSize.value.set(R.width,R.height),p.transmissionMap)f.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,f.transmissionMapTransform);if(f.thickness.value=p.thickness,p.thicknessMap)f.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,f.thicknessMapTransform);f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)}if(p.anisotropy>0){if(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap)f.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,f.anisotropyMapTransform)}if(f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap)f.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,f.specularColorMapTransform);if(p.specularIntensityMap)f.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,f.specularIntensityMapTransform)}function v(f,p){if(p.matcap)f.matcap.value=p.matcap}function _(f,p){let R=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(R.matrixWorld),f.nearDistance.value=R.shadow.camera.near,f.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Nv(e,t,n,i){let s={},r={},a=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(R,b){let w=b.program;i.uniformBlockBinding(R,w)}function c(R,b){let w=s[R.id];if(w===void 0)v(R),w=h(R),s[R.id]=w,R.addEventListener("dispose",f);let P=b.program;i.updateUBOMapping(R,P);let A=t.render.frame;if(r[R.id]!==A)u(R),r[R.id]=A}function h(R){let b=d();R.__bindingPointIndex=b;let w=e.createBuffer(),{__size:P,usage:A}=R;return e.bindBuffer(e.UNIFORM_BUFFER,w),e.bufferData(e.UNIFORM_BUFFER,P,A),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,b,w),w}function d(){for(let R=0;R<o;R++)if(a.indexOf(R)===-1)return a.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(R){let b=s[R.id],{uniforms:w,__cache:P}=R;e.bindBuffer(e.UNIFORM_BUFFER,b);for(let A=0,k=w.length;A<k;A++){let B=Array.isArray(w[A])?w[A]:[w[A]];for(let M=0,x=B.length;M<x;M++){let E=B[M];if(m(E,A,M,P)===!0){let O=E.__offset,X=Array.isArray(E.value)?E.value:[E.value],H=0;for(let Y=0;Y<X.length;Y++){let j=X[Y],ee=_(j);if(typeof j==="number"||typeof j==="boolean")E.__data[0]=j,e.bufferSubData(e.UNIFORM_BUFFER,O+H,E.__data);else if(j.isMatrix3)E.__data[0]=j.elements[0],E.__data[1]=j.elements[1],E.__data[2]=j.elements[2],E.__data[3]=0,E.__data[4]=j.elements[3],E.__data[5]=j.elements[4],E.__data[6]=j.elements[5],E.__data[7]=0,E.__data[8]=j.elements[6],E.__data[9]=j.elements[7],E.__data[10]=j.elements[8],E.__data[11]=0;else j.toArray(E.__data,H),H+=ee.storage/Float32Array.BYTES_PER_ELEMENT}e.bufferSubData(e.UNIFORM_BUFFER,O,E.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(R,b,w,P){let A=R.value,k=b+"_"+w;if(P[k]===void 0){if(typeof A==="number"||typeof A==="boolean")P[k]=A;else P[k]=A.clone();return!0}else{let B=P[k];if(typeof A==="number"||typeof A==="boolean"){if(B!==A)return P[k]=A,!0}else if(B.equals(A)===!1)return B.copy(A),!0}return!1}function v(R){let b=R.uniforms,w=0,P=16;for(let k=0,B=b.length;k<B;k++){let M=Array.isArray(b[k])?b[k]:[b[k]];for(let x=0,E=M.length;x<E;x++){let O=M[x],X=Array.isArray(O.value)?O.value:[O.value];for(let H=0,Y=X.length;H<Y;H++){let j=X[H],ee=_(j),G=w%P,z=G%ee.boundary,J=G+z;if(w+=z,J!==0&&P-J<ee.storage)w+=P-J;O.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=w,w+=ee.storage}}}let A=w%P;if(A>0)w+=P-A;return R.__size=w,R.__cache={},this}function _(R){let b={boundary:0,storage:0};if(typeof R==="number"||typeof R==="boolean")b.boundary=4,b.storage=4;else if(R.isVector2)b.boundary=8,b.storage=8;else if(R.isVector3||R.isColor)b.boundary=16,b.storage=12;else if(R.isVector4)b.boundary=16,b.storage=16;else if(R.isMatrix3)b.boundary=48,b.storage=48;else if(R.isMatrix4)b.boundary=64,b.storage=64;else if(R.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R);return b}function f(R){let b=R.target;b.removeEventListener("dispose",f);let w=a.indexOf(b.__bindingPointIndex);a.splice(w,1),e.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let R in s)e.deleteBuffer(s[R]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class dl{constructor(e={}){let{canvas:t=ph(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;let m=new Uint32Array(4),v=new Int32Array(4),_=null,f=null,p=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,w=!1;this._outputColorSpace=Fr;let P=0,A=0,k=null,B=-1,M=null,x=new xt,E=new xt,O=null,X=new Ye(0),H=0,{width:Y,height:j}=t,ee=1,G=null,z=null,J=new xt(0,0,Y,j),ie=new xt(0,0,Y,j),ue=!1,we=new jr,Te=!1,F=!1,U=new ot,q=new I,re=new xt,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function _e(){return k===null?ee:1}let S=n;function fe(y,D){return t.getContext(y,D)}try{let y={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${gc}`);if(t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),S===null){if(S=fe("webgl2",y),S===null)if(fe("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Me,ke,be,We,Z,te,Ue,Xe,tt,T,g,N,Q,se,K,Se,ce,Pe,Oe,le,ve,Ie,De,ye;function Ze(){if(Me=new tg(S),Me.init(),Ie=new Iv(S,Me),ke=new qm(S,Me,e,Ie),be=new kv(S,Me),ke.reversedDepthBuffer&&d)be.buffers.depth.setReversed(!0);We=new sg(S),Z=new vv,te=new Pv(S,Me,be,Z,ke,Ie,We),Ue=new Km(b),Xe=new eg(b),tt=new hf(S),De=new Xm(S,tt),T=new ng(S,tt,We,De),g=new ag(S,T,tt,We),Oe=new rg(S,ke,te),Se=new Ym(Z),N=new gv(b,Ue,Xe,Me,ke,De,Se),Q=new Uv(b,Z),se=new yv,K=new Tv(Me),Pe=new jm(b,Ue,Xe,be,g,u,o),ce=new Rv(b,g,ke),ye=new Nv(S,We,ke,be),le=new Zm(S,Me,We),ve=new ig(S,Me,We),We.programs=N.programs,b.capabilities=ke,b.extensions=Me,b.properties=Z,b.renderLists=se,b.shadowMap=ce,b.state=be,b.info=We}Ze();let C=new ed(b,S);this.xr=C,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){let y=Me.get("WEBGL_lose_context");if(y)y.loseContext()},this.forceContextRestore=function(){let y=Me.get("WEBGL_lose_context");if(y)y.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(y){if(y===void 0)return;ee=y,this.setSize(Y,j,!1)},this.getSize=function(y){return y.set(Y,j)},this.setSize=function(y,D,V=!0){if(C.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(Y=y,j=D,t.width=Math.floor(y*ee),t.height=Math.floor(D*ee),V===!0)t.style.width=y+"px",t.style.height=D+"px";this.setViewport(0,0,y,D)},this.getDrawingBufferSize=function(y){return y.set(Y*ee,j*ee).floor()},this.setDrawingBufferSize=function(y,D,V){Y=y,j=D,ee=V,t.width=Math.floor(y*V),t.height=Math.floor(D*V),this.setViewport(0,0,y,D)},this.getCurrentViewport=function(y){return y.copy(x)},this.getViewport=function(y){return y.copy(J)},this.setViewport=function(y,D,V,W){if(y.isVector4)J.set(y.x,y.y,y.z,y.w);else J.set(y,D,V,W);be.viewport(x.copy(J).multiplyScalar(ee).round())},this.getScissor=function(y){return y.copy(ie)},this.setScissor=function(y,D,V,W){if(y.isVector4)ie.set(y.x,y.y,y.z,y.w);else ie.set(y,D,V,W);be.scissor(E.copy(ie).multiplyScalar(ee).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(y){be.setScissorTest(ue=y)},this.setOpaqueSort=function(y){G=y},this.setTransparentSort=function(y){z=y},this.getClearColor=function(y){return y.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(y=!0,D=!0,V=!0){let W=0;if(y){let L=!1;if(k!==null){let oe=k.texture.format;L=oe===$a||oe===Ja||oe===Ka}if(L){let oe=k.texture.type,me=oe===ti||oe===$i||oe===Es||oe===Qi||oe===qa||oe===Ya,Re=Pe.getClearColor(),Ee=Pe.getClearAlpha(),{r:Fe,g:Be,b:ze}=Re;if(me)m[0]=Fe,m[1]=Be,m[2]=ze,m[3]=Ee,S.clearBufferuiv(S.COLOR,0,m);else v[0]=Fe,v[1]=Be,v[2]=ze,v[3]=Ee,S.clearBufferiv(S.COLOR,0,v)}else W|=S.COLOR_BUFFER_BIT}if(D)W|=S.DEPTH_BUFFER_BIT;if(V)W|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);S.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Pe.dispose(),se.dispose(),K.dispose(),Z.dispose(),Ue.dispose(),Xe.dispose(),g.dispose(),De.dispose(),ye.dispose(),N.dispose(),C.dispose(),C.removeEventListener("sessionstart",En),C.removeEventListener("sessionend",An),ai.stop()};function pe(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let y=We.autoReset,D=ce.enabled,V=ce.autoUpdate,W=ce.needsUpdate,L=ce.type;Ze(),We.autoReset=y,ce.enabled=D,ce.autoUpdate=V,ce.needsUpdate=W,ce.type=L}function Ae(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ae(y){let D=y.target;D.removeEventListener("dispose",ae),ne(D)}function ne(y){Ce(y),Z.remove(y)}function Ce(y){let D=Z.get(y).programs;if(D!==void 0){if(D.forEach(function(V){N.releaseProgram(V)}),y.isShaderMaterial)N.releaseShaderCache(y)}}this.renderBufferDirect=function(y,D,V,W,L,oe){if(D===null)D=ge;let me=L.isMesh&&L.matrixWorld.determinant()<0,Re=hu(y,D,V,W,L);be.setMaterial(W,me);let Ee=V.index,Fe=1;if(W.wireframe===!0){if(Ee=T.getWireframeAttribute(V),Ee===void 0)return;Fe=2}let Be=V.drawRange,ze=V.attributes.position,Ke=Be.start*Fe,at=(Be.start+Be.count)*Fe;if(oe!==null)Ke=Math.max(Ke,oe.start*Fe),at=Math.min(at,(oe.start+oe.count)*Fe);if(Ee!==null)Ke=Math.max(Ke,0),at=Math.min(at,Ee.count);else if(ze!==void 0&&ze!==null)Ke=Math.max(Ke,0),at=Math.min(at,ze.count);let yt=at-Ke;if(yt<0||yt===1/0)return;De.setup(L,W,Re,V,Ee);let pt,ut=le;if(Ee!==null)pt=tt.get(Ee),ut=ve,ut.setIndex(pt);if(L.isMesh)if(W.wireframe===!0)be.setLineWidth(W.wireframeLinewidth*_e()),ut.setMode(S.LINES);else ut.setMode(S.TRIANGLES);else if(L.isLine){let Ne=W.linewidth;if(Ne===void 0)Ne=1;if(be.setLineWidth(Ne*_e()),L.isLineSegments)ut.setMode(S.LINES);else if(L.isLineLoop)ut.setMode(S.LINE_LOOP);else ut.setMode(S.LINE_STRIP)}else if(L.isPoints)ut.setMode(S.POINTS);else if(L.isSprite)ut.setMode(S.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)ji("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(!Me.get("WEBGL_multi_draw")){let{_multiDrawStarts:Ne,_multiDrawCounts:gt,_multiDrawCount:Qe}=L,$t=Ee?tt.get(Ee).bytesPerElement:1,Ai=Z.get(W).currentProgram.getUniforms();for(let Qt=0;Qt<Qe;Qt++)Ai.setValue(S,"_gl_DrawID",Qt),ut.render(Ne[Qt]/$t,gt[Qt])}else ut.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else if(L.isInstancedMesh)ut.renderInstances(Ke,yt,L.count);else if(V.isInstancedBufferGeometry){let Ne=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,gt=Math.min(V.instanceCount,Ne);ut.renderInstances(Ke,yt,gt)}else ut.render(Ke,yt)};function He(y,D,V){if(y.transparent===!0&&y.side===Zt&&y.forceSinglePass===!1)y.side=nn,y.needsUpdate=!0,nr(y,D,V),y.side=Qn,y.needsUpdate=!0,nr(y,D,V),y.side=Zt;else nr(y,D,V)}this.compile=function(y,D,V=null){if(V===null)V=y;if(f=K.get(V),f.init(D),R.push(f),V.traverseVisible(function(L){if(L.isLight&&L.layers.test(D.layers)){if(f.pushLight(L),L.castShadow)f.pushShadow(L)}}),y!==V)y.traverseVisible(function(L){if(L.isLight&&L.layers.test(D.layers)){if(f.pushLight(L),L.castShadow)f.pushShadow(L)}});f.setupLights();let W=new Set;return y.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let oe=L.material;if(oe)if(Array.isArray(oe))for(let me=0;me<oe.length;me++){let Re=oe[me];He(Re,V,L),W.add(Re)}else He(oe,V,L),W.add(oe)}),f=R.pop(),W},this.compileAsync=function(y,D,V=null){let W=this.compile(y,D,V);return new Promise((L)=>{function oe(){if(W.forEach(function(me){if(Z.get(me).currentProgram.isReady())W.delete(me)}),W.size===0){L(y);return}setTimeout(oe,10)}if(Me.get("KHR_parallel_shader_compile")!==null)oe();else setTimeout(oe,10)})};let dt=null;function rt(y){if(dt)dt(y)}function En(){ai.stop()}function An(){ai.start()}let ai=new Vh;if(ai.setAnimationLoop(rt),typeof self<"u")ai.setContext(self);this.setAnimationLoop=function(y){dt=y,C.setAnimationLoop(y),y===null?ai.stop():ai.start()},C.addEventListener("sessionstart",En),C.addEventListener("sessionend",An),this.render=function(y,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(y.matrixWorldAutoUpdate===!0)y.updateMatrixWorld();if(D.parent===null&&D.matrixWorldAutoUpdate===!0)D.updateMatrixWorld();if(C.enabled===!0&&C.isPresenting===!0){if(C.cameraAutoUpdate===!0)C.updateCamera(D);D=C.getCamera()}if(y.isScene===!0)y.onBeforeRender(b,y,D,k);if(f=K.get(y,R.length),f.init(D),R.push(f),U.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),we.setFromProjectionMatrix(U,Po,D.reversedDepth),F=this.localClippingEnabled,Te=Se.init(this.clippingPlanes,F),_=se.get(y,p.length),_.init(),p.push(_),C.enabled===!0&&C.isPresenting===!0){let oe=b.xr.getDepthSensingMesh();if(oe!==null)_a(oe,D,-1/0,b.sortObjects)}if(_a(y,D,0,b.sortObjects),_.finish(),b.sortObjects===!0)_.sort(G,z);if(xe=C.enabled===!1||C.isPresenting===!1||C.hasDepthSensing()===!1,xe)Pe.addToRenderList(_,y);if(this.info.render.frame++,Te===!0)Se.beginShadows();let V=f.state.shadowsArray;if(ce.render(V,y,D),Te===!0)Se.endShadows();if(this.info.autoReset===!0)this.info.reset();let W=_.opaque,L=_.transmissive;if(f.setupLights(),D.isArrayCamera){let oe=D.cameras;if(L.length>0)for(let me=0,Re=oe.length;me<Re;me++){let Ee=oe[me];Xl(W,L,y,Ee)}if(xe)Pe.render(y);for(let me=0,Re=oe.length;me<Re;me++){let Ee=oe[me];jl(_,y,Ee,Ee.viewport)}}else{if(L.length>0)Xl(W,L,y,D);if(xe)Pe.render(y);jl(_,y,D)}if(k!==null&&A===0)te.updateMultisampleRenderTarget(k),te.updateRenderTargetMipmap(k);if(y.isScene===!0)y.onAfterRender(b,y,D);if(De.resetDefaultState(),B=-1,M=null,R.pop(),R.length>0){if(f=R[R.length-1],Te===!0)Se.setGlobalState(b.clippingPlanes,f.state.camera)}else f=null;if(p.pop(),p.length>0)_=p[p.length-1];else _=null};function _a(y,D,V,W){if(y.visible===!1)return;if(y.layers.test(D.layers)){if(y.isGroup)V=y.renderOrder;else if(y.isLOD){if(y.autoUpdate===!0)y.update(D)}else if(y.isLight){if(f.pushLight(y),y.castShadow)f.pushShadow(y)}else if(y.isSprite){if(!y.frustumCulled||we.intersectsSprite(y)){if(W)re.setFromMatrixPosition(y.matrixWorld).applyMatrix4(U);let me=g.update(y),Re=y.material;if(Re.visible)_.push(y,me,Re,V,re.z,null)}}else if(y.isMesh||y.isLine||y.isPoints){if(!y.frustumCulled||we.intersectsObject(y)){let me=g.update(y),Re=y.material;if(W){if(y.boundingSphere!==void 0){if(y.boundingSphere===null)y.computeBoundingSphere();re.copy(y.boundingSphere.center)}else{if(me.boundingSphere===null)me.computeBoundingSphere();re.copy(me.boundingSphere.center)}re.applyMatrix4(y.matrixWorld).applyMatrix4(U)}if(Array.isArray(Re)){let Ee=me.groups;for(let Fe=0,Be=Ee.length;Fe<Be;Fe++){let ze=Ee[Fe],Ke=Re[ze.materialIndex];if(Ke&&Ke.visible)_.push(y,me,Ke,V,re.z,ze)}}else if(Re.visible)_.push(y,me,Re,V,re.z,null)}}}let oe=y.children;for(let me=0,Re=oe.length;me<Re;me++)_a(oe[me],D,V,W)}function jl(y,D,V,W){let{opaque:L,transmissive:oe,transparent:me}=y;if(f.setupLightsView(V),Te===!0)Se.setGlobalState(b.clippingPlanes,V);if(W)be.viewport(x.copy(W));if(L.length>0)tr(L,D,V);if(oe.length>0)tr(oe,D,V);if(me.length>0)tr(me,D,V);be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Xl(y,D,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(f.state.transmissionRenderTarget[W.id]===void 0)f.state.transmissionRenderTarget[W.id]=new Gn(1,1,{generateMipmaps:!0,type:Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float")?As:ti,minFilter:Ji,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace});let oe=f.state.transmissionRenderTarget[W.id],me=W.viewport||x;oe.setSize(me.z*b.transmissionResolutionScale,me.w*b.transmissionResolutionScale);let Re=b.getRenderTarget(),Ee=b.getActiveCubeFace(),Fe=b.getActiveMipmapLevel();if(b.setRenderTarget(oe),b.getClearColor(X),H=b.getClearAlpha(),H<1)b.setClearColor(16777215,0.5);if(b.clear(),xe)Pe.render(V);let Be=b.toneMapping;b.toneMapping=bn;let ze=W.viewport;if(W.viewport!==void 0)W.viewport=void 0;if(f.setupLightsView(W),Te===!0)Se.setGlobalState(b.clippingPlanes,W);if(tr(y,V,W),te.updateMultisampleRenderTarget(oe),te.updateRenderTargetMipmap(oe),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let at=0,yt=D.length;at<yt;at++){let pt=D[at],{object:ut,geometry:Ne,material:gt,group:Qe}=pt;if(gt.side===Zt&&ut.layers.test(W.layers)){let $t=gt.side;gt.side=nn,gt.needsUpdate=!0,Zl(ut,V,W,Ne,gt,Qe),gt.side=$t,gt.needsUpdate=!0,Ke=!0}}if(Ke===!0)te.updateMultisampleRenderTarget(oe),te.updateRenderTargetMipmap(oe)}if(b.setRenderTarget(Re,Ee,Fe),b.setClearColor(X,H),ze!==void 0)W.viewport=ze;b.toneMapping=Be}function tr(y,D,V){let W=D.isScene===!0?D.overrideMaterial:null;for(let L=0,oe=y.length;L<oe;L++){let me=y[L],{object:Re,geometry:Ee,group:Fe,material:Be}=me;if(Be.allowOverride===!0&&W!==null)Be=W;if(Re.layers.test(V.layers))Zl(Re,D,V,Ee,Be,Fe)}}function Zl(y,D,V,W,L,oe){if(y.onBeforeRender(b,D,V,W,L,oe),y.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),L.onBeforeRender(b,D,V,W,y,oe),L.transparent===!0&&L.side===Zt&&L.forceSinglePass===!1)L.side=nn,L.needsUpdate=!0,b.renderBufferDirect(V,D,W,L,y,oe),L.side=Qn,L.needsUpdate=!0,b.renderBufferDirect(V,D,W,L,y,oe),L.side=Zt;else b.renderBufferDirect(V,D,W,L,y,oe);y.onAfterRender(b,D,V,W,L,oe)}function nr(y,D,V){if(D.isScene!==!0)D=ge;let W=Z.get(y),L=f.state.lights,oe=f.state.shadowsArray,me=L.state.version,Re=N.getParameters(y,L.state,oe,D,V),Ee=N.getProgramCacheKey(Re),Fe=W.programs;if(W.environment=y.isMeshStandardMaterial?D.environment:null,W.fog=D.fog,W.envMap=(y.isMeshStandardMaterial?Xe:Ue).get(y.envMap||W.environment),W.envMapRotation=W.environment!==null&&y.envMap===null?D.environmentRotation:y.envMapRotation,Fe===void 0)y.addEventListener("dispose",ae),Fe=new Map,W.programs=Fe;let Be=Fe.get(Ee);if(Be!==void 0){if(W.currentProgram===Be&&W.lightsStateVersion===me)return Yl(y,Re),Be}else Re.uniforms=N.getUniforms(y),y.onBeforeCompile(Re,b),Be=N.acquireProgram(Re,Ee),Fe.set(Ee,Be),W.uniforms=Re.uniforms;let ze=W.uniforms;if(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)ze.clippingPlanes=Se.uniform;if(Yl(y,Re),W.needsLights=uu(y),W.lightsStateVersion=me,W.needsLights)ze.ambientLightColor.value=L.state.ambient,ze.lightProbe.value=L.state.probe,ze.directionalLights.value=L.state.directional,ze.directionalLightShadows.value=L.state.directionalShadow,ze.spotLights.value=L.state.spot,ze.spotLightShadows.value=L.state.spotShadow,ze.rectAreaLights.value=L.state.rectArea,ze.ltc_1.value=L.state.rectAreaLTC1,ze.ltc_2.value=L.state.rectAreaLTC2,ze.pointLights.value=L.state.point,ze.pointLightShadows.value=L.state.pointShadow,ze.hemisphereLights.value=L.state.hemi,ze.directionalShadowMap.value=L.state.directionalShadowMap,ze.directionalShadowMatrix.value=L.state.directionalShadowMatrix,ze.spotShadowMap.value=L.state.spotShadowMap,ze.spotLightMatrix.value=L.state.spotLightMatrix,ze.spotLightMap.value=L.state.spotLightMap,ze.pointShadowMap.value=L.state.pointShadowMap,ze.pointShadowMatrix.value=L.state.pointShadowMatrix;return W.currentProgram=Be,W.uniformsList=null,Be}function ql(y){if(y.uniformsList===null){let D=y.currentProgram.getUniforms();y.uniformsList=Os.seqWithValue(D.seq,y.uniforms)}return y.uniformsList}function Yl(y,D){let V=Z.get(y);V.outputColorSpace=D.outputColorSpace,V.batching=D.batching,V.batchingColor=D.batchingColor,V.instancing=D.instancing,V.instancingColor=D.instancingColor,V.instancingMorph=D.instancingMorph,V.skinning=D.skinning,V.morphTargets=D.morphTargets,V.morphNormals=D.morphNormals,V.morphColors=D.morphColors,V.morphTargetsCount=D.morphTargetsCount,V.numClippingPlanes=D.numClippingPlanes,V.numIntersection=D.numClipIntersection,V.vertexAlphas=D.vertexAlphas,V.vertexTangents=D.vertexTangents,V.toneMapping=D.toneMapping}function hu(y,D,V,W,L){if(D.isScene!==!0)D=ge;te.resetTextureUnits();let oe=D.fog,me=W.isMeshStandardMaterial?D.environment:null,Re=k===null?b.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Cs,Ee=(W.isMeshStandardMaterial?Xe:Ue).get(W.envMap||me),Fe=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Be=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),ze=!!V.morphAttributes.position,Ke=!!V.morphAttributes.normal,at=!!V.morphAttributes.color,yt=bn;if(W.toneMapped){if(k===null||k.isXRRenderTarget===!0)yt=b.toneMapping}let pt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ut=pt!==void 0?pt.length:0,Ne=Z.get(W),gt=f.state.lights;if(Te===!0){if(F===!0||y!==M){let Ft=y===M&&W.id===B;Se.setState(W,y,Ft)}}let Qe=!1;if(W.version===Ne.__version){if(Ne.needsLights&&Ne.lightsStateVersion!==gt.state.version)Qe=!0;else if(Ne.outputColorSpace!==Re)Qe=!0;else if(L.isBatchedMesh&&Ne.batching===!1)Qe=!0;else if(!L.isBatchedMesh&&Ne.batching===!0)Qe=!0;else if(L.isBatchedMesh&&Ne.batchingColor===!0&&L.colorTexture===null)Qe=!0;else if(L.isBatchedMesh&&Ne.batchingColor===!1&&L.colorTexture!==null)Qe=!0;else if(L.isInstancedMesh&&Ne.instancing===!1)Qe=!0;else if(!L.isInstancedMesh&&Ne.instancing===!0)Qe=!0;else if(L.isSkinnedMesh&&Ne.skinning===!1)Qe=!0;else if(!L.isSkinnedMesh&&Ne.skinning===!0)Qe=!0;else if(L.isInstancedMesh&&Ne.instancingColor===!0&&L.instanceColor===null)Qe=!0;else if(L.isInstancedMesh&&Ne.instancingColor===!1&&L.instanceColor!==null)Qe=!0;else if(L.isInstancedMesh&&Ne.instancingMorph===!0&&L.morphTexture===null)Qe=!0;else if(L.isInstancedMesh&&Ne.instancingMorph===!1&&L.morphTexture!==null)Qe=!0;else if(Ne.envMap!==Ee)Qe=!0;else if(W.fog===!0&&Ne.fog!==oe)Qe=!0;else if(Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==Se.numPlanes||Ne.numIntersection!==Se.numIntersection))Qe=!0;else if(Ne.vertexAlphas!==Fe)Qe=!0;else if(Ne.vertexTangents!==Be)Qe=!0;else if(Ne.morphTargets!==ze)Qe=!0;else if(Ne.morphNormals!==Ke)Qe=!0;else if(Ne.morphColors!==at)Qe=!0;else if(Ne.toneMapping!==yt)Qe=!0;else if(Ne.morphTargetsCount!==ut)Qe=!0}else Qe=!0,Ne.__version=W.version;let $t=Ne.currentProgram;if(Qe===!0)$t=nr(W,D,L);let Ai=!1,Qt=!1,ps=!1,vt=$t.getUniforms(),an=Ne.uniforms;if(be.useProgram($t.program))Ai=!0,Qt=!0,ps=!0;if(W.id!==B)B=W.id,Qt=!0;if(Ai||M!==y){if(be.buffers.depth.getReversed()&&y.reversedDepth!==!0)y._reversedDepth=!0,y.updateProjectionMatrix();vt.setValue(S,"projectionMatrix",y.projectionMatrix),vt.setValue(S,"viewMatrix",y.matrixWorldInverse);let Xt=vt.map.cameraPosition;if(Xt!==void 0)Xt.setValue(S,q.setFromMatrixPosition(y.matrixWorld));if(ke.logarithmicDepthBuffer)vt.setValue(S,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2));if(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)vt.setValue(S,"isOrthographic",y.isOrthographicCamera===!0);if(M!==y)M=y,Qt=!0,ps=!0}if(L.isSkinnedMesh){vt.setOptional(S,L,"bindMatrix"),vt.setOptional(S,L,"bindMatrixInverse");let Ft=L.skeleton;if(Ft){if(Ft.boneTexture===null)Ft.computeBoneTexture();vt.setValue(S,"boneTexture",Ft.boneTexture,te)}}if(L.isBatchedMesh){if(vt.setOptional(S,L,"batchingTexture"),vt.setValue(S,"batchingTexture",L._matricesTexture,te),vt.setOptional(S,L,"batchingIdTexture"),vt.setValue(S,"batchingIdTexture",L._indirectTexture,te),vt.setOptional(S,L,"batchingColorTexture"),L._colorsTexture!==null)vt.setValue(S,"batchingColorTexture",L._colorsTexture,te)}let on=V.morphAttributes;if(on.position!==void 0||on.normal!==void 0||on.color!==void 0)Oe.update(L,V,$t);if(Qt||Ne.receiveShadow!==L.receiveShadow)Ne.receiveShadow=L.receiveShadow,vt.setValue(S,"receiveShadow",L.receiveShadow);if(W.isMeshGouraudMaterial&&W.envMap!==null)an.envMap.value=Ee,an.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1;if(W.isMeshStandardMaterial&&W.envMap===null&&D.environment!==null)an.envMapIntensity.value=D.environmentIntensity;if(Qt){if(vt.setValue(S,"toneMappingExposure",b.toneMappingExposure),Ne.needsLights)du(an,ps);if(oe&&W.fog===!0)Q.refreshFogUniforms(an,oe);Q.refreshMaterialUniforms(an,W,ee,j,f.state.transmissionRenderTarget[y.id]),Os.upload(S,ql(Ne),an,te)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0)Os.upload(S,ql(Ne),an,te),W.uniformsNeedUpdate=!1;if(W.isSpriteMaterial)vt.setValue(S,"center",L.center);if(vt.setValue(S,"modelViewMatrix",L.modelViewMatrix),vt.setValue(S,"normalMatrix",L.normalMatrix),vt.setValue(S,"modelMatrix",L.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Ft=W.uniformsGroups;for(let Xt=0,ya=Ft.length;Xt<ya;Xt++){let oi=Ft[Xt];ye.update(oi,$t),ye.bind(oi,$t)}}return $t}function du(y,D){y.ambientLightColor.needsUpdate=D,y.lightProbe.needsUpdate=D,y.directionalLights.needsUpdate=D,y.directionalLightShadows.needsUpdate=D,y.pointLights.needsUpdate=D,y.pointLightShadows.needsUpdate=D,y.spotLights.needsUpdate=D,y.spotLightShadows.needsUpdate=D,y.rectAreaLights.needsUpdate=D,y.hemisphereLights.needsUpdate=D}function uu(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(y,D,V){let W=Z.get(y);if(W.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1)W.__useRenderToTexture=!1;Z.get(y.texture).__webglTexture=D,Z.get(y.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:V,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,D){let V=Z.get(y);V.__webglFramebuffer=D,V.__useDefaultFramebuffer=D===void 0};let fu=S.createFramebuffer();this.setRenderTarget=function(y,D=0,V=0){k=y,P=D,A=V;let W=!0,L=null,oe=!1,me=!1;if(y){let Ee=Z.get(y);if(Ee.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(S.FRAMEBUFFER,null),W=!1;else if(Ee.__webglFramebuffer===void 0)te.setupRenderTarget(y);else if(Ee.__hasExternalTextures)te.rebindTextures(y,Z.get(y.texture).__webglTexture,Z.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let ze=y.depthTexture;if(Ee.__boundDepthTexture!==ze){if(ze!==null&&Z.has(ze)&&(y.width!==ze.image.width||y.height!==ze.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(y)}}let Fe=y.texture;if(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)me=!0;let Be=Z.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget){if(Array.isArray(Be[D]))L=Be[D][V];else L=Be[D];oe=!0}else if(y.samples>0&&te.useMultisampledRTT(y)===!1)L=Z.get(y).__webglMultisampledFramebuffer;else if(Array.isArray(Be))L=Be[V];else L=Be;x.copy(y.viewport),E.copy(y.scissor),O=y.scissorTest}else x.copy(J).multiplyScalar(ee).floor(),E.copy(ie).multiplyScalar(ee).floor(),O=ue;if(V!==0)L=fu;if(be.bindFramebuffer(S.FRAMEBUFFER,L)&&W)be.drawBuffers(y,L);if(be.viewport(x),be.scissor(E),be.setScissorTest(O),oe){let Ee=Z.get(y.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+D,Ee.__webglTexture,V)}else if(me){let Ee=D;for(let Fe=0;Fe<y.textures.length;Fe++){let Be=Z.get(y.textures[Fe]);S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0+Fe,Be.__webglTexture,V,Ee)}}else if(y!==null&&V!==0){let Ee=Z.get(y.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,Ee.__webglTexture,V)}B=-1},this.readRenderTargetPixels=function(y,D,V,W,L,oe,me,Re=0){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Z.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&me!==void 0)Ee=Ee[me];if(Ee){be.bindFramebuffer(S.FRAMEBUFFER,Ee);try{let Fe=y.textures[Re],{format:Be,type:ze}=Fe;if(!ke.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(D>=0&&D<=y.width-W&&(V>=0&&V<=y.height-L)){if(y.textures.length>1)S.readBuffer(S.COLOR_ATTACHMENT0+Re);S.readPixels(D,V,W,L,Ie.convert(Be),Ie.convert(ze),oe)}}finally{let Fe=k!==null?Z.get(k).__webglFramebuffer:null;be.bindFramebuffer(S.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(y,D,V,W,L,oe,me,Re=0){if(!(y&&y.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Z.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&me!==void 0)Ee=Ee[me];if(Ee)if(D>=0&&D<=y.width-W&&(V>=0&&V<=y.height-L)){be.bindFramebuffer(S.FRAMEBUFFER,Ee);let Fe=y.textures[Re],{format:Be,type:ze}=Fe;if(!ke.textureFormatReadable(Be))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(ze))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=S.createBuffer();if(S.bindBuffer(S.PIXEL_PACK_BUFFER,Ke),S.bufferData(S.PIXEL_PACK_BUFFER,oe.byteLength,S.STREAM_READ),y.textures.length>1)S.readBuffer(S.COLOR_ATTACHMENT0+Re);S.readPixels(D,V,W,L,Ie.convert(Be),Ie.convert(ze),0);let at=k!==null?Z.get(k).__webglFramebuffer:null;be.bindFramebuffer(S.FRAMEBUFFER,at);let yt=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await mh(S,yt,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,Ke),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,oe),S.deleteBuffer(Ke),S.deleteSync(yt),oe}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,D=null,V=0){let W=Math.pow(2,-V),L=Math.floor(y.image.width*W),oe=Math.floor(y.image.height*W),me=D!==null?D.x:0,Re=D!==null?D.y:0;te.setTexture2D(y,0),S.copyTexSubImage2D(S.TEXTURE_2D,V,0,0,me,Re,L,oe),be.unbindTexture()};let pu=S.createFramebuffer(),mu=S.createFramebuffer();if(this.copyTextureToTexture=function(y,D,V=null,W=null,L=0,oe=null){if(oe===null)if(L!==0)ji("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=L,L=0;else oe=0;let me,Re,Ee,Fe,Be,ze,Ke,at,yt,pt=y.isCompressedTexture?y.mipmaps[oe]:y.image;if(V!==null)me=V.max.x-V.min.x,Re=V.max.y-V.min.y,Ee=V.isBox3?V.max.z-V.min.z:1,Fe=V.min.x,Be=V.min.y,ze=V.isBox3?V.min.z:0;else{let on=Math.pow(2,-L);if(me=Math.floor(pt.width*on),Re=Math.floor(pt.height*on),y.isDataArrayTexture)Ee=pt.depth;else if(y.isData3DTexture)Ee=Math.floor(pt.depth*on);else Ee=1;Fe=0,Be=0,ze=0}if(W!==null)Ke=W.x,at=W.y,yt=W.z;else Ke=0,at=0,yt=0;let ut=Ie.convert(D.format),Ne=Ie.convert(D.type),gt;if(D.isData3DTexture)te.setTexture3D(D,0),gt=S.TEXTURE_3D;else if(D.isDataArrayTexture||D.isCompressedArrayTexture)te.setTexture2DArray(D,0),gt=S.TEXTURE_2D_ARRAY;else te.setTexture2D(D,0),gt=S.TEXTURE_2D;S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,D.flipY),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),S.pixelStorei(S.UNPACK_ALIGNMENT,D.unpackAlignment);let Qe=S.getParameter(S.UNPACK_ROW_LENGTH),$t=S.getParameter(S.UNPACK_IMAGE_HEIGHT),Ai=S.getParameter(S.UNPACK_SKIP_PIXELS),Qt=S.getParameter(S.UNPACK_SKIP_ROWS),ps=S.getParameter(S.UNPACK_SKIP_IMAGES);S.pixelStorei(S.UNPACK_ROW_LENGTH,pt.width),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,pt.height),S.pixelStorei(S.UNPACK_SKIP_PIXELS,Fe),S.pixelStorei(S.UNPACK_SKIP_ROWS,Be),S.pixelStorei(S.UNPACK_SKIP_IMAGES,ze);let vt=y.isDataArrayTexture||y.isData3DTexture,an=D.isDataArrayTexture||D.isData3DTexture;if(y.isDepthTexture){let on=Z.get(y),Ft=Z.get(D),Xt=Z.get(on.__renderTarget),ya=Z.get(Ft.__renderTarget);be.bindFramebuffer(S.READ_FRAMEBUFFER,Xt.__webglFramebuffer),be.bindFramebuffer(S.DRAW_FRAMEBUFFER,ya.__webglFramebuffer);for(let oi=0;oi<Ee;oi++){if(vt)S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,Z.get(y).__webglTexture,L,ze+oi),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,Z.get(D).__webglTexture,oe,yt+oi);S.blitFramebuffer(Fe,Be,me,Re,Ke,at,me,Re,S.DEPTH_BUFFER_BIT,S.NEAREST)}be.bindFramebuffer(S.READ_FRAMEBUFFER,null),be.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(L!==0||y.isRenderTargetTexture||Z.has(y)){let on=Z.get(y),Ft=Z.get(D);be.bindFramebuffer(S.READ_FRAMEBUFFER,pu),be.bindFramebuffer(S.DRAW_FRAMEBUFFER,mu);for(let Xt=0;Xt<Ee;Xt++){if(vt)S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,on.__webglTexture,L,ze+Xt);else S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,on.__webglTexture,L);if(an)S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,Ft.__webglTexture,oe,yt+Xt);else S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,Ft.__webglTexture,oe);if(L!==0)S.blitFramebuffer(Fe,Be,me,Re,Ke,at,me,Re,S.COLOR_BUFFER_BIT,S.NEAREST);else if(an)S.copyTexSubImage3D(gt,oe,Ke,at,yt+Xt,Fe,Be,me,Re);else S.copyTexSubImage2D(gt,oe,Ke,at,Fe,Be,me,Re)}be.bindFramebuffer(S.READ_FRAMEBUFFER,null),be.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(an)if(y.isDataTexture||y.isData3DTexture)S.texSubImage3D(gt,oe,Ke,at,yt,me,Re,Ee,ut,Ne,pt.data);else if(D.isCompressedArrayTexture)S.compressedTexSubImage3D(gt,oe,Ke,at,yt,me,Re,Ee,ut,pt.data);else S.texSubImage3D(gt,oe,Ke,at,yt,me,Re,Ee,ut,Ne,pt);else if(y.isDataTexture)S.texSubImage2D(S.TEXTURE_2D,oe,Ke,at,me,Re,ut,Ne,pt.data);else if(y.isCompressedTexture)S.compressedTexSubImage2D(S.TEXTURE_2D,oe,Ke,at,pt.width,pt.height,ut,pt.data);else S.texSubImage2D(S.TEXTURE_2D,oe,Ke,at,me,Re,ut,Ne,pt);if(S.pixelStorei(S.UNPACK_ROW_LENGTH,Qe),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,$t),S.pixelStorei(S.UNPACK_SKIP_PIXELS,Ai),S.pixelStorei(S.UNPACK_SKIP_ROWS,Qt),S.pixelStorei(S.UNPACK_SKIP_IMAGES,ps),oe===0&&D.generateMipmaps)S.generateMipmap(gt);be.unbindTexture()},this.initRenderTarget=function(y){if(Z.get(y).__webglFramebuffer===void 0)te.setupRenderTarget(y)},this.initTexture=function(y){if(y.isCubeTexture)te.setTextureCube(y,0);else if(y.isData3DTexture)te.setTexture3D(y,0);else if(y.isDataArrayTexture||y.isCompressedArrayTexture)te.setTexture2DArray(y,0);else te.setTexture2D(y,0);be.unbindTexture()},this.resetState=function(){P=0,A=0,k=null,be.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Po}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}}var td={type:"change"},fl={type:"start"},id={type:"end"},sa=new ts,nd=new yn,Fv=Math.cos(70*Do.DEG2RAD),Tt=new I,qt=2*Math.PI,lt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ul=0.000001;class pl extends Qr{constructor(e,t=null){super(e,t);if(this.state=lt.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Jn.ROTATE,MIDDLE:Jn.DOLLY,RIGHT:Jn.PAN},this.touches={ONE:$n.ROTATE,TWO:$n.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new Mn,this._lastTargetPosition=new I,this._quat=new Mn().setFromUnitVectors(e.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ns,this._sphericalDelta=new Ns,this._scale=1,this._panOffset=new I,this._rotateStart=new Ge,this._rotateEnd=new Ge,this._rotateDelta=new Ge,this._panStart=new Ge,this._panEnd=new Ge,this._panDelta=new Ge,this._dollyStart=new Ge,this._dollyEnd=new Ge,this._dollyDelta=new Ge,this._dollyDirection=new I,this._mouse=new Ge,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Bv.bind(this),this._onPointerDown=Ov.bind(this),this._onPointerUp=Hv.bind(this),this._onContextMenu=qv.bind(this),this._onMouseWheel=Wv.bind(this),this._onKeyDown=jv.bind(this),this._onTouchStart=Xv.bind(this),this._onTouchMove=Zv.bind(this),this._onMouseDown=Gv.bind(this),this._onMouseMove=Vv.bind(this),this._interceptControlDown=Yv.bind(this),this._interceptControlUp=Kv.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(td),this.update(),this.state=lt.NONE}update(e=null){let t=this.object.position;if(Tt.copy(t).sub(this.target),Tt.applyQuaternion(this._quat),this._spherical.setFromVector3(Tt),this.autoRotate&&this.state===lt.NONE)this._rotateLeft(this._getAutoRotationAngle(e));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;if(isFinite(n)&&isFinite(i)){if(n<-Math.PI)n+=qt;else if(n>Math.PI)n-=qt;if(i<-Math.PI)i+=qt;else if(i>Math.PI)i-=qt;if(n<=i)this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(Tt.setFromSpherical(this._spherical),Tt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Tt),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let a=Tt.length();r=this._clampDistance(a*this._scale);let o=a-r;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),s=!!o}else if(this.object.isOrthographicCamera){let a=new I(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=o!==this.object.zoom;let l=new I(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),r=Tt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(r!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position);else if(sa.origin.copy(this.object.position),sa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(sa.direction))<Fv)this.object.lookAt(this.target);else nd.setFromNormalAndCoplanarPoint(this.object.up,this.target),sa.intersectPlane(nd,this.target)}else if(this.object.isOrthographicCamera){let r=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom)this.object.updateProjectionMatrix(),s=!0}if(this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>ul||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ul||this._lastTargetPosition.distanceToSquared(this.target)>ul)return this.dispatchEvent(td),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(e){if(e!==null)return qt/60*this.autoRotateSpeed*e;else return qt/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*0.01);return Math.pow(0.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Tt.setFromMatrixColumn(t,0),Tt.multiplyScalar(-e),this._panOffset.add(Tt)}_panUp(e,t){if(this.screenSpacePanning===!0)Tt.setFromMatrixColumn(t,1);else Tt.setFromMatrixColumn(t,0),Tt.crossVectors(this.object.up,Tt);Tt.multiplyScalar(e),this._panOffset.add(Tt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Tt.copy(i).sub(this.target);let s=Tt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,s=t-n.top,{width:r,height:a}=n;this._mouse.x=i/r*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(qt*this._rotateDelta.x/t.clientHeight),this._rotateUp(qt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){if(this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){if(this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0)this._dollyIn(this._getZoomScale(e.deltaY));else if(e.deltaY>0)this._dollyOut(this._getZoomScale(e.deltaY));this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(qt*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);t=!0;break;case this.keys.BOTTOM:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(-qt*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);t=!0;break;case this.keys.LEFT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(qt*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);t=!0;break;case this.keys.RIGHT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(-qt*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);t=!0;break}if(t)e.preventDefault(),this.update()}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enablePan)this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enableRotate)this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=0.5*(e.pageX+n.x),s=0.5*(e.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(qt*this._rotateDelta.x/t.clientHeight),this._rotateUp(qt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*0.5,a=(e.pageY+t.y)*0.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enablePan)this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enableRotate)this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];if(t===void 0)t=new Ge,this._pointerPositions[e.pointerId]=t;t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}if(e.ctrlKey&&!this._controlActive)n.deltaY*=10;return n}}function Ov(e){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(e))return;if(this._addPointer(e),e.pointerType==="touch")this._onTouchStart(e);else this._onMouseDown(e)}function Bv(e){if(this.enabled===!1)return;if(e.pointerType==="touch")this._onTouchMove(e);else this._onMouseMove(e)}function Hv(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(id),this.state=lt.NONE;break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function Gv(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Jn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=lt.DOLLY;break;case Jn.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=lt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=lt.ROTATE}break;case Jn.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=lt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=lt.PAN}break;default:this.state=lt.NONE}if(this.state!==lt.NONE)this.dispatchEvent(fl)}function Vv(e){switch(this.state){case lt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case lt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case lt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function Wv(e){if(this.enabled===!1||this.enableZoom===!1||this.state!==lt.NONE)return;e.preventDefault(),this.dispatchEvent(fl),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(id)}function jv(e){if(this.enabled===!1)return;this._handleKeyDown(e)}function Xv(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case $n.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=lt.TOUCH_ROTATE;break;case $n.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=lt.TOUCH_PAN;break;default:this.state=lt.NONE}break;case 2:switch(this.touches.TWO){case $n.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=lt.TOUCH_DOLLY_PAN;break;case $n.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=lt.TOUCH_DOLLY_ROTATE;break;default:this.state=lt.NONE}break;default:this.state=lt.NONE}if(this.state!==lt.NONE)this.dispatchEvent(fl)}function Zv(e){switch(this._trackPointer(e),this.state){case lt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case lt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case lt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case lt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=lt.NONE}}function qv(e){if(this.enabled===!1)return;e.preventDefault()}function Yv(e){if(e.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function Kv(e){if(e.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function rd(e,t,n){let i=e.length,s=new Uint32Array(2*i),r=new Float32Array(6*i),a=[];return e.forEach(([o,l,c],h)=>{let d=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let u=o;u<o+l;u++)for(let m=0,v=3*(n?n[u]:u);m<3;m++){let _=t[v+m];if(_<d[m])d[m]=_;if(_>d[m+3])d[m+3]=_}s[2*h]=o,s[2*h+1]=l,r.set(d,6*h),a.push(c)}),{n:i,at:s,box:r,id:a}}var ml=new ot,sd=new Ge,Si=new $r,Vn=new I,Lt=new I,ra=new I;function Jv(e,t,n){let i=0,s=n;for(let r=0;r<3;r++){let a=r?r===1?Vn.y:Vn.z:Vn.x,o=r?r===1?Lt.y:Lt.z:Lt.x,l=e[6*t+r]-0.000001,c=e[6*t+r+3]+0.000001;if(Math.abs(o)<0.000000000001){if(a<l||a>c)return 1/0;continue}let h=(l-a)/o,d=(c-a)/o;if(h<d){if(h>i)i=h;if(d<s)s=d}else{if(d>i)i=d;if(h<s)s=h}if(i>s)return 1/0}return i}function aa(e,t,n,i,s){let r=e[t],a=e[t+1],o=e[t+2],l=e[n]-r,c=e[n+1]-a,h=e[n+2]-o,d=e[i]-r,u=e[i+1]-a,m=e[i+2]-o,v=Lt.y*m-Lt.z*u,_=Lt.z*d-Lt.x*m,f=Lt.x*u-Lt.y*d,p=l*v+c*_+h*f;if(s?Math.abs(p)<0.00000000000000000001:p<0.00000000000000000001)return 1/0;let R=Vn.x-r,b=Vn.y-a,w=Vn.z-o,P=(R*v+b*_+w*f)/p;if(P<0||P>1)return 1/0;let A=b*h-w*c,k=w*l-R*h,B=R*c-b*l,M=(Lt.x*A+Lt.y*k+Lt.z*B)/p;if(M<0||P+M>1)return 1/0;return(d*A+u*k+m*B)/p}function ad({ren:e,cam:t,orb:n,roots:i,seen:s=()=>!0,front:r=()=>null,text:a,wide:o=()=>!1,redraw:l,tip:c}){let h=e.domElement,d=new Map,u=new Map,m=new Map,v=null,_=0,f=0,p=0,R=0,b=null,w=!1,P=!1,A=null,k=(z)=>{for(let J=z;J;J=J.parent)if(!J.visible)return!1;return!0},B=()=>A||=i.flatMap((z)=>{let J=[];return z.traverse((ie)=>{if(ie.isMesh&&!ie.userData.over&&!ie.userData.mute)J.push(ie)}),J});function M(z,J){t.updateMatrixWorld();for(let U of i)U.updateMatrixWorld();let ie=h.getBoundingClientRect();sd.set((z-ie.left)/ie.width*2-1,1-(J-ie.top)/ie.height*2),Si.setFromCamera(sd,t);let ue=1/0,we=null;for(let U of B()){if(U.material.transparent||!k(U))continue;let q=U.geometry,re=q.attributes.position.array,ge=U.userData.parts,xe=U.material.side===Zt;ml.copy(U.matrixWorld).invert(),Vn.copy(Si.ray.origin).applyMatrix4(ml);{let S=ml.elements,fe=Si.ray.direction;Lt.set(S[0]*fe.x+S[4]*fe.y+S[8]*fe.z,S[1]*fe.x+S[5]*fe.y+S[9]*fe.z,S[2]*fe.x+S[6]*fe.y+S[10]*fe.z)}let _e=(S,fe)=>{if(S>t.near&&S<ue&&s(U,ra.copy(Si.ray.direction).multiplyScalar(S).add(Si.ray.origin)))ue=S,we={m:U,who:fe}};if(ge){let S=q.index?.array;for(let fe=0;fe<ge.n;fe++)if(Jv(ge.box,fe,ue)<ue)for(let Me=ge.at[2*fe],ke=Me+ge.at[2*fe+1];Me<ke;Me+=3)_e(S?aa(re,3*S[Me],3*S[Me+1],3*S[Me+2],xe):aa(re,3*Me,3*Me+3,3*Me+6,xe),ge.id[fe])}else{if(!q.boundingSphere)q.computeBoundingSphere();let S=q.boundingSphere,fe=ra.copy(S.center).sub(Vn).dot(Lt)/Lt.lengthSq();if(ra.copy(Lt).multiplyScalar(fe).add(Vn).distanceToSquared(S.center)>S.radius**2)continue;let Me=q.index?.array,ke=q.drawRange,be=Math.min(Me?Me.length:re.length/3,ke.start+ke.count);for(let We=ke.start;We+2<be;We+=3)_e(Me?aa(re,3*Me[We],3*Me[We+1],3*Me[We+2],xe):aa(re,3*We,3*We+3,3*We+6,xe),null)}}if(!we)return null;let Te=we.who??x(we.m),F=r(Te,ra.copy(Si.ray.direction).multiplyScalar(ue).add(Si.ray.origin),t.position);return F?{m:we.m,who:F,id:F}:{...we,id:Te}}let x=(z)=>z.userData.help||z.userData.layer;function E(z,J){let ie=new hn;for(let U in z.geometry.attributes)if(U==="position")ie.setAttribute(U,z.geometry.attributes[U]);if(ie.setIndex(z.geometry.index),!J)ie.setDrawRange(z.geometry.drawRange.start,z.geometry.drawRange.count);ie.boundingSphere=z.geometry.boundingSphere||(z.geometry.computeBoundingSphere(),z.geometry.boundingSphere);let ue=z.material.clippingPlanes||null,we=z.material.side,Te=we+"|"+(ue?ue.length:0);if(!d.has(Te))d.set(Te,new ns({color:16757575,transparent:!0,opacity:0.3,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4,clippingPlanes:ue,side:we,toneMapped:!1}));for(let[U,q]of J||[])ie.addGroup(U,q,0);let F=new kt(ie,J?[d.get(Te)]:d.get(Te));if(F.userData.over=!0,F.renderOrder=5,F.visible=!1,F.frustumCulled=z.frustumCulled,z.parent.add(F),!z.matrixAutoUpdate)F.matrixAutoUpdate=!1,F.matrix.copy(z.matrix);else F.position.copy(z.position),F.quaternion.copy(z.quaternion),F.scale.copy(z.scale);return F}function O(z){if(o(z.id))return[];let J=z.who===null?z.m.uuid:z.id;if(m.has(J))return m.get(J);let ie=[];if(z.who===null)ie.push(E(z.m,null));else for(let ue of B()){let we=ue.userData.parts,Te=[];if(!we)continue;for(let F=0;F<we.n;F++)if(we.id[F]===z.id){let U=we.at[2*F],q=we.at[2*F+1],re=Te.at(-1);if(re&&re[0]+re[1]===U)re[1]+=q;else Te.push([U,q])}if(Te.length)ie.push(E(ue,Te))}return m.set(J,ie),ie}function X(z,J,ie){let{offsetWidth:ue,offsetHeight:we}=c,F=h.getBoundingClientRect(),U=Math.min(innerWidth,Math.max(F.right,ue+16))-8,q=innerHeight-8,re=ie?z-ue/2:z+16,ge=ie?J-we-22:J+20;if(re+ue>U&&!ie)re=z-ue-12;if(re=Math.max(8,Math.min(re,U-ue)),ge+we>q)ge=J-we-14;if(ge<8)ge=Math.min(J+22,q-we);c.style.transform=`translate(${Math.round(re)}px,${Math.round(ge)}px)`}function H(z){c.replaceChildren();let J=document.createElement("b");J.textContent=z[0],c.append(J);for(let[ie,ue]of[[1,"veta"],[2,"jistota"]])if(z[ie]){let we=document.createElement("span");we.className=ue,we.textContent=z[ie],c.append(we)}c.hidden=!1}function Y(){if(clearTimeout(_),c.dataset.kind)delete c.dataset.kind,c.hidden=!0;if(v){for(let z of v.l)z.visible=!1;v=null,l()}}function j(z,J,ie){if(P)return;let ue=performance.now(),we=M(z,J),Te=we&&a(we.id);if(R=performance.now(),G.ms=R-ue,!Te)return Y();let F=we.who===null?we.m.uuid:we.id;if(v?.own!==F){Y();let U=O(we);for(let q of U)q.visible=!0;v={own:F,l:U,id:we.id},H(Te),c.dataset.kind="cast",l()}X(z,J,ie)}h.addEventListener("pointermove",(z)=>{if(P||z.pointerType==="touch"||w||z.buttons)return;f=z.clientX,p=z.clientY,clearTimeout(_),_=setTimeout(j,v?Math.max(0,50-(performance.now()-R)):160,f,p)}),h.addEventListener("pointerleave",Y),h.addEventListener("wheel",Y,{passive:!0}),h.addEventListener("pointerdown",(z)=>{b=[z.clientX,z.clientY,z.pointerType],clearTimeout(_)}),n.addEventListener("start",()=>w=!0),n.addEventListener("end",()=>w=!1),n.addEventListener("change",()=>{if(w)Y()}),h.addEventListener("click",(z)=>{if(!b||Math.hypot(z.clientX-b[0],z.clientY-b[1])>6)return;let J=b[2]!=="mouse";if(j(z.clientX,z.clientY,J),J&&v)_=setTimeout(Y,9000)}),addEventListener("keydown",(z)=>{if(z.key==="Escape")Y()}),addEventListener("blur",Y),addEventListener("pointerdown",(z)=>{if(z.target!==h)Y()},!0);function ee(z){let J=()=>{if(P)return;Y(),H([z.getAttribute("aria-label")]),c.dataset.kind="tlacitko";let ie=z.getBoundingClientRect(),{offsetWidth:ue,offsetHeight:we}=c;c.style.transform=`translate(${Math.round(Math.min(Math.max(8,ie.left+ie.width/2-ue/2),innerWidth-ue-8))}px,${Math.round(ie.bottom+we+14>innerHeight?ie.top-we-8:ie.bottom+8)}px)`};z.addEventListener("pointerenter",(ie)=>{if(ie.pointerType==="mouse"&&!z.disabled)clearTimeout(_),_=setTimeout(J,350)}),z.addEventListener("focus",()=>{if(z.matches(":focus-visible"))J()});for(let ie of["pointerleave","blur","click"])z.addEventListener(ie,Y)}let G={pick:M,show:j,hide:Y,button:ee,ms:0,quiet(z){Y(),P=z},roots(z){if(Y(),i=z,A=null,!u.has(z[0]))u.set(z[0],new Map);m=u.get(z[0])},get id(){return v?.id??null},get count(){return B().length}};return G}var $v=[1,60,1440,86400];var Qv={cs:"cs-CZ",en:"en-GB",de:"de-DE"},ni={pause:["Pozastavit","Pause","Anhalten"],start:["Spustit","Start","Starten"],speed:["Rychlost času","Speed of time","Geschwindigkeit der Zeit"],perday:["den/s","day/s","Tag/s"],moments:["Nastavit čas","Set the time","Zeit einstellen"],now:["Aktuální čas","Current time","Aktuelle Zeit"],service:["Uvedení do provozu","Put into service","Inbetriebnahme"],design:["Datum návrhu","Date of the design","Datum des Entwurfs"],when:["Datum a hodina","Date and time","Datum und Uhrzeit"],date:["Datum","Date","Datum"],hour:["Hodina","Time","Uhrzeit"],kind:["Druh času","Kind of time","Art der Zeit"],m30:["−30 dnů","−30 days","−30 Tage"],m1:["−1 den","−1 day","−1 Tag"],p1:["+1 den","+1 day","+1 Tag"],p30:["+30 dnů","+30 days","+30 Tage"],help:["Nápověda","Help","Hilfe"],done:["Zavřít","Close","Schließen"],hNow:["nastaví dnešní den a hodinu, čas pak běží dál","sets today’s date and time, and time runs on","stellt den heutigen Tag und die Uhrzeit ein, die Zeit läuft dann weiter"],hService:["nastaví den, kdy orloj začal sloužit; co o něm víme, je v ovládání","sets the day the clock came into use; the controls tell what is known about it","stellt den Tag ein, an dem die Uhr in Dienst ging; was darüber bekannt ist, steht in der Steuerung"],hDesign:["nastaví den, ke kterému se návrh váže; orloj podle něj nevznikl","sets the day connected with the design; the clock was never built to it","stellt den Tag ein, mit dem der Entwurf verbunden ist; gebaut wurde die Uhr danach nie"],hDrag:["Tažení","Dragging","Ziehen"],hDragT:["otáčí pohledem, dvěma prsty nebo pravým tlačítkem ho posunete","turns the view; two fingers or the right button move it","dreht die Ansicht, mit zwei Fingern oder der rechten Taste verschieben Sie sie"],hWheel:["Kolečko","Wheel","Mausrad"],hWheelT:["přiblíží a oddálí","zooms in and out","vergrößert und verkleinert"],hOver:["Najetí myší","Pointing","Zeigen"],hOverT:["po chvilce řekne, co část ukazuje nebo koho představuje, na telefonu klepněte","after a moment tells what a part shows or whom it represents; on a phone, tap","sagt nach einem Augenblick, was ein Teil zeigt oder wen er darstellt, auf dem Telefon tippen"],hSpace:["Mezerník","Space","Leertaste"],hSpaceT:["zastaví a pustí čas","stops and starts time","hält die Zeit an und startet sie"],hArrows:["předchozí a další zastávka","previous and next stop","vorige und nächste Station"],hO:["ovládání","controls","Steuerung"],hF:["celá obrazovka jen s modelem, zpět klávesou Esc","full screen with nothing but the model, Esc leads back","Vollbild nur mit dem Modell, zurück mit Esc"]},od={solar:[["Pravý sluneční čas, od hodinek se liší.","True solar time, it differs from your watch.","Wahre Sonnenzeit, sie weicht von Ihrer Uhr ab."],["Hodiny ukazují pravý sluneční čas v Olomouci: ve dvanáct je Slunce nejvýš. Od dnešních hodinek se liší až o půl hodiny, v létě o další hodinu.","The dials show the true solar time of Olomouc: at twelve the Sun is highest. It differs from the watch by up to half an hour, in summer by one hour more.","Die Zifferblätter zeigen die wahre Sonnenzeit von Olmütz: Um zwölf steht die Sonne am höchsten. Sie weicht von der heutigen Uhr um bis zu einer halben Stunde ab, im Sommer um eine weitere Stunde."]],zone:[["Středoevropský čas bez letního posunu.","Central European Time without summer time.","Mitteleuropäische Zeit ohne Sommerzeit."],["Který čas orloj ukazoval, prameny nepíšou. Model počítá se středoevropským časem bez letního posunu, v létě je proto o hodinu pozadu za dnešními hodinkami.","The sources do not say which time the clock kept. The model uses Central European Time without summer time, so in summer it is an hour behind today’s watches.","Welche Zeit die Uhr zeigte, sagen die Quellen nicht. Das Modell rechnet mit mitteleuropäischer Zeit ohne Sommerzeit, im Sommer geht es daher eine Stunde hinter heutigen Uhren."]],watch:[["Čas dnešních hodinek v Olomouci.","The time of today’s watches in Olomouc.","Die Zeit heutiger Uhren in Olmütz."],["Model jde podle dnešních hodinek v Olomouci: středoevropský čas, v létě letní.","The model follows today’s watches in Olomouc: Central European Time, in summer summer time.","Das Modell folgt den heutigen Uhren in Olmütz: mitteleuropäische Zeit, im Sommer Sommerzeit."]],mean:[["Místní střední čas, nastavený podle dnešních hodinek.","Local mean time, set by today’s watches.","Mittlere Ortszeit, nach heutigen Uhren gestellt."],["Návrh počítá s místním středním časem olomouckým. Aktuální čas jen přebírá údaj dnešních hodinek v Olomouci. Skutečný místní čas by byl v zimě o 9 minut napřed, v létě o 51 minut pozadu.","The design reckons with the local mean time of Olomouc. The current time merely takes over what today’s watches in Olomouc show. The real local time would be 9 minutes ahead in winter and 51 minutes behind in summer.","Der Entwurf rechnet mit der mittleren Ortszeit von Olmütz. Die aktuelle Zeit übernimmt nur, was heutige Uhren in Olmütz zeigen. Die wirkliche Ortszeit ginge im Winter 9 Minuten vor und im Sommer 51 Minuten nach."]],local:[["Místní střední čas Olomouce, od hodinek se liší.","Local mean time of Olomouc, it differs from your watch.","Mittlere Ortszeit von Olmütz, sie weicht von Ihrer Uhr ab."],["Kterým časem se měl orloj řídit, nevíme. Model počítá s místním středním časem Olomouce. Proti dnešním hodinkám je v zimě o 9 minut napřed, v létě o 51 minut pozadu.","Which time the clock was to keep is not known. The model uses the local mean time of Olomouc. Compared with today’s watches it is 9 minutes ahead in winter and 51 minutes behind in summer.","Nach welcher Zeit die Uhr gehen sollte, wissen wir nicht. Das Modell rechnet mit der mittleren Ortszeit von Olmütz. Gegenüber heutigen Uhren geht es im Winter 9 Minuten vor und im Sommer 51 Minuten nach."]]},gl={1575:{at:[1575,9,28,10.25],kind:"solar",word:"service",line:["Zástupné datum. Astroláb vznikl v letech 1573 až 1575, den neznáme.","A stand-in date. The astrolabe was made from 1573 to 1575, the day is not known.","Ein Ersatzdatum. Das Astrolabium entstand von 1573 bis 1575, der Tag ist nicht bekannt."],more:["Smlouva s Paulem Fabriciem je z července 1573, nový astroláb pochází z let 1573 až 1575. Kdy orloj začal jít, nevíme. Datum 28. září 1575 i hodina 10.15 jsou zvolené. Počítáme podle dnešního kalendáře, tehdy se psalo 18. září.","The contract with Paul Fabricius dates from July 1573, the new astrolabe from 1573 to 1575. When the clock began to run is not known. The date, 28 September 1575, and the hour, 10:15, are chosen. We count by today’s calendar; at the time people wrote 18 September.","Der Vertrag mit Paul Fabricius ist vom Juli 1573, das neue Astrolabium stammt aus den Jahren 1573 bis 1575. Wann die Uhr in Gang kam, wissen wir nicht. Das Datum 28. September 1575 und die Uhrzeit 10.15 sind gewählt. Wir rechnen nach dem heutigen Kalender, damals schrieb man den 18. September."]},1662:{at:[1662,9,28,10.25],kind:"solar",word:"service",line:["Zástupné datum. Oprava je z let 1661 až 1662, den neznáme.","A stand-in date. The repair dates from 1661 to 1662, the day is not known.","Ein Ersatzdatum. Die Reparatur stammt von 1661 bis 1662, der Tag ist nicht bekannt."],more:["Orloj byl opravený v letech 1661 až 1662. Který den začal znovu jít, nevíme, a spodní část byla ještě v březnu 1664 nehotová. Datum 28. září 1662 i hodina 10.15 jsou zvolené.","The clock was repaired from 1661 to 1662. The day it began to run again is not known, and the lower part was still unfinished in March 1664. The date, 28 September 1662, and the hour, 10:15, are chosen.","Die Uhr wurde von 1661 bis 1662 repariert. An welchem Tag sie wieder in Gang kam, wissen wir nicht, und der untere Teil war noch im März 1664 unfertig. Das Datum 28. September 1662 und die Uhrzeit 10.15 sind gewählt."]},1747:{at:[1747,8,26,10.25],kind:"solar",word:"service",line:["Zástupné datum, den vjezdu kardinála Troyera. Kdy orloj začal jít, nevíme.","A stand-in date, the day Cardinal Troyer entered the town. When the clock began to run is not known.","Ein Ersatzdatum, der Tag des Einzugs von Kardinal Troyer. Wann die Uhr in Gang kam, wissen wir nicht."],more:["Den spuštění neznáme. V lednu 1747 stroje ještě nebyly hotové. Tlačítko proto nastaví 26. srpen 1747, kdy do Olomouce vjel kardinál Troyer. Hodina 10.15 je zvolená.","The day the clock was started is not known. In January 1747 the movements were not finished yet. The button therefore sets 26 August 1747, when Cardinal Troyer entered Olomouc. The hour, 10:15, is chosen.","Der Tag der Inbetriebnahme ist nicht bekannt. Im Januar 1747 waren die Werke noch nicht fertig. Die Schaltfläche stellt deshalb den 26. August 1747 ein, an dem Kardinal Troyer in Olmütz einzog. Die Uhrzeit 10.15 ist gewählt."]},1811:{at:[1811,7,30,10.25],kind:"solar",word:"service",line:["Červenec 1811, den neznáme. Nastavený je 30. červenec, den prohlídky znalců.","July 1811, the day is not known. The date set is 30 July, the day of an inspection by experts.","Juli 1811, der Tag ist nicht bekannt. Eingestellt ist der 30. Juli, der Tag einer Prüfung durch Sachverständige."],more:["Podle kalendáře Jurende na rok 1813 Briegel opravu dokončil v červenci 1811, den neuvádí. Tlačítko nastaví 30. červenec, kdy znalci zkoumali, jak orloj závisí na věžních hodinách. Hodina 10.15 je zvolená.","According to Jurende’s calendar for 1813 Briegel finished the repair in July 1811; it does not give the day. The button sets 30 July, when experts examined how the clock depended on the tower clock. The hour, 10:15, is chosen.","Nach Jurendes Kalender für 1813 vollendete Briegel die Wiederherstellung im Juli 1811, den Tag nennt er nicht. Die Schaltfläche stellt den 30. Juli ein, an dem Sachverständige prüften, wie die Kunstuhr von der Turmuhr abhing. Die Uhrzeit 10.15 ist gewählt."]},1832:{at:[1832,9,28,12],kind:"solar",word:"design",line:["Den, kterým je výkres datovaný. Orloj podle něj nevznikl.","The day written on the drawing. The clock was never built to it.","Der Tag, der auf der Zeichnung steht. Gebaut wurde die Uhr danach nie."],more:["Ludwig Leowille datoval výkres líce i řez strojem 28. září 1832. Podle literatury se návrh neuskutečnil, žádné uvedení do provozu proto není. Hodina dvanáct je zvolená, ručky na výkresu neukazují jeden okamžik.","Ludwig Leowille dated both the drawing of the front and the section of the movement 28 September 1832. According to the literature the design was not carried out, so it was never put into service. The hour, twelve, is chosen; the hands on the drawing do not show a single moment.","Ludwig Leowille datierte die Zeichnung der Schauseite und den Schnitt durch das Werk auf den 28. September 1832. Nach der Literatur wurde der Entwurf nicht ausgeführt, eine Inbetriebnahme gab es also nicht. Die Uhrzeit zwölf ist gewählt, die Zeiger auf der Zeichnung zeigen keinen einheitlichen Augenblick."]},1866:{at:[1866,6,10,12],kind:"watch",word:"design",line:["Den Holubovy nabídky. Orloj podle ní nevznikl.","The day of Holub’s offer. The clock was never built to it.","Der Tag von Holubs Angebot. Gebaut wurde die Uhr danach nie."],more:["Holub poslal nabídku 10. června 1866. Orloj podle ní nevznikl, žádné uvedení do provozu proto není. Hodina dvanáct je zvolená.","Holub sent his offer on 10 June 1866. The clock was never built to it, so it was never put into service. The hour, twelve, is chosen.","Holub schickte sein Angebot am 10. Juni 1866. Gebaut wurde die Uhr danach nie, eine Inbetriebnahme gab es also nicht. Die Uhrzeit zwölf ist gewählt."]},"1866-prokes":{at:[1866,2,25,10.25],kind:"local",word:"design",line:["Den zprávy o Prokešově nabídce. Orloj podle ní nevznikl.","The day of the report on Prokeš’s offer. The clock was never built to it.","Der Tag des Berichts über Prokešs Angebot. Gebaut wurde die Uhr danach nie."],more:["Dřevěný model datovaný není. Komise 25. února 1866 psala o Prokešově nabídce na opravu orloje a doporučila pozvat Holuba. Že k nabídce patřil právě tento model, je domněnka: kalendář na něm začíná až rokem 1870. Hodina 10.15 je zvolená.","The wooden model is not dated. On 25 February 1866 the committee reported on Prokeš’s offer to repair the clock and recommended inviting Holub. That this model belonged to the offer is conjecture: its calendar does not begin until 1870. The hour, 10:15, is chosen.","Das Holzmodell ist nicht datiert. Am 25. Februar 1866 berichtete die Kommission über Prokešs Angebot, die Uhr zu reparieren, und empfahl, Holub einzuladen. Dass gerade dieses Modell zum Angebot gehörte, ist eine Vermutung: Der Kalender darauf beginnt erst mit dem Jahr 1870. Die Uhrzeit 10.15 ist gewählt."]},1881:{at:[1881,11,29,10.133333333333333],kind:"mean",word:"design",line:["Den Holubova dopisu o návrhu. Orloj podle něj nevznikl.","The day of Holub’s letter on the design. The clock was never built to it.","Der Tag von Holubs Brief zum Entwurf. Gebaut wurde die Uhr danach nie."],more:["Holub 29. listopadu 1881 psal purkmistrovi, jak práce na návrhu pokračuje. Odevzdat ho měl do konce roku. Orloj podle něj nevznikl, žádné uvedení do provozu proto není. Hodina 10.08 je zvolená.","On 29 November 1881 Holub wrote to the mayor how the work on the design was going. He was to deliver it by the end of the year. The clock was never built to it, so it was never put into service. The hour, 10:08, is chosen.","Am 29. November 1881 schrieb Holub dem Bürgermeister, wie die Arbeit am Entwurf vorangeht. Abliefern sollte er ihn bis zum Jahresende. Gebaut wurde die Uhr danach nie, eine Inbetriebnahme gab es also nicht. Die Uhrzeit 10.08 ist gewählt."]},1898:{at:[1898,5,22,10.25],kind:"zone",word:"service",line:["Den slavnostního odhalení. Hodina je zvolená.","The day of the ceremonial unveiling. The hour is chosen.","Der Tag der feierlichen Enthüllung. Die Uhrzeit ist gewählt."],more:["Orloj byl odhalen v neděli 22. května 1898. V kolik hodin, prameny, které známe, nepíšou. Čas 10.15 je zvolený.","The clock was unveiled on Sunday 22 May 1898. The sources we know do not give the hour. The time 10:15 is chosen.","Die Uhr wurde am Sonntag, dem 22. Mai 1898, enthüllt. Die Stunde nennen die uns bekannten Quellen nicht. Die Uhrzeit 10.15 ist gewählt."]},1926:{at:[1926,7,1,10.25],kind:"zone",word:"service",line:["Zástupné datum. Přemalba je z let 1925 až 1927, den neznáme.","A stand-in date. The repainting dates from 1925 to 1927, the day is not known.","Ein Ersatzdatum. Die Neubemalung stammt von 1925 bis 1927, der Tag ist nicht bekannt."],more:["Jano Köhler orloj přemaloval v letech 1925 až 1927. Kdy byla nová podoba předána, nevíme. Datum 1. července 1926 i hodina 10.15 jsou zvolené.","Jano Köhler repainted the clock from 1925 to 1927. When the new state was handed over is not known. The date, 1 July 1926, and the hour, 10:15, are chosen.","Jano Köhler bemalte die Uhr in den Jahren 1925 bis 1927 neu. Wann die neue Fassung übergeben wurde, wissen wir nicht. Das Datum 1. Juli 1926 und die Uhrzeit 10.15 sind gewählt."]},1955:{at:[1955,5,9,11],kind:"watch",word:"service",line:["Slavnostní odhalení v 11 hodin, podle knihy Jana Drábka.","The ceremonial unveiling at 11 o’clock, according to the book by Jan Drábek.","Die feierliche Enthüllung um 11 Uhr, nach dem Buch von Jan Drábek."],more:["Orloj byl odhalen v pondělí 9. května 1955 v 11 hodin dopoledne. Datum i hodinu uvádí Jan Drábek v knize Olomoucký orloj z roku 1957.","The clock was unveiled on Monday 9 May 1955 at 11 in the morning. Both the date and the hour come from Jan Drábek’s book Olomoucký orloj of 1957.","Die Uhr wurde am Montag, dem 9. Mai 1955, um 11 Uhr vormittags enthüllt. Datum und Uhrzeit nennt Jan Drábek in seinem Buch Olomoucký orloj von 1957."]},2027:{at:[2026,12,31,15.25],kind:"watch",word:"design",line:["Den, kdy si orloj vymyslela umělá inteligence. Nikdy nevznikl.","The day artificial intelligence made the clock up. It was never built.","Der Tag, an dem sich eine künstliche Intelligenz die Uhr ausdachte. Gebaut wurde sie nie."],more:["Orloj 2027 je vymyšlený. Umělá inteligence ho navrhla 31. prosince 2026 odpoledne, nikdy nevznikl a nikdo ho stavět nechce. Hodina 15.15 je zvolená.","The clock of 2027 is invented. Artificial intelligence designed it on the afternoon of 31 December 2026; it was never built and nobody means to build it. The hour, 15:15, is chosen.","Die Uhr von 2027 ist erfunden. Eine künstliche Intelligenz entwarf sie am Nachmittag des 31. Dezember 2026; gebaut wurde sie nie, und niemand hat es vor. Die Uhrzeit 15.15 ist gewählt."]}},Rb=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Prague",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23"});var nt=(e,t={},...n)=>{let i=document.createElement(e);for(let s in t)if(s in i)i[s]=t[s];else i.setAttribute(s,t[s]);return i.append(...n),i},ld=(e,t)=>(e%t+t)%t,e_=(e,t,n)=>Math.min(n,Math.max(t,e)),oa=(e)=>String(e).padStart(2,"0");function cd({lang:e,id:t,day:n,date:i,low:s,high:r,now:a,moved:o,step:l,keys:c=[],plain:h,still:d,from:u=s,speed:m=1}){let v=(Z)=>document.querySelector(Z),_=(Z)=>e()==="cs"?Z.replace(/(^|[\s(„])((?:[kosuvzaiKOSUVZAI] )+)/g,(te,Ue,Xe)=>Ue+Xe.replace(/ /g," ")):Z,f=(Z)=>_(Z[{cs:0,en:1,de:2}[e()]]),p=!h&&!d,R=()=>{let[Z,te,Ue,Xe]=gl[t()].at;return n(Z,te,Ue)+Xe/24},b=p?a():u,w=!d&&!matchMedia("(prefers-reduced-motion: reduce)").matches,P=p?"now":"",A=0,k=[],B=(Z,te)=>(k.push([Z,te]),Z),M=(Z,te)=>(Z.onclick=te,Z),x=(Z)=>{w=Z&&!d,j.textContent=f(ni[w?"pause":"start"])},E=(Z)=>{m=Z;for(let te of ue)te.setAttribute("aria-pressed",+te.dataset.speed===Z)},O=(Z)=>{if(P=Z,!p)return;let te=gl[t()];z.setAttribute("aria-pressed",Z==="now"),J.setAttribute("aria-pressed",Z==="own"),ie.textContent=f(Z==="own"?te.line:od[te.kind][0])},X=(Z,te)=>{b=e_(Z,s,r),be(te),o(b,te)},H=(Z)=>{O(""),X(Z,!0)},Y=(Z)=>{O(Z),E(1),x(!0),X(Z==="now"?a():R(),!0)},j=M(nt("button",{id:"hrat",className:"hlavni"}),()=>x(!w)),ee=nt("span",{id:"den"}),G=nt("span",{id:"hodina"}),z=M(B(nt("button",{id:"dnes"}),"now"),()=>Y("now")),J=M(nt("button",{id:"puvodni"}),()=>Y("own")),ie=nt("p",{id:"okamzik","aria-live":"polite"}),ue=$v.map((Z)=>{let te=M(nt("button",{textContent:Z+"×"}),()=>{E(Z),x(!0)});return te.dataset.speed=Z,te}),we=(Z,te,...Ue)=>{let Xe=nt("div",{id:Z,className:"dily",role:"group"},...Ue);return Xe.dataset.word=te,Xe},Te=[...p?[we("okamziky","moments",z,J)]:[],we("rychlost","speed",...ue)];v("#ovladac").prepend(j,...Te.slice(0,-1),nt("div",{id:"cas"},ee,G),Te.at(-1),...p?[ie]:[]);let F=nt("input",{type:"date",id:"datum"}),U=nt("input",{type:"time",id:"hodiny"}),q=nt("p",{id:"druh",className:"pozn"}),re=nt("p",{id:"okamzik-vic",className:"pozn"});if(p){let Z=(te)=>i(te).toISOString().slice(0,10);F.min=Z(s),F.max=Z(r),F.oninput=()=>{let[te,Ue,Xe]=F.value.split("-").map(Number),tt=Ue&&Xe?n(te,Ue,Xe):NaN;if(tt>=Math.floor(s)&&tt<=r)H(tt+ld(b,1))},U.oninput=()=>{let[te,Ue]=U.value.split(":").map(Number);if(Ue>=0)H(Math.floor(b)+(te*60+Ue)/1440)},v("#kdy").append(B(nt("h3"),"when"),nt("div",{className:"pole"},B(nt("label",{htmlFor:"datum"}),"date"),F,B(nt("label",{htmlFor:"hodiny"}),"hour"),U),nt("div",{className:"rada ctyri",style:"margin-top:.6rem"},...[[-30,"m30"],[-1,"m1"],[1,"p1"],[30,"p30"]].map(([te,Ue])=>{let Xe=M(B(nt("button"),Ue),()=>H(b+te));return Xe.dataset.add=te,Xe})),q,re)}else v("#kdy").hidden=!0;let ge=v("#napoveda>dl"),xe=(...Z)=>nt("dt",{},...Z.flatMap((te,Ue)=>Ue?[" ",nt("kbd",{textContent:te})]:[te.nodeType?te:nt("kbd",{textContent:te})])),_e=(Z,te)=>ge.append(Z.tagName==="DT"?Z:nt("dt",{},Z),typeof te==="string"?B(nt("dd"),te):te),S=(Z)=>B(nt("dt"),Z);_e(S("hDrag"),"hDragT"),_e(S("hWheel"),"hWheelT");for(let Z of[...ge.children].slice(-4))Z.className="mys";_e(S("hOver"),"hOverT");let fe=nt("dt"),Me=nt("dd");if(p)_e(S("now"),"hNow"),ge.append(fe,Me);if(!d)_e(xe(B(nt("kbd"),"hSpace")),"hSpaceT");_e(xe("←","→"),"hArrows");let ke=c.map(([Z,te])=>{let Ue=nt("dd");return _e(xe(Z),Ue),[Ue,te]});_e(xe("O"),"hO"),_e(xe("F"),"hF"),B(v("#napoveda>h2"),"help"),B(v("#napoveda form button"),"done"),addEventListener("keydown",(Z)=>{let te=document.activeElement,Ue=Z.key.toLowerCase(),Xe=c.find((tt)=>tt[0].toLowerCase()===Ue);if(Z.ctrlKey||Z.metaKey||Z.altKey||/INPUT|TEXTAREA|SELECT/.test(te.tagName)||v("#napoveda").open)return;if(Z.code==="Space"&&te.tagName!=="BUTTON")x(!w);else if(Ue==="arrowright")l(1);else if(Ue==="arrowleft")l(-1);else if(Ue==="o")v("#panel-btn").click();else if(Ue==="f")v("#cela").click();else if(Xe)Xe[2]();else return;Z.preventDefault()});function be(Z){let te=performance.now();if(!Z&&te-A<120)return;A=te;let Ue=(se,K,Se)=>{if(se[K]!==Se)se[K]=Se};if(d)return;if(h)return Ue(G,"textContent",h(b));let Xe=b+0.000000011574074074074074,tt=Math.floor(ld(Xe,1)*86400),T=Math.floor(tt/3600),g=Math.floor(tt/60)%60,N=i(Xe),Q=(se)=>N.toLocaleDateString(Qv[e()],{...se,timeZone:"UTC"});if(Ue(G,"textContent",`${T}:${oa(g)}:${oa(tt%60)}`),Ue(ee,"textContent",Q({day:"numeric",month:"short",year:"numeric"})),Ue(v("#h-datum"),"textContent",Q({weekday:"long",day:"numeric",month:"long",year:"numeric"})),document.activeElement!==F)Ue(F,"value",N.toISOString().slice(0,10));if(document.activeElement!==U)Ue(U,"value",`${oa(T)}:${oa(g)}`)}function We(){for(let[Z,te]of k)Z.textContent=f(ni[te]);for(let[Z,te]of ke)Z.textContent=f(te);for(let Z of Te)Z.setAttribute("aria-label",f(ni[Z.dataset.word]));if(ue.at(-1).textContent=f(ni.perday),p){let Z=gl[t()];J.textContent=fe.textContent=f(ni[Z.word]),Me.textContent=f(ni[Z.word==="design"?"hDesign":"hService"]);for(let[te,Ue,Xe]of[[q,ni.kind,od[Z.kind][1]],[re,ni[Z.word],Z.more]])te.replaceChildren(nt("b",{textContent:f(Ue)+": "}),f(Xe))}O(P),x(w),be(!0)}return E(m),{play:x,speeds:E,go:H,words:We,get D(){return b},get run(){return w},get speed(){return m},get lit(){return P},state(){if(P==="own")X(R(),!0);We()},tick(Z){if(P&&w&&m!==1)O("");if(P==="now"&&!w&&Math.abs(a()-b)>0.0006944444444444445)O("");if(!w)return!1;let te=P==="now"?a():b+Z*m/86400;if(te>r)x(!1);return X(te),!0}}}function vl(e){e.style.removeProperty("--radek");let t=document.createRange();t.selectNodeContents(e);let n=[...t.getClientRects()];if(n.length>1)e.style.setProperty("--radek",Math.ceil(Math.max(...n.map((i)=>i.right))-Math.min(...n.map((i)=>i.left))+1)+"px")}var t_={1575:1575,1662:1662,1747:1747,"1881-gotika":1881,1881:1881,1898:1898,1926:1926,2027:2027},ls={music:["Hudba","Music","Musik"],sounds:["Hudba hraje","Music is playing","Musik läuft"],pieces:["Skladby","Pieces","Stücke"],made:["Zvuk vytváří prohlížeč výpočtem, není to nahrávka.","The sound is computed by the browser, it is not a recording.","Den Klang berechnet der Browser, es ist keine Aufnahme."],loading:["Načítám hudbu…","Loading the music…","Musik wird geladen…"],failed:["Hudbu se nepodařilo načíst.","The music could not be loaded.","Die Musik konnte nicht geladen werden."],again:["Zkusit znovu","Try again","Erneut versuchen"]},hd={"1881-gotika":["Zvonkohru s 37 zvony navrhl až na podzim 1881 k renesančnímu líci, u gotického návrhu je tedy domněnkou i ona.","He designed the carillon of 37 bells only in the autumn of 1881 for the Renaissance front, so with the Gothic design the carillon itself is a conjecture too.","Das Glockenspiel mit 37 Glocken entwarf er erst im Herbst 1881 für die Renaissancefassade, beim gotischen Entwurf ist also auch das Glockenspiel selbst eine Vermutung."]};var Yt=(e,t,...n)=>{let i=Object.assign(document.createElement(e),t);return i.append(...n),i},dd=(e)=>{let t=document.createElementNS("http://www.w3.org/2000/svg","svg"),n=document.createElementNS("http://www.w3.org/2000/svg","path");return t.setAttribute("viewBox","0 0 24 24"),t.setAttribute("aria-hidden","true"),n.setAttribute("d",e),t.append(n),t};function ud({lang:e,id:t}){let n=(E)=>document.querySelector(E),i=document.documentElement,s=()=>({cs:0,en:1,de:2})[e()],r=(E)=>e()==="cs"?E.replace(/(^|[\s(„])((?:[kosuvzaiKOSUVZAI] )+)/g,(O,X,H)=>X+H.replace(/ /g," ")):E,a=(E)=>r(E[s()]),o=i.dataset.hudba,l=()=>o&&t_[t()],c=Yt("button",{id:"hudba-btn",className:"ikona",hidden:!0},dd("M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z")),h=Yt("button",{hidden:!0}),d=Yt("div",{className:"list",hidden:!0}),u=null,m=null,v=!1,_=null,f=[],p=0;h.setAttribute("role","tab"),h.setAttribute("aria-selected","false"),h.dataset.tab="hudba",d.setAttribute("role","tabpanel"),d.dataset.panel="hudba",n("[data-tab=cas]").after(h),n("[data-panel=cas]").after(d),n("#panel-btn").after(c);let R=()=>h.getAttribute("aria-selected")==="true",b=()=>document.body.classList.contains("bez-panelu");c.onclick=()=>{if(!b()&&R())return n("#panel-btn").click();if(b())n("#panel-btn").click();h.click()},h.addEventListener("click",w);async function w(){if(u||m||!l())return;v=!1,m=import(new URL(o,document.baseURI).href),B();try{u=await m,_=u.music(),_.onchange=k}catch(E){console.error(E),v=!0}m=null,B()}let P=()=>_?.stop();function A(E){let O=_.playing;if(O&&O.piece===E)return P();try{if(navigator.audioSession)navigator.audioSession.type="playback"}catch{}_.play(l(),E)}function k(){cancelAnimationFrame(p);let E=_?.playing||null,O=a(ls[E?"sounds":"music"]);if(c.classList.toggle("hraje",!!E),c.getAttribute("aria-label")!==O)c.setAttribute("aria-label",O);if(f.forEach(({b:X,p:H,bar:Y},j)=>{let ee=E?.piece===j;if(X.getAttribute("aria-pressed")!==String(ee))X.setAttribute("aria-pressed",ee),H.setAttribute("d",ee?"M6 6h12v12H6z":"M7 4.5v15l12-7.5z");Y.style.width=ee?Math.min(100,100*Math.max(0,E.at)/E.length)+"%":0}),E)p=requestAnimationFrame(k)}function B(){let E=l(),O=(H)=>Yt("p",{className:"pozn",textContent:H});if(f=[],!E)return d.replaceChildren();if(!u){let H=Yt("button",{textContent:a(ls.again)});return H.onclick=w,d.replaceChildren(Yt("section",{},O(a(ls[v?"failed":"loading"])),...v?[Yt("div",{className:"rada",style:"margin-top:.6rem"},H)]:[]))}let X=u.VERSIONS[E];f=X.pieces.map((H,Y)=>{let[j,ee]=u.title(H,s()).split(" · "),G=dd("M7 4.5v15l12-7.5z"),z=Yt("i"),J=Yt("button",{className:"skladba"},G,Yt("span",{textContent:r(j)}),...ee?[Yt("small",{textContent:ee})]:[],z);return J.setAttribute("aria-pressed","false"),J.onclick=()=>A(Y),{b:J,bar:z,p:G.firstChild}}),d.replaceChildren(Yt("section",{},Yt("h3",{textContent:a(ls.pieces)}),O(r(X.note[e()])),...hd[t()]?[O(a(hd[t()]))]:[],Yt("div",{className:"skladby"},...f.map((H)=>H.b)),O(a(ls.made)))),k()}function M(){h.textContent=a(ls.music),B(),k()}function x(){P();let E=l();if(i.toggleAttribute("data-skladby",!!E),c.hidden=h.hidden=!E,!E&&R())n("[data-tab=cas]").click();if(M(),E&&R())w()}return document.addEventListener("visibilitychange",()=>{if(document.hidden)P()}),addEventListener("pagehide",P),{words:M,state:x,stop:P,get player(){return _}}}var n_=["Zpět z celé obrazovky","Leave full screen","Vollbild beenden"],i_=2500;function s_(e,t){let n=(o,l,c)=>{let h=Math.max(-c,o-l),d=Math.min(c,o+l);return d-h>0.5*Math.min(c,l)?[(h+d)/2,(d-h)/2]:[0,c]},[i,s]=n(t[0],t[2],e[0]),[r,a]=n(t[1],t[3],e[1]);return[i,r,s,a]}var r_=(e,t,n,i)=>Math.max(t,e/n)/i;function fd({lang:e,cam:t,orb:n,help:i,size:s,covered:r,whole:a,hold:o,again:l}){let c=(U)=>document.querySelector(U),h=document.documentElement,d=c("#scena"),u=c("#cela"),m=Object.assign(document.createElement("button"),{id:"cela-zpet",type:"button",className:"ikona"});m.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>',d.append(m);let v=!1,_=!1,f=null,p=null,R=!1,b=0,w=null,P=0,A=!1,k=null,B=()=>Math.tan(t.fov/2*Math.PI/180),M=new I,x=new I,E=new I,O=new I,X=()=>{t.updateMatrixWorld(),t.matrixWorld.extractBasis(M,x,E)};function H(){let U=d.getBoundingClientRect(),[q,re]=r(U),ge=B(),xe=t.position.distanceTo(n.target);if(X(),f)return{at:new I(...f.at),w:f.w/2*1.05,h:f.h/2*1.05};let _e=n.target.clone().addScaledVector(x,-xe*ge*re),S=[xe*ge*(U.width-q)/U.height,xe*ge*(1-re)];O.set(...a[0]).sub(_e);let fe=xe/Math.max(xe/4,xe-O.dot(E)),[Me,ke]=a[1],[be,We,Z,te]=s_(S,[O.dot(M)*fe,O.dot(x)*fe,(Math.abs(M.x)*Me+Math.abs(M.y)*ke)/2*fe,(Math.abs(x.x)*Me+Math.abs(x.y)*ke)/2*fe]);return{at:_e.addScaledVector(M,be).addScaledVector(x,We),w:Z,h:te}}function Y(U,q){if(X(),q>n.maxDistance)w.mine=n.maxDistance=q;t.far=Math.max(w.far,q+110),n.target.copy(U),t.position.copy(U).addScaledVector(E,q),t.updateProjectionMatrix(),n.update()}function j(){if(!R)return Y(p.at,r_(p.w,p.h,t.aspect,B()));let U=b/Math.min(1,t.aspect);if(Math.abs(U-t.position.distanceTo(n.target))>0.000001*U)Y(n.target.clone(),U)}let ee=()=>{let U=n.enableDamping;n.enableDamping=!1,n.update(),n.enableDamping=U};function G(){if(clearTimeout(P),!v)return;if(A)A=!1,delete h.dataset.klid;P=setTimeout(()=>{A=!0,h.dataset.klid=""},i_)}function z(){if(v||c("dialog[open]"))return;let U=o();ee(),p=H(),R=!1,w={eye:t.position.clone(),at:n.target.clone(),stop:f,notes:U,far:t.far,limit:n.maxDistance,mine:null,looked:!1,focus:document.activeElement,rolled:[...document.querySelectorAll("body *")].filter((re)=>re.scrollTop||re.scrollLeft).map((re)=>[re,re.scrollTop,re.scrollLeft])},v=!0,i.quiet(!0),h.dataset.cela="",s(),m.focus({preventScroll:!0}),G();let q=h.requestFullscreen||h.webkitRequestFullscreen;if(!q||!(document.fullscreenEnabled??document.webkitFullscreenEnabled))return;Promise.resolve().then(()=>q.call(h,{navigationUI:"hide"})).then(()=>{if(_=!!J(),!v&&_)ie()},()=>{})}let J=()=>document.fullscreenElement||document.webkitFullscreenElement,ie=()=>{_=!1,(document.exitFullscreen||document.webkitExitFullscreen).call(document)?.catch?.(()=>{})};function ue(){if(!v)return;if(v=!1,clearTimeout(P),A=!1,delete h.dataset.klid,delete h.dataset.cela,ee(),t.far=w.far,w.mine!==null&&n.maxDistance===w.mine)n.maxDistance=w.limit;if(w.notes(),J())ie();if(f=w.looked?f:w.stop,s(),w.looked)l();else t.position.copy(w.eye),n.target.copy(w.at),n.update();(w.focus?.isConnected&&w.focus!==document.body?w.focus:u).focus({preventScroll:!0});let U=((q)=>()=>{if(!v)for(let[re,ge,xe]of q)re.scrollTop=ge,re.scrollLeft=xe})(w.rolled);U(),addEventListener("resize",U),setTimeout(()=>removeEventListener("resize",U),1000),setTimeout(()=>{if(!v)i.quiet(!1)},500)}u.onclick=z;for(let U of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(U,()=>{if(J())_=v;else if(_)_=!1,ue()});m.addEventListener("pointerdown",()=>{k=A},!0),m.onclick=(U)=>{if(k&&U.detail)return k=null,G();ue()};let we=()=>{if(v&&R)b=t.position.distanceTo(n.target)*Math.min(1,t.aspect)};n.addEventListener("start",()=>{if(f=null,v)R=!0,we()}),n.addEventListener("change",we);let Te=-1,F=-1;d.addEventListener("pointermove",(U)=>{if(U.clientX!==Te||U.clientY!==F){if(Te=U.clientX,F=U.clientY,v)G()}},!0);for(let U of["pointerdown","pointerup","wheel"])d.addEventListener(U,()=>{if(v)setTimeout(G)},{capture:!0,passive:!0});return addEventListener("keydown",(U)=>{let q=U.key.toLowerCase()==="f"&&!U.ctrlKey&&!U.metaKey&&!U.altKey;if(q&&U.repeat)return U.stopImmediatePropagation();if(!v)return;if(G(),U.key==="Escape"||q)U.preventDefault(),ue();U.stopImmediatePropagation()},!0),{get on(){return v},fit:j,enter:z,leave:ue,framed(U,q,re){if(f={at:U,w:q,h:re},v)w.looked=!0,R=!1,p={at:new I(...U),w:q/2*1.05,h:re/2*1.05}},words(){let U=n_[{cs:0,en:1,de:2}[e()]];m.setAttribute("aria-label",U),m.title=U+" (Esc)"}}}var _l=["Líc","Front","Schauseite"],a_={stroj:{h:["Stroj a soukolí","Movement and wheels","Uhrwerk und Räder"],b:[_l,["Líc i stroj","Front and movement","Schauseite und Werk"],["Jen stroj","Movement only","Nur Werk"]]},stroje:{h:["Stroje a soukolí","Works and wheels","Werke und Räder"],b:[_l,["Líc i stroje","Front and works","Schauseite und Werke"],["Jen stroje","Works only","Nur Werke"]]},kola:{h:["Kola za lícem","Wheels behind the front","Räder hinter der Schauseite"],b:[_l,["Líc i kola","Front and wheels","Schauseite und Räder"],["Jen kola","Wheels only","Nur Räder"]]},1881:{h:["Stroje a soukolí","Machines and wheels","Werke und Räder"],b:[["Průčelí","Front","Schauseite"],["Průčelí i stroje","Front and machines","Schauseite und Werke"],["Jen stroje","Machines only","Nur Werke"]]}},o_=["lic","oba","stroj"];function md({lang:e,kind:t,put:n}){let i=(h)=>document.querySelector(h),s=(h,d,...u)=>{let m=Object.assign(document.createElement(h),d);return m.append(...u),m},r=matchMedia("(max-width: 800px) and (min-height: 521px)"),a=s("h3",{id:"ukazat-nadpis"}),o=o_.map((h)=>{let d=s("button",{type:"button"});return d.dataset.ukaz=h,d}),l=s("div",{className:"dily"},...o),c=null;l.setAttribute("role","group"),l.setAttribute("aria-labelledby",a.id),i("#zalozky").after(s("section",{id:"ukazat"},a,l));for(let h of o)h.onclick=()=>{if(h.dataset.ukaz===c)return;if(r.matches)i("#panel-btn").click(),i("#panel-btn").focus();n(h.dataset.ukaz)};return{words(){let h=(u)=>u[{cs:0,en:1,de:2}[e()]].replace(/(^|\s)i /g,"$1i "),d=a_[t];a.textContent=h(d.h),o.forEach((u,m)=>{u.textContent=h(d.b[m])})},light(h,d){c=d?null:h;for(let u of o){let m=String(u.dataset.ukaz===h);if(u.getAttribute("aria-pressed")!==m)u.setAttribute("aria-pressed",m)}}}}function gd(){let e=(a)=>document.querySelector(a),t=matchMedia("(min-width: 801px) and (min-height: 521px)"),n=Object.assign(document.createElement("div"),{id:"police"}),i=["#ukazat","#pohled"].map(e).filter(Boolean).map((a)=>{let o=document.createComment("");return a.before(o),[a,o]}),s=!1,r=()=>{let a=t.matches&&document.body.classList.contains("bez-panelu");if(a!==s)for(let[o,l]of i)if(a)n.append(o);else l.after(o);s=a};e("#vpravo").append(n),r(),t.addEventListener("change",r),new MutationObserver(r).observe(document.body,{attributes:!0,attributeFilter:["class"]})}var cs=new I,pd=new ot;function yl(e,t){let n=new Set;t.updateMatrixWorld();for(let i of e)i.updateMatrixWorld(!0),i.traverse((s)=>{if(!s.isMesh||!s.visible)return;let r=s.geometry.attributes.position,a=Math.max(1,Math.floor(r.count/3000));pd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(s.matrixWorld);for(let o=0;o<r.count;o+=a)if(cs.fromBufferAttribute(r,o).applyMatrix4(pd),Math.abs(cs.x)<1&&Math.abs(cs.y)<1&&Math.abs(cs.z)<1)n.add(Math.floor((cs.x+1)*6)+12*Math.floor((cs.y+1)*6))});return n.size/144}var vd=0.07;var _d={title:["Barokní orloj v olomoucké radnici","The Baroque clock of the Olomouc town hall","Die barocke Uhr am Olmützer Rathaus"],back:["Všechny podoby orloje","All versions of the clock","Alle Fassungen der Uhr"],name1747:["Tereziánský orloj, 1747","The clock under Maria Theresa, 1747","Die Uhr unter Maria Theresia, 1747"],name1811:["Briegelův orloj, 1811","Briegel’s clock, 1811","Briegels Uhr, 1811"],over:["Orloj v olomoucké radnici","The clock of the Olomouc town hall","Die Uhr am Olmützer Rathaus"],states:["Podoba orloje","State of the clock","Zustand der Uhr"],loading:["Načítám model…","Loading the model…","Modell wird geladen…"],failed:["Model se nepodařilo načíst. Zkuste stránku obnovit.","The model could not be loaded. Please reload the page.","Das Modell konnte nicht geladen werden. Bitte die Seite neu laden."],ruler:["Vládce dne","Ruler of the day","Tagesregent"],sunin:["Slunce ve znamení","Sun in the sign of","Sonne im Zeichen"],age:["Stáří Měsíce","Age of the Moon","Mondalter"],controls:["Ovládání","Controls","Steuerung"],close:["Zavřít ovládání","Close the controls","Steuerung schließen"],parts:["Části ovládání","Parts of the controls","Teile der Steuerung"],theme:["Světlý nebo tmavý vzhled","Light or dark appearance","Helles oder dunkles Aussehen"],full:["Celá obrazovka","Full screen","Vollbild"],help:["Nápověda","Help","Hilfe"],tour:["Prohlídka","Tour","Rundgang"],stops:["Zastávky prohlídky","Stops of the tour","Stationen des Rundgangs"],prev:["Předchozí zastávka","Previous stop","Vorige Station"],next:["Další zastávka","Next stop","Nächste Station"],nth:["Zastávka {0} z {1}","Stop {0} of {1}","Station {0} von {1}"],note:["Polohy ručiček jsou dnešní výpočet, ne doklad o chodu původního stroje.","The positions of the hands are computed today; they are no evidence of how the original movement ran.","Die Stellungen der Zeiger sind heute berechnet und kein Beleg für den Gang des ursprünglichen Werks."],tabTime:["Čas","Time","Zeit"],tabModel:["O modelu","About the model","Zum Modell"],shows:["Co orloj právě ukazuje","What the clock shows now","Was die Uhr gerade zeigt"],rHour:["Hodina na astrolábu","Hour on the astrolabe","Stunde am Astrolabium"],rThird1747:["Naposledy odbilo","Last struck","Zuletzt geschlagen"],rThird1811:["Sekundy","Seconds","Sekunden"],rDay:["Den v kalendáři","Day in the calendar","Tag im Kalender"],rMoon:["Fáze Měsíce","Phase of the Moon","Mondphase"],whatis:["Co model ukazuje","What the model shows","Was das Modell zeigt"],moves:["Co se hýbe a co ne","What moves and what does not","Was sich bewegt und was nicht"],moves1:["Ručky, měsíční koule, síť hvězd, kalendář, kotouč vládců dnů a Měsíc v okně se otáčejí tak, jak to popisují prameny nebo jak plyne z dochovaných kusů. Kde se smysl nebo krok nezachoval, je zvolený dnes: kotouč vládců dnů například přeskakuje o půlnoci.","The hands, the Moon ball, the net of stars, the calendar, the disc of the rulers of the days and the Moon in the window turn as the sources describe or as follows from the surviving pieces. Where the sense or the step is not recorded it is a present-day choice: the disc of the rulers, for example, jumps at midnight.","Zeiger, Mondkugel, Sternennetz, Kalender, Scheibe der Tagesregenten und der Mond im Fenster drehen sich so, wie es die Quellen beschreiben oder wie es aus den erhaltenen Stücken folgt. Wo Drehsinn oder Schritt nicht überliefert sind, ist es eine heutige Wahl: Die Scheibe der Regenten springt zum Beispiel um Mitternacht."],moves2:["Figury, andělé a zvonky stojí. Prameny píšou, že se hýbaly, ale ne jak.","The figures, the angels and the bells stand still. The sources say that they moved, but not how.","Figuren, Engel und Glocken stehen still. Die Quellen schreiben, dass sie sich bewegten, aber nicht wie."],later:["Stav v roce 1863","The state in 1863","Der Zustand 1863"],credits:["Autor a použitá díla","Author and works used","Urheber und verwendete Werke"],author:["© 2026–2027 David Knespl. Prameny: Vlastivědné muzeum v Olomouci (dochované kusy a fotografie orloje z roku 1863), popisy z let 1746 a 1813, akvarel J. V. Fischera z roku 1805.","© 2026–2027 David Knespl. Sources: Regional Museum in Olomouc (surviving pieces and the photograph of the clock from 1863), descriptions of 1746 and 1813, a watercolour by J. V. Fischer of 1805.","© 2026–2027 David Knespl. Quellen: Heimatkundliches Museum in Olmütz (erhaltene Stücke und die Fotografie der Uhr von 1863), Beschreibungen von 1746 und 1813, ein Aquarell von J. V. Fischer von 1805."],lib:["Prostor vykresluje knihovna three.js (licence MIT). Písmo na ciferníku vládců dnů je Yfrak od Yannise Haralambouse (licence SIL OFL 1.1).","The scene is drawn by the three.js library (MIT licence). The lettering on the dial of the rulers of the days is Yfrak by Yannis Haralambous (SIL OFL 1.1 licence).","Den Raum zeichnet die Bibliothek three.js (MIT-Lizenz). Die Schrift auf dem Zifferblatt der Tagesregenten ist Yfrak von Yannis Haralambous (Lizenz SIL OFL 1.1)."],hP:["přepne podobu 1747 a 1811","switches between 1747 and 1811","wechselt zwischen 1747 und 1811"],display:["Zobrazení","Display","Anzeige"],aGrille:["Skrýt mříž","Hide railing","Gitter ausblenden"],aGrilleBack:["Zobrazit mříž","Show railing","Gitter einblenden"],aHour:["Hodina za minutu","An hour a minute","Eine Stunde pro Minute"],aStrike:["Na celou hodinu","To the full hour","Zur vollen Stunde"],aMidnight:["Ukázat půlnoc","Show midnight","Mitternacht zeigen"],aDay:["Den za minutu","A day a minute","Ein Tag pro Minute"],aMonth:["O 30 dnů dál","30 days on","30 Tage weiter"],aMoon:["Den za sekundu","A day a second","Ein Tag pro Sekunde"],aWall:["Protější stěna","Opposite wall","Gegenüberliegende Wand"]};var yd=[["Slunce","the Sun","Sonne"],["Měsíc","the Moon","Mond"],["Mars","Mars","Mars"],["Merkur","Mercury","Merkur"],["Jupiter","Jupiter","Jupiter"],["Venuše","Venus","Venus"],["Saturn","Saturn","Saturn"]],xd=[["Beran","Aries","Widder"],["Býk","Taurus","Stier"],["Blíženci","Gemini","Zwillinge"],["Rak","Cancer","Krebs"],["Lev","Leo","Löwe"],["Panna","Virgo","Jungfrau"],["Váhy","Libra","Waage"],["Štír","Scorpio","Skorpion"],["Střelec","Sagittarius","Schütze"],["Kozoroh","Capricorn","Steinbock"],["Vodnář","Aquarius","Wassermann"],["Ryby","Pisces","Fische"]],bd=[["nov","new Moon","Neumond"],["dorůstá","waxing crescent","zunehmende Sichel"],["první čtvrť","first quarter","erstes Viertel"],["dorůstá k úplňku","waxing gibbous","zunehmender Mond"],["úplněk","full Moon","Vollmond"],["ubývá po úplňku","waning gibbous","abnehmender Mond"],["poslední čtvrť","last quarter","letztes Viertel"],["ubývá","waning crescent","abnehmende Sichel"]];var rn=Math.PI/180;var Md=86400000,fn=(e,t)=>(e%t+t)%t,st=(e)=>Math.sin(e*rn),Gs=(e)=>Math.cos(e*rn),hs=(e,t,n,i=0)=>(Date.UTC(2000,t-1,n)+(Date.UTC(e,t-1,n)-Date.UTC(2000,t-1,n))-Date.UTC(2000,0,1))/86400000+i/24,Vs=(e)=>new Date(Date.UTC(2000,0,1)+Math.floor(e)*86400000);var xl=[[/^sd_dno/,"podlaha"],[/^sd_rad_cifernik/,"veznihodiny"],[/^sd_rad_(vezicka|zvonicka|helma|krajka|ochoz|okno_veze|chrlic)/,"vez"],[/^sd_rad_(kram|napis|pilir|bok_kramu|okenice|poprsen|terasa|orel)/,"kram"],[/^sd_rad_(okno|okenka|sklo|vikyr)/,"okno"],[/^sd_rad_(tasky|hreben|uzlabi|vetrak|bedneni|podbiti|zlab)/,"strecha"],[/^sd_rad_/,"radnice"],[/^sd_(stit|svitek|fronton|jehlan|podstavec_|koule_|vaza|krytina_f|lem_stitu|lista_stitu|pas_stitu|pata_stitu|oval_stitu|rimsa_frontonu|telo_rimsy_stitu)/,"stitu"],[/^sd_/,"portal"]],Lb=[[/^mriz_/,"mriz"],...xl,[/^ciselnik_ctvrti/,"ctvrti"],[/^ciselnik_hodiny/,"hodiny"],[/^ciselnik_(udery|vteriny)/,"treti"],[/^rucka_hodin/,"r_hodin"],[/^rucka_ctvrti/,"r_ctvrti"],[/^rucka_(uderu|vterin)|^rucka_naboj_1/,"r_treti"],[/^regenti/,"regenti"],[/^kotouc_dne/,"den"],[/^prsten_/,"prsten"],[/^deska_s_mapou/,"mapa"],[/^pole_stred/,"pole"],[/^rete_(kostra|zaplata|pasek|podlozky|nyty_zezadu)/,"kostra"],[/^rete/,"rete"],[/^rucka_slunecni|^slunce_/,"r_slunce"],[/^mesic_koule/,"mkoule"],[/^rucka_mesicni_(kolo|hridel|pouzdro|deska|kryt_kola)/,"prevod"],[/^rucka_mesicni/,"r_mesic"],[/^naboj_rucek/,"naboj"],[/^kalendar_kruh|^kalendar_ruzice/,"kalendar"],[/^kalendar_/,"kalram"],[/^ukazatel/,"ukazatel"],[/^napis_na_soklu|^ram_napisu/,"napis"],[/^sokl/,"sokl"],[/^andel_/,"andel"],[/^kladivko/,"kladivko"],[/^zvonek/,"zvonek"],[/^oblacek/,"oblacek"],[/^portret/,"portret"],[/^rok_/,"rok"],[/^mesic_kryt/,"kryt"],[/^mesic_tvar/,"lunatvar"],[/^mesic_(kotouc|hvezdy|kolo|naboj|osa|otvor)/,"luna"],[/^mesic_/,"mesram"],[/^busta_Augustus/,"augustus"],[/^busta_Caesar/,"caesar"],[/^busta_podstavec/,"baldachyn"],[/^malba_stena_L/,"stena_L"],[/^malba_stena_P/,"stena_P"],[/^malba_zaklenku_L/,"zaklenek_L"],[/^malba_zaklenku_P/,"zaklenek_P"],[/^malba_vrchol/,"vrchol"],[/^malba_luneta/,"luneta"],[/^malba_dole_L/,"dole_L"],[/^malba_dole_P/,"dole_P"],[/^malba_panel|^ram_panelu/,"panel"],[/^malba_pilire|^medailon_pilire/,"pilire"],[/^tabule_verse/,"verse"],[/^napis_inventores/,"inventores"],[/^svaty_vaclav/,"vaclav"],[/^svaty_jiri|^drak/,"jiri"],[/^dva_kralove|^kral_\d/,"kralove"],[/^utek|^josef/,"utek"],[/^madona/,"madona"],[/^muz_s_ruzencem/,"ruzenec"],[/^muz_s_kladivem/,"kladivo"],[/^trubac/,"trubac"],[/^muz_s_provazem|^provaz/,"provaz"],[/^cimbal/,"cimbal"],[/^adam|^eva/,"adam"],[/^strom_s_hadem/,"strom"],[/^stromek_stredni/,"stromek"],[/^zvire_/,"zvirata"],[/^kral_[abc]|^velbloud|^pohunek/,"kralove"],[/^hvezda/,"hvezda"],[/^mestan_strelec/,"strelec"],[/^lancknecht_L|^palice_L/,"lancknecht"],[/^lancknecht_P|^palice_P/,"lancknecht2"],[/^baldachyn|^trasen_baldachyn/,"baldachyn"],[/^sloupek_(toceny|pata|hlavice)/,"toceny"],[/^sloupek_s_koulemi/,"koule"],[/^konzola_[LP]|^rimsa_konzoly/,"konzola"],[/dvirka|dvere/,"dvirka"],[/^(ram_|lista_[LPs]|linka|pole_|spara|koliky|zaves|vypln_vedle)/,"ram"],[/^(galerie|balustrada|kuzelka|hreben|trasen|krajka|spary|police|lista_pod|oblouky_pod|rimsa_pod|tmavy)/,"galerie"],[/^zvonkohra_pozadi|^stredni_vlys/,"zvonkohra"],[/^(patro_|nahore_|vyklenek_|horni_stena|atika|rimsa_horni)/,"patro"],[/^(osteni|rimsa_osteni|lizena)/,"vyklenek"],[/^zadni_stena/,"zadni"],[/^podlaha/,"podlaha"],[/^namesti/,"namesti"]],Sn={ctvrti:["o",["Ciferník čtvrtí","Ručka ho oběhne jednou za hodinu, ukazuje tedy čtvrti a minuty."],["Dial of the quarters","Its hand goes round once an hour and so shows the quarters and minutes."],["Zifferblatt der Viertelstunden","Der Zeiger umläuft es einmal in der Stunde und zeigt so Viertel und Minuten."]],r_ctvrti:["d",["Ručka čtvrtí","Oběhne ciferník za hodinu. Který z dochovaných kusů patřil na který ciferník, je domněnka."],["Quarter hand","It goes round in an hour. Which surviving hand belonged to which dial is conjecture."],["Viertelstundenzeiger","Er umläuft das Zifferblatt in einer Stunde. Welcher erhaltene Zeiger zu welchem Zifferblatt gehörte, ist eine Vermutung."]],hodiny:["o",["Hodinový ciferník","Dělí se na dvanáct hodin, ručka ho oběhne dvakrát za den."],["Hour dial","It is divided into twelve hours; the hand goes round twice a day."],["Stundenzifferblatt","Es ist in zwölf Stunden geteilt, der Zeiger umläuft es zweimal am Tag."]],r_hodin:["d",["Hodinová ručka","Oběhne ciferník za dvanáct hodin. Který z dochovaných kusů patřil na který ciferník, je domněnka."],["Hour hand","It goes round in twelve hours. Which surviving hand belonged to which dial is conjecture."],["Stundenzeiger","Er umläuft das Zifferblatt in zwölf Stunden. Welcher erhaltene Zeiger zu welchem Zifferblatt gehörte, ist eine Vermutung."]],treti1747:["a",["Ciferník počtu úderů","Ukazoval, kolik hodin naposledy odbilo. Číslice jsou rozestavěné nerovnoměrně jako zářezy na počítacím kole."],["Dial of the strokes","It showed how many hours had last been struck. The numerals are spaced unevenly, like the notches of a count wheel."],["Zifferblatt der Schläge","Es zeigte, wie viele Stunden zuletzt geschlagen wurden. Die Ziffern stehen ungleich weit voneinander, wie die Einschnitte einer Schlossscheibe."]],r_treti1747:["h",["Ručka počtu úderů","Hodinu stojí na číslici a s dalším bitím bleskově přeskočí na následující. Skok popisuje text z roku 1746."],["Hand of the strokes","It stands on a numeral for an hour and jumps to the next one in a flash when the clock strikes. The jump is described in a text of 1746."],["Zeiger der Schläge","Er steht eine Stunde auf einer Ziffer und springt beim nächsten Schlagen blitzschnell weiter. Den Sprung beschreibt ein Text von 1746."]],treti1811:["o",["Sekundový ciferník","Zavedl ho Briegel při opravě roku 1810 až 1811 místo ciferníku počtu úderů."],["Seconds dial","Briegel introduced it during the repair of 1810–1811 in place of the dial of the strokes."],["Sekundenzifferblatt","Briegel führte es bei der Reparatur von 1810–1811 anstelle des Zifferblatts der Schläge ein."]],r_treti1811:["o",["Sekundová ručka","Oběhne ciferník za minutu. Nedochovala se, model má jehlu z fotografie."],["Seconds hand","It goes round in a minute. It has not survived; the model has the needle seen on the photograph."],["Sekundenzeiger","Er umläuft das Zifferblatt in einer Minute. Er ist nicht erhalten, das Modell zeigt die Nadel der Fotografie."]],regenti1747:["a",["Vládci dnů a planetních hodin","V okénku stál vládce dne, půlkruh udával, která planeta vládne které hodině. Znamení jsou podle akvarelu z roku 1805, jejich pořadí je domněnka. Ručka doložená není, proto se půlkruh nehýbe."],["Rulers of the days and planetary hours","The window showed the ruler of the day, the half circle which planet ruled which hour. The signs follow a watercolour of 1805, their order is conjecture. No hand is documented, so the half circle does not move."],["Regenten der Tage und Planetenstunden","Im Fenster stand der Tagesregent, der Halbkreis gab an, welcher Planet welche Stunde regiert. Die Zeichen folgen einem Aquarell von 1805, ihre Reihenfolge ist eine Vermutung. Ein Zeiger ist nicht belegt, daher bewegt sich der Halbkreis nicht."]],regenti1811:["o",["Vládci dnů","Zjednodušený ciferník po Briegelově opravě: devět polí se znameními sedmi planet. Jak se na něm četlo, prameny nepíšou, proto stojí. Písmo nápisu je kreslené nově."],["Rulers of the days","The simplified dial after Briegel’s repair: nine fields with the signs of the seven planets. The sources do not say how it was read, so it stands still. The lettering is newly drawn."],["Tagesregenten","Das vereinfachte Zifferblatt nach Briegels Reparatur: neun Felder mit den Zeichen der sieben Planeten. Wie man es las, sagen die Quellen nicht, daher steht es still. Die Schrift ist neu gezeichnet."]],den:["m",["Vládce dne","Kotouč se sedmi obrazy se každý den pootočí o sedminu: v neděli Slunce, pak Měsíc, Mars, Merkur, Jupiter, Venuše a v sobotu Saturn."],["Ruler of the day","The disc with seven pictures turns by one seventh every day: the Sun on Sunday, then the Moon, Mars, Mercury, Jupiter, Venus, and Saturn on Saturday."],["Tagesregent","Die Scheibe mit sieben Bildern dreht sich täglich um ein Siebentel: am Sonntag die Sonne, dann Mond, Mars, Merkur, Jupiter, Venus und am Samstag Saturn."]],prsten:["o",["Prstenec 24 hodin","Konec sluneční ručky na něm ukazuje hodinu dne i noci."],["Ring of 24 hours","The end of the Sun hand shows the hour of day and night on it."],["Ring der 24 Stunden","Das Ende des Sonnenzeigers zeigt darauf die Stunde von Tag und Nacht."]],mapa:["h",["Deska astrolábu s mapou Země","Nehybná deska pod sítí s mapou Země a čarami pro šířku Olomouce. Kotouče astrolábu navrhl roku 1574 Paul Fabricius."],["Plate of the astrolabe with a map of the Earth","The fixed plate under the net, with a map of the Earth and lines for the latitude of Olomouc. The discs of the astrolabe were designed by Paul Fabricius in 1574."],["Astrolabscheibe mit Erdkarte","Die feste Scheibe unter dem Netz mit einer Erdkarte und Linien für die Breite von Olmütz. Die Scheiben des Astrolabiums entwarf Paul Fabricius 1574."]],rete:["d",["Rete, síť hvězd","Ukazuje polohu zvěrokruhu a jasných hvězd nad Olomoucí, otočí se jednou za hvězdný den. Měděná síť z roku 1574 se dochovala."],["Rete, the net of stars","It shows the position of the zodiac and the bright stars over Olomouc and turns once in a sidereal day. The copper net of 1574 has survived."],["Rete, das Sternennetz","Es zeigt die Stellung von Tierkreis und hellen Sternen über Olmütz und dreht sich einmal am Sterntag. Das kupferne Netz von 1574 ist erhalten."]],r_slunce:["d",["Sluneční ručka","Oběhne za den, ukazuje hodinu a polohu Slunce ve zvěrokruhu. Ručka je z černého železa, zlacené je jen Slunce. Jeho poškozená místa jsou doplněná, hloubka reliéfu je odhad."],["Sun hand","It goes round in a day and shows the hour and the place of the Sun in the zodiac. The hand is of black iron, only the Sun is gilded. Its damaged parts are made good, and the depth of the relief is an estimate."],["Sonnenzeiger","Er läuft an einem Tag um und zeigt die Stunde und den Ort der Sonne im Tierkreis. Der Zeiger ist aus schwarzem Eisen, nur die Sonne ist vergoldet. Ihre beschädigten Stellen sind ergänzt, die Tiefe des Reliefs ist geschätzt."]],r_mesic:["d",["Měsíční ručka","Ukazuje polohu Měsíce, za Sluncem se denně opozdí asi o 50 minut. Je z černého železa, původní povrch ramene neznáme."],["Moon hand","It shows the place of the Moon and falls behind the Sun by some 50 minutes a day. It is of black iron; the original surface of the arm is not known."],["Mondzeiger","Er zeigt den Ort des Mondes und bleibt täglich etwa 50 Minuten hinter der Sonne zurück. Er ist aus schwarzem Eisen, die ursprüngliche Oberfläche des Arms kennen wir nicht."]],mkoule:["d",["Měsíční koule","Ukazuje fázi: o úplňku je vpředu zlacená polovina s tváří, o novu černá s hvězdami. Otáčí se kolem ručky, jednou od novu k novu. Hůř dochovaná polovina tváře je doplněná souměrně. Hloubka reliéfu je odhad, počet hvězd domněnka."],["Moon ball","It shows the phase: at full Moon the gilded half with the face is in front, at new Moon the black one with stars. It turns about the hand once from new Moon to new Moon. The less well preserved half of the face is completed by symmetry. The depth of the relief is an estimate, the number of stars conjecture."],["Mondkugel","Sie zeigt die Phase: Bei Vollmond steht die vergoldete Hälfte mit dem Gesicht vorn, bei Neumond die schwarze mit Sternen. Sie dreht sich um den Zeiger, einmal von Neumond zu Neumond. Die schlechter erhaltene Hälfte des Gesichts ist symmetrisch ergänzt. Die Tiefe des Reliefs ist geschätzt, die Zahl der Sterne eine Vermutung."]],prevod:["d",["Převod měsíční koule","V pouzdře je kolo se 30 zuby. Odvaluje se po 30 kolíčcích sluneční ručky a hřídelí otáčí koulí. Hloubky dílů jsou domněnka."],["Gear of the Moon ball","In the case is a wheel of 30 teeth. It rolls on the 30 pins of the Sun hand and turns the ball by a shaft. The depths of the parts are conjecture."],["Getriebe der Mondkugel","Im Gehäuse sitzt ein Rad mit 30 Zähnen. Es rollt auf den 30 Stiften des Sonnenzeigers ab und dreht über eine Welle die Kugel. Die Tiefen der Teile sind eine Vermutung."]],kostra:["d",["Kostra rete","Železná obruč s rameny drží čtyři díly sítě pohromadě. Zepředu prosvítá jen u středu a ve dvou okénkách zvířetníku."],["Frame of the rete","An iron hoop with arms holds the four parts of the net together. From the front it shows only near the centre and in two openings of the zodiac."],["Gerüst der Rete","Ein Eisenreif mit Armen hält die vier Teile des Netzes zusammen. Von vorn sieht man ihn nur nahe der Mitte und in zwei Öffnungen des Tierkreises."]],naboj:["h",["Osa ručiček","Na trubce sedí síť hvězd, na ose uvnitř se otáčejí ručky Slunce a Měsíce."],["Axis of the hands","The net of stars sits on a tube; the hands of the Sun and the Moon turn on the axis inside."],["Achse der Zeiger","Auf einem Rohr sitzt das Sternennetz, auf der Achse darin drehen sich Sonnen- und Mondzeiger."]],pole1747:["a",["Střední pole","Malovaná deska kolem astrolábu."],["Central field","The painted board around the astrolabe."],["Mittelfeld","Die bemalte Tafel um das Astrolabium."]],pole1811:["a",["Střední pole s větry","Malovaná deska kolem astrolábu, v rozích čtyři větry. Jejich hlavy vytvořil generativní model podle dobových map."],["Central field with the winds","The painted board around the astrolabe with four winds in the corners. Their heads were made by a generative model after maps of the period."],["Mittelfeld mit den Winden","Die bemalte Tafel um das Astrolabium mit vier Winden in den Ecken. Ihre Köpfe schuf ein generatives Modell nach Karten der Zeit."]],kalendar:["d",["Kalendářní kotouč","Dřevěný kotouč se dny, svátky a stoletou tabulkou od roku 1746 se otočí jednou za rok. Den ukazuje okřídlená postava vlevo."],["Calendar disc","The wooden disc with days, feasts and a hundred-year table from 1746 turns once a year. The winged figure on the left points to the day."],["Kalenderscheibe","Die Holzscheibe mit Tagen, Festen und einer hundertjährigen Tafel ab 1746 dreht sich einmal im Jahr. Den Tag zeigt die geflügelte Figur links."]],kalram:["o",["Rám kalendáře","Pevná deska a obruč kolem otočného kotouče."],["Frame of the calendar","The fixed board and hoop around the turning disc."],["Rahmen des Kalenders","Feste Tafel und Reif um die drehbare Scheibe."]],ukazatel:["p",["Ukazatel kalendáře","Okřídlená postava ukazuje na kotouči dnešní den. Popis z roku 1746 ji nazývá andělem, kresba z roku 1832 má dvě tváře jako Janus."],["Calendar pointer","The winged figure points to the day on the disc. The description of 1746 calls it an angel; a drawing of 1832 gives it two faces, like Janus."],["Kalenderweiser","Die geflügelte Figur zeigt auf der Scheibe den Tag. Die Beschreibung von 1746 nennt sie einen Engel, eine Zeichnung von 1832 gibt ihr zwei Gesichter wie Janus."]],napis:["h",["Nápis na soklu","Znění je z pramenů, písmo a rozvržení jsou kreslené nově."],["Inscription on the plinth","The wording comes from the sources; the lettering and layout are newly drawn."],["Inschrift am Sockel","Der Wortlaut stammt aus den Quellen, Schrift und Aufteilung sind neu gezeichnet."]],mriz:["o",["Mříž před výklenkem","Svislé tyče s hroty a jedním příčníkem. Jestli byla v této době stejná, nevíme."],["Railing in front of the niche","Upright bars with spear points and one cross rail. Whether it was the same at this time is not known."],["Gitter vor der Nische","Senkrechte Stäbe mit Spitzen und einer Querstange. Ob es damals gleich aussah, wissen wir nicht."]],sokl:["o",["Sokl","Nese kalendář a celou dřevěnou stěnu orloje."],["Plinth","It carries the calendar and the whole wooden front of the clock."],["Sockel","Er trägt den Kalender und die ganze hölzerne Schauwand."]],andel:["k",["Anděl zvonkohry","Jeden ze šestnácti řezaných andělů. Když hrála zvonkohra, zvedali kladívka a zdálo se, že hrají oni. Táhlo k paži je v modelu, pohyb ne. Místo na líci je u většiny andělů domněnka."],["Angel of the carillon","One of sixteen carved angels. While the carillon played they moved their mallets and seemed to be the players. The model has the pull of the arm but not the movement. For most angels the place on the front is conjecture."],["Engel des Glockenspiels","Einer von sechzehn geschnitzten Engeln. Spielte das Glockenspiel, bewegten sie ihre Hämmer und schienen selbst zu spielen. Der Zug am Arm ist im Modell, die Bewegung nicht. Bei den meisten Engeln ist der Platz eine Vermutung."]],kladivko:["k",["Kladívko anděla","Železné kladívko, kterým anděl naoko bil na zvonek."],["The angel’s mallet","The iron mallet with which the angel made as if to strike the bell."],["Hammer des Engels","Der eiserne Hammer, mit dem der Engel zum Schein auf die Glocke schlug."]],zvonek1747:["o",["Zvonek u anděla","Podle popisů jen dřevěná miska. Melodii hrálo šestnáct skutečných zvonků, které byly schované za stěnou."],["Bell beside an angel","According to the descriptions only a wooden bowl. The melody was played by sixteen real bells hidden behind the wall."],["Glocke beim Engel","Nach den Beschreibungen nur eine hölzerne Schale. Die Melodie spielten sechzehn echte Glocken, die hinter der Wand verborgen waren."]],zvonek1811:["o",["Zvonek u anděla","Podle popisů jen dřevěná miska. Melodii hrály skutečné zvonky schované za stěnou, při Briegelově opravě jich přibylo jedenáct nových."],["Bell beside an angel","According to the descriptions only a wooden bowl. The melody was played by real bells hidden behind the wall; eleven new ones came with Briegel’s repair."],["Glocke beim Engel","Nach den Beschreibungen nur eine hölzerne Schale. Die Melodie spielten echte Glocken hinter der Wand, bei Briegels Reparatur kamen elf neue hinzu."]],oblacek:["k",["Obláček","Řezaný oblak, který patřil k andělům zvonkohry. Jeho místo na líci je domněnka."],["Small cloud","A carved cloud belonging to the angels of the carillon. Its place on the front is conjecture."],["Wölkchen","Eine geschnitzte Wolke, die zu den Engeln des Glockenspiels gehörte. Ihr Platz ist eine Vermutung."]],zvonkohra:["o",["Pole zvonkohry","Stěna, před kterou visí andělé se zvonky."],["Field of the carillon","The wall before which the angels and their bells hang."],["Feld des Glockenspiels","Die Wand, vor der die Engel mit ihren Glocken hängen."]],vaclav:["s",["Svatý Václav","Podle popisu z roku 1746 otáčel hlavou s každým kyvem kyvadla. Převod popsaný není, proto v modelu stojí."],["Saint Wenceslas","According to the description of 1746 he turned his head with every swing of the pendulum. The linkage is not described, so he stands still in the model."],["Heiliger Wenzel","Nach der Beschreibung von 1746 drehte er den Kopf mit jedem Schwung des Pendels. Die Übertragung ist nicht beschrieben, daher steht er im Modell still."]],jiri:["s",["Svatý Jiří s drakem","Zápas svatého Jiří s drakem stál nad svatým Václavem. Z barokního kusu známe jen námět a barvy, tvar je volně převzatý z řezby Bernharda Hoetgera z roku 1898."],["Saint George and the dragon","The fight of Saint George with the dragon stood above Saint Wenceslas. Of the Baroque piece only the subject and the colours are known; the shape is freely adapted from a carving by Bernhard Hoetger of 1898."],["Heiliger Georg mit dem Drachen","Der Kampf des heiligen Georg mit dem Drachen stand über dem heiligen Wenzel. Vom barocken Stück kennen wir nur Thema und Farben, die Form ist frei nach einer Schnitzerei von Bernhard Hoetger aus dem Jahr 1898."]],kralove1747:["s",["Tři králové","Skupina vyjížděla, když hrály varhany. Jak byla poháněná, prameny nepíšou, proto v modelu stojí."],["The Three Kings","The group came out while the organ played. The sources do not say how it was driven, so it stands still in the model."],["Die Heiligen Drei Könige","Die Gruppe erschien, während die Orgel spielte. Wie sie angetrieben wurde, sagen die Quellen nicht, daher steht sie im Modell still."]],utek:["s",["Útěk do Egypta","Marie na oslu a Josef, skupina nad Třemi králi. Vyjížděla, když hrály varhany."],["Flight into Egypt","Mary on the donkey and Joseph, the group above the Three Kings. It came out while the organ played."],["Flucht nach Ägypten","Maria auf dem Esel und Josef, die Gruppe über den Drei Königen. Sie erschien, während die Orgel spielte."]],madona1747:["p",["Trůnící Madona","Je jen na akvarelu z roku 1805, popis z roku 1746 ji nejmenuje."],["Enthroned Madonna","She appears only on the watercolour of 1805; the description of 1746 does not name her."],["Thronende Madonna","Sie ist nur auf dem Aquarell von 1805 zu sehen, die Beschreibung von 1746 nennt sie nicht."]],ruzenec:["s",["Muž s růžencem","Na dvanácti zrnech odpočítával hodiny a zvedal ukazovák."],["Man with a rosary","He counted the hours on twelve beads and raised his forefinger."],["Mann mit dem Rosenkranz","Er zählte die Stunden an zwölf Perlen und hob den Zeigefinger."]],kladivo:["s",["Muž s kladivem","Odbíjel hodiny."],["Man with a hammer","He struck the hours."],["Mann mit dem Hammer","Er schlug die Stunden."]],provaz:["s",["Muž s provazem","Zvonil na hodinový zvonek."],["Man with a rope","He rang the hour bell."],["Mann mit dem Seil","Er läutete die Stundenglocke."]],trubac:["s",["Trubač","Podle popisu troubil melodii."],["Trumpeter","According to the description he blew a tune."],["Trompeter","Nach der Beschreibung blies er eine Melodie."]],cimbal:["o",["Cimbál","Zvonek, na který bily horní figury."],["Bell","The bell struck by the upper figures."],["Glocke","Die Glocke, die von den oberen Figuren angeschlagen wurde."]],adam:["s",["Adam a Eva","Nové figury z roku 1811, stály pod rajským stromem. Oděv z listí je volba modelu."],["Adam and Eve","New figures of 1811 standing under the tree of Paradise. The clothing of leaves is a choice of the model."],["Adam und Eva","Neue Figuren von 1811 unter dem Paradiesbaum. Die Kleidung aus Laub ist eine Wahl des Modells."]],strom:["o",["Rajský strom s hadem","Podle zprávy z roku 1813 se had na stromě ovíjel s každou sekundou. Jak to stroj dělal, nevíme, proto se v modelu nehýbe."],["Tree of Paradise with the snake","According to a report of 1813 the snake wound round the tree with every second. We do not know how the movement did it, so it stays still in the model."],["Paradiesbaum mit der Schlange","Nach einem Bericht von 1813 wand sich die Schlange mit jeder Sekunde um den Baum. Wie das Werk das tat, wissen wir nicht, daher ruht sie im Modell."]],stromek:["o",["Stromek","Zeleň v prostřední nice, je vidět na fotografii."],["Small tree","Greenery in the middle niche, seen on the photograph."],["Bäumchen","Grün in der mittleren Nische, auf der Fotografie zu sehen."]],zvirata:["s",["Zvířata v ráji","Zpráva z roku 1813 jmenuje mimo jiné slona, lva, jelena a jednorožce."],["Animals in Paradise","The report of 1813 names an elephant, a lion, a stag and a unicorn, among others."],["Tiere im Paradies","Der Bericht von 1813 nennt unter anderem Elefant, Löwe, Hirsch und Einhorn."]],kralove1811:["s",["Tři králové s průvodem","Přicházeli se poklonit dítěti. Kolik postav průvod měl a kudy šel, prameny nepíšou, proto v modelu stojí."],["The Three Kings and their train","They came to worship the Child. The sources do not say how many figures there were or where they passed, so they stand still in the model."],["Die Heiligen Drei Könige mit Gefolge","Sie kamen, um das Kind anzubeten. Wie viele Figuren es waren und wo sie gingen, sagen die Quellen nicht, daher stehen sie im Modell still."]],madona1811:["p",["Madona s dítětem","Sedící žena s dítětem je na fotografii z roku 1863. Že jde o Madonu, je výklad."],["Madonna and Child","A seated woman with a child is on the photograph of 1863. That she is the Madonna is an interpretation."],["Madonna mit Kind","Eine sitzende Frau mit Kind ist auf der Fotografie von 1863 zu sehen. Dass es die Madonna ist, ist eine Deutung."]],hvezda:["h",["Hvězda","Hvězda nad průvodem Tří králů."],["Star","The star above the train of the Three Kings."],["Stern","Der Stern über dem Zug der Heiligen Drei Könige."]],strelec:["s",["Olomoucký měšťan","Podle zprávy z roku 1813 pochodovali nahoře ozbrojení měšťané. Místo i pohyb jsou domněnka, proto v modelu stojí."],["A burgher of Olomouc","According to the report of 1813 armed burghers marched at the top. The place and the movement are conjecture, so he stands still in the model."],["Olmützer Bürger","Nach dem Bericht von 1813 marschierten oben bewaffnete Bürger. Platz und Bewegung sind eine Vermutung, daher steht er im Modell still."]],lancknecht:["k",["Lancknecht","Figurka, která odbíjela čas na cimbál nad sebou. Kladivo v ruce je domněnka."],["Lansquenet","A figure that struck the time on the bell above. The hammer in his hand is conjecture."],["Landsknecht","Eine Figur, die die Zeit an der Glocke darüber schlug. Der Hammer in der Hand ist eine Vermutung."]],lancknecht2:["h",["Druhý lancknecht","Na fotografii z roku 1863 stojí dva, dochoval se jeden. Tento je jeho zrcadlová kopie."],["Second lansquenet","There are two on the photograph of 1863, one has survived. This is its mirror copy."],["Zweiter Landsknecht","Auf der Fotografie von 1863 stehen zwei, erhalten ist einer. Dieser ist seine gespiegelte Kopie."]],portret1747:["m",["Marie Terezie","Portrét panovnice, za které se orloj roku 1746 přestavěl."],["Maria Theresa","Portrait of the sovereign under whom the clock was rebuilt in 1746."],["Maria Theresia","Bildnis der Herrscherin, unter der die Uhr 1746 umgebaut wurde."]],portret1811:["m",["Císař František I.","Portrét nahradil roku 1811 Marii Terezii."],["Emperor Francis I","In 1811 this portrait replaced that of Maria Theresa."],["Kaiser Franz I.","Das Bildnis ersetzte 1811 jenes Maria Theresias."]],rok:["d",["Letopočet 1746","Rok tereziánské přestavby."],["The year 1746","The year of the rebuilding under Maria Theresa."],["Jahreszahl 1746","Das Jahr des Umbaus unter Maria Theresia."]],luna:["d",["Měsíční okno","Za krytem se otáčí kotouč se dvěma tvářemi Měsíce a ukazuje jeho fázi. Celou otočku udělá za dvě lunace. Kotouč i jeho kolo o 235 zubech se dochovaly."],["Moon window","Behind the cover a disc with two faces of the Moon turns and shows its phase. A full turn takes two lunations. The disc and its wheel of 235 teeth have survived."],["Mondfenster","Hinter der Blende dreht sich eine Scheibe mit zwei Mondgesichtern und zeigt die Phase. Eine volle Umdrehung dauert zwei Mondumläufe. Die Scheibe und ihr Rad mit 235 Zähnen sind erhalten."]],lunatvar:["d",["Tvář Měsíce","Kotouč nese dvě různé tváře, v okně se střídají po jedné lunaci. Rysy jsou odměřené na fotografiích rubu. Že líc vypadal stejně a která tvář byla v daný den vidět, je domněnka."],["Face of the Moon","The disc carries two different faces, which take turns in the window from one lunation to the next. The features are measured on photographs of the back. That the front looked the same, and which face was seen on a given day, is conjecture."],["Mondgesicht","Die Scheibe trägt zwei verschiedene Gesichter, die sich im Fenster von einem Mondumlauf zum nächsten abwechseln. Die Züge sind auf Fotografien der Rückseite gemessen. Dass die Vorderseite gleich aussah und welches Gesicht an einem bestimmten Tag zu sehen war, ist eine Vermutung."]],kryt:["m",["Kryt měsíčního okna s Lunou","Oblouky krytu zakrývají přibývající a ubývající Měsíc. Kryt se nedochoval, tvar je podle akvarelu z roku 1805, kresby z roku 1832 a fotografie z roku 1863. Olejomalba podle Handkeho je dohad: dřevěné části orloje roku 1746 přemaloval olejem, Lunu ale nejmenuje. Na předlohách je Luna polonahá a kotouče za ní jsou světlé a leží o něco níž. Látka přes prsa, tmavá barva kotoučů a jejich poloha jsou domněnka."],["Cover of the Moon window with Luna","The curves of the cover hide the waxing and waning Moon. The cover has not survived; its shape follows a watercolour of 1805, a drawing of 1832 and a photograph of 1863. The oil painting after Handke is a guess: in 1746 he repainted the wooden parts of the clock in oil, but he does not mention Luna. In the originals Luna is half-naked, and the discs behind her are light and sit slightly lower. The cloth across her breast, the dark colour of the discs and their position are conjecture."],["Blende des Mondfensters mit Luna","Die Bögen der Blende verdecken den zu- und abnehmenden Mond. Die Blende ist nicht erhalten, ihre Form folgt einem Aquarell von 1805, einer Zeichnung von 1832 und einer Fotografie von 1863. Das Ölbild nach Handke ist eine Annahme: Er übermalte 1746 die hölzernen Teile der Uhr mit Öl, nennt Luna aber nicht. In den Vorlagen ist Luna halb nackt, die Scheiben hinter ihr sind hell und liegen etwas tiefer. Das Tuch über der Brust, die dunkle Farbe der Scheiben und ihre Lage sind Vermutung."]],mesram:["o",["Rám měsíčního okna","Oblouk s ostěním kolem kotouče Měsíce."],["Frame of the Moon window","The arch and reveal around the disc of the Moon."],["Rahmen des Mondfensters","Bogen und Laibung um die Mondscheibe."]],augustus:["k",["Císař Augustus","Busta na levém baldachýnu. Špička nosu je v modelu doplněná, dnes je uražená."],["Emperor Augustus","The bust on the left canopy. The tip of the nose, now broken off, is restored in the model."],["Kaiser Augustus","Die Büste auf dem linken Baldachin. Die heute abgeschlagene Nasenspitze ist im Modell ergänzt."]],caesar:["k",["Julius Caesar","Busta na pravém baldachýnu."],["Julius Caesar","The bust on the right canopy."],["Julius Caesar","Die Büste auf dem rechten Baldachin."]],stena_L:["m",["Levá stěna: Svobodná umění","Shora Gramatika, Aritmetika, Mechanika a Astronomie. Malby Jana Kryštofa Handkeho z roku 1746 se nedochovaly, model vychází z jeho barevných skic. Děti u Mechaniky mají proti skice kolem boků látku."],["Left wall: the Liberal Arts","From the top Grammar, Arithmetic, Mechanics and Astronomy. Jan Kryštof Handke’s paintings of 1746 have not survived; the model follows his coloured sketches. Unlike in the sketch, the children beside Mechanics wear loincloths."],["Linke Wand: die Freien Künste","Von oben Grammatik, Arithmetik, Mechanik und Astronomie. Jan Kryštof Handkes Malereien von 1746 sind nicht erhalten, das Modell folgt seinen farbigen Skizzen. Anders als in der Skizze tragen die Kinder bei der Mechanik ein Tuch um die Hüften."]],stena_P:["m",["Pravá stěna: Svobodná umění","Shora Dialektika, Hudba, Geometrie a Píle. Malby Jana Kryštofa Handkeho z roku 1746 se nedochovaly, model vychází z jeho barevných skic. Děti u Hudby mají proti skice kolem boků látku."],["Right wall: the Liberal Arts","From the top Dialectic, Music, Geometry and Diligence. Jan Kryštof Handke’s paintings of 1746 have not survived; the model follows his coloured sketches. Unlike in the sketch, the children beside Music wear loincloths."],["Rechte Wand: die Freien Künste","Von oben Dialektik, Musik, Geometrie und Fleiß. Jan Kryštof Handkes Malereien von 1746 sind nicht erhalten, das Modell folgt seinen farbigen Skizzen. Anders als in der Skizze tragen die Kinder bei der Musik ein Tuch um die Hüften."]],zaklenek_L:["m",["Matematik","Malba v náběhu klenby podle Handkeho skici. Místo je domněnka."],["Mathematician","Painting at the springing of the vault after Handke’s sketch. The place is conjecture."],["Mathematiker","Malerei am Gewölbeansatz nach Handkes Skizze. Der Platz ist eine Vermutung."]],zaklenek_P:["m",["Astronom","Malba v náběhu klenby podle Handkeho skici. Místo je domněnka."],["Astronomer","Painting at the springing of the vault after Handke’s sketch. The place is conjecture."],["Astronom","Malerei am Gewölbeansatz nach Handkes Skizze. Der Platz ist eine Vermutung."]],vrchol:["m",["Vrchol klenby","Apollo, Múza a Pegas."],["Crown of the vault","Apollo, a Muse and Pegasus."],["Gewölbescheitel","Apollo, eine Muse und Pegasus."]],luneta:["m",["Lunetová malba","Hvězdáři nad měsíčním oknem."],["Painting in the lunette","Astronomers above the Moon window."],["Lünettenbild","Sternkundige über dem Mondfenster."]],dole_L1747:["m",["Malíř","Postava vlevo dole vedle kalendáře."],["Painter","The figure at the lower left beside the calendar."],["Maler","Die Figur links unten neben dem Kalender."]],dole_L1811:["m",["Johann Martin Briegel","Hodinář, který orloj v letech 1810 až 1811 opravil. Skutečnou tvář neznáme."],["Johann Martin Briegel","The clockmaker who repaired the clock in 1810–1811. His real face is unknown."],["Johann Martin Briegel","Der Uhrmacher, der die Uhr 1810–1811 reparierte. Sein wirkliches Gesicht kennen wir nicht."]],dole_P:["m",["Hodinář Hans Pohl","V 70. letech 16. století postavil nový stroj orloje. Skutečnou tvář neznáme."],["The clockmaker Hans Pohl","He built a new movement for the clock in the 1570s. His real face is unknown."],["Der Uhrmacher Hans Pohl","Er baute in den 1570er Jahren ein neues Uhrwerk. Sein wirkliches Gesicht kennen wir nicht."]],panel:["m",["Malba za balustrádou","Polopostavy v panelu za kuželkami."],["Painting behind the balustrade","Half-length figures in the panel behind the balusters."],["Malerei hinter der Balustrade","Halbfiguren im Feld hinter den Balustern."]],pilire:["a",["Malba na pilíři","Malované pilíře a medailony po stranách výklenku."],["Painting on the pillar","Painted pillars and medallions at the sides of the niche."],["Malerei am Pfeiler","Bemalte Pfeiler und Medaillons an den Seiten der Nische."]],verse:["a",["Tabule s verši","Nápisová tabule ze stavu po Briegelově opravě. Písmo je kreslené nově."],["Board with verses","An inscription board from the time after Briegel’s repair. The lettering is newly drawn."],["Tafel mit Versen","Eine Schrifttafel aus der Zeit nach Briegels Reparatur. Die Schrift ist neu gezeichnet."]],inventores:["a",["Strabo a Ptolemaios","Latinský nápis je uvádí jako vynálezce astronomie."],["Strabo and Ptolemy","The Latin inscription calls them the inventors of astronomy."],["Strabo und Ptolemäus","Die lateinische Inschrift nennt sie die Erfinder der Astronomie."]],baldachyn:["o",["Baldachýn","Mušlový baldachýn nad horními figurami, nahoře stojí busta."],["Canopy","The shell canopy above the upper figures, with a bust on top."],["Baldachin","Muschelbaldachin über den oberen Figuren, darauf eine Büste."]],toceny:["o",["Točený sloupek","Po stranách ciferníkového patra."],["Twisted column","At the sides of the dial storey."],["Gedrehte Säule","An den Seiten des Zifferblattgeschosses."]],koule:["o",["Sloupek s koulemi","Pilířek mezi poli s řadami bílých koulí."],["Post with balls","A small post between the fields with rows of white balls."],["Pfosten mit Kugeln","Kleiner Pfeiler zwischen den Feldern mit Reihen weißer Kugeln."]],konzola:["o",["Konzola","Řezaná konzola vedle kalendáře nese ciferníkové patro."],["Bracket","The carved bracket beside the calendar carries the dial storey."],["Konsole","Die geschnitzte Konsole neben dem Kalender trägt das Zifferblattgeschoss."]],dvirka:["o",["Dvířka v galerii","Jak se otevírala a co se za nimi dělo, prameny nepíšou, proto jsou v modelu zavřená."],["Doors in the gallery","The sources do not say how they opened or what happened behind them, so they stay closed in the model."],["Türchen in der Galerie","Wie sie sich öffneten und was dahinter geschah, sagen die Quellen nicht, daher bleiben sie im Modell geschlossen."]],ram:["o",["Rám ciferníkového patra","Pevný střed a dvě křídla na závěsech, za kterými byl přístup ke stroji."],["Frame of the dial storey","A fixed centre and two hinged wings that gave access to the movement."],["Rahmen des Zifferblattgeschosses","Feste Mitte und zwei Flügel an Scharnieren, die den Zugang zum Uhrwerk öffneten."]],galerie:["o",["Galerie","Vyklenutý balkon s vyřezávaným lemem, na kterém stály figury."],["Gallery","A curved balcony with a carved edge on which the figures stood."],["Galerie","Geschwungener Balkon mit geschnitztem Rand, auf dem die Figuren standen."]],patro:["o",["Stěna figurálního patra","Dřevěná stěna s nikami pro figury."],["Wall of the figure storey","The wooden wall with niches for the figures."],["Wand des Figurengeschosses","Die hölzerne Wand mit Nischen für die Figuren."]],portal:["t",["Portál výklenku","Pilíře, oblouk a římsa kolem výklenku."],["Portal of the niche","The piers, arch and cornice around the niche."],["Portal der Nische","Pfeiler, Bogen und Gesims um die Nische."]],stitu:["t",["Štít portálu","Zděný štít s oválem nad výklenkem."],["Gable of the portal","The masonry gable with an oval above the niche."],["Giebel des Portals","Der gemauerte Giebel mit einem Oval über der Nische."]],vez:["t",["Radniční věž a zvonička","Věž stojí vlevo od výklenku, vížka na bloku za štítem."],["Town hall tower and bell turret","The tower stands to the left of the niche, the turret on the block behind the gable."],["Rathausturm und Glockentürmchen","Der Turm steht links von der Nische, das Türmchen auf dem Block hinter dem Giebel."]],veznihodiny:["t",["Věžní hodiny","Ciferník na radniční věži, k orloji nepatří."],["Tower clock","A dial on the town hall tower; it does not belong to the astronomical clock."],["Turmuhr","Ein Zifferblatt am Rathausturm, es gehört nicht zur Kunstuhr."]],kram:["t",["Krámky","Řada obchodů s terasou před přízemím radnice. Vývěsky a zboží jsou jen kulisa."],["Shops","A row of shops with a terrace in front of the ground floor of the town hall. Signs and goods are only a backdrop."],["Läden","Eine Reihe von Läden mit Terrasse vor dem Erdgeschoss des Rathauses. Schilder und Waren sind nur Kulisse."]],okno:["t",["Okno radnice","Nad krámky jsou dvě řady oken."],["Window of the town hall","Above the shops are two rows of windows."],["Fenster des Rathauses","Über den Läden liegen zwei Fensterreihen."]],strecha:["t",["Střecha radnice","Za štítem portálu je nízká, výš začíná blok s vlastním štítem."],["Roof of the town hall","Behind the gable of the portal it is low; higher up begins a block with a gable of its own."],["Dach des Rathauses","Hinter dem Giebel des Portals ist es niedrig, darüber beginnt ein Block mit eigenem Giebel."]],vyklenek:["o",["Výklenek orloje","Výklenek ve zdi radnice pochází nejpozději z poloviny 15. století. Stály v něm všechny podoby orloje."],["The niche of the clock","The niche in the town hall wall dates from the middle of the 15th century at the latest. Every version of the clock stood in it."],["Die Nische der Uhr","Die Nische in der Rathausmauer stammt spätestens aus der Mitte des 15. Jahrhunderts. In ihr standen alle Fassungen der Uhr."]],zadni:["h",["Zadní stěna výklenku","Zeď, za kterou stály stroje."],["Back wall of the niche","The wall behind which the movements stood."],["Rückwand der Nische","Die Wand, hinter der die Uhrwerke standen."]],podlaha:["o",["Podlaha výklenku","Dlažba a stupeň před soklem."],["Floor of the niche","The paving and the step before the plinth."],["Boden der Nische","Pflaster und Stufe vor dem Sockel."]],radnice:["t",["Radnice","Severní průčelí do náměstí."],["Town hall","The north front facing the square."],["Rathaus","Die Nordfront zum Platz."]],namesti:["n",["Náměstí","Dlažba před radnicí je jen kulisa."],["The square","The paving in front of the town hall is only a backdrop."],["Der Platz","Das Pflaster vor dem Rathaus ist nur Kulisse."]]};var bl={o:["Podle dřevěného modelu připisovaného Prokešovi. Velikost je upravená podle skutečného orloje, hloubka a odstín barvy jsou domněnka.","After the wooden model attributed to Prokeš. The size is adapted to the real clock; the depth and the shade of the colour are conjecture.","Nach dem Prokeš zugeschriebenen Holzmodell. Die Größe ist der wirklichen Uhr angepasst, Tiefe und Farbton sind eine Vermutung."],p:["Podle dřevěného modelu připisovaného Prokešovi. Hloubka a odstín barvy jsou domněnka.","After the wooden model attributed to Prokeš. The depth and the shade of the colour are conjecture.","Nach dem Prokeš zugeschriebenen Holzmodell. Tiefe und Farbton sind eine Vermutung."],h:["Domněnka, na dřevěném modelu není.","Conjecture; it is not on the wooden model.","Vermutung, am Holzmodell ist es nicht."],z:["Na dřevěném modelu se nedochovala, tvar je domněnka.","It has not survived on the wooden model; its shape is conjecture.","Am Holzmodell nicht erhalten, die Form ist eine Vermutung."],a:["Spočítané dnes pro Olomouc. Na dřevěném modelu je síť čar jen přibližná a zvěrokruh chybí.","Computed today for Olomouc. On the wooden model the net of lines is only approximate and there is no zodiac.","Heute für Olmütz berechnet. Am Holzmodell ist das Liniennetz nur ungefähr und der Tierkreis fehlt."],f:["Postava je z dřevěného modelu. Řezbu vytvořil počítač, tvář, záhyby a záda jsou domyšlené.","The figure comes from the wooden model. The carving was generated by computer; the face, the folds and the back are imagined.","Die Figur stammt vom Holzmodell. Die Schnitzerei erzeugte der Computer, Gesicht, Falten und Rückseite sind frei ergänzt."],g:["Místo na točně je domněnka. Řezbu vytvořil počítač, tvář, záhyby a záda jsou domyšlené.","The place on the turntable is conjecture. The carving was generated by computer; the face, the folds and the back are imagined.","Der Platz auf der Drehscheibe ist eine Vermutung. Die Schnitzerei erzeugte der Computer, Gesicht, Falten und Rückseite sind frei ergänzt."],m:["Výjev je z dřevěného modelu, malbu překreslil počítač.","The scene comes from the wooden model; the painting was redrawn by computer.","Die Szene stammt vom Holzmodell, die Malerei hat der Computer neu gezeichnet."],t:["Stav z 60. let 19. století podle fotografií.","The state of the 1860s after photographs.","Zustand der 1860er Jahre nach Fotografien."],n:["Dnešní doplněk, bez opory v pramenech.","A present-day addition without support in the sources.","Heutige Ergänzung ohne Grundlage in den Quellen."]},Ml=new Set(["radnice","namesti","podlaha","portal","stitu","vez","kram","okno","strecharad","stenabok","klenbasd","stena","zada","luneta"]),l_=[[/^mriz_/,"mriz"],[/^sd_bok_v/,"stenabok"],[/^sd_klenba/,"klenbasd"],...xl.map(([e,t])=>[e,t==="strecha"?"strecharad":t]),[/^zverokruh/,"zverokruh"],[/^rucka_slunce/,"r_slunce"],[/^slunce_na_ekliptice/,"sluncko"],[/^rucka_mesic/,"r_mesic"],[/^hlavni_ciselnik/,"hlavni"],[/^koule/,"koule"],[/^mesic_/,"mesic"],[/^hlavni_hlavice/,"naboj"],[/^hlavni_/,"hlavniram"],[/^ciselnik_hodiny|^obruc_hodiny/,"hodiny"],[/^ciselnik_ctvrti|^obruc_ctvrti/,"ctvrti"],[/^ciselnik_dny|^obruc_dny/,"dny"],[/^ciselnik_tyden|^obruc_tyden|^oblouk_tyden/,"tyden"],[/^(rucka|hlavice)_hodiny/,"r_hodiny"],[/^(rucka|hlavice)_ctvrti/,"r_ctvrti"],[/^(rucka|hlavice)_dny/,"r_dny"],[/^(rucka|hlavice)_tyden/,"r_tyden"],[/^kalendar_(rucka|hlavice)/,"r_kalendar"],[/^kalendar_nahore/,"pole"],[/^kalendar/,"kalendar"],[/^kotouc_planety/,"planety"],[/^kotouc_biti/,"biti"],[/^sip_/,"sip"],[/^andel_/,"andel"],[/^oblaka_/,"oblaka"],[/^(konzola|volutka)_/,"konzola"],[/^kraj_vyjevu/,"kraj"],[/^balustry/,"balustry"],[/^andilek_/,"andilek"],[/^zvon_/,"zvon"],[/^zvonkohra_|^police_zvonu|^rimsa_stred/,"skrin"],[/^(lambrekyn|koberec)_/,"lambrekyn"],[/^vaclav/,"vaclav"],[/^jiri/,"jiri"],[/^tocna_O/,"tocna"],[/^tocna_josef/,"josef"],[/^tocna_marie/,"marie"],[/^tocna_kral_c/,"kral_c"],[/^tocna_kral_m/,"kral_m"],[/^tocna_kral_z/,"kral_z"],[/^tocna_paze/,"paze"],[/^(opona|ram_opony)_/,"opona"],[/^arkada_/,"arkada"],[/^komora_zadni_P/,"krajina"],[/^komora_/,"komora"],[/^muz_s_nozem/,"nuz"],[/^muz_se_sekerou/,"sekera"],[/^provaz/,"provaz"],[/^mnich/,"mnich"],[/^trubac/,"trubac"],[/^ucenci/,"ucenci"],[/^domek_/,"domek"],[/^(strecha|lucerna)_/,"strecha"],[/^malba_luneta/,"luneta"],[/^stit_(FMT|venec)/,"fmt"],[/^stit_pismeno/,"spqo"],[/^sokl_/,"sokl"],[/^sloup_/,"velkysloup"],[/^sloupek_/,"malysloup"],[/^police_/,"police"],[/^pole_/,"pole"],[/^rimsa_/,"rimsa"],[/^deska_za/,"zada"],[/^deska_ciselniku|^stena_dole/,"stena"],[/^namesti/,"namesti"]],c_={mriz:["h",["Mříž před výklenkem","Svislé tyče s hroty a jedním příčníkem. Takhle stála před výklenkem v roce 1863."],["Railing in front of the niche","Upright bars with spear points and one cross rail. This is how it stood in front of the niche in 1863."],["Gitter vor der Nische","Senkrechte Stäbe mit Spitzen und einer Querstange. So stand es 1863 vor der Nische."]],hlavni:["a",["Hlavní ciferník","Mapa oblohy s pólem uprostřed a polednem nahoře. Zelená je den, hnědá soumrak, modrá noc. Zlaté čáry dělí den na dvanáct stejných dílů."],["Main dial","A map of the sky with the pole in the middle and noon at the top. Green is day, brown twilight, blue night. The golden lines divide the day into twelve equal parts."],["Großes Zifferblatt","Eine Himmelskarte mit dem Pol in der Mitte und dem Mittag oben. Grün ist der Tag, braun die Dämmerung, blau die Nacht. Die goldenen Linien teilen den Tag in zwölf gleiche Teile."]],zverokruh:["a",["Prstenec zvěrokruhu","Dvanáct znamení. Slunce stojí v tom, přes které ukazuje jeho ručka. Prstenec se otočí jednou za hvězdný den."],["Ring of the zodiac","The twelve signs. The Sun stands in the one its hand crosses. The ring turns once in a sidereal day."],["Tierkreisring","Die zwölf Zeichen. Die Sonne steht in dem, über das ihr Zeiger geht. Der Ring dreht sich einmal am Sterntag."]],r_slunce:["o",["Ručka Slunce","Šipka ukazuje čas na kruhu s čísly, oběhne jednou za den. Jde podle středního času, od Slunce na obloze se liší až o čtvrt hodiny."],["Sun hand","The arrow shows the time on the ring of numerals and goes round once a day. It keeps mean time and differs from the Sun in the sky by up to a quarter of an hour."],["Sonnenzeiger","Der Pfeil zeigt die Zeit auf dem Ziffernring und läuft einmal am Tag um. Er folgt der mittleren Zeit und weicht von der Sonne am Himmel um bis zu einer Viertelstunde ab."]],sluncko:["h",["Zlacené slunce","Posouvá se po ručce, aby leželo na zvěrokruhu. Barva pod ním říká, jestli je den, soumrak, nebo noc."],["Gilt Sun","It slides along the hand so that it lies on the zodiac. The colour under it tells whether it is day, twilight or night."],["Vergoldete Sonne","Sie gleitet auf dem Zeiger, damit sie auf dem Tierkreis liegt. Die Farbe unter ihr sagt, ob es Tag, Dämmerung oder Nacht ist."]],r_mesic:["h",["Ručka Měsíce","Ukazuje místo Měsíce na obloze. Na dřevěném modelu je půlměsíc z jednoho kusu se šipkou, trvale by tak ukazoval úplněk."],["Moon hand","It shows the place of the Moon in the sky. On the wooden model the crescent is one piece with the arrow, so it would always show a full Moon."],["Mondzeiger","Er zeigt den Ort des Mondes am Himmel. Am Holzmodell ist die Mondsichel aus einem Stück mit dem Pfeil und zeigte so immer Vollmond."]],koule:["o",["Koule uprostřed","Zeměkoule se sítí poledníků a rovnoběžek, stojí."],["Globe in the middle","The globe of the Earth with a net of meridians and parallels; it stands still."],["Kugel in der Mitte","Die Erdkugel mit einem Netz aus Meridianen und Breitenkreisen, sie steht still."]],mesic:["o",["Okénko s Měsícem","Za ním se otáčí kotouč se čtyřmi podobami Měsíce, jednou od úplňku k úplňku. Umístění kotouče kolem osy ciferníku je domněnka."],["Moon window","Behind it turns a disc with four shapes of the Moon, once from full Moon to full Moon. That the disc turns about the axis of the dial is conjecture."],["Mondfenster","Dahinter dreht sich eine Scheibe mit vier Gestalten des Mondes, einmal von Vollmond zu Vollmond. Dass sie sich um die Achse des Zifferblatts dreht, ist eine Vermutung."]],naboj:["o",["Střed ručiček","Společná osa obou ručiček a zvěrokruhu."],["Boss of the hands","The common axis of both hands and the zodiac."],["Nabe der Zeiger","Die gemeinsame Achse beider Zeiger und des Tierkreises."]],hlavniram:["o",["Rám hlavního ciferníku","Malovaná deska s výplněmi v rozích."],["Frame of the main dial","A painted panel with fillings in the corners."],["Rahmen des großen Zifferblatts","Eine bemalte Tafel mit Füllungen in den Ecken."]],hodiny:["o",["Ciferník hodin","Římské číslice od I do XII."],["Hour dial","Roman numerals from I to XII."],["Stundenzifferblatt","Römische Ziffern von I bis XII."]],r_hodiny:["z",["Ručka hodin","Oběhne dvakrát za den."],["Hour hand","It goes round twice a day."],["Stundenzeiger","Er läuft zweimal am Tag um."]],ctvrti:["o",["Ciferník čtvrtí","Číslice I až IIII ukazují čtvrthodiny."],["Quarter dial","The numerals I to IIII show the quarters of the hour."],["Viertelzifferblatt","Die Ziffern I bis IIII zeigen die Viertelstunden."]],r_ctvrti:["o",["Ručka čtvrtí","Oběhne jednou za hodinu."],["Quarter hand","It goes round once an hour."],["Viertelzeiger","Er läuft einmal in der Stunde um."]],dny:["o",["Ciferník dnů v měsíci","Čísla 1 až 31, sudá zastupují tečky."],["Dial of the days of the month","The numbers 1 to 31; dots stand for the even ones."],["Zifferblatt der Monatstage","Die Zahlen 1 bis 31, für die geraden stehen Punkte."]],r_dny:["o",["Ručka dnů v měsíci","V modelu přeskočí o půlnoci. Po kratším měsíci přejde rovnou na jedničku."],["Hand of the days of the month","In the model it jumps at midnight. After a shorter month it goes straight to one."],["Zeiger der Monatstage","Im Modell springt er um Mitternacht. Nach einem kürzeren Monat geht er gleich auf die Eins."]],tyden:["o",["Půlkruh s dny v týdnu","Od neděle vlevo do soboty vpravo."],["Half circle with the days of the week","From Sunday on the left to Saturday on the right."],["Halbkreis mit den Wochentagen","Von Sonntag links bis Samstag rechts."]],r_tyden:["o",["Ručka dnů v týdnu","V modelu přeskočí o půlnoci, ze soboty se vrátí na neděli."],["Hand of the days of the week","In the model it jumps at midnight; from Saturday it returns to Sunday."],["Zeiger der Wochentage","Im Modell springt er um Mitternacht, vom Samstag kehrt er zum Sonntag zurück."]],kalendar:["o",["Kalendář","Pevná deska. Vně měsíce s vybranými svátky, uvnitř léta 1870 až 1881 s datem Velikonoc, délkou masopustu a zatměními Slunce."],["Calendar","A fixed board. Outside, the months with selected feasts; inside, the years 1870 to 1881 with the date of Easter, the length of the carnival season and eclipses of the Sun."],["Kalender","Eine feste Tafel. Außen die Monate mit ausgewählten Festen, innen die Jahre 1870 bis 1881 mit Osterdatum, Länge des Faschings und Sonnenfinsternissen."]],r_kalendar:["z",["Ručka kalendáře","Ukazuje měsíc a stojí uprostřed jeho pole. Jednotlivé dny nejsou na desce rozepsané stejnoměrně, proto na ně neukazuje."],["Calendar hand","It shows the month and stands in the middle of its field. The single days are not spaced evenly on the board, so it does not point to them."],["Kalenderzeiger","Er zeigt den Monat und steht in der Mitte seines Feldes. Die einzelnen Tage sind auf der Tafel nicht gleichmäßig verteilt, daher zeigt er nicht auf sie."]],andel:["f",["Anděl u kalendáře","Jednou rukou přidržuje kalendář, druhou ukazuje šípem na malý kotouč."],["Angel at the calendar","With one hand it holds the calendar, with the other it points an arrow at the small disc."],["Engel am Kalender","Mit einer Hand hält er den Kalender, mit der anderen richtet er einen Pfeil auf die kleine Scheibe."]],sip:["o",["Šíp anděla","Ukazuje na horní okraj kotouče, čte se znak přímo pod ním."],["The angel’s arrow","It points at the top of the disc; the sign right under it is the one to read."],["Pfeil des Engels","Er zeigt auf den oberen Rand der Scheibe, gelesen wird das Zeichen gleich darunter."]],planety:["o",["Kotouč s planetami","Sedm znamení v pořadí dnů v týdnu. Že ukazoval planetu dne a otáčel se o půlnoci, je domněnka."],["Disc with the planets","Seven signs in the order of the days of the week. That it showed the planet of the day and turned at midnight is conjecture."],["Planetenscheibe","Sieben Zeichen in der Reihe der Wochentage. Dass sie den Planeten des Tages zeigte und sich um Mitternacht drehte, ist eine Vermutung."]],biti:["o",["Kotouč s počtem úderů","Číslice mají rozestupy jako na závěrkovém kole. Šíp ukazuje hodinu, která odbila naposledy."],["Disc with the number of strokes","The numerals are spaced as on a count wheel. The arrow shows the hour that was struck last."],["Scheibe mit der Zahl der Schläge","Die Ziffern haben Abstände wie an einer Schlossscheibe. Der Pfeil zeigt die zuletzt geschlagene Stunde."]],oblaka:["o",["Řezaná oblaka","Z oblaku vystupuje anděl. Řezba do závitů je domněnka po vzoru obláčků dochovaných z původního orloje."],["Carved clouds","The angel steps out of the cloud. The spiral carving is conjecture, after the small clouds that survive from the original clock."],["Geschnitzte Wolken","Aus der Wolke tritt der Engel. Die spiralförmige Schnitzerei ist Vermutung nach dem Vorbild kleiner Wolken, die von der ursprünglichen Uhr erhalten sind."]],konzola:["o",["Konzola se svitkem","Deska s lištou stočenou do svitku, před ní leží oblaka. Svitek je z dřevěného modelu. Vnější obrys vychází z konzol, které na orloji stály roku 1863, a je prodloužený až ke stěně."],["Console with a scroll","A board with a moulding rolled into a scroll; the clouds lie in front of it. The scroll comes from the wooden model. The outer outline follows the consoles that stood on the clock in 1863 and is drawn out to the wall."],["Konsole mit Volute","Ein Brett mit einer Leiste, die sich zur Volute einrollt, davor liegen die Wolken. Die Volute stammt vom Holzmodell. Der äußere Umriss folgt den Konsolen, die 1863 an der Uhr standen, und ist bis zur Wand verlängert."]],balustry:["o",["Kuželky pod římsou","Řada soustružených sloupků, jen ozdoba."],["Balusters under the cornice","A row of turned balusters, only an ornament."],["Baluster unter dem Gesims","Eine Reihe gedrechselter Baluster, nur Schmuck."]],sokl:["o",["Sokl","Kamenný podstavec kalendáře."],["Plinth","The stone base of the calendar."],["Sockel","Der steinerne Unterbau des Kalenders."]],zvon:["o",["Zvon","Jeden ze šesti. Tón ani to, zda měl opravdu hrát, neznáme."],["Bell","One of six. Its pitch, and whether it was really meant to play, is not known."],["Glocke","Eine von sechs. Tonhöhe und ob sie wirklich spielen sollte, wissen wir nicht."]],andilek:["f",["Andílek s kladívkem","Sedí na okraji police jako zvoník. V modelu se nehýbe."],["Cherub with a mallet","It sits on the edge of the shelf like a bell-ringer. In the model it does not move."],["Putto mit Hämmerchen","Er sitzt wie ein Glöckner auf der Bordkante. Im Modell bewegt er sich nicht."]],skrin:["o",["Police se zvony","Tři patra zvonů mezi oběma výjevy."],["Shelves with the bells","Three tiers of bells between the two scenes."],["Borde mit den Glocken","Drei Reihen Glocken zwischen den beiden Szenen."]],lambrekyn:["o",["Drapérie","Červený závěs se zlatým lemem."],["Drapery","A red valance with a gold border."],["Draperie","Ein roter Behang mit goldenem Saum."]],vaclav:["f",["Svatý Václav","Kníže na bílém koni s kopím."],["Saint Wenceslas","The prince on a white horse with a lance."],["Heiliger Wenzel","Der Fürst auf weißem Pferd mit Lanze."]],jiri:["f",["Svatý Jiří","Na tmavém koni bojuje s drakem."],["Saint George","On a dark horse he fights the dragon."],["Heiliger Georg","Auf dunklem Pferd kämpft er mit dem Drachen."]],tocna:["h",["Točna","Kotouč, na kterém měl průvod jezdit dokola. Že se výjev otáčel, uvádí zpráva o restaurování. Velikost a pohon neznáme, proto stojí."],["Turntable","The disc on which the procession was to go round. The restoration report says that the scene turned. Its size and drive are not known, so it stands still."],["Drehscheibe","Die Scheibe, auf der der Zug im Kreis fahren sollte. Dass sich die Szene drehte, sagt der Restaurierungsbericht. Größe und Antrieb kennen wir nicht, daher steht sie still."]],josef:["f",["Svatý Josef","Vede osla s Marií. Na dřevěném modelu mu chybějí chodidla, sandály a hůl jsou domyšlené."],["Saint Joseph","He leads the donkey with Mary. On the wooden model his feet are missing; the sandals and the staff are imagined."],["Heiliger Josef","Er führt den Esel mit Maria. Am Holzmodell fehlen ihm die Füße, Sandalen und Stab sind frei ergänzt."]],marie:["g",["Marie s dítětem","Jede na oslu, výjev je Útěk do Egypta. Hlavu dítěte bylo třeba dotvořit."],["Mary with the Child","She rides a donkey; the scene is the Flight into Egypt. The head of the Child had to be made up."],["Maria mit dem Kind","Sie reitet auf dem Esel, die Szene ist die Flucht nach Ägypten. Der Kopf des Kindes musste ergänzt werden."]],kral_c:["f",["Král v červeném","Jeden ze Tří králů. Co drží v ruce, nejde na dřevěném modelu určit."],["King in red","One of the Three Kings. What he holds cannot be made out on the wooden model."],["König in Rot","Einer der Heiligen Drei Könige. Was er hält, ist am Holzmodell nicht zu erkennen."]],kral_m:["f",["Král se zlatou korunou","Druhý ze Tří králů nese dar."],["King with a golden crown","The second of the Three Kings carries a gift."],["König mit goldener Krone","Der zweite der Heiligen Drei Könige trägt eine Gabe."]],kral_z:["f",["Třetí král","Barva tuniky je domněnka."],["Third king","The colour of his tunic is conjecture."],["Dritter König","Die Farbe seiner Tunika ist eine Vermutung."]],paze:["g",["Páže","Doprovod králů."],["Page","An attendant of the kings."],["Page","Begleiter der Könige."]],opona:["o",["Opona","Červený závěs po stranách výjevu."],["Curtain","A red curtain at the sides of the scene."],["Vorhang","Ein roter Vorhang an den Seiten der Szene."]],arkada:["o",["Dvojité okno výjevu","Dva oblouky se sloupkem uprostřed."],["Double window of the scene","Two arches with a small pier in the middle."],["Doppelfenster der Szene","Zwei Bögen mit einem kleinen Pfeiler in der Mitte."]],krajina:["h",["Krajina za průvodem","Malované pozadí, aby za okny nebyla prázdná stěna. V dřevěném modelu je tu vidět skrz."],["Landscape behind the procession","A painted background, so that no bare wall shows behind the windows. The wooden model is open here."],["Landschaft hinter dem Zug","Ein gemalter Hintergrund, damit hinter den Fenstern keine leere Wand steht. Das Holzmodell ist hier offen."]],komora:["h",["Komora za výjevem","Místo pro figury za oknem."],["Room behind the scene","The space for the figures behind the window."],["Kammer hinter der Szene","Der Raum für die Figuren hinter dem Fenster."]],nuz:["f",["Muž s nožem","Stojí u šňůry s korálky, proti němu muž se sekerou."],["Man with a knife","He stands at the string of beads, facing the man with the axe."],["Mann mit Messer","Er steht an der Perlenschnur, ihm gegenüber der Mann mit der Axt."]],sekera:["f",["Muž se sekerou","Stojí u šňůry s korálky, proti němu muž s nožem."],["Man with an axe","He stands at the string of beads, facing the man with the knife."],["Mann mit Axt","Er steht an der Perlenschnur, ihm gegenüber der Mann mit dem Messer."]],provaz:["o",["Šňůra s dvanácti korálky","Snad počítala hodiny nebo měsíce, k čemu opravdu sloužila, nevíme."],["String of twelve beads","Perhaps it counted the hours or the months; what it was really for is not known."],["Schnur mit zwölf Perlen","Vielleicht zählte sie Stunden oder Monate, wozu sie wirklich diente, wissen wir nicht."]],mnich:["f",["Mnich","V černém hábitu s provazem kolem pasu."],["Monk","In a black habit with a rope round the waist."],["Mönch","In schwarzer Kutte mit einem Strick um die Hüfte."]],trubac:["f",["Trubač","Nástroj je na dřevěném modelu nezřetelný, jeho tvar je domněnka."],["Trumpeter","The instrument is indistinct on the wooden model; its shape is conjecture."],["Trompeter","Das Instrument ist am Holzmodell undeutlich, seine Form ist eine Vermutung."]],ucenci:["m",["Dva učenci u glóbu","Malba na desce mezi domky. Obloha nad nimi je přidaná, pole je vyšší než na dřevěném modelu."],["Two scholars at a globe","A painting on a panel between the houses. The sky above them has been added, as the field is taller than on the wooden model."],["Zwei Gelehrte am Globus","Eine Malerei auf einer Tafel zwischen den Häuschen. Der Himmel über ihnen ist ergänzt, das Feld ist höher als am Holzmodell."]],domek:["o",["Domek","Budka pro dvě figury s volutami po stranách."],["Little house","A booth for two figures with scrolls at the sides."],["Häuschen","Eine Bude für zwei Figuren mit Voluten an den Seiten."]],strecha:["o",["Střecha domku","Červená, žebrovaná, nahoře lucerna se zvonkem."],["Roof of the little house","Red and ribbed, with a lantern and a small bell on top."],["Dach des Häuschens","Rot und gerippt, oben eine Laterne mit Glöckchen."]],luneta:["m",["Malba pod klenbou","Hvězdáři s glóby, dalekohledem a plány. Aby vyplnila výklenek, je proti dřevěnému modelu zvětšená, a to je domněnka."],["Painting under the vault","Astronomers with globes, a telescope and plans. To fill the niche it is larger than on the wooden model, and that is conjecture."],["Malerei unter dem Gewölbe","Sternkundige mit Globen, Fernrohr und Plänen. Damit sie die Nische füllt, ist sie größer als am Holzmodell, und das ist eine Vermutung."]],fmt:["p",["Nápis FMT ve věnci","Iniciály Františka Štěpána Lotrinského a Marie Terezie."],["The letters FMT in a wreath","The initials of Francis Stephen of Lorraine and Maria Theresa."],["Die Buchstaben FMT im Kranz","Die Initialen von Franz Stephan von Lothringen und Maria Theresia."]],spqo:["p",["Písmena S P Q O","Senatus populusque Olomucensis, rada a lid olomoucký. Čtou se po směru hodin, poslední je nejisté."],["The letters S P Q O","Senatus populusque Olomucensis, the council and people of Olomouc. They read clockwise; the last one is uncertain."],["Die Buchstaben S P Q O","Senatus populusque Olomucensis, Rat und Volk von Olmütz. Man liest sie im Uhrzeigersinn, der letzte ist unsicher."]],velkysloup:["o",["Sloup","Odděluje zvony od postranních výjevů."],["Column","It divides the bells from the scenes at the sides."],["Säule","Sie trennt die Glocken von den Szenen an den Seiten."]],malysloup:["o",["Sloupek","Odděluje ciferníky nebo nese anděla."],["Small column","It divides the dials or carries an angel."],["Kleine Säule","Sie trennt die Zifferblätter oder trägt einen Engel."]],police:["o",["Římsička mezi ciferníky","Odděluje horní a dolní ciferník."],["Small ledge between the dials","It divides the upper dial from the lower."],["Kleines Gesims zwischen den Zifferblättern","Es trennt das obere vom unteren Zifferblatt."]],pole:["o",["Malované pole","Rámovaná deska truhlařiny."],["Painted field","A framed panel of the woodwork."],["Bemaltes Feld","Eine gerahmte Tafel der Tischlerarbeit."]],rimsa:["o",["Římsa","Odděluje patra líce."],["Cornice","It divides the storeys of the front."],["Gesims","Es trennt die Geschosse der Schauseite."]],stena:["o",["Stěna líce","Malovaná deska za ciferníky a kalendářem."],["Wall of the front","The painted panel behind the dials and the calendar."],["Wand der Schauseite","Die bemalte Tafel hinter Zifferblättern und Kalender."]],kraj:["h",["Pruh vedle výjevu","Vyplňuje úzkou mezeru mezi výjevem a stěnou výklenku."],["Strip beside the scene","It fills the narrow gap between the scene and the wall of the niche."],["Streifen neben der Szene","Er füllt die schmale Lücke zwischen der Szene und der Nischenwand."]],zada:["h",["Zadní deska","Zakrývá mezery mezi patry."],["Backing panel","It covers the gaps between the storeys."],["Rückwand","Sie deckt die Lücken zwischen den Geschossen."]],stenabok:["t",["Boční stěna výklenku","Výklenek ve zdi radnice pochází nejpozději z poloviny 15. století. Stály v něm všechny postavené podoby orloje."],["Side wall of the niche","The niche in the town hall wall dates from the middle of the 15th century at the latest. Every version of the clock that was built stood in it."],["Seitenwand der Nische","Die Nische in der Rathausmauer stammt spätestens aus der Mitte des 15. Jahrhunderts. In ihr standen alle gebauten Fassungen der Uhr."]],klenbasd:["t",["Klenba výklenku","Lomený oblouk nad orlojem."],["Vault of the niche","The pointed arch above the clock."],["Gewölbe der Nische","Der Spitzbogen über der Uhr."]],podlaha:["t",...Sn.podlaha.slice(1)],portal:Sn.portal,stitu:Sn.stitu,vez:Sn.vez,veznihodiny:Sn.veznihodiny,kram:Sn.kram,okno:Sn.okno,strecharad:Sn.strecha,radnice:Sn.radnice,namesti:Sn.namesti},Sd=(e)=>(l_.find(([t])=>t.test(e))||[])[1],Sl=(e)=>c_[e];var{hP:Bb,moves2:Hb,...h_}=_d,ii={...h_,title:["Návrh orloje připisovaný Janu Prokešovi","The clock design attributed to Jan Prokeš","Der Jan Prokeš zugeschriebene Uhrenentwurf"],"name1866-prokes":["Návrh připisovaný Prokešovi, 1866–1870","Design attributed to Prokeš, 1866–1870","Prokeš zugeschriebener Entwurf, 1866–1870"],over:["Orloj, který v Olomouci nikdy nestál","A clock that never stood in Olomouc","Eine Uhr, die nie in Olmütz stand"],note:["Takhle orloj nikdy nevypadal, jde o domněnku. Polohy ručiček jsou dnešní výpočet.","The clock never looked like this; it is conjecture. The positions of the hands are computed today.","So sah die Uhr nie aus, es ist eine Vermutung. Die Stellungen der Zeiger sind heute berechnet."],planet:["Planeta dne","Planet of the day","Planet des Tages"],rHour:["Hodina","Hour","Stunde"],rStruck:["Naposledy odbilo","Last struck","Zuletzt geschlagen"],rMonth:["Pole kalendáře","Field of the calendar","Feld des Kalenders"],moves1:["Ručky a kotouče se otáčejí podle toho, co jejich stupnice ukazují. Hlavní ciferník je spočítaný pro Olomouc: ručka Slunce jde podle středního času, zvěrokruh a ručka Měsíce podle dnešního výpočtu oblohy. Kotouč s Měsícem se otočí jednou od úplňku k úplňku. Skoky o půlnoci, na celou hodinu a na začátku měsíce jsou zvolené dnes.","The hands and the discs turn according to what their scales show. The main dial is computed for Olomouc: the Sun hand keeps mean time, the zodiac and the Moon hand follow a present-day computation of the sky. The disc with the Moon turns once from full Moon to full Moon. The jumps at midnight, at the full hour and at the beginning of the month are a present-day choice.","Zeiger und Scheiben drehen sich nach dem, was ihre Skalen zeigen. Das große Zifferblatt ist für Olmütz berechnet: Der Sonnenzeiger folgt der mittleren Zeit, Tierkreis und Mondzeiger folgen einer heutigen Berechnung des Himmels. Die Mondscheibe dreht sich einmal von Vollmond zu Vollmond. Die Sprünge um Mitternacht, zur vollen Stunde und am Monatsanfang sind eine heutige Wahl."],moves2:["Figury, točna se Třemi králi, andílci a zvony stojí. Co je mělo pohánět a kdy se měly hýbat, nevíme. Stroj ani převody navržené nejsou.","The figures, the turntable with the Three Kings, the cherubs and the bells stand still. What was to drive them and when they were to move is not known. No movement or gearing has been designed.","Figuren, Drehscheibe mit den Heiligen Drei Königen, Putten und Glocken stehen still. Was sie antreiben und wann sie sich bewegen sollten, wissen wir nicht. Uhrwerk und Räder sind nicht entworfen."],author:["© 2026–2027 David Knespl. Prameny: dřevěný model v Muzeu hlavního města Prahy podle zprávy o restaurování (V. Klimszová a J. Chalupová, Fórum pro konzervátory-restaurátory 1/2021), D. Knespl, Jan Prokeš, hodinář ze Sobotky (Zpravodaj Společnosti přátel starožitných hodin 33/2018), zpráva komise z 25. února 1866.","© 2026–2027 David Knespl. Sources: the wooden model in the Prague City Museum after the report on its restoration (V. Klimszová and J. Chalupová, Fórum pro konzervátory-restaurátory 1/2021), D. Knespl on Jan Prokeš, clockmaker of Sobotka (Zpravodaj Společnosti přátel starožitných hodin 33/2018), the committee report of 25 February 1866.","© 2026–2027 David Knespl. Quellen: das Holzmodell im Museum der Hauptstadt Prag nach dem Restaurierungsbericht (V. Klimszová und J. Chalupová, Fórum pro konzervátory-restaurátory 1/2021), D. Knespl über Jan Prokeš, Uhrmacher in Sobotka (Zpravodaj Společnosti přátel starožitných hodin 33/2018), der Kommissionsbericht vom 25. Februar 1866."],lib:["Figury a malby vytvořil počítač podle dřevěného modelu (Qwen-Image-Edit, TRELLIS.2). Prostor vykresluje knihovna three.js (licence MIT).","The figures and paintings were generated by computer after the wooden model (Qwen-Image-Edit, TRELLIS.2). The scene is drawn by the three.js library (MIT licence).","Figuren und Malereien erzeugte der Computer nach dem Holzmodell (Qwen-Image-Edit, TRELLIS.2). Den Raum zeichnet die Bibliothek three.js (MIT-Lizenz)."]},wl={celek:{b:["Celek","Whole","Ganzes"],h:["Návrh, jak se mohl postavit","The design as it could have been built","Der Entwurf, wie er hätte gebaut werden können"],t:["Dole kalendář se dvěma anděly, nad ním hlavní ciferník a čtyři malé, výš zvony mezi dvěma výjevy, domky s figurami a nahoře malba. Náměty a uspořádání jsou z malého dřevěného modelu, výšky pater a velikost ciferníků ze skutečného orloje. Že Prokeš zamýšlel stejné proporce a že model radnici předložil jako návrh, jsou domněnky. Orloj podle něj nevznikl.","Below, the calendar with two angels; above it the main dial and four small ones, then the bells between two scenes, the little houses with figures and a painting. The subjects and their arrangement come from a small wooden model, the storey heights and the size of the dials from the real clock. That Prokeš intended the same proportions and offered the model to the town hall as a design is conjecture. The clock was never built to it.","Unten der Kalender mit zwei Engeln, darüber ein großes und vier kleine Zifferblätter, dann die Glocken zwischen zwei Szenen, Häuschen mit Figuren und eine Malerei. Motive und Anordnung stammen von einem kleinen Holzmodell, Geschosshöhen und Größe der Zifferblätter von der wirklichen Uhr. Dass Prokeš dieselben Proportionen wollte und das Modell dem Rathaus als Entwurf vorlegte, ist eine Vermutung. Gebaut wurde die Uhr danach nie."]},astrolab:{b:["Hlavní ciferník","Main dial","Großes Zifferblatt"],h:["Astroláb","The astrolabe","Das Astrolabium"],t:["Šipka ukazuje čas na kruhu s čísly. Barva pod zlaceným sluncem říká, jestli je den, soumrak, nebo noc, zlaté čáry dělí den na dvanáct stejných dílů. Na dřevěném modelu je síť čar jen přibližná a zvěrokruh chybí, tady je vše spočítané pro Olomouc.","The arrow shows the time on the ring of numerals. The colour under the gilt Sun tells whether it is day, twilight or night; the golden lines divide the day into twelve equal parts. On the wooden model the net of lines is only approximate and there is no zodiac; here everything is computed for Olomouc.","Der Pfeil zeigt die Zeit auf dem Ziffernring. Die Farbe unter der vergoldeten Sonne sagt, ob es Tag, Dämmerung oder Nacht ist, die goldenen Linien teilen den Tag in zwölf gleiche Teile. Am Holzmodell ist das Liniennetz nur ungefähr und der Tierkreis fehlt, hier ist alles für Olmütz berechnet."],act:"aDay"},mesic:{b:["Měsíc","Moon","Mond"],h:["Okénko s Měsícem","The Moon window","Das Mondfenster"],t:["Za ciferníkem se otáčí kotouč se čtyřmi podobami Měsíce. V okénku se střídá úplněk, poslední čtvrť, nov a první čtvrť, mezi obrazy bývá okénko tmavé. Okénko má i dřevěný model, zvěrokruh, který ho občas zakryje, je doplněný dnes.","Behind the dial turns a disc with four shapes of the Moon. Full Moon, last quarter, new Moon and first quarter follow one another in the window; between the pictures it can be dark. The wooden model has this window too; the zodiac that now and then covers it is a present-day addition.","Hinter dem Zifferblatt dreht sich eine Scheibe mit vier Gestalten des Mondes. Im Fenster folgen Vollmond, letztes Viertel, Neumond und erstes Viertel aufeinander; zwischen den Bildern ist es zeitweise dunkel. Das Fenster hat auch das Holzmodell, der Tierkreis, der es gelegentlich verdeckt, ist eine heutige Ergänzung."],act:"aMoon"},hodiny:{b:["Hodiny a čtvrti","Hours and quarters","Stunden und Viertel"],h:["Levé ciferníky","The left dials","Die linken Zifferblätter"],t:["Nahoře hodiny, dole čtvrti, každé na vlastním ciferníku. Ručka hodin se na dřevěném modelu nedochovala, její tvar je domněnka.","Hours above, quarters below, each on a dial of its own. The hour hand of the wooden model has not survived; its shape is conjecture.","Oben die Stunden, unten die Viertel, jeweils auf einem eigenen Zifferblatt. Der Stundenzeiger des Holzmodells ist nicht erhalten, seine Form ist eine Vermutung."],act:"aHour"},dny:{b:["Týden a den","Week and day","Woche und Tag"],h:["Pravé ciferníky","The right dials","Die rechten Zifferblätter"],t:["Nahoře den v týdnu na půlkruhu, dole den v měsíci od 1 do 31. Obě ručky tu přeskočí o půlnoci, což je dnešní volba.","Above, the day of the week on a half circle; below, the day of the month from 1 to 31. Here both hands jump at midnight, which is a present-day choice.","Oben der Wochentag auf einem Halbkreis, unten der Monatstag von 1 bis 31. Hier springen beide Zeiger um Mitternacht, was eine heutige Wahl ist."],act:"aMidnight"},kalendar:{clear:!0,b:["Kalendář","Calendar","Kalender"],h:["Kalendář na dvanáct let","A calendar for twelve years","Ein Kalender für zwölf Jahre"],t:["Na vnějším pruhu jsou měsíce s vybranými svátky, uvnitř léta 1870 až 1881 s datem Velikonoc, délkou masopustu a čtyřmi zatměními Slunce. Ručka ukazuje měsíc. Letopočty mluví proti tomu, že by model patřil už k nabídce z roku 1866. Na dřevěném modelu je kalendář v přepočtu o třetinu větší.","The outer band has the months with selected feasts, the inner one the years 1870 to 1881 with the date of Easter, the length of the carnival season and four eclipses of the Sun. The hand shows the month. The years speak against the model having belonged to the offer of 1866. On the wooden model the calendar is, to scale, a third larger.","Der äußere Streifen hat die Monate mit ausgewählten Festen, der innere die Jahre 1870 bis 1881 mit dem Osterdatum, der Länge des Faschings und vier Sonnenfinsternissen. Der Zeiger zeigt den Monat. Die Jahreszahlen sprechen dagegen, dass das Modell schon zum Angebot von 1866 gehörte. Am Holzmodell ist der Kalender umgerechnet um ein Drittel größer."],act:"aMonth"},mriz:{b:["Mříž","Railing","Gitter"],h:["Mříž před výklenkem","The railing in front of the niche","Das Gitter vor der Nische"],t:["Dřevěný model ji nemá, tady je navíc. Na fotografii z roku 1863 stojí před výklenkem a podle ní má i tvar. Jestli měla u nového orloje zůstat, nevíme. U částí, které leží za ní, se odsune sama.","The wooden model does not have it; it is added here. In a photograph of 1863 it stands in front of the niche, and that gives it its shape. Whether it was to stay with the new clock is not known. At the stops for parts behind it, it steps aside by itself.","Das Holzmodell zeigt es nicht, hier ist es ergänzt. Auf einer Fotografie von 1863 steht es vor der Nische, daher hat es seine Form. Ob es bei der neuen Uhr bleiben sollte, wissen wir nicht. Bei Teilen, die dahinter liegen, weicht es von selbst."],act:"aGrille"},oblaka:{clear:!0,b:["Oblaka","Clouds","Wolken"],h:["Řezaná oblaka","Carved clouds","Geschnitzte Wolken"],t:["Za oběma anděly jsou oblaka v konzole zakončené svitkem. Obrys konzoly na dřevěném modelu dobře souhlasí s konzolami, které na orloji stály roku 1863. Závity jsou v rekonstrukci podle obláčků z olomouckého orloje 18. století, které se dochovaly v muzeu. Že by na ně Prokeš navázal, je domněnka.","Behind both angels are clouds in a console that ends in a scroll. The outline of the console on the wooden model agrees well with the consoles that stood on the clock in 1863. In the reconstruction the whorls follow small clouds from the Olomouc clock of the 18th century, which survive in the museum. That Prokeš would have taken them up is conjecture.","Hinter beiden Engeln sind Wolken in einer Konsole, die in einer Volute endet. Der Umriss der Konsole am Holzmodell stimmt gut mit den Konsolen überein, die 1863 an der Uhr standen. Die Windungen folgen in der Rekonstruktion kleinen Wolken der Olmützer Uhr des 18. Jahrhunderts, die im Museum erhalten sind. Dass Prokeš an sie angeknüpft hätte, ist eine Vermutung."]},planeta:{clear:!0,b:["Planety","Planets","Planeten"],h:["Kotouč s planetami","The disc with the planets","Die Planetenscheibe"],t:["Anděl míří šípem na horní okraj kotouče. Sedm znamení jde v pořadí dnů v týdnu, proto kotouč v rekonstrukci ukazuje planetu dne. Zpráva o restaurování v nich vidí vládce roku.","The angel points an arrow at the top of the disc. The seven signs follow the order of the days of the week, so in the reconstruction the disc shows the planet of the day. The restoration report sees them as the rulers of the year.","Der Engel richtet einen Pfeil auf den oberen Rand der Scheibe. Die sieben Zeichen folgen der Reihe der Wochentage, daher zeigt die Scheibe in der Rekonstruktion den Planeten des Tages. Der Restaurierungsbericht sieht in ihnen die Jahresregenten."],act:"aMidnight"},uder:{clear:!0,b:["Bití","Striking","Schlagwerk"],h:["Kotouč podle závěrkového kola","The disc drawn like a count wheel","Die Scheibe nach Art der Schlossscheibe"],t:["Mezery mezi číslicemi rostou s počtem úderů jako na závěrkovém kole, které řídí bití. Šíp druhého anděla ukazuje, kolikátá hodina odbila naposledy.","The gaps between the numerals grow with the number of strokes, as on the count wheel that governs the striking. The arrow of the second angel shows which hour was struck last.","Die Abstände zwischen den Ziffern wachsen mit der Zahl der Schläge wie an der Schlossscheibe, die das Schlagen steuert. Der Pfeil des zweiten Engels zeigt, welche Stunde zuletzt geschlagen wurde."],act:"aStrike"},zvonkohra:{b:["Zvony","Bells","Glocken"],h:["Šest zvonů a šest andílků","Six bells and six cherubs","Sechs Glocken und sechs Putten"],t:["Na třech policích visí šest zvonů, po stranách sedí andílci s kladívky. Starý orloj měl andělů šestnáct. Tón zvonů ani to, zda měly opravdu hrát, neznáme.","Six bells hang on three shelves, with cherubs holding mallets sitting beside them. The old clock had sixteen angels. The pitch of the bells, and whether they were really meant to play, is not known.","Auf drei Borden hängen sechs Glocken, daneben sitzen Putten mit Hämmerchen. Die alte Uhr hatte sechzehn Engel. Die Tonhöhe der Glocken und ob sie wirklich spielen sollten, wissen wir nicht."]},jezdci:{b:["Jezdci","Horsemen","Reiter"],h:["Svatý Václav a svatý Jiří","Saint Wenceslas and Saint George","Heiliger Wenzel und heiliger Georg"],t:["Svatý Václav na bílém koni, proti němu svatý Jiří s drakem. Postoj a šaty jsou z dřevěného modelu, řezby vytvořil počítač a tváře i záda jsou domyšlené.","Saint Wenceslas on a white horse, facing him Saint George with the dragon. Their posture and dress come from the wooden model; the carvings were generated by computer, and the faces and backs are imagined.","Der heilige Wenzel auf weißem Pferd, ihm gegenüber der heilige Georg mit dem Drachen. Haltung und Kleidung stammen vom Holzmodell, die Schnitzereien erzeugte der Computer, Gesichter und Rückseiten sind frei ergänzt."]},kralove:{b:["Tři králové","Three Kings","Drei Könige"],h:["Točna se Třemi králi","The turntable with the Three Kings","Die Drehscheibe mit den Heiligen Drei Königen"],t:["Na kotouči za oknem měli jezdit dokola Tři králové s pážaty, Josef a Marie s dítětem na oslu. Že se výjev otáčel, uvádí zpráva o restaurování. Pořadí průvodu a pohon neznáme, točna proto stojí.","On a disc behind the window the Three Kings with their pages, Joseph and Mary with the Child on a donkey were to go round. The restoration report says that the scene turned. The order of the procession and the drive are not known, so the table stands still.","Auf einer Scheibe hinter dem Fenster sollten die Heiligen Drei Könige mit Pagen, Josef und Maria mit dem Kind auf dem Esel im Kreis fahren. Dass sich die Szene drehte, sagt der Restaurierungsbericht. Reihenfolge und Antrieb kennen wir nicht, daher steht die Scheibe still."]},domky:{b:["Domky","Little houses","Häuschen"],h:["Domky s figurami","The little houses with figures","Die Häuschen mit Figuren"],t:["Vlevo muž s nožem a muž se sekerou u šňůry s dvanácti korálky, vpravo mnich a trubač. Mezi domky stojí dva učenci u glóbu. K čemu šňůra sloužila, nevíme.","On the left a man with a knife and a man with an axe at a string of twelve beads, on the right a monk and a trumpeter. Between the houses two scholars stand at a globe. What the string was for is not known.","Links ein Mann mit Messer und einer mit Axt an einer Schnur mit zwölf Perlen, rechts ein Mönch und ein Trompeter. Zwischen den Häuschen stehen zwei Gelehrte an einem Globus. Wozu die Schnur diente, wissen wir nicht."]},luneta:{b:["Malba","Painting","Malerei"],h:["Malba pod klenbou","The painting under the vault","Die Malerei unter dem Gewölbe"],t:["Hvězdáři s glóby, dalekohledem a plány. Na dřevěném modelu je malba v přepočtu vysoká jen asi 0,8 m a končí hluboko pod klenbou. V rekonstrukci vyplňuje celý oblouk nad domky, a to je domněnka.","Astronomers with globes, a telescope and plans. On the wooden model the painting is, to scale, only about 0.8 m high and ends far below the vault. In the reconstruction it fills the whole arch above the little houses, and that is conjecture.","Sternkundige mit Globen, Fernrohr und Plänen. Am Holzmodell ist die Malerei umgerechnet nur etwa 0,8 m hoch und endet weit unter dem Gewölbe. In der Rekonstruktion füllt sie den ganzen Bogen über den Häuschen, und das ist eine Vermutung."]},stit:{b:["Nápisy","Inscriptions","Inschriften"],h:["Písmena ve štítu","The letters in the gable","Die Buchstaben im Giebel"],t:["FMT ve věnci jsou iniciály Františka Štěpána Lotrinského a Marie Terezie. Písmena S P Q O kolem znamenají rada a lid olomoucký. Poslední písmeno je na dřevěném modelu špatně čitelné.","FMT in the wreath are the initials of Francis Stephen of Lorraine and Maria Theresa. The letters S P Q O around it stand for the council and people of Olomouc. The last letter is hard to read on the wooden model.","FMT im Kranz sind die Initialen von Franz Stephan von Lothringen und Maria Theresia. Die Buchstaben S P Q O ringsum bedeuten Rat und Volk von Olmütz. Der letzte Buchstabe ist am Holzmodell schlecht lesbar."]},radnice:{b:["Radnice","Town hall","Rathaus"],h:["Radnice kolem výklenku","The town hall around the niche","Das Rathaus um die Nische"],t:["Radnice je v modelu společná pro všechny podoby orloje. Tady ukazuje stav z 60. let 19. století podle fotografií, tedy dobu, kdy se Prokeš o opravu ucházel.","The town hall is shared by all versions of the clock. Here it shows the state of the 1860s after photographs, the time when Prokeš applied for the repair.","Das Rathaus ist im Modell für alle Fassungen der Uhr dasselbe. Hier zeigt es den Zustand der 1860er Jahre nach Fotografien, also die Zeit, in der sich Prokeš um die Reparatur bewarb."]}};var Tl=[1800,2100],Td=null,Ws=[0,5.0803],Ed={slunce:Ws,sluncko:Ws,luna:Ws,zverokruh:Ws,faze:Ws,hodina:[-1.996,5.7065],ctvrt:[-1.996,4.5024],tyden:[1.996,5.4275],den:[1.996,4.5024],rok:[0,2.738],planeta:[-2.06,2.11],uder:[2.06,2.11],mriz:[0,0],"1866-prokes":{}},Ad=17.2514,Rd=(e)=>(e-Date.UTC(2000,0,1))/Md+Ad/360,js=23.4562,Cd=(e)=>Math.tan((45+e/2)*rn),wd=(e,t)=>[fn(Math.atan2(st(e)*Gs(js)-Math.tan(t*rn)*st(js),Gs(e))/rn,360),Math.asin(st(t)*Gs(js)+Gs(t)*st(js)*st(e))/rn];function d_(e){let t=Math.floor(e),n=(e-t)*24,i=e-Ad/360-0.5,s=i/36525,r=357.52911+35999.05029*s,a=fn(280.46646+36000.76983*s+(1.914602-0.004817*s)*st(r)+0.019993*st(2*r)+0.000289*st(3*r)-0.00569,360),o=218.3165+481267.8813*s,l=297.8502+445267.1115*s,c=357.5291+35999.0503*s,h=134.9634+477198.8676*s,d=93.2721+483202.0175*s,u=o+6.289*st(h)+1.274*st(2*l-h)+0.658*st(2*l)+0.214*st(2*h)-0.185*st(c)-0.114*st(2*d)+0.059*st(2*l-2*h)+0.057*st(2*l-c-h)+0.053*st(2*l+h)+0.046*st(2*l-c)-0.041*st(c-h)-0.035*st(l)-0.03*st(c+h),m=5.128*st(d)+0.281*st(h+d)+0.278*st(h-d)+0.173*st(2*l-d)+0.055*st(2*l-h+d)+0.046*st(2*l-h-d)+0.033*st(2*l+d),[v,_]=wd(a,0),f=15*(n-12),p=f+v;return{t:n,day:t,H:f,L:a,dec:_,ring:p-90,Hm:p-wd(u,m)[0],moon:fn(u,360),phase:fn(u-a,360)}}var u_=[0,9.4,23.8,38.9,60.1,88.9,117.5,156.2,195.2,245.2,295.2,347.6],kd=Math.asin(0.19)/rn,f_=(180+2*kd)/7,p_=0.9109573200000001/Cd(js);function ds(e,t){let n=d_(t),i=Vs(t),s=i.getUTCDay(),r=fn(Math.floor(n.t+0.000000001)-1,12)+1,a=90-n.H,o=Cd(n.dec)*p_;return{s:{...n,week:s,strokes:r,date:i.getUTCDate()},far:o,shift:{sluncko:o-Pd},a:{slunce:a,sluncko:a,luna:90-n.Hm,zverokruh:90-n.ring,faze:n.phase-180,hodina:90-30*n.t,ctvrt:90-360*fn(n.t,1),den:90-(i.getUTCDate()-0.5)*360/31,tyden:180+kd-(s+0.5)*f_,planeta:-360*s/7,uder:u_[r-1],rok:90-30*i.getUTCMonth()-15,mriz:0}}}var m_=[1870,2,16,9.333333333333334],Pd=0,Id=ds("1866-prokes",hs(...m_));Pd=Id.far;var la={"1866-prokes":{...Id.a,faze:0}},g_=new Set(["andilek","zvon","radnice","police","malysloup"]),v_=new Set(["andel","sip","oblaka","konzola","opona","arkada","komora","domek","strecha","pole"]),Dd=(e)=>{let t=Sd(e),n=e.match(/_\d?([LP])[LP]?\d*(_|$)/)?.[1]??"",i=e.match(/_(\d+)/)?.[1]??"";return!t?e:t==="andilek"||t==="zvon"?t+"|"+i+n:g_.has(t)?t+"|"+e:v_.has(t)?t+"|"+n:t},El={mriz:[[0,1.75,1.9],[6.6,3.8],[0.3,0.06,1]],celek:[[0,7.05,0],[6.4,14.4],[-0.1,-0.02,1]],astrolab:[[0,5.08,0],[2.4,2.4],[0.08,-0.05,1]],mesic:[[0,4.66,0],[1,0.9],[0.1,-0.05,1]],hodiny:[[-1.996,5.02,0],[1.6,2.6],[0.16,-0.05,1]],dny:[[1.996,5.02,0],[1.6,2.6],[-0.16,-0.05,1]],kalendar:[[0,2.6,0],[3.1,2.7],[-0.08,0.04,1]],oblaka:[[2.1,3.02,0],[1.8,1.75],[0.05,-0.06,1]],planeta:[[-1.865,2.62,0],[1.9,2.5],[0.16,0,1]],uder:[[1.865,2.62,0],[1.9,2.5],[-0.16,0,1]],zvonkohra:[[0,7.24,0],[2,2.2],[0.1,-0.12,1]],jezdci:[[-1.864,7.26,0],[2.1,2.1],[0.12,-0.08,1]],kralove:[[1.864,7.26,0],[2.1,2.1],[-0.1,-0.08,1]],domky:[[0,9.2,0],[6,2.3],[-0.08,-0.16,1]],luneta:[[0,11.45,0],[6.2,4.3],[0.05,-0.24,1]],stit:[[0,16.79,1.35],[3.4,3.2],[0.06,-0.18,1]],radnice:[[3.8,11.3,0],[49,26.6],[-0.22,-0.09,1]]},zd=[-2.88,2.88],Ld=["sunin",(e)=>e.say(xd[Math.floor(e.s.L/30)%12])],Ud=["rMoon",(e)=>e.say(bd[Math.floor(fn(e.s.phase+22.5,360)/45)])],Nd=["planet",(e)=>e.say(yd[e.s.week])],Al=[Nd,Ld,Ud],Rl=[["rHour",(e)=>e.hm],Ld,Ud,Nd,["rStruck",(e)=>String(e.s.strokes)],["rMonth",(e)=>e.day({month:"long"})]];var __=async(e)=>new Uint8Array(await new Response(e.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer());async function Fd(e){let t=await fetch(e);if(!t.ok)throw Error(e+" "+t.status);let n=await __(t),i=new DataView(n.buffer).getUint32(0,!0);return[JSON.parse(new TextDecoder().decode(n.subarray(4,4+i))),n.subarray(4+i)]}function Od(e,t,n){let i=0;for(let s of e){let r=3*s.t,a=s.v,o=new Uint32Array(r),l=new Float32Array(3*a),c=new Int8Array(4*a),h=(u,m=0)=>{let v=0;for(let _=0;_<a;_++)v=v+(t[i+_]|t[i+a+_]<<8)&65535,u(_,v+m);i+=2*a};for(let u=0,m=0;u<r;u++){let v=t[i+u]|t[i+r+u]<<8|t[i+2*r+u]<<16;if(o[u]=m-v,!v)m++}i+=3*r,h((u,m)=>l[3*u]=s.lo[0]+m*s.st),h((u,m)=>l[3*u+2]=-(s.lo[1]+m*s.st)),h((u,m)=>l[3*u+1]=s.lo[2]+m*s.st);for(let u=0,m=0,v=0;u<a;u++){m=m+t[i+u]&255,v=v+t[i+a+u]&255;let _=m/127-1,f=v/127-1,p=1-Math.abs(_)-Math.abs(f);if(p<0){let b=_;_=(1-Math.abs(f))*(b<0?-1:1),f=(1-Math.abs(b))*(f<0?-1:1)}let R=127/Math.hypot(_,f,p);c[4*u]=Math.round(_*R),c[4*u+1]=Math.round(p*R),c[4*u+2]=Math.round(-f*R)}i+=2*a;let d=null;if(s.uv)d=new Float32Array(2*a),h((u,m)=>d[2*u]=(m+s.uv[0])/8192),h((u,m)=>d[2*u+1]=(m+s.uv[1])/8192);n.push({I:o,P:l,N:c,U:d,v:a})}return i}var y_={1747:0.25,1811:0.4,1898:0.05,1926:0.1,1575:0.22,1662:0.22,1832:0.22,"1866-prokes":0.22},x_={1747:!0,1811:!0,1575:!0,1662:!0,1832:!0,"1866-prokes":!0},ca=(e)=>{let t=new Ye(e);return`vec3(${[t.r,t.g,t.b].map((n)=>n.toFixed(4))})`},Kt={nater:(e)=>({tone:[-0.1,0.08],mid:0.035,flow:0.09+0.14*e,fc:"#4b4236",dust:0.22+0.3*e,dc:"#948a78",bare:[0.885-0.115*e,0.8],bc:"#a28b6d",dirt:0.34+0.3*e,rough:[0.4,0.56,0.25]}),malba:(e)=>({tone:[-0.1,0.08],mid:0.035,flow:0.08+0.12*e,fc:"#4b4236",dust:0.22+0.3*e,dc:"#948a78",bare:[0.91-0.115*e,0.14],bc:"#a28b6d",dirt:0.34+0.3*e,rough:[0.62,0.78,0.25]}),freska:(e)=>({tone:[-0.1,0.07],mid:0.05,flow:0.07+0.12*e,fc:"#6f6452",dust:0.1,dc:"#d9d3c3",bare:[0.88-0.11*e,0.2],bc:"#cfc6b1",dirt:0.45,rough:[0.88,0.94,0]}),omitka:(e)=>({tone:[-0.13,0.08],mid:0.05,flow:0.09+0.12*e,fc:"#7d7260",dust:0.45,dc:"#7d7668",bare:[0.84-0.05*e,0.5],bc:"#a99a80",dirt:0.45,rough:[0.87,0.93,0]}),zlato:(e)=>({tone:[-0.12,0.1],mid:0.02,flow:0,fc:"#000000",dust:0.2,dc:"#857a66",bare:[0.86-0.08*e,0.55],bc:"#7a3b22",dirt:0.55,rough:[0.24,0.42,0.2]}),zelezo:(e)=>({tone:[-0.12,0.1],mid:0.05,flow:0,fc:"#000000",dust:0.2,dc:"#857a66",bare:[0.74-0.03*e,0.6],bc:"#6d4630",dirt:0.55,rough:[0.55,0.74,0.1]}),zlato_hladke:(e)=>({...Kt.zlato(e),bare:[2,0]}),cerne:()=>({tone:[-0.15,0.2],mid:0.05,flow:0,fc:"#000000",dust:0.12,dc:"#857a66",bare:[2,0],bc:"#000000",dirt:0.4,rough:[0.34,0.48,0.1]}),socha:(e)=>({tone:[-0.03,0.03],mid:0.05,flow:0,fc:"#000000",dust:0.1+0.22*e,dc:"#948a78",bare:[0.9-0.08*e,0.5],bc:"#b0a188",dirt:0.4+0.25*e,rough:null}),tma:()=>({tone:[0,0],mid:0,flow:0,fc:"#000000",dust:0,dc:"#000000",bare:[2,0],bc:"#000000",dirt:0,rough:[0.95,0.95,0]}),sklo:()=>({tone:[0,0],mid:0,flow:0,fc:"#000000",dust:0,dc:"#000000",bare:[2,0],bc:"#000000",dirt:0,rough:[0.08,0.08,0]})};Kt.nezname=()=>({...Kt.tma(),rough:[0.85,0.85,0]});Kt.ciste=Kt.nezname;Kt.tabule=()=>({...Kt.sklo(),rough:[0.02,0.02,0]});var Cl=0.08,b_=0.22;Kt.dlazba=Kt.omitka;Kt.zed=(e)=>({...Kt.omitka(e),tone:[-0.07,0.05],mid:0.03,dust:0.14});Kt.taska=(e)=>({...Kt.omitka(e),tone:[-0.22,0.16],dust:0.08});var At=(e)=>Number(e).toFixed(4),M_=`{
#define VIEW(x) texture(prevod, clamp((log2(max(x, 1e-5)) + 8.) / 14., 0., 1.) * RANGE + HALF).rgb
vec3 m = ${At(Cl*b_)} * gl_FragColor.rgb, a = VIEW(vec3(.02)), b = VIEW(vec3(.3)), c = VIEW(m + ${At(1-Cl)} * .02), d = VIEW(m + ${At(1-Cl)} * .3); float k = clamp(dot((d - c) / (b - a), vec3(1. / 3.)), 0., 1.); gl_FragColor = vec4(max(c - k * a, 0.), 1. - k); }`;function S_(e,t,n,i,s){let r=Kt[t](y_[n]),a=x_[n]&&r.bare[1]>0;return e.onBeforeCompile=(o)=>{Object.assign(o.uniforms,i),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 svetlo; uniform float jas; uniform vec3 modra; varying vec3 vSky, vAt, vUp;`).replace("#include <color_vertex>",`#include <color_vertex>
#ifdef USE_COLOR_ALPHA
vColor.rgb *= vColor.rgb;
#endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ float l = svetlo.x * svetlo.x * jas, r = .5 + svetlo.y * 255. / 31., b = clamp((modra.x * r + modra.y) * r + modra.z, .2, 2.4); vSky = l * vec3(r, (1. - .2126 * r - .0722 * b) / .7152, b); } vAt = position; vUp = normal;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D sum; uniform highp sampler3D prevod; varying vec3 vSky, vAt, vUp; float dust = 0., grain = .5, bare = 0.;`).replace("#include <color_fragment>",`#include <color_fragment>
{ vec3 n = abs(vUp), dx = dFdx(vAt), dy = dFdy(vAt); vec2 p, a, b; if (n.z >= n.x && n.z >= n.y) { p = vAt.xy; a = dx.xy; b = dy.xy; } else if (n.x >= n.y) { p = vAt.zy + 3.7; a = dx.zy; b = dy.zy; } else { p = vAt.xz + 7.1; a = dx.xz; b = dy.xz; }
#define AT(k) textureGrad(sum, p * (k), a * (k), b * (k))
vec3 big = AT(vec2(.21)).rgb; grain = AT(vec2(1.12)).g; vec3 c = diffuseColor.rgb; float t = mix(${At(r.tone[0])}, ${At(r.tone[1])}, smoothstep(.30, .72, big.r));
c *= 1. + t + ${At(r.mid)} * (2. * smoothstep(.3, .7, grain) - 1.); c = max(mix(vec3(dot(c, vec3(.2126, .7152, .0722))), c, 1. + .6 * t), 0.);
${a?`bare = ${At(r.bare[1])} * smoothstep(0., .022, AT(vec2(5.75)).b * .62 + AT(vec2(.39)).b * .55 - ${At(r.bare[0])}); c = mix(c, ${ca(r.bc)}, bare);`:""}
${r.flow?`if (n.y < .6) { float r = AT(vec2(.875, .069)).g; c *= mix(vec3(1.), ${ca(r.fc)}, ${At(r.flow)} * smoothstep(.52, .78, r)); }`:""}
c *= mix(vec3(1.), ${ca("#2f281f")}, ${At(r.dirt)} * .8 * (1. - smoothstep(.0, .12, vSky.g)));
dust = smoothstep(.45, .95, vUp.y); c = mix(c, ${ca(r.dc)}, dust * ${At(r.dust)}); diffuseColor.rgb = c; }`).replace("#include <roughnessmap_fragment>",r.rough?`float roughnessFactor = min(1., mix(${At(r.rough[0])}, ${At(r.rough[1])}, smoothstep(.3, .7, grain)) + ${At(r.rough[2])} * dust + .3 * bare);`:`#include <roughnessmap_fragment>
roughnessFactor = min(1., roughnessFactor + .15 * dust);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor *= 1. - bare;`+(s?`
#ifdef USE_MAP
metalnessFactor *= clamp((dot(texture2D(map, vMapUv).rgb, vec3(.2126, .7152, .0722)) - .05) / .2, 0., 1.);
#endif`:"")).replace("#include <lights_fragment_maps>",`#if defined(USE_ENVMAP) && defined(RE_IndirectSpecular)
radiance += getIBLRadiance(geometryViewDir, geometryNormal, material.roughness);
#endif`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= vSky; reflectedLight.indirectSpecular *= mix(.06, 1., clamp(vSky.g * 2.6, 0., 1.));").replace("#include <tonemapping_fragment>",t==="tabule"?M_.replaceAll("RANGE",At((i.prevod.value.image.width-1)/i.prevod.value.image.width)).replaceAll("HALF",At(0.5/i.prevod.value.image.width)):"gl_FragColor.rgb = texture(prevod, clamp((log2(max(gl_FragColor.rgb, 1e-5)) + 8.) / 14., 0., 1.) * RANGE + HALF).rgb;".replace("RANGE",At((i.prevod.value.image.width-1)/i.prevod.value.image.width)).replace("HALF",At(0.5/i.prevod.value.image.width))).replace("#include <colorspace_fragment>","")},e.customProgramCacheKey=()=>t+n+(s?"r":"")+(e.map?"m":""),e}function w_(e,t,n){let i=e**3,s=new Uint8Array(4*i).fill(255);for(let a=0;a<3;a++,n+=i)for(let o=0,l=0;o<i;o++)s[4*o+a]=l=l+t[n+o]&255;let r=new Ps(s,e,e,e);return r.format=sn,r.minFilter=r.magFilter=Cn,r.unpackAlignment=1,r.needsUpdate=!0,r}function T_(e){let t=new Float32Array(32768);for(let i=0;i<64;i++)for(let s=0;s<128;s++)t.set([...e[128*i+(s+32)%128],1],4*(128*i+s));let n=new Wr(t,128,64,sn,kn);return n.mapping=Yi,n.magFilter=n.minFilter=Cn,n.needsUpdate=!0,n}function E_(e,t,n,i){let s=new Map,r=new Kr;return(a,o=!0)=>{if(!s.has(a))s.set(a,new Promise((l)=>r.load(`${e}${a}.webp?v=${t}`,(c)=>{if(n&&!/^(kalendar|hlavni|sum|orloj)/.test(a)&&c.image.width>600){let d=document.createElement("canvas");d.width=c.image.width>>1,d.height=c.image.height>>1,d.getContext("2d").drawImage(c.image,0,0,d.width,d.height),c.image=d}if(o)c.colorSpace=Fr;c.anisotropy=8,i(),l(c)},null,()=>l(null))));return s.get(a)}}function Bd({base:e,version:t,pictures:n,small:i,redraw:s,axes:r,who:a=(o)=>o}){let o=(d)=>`${e}${d}?v=${t}`,l=E_(e+"obr/",n,i,s),c=null,h=null;return async(d)=>{let u=l("sum",!1).then((M)=>(M.wrapS=M.wrapT=ws,M.needsUpdate=!0,M)),[[m,v],[_,f],p]=await Promise.all([c||=Fd(o("spolecne.bin")),Fd(o(d+".bin")),u]),R=[],b=Od(m.g,v,R),w=Od(_.g,f,R),P={sum:{value:p},prevod:{value:h||=w_(m.cube,v,b)},jas:{value:_.light},modra:{value:new I(..._.warm)}},A=new Fn,k={},B=new Map;for(let[M,x,E,O,X,H,Y]of _.rows){let j=R[M],ee=new Uint8Array(2*j.v);for(let z=0;z<2;z++,w+=j.v)for(let J=0,ie=0;J<j.v;J++)ee[2*J+z]=ie=ie+f[w+J]&255;let G=[Y,E,O,H].join("|");if(!B.has(G))B.set(G,[]);B.get(G).push({s:j,L:ee,col:X,name:_.names[x]})}for(let[M,x]of B){let[E,O,X,H]=M.split("|"),Y=x.reduce((_e,S)=>_e+S.s.v,0),j=x.reduce((_e,S)=>_e+S.s.I.length,0),ee=new Float32Array(3*Y),G=new Int8Array(4*Y),z=new Uint8Array(4*Y),J=new Uint8Array(2*Y),ie=X||O==="dlazba"?new Float32Array(2*Y):null,ue=new Uint32Array(j),we=[],Te=0,F=0;for(let _e of x){if(ee.set(_e.s.P,3*Te),G.set(_e.s.N,4*Te),J.set(_e.L,2*Te),ie)if(_e.s.U)ie.set(_e.s.U,2*Te);else for(let fe=0;fe<_e.s.v;fe++)ie[2*(Te+fe)]=_e.s.P[3*fe]/2,ie[2*(Te+fe)+1]=_e.s.P[3*fe+2]/2;let S=[..._e.col.map((fe)=>Math.round(255*Math.sqrt(fe))),255];for(let fe=0;fe<_e.s.v;fe++)z.set(S,4*(Te+fe));for(let fe=0;fe<_e.s.I.length;fe++)ue[F+fe]=_e.s.I[fe]+Te;we.push([F,_e.s.I.length,a(_e.name)]),Te+=_e.s.v,F+=_e.s.I.length}let U=new hn;if(U.setAttribute("position",new bt(ee,3)),U.setAttribute("normal",new bt(G,4,!0)),U.setAttribute("svetlo",new bt(J,2,!0)),ie)U.setAttribute("uv",new bt(ie,2));U.setIndex(new bt(ue,1));let q=S_(new qr({metalness:+H,roughness:1,side:O==="socha"?Qn:Zt}),O,d,P,X==="rete"),re=O==="dlazba"?"dlazba_namesti":X;if(O==="tabule")Object.assign(q,{transparent:!0,depthWrite:!1,blending:Mr,blendSrc:Sr,blendDst:wr});if(re){if(q.color.setRGB(...x[0].col),l(re).then((_e)=>{if(!_e)return;if(O==="dlazba")_e.wrapS=_e.wrapT=ws;q.map=_e,q.color.set(16777215),q.needsUpdate=!0,s()}),O==="socha")q.roughness=0.55,l(re+"_kov",!1).then((_e)=>{if(!_e)return;q.metalnessMap=q.roughnessMap=_e,q.metalness=q.roughness=1,q.needsUpdate=!0,s()})}else U.setAttribute("color",new bt(z,4,!0)),q.vertexColors=!0;let ge=new kt(U,q);ge.userData.parts=rd(we,ee,ue);let xe=(_e)=>{if(!_e)return A;if(!k[_e]){let S=k[_e]=new Fn,[fe,Me,ke,be=0,We]=r[d]?.[_e]||r[_e];S.matrixAutoUpdate=!1,S.userData={x:fe,y:Me,z:be,axis:We&&new I(...We)},xe(ke).add(S)}return k[_e]};xe(E).add(ge)}return{root:A,turn:k,mirror:T_(_.okoli),tri:R.reduce((M,x)=>M+x.I.length/3,0)}}}var Je=null,Hd=null;var{states:Zs,base:Kd,version:A_,room:R_,pictures:C_,about:k_,later:P_}=window.LIC,Le=(e)=>document.querySelector(e),wn=(e)=>[...document.querySelectorAll(e)],Jd=(e,t,n)=>Math.min(n,Math.max(t,e)),qs={cs:0,en:1,de:2},kl={cs:"cs-CZ",en:"en-GB",de:"de-DE"},$d=Math.min(screen.width,screen.height)<700,mt="cs",et=document.documentElement.dataset.state,Ys=(e)=>mt==="cs"?e.replace(/(^|[\s(„])([kosuvzaiKOSUVZAI]) /g,"$1$2 "):e,Gt=(e)=>Ys(e[qs[mt]]),Vt=(e,...t)=>Gt(ii[e+et]||ii[e]).replace(/\{(\d)\}/g,(n,i)=>t[i]),jt={...wl,...Je?.stops},I_=(e,t=1)=>e.toFixed(t).replace(".",mt==="en"?".":","),Ut=new dl({antialias:!0,alpha:!0});Ut.setPixelRatio(Math.min(devicePixelRatio,$d?1.75:2));Ut.toneMapping=bn;Le("#scena").prepend(Ut.domElement);var pn=new Ls,ct=new Bt(30,1,0.1,260),ht=new pl(ct,Ut.domElement);ht.enableDamping=!0;ht.dampingFactor=0.12;ht.minDistance=0.35;ht.maxDistance=90;ht.minAzimuthAngle=-1.2;ht.maxAzimuthAngle=1.2;ht.minPolarAngle=0.5;ht.maxPolarAngle=2.7;var Qd=new Bs(Ut);pn.add(new Jr(16777215,Math.PI));var D_=hs(Tl[0],1,1),z_=hs(Tl[1]+1,1,1)-0.000001,wi=cd({lang:()=>mt,id:()=>et,day:hs,date:Vs,low:D_,high:z_,now:()=>Rd(Date.now()),moved:(e,t)=>{if(Wn=e,tu(),t)va(!0)},step:(e)=>Bl(e),keys:ii.hP?[["P",ii.hP,()=>pa(Zs[(Zs.indexOf(et)+1)%Zs.length])]]:[]}),Nl=ud({lang:()=>mt,id:()=>et}),Wn=wi.D,Pt=!0,si=ds(et,Wn),L_=Bd({base:Kd,version:A_,pictures:C_,small:$d,axes:Ed,redraw:()=>Pt=!0,who:Dd}),Nt={},mn=ad({ren:Ut,cam:ct,orb:ht,roots:[],tip:Le("#nazev"),wide:(e)=>Ml.has(e.split("|")[0])||!!Je?.wide.has(e),redraw:()=>Pt=!0,text:(e)=>{let t=Je&&e.startsWith("stroj/")&&Je.helpOf(e,et);if(t)return[...t[0][1+qs[mt]],t[1]?Gt(t[1]):""].map(Ys);let n=Sl(e.split("|")[0],et);return n&&[...n[1+qs[mt]],n[0]?Gt(bl[n[0]]):""].map(Ys)}});wn(".ikona, #predchozi, #dalsi, #jazyk button").forEach(mn.button);var U_=new I(0,0,1),da=new ot;function eu(){if(!_t||!Je.rest)return;let e=la[Je.rest],t=(n)=>{let{at:i,axis:s}=_t.turn[n].userData;return new ot().makeTranslation(i).multiply(da.makeRotationAxis(s,(s.z<0?-1:1)*fn(si.a[n]-e[n],360)*rn)).multiply(da.makeTranslation(-i.x,-i.y,-i.z))};for(let n in _t.turn){let i=_t.turn[n],s=Je.carried[n];if(i.matrix.copy(t(n)),s)i.matrix.premultiply(t(s));i.matrixWorldNeedsUpdate=!0}Pt=!0}function tu(){si=ds(et,Wn);let e=Nt[et];if(Wt)eu();if(!e)return;for(let t in e.turn){let n=e.turn[t],i=fn(si.a[t]-la[et][t],360),s=si.shift?.[t]||0;if(n.userData.w===i&&n.userData.far===s)continue;n.userData.w=i,n.userData.far=s;let{x:r,y:a,z:o,axis:l}=n.userData,c=la[et][t]*rn;n.matrix.makeTranslation(r,a,o).multiply(da.makeRotationAxis(l||U_,i*rn)).multiply(da.makeTranslation(s*Math.cos(c)-r,s*Math.sin(c)-a,-o)),n.matrixWorldNeedsUpdate=!0,Pt=!0}}var ha=0;async function pa(e){et=e,ha++;let t=ha;if(mn.hide(),ou(),!Fl(Jt))fs("celek");if(document.documentElement.dataset.state=e,history.replaceState(null,"",`../${e}/${location.search}${location.hash}`),si=ds(e,Wn),er(),wi.state(),Nl.state(),!Nt[e]){let n=Le("#nacitam");n.hidden=!1,n.textContent=Vt("loading");try{Nt[e]=await L_(e)}catch(i){if(console.error(i),t===ha)n.textContent=Vt("failed");return}if(Nt[e].root.visible=!1,pn.add(Nt[e].root),!pn.environment)pn.environment=Qd.fromEquirectangular(Nt[e].mirror).texture;Nt[e].mirror.dispose()}if(t!==ha)return;Le("#nacitam").hidden=!0,us(),ma(),tu(),va(!0)}var _t=null,Gd=null,Ks=!1,Pl=!1,Wt,Il="celek";function ma(){let e=Wt,t=e?_t?.root:Nt[et]?.root;for(let i in Nt)Nt[i].root.visible=i===et&&e!=="alone";if(_t){if(_t.root.visible=!!e,e)N_(e),eu()}let n=e==="alone"?Je.side:{mid:0,turn:1.2,far:90};if(ht.minAzimuthAngle=n.mid-n.turn,ht.maxAzimuthAngle=n.mid+n.turn,ht.maxDistance=n.far,Je?.colours)Le("#podle").hidden=!e;if(t)mn.roots([t]),Le("#nacitam").hidden=!!Nt[et]||e==="alone";if(Pt=!0,e&&!_t)F_();ru()}function N_(e){if(Je.shown)_t.root.traverse((t)=>{let n=t.userData,i=n.layer;if(!i)return;t.visible=Je.shown(i,e,et);let s=Je.unknown(i,et),r=t.geometry;if(s===!!n.own)return;if(s){let a=r.attributes.color,o=new Ye(Je.pale).toArray().map((l)=>Math.round(255*Math.sqrt(l)));n.own=[a,t.material.metalness,t.material.roughness],r.setAttribute("color",n.pale||=new bt(a.array.map((l,c)=>o[c%4]??255),4,!0)),t.material.metalness=0,t.material.roughness=0.85}else r.setAttribute("color",n.own[0]),[,t.material.metalness,t.material.roughness]=n.own,n.own=null})}async function F_(){let e=Le("#nacitam");Pl=!1,e.hidden=!1,e.textContent=Vt("loading");try{let t=await(Gd||=Hd(`${Kd}stroj.bin?v=${R_}`,Je.who,async()=>null,Je.around));if(!_t){if(_t=t,t.light=Qd.fromEquirectangular(t.mirror).texture,t.mirror.dispose(),Je.at){let n=new I(...Je.at);t.root.position.copy(n);for(let i in t.turn)t.turn[i].userData.lit.add(n)}if(Ks)t.colours(!0);pn.add(t.root)}if(ma(),Wt==="alone"&&!jt[Jt].room)au()}catch(t){if(console.error(t),Gd=null,Pl=!0,Wt)e.textContent=Vt("failed");ru()}}var nu=new Ls,iu=new kt(new gi(2,2),new dn({vertexShader:"void main() { gl_Position = vec4(position.xy, .99999, 1.); }",fragmentShader:"void main() { gl_FragColor = vec4(vec3(.93, .92, .89) * .62, .62); }",transparent:!0,premultipliedAlpha:!0,depthWrite:!1,depthFunc:Zi,toneMapped:!1}));iu.frustumCulled=!1;nu.add(iu);function O_(){let e=Wt,t=Nt[et];if(!e||!_t)return Ut.render(pn,ct);let n=pn.environment,i=_t.root,s=e==="through";if(s)i.visible=!1,Ut.render(pn,ct),Ut.autoClear=!1,Ut.render(nu,ct),Ut.clearDepth(),t.root.visible=!1,i.visible=!0,_t.front(0.6);if(pn.environment=_t.light,Ut.render(pn,ct),pn.environment=n,s)_t.front(0),Ut.autoClear=!0,t.root.visible=!0}var Dl={lic:void 0,oba:"through",stroj:"alone"},Vd=(e)=>Object.keys(jt).find((t)=>jt[t].room===e),zl=Je&&{oba:Vd("through"),stroj:Vd("alone")},su=Je&&md({lang:()=>mt,kind:Je.kind,put:B_});function ru(){let e=Pl&&!!Wt;su?.light(e?Wt==="alone"?"":"lic":Object.keys(Dl).find((t)=>Dl[t]===Wt),e)}function B_(e){let t=Dl[e],n=t==="alone"?Je.side:{mid:0,turn:1.2},i=jt[Jt].room;if(!(Math.abs(fn(ht.getAzimuthalAngle()-n.mid+Math.PI,2*Math.PI)-Math.PI)<=n.turn&&!Object.values(zl).includes(Jt)&&(t||!i)&&(t==="alone"||Wt!=="alone"||ct.position.z>1)))return fs(t?zl[e]:Fl(Il)?Il:"celek");if(Wt=t,mn.hide(),ma(),us(),ga(),t==="alone"&&_t)au()}var au=()=>{if(yl([_t.root],ct)<vd)fs(zl.stroj)},Fl=(e)=>!jt[e].only||jt[e].only===et,ri=[],Jt="celek",Rt=null,Js=-1,Ti=!1,Ll=!1,ua=!0,H_=()=>{for(let[e,t,n]of[["mriz",Ti,"aGrille"],["sklo",!ua,"aGlass"]]){let i=Le("#"+e);if(i)i.textContent=Vt(i.dataset.t=t?n+"Back":n),i.disabled=Wt==="alone"}},us=()=>{let{mriz:e,sklo:t}=Nt[et]?.turn||{};if(e)e.visible=!Ti;if(t)t.visible=ua;for(let n in qs){let i=Nt[et]?.turn["napis_"+n];if(i)i.visible=n===mt}H_(),Pt=!0},Ol=(e)=>e.width<800||Ei.on?0:Math.min(Le("#nahore").getBoundingClientRect().right-e.left,0.45*e.width);function Qs(e,t){let{tall:n}=jt[e],i=Tn(jt[e],"view"),s=Le("#scena").getBoundingClientRect(),r=Math.tan(ct.fov/2*rn),a=(s.width-Ol(s))/s.height,o=s.width<800&&!Ei.on,l=o?0.25:0,[c,[h,d],u]=i||El[e];if(n&&h/a>1.1*d/(1-l))[c,[h,d]]=n;let m=new I(...c),v=new I(...u).normalize();if(e==="malby")m.x=zd[Js<0?0:1],v.x*=-Js;Ei.framed(m.toArray(),h,d);let _=Math.max(d/(1-l),h/a)/(2*r)*1.05;m.y+=_*r*l;let f=m.clone().addScaledVector(v,_),p=t||matchMedia("(prefers-reduced-motion: reduce)").matches;if(Rt=p?null:{a:ct.position.clone(),b:f,ta:ht.target.clone(),tb:m,u:0},p)ct.position.copy(f),ht.target.copy(m),ht.update();Pt=!0}var Tn=(e,t)=>e[t+et]||e[t];function ga(){let e=jt[Jt],t=ri.indexOf(Jt),n=Le("#zast-akce"),i=Tn(e,"act");Le("#zast-poradi").textContent=Vt("nth",t+1,ri.length),Le("#zast-nazev").textContent=Gt(Tn(e,"h")),Le("#zast-text").textContent=Gt(Tn(e,"t")),Le("#zast-text").scrollTop=0,Le("#zastavka").toggleAttribute("data-dlouha",!!e.long);let s=Tn(e,"more");if(s){let o=document.createElement("a");o.className="vic",o.href=s.to[qs[mt]],o.textContent=Gt(s.t),Le("#zast-text").append(" ",o)}if(n.hidden=!i,i)n.textContent=Vt(Ti&&i==="aGrille"?i+"Back":i);for(let o of wn("#zastavky button"))o.setAttribute("aria-pressed",o.dataset.view===Jt),o.textContent=Gt(Tn(jt[o.dataset.view],"b"));Le("#stav").textContent=e.note?Gt(e.note):Vt("note"),Le("#predchozi").disabled=!t,Le("#dalsi").disabled=t===ri.length-1;let r=Le(`#zastavky [data-view=${Jt}]`),a=Le("#zastavky");a.scrollTo({left:r.offsetLeft-(a.clientWidth-r.offsetWidth)/2})}var fs=(e,t)=>{let n=jt[e].room,i=n==="alone"!==(Wt==="alone");if(mn.hide(),Jt=e,Wt=n,!n)Il=e;if(Js=-1,e==="mriz")Ll=!1;Ti=Ll||!!jt[e].clear,us(),ma(),Qs(e,t||i),ga()},Bl=(e)=>fs(ri[Jd(ri.indexOf(Jt)+e,0,ri.length-1)]);function ou(){ri=Object.keys(jt).filter(Fl),Le("#zastavky").replaceChildren(...ri.map((e)=>{let t=document.createElement("button");return t.dataset.view=e,t.onclick=()=>fs(e),t}))}Le("#predchozi").onclick=()=>Bl(-1);Le("#dalsi").onclick=()=>Bl(1);var{go:Hl,play:Gl,speeds:Vl}=wi,Xs=(e)=>()=>{Vl(e),Gl(!0)},Wd=(e)=>{Hl(e),Vl(1),Gl(!0)},lu={aHour:Xs(60),aDay:Xs(1440),aWheels:Xs(8640),aMoon:Xs(86400),aPlanets:Xs(2592000),aStrike:()=>Wd((Math.floor(Wn*24+0.0011111111111111111)+1)/24-0.00003472222222222222),aMidnight:()=>Wd(Math.floor(Wn+0.000046296296296296294)+1-0.00003472222222222222),aMonth:()=>Hl(Wn+30),aWall:()=>{Js=-Js,Qs("malby")},aGrille:()=>{Ti=Ll=!Ti,mn.hide(),us(),ga()}};Le("#zast-akce").onclick=()=>lu[Tn(jt[Jt],"act")]?.();Le("#mriz").onclick=lu.aGrille;if(!ii.aGlass)Le("#sklo").remove();else Le("#sklo").onclick=()=>{ua=!ua,mn.hide(),us()};if(!Je?.colours)Le("#podle").remove();else wn("#barvy button").forEach((e,t)=>e.onclick=()=>{Ks=!!t,_t?.colours(Ks),Pt=!0,er()});var jd=0,Ul=([,,e])=>!e||e===et;function va(e){let t=performance.now();if(!e&&t-jd<120)return;jd=t;let n=si.s,i=Vs(Wn),s=Math.floor(n.t*3600+0.001),r=(h)=>String(h).padStart(2,"0"),a=(h,d)=>{let u=Le(h);if(u.textContent!==d)u.textContent=d},o=(h)=>i.toLocaleDateString(kl[mt],{...h,timeZone:"UTC"}),l=`${Math.floor(s/3600)}:${r(Math.floor(s/60)%60)}`,c={now:si,s:n,state:et,lang:mt,say:Gt,nr:I_,day:o,hm:l};for(let[h,d]of[[Al,"h"],[Rl,"r"]])h.filter(Ul).forEach(([,u],m)=>a(`#${d}-${m}`,u(c)))}var Xd=(e,t)=>{let n=document.createElement("dt"),i=document.createElement("dd");return n.textContent=Vt(e),i.id=t,[n,i]};for(let e of Zs){let t=document.createElement("button");t.dataset.state=e,t.textContent=ii["label"+e]?.[0]||e,t.onclick=()=>e!==et&&pa(e),Le("#stavy").append(t)}Le("#stavy").hidden=Zs.length<2;function er(){document.documentElement.lang=mt,document.title=Vt("name")+" – "+Vt("over"),Le("#jmeno").textContent=Vt("name"),Le("#zverejneni").textContent=Ys(k_[et][mt])+(Je?" "+Gt(Tn(Je,"about")):"");for(let n of wn("[data-t]"))n.textContent=Vt(n.dataset.t);if(Je&&Tn(Je,"stands"))Le("[data-t=moves2]").textContent+=" "+Gt(Tn(Je,"stands"));for(let n of wn("[data-l]"))n.setAttribute("aria-label",Vt(n.dataset.l));if(Je?.credits)Le("[data-t=author]").textContent+=" "+Gt(Je.credits);if(Je?.colours){let n=Je.colours,i=Le("#legenda");Le("#barvy-nadpis").textContent=Gt(n.h),wn("#barvy button").forEach((s,r)=>{s.textContent=Gt(n.b[r]),s.setAttribute("aria-pressed",!!r===Ks)}),i.hidden=!Ks,i.replaceChildren(...n.list.map(([s,r])=>{let a=document.createElement("li"),o=document.createElement("i");return o.style.background=s,a.append(o,Gt(r)),a}))}Le("#zpet").href="../"+(mt==="cs"?"":mt+"/")+"#v"+et;for(let n of wn("#jazyk button"))n.setAttribute("aria-pressed",n.lang===mt);for(let n of wn("#stavy button"))n.setAttribute("aria-pressed",n.dataset.state===et);Le("#hud").replaceChildren(...Al.filter(Ul).map(([n],i)=>{let s=document.createElement("div");return s.append(...Xd(n,"h-"+i)),s})),Le("#cisla").replaceChildren(...Rl.filter(Ul).flatMap(([n],i)=>Xd(n,"r-"+i)));let e=Le("#pozdeji"),t=e.querySelector("img");if(e.hidden=et!==Td,!e.hidden){if(t.alt=Vt("later"),e.querySelector("figcaption").textContent=Ys(P_[mt]),!t.src)t.src=t.dataset.src}wi.words(),Nl.words(),su?.words(),Ei.words(),ga(),va(!0),us(),vl(Le("#jmeno"))}var fa=Le("#panel-btn"),Zd=wn("[data-tab]");fa.onclick=()=>{let e=document.body.classList.toggle("bez-panelu");fa.setAttribute("aria-expanded",!e)};Le("#lab-zavrit").onclick=()=>{fa.click(),fa.focus()};Zd.forEach((e)=>e.onclick=()=>{for(let t of Zd)t.setAttribute("aria-selected",t===e);for(let t of wn("[data-panel]"))t.hidden=t.dataset.panel!==e.dataset.tab});Le("#vzhled").onclick=()=>{let e=document.documentElement.dataset.vzhled==="tmavy"?"svetly":"tmavy";document.documentElement.dataset.vzhled=e;try{localStorage.vzhled=e}catch{}};Le("#napoveda-btn").onclick=()=>Le("#napoveda").showModal();var Ei=fd({lang:()=>mt,cam:ct,orb:ht,help:mn,size:()=>Wl(),covered:(e)=>[Ol(e),e.width<800?0.25:0],whole:El.celek||Tn(jt.celek,"view"),again:()=>Qs(Jt,!0),hold:()=>{if(Rt)ct.position.copy(Rt.b),ht.target.copy(Rt.tb),Rt=null;let e=$s;return()=>{$s=e}}}),cu=()=>{let e=location.hash.slice(1);try{if(!kl[e])e=localStorage.jazyk}catch{}return kl[e]?e:"cs"};wn("#jazyk button").forEach((e)=>e.onclick=()=>{mn.hide(),mt=e.lang,er(),history.replaceState(null,"",mt==="cs"?location.pathname+location.search:"#"+mt);try{localStorage.jazyk=mt}catch{}});addEventListener("hashchange",()=>{mn.hide(),mt=cu(),er()});var $s=!0;function Wl(){let e=Le("#scena").getBoundingClientRect();if(!e.width||!e.height)return;vl(Le("#jmeno")),Ut.setSize(e.width,e.height),ct.aspect=e.width/e.height;let t=Ol(e);if(t)ct.setViewOffset(e.width,e.height,-t/2,0,e.width,e.height);else ct.clearViewOffset();if(ct.updateProjectionMatrix(),Ei.on)Ei.fit();else if($s)Qs(Jt,!0);Pt=!0}gd();mt=cu();ou();er();new ResizeObserver(Wl).observe(Le("#scena"));Wl();ht.addEventListener("start",()=>{$s=!1,Rt=null});pa(et);var qd=performance.now(),G_=new Pn(new I(-14,0.3,-1),new I(24,26,4)),V_=Je&&new Pn(...Je.side.box.map((e)=>new I(...e))),Yd=new I;Ut.setAnimationLoop((e)=>{let t=Math.min(1,(e-qd)/1000),n=Wt==="alone",i=n?V_:G_,s=n?Je.side.ground:0.25;if(qd=e,wi.tick(t),Rt){$s=!1,mn.hide(),Rt.u=Math.min(1,Rt.u+t/0.7);let r=Rt.u*Rt.u*(3-2*Rt.u);if(ct.position.lerpVectors(Rt.a,Rt.b,r),ht.target.lerpVectors(Rt.ta,Rt.tb,r),Rt.u===1)Rt=null;Pt=!0}else if(!i.containsPoint(ht.target))Yd.copy(ht.target),i.clampPoint(ht.target,ht.target),ct.position.add(ht.target).sub(Yd),Pt=!0;if(ht.update())Pt=!0;if(ct.position.y<s)ct.position.y=s,Pt=!0;{let r=Jd(ct.position.distanceTo(ht.target)*0.05,0.03,1);if(Math.abs(r-ct.near)>0.1*ct.near)ct.near=r,ct.updateProjectionMatrix(),Pt=!0}if(Pt&&(n?_t:Nt[et]))O_(),Pt=!1;if(wi.run)va()});window.__lic={time:wi,music:Nl,help:mn,bare:Ei,M:Nt,get open(){return Ti},get at(){return Jt},get mode(){return Wt||""},reach:()=>_t?yl([_t.root],ct):0,get room(){return _t},ren:Ut,cam:ct,orb:ht,sc:pn,view:fs,look:Qs,go:Hl,play:Gl,speeds:Vl,change:pa,angles:ds,get D(){return Wn},get state(){return et},get now(){return si},draw:()=>{Pt=!0}};
