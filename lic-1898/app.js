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
var Mh="180",qn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Jn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Th=0,ja=1,kh=2;var Va=1,Eh=2,Tn=3,Yn=0,nn=1,Dt=2,$n=0,Ss=1,Xa=2,Za=3,Ka=4,wr=5,Vi=100,Ah=101,Rh=102,zh=103,Ch=104,Ph=200,Mr=201,Dh=202,Ih=203,Lh=204,Tr=205,Uh=206,Fh=207,Nh=208,Oh=209,Bh=210,Hh=211,Gh=212,Wh=213,jh=214,kr=0,Er=1,Ar=2,ws=3,Rr=4,zr=5,Xi=6,Cr=7,Vh=0,Xh=1,Zh=2,_n=0,Kh=1,qh=2,Jh=3,Yh=4,$h=5,Qh=6,ec=7;var Zi=301,di=302,Ki=303,Pr=304,Ms=306,qi=1000,tc=1001,nc=1002,Ji=1003,ic=1004;var Ts=1005;var kn=1006,Dr=1007;var Yi=1008;var Qn=1009,sc=1010,rc=1011,ks=1012,qa=1013,$i=1014,En=1015,Es=1016,Ja=1017,Ya=1018,Qi=1020,ac=35902,oc=35899,lc=1021,hc=1022,sn=1023,Ir=1026,As=1027,cc=1028,$a=1029,dc=1030,Qa=1031;var eo=1033,Lr=33776,Ur=33777,Fr=33778,Nr=33779,to=35840,no=35841,io=35842,so=35843,ro=36196,ao=37492,oo=37496,lo=37808,ho=37809,co=37810,uo=37811,fo=37812,po=37813,mo=37814,go=37815,vo=37816,yo=37817,_o=37818,bo=37819,xo=37820,So=37821,wo=36492,Mo=36494,To=36495,ko=36283,Eo=36284,Ao=36285,Ro=36286;var uc=3201;var fc=0,pc=1,ui="",Rs="srgb",zs="srgb-linear",zo="linear",ft="srgb";var mc=512,gc=513,vc=514,Co=515,yc=516,_c=517,bc=518,xc=519;var Po="300 es",Do=2000;class Fn{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sh=1234567,bs=Math.PI/180,Gi=180/Math.PI;function es(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ct[e&255]+Ct[e>>8&255]+Ct[e>>16&255]+Ct[e>>24&255]+"-"+Ct[t&255]+Ct[t>>8&255]+"-"+Ct[t>>16&15|64]+Ct[t>>24&255]+"-"+Ct[n&63|128]+Ct[n>>8&255]+"-"+Ct[n>>16&255]+Ct[n>>24&255]+Ct[i&255]+Ct[i>>8&255]+Ct[i>>16&255]+Ct[i>>24&255]).toLowerCase()}function Ke(e,t,n){return Math.max(t,Math.min(n,e))}function Io(e,t){return(e%t+t)%t}function _u(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function bu(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function xs(e,t,n){return(1-n)*e+n*t}function xu(e,t,n,i){return xs(e,t,1-Math.exp(-n*i))}function Su(e,t=1){return t-Math.abs(Io(e,t*2)-t)}function wu(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function Mu(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function Tu(e,t){return e+Math.floor(Math.random()*(t-e+1))}function ku(e,t){return e+Math.random()*(t-e)}function Eu(e){return e*(0.5-Math.random())}function Au(e){if(e!==void 0)sh=e;let t=sh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ru(e){return e*bs}function zu(e){return e*Gi}function Cu(e){return(e&e-1)===0&&e!==0}function Pu(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function Du(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Iu(e,t,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),l=a(n/2),h=r((t+i)/2),c=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),m=r((i-t)/2),v=a((i-t)/2);switch(s){case"XYX":e.set(o*c,l*d,l*u,o*h);break;case"YZY":e.set(l*u,o*c,l*d,o*h);break;case"ZXZ":e.set(l*d,l*u,o*c,o*h);break;case"XZX":e.set(o*c,l*v,l*m,o*h);break;case"YXY":e.set(l*m,o*c,l*v,o*h);break;case"ZYZ":e.set(l*v,l*m,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bi(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error("Invalid component type.")}}function Ot(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error("Invalid component type.")}}var Lo={DEG2RAD:bs,RAD2DEG:Gi,generateUUID:es,clamp:Ke,euclideanModulo:Io,mapLinear:_u,inverseLerp:bu,lerp:xs,damp:xu,pingpong:Su,smoothstep:wu,smootherstep:Mu,randInt:Tu,randFloat:ku,randFloatSpread:Eu,seededRandom:Au,degToRad:Ru,radToDeg:zu,isPowerOfTwo:Cu,ceilPowerOfTwo:Pu,floorPowerOfTwo:Du,setQuaternionFromProperEuler:Iu,normalize:Ot,denormalize:Bi};class Ge{constructor(e=0,t=0){Ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class bn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],h=n[i+2],c=n[i+3],d=s[r+0],u=s[r+1],m=s[r+2],v=s[r+3];if(a===0){e[t+0]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c;return}if(a===1){e[t+0]=d,e[t+1]=u,e[t+2]=m,e[t+3]=v;return}if(c!==v||o!==d||l!==u||h!==m){let y=1-a,f=o*d+l*u+h*m+c*v,p=f>=0?1:-1,k=1-f*f;if(k>Number.EPSILON){let w=Math.sqrt(k),C=Math.atan2(w,f*p);y=Math.sin(y*C)/w,a=Math.sin(a*C)/w}let x=a*p;if(o=o*y+d*x,l=l*y+u*x,h=h*y+m*x,c=c*y+v*x,y===1-a){let w=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=w,l*=w,h*=w,c*=w}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],h=n[i+3],c=s[r],d=s[r+1],u=s[r+2],m=s[r+3];return e[t]=a*m+h*c+o*u-l*d,e[t+1]=o*m+h*d+l*c-a*u,e[t+2]=l*m+h*u+a*d-o*c,e[t+3]=h*m-a*c-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),h=a(i/2),c=a(s/2),d=o(n/2),u=o(i/2),m=o(s/2);switch(r){case"XYZ":this._x=d*h*c+l*u*m,this._y=l*u*c-d*h*m,this._z=l*h*m+d*u*c,this._w=l*h*c-d*u*m;break;case"YXZ":this._x=d*h*c+l*u*m,this._y=l*u*c-d*h*m,this._z=l*h*m-d*u*c,this._w=l*h*c+d*u*m;break;case"ZXY":this._x=d*h*c-l*u*m,this._y=l*u*c+d*h*m,this._z=l*h*m+d*u*c,this._w=l*h*c-d*u*m;break;case"ZYX":this._x=d*h*c-l*u*m,this._y=l*u*c+d*h*m,this._z=l*h*m-d*u*c,this._w=l*h*c+d*u*m;break;case"YZX":this._x=d*h*c+l*u*m,this._y=l*u*c+d*h*m,this._z=l*h*m-d*u*c,this._w=l*h*c-d*u*m;break;case"XZY":this._x=d*h*c-l*u*m,this._y=l*u*c-d*h*m,this._z=l*h*m+d*u*c,this._w=l*h*c+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],c=t[10],d=n+a+c;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(h-o)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>a&&n>c){let u=2*Math.sqrt(1+n-a-c);this._w=(h-o)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(a>c){let u=2*Math.sqrt(1+a-n-c);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(o+h)/u}else{let u=2*Math.sqrt(1+c-n-a);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(o+h)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:h}=t;return this._x=n*h+r*a+i*l-s*o,this._y=i*h+r*o+s*a-n*l,this._z=s*h+r*l+n*o-i*a,this._w=r*h-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,r=this._w,a=r*e._w+n*e._x+i*e._y+s*e._z;if(a<0)this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a;else this.copy(e);if(a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let o=1-a*a;if(o<=Number.EPSILON){let u=1-t;return this._w=u*r+t*this._w,this._x=u*n+t*this._x,this._y=u*i+t*this._y,this._z=u*s+t*this._z,this.normalize(),this}let l=Math.sqrt(o),h=Math.atan2(l,a),c=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=r*c+this._w*d,this._x=n*c+this._x*d,this._y=i*c+this._y*d,this._z=s*c+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,n=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),h=2*(a*t-s*i),c=2*(s*n-r*t);return this.x=t+o*l+r*c-a*h,this.y=n+o*h+a*l-s*c,this.z=i+o*c+s*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sa.copy(this).projectOnVector(e),this.sub(Sa)}reflect(e){return this.sub(Sa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Sa=new P,rh=new bn;class We{constructor(e,t,n,i,s,r,a,o,l){if(We.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=o,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],h=n[4],c=n[7],d=n[2],u=n[5],m=n[8],v=i[0],y=i[3],f=i[6],p=i[1],k=i[4],x=i[7],w=i[2],C=i[5],A=i[8];return s[0]=r*v+a*p+o*w,s[3]=r*y+a*k+o*C,s[6]=r*f+a*x+o*A,s[1]=l*v+h*p+c*w,s[4]=l*y+h*k+c*C,s[7]=l*f+h*x+c*A,s[2]=d*v+u*p+m*w,s[5]=d*y+u*k+m*C,s[8]=d*f+u*x+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],h=e[8];return t*r*h-t*a*l-n*s*h+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],h=e[8],c=h*r-a*l,d=a*o-h*s,u=l*s-r*o,m=t*c+n*d+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=c*v,e[1]=(i*l-h*n)*v,e[2]=(a*n-i*r)*v,e[3]=d*v,e[4]=(h*t-i*o)*v,e[5]=(i*s-a*t)*v,e[6]=u*v,e[7]=(n*o-l*t)*v,e[8]=(r*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(wa.makeScale(e,t)),this}rotate(e){return this.premultiply(wa.makeRotation(-e)),this}translate(e,t){return this.premultiply(wa.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var wa=new We;function Uo(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Wi(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Sc(){let e=Wi("canvas");return e.style.display="block",e}var ah={};function ji(e){if(e in ah)return;ah[e]=!0,console.warn(e)}function wc(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var oh=new We().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),lh=new We().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Lu(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=Ln(s.r),s.g=Ln(s.g),s.b=Ln(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ji("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ji("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,r)}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:oh,fromXYZ:lh,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:oh,fromXYZ:lh,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var $e=Lu();function Ln(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Hi(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Ei;class Fo{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Ei===void 0)Ei=Wi("canvas");Ei.width=e.width,Ei.height=e.height;let i=Ei.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Ei}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Wi("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Ln(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Ln(t[n]/255)*255);else t[n]=Ln(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Uu=0;class Cs{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(t instanceof VideoFrame)e.set(t.displayHeight,t.displayWidth,0);else if(t!==null)e.set(t.width,t.height,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Ma(i[r].image));else s.push(Ma(i[r]))}else s=Ma(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Ma(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return Fo.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var Fu=0,Ta=new P;class Rt extends Fn{constructor(e=Rt.DEFAULT_IMAGE,t=Rt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Rt.DEFAULT_ANISOTROPY,h=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=es(),this.name="",this.source=new Cs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(Ta).x}get height(){return this.source.getSize(Ta).y}get depth(){return this.source.getSize(Ta).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Rt.DEFAULT_IMAGE=null;Rt.DEFAULT_MAPPING=300;Rt.DEFAULT_ANISOTROPY=1;class bt{constructor(e=0,t=0,n=0,i=1){bt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);if(t<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/t,this.y=e.y/t,this.z=e.z/t;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],h=o[4],c=o[8],d=o[1],u=o[5],m=o[9],v=o[2],y=o[6],f=o[10];if(Math.abs(h-d)<0.01&&Math.abs(c-v)<0.01&&Math.abs(m-y)<0.01){if(Math.abs(h+d)<0.1&&Math.abs(c+v)<0.1&&Math.abs(m+y)<0.1&&Math.abs(l+u+f-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let k=(l+1)/2,x=(u+1)/2,w=(f+1)/2,C=(h+d)/4,A=(c+v)/4,z=(m+y)/4;if(k>x&&k>w)if(k<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(k),i=C/n,s=A/n;else if(x>w)if(x<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(x),n=C/i,s=z/i;else if(w<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(w),n=A/s,i=z/s;return this.set(n,i,s,t),this}let p=Math.sqrt((y-m)*(y-m)+(c-v)*(c-v)+(d-h)*(d-h));if(Math.abs(p)<0.001)p=1;return this.x=(y-m)/p,this.y=(c-v)/p,this.z=(d-h)/p,this.w=Math.acos((l+u+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class No extends Fn{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new Rt(i);this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(e!==null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Cs(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null)this.depthTexture=e.depthTexture.clone();return this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Nn extends No{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class Or extends Rt{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ps extends Rt{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class An{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pn.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,pn);else pn.fromBufferAttribute(s,r);pn.applyMatrix4(e.matrixWorld),this.expandByPoint(pn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();sr.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();sr.copy(n.boundingBox)}sr.applyMatrix4(e.matrixWorld),this.union(sr)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pn),pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gs),rr.subVectors(this.max,gs),Ai.subVectors(e.a,gs),Ri.subVectors(e.b,gs),zi.subVectors(e.c,gs),Wn.subVectors(Ri,Ai),jn.subVectors(zi,Ri),oi.subVectors(Ai,zi);let t=[0,-Wn.z,Wn.y,0,-jn.z,jn.y,0,-oi.z,oi.y,Wn.z,0,-Wn.x,jn.z,0,-jn.x,oi.z,0,-oi.x,-Wn.y,Wn.x,0,-jn.y,jn.x,0,-oi.y,oi.x,0];if(!ka(t,Ai,Ri,zi,rr))return!1;if(t=[1,0,0,0,1,0,0,0,1],!ka(t,Ai,Ri,zi,rr))return!1;return ar.crossVectors(Wn,jn),t=[ar.x,ar.y,ar.z],ka(t,Ai,Ri,zi,rr)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(pn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zn),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var zn=[new P,new P,new P,new P,new P,new P,new P,new P],pn=new P,sr=new An,Ai=new P,Ri=new P,zi=new P,Wn=new P,jn=new P,oi=new P,gs=new P,rr=new P,ar=new P,li=new P;function ka(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){li.fromArray(e,r);let o=s.x*Math.abs(li.x)+s.y*Math.abs(li.y)+s.z*Math.abs(li.z),l=t.dot(li),h=n.dot(li),c=i.dot(li);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Nu=new An,vs=new P,Ea=new P;class Ds{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Nu.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vs.subVectors(e,this.center);let t=vs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(vs,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Ea.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vs.copy(e.center).add(Ea)),this.expandByPoint(vs.copy(e.center).sub(Ea));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Cn=new P,Aa=new P,or=new P,Vn=new P,Ra=new P,lr=new P,za=new P;class ts{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Cn.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Cn.copy(this.origin).addScaledVector(this.direction,t),Cn.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Aa.copy(e).add(t).multiplyScalar(0.5),or.copy(t).sub(e).normalize(),Vn.copy(this.origin).sub(Aa);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(or),a=Vn.dot(this.direction),o=-Vn.dot(or),l=Vn.lengthSq(),h=Math.abs(1-r*r),c,d,u,m;if(h>0)if(c=r*o-a,d=r*a-o,m=s*h,c>=0)if(d>=-m)if(d<=m){let v=1/h;c*=v,d*=v,u=c*(c+r*d+2*a)+d*(r*c+d+2*o)+l}else d=s,c=Math.max(0,-(r*d+a)),u=-c*c+d*(d+2*o)+l;else d=-s,c=Math.max(0,-(r*d+a)),u=-c*c+d*(d+2*o)+l;else if(d<=-m)c=Math.max(0,-(-r*s+a)),d=c>0?-s:Math.min(Math.max(-s,-o),s),u=-c*c+d*(d+2*o)+l;else if(d<=m)c=0,d=Math.min(Math.max(-s,-o),s),u=d*(d+2*o)+l;else c=Math.max(0,-(r*s+a)),d=c>0?s:Math.min(Math.max(-s,-o),s),u=-c*c+d*(d+2*o)+l;else d=r>0?-s:s,c=Math.max(0,-(r*d+a)),u=-c*c+d*(d+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,c);if(i)i.copy(Aa).addScaledVector(or,d);return u}intersectSphere(e,t){Cn.subVectors(e.center,this.origin);let n=Cn.dot(this.direction),i=Cn.dot(Cn)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,d=this.origin;if(l>=0)n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l;else n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l;if(h>=0)s=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h;else s=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(c>=0)a=(e.min.z-d.z)*c,o=(e.max.z-d.z)*c;else a=(e.max.z-d.z)*c,o=(e.min.z-d.z)*c;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Cn)!==null}intersectTriangle(e,t,n,i,s){Ra.subVectors(t,e),lr.subVectors(n,e),za.crossVectors(Ra,lr);let r=this.direction.dot(za),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Vn.subVectors(this.origin,e);let o=a*this.direction.dot(lr.crossVectors(Vn,lr));if(o<0)return null;let l=a*this.direction.dot(Ra.cross(Vn));if(l<0)return null;if(o+l>r)return null;let h=-a*Vn.dot(za);if(h<0)return null;return this.at(h/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ot{constructor(e,t,n,i,s,r,a,o,l,h,c,d,u,m,v,y){if(ot.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,h,c,d,u,m,v,y)}set(e,t,n,i,s,r,a,o,l,h,c,d,u,m,v,y){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=s,f[5]=r,f[9]=a,f[13]=o,f[2]=l,f[6]=h,f[10]=c,f[14]=d,f[3]=u,f[7]=m,f[11]=v,f[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ot().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ci.setFromMatrixColumn(e,0).length(),s=1/Ci.setFromMatrixColumn(e,1).length(),r=1/Ci.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),h=Math.cos(s),c=Math.sin(s);if(e.order==="XYZ"){let d=r*h,u=r*c,m=a*h,v=a*c;t[0]=o*h,t[4]=-o*c,t[8]=l,t[1]=u+m*l,t[5]=d-v*l,t[9]=-a*o,t[2]=v-d*l,t[6]=m+u*l,t[10]=r*o}else if(e.order==="YXZ"){let d=o*h,u=o*c,m=l*h,v=l*c;t[0]=d+v*a,t[4]=m*a-u,t[8]=r*l,t[1]=r*c,t[5]=r*h,t[9]=-a,t[2]=u*a-m,t[6]=v+d*a,t[10]=r*o}else if(e.order==="ZXY"){let d=o*h,u=o*c,m=l*h,v=l*c;t[0]=d-v*a,t[4]=-r*c,t[8]=m+u*a,t[1]=u+m*a,t[5]=r*h,t[9]=v-d*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let d=r*h,u=r*c,m=a*h,v=a*c;t[0]=o*h,t[4]=m*l-u,t[8]=d*l+v,t[1]=o*c,t[5]=v*l+d,t[9]=u*l-m,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let d=r*o,u=r*l,m=a*o,v=a*l;t[0]=o*h,t[4]=v-d*c,t[8]=m*c+u,t[1]=c,t[5]=r*h,t[9]=-a*h,t[2]=-l*h,t[6]=u*c+m,t[10]=d-v*c}else if(e.order==="XZY"){let d=r*o,u=r*l,m=a*o,v=a*l;t[0]=o*h,t[4]=-c,t[8]=l*h,t[1]=d*c+v,t[5]=r*h,t[9]=u*c-m,t[2]=m*c-u,t[6]=a*h,t[10]=v*c+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ou,e,Bu)}lookAt(e,t,n){let i=this.elements;if(en.subVectors(e,t),en.lengthSq()===0)en.z=1;if(en.normalize(),Xn.crossVectors(n,en),Xn.lengthSq()===0){if(Math.abs(n.z)===1)en.x+=0.0001;else en.z+=0.0001;en.normalize(),Xn.crossVectors(n,en)}return Xn.normalize(),hr.crossVectors(en,Xn),i[0]=Xn.x,i[4]=hr.x,i[8]=en.x,i[1]=Xn.y,i[5]=hr.y,i[9]=en.y,i[2]=Xn.z,i[6]=hr.z,i[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],h=n[1],c=n[5],d=n[9],u=n[13],m=n[2],v=n[6],y=n[10],f=n[14],p=n[3],k=n[7],x=n[11],w=n[15],C=i[0],A=i[4],z=i[8],O=i[12],S=i[1],b=i[5],E=i[9],N=i[13],W=i[2],B=i[6],Z=i[10],j=i[14],Q=i[3],H=i[7],D=i[11],q=i[15];return s[0]=r*C+a*S+o*W+l*Q,s[4]=r*A+a*b+o*B+l*H,s[8]=r*z+a*E+o*Z+l*D,s[12]=r*O+a*N+o*j+l*q,s[1]=h*C+c*S+d*W+u*Q,s[5]=h*A+c*b+d*B+u*H,s[9]=h*z+c*E+d*Z+u*D,s[13]=h*O+c*N+d*j+u*q,s[2]=m*C+v*S+y*W+f*Q,s[6]=m*A+v*b+y*B+f*H,s[10]=m*z+v*E+y*Z+f*D,s[14]=m*O+v*N+y*j+f*q,s[3]=p*C+k*S+x*W+w*Q,s[7]=p*A+k*b+x*B+w*H,s[11]=p*z+k*E+x*Z+w*D,s[15]=p*O+k*N+x*j+w*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],h=e[2],c=e[6],d=e[10],u=e[14],m=e[3],v=e[7],y=e[11],f=e[15];return m*(+s*o*c-i*l*c-s*a*d+n*l*d+i*a*u-n*o*u)+v*(+t*o*u-t*l*d+s*r*d-i*r*u+i*l*h-s*o*h)+y*(+t*l*c-t*a*u-s*r*c+n*r*u+s*a*h-n*l*h)+f*(-i*a*h-t*o*c+t*a*d+i*r*c-n*r*d+n*o*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],h=e[8],c=e[9],d=e[10],u=e[11],m=e[12],v=e[13],y=e[14],f=e[15],p=c*y*l-v*d*l+v*o*u-a*y*u-c*o*f+a*d*f,k=m*d*l-h*y*l-m*o*u+r*y*u+h*o*f-r*d*f,x=h*v*l-m*c*l+m*a*u-r*v*u-h*a*f+r*c*f,w=m*c*o-h*v*o-m*a*d+r*v*d+h*a*y-r*c*y,C=t*p+n*k+i*x+s*w;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/C;return e[0]=p*A,e[1]=(v*d*s-c*y*s-v*i*u+n*y*u+c*i*f-n*d*f)*A,e[2]=(a*y*s-v*o*s+v*i*l-n*y*l-a*i*f+n*o*f)*A,e[3]=(c*o*s-a*d*s-c*i*l+n*d*l+a*i*u-n*o*u)*A,e[4]=k*A,e[5]=(h*y*s-m*d*s+m*i*u-t*y*u-h*i*f+t*d*f)*A,e[6]=(m*o*s-r*y*s-m*i*l+t*y*l+r*i*f-t*o*f)*A,e[7]=(r*d*s-h*o*s+h*i*l-t*d*l-r*i*u+t*o*u)*A,e[8]=x*A,e[9]=(m*c*s-h*v*s-m*n*u+t*v*u+h*n*f-t*c*f)*A,e[10]=(r*v*s-m*a*s+m*n*l-t*v*l-r*n*f+t*a*f)*A,e[11]=(h*a*s-r*c*s-h*n*l+t*c*l+r*n*u-t*a*u)*A,e[12]=w*A,e[13]=(h*v*i-m*c*i+m*n*d-t*v*d-h*n*y+t*c*y)*A,e[14]=(m*a*i-r*v*i-m*n*o+t*v*o+r*n*y-t*a*y)*A,e[15]=(r*c*i-h*a*i+h*n*o-t*c*o-r*n*d+t*a*d)*A,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,h=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,h*a+n,h*o-i*r,0,l*o-i*a,h*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,h=r+r,c=a+a,d=s*l,u=s*h,m=s*c,v=r*h,y=r*c,f=a*c,p=o*l,k=o*h,x=o*c,{x:w,y:C,z:A}=n;return i[0]=(1-(v+f))*w,i[1]=(u+x)*w,i[2]=(m-k)*w,i[3]=0,i[4]=(u-x)*C,i[5]=(1-(d+f))*C,i[6]=(y+p)*C,i[7]=0,i[8]=(m+k)*A,i[9]=(y-p)*A,i[10]=(1-(d+v))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Ci.set(i[0],i[1],i[2]).length(),r=Ci.set(i[4],i[5],i[6]).length(),a=Ci.set(i[8],i[9],i[10]).length();if(this.determinant()<0)s=-s;e.x=i[12],e.y=i[13],e.z=i[14],mn.copy(this);let l=1/s,h=1/r,c=1/a;return mn.elements[0]*=l,mn.elements[1]*=l,mn.elements[2]*=l,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=c,mn.elements[9]*=c,mn.elements[10]*=c,t.setFromRotationMatrix(mn),n.x=s,n.y=r,n.z=a,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,h=2*s/(t-e),c=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),m,v;if(o)m=s/(r-s),v=r*s/(r-s);else if(a===2000)m=-(r+s)/(r-s),v=-2*r*s/(r-s);else if(a===2001)m=-r/(r-s),v=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,h=2/(t-e),c=2/(n-i),d=-(t+e)/(t-e),u=-(n+i)/(n-i),m,v;if(o)m=1/(r-s),v=r/(r-s);else if(a===2000)m=-2/(r-s),v=-(r+s)/(r-s);else if(a===2001)m=-1/(r-s),v=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=c,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Ci=new P,mn=new ot,Ou=new P(0,0,0),Bu=new P(1,1,1),Xn=new P,hr=new P,en=new P,hh=new ot,ch=new bn;class yn{constructor(e=0,t=0,n=0,i=yn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],h=i[9],c=i[2],d=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<0.9999999)this._y=Math.atan2(a,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-c,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-c,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-Ke(c,-1,1)),Math.abs(c)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(Ke(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-h,l),this._y=Math.atan2(-c,s);else this._x=0,this._y=Math.atan2(a,u);break;case"XZY":if(this._z=Math.asin(-Ke(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-h,u),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ch.setFromEuler(this),this.setFromQuaternion(ch,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yn.DEFAULT_ORDER="XYZ";class Is{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Hu=0,dh=new P,Pi=new bn,Pn=new ot,cr=new P,ys=new P,Gu=new P,Wu=new bn,uh=new P(1,0,0),fh=new P(0,1,0),ph=new P(0,0,1),mh={type:"added"},ju={type:"removed"},Di={type:"childadded",child:null},Ca={type:"childremoved",child:null};class Ht extends Fn{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ht.DEFAULT_UP.clone();let e=new P,t=new yn,n=new bn,i=new P(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ot},normalMatrix:{value:new We}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=Ht.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pi.setFromAxisAngle(e,t),this.quaternion.multiply(Pi),this}rotateOnWorldAxis(e,t){return Pi.setFromAxisAngle(e,t),this.quaternion.premultiply(Pi),this}rotateX(e){return this.rotateOnAxis(uh,e)}rotateY(e){return this.rotateOnAxis(fh,e)}rotateZ(e){return this.rotateOnAxis(ph,e)}translateOnAxis(e,t){return dh.copy(e).applyQuaternion(this.quaternion),this.position.add(dh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(uh,e)}translateY(e){return this.translateOnAxis(fh,e)}translateZ(e){return this.translateOnAxis(ph,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)cr.copy(e);else cr.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Pn.lookAt(ys,cr,this.up);else Pn.lookAt(cr,ys,this.up);if(this.quaternion.setFromRotationMatrix(Pn),i)Pn.extractRotation(i.matrixWorld),Pi.setFromRotationMatrix(Pn),this.quaternion.premultiply(Pi.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mh),Di.child=e,this.dispatchEvent(Di),Di.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(ju),Ca.child=e,this.dispatchEvent(Ca),Ca.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Pn.multiply(e.parent.matrixWorld);return e.applyMatrix4(Pn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mh),Di.child=e,this.dispatchEvent(Di),Di.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,e,Gu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,Wu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null)n.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(t===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,this.name!=="")i.name=this.name;if(this.castShadow===!0)i.castShadow=!0;if(this.receiveShadow===!0)i.receiveShadow=!0;if(this.visible===!1)i.visible=!1;if(this.frustumCulled===!1)i.frustumCulled=!1;if(this.renderOrder!==0)i.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1)i.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,h=o.length;l<h;l++){let c=o[l];s(e.shapes,c)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),h=r(e.images),c=r(e.shapes),d=r(e.skeletons),u=r(e.animations),m=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(h.length>0)n.images=h;if(c.length>0)n.shapes=c;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(m.length>0)n.nodes=m}return n.object=i,n;function r(a){let o=[];for(let l in a){let h=a[l];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}}Ht.DEFAULT_UP=new P(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gn=new P,Dn=new P,Pa=new P,In=new P,Ii=new P,Li=new P,gh=new P,Da=new P,Ia=new P,La=new P,Ua=new bt,Fa=new bt,Na=new bt;class ln{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),gn.subVectors(e,t),i.cross(gn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){gn.subVectors(i,t),Dn.subVectors(n,t),Pa.subVectors(e,t);let r=gn.dot(gn),a=gn.dot(Dn),o=gn.dot(Pa),l=Dn.dot(Dn),h=Dn.dot(Pa),c=r*l-a*a;if(c===0)return s.set(0,0,0),null;let d=1/c,u=(l*o-a*h)*d,m=(r*h-a*o)*d;return s.set(1-u-m,m,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,In)===null)return!1;return In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,In)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,In.x),o.addScaledVector(r,In.y),o.addScaledVector(a,In.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return Ua.setScalar(0),Fa.setScalar(0),Na.setScalar(0),Ua.fromBufferAttribute(e,t),Fa.fromBufferAttribute(e,n),Na.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Ua,s.x),r.addScaledVector(Fa,s.y),r.addScaledVector(Na,s.z),r}static isFrontFacing(e,t,n,i){return gn.subVectors(n,t),Dn.subVectors(e,t),gn.cross(Dn).dot(i)<0?!0:!1}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),gn.cross(Dn).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return ln.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ln.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return ln.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return ln.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ln.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;Ii.subVectors(i,n),Li.subVectors(s,n),Da.subVectors(e,n);let o=Ii.dot(Da),l=Li.dot(Da);if(o<=0&&l<=0)return t.copy(n);Ia.subVectors(e,i);let h=Ii.dot(Ia),c=Li.dot(Ia);if(h>=0&&c<=h)return t.copy(i);let d=o*c-h*l;if(d<=0&&o>=0&&h<=0)return r=o/(o-h),t.copy(n).addScaledVector(Ii,r);La.subVectors(e,s);let u=Ii.dot(La),m=Li.dot(La);if(m>=0&&u<=m)return t.copy(s);let v=u*l-o*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Li,a);let y=h*m-u*c;if(y<=0&&c-h>=0&&u-m>=0)return gh.subVectors(s,i),a=(c-h)/(c-h+(u-m)),t.copy(i).addScaledVector(gh,a);let f=1/(y+v+d);return r=v*f,a=d*f,t.copy(n).addScaledVector(Ii,r).addScaledVector(Li,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}var Mc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},dr={h:0,s:0,l:0};function Oa(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class qe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=$e.workingColorSpace){if(e=Io(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Oa(r,s,e+0.3333333333333333),this.g=Oa(r,s,e),this.b=Oa(r,s,e-0.3333333333333333)}return $e.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Mc[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else console.warn("THREE.Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ln(e.r),this.g=Ln(e.g),this.b=Ln(e.b),this}copyLinearToSRGB(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return $e.workingToColorSpace(Pt.copy(this),e),Math.round(Ke(Pt.r*255,0,255))*65536+Math.round(Ke(Pt.g*255,0,255))*256+Math.round(Ke(Pt.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(Pt.copy(this),t);let{r:n,g:i,b:s}=Pt,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,h=(a+r)/2;if(a===r)o=0,l=0;else{let c=r-a;switch(l=h<=0.5?c/(r+a):c/(2-r-a),r){case n:o=(i-s)/c+(i<s?6:0);break;case i:o=(s-n)/c+2;break;case s:o=(n-i)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e="srgb"){$e.workingToColorSpace(Pt.copy(this),e);let{r:t,g:n,b:i}=Pt;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zn),e.getHSL(dr);let n=xs(Zn.h,dr.h,t),i=xs(Zn.s,dr.s,t),s=xs(Zn.l,dr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Pt=new qe;qe.NAMES=Mc;var Vu=0;class fi extends Fn{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=es(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!=="")n.name=this.name;if(this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)n.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.shadowSide!==null)n.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)n.blending=this.blending;if(this.side!==0)n.side=this.side;if(this.vertexColors===!0)n.vertexColors=!0;if(this.opacity<1)n.opacity=this.opacity;if(this.transparent===!0)n.transparent=!0;if(this.blendSrc!==204)n.blendSrc=this.blendSrc;if(this.blendDst!==205)n.blendDst=this.blendDst;if(this.blendEquation!==100)n.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)n.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)n.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)n.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)n.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)n.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)n.depthFunc=this.depthFunc;if(this.depthTest===!1)n.depthTest=this.depthTest;if(this.depthWrite===!1)n.depthWrite=this.depthWrite;if(this.colorWrite===!1)n.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)n.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)n.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)n.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)n.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)n.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)n.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)n.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)n.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)n.rotation=this.rotation;if(this.polygonOffset===!0)n.polygonOffset=!0;if(this.polygonOffsetFactor!==0)n.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)n.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)n.linewidth=this.linewidth;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.dithering===!0)n.dithering=!0;if(this.alphaTest>0)n.alphaTest=this.alphaTest;if(this.alphaHash===!0)n.alphaHash=!0;if(this.alphaToCoverage===!0)n.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)n.premultipliedAlpha=!0;if(this.forceSinglePass===!0)n.forceSinglePass=!0;if(this.wireframe===!0)n.wireframe=!0;if(this.wireframeLinewidth>1)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)n.flatShading=!0;if(this.visible===!1)n.visible=!1;if(this.toneMapped===!1)n.toneMapped=!1;if(this.fog===!1)n.fog=!1;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}class ns extends fi{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var xt=new P,ur=new Ge,Xu=0;class st{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ur.fromBufferAttribute(this,t),ur.applyMatrix3(e),this.setXY(t,ur.x,ur.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=Bi(n,this.array);return n}setComponent(e,t,n){if(this.normalized)n=Ot(n,this.array);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=Bi(t,this.array);return t}setX(e,t){if(this.normalized)t=Ot(t,this.array);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=Bi(t,this.array);return t}setY(e,t){if(this.normalized)t=Ot(t,this.array);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=Bi(t,this.array);return t}setZ(e,t){if(this.normalized)t=Ot(t,this.array);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=Bi(t,this.array);return t}setW(e,t){if(this.normalized)t=Ot(t,this.array);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=Ot(t,this.array),n=Ot(n,this.array);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=Ot(t,this.array),n=Ot(n,this.array),i=Ot(i,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=Ot(t,this.array),n=Ot(n,this.array),i=Ot(i,this.array),s=Ot(s,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")e.name=this.name;if(this.usage!==35044)e.usage=this.usage;return e}}class Br extends st{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Hr extends st{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Un extends st{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Zu=0,on=new ot,Ba=new Ht,Ui=new P,tn=new An,_s=new An,kt=new P;class Zt extends Fn{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((Uo(e))?Hr:Br)(e,1);else this.index=e;return this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new We().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(e){return on.makeRotationFromQuaternion(e),this.applyMatrix4(on),this}rotateX(e){return on.makeRotationX(e),this.applyMatrix4(on),this}rotateY(e){return on.makeRotationY(e),this.applyMatrix4(on),this}rotateZ(e){return on.makeRotationZ(e),this.applyMatrix4(on),this}translate(e,t,n){return on.makeTranslation(e,t,n),this.applyMatrix4(on),this}scale(e,t,n){return on.makeScale(e,t,n),this.applyMatrix4(on),this}lookAt(e){return Ba.lookAt(e),Ba.updateMatrix(),this.applyMatrix4(Ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ui).negate(),this.translate(Ui.x,Ui.y,Ui.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Un(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new An;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(tn.setFromBufferAttribute(s),this.morphTargetsRelative)kt.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(kt);else this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Ds;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(_s.setFromBufferAttribute(a),this.morphTargetsRelative)kt.addVectors(tn.min,_s.min),tn.expandByPoint(kt),kt.addVectors(tn.max,_s.max),tn.expandByPoint(kt);else tn.expandByPoint(_s.min),tn.expandByPoint(_s.max)}tn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)kt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(kt));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++){if(kt.fromBufferAttribute(a,l),o)Ui.fromBufferAttribute(e,l),kt.add(Ui);i=Math.max(i,n.distanceToSquared(kt))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new st(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],o=[];for(let z=0;z<n.count;z++)a[z]=new P,o[z]=new P;let l=new P,h=new P,c=new P,d=new Ge,u=new Ge,m=new Ge,v=new P,y=new P;function f(z,O,S){l.fromBufferAttribute(n,z),h.fromBufferAttribute(n,O),c.fromBufferAttribute(n,S),d.fromBufferAttribute(s,z),u.fromBufferAttribute(s,O),m.fromBufferAttribute(s,S),h.sub(l),c.sub(l),u.sub(d),m.sub(d);let b=1/(u.x*m.y-m.x*u.y);if(!isFinite(b))return;v.copy(h).multiplyScalar(m.y).addScaledVector(c,-u.y).multiplyScalar(b),y.copy(c).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(b),a[z].add(v),a[O].add(v),a[S].add(v),o[z].add(y),o[O].add(y),o[S].add(y)}let p=this.groups;if(p.length===0)p=[{start:0,count:e.count}];for(let z=0,O=p.length;z<O;++z){let S=p[z],{start:b,count:E}=S;for(let N=b,W=b+E;N<W;N+=3)f(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let k=new P,x=new P,w=new P,C=new P;function A(z){w.fromBufferAttribute(i,z),C.copy(w);let O=a[z];k.copy(O),k.sub(w.multiplyScalar(w.dot(O))).normalize(),x.crossVectors(C,O);let b=x.dot(o[z])<0?-1:1;r.setXYZW(z,k.x,k.y,k.z,b)}for(let z=0,O=p.length;z<O;++z){let S=p[z],{start:b,count:E}=S;for(let N=b,W=b+E;N<W;N+=3)A(e.getX(N+0)),A(e.getX(N+1)),A(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new st(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new P,s=new P,r=new P,a=new P,o=new P,l=new P,h=new P,c=new P;if(e)for(let d=0,u=e.count;d<u;d+=3){let m=e.getX(d+0),v=e.getX(d+1),y=e.getX(d+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,y),h.subVectors(r,s),c.subVectors(i,s),h.cross(c),a.fromBufferAttribute(n,m),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,y),a.add(h),o.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,s),c.subVectors(i,s),h.cross(c),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:h,normalized:c}=a,d=new l.constructor(o.length*h),u=0,m=0;for(let v=0,y=o.length;v<y;v++){if(a.isInterleavedBufferAttribute)u=o[v]*a.data.stride+a.offset;else u=o[v]*h;for(let f=0;f<h;f++)d[m++]=l[u++]}return new st(d,h,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Zt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let h=0,c=l.length;h<c;h++){let d=l[h],u=e(d,n);o.push(u)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!=="")e.name=this.name;if(Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],h=[];for(let c=0,d=l.length;c<d;c++){let u=l[c];h.push(u.toJSON(e.data))}if(h.length>0)i[o]=h,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],c=s[l];for(let d=0,u=c.length;d<u;d++)h.push(c[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,h=r.length;l<h;l++){let c=r[l];this.addGroup(c.start,c.count,c.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var vh=new ot,hi=new ts,fr=new Ds,yh=new P,pr=new P,mr=new P,gr=new P,Ha=new P,vr=new P,_h=new P,yr=new P;class St extends Ht{constructor(e=new Zt,t=new ns){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){vr.set(0,0,0);for(let o=0,l=s.length;o<l;o++){let h=a[o],c=s[o];if(h===0)continue;if(Ha.fromBufferAttribute(c,e),r)vr.addScaledVector(Ha,h);else vr.addScaledVector(Ha.sub(t),h)}t.add(vr)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(fr.copy(n.boundingSphere),fr.applyMatrix4(s),hi.copy(e.ray).recast(e.near),fr.containsPoint(hi.origin)===!1){if(hi.intersectSphere(fr,yh)===null)return;if(hi.origin.distanceToSquared(yh)>(e.far-e.near)**2)return}if(vh.copy(s).invert(),hi.copy(e.ray).applyMatrix4(vh),n.boundingBox!==null){if(hi.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,hi)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,c=s.attributes.normal,{groups:d,drawRange:u}=s;if(a!==null)if(Array.isArray(r))for(let m=0,v=d.length;m<v;m++){let y=d[m],f=r[y.materialIndex],p=Math.max(y.start,u.start),k=Math.min(a.count,Math.min(y.start+y.count,u.start+u.count));for(let x=p,w=k;x<w;x+=3){let C=a.getX(x),A=a.getX(x+1),z=a.getX(x+2);if(i=_r(this,f,e,n,l,h,c,C,A,z),i)i.faceIndex=Math.floor(x/3),i.face.materialIndex=y.materialIndex,t.push(i)}}else{let m=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let y=m,f=v;y<f;y+=3){let p=a.getX(y),k=a.getX(y+1),x=a.getX(y+2);if(i=_r(this,r,e,n,l,h,c,p,k,x),i)i.faceIndex=Math.floor(y/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let m=0,v=d.length;m<v;m++){let y=d[m],f=r[y.materialIndex],p=Math.max(y.start,u.start),k=Math.min(o.count,Math.min(y.start+y.count,u.start+u.count));for(let x=p,w=k;x<w;x+=3){let C=x,A=x+1,z=x+2;if(i=_r(this,f,e,n,l,h,c,C,A,z),i)i.faceIndex=Math.floor(x/3),i.face.materialIndex=y.materialIndex,t.push(i)}}else{let m=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let y=m,f=v;y<f;y+=3){let p=y,k=y+1,x=y+2;if(i=_r(this,r,e,n,l,h,c,p,k,x),i)i.faceIndex=Math.floor(y/3),t.push(i)}}}}function Ku(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;yr.copy(o),yr.applyMatrix4(e.matrixWorld);let h=n.ray.origin.distanceTo(yr);if(h<n.near||h>n.far)return null;return{distance:h,point:yr.clone(),object:e}}function _r(e,t,n,i,s,r,a,o,l,h){e.getVertexPosition(o,pr),e.getVertexPosition(l,mr),e.getVertexPosition(h,gr);let c=Ku(e,t,n,i,pr,mr,gr,_h);if(c){let d=new P;if(ln.getBarycoord(_h,pr,mr,gr,d),s)c.uv=ln.getInterpolatedAttribute(s,o,l,h,d,new Ge);if(r)c.uv1=ln.getInterpolatedAttribute(r,o,l,h,d,new Ge);if(a){if(c.normal=ln.getInterpolatedAttribute(a,o,l,h,d,new P),c.normal.dot(i.direction)>0)c.normal.multiplyScalar(-1)}let u={a:o,b:l,c:h,normal:new P,materialIndex:0};ln.getNormal(pr,mr,gr,u.normal),c.face=u,c.barycoord=d}return c}class is extends Zt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],h=[],c=[],d=0,u=0;m("z","y","x",-1,-1,n,t,e,r,s,0),m("z","y","x",1,-1,n,t,-e,r,s,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new Un(l,3)),this.setAttribute("normal",new Un(h,3)),this.setAttribute("uv",new Un(c,2));function m(v,y,f,p,k,x,w,C,A,z,O){let S=x/A,b=w/z,E=x/2,N=w/2,W=C/2,B=A+1,Z=z+1,j=0,Q=0,H=new P;for(let D=0;D<Z;D++){let q=D*b-N;for(let ee=0;ee<B;ee++){let re=ee*S-E;H[v]=re*p,H[y]=q*k,H[f]=W,l.push(H.x,H.y,H.z),H[v]=0,H[y]=0,H[f]=C>0?1:-1,h.push(H.x,H.y,H.z),c.push(ee/A),c.push(1-D/z),j+=1}}for(let D=0;D<z;D++)for(let q=0;q<A;q++){let ee=d+q+B*D,re=d+q+B*(D+1),ue=d+(q+1)+B*(D+1),xe=d+(q+1)+B*D;o.push(ee,re,xe),o.push(re,ue,xe),Q+=6}a.addGroup(u,Q,O),u+=Q,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new is(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function pi(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion))if(s.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))t[n][i]=s.slice();else t[n][i]=s}}return t}function It(e){let t={};for(let n=0;n<e.length;n++){let i=pi(e[n]);for(let s in i)t[s]=i[s]}return t}function qu(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Oo(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return $e.workingColorSpace}var Tc={clone:pi,merge:It},Ju=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class cn extends fi{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ju,this.fragmentShader=Yu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pi(e.uniforms),this.uniformsGroups=qu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}}class Gr extends Ht{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var Kn=new P,bh=new Ge,xh=new Ge;class Bt extends Gr{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=Gi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bs*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return Gi*2*Math.atan(Math.tan(bs*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Kn.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z),Kn.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z)}getViewSize(e,t){return this.getViewBounds(e,bh,xh),t.subVectors(xh,bh)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bs*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}var Fi=-90,Ni=1;class Bo extends Ht{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Bt(Fi,Ni,e,t);i.layers=this.layers,this.add(i);let s=new Bt(Fi,Ni,e,t);s.layers=this.layers,this.add(s);let r=new Bt(Fi,Ni,e,t);r.layers=this.layers,this.add(r);let a=new Bt(Fi,Ni,e,t);a.layers=this.layers,this.add(a);let o=new Bt(Fi,Ni,e,t);o.layers=this.layers,this.add(o);let l=new Bt(Fi,Ni,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,h]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,o),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(c,d,u),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Wr extends Rt{constructor(e=[],t=301,n,i,s,r,a,o,l,h){super(e,t,n,i,s,r,a,o,l,h);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ho extends Nn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Wr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new is(5,5,5),s=new cn({name:"CubemapFromEquirect",uniforms:pi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let r=new St(i,s),a=t.minFilter;if(t.minFilter===1008)t.minFilter=1006;return new Bo(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class hn extends Ht{constructor(){super();this.isGroup=!0,this.type="Group"}}var $u={type:"move"};class Ls{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let v of e.hand.values()){let y=t.getJointPose(v,n),f=this._getHandJoint(l,v);if(y!==null)f.matrix.fromArray(y.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=y.radius;f.visible=y!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],d=h.position.distanceTo(c.position),u=0.02,m=0.005;if(l.inputState.pinching&&d>u+m)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&d<=u-m)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent($u)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new hn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Us extends Ht{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){if(super.copy(e,t),e.background!==null)this.background=e.background.clone();if(e.environment!==null)this.environment=e.environment.clone();if(e.fog!==null)this.fog=e.fog.clone();if(this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null)this.overrideMaterial=e.overrideMaterial.clone();return this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)t.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)t.object.backgroundIntensity=this.backgroundIntensity;if(t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)t.object.environmentIntensity=this.environmentIntensity;return t.object.environmentRotation=this.environmentRotation.toArray(),t}}class jr extends Rt{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,h=1003,c,d){super(null,r,a,o,l,h,i,s,c,d);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var Ga=new P,Qu=new P,ef=new We;class vn{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ga.subVectors(n,t).cross(Qu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ga),i=this.normal.dot(n);if(i===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let s=-(e.start.dot(this.normal)+this.constant)/i;if(s<0||s>1)return null;return t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ef.getNormalMatrix(e),i=this.coplanarPoint(Ga).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}var ci=new Ds,tf=new Ge(0.5,0.5),br=new P;class Vr{constructor(e=new vn,t=new vn,n=new vn,i=new vn,s=new vn,r=new vn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],c=s[5],d=s[6],u=s[7],m=s[8],v=s[9],y=s[10],f=s[11],p=s[12],k=s[13],x=s[14],w=s[15];if(i[0].setComponents(l-r,u-h,f-m,w-p).normalize(),i[1].setComponents(l+r,u+h,f+m,w+p).normalize(),i[2].setComponents(l+a,u+c,f+v,w+k).normalize(),i[3].setComponents(l-a,u-c,f-v,w-k).normalize(),n)i[4].setComponents(o,d,y,x).normalize(),i[5].setComponents(l-o,u-d,f-y,w-x).normalize();else if(i[4].setComponents(l-o,u-d,f-y,w-x).normalize(),t===2000)i[5].setComponents(l+o,u+d,f+y,w+x).normalize();else if(t===2001)i[5].setComponents(o,d,y,x).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(e){ci.center.set(0,0,0);let t=tf.distanceTo(e.center);return ci.radius=0.7071067811865476+t,ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(br.x=i.normal.x>0?e.max.x:e.min.x,br.y=i.normal.y>0?e.max.y:e.min.y,br.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(br)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Xr extends Rt{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,h=1026,c=1){if(h!==1026&&h!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:c};super(d,i,s,r,a,o,h,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);if(this.compareFunction!==null)t.compareFunction=this.compareFunction;return t}}class Zr extends Rt{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class mi extends Zt{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,h=o+1,c=e/a,d=t/o,u=[],m=[],v=[],y=[];for(let f=0;f<h;f++){let p=f*d-r;for(let k=0;k<l;k++){let x=k*c-s;m.push(x,-p,0),v.push(0,0,1),y.push(k/a),y.push(1-f/o)}}for(let f=0;f<o;f++)for(let p=0;p<a;p++){let k=p+l*f,x=p+l*(f+1),w=p+1+l*(f+1),C=p+1+l*f;u.push(k,x,C),u.push(x,w,C)}this.setIndex(u),this.setAttribute("position",new Un(m,3)),this.setAttribute("normal",new Un(v,3)),this.setAttribute("uv",new Un(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mi(e.width,e.height,e.widthSegments,e.heightSegments)}}class ss extends fi{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Go extends fi{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Wo extends fi{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function xr(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function nf(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}class rs{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class jo extends rs{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,h=this._offsetPrev,c=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-t)/(i-t),v=m*m,y=v*m,f=-d*y+2*d*v-d*m,p=(1+d)*y+(-1.5-2*d)*v+(-0.5+d)*m+1,k=(-1-u)*y+(1.5+u)*v+0.5*m,x=u*y-u*v;for(let w=0;w!==a;++w)s[w]=f*r[h+w]+p*r[l+w]+k*r[o+w]+x*r[c+w];return s}}class Vo extends rs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,h=(n-t)/(i-t),c=1-h;for(let d=0;d!==a;++d)s[d]=r[l+d]*c+r[o+d]*h;return s}}class Xo extends rs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class dn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xr(t,this.TimeBufferType),this.values=xr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xr(e.times,Array),values:xr(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(nf(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(!i){let c=a*n,d=c-n,u=c+n;for(let m=0;m!==n;++m){let v=t[c+m];if(v!==t[d+m]||v!==t[u+m]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let c=a*n,d=r*n;for(let u=0;u!==n;++u)t[d+u]=t[c+u]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=2301;class gi extends dn{constructor(e,t,n){super(e,t,n)}}gi.prototype.ValueTypeName="bool";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=2300;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;class Zo extends dn{constructor(e,t,n,i){super(e,t,n,i)}}Zo.prototype.ValueTypeName="color";class Ko extends dn{constructor(e,t,n,i){super(e,t,n,i)}}Ko.prototype.ValueTypeName="number";class qo extends rs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)bn.slerpFlat(s,0,r,l-a,r,l,o);return s}}class Kr extends dn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new qo(this.times,this.values,this.getValueSize(),e)}}Kr.prototype.ValueTypeName="quaternion";Kr.prototype.InterpolantFactoryMethodSmooth=void 0;class vi extends dn{constructor(e,t,n){super(e,t,n)}}vi.prototype.ValueTypeName="string";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=2300;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;class Jo extends dn{constructor(e,t,n,i){super(e,t,n,i)}}Jo.prototype.ValueTypeName="vector";var Sr={enabled:!1,files:{},add:function(e,t){if(this.enabled===!1)return;this.files[e]=t},get:function(e){if(this.enabled===!1)return;return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};class Yo{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(h,r,a)}s=!0},this.itemEnd=function(h){if(r++,i.onProgress!==void 0)i.onProgress(h,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(h){if(i.onError!==void 0)i.onError(h)},this.resolveURL=function(h){if(o)return o(h);return h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);if(c!==-1)l.splice(c,2);return this},this.getHandler=function(h){for(let c=0,d=l.length;c<d;c+=2){let u=l[c],m=l[c+1];if(u.global)u.lastIndex=0;if(u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var kc=new Yo;class Fs{constructor(e){this.manager=e!==void 0?e:kc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Fs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oi=new WeakMap;class $o extends Fs{constructor(e){super(e)}load(e,t,n,i){if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=this,r=Sr.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){if(t)t(r);s.manager.itemEnd(e)},0);else{let c=Oi.get(r);if(c===void 0)c=[],Oi.set(r,c);c.push({onLoad:t,onError:i})}return r}let a=Wi("img");function o(){if(h(),t)t(this);let c=Oi.get(this)||[];for(let d=0;d<c.length;d++){let u=c[d];if(u.onLoad)u.onLoad(this)}Oi.delete(this),s.manager.itemEnd(e)}function l(c){if(h(),i)i(c);Sr.remove(`image:${e}`);let d=Oi.get(this)||[];for(let u=0;u<d.length;u++){let m=d[u];if(m.onError)m.onError(c)}Oi.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",o,!1),a.removeEventListener("error",l,!1)}if(a.addEventListener("load",o,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)a.crossOrigin=this.crossOrigin}return Sr.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}}class Ns extends Fs{constructor(e){super(e)}load(e,t,n,i){let s=new Rt,r=new $o(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){if(s.image=a,s.needsUpdate=!0,t!==void 0)t(s)},n,i),s}}class Qo extends Ht{constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);if(t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0)t.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)t.object.distance=this.distance;if(this.angle!==void 0)t.object.angle=this.angle;if(this.decay!==void 0)t.object.decay=this.decay;if(this.penumbra!==void 0)t.object.penumbra=this.penumbra;if(this.shadow!==void 0)t.object.shadow=this.shadow.toJSON();if(this.target!==void 0)t.object.target=this.target.uuid;return t}}class el extends Gr{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=h*this.view.offsetY,o=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class qr extends Qo{constructor(e,t){super(e,t);this.isAmbientLight=!0,this.type="AmbientLight"}}class tl extends Bt{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}var nl="\\[\\]\\.:\\/",sf=new RegExp("["+nl+"]","g"),il="[^"+nl+"]",rf="[^"+nl.replace("\\.","")+"]",af=/((?:WC+[\/:])*)/.source.replace("WC",il),of=/(WCOD+)?/.source.replace("WCOD",rf),lf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",il),hf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",il),cf=new RegExp("^"+af+of+lf+hf+"$"),df=["material","materials","bones","map"];class Ec{constructor(e,t,n){let i=n||it.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class it{constructor(e,t,n){this.path=t,this.parsedPath=n||it.parseTrackName(t),this.node=it.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new it(e,t,n);else return new it.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(sf,"")}static parseTrackName(e){let t=cf.exec(e);if(t===null)throw Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(df.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=it.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}it.Composite=Ec;it.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};it.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};it.prototype.GetterByBindingType=[it.prototype._getValue_direct,it.prototype._getValue_array,it.prototype._getValue_arrayElement,it.prototype._getValue_toArray];it.prototype.SetterByBindingTypeAndVersioning=[[it.prototype._setValue_direct,it.prototype._setValue_direct_setNeedsUpdate,it.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[it.prototype._setValue_array,it.prototype._setValue_array_setNeedsUpdate,it.prototype._setValue_array_setMatrixWorldNeedsUpdate],[it.prototype._setValue_arrayElement,it.prototype._setValue_arrayElement_setNeedsUpdate,it.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[it.prototype._setValue_fromArray,it.prototype._setValue_fromArray_setNeedsUpdate,it.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zy=new Float32Array(1);var Sh=new ot;class Jr{constructor(e,t,n=0,i=1/0){this.ray=new ts(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Sh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sh),this}intersectObject(e,t=!0,n=[]){return Wa(e,this,n,t),n.sort(wh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Wa(e[i],this,n,t);return n.sort(wh),n}}function wh(e,t){return e.distance-t.distance}function Wa(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let a=0,o=r.length;a<o;a++)Wa(r[a],t,n,!0)}}class Os{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ke(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){if(this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(e,n),this.phi=Math.acos(Ke(t/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class Yr extends Fn{constructor(e,t=null){super();this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}if(this.domElement!==null)this.disconnect();this.domElement=e}disconnect(){}dispose(){}update(){}}function sl(e,t,n,i){let s=uf(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function uf(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="180";function Yc(){let e=null,t=!1,n=null,i=null;function s(r,a){n(r,a),i=e.requestAnimationFrame(s)}return{start:function(){if(t===!0)return;if(n===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function ff(e){let t=new WeakMap;function n(o,l){let{array:h,usage:c}=o,d=h.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,h,c),o.onUploadCallback();let m;if(h instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=e.HALF_FLOAT;else if(h instanceof Uint16Array)if(o.isFloat16BufferAttribute)m=e.HALF_FLOAT;else m=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=e.SHORT;else if(h instanceof Uint32Array)m=e.UNSIGNED_INT;else if(h instanceof Int32Array)m=e.INT;else if(h instanceof Int8Array)m=e.BYTE;else if(h instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,h){let{array:c,updateRanges:d}=l;if(e.bindBuffer(h,o),d.length===0)e.bufferSubData(h,0,c);else{d.sort((m,v)=>m.start-v.start);let u=0;for(let m=1;m<d.length;m++){let v=d[u],y=d[m];if(y.start<=v.start+v.count+1)v.count=Math.max(v.count,y.start+y.count-v.start);else++u,d[u]=y}d.length=u+1;for(let m=0,v=d.length;m<v;m++){let y=d[m];e.bufferSubData(h,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){if(o.isInterleavedBufferAttribute)o=o.data;return t.get(o)}function r(o){if(o.isInterleavedBufferAttribute)o=o.data;let l=t.get(o);if(l)e.deleteBuffer(l.buffer),t.delete(o)}function a(o,l){if(o.isInterleavedBufferAttribute)o=o.data;if(o.isGLBufferAttribute){let c=t.get(o);if(!c||c.version<o.version)t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,n(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var pf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mf=`#ifdef USE_ALPHAHASH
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
#endif`,gf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_f=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bf=`#ifdef USE_AOMAP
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
#endif`,xf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sf=`#ifdef USE_BATCHING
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
#endif`,wf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ef=`#ifdef USE_IRIDESCENCE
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
#endif`,Af=`#ifdef USE_BUMPMAP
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
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ff=`#define PI 3.141592653589793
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
} // validated`,Nf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Of=`vec3 transformedNormal = objectNormal;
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
#endif`,Bf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xf=`#ifdef USE_ENVMAP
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
#endif`,Zf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kf=`#ifdef USE_ENVMAP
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
#endif`,qf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$f=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ep=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tp=`#ifdef USE_GRADIENTMAP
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
}`,np=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rp=`uniform bool receiveShadow;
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
#endif`,ap=`#ifdef USE_ENVMAP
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
#endif`,op=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dp=`PhysicalMaterial material;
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
#endif`,up=`struct PhysicalMaterial {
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
}`,fp=`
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
#endif`,pp=`#if defined( RE_IndirectDiffuse )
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
#endif`,mp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_p=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wp=`#if defined( USE_POINTS_UV )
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
#endif`,Mp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ep=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ap=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rp=`#ifdef USE_MORPHTARGETS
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
#endif`,zp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Up=`#ifdef USE_NORMALMAP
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
#endif`,Fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Np=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Op=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$p=`float getShadowMask() {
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
}`,Qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,em=`#ifdef USE_SKINNING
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
#endif`,tm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nm=`#ifdef USE_SKINNING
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
#endif`,im=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,am=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,om=`#ifdef USE_TRANSMISSION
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
#endif`,lm=`#ifdef USE_TRANSMISSION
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pm=`uniform sampler2D t2D;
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ym=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`#include <common>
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
}`,bm=`#if DEPTH_PACKING == 3200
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
}`,xm=`#define DISTANCE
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
}`,Sm=`#define DISTANCE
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tm=`uniform float scale;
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
}`,km=`uniform vec3 diffuse;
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
}`,Em=`#include <common>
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
}`,Am=`uniform vec3 diffuse;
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
}`,Rm=`#define LAMBERT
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
}`;var zm=`#define LAMBERT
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
}`,Cm=`#define MATCAP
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
}`,Pm=`#define MATCAP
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
}`,Dm=`#define NORMAL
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
}`,Im=`#define NORMAL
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
}`,Lm=`#define PHONG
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
}`,Um=`#define PHONG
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
}`,Fm=`#define STANDARD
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
}`,Nm=`#define STANDARD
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
}`,Om=`#define TOON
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
}`,Bm=`#define TOON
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
}`,Hm=`uniform float size;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Wm=`#include <common>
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
}`,jm=`uniform vec3 color;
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
}`,Vm=`uniform float rotation;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:pf,alphahash_pars_fragment:mf,alphamap_fragment:gf,alphamap_pars_fragment:vf,alphatest_fragment:yf,alphatest_pars_fragment:_f,aomap_fragment:bf,aomap_pars_fragment:xf,batching_pars_vertex:Sf,batching_vertex:wf,begin_vertex:Mf,beginnormal_vertex:Tf,bsdfs:kf,iridescence_fragment:Ef,bumpmap_pars_fragment:Af,clipping_planes_fragment:Rf,clipping_planes_pars_fragment:zf,clipping_planes_pars_vertex:Cf,clipping_planes_vertex:Pf,color_fragment:Df,color_pars_fragment:If,color_pars_vertex:Lf,color_vertex:Uf,common:Ff,cube_uv_reflection_fragment:Nf,defaultnormal_vertex:Of,displacementmap_pars_vertex:Bf,displacementmap_vertex:Hf,emissivemap_fragment:Gf,emissivemap_pars_fragment:Wf,colorspace_fragment:jf,colorspace_pars_fragment:Vf,envmap_fragment:Xf,envmap_common_pars_fragment:Zf,envmap_pars_fragment:Kf,envmap_pars_vertex:qf,envmap_physical_pars_fragment:ap,envmap_vertex:Jf,fog_vertex:Yf,fog_pars_vertex:$f,fog_fragment:Qf,fog_pars_fragment:ep,gradientmap_pars_fragment:tp,lightmap_pars_fragment:np,lights_lambert_fragment:ip,lights_lambert_pars_fragment:sp,lights_pars_begin:rp,lights_toon_fragment:op,lights_toon_pars_fragment:lp,lights_phong_fragment:hp,lights_phong_pars_fragment:cp,lights_physical_fragment:dp,lights_physical_pars_fragment:up,lights_fragment_begin:fp,lights_fragment_maps:pp,lights_fragment_end:mp,logdepthbuf_fragment:gp,logdepthbuf_pars_fragment:vp,logdepthbuf_pars_vertex:yp,logdepthbuf_vertex:_p,map_fragment:bp,map_pars_fragment:xp,map_particle_fragment:Sp,map_particle_pars_fragment:wp,metalnessmap_fragment:Mp,metalnessmap_pars_fragment:Tp,morphinstance_vertex:kp,morphcolor_vertex:Ep,morphnormal_vertex:Ap,morphtarget_pars_vertex:Rp,morphtarget_vertex:zp,normal_fragment_begin:Cp,normal_fragment_maps:Pp,normal_pars_fragment:Dp,normal_pars_vertex:Ip,normal_vertex:Lp,normalmap_pars_fragment:Up,clearcoat_normal_fragment_begin:Fp,clearcoat_normal_fragment_maps:Np,clearcoat_pars_fragment:Op,iridescence_pars_fragment:Bp,opaque_fragment:Hp,packing:Gp,premultiplied_alpha_fragment:Wp,project_vertex:jp,dithering_fragment:Vp,dithering_pars_fragment:Xp,roughnessmap_fragment:Zp,roughnessmap_pars_fragment:Kp,shadowmap_pars_fragment:qp,shadowmap_pars_vertex:Jp,shadowmap_vertex:Yp,shadowmask_pars_fragment:$p,skinbase_vertex:Qp,skinning_pars_vertex:em,skinning_vertex:tm,skinnormal_vertex:nm,specularmap_fragment:im,specularmap_pars_fragment:sm,tonemapping_fragment:rm,tonemapping_pars_fragment:am,transmission_fragment:om,transmission_pars_fragment:lm,uv_pars_fragment:hm,uv_pars_vertex:cm,uv_vertex:dm,worldpos_vertex:um,background_vert:fm,background_frag:pm,backgroundCube_vert:mm,backgroundCube_frag:gm,cube_vert:vm,cube_frag:ym,depth_vert:_m,depth_frag:bm,distanceRGBA_vert:xm,distanceRGBA_frag:Sm,equirect_vert:wm,equirect_frag:Mm,linedashed_vert:Tm,linedashed_frag:km,meshbasic_vert:Em,meshbasic_frag:Am,meshlambert_vert:Rm,meshlambert_frag:zm,meshmatcap_vert:Cm,meshmatcap_frag:Pm,meshnormal_vert:Dm,meshnormal_frag:Im,meshphong_vert:Lm,meshphong_frag:Um,meshphysical_vert:Fm,meshphysical_frag:Nm,meshtoon_vert:Om,meshtoon_frag:Bm,points_vert:Hm,points_frag:Gm,shadow_vert:Wm,shadow_frag:jm,sprite_vert:Vm,sprite_frag:Xm},fe={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Ge(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Rn={basic:{uniforms:It([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:It([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new qe(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:It([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:It([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:It([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new qe(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:It([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:It([fe.points,fe.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:It([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:It([fe.common,fe.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:It([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:It([fe.sprite,fe.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:It([fe.common,fe.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:It([fe.lights,fe.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};Rn.physical={uniforms:It([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var $r={r:0,b:0,g:0},yi=new yn,Zm=new ot;function Km(e,t,n,i,s,r,a){let o=new qe(0),l=r===!0?0:1,h,c,d=null,u=0,m=null;function v(x){let w=x.isScene===!0?x.background:null;if(w&&w.isTexture)w=(x.backgroundBlurriness>0?n:t).get(w);return w}function y(x){let w=!1,C=v(x);if(C===null)p(o,l);else if(C&&C.isColor)p(C,1),w=!0;let A=e.xr.getEnvironmentBlendMode();if(A==="additive")i.buffers.color.setClear(0,0,0,1,a);else if(A==="alpha-blend")i.buffers.color.setClear(0,0,0,0,a);if(e.autoClear||w)i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function f(x,w){let C=v(w);if(C&&(C.isCubeTexture||C.mapping===Ms)){if(c===void 0)c=new St(new is(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:pi(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,z,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c);if(yi.copy(w.backgroundRotation),yi.x*=-1,yi.y*=-1,yi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1)yi.y*=-1,yi.z*=-1;if(c.material.uniforms.envMap.value=C,c.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Zm.makeRotationFromEuler(yi)),c.material.toneMapped=$e.getTransfer(C.colorSpace)!==ft,d!==C||u!==C.version||m!==e.toneMapping)c.material.needsUpdate=!0,d=C,u=C.version,m=e.toneMapping;c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)}else if(C&&C.isTexture){if(h===void 0)h=new St(new mi(2,2),new cn({name:"BackgroundMaterial",uniforms:pi(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h);if(h.material.uniforms.t2D.value=C,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.toneMapped=$e.getTransfer(C.colorSpace)!==ft,C.matrixAutoUpdate===!0)C.updateMatrix();if(h.material.uniforms.uvTransform.value.copy(C.matrix),d!==C||u!==C.version||m!==e.toneMapping)h.material.needsUpdate=!0,d=C,u=C.version,m=e.toneMapping;h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)}}function p(x,w){x.getRGB($r,Oo(e)),i.buffers.color.setClear($r.r,$r.g,$r.b,w,a)}function k(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(h!==void 0)h.geometry.dispose(),h.material.dispose(),h=void 0}return{getClearColor:function(){return o},setClearColor:function(x,w=1){o.set(x),l=w,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:y,addToRenderList:f,dispose:k}}function qm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(b,E,N,W,B){let Z=!1,j=d(W,N,E);if(r!==j)r=j,h(r.object);if(Z=m(b,W,N,B),Z)v(b,W,N,B);if(B!==null)t.update(B,e.ELEMENT_ARRAY_BUFFER);if(Z||a){if(a=!1,w(b,E,N,W),B!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(B).buffer)}}function l(){return e.createVertexArray()}function h(b){return e.bindVertexArray(b)}function c(b){return e.deleteVertexArray(b)}function d(b,E,N){let W=N.wireframe===!0,B=i[b.id];if(B===void 0)B={},i[b.id]=B;let Z=B[E.id];if(Z===void 0)Z={},B[E.id]=Z;let j=Z[W];if(j===void 0)j=u(l()),Z[W]=j;return j}function u(b){let E=[],N=[],W=[];for(let B=0;B<n;B++)E[B]=0,N[B]=0,W[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:N,attributeDivisors:W,object:b,attributes:{},index:null}}function m(b,E,N,W){let B=r.attributes,Z=E.attributes,j=0,Q=N.getAttributes();for(let H in Q)if(Q[H].location>=0){let q=B[H],ee=Z[H];if(ee===void 0){if(H==="instanceMatrix"&&b.instanceMatrix)ee=b.instanceMatrix;if(H==="instanceColor"&&b.instanceColor)ee=b.instanceColor}if(q===void 0)return!0;if(q.attribute!==ee)return!0;if(ee&&q.data!==ee.data)return!0;j++}if(r.attributesNum!==j)return!0;if(r.index!==W)return!0;return!1}function v(b,E,N,W){let B={},Z=E.attributes,j=0,Q=N.getAttributes();for(let H in Q)if(Q[H].location>=0){let q=Z[H];if(q===void 0){if(H==="instanceMatrix"&&b.instanceMatrix)q=b.instanceMatrix;if(H==="instanceColor"&&b.instanceColor)q=b.instanceColor}let ee={};if(ee.attribute=q,q&&q.data)ee.data=q.data;B[H]=ee,j++}r.attributes=B,r.attributesNum=j,r.index=W}function y(){let b=r.newAttributes;for(let E=0,N=b.length;E<N;E++)b[E]=0}function f(b){p(b,0)}function p(b,E){let N=r.newAttributes,W=r.enabledAttributes,B=r.attributeDivisors;if(N[b]=1,W[b]===0)e.enableVertexAttribArray(b),W[b]=1;if(B[b]!==E)e.vertexAttribDivisor(b,E),B[b]=E}function k(){let b=r.newAttributes,E=r.enabledAttributes;for(let N=0,W=E.length;N<W;N++)if(E[N]!==b[N])e.disableVertexAttribArray(N),E[N]=0}function x(b,E,N,W,B,Z,j){if(j===!0)e.vertexAttribIPointer(b,E,N,B,Z);else e.vertexAttribPointer(b,E,N,W,B,Z)}function w(b,E,N,W){y();let B=W.attributes,Z=N.getAttributes(),j=E.defaultAttributeValues;for(let Q in Z){let H=Z[Q];if(H.location>=0){let D=B[Q];if(D===void 0){if(Q==="instanceMatrix"&&b.instanceMatrix)D=b.instanceMatrix;if(Q==="instanceColor"&&b.instanceColor)D=b.instanceColor}if(D!==void 0){let q=D.normalized,ee=D.itemSize,re=t.get(D);if(re===void 0)continue;let{buffer:ue,type:xe,bytesPerElement:G}=re,U=xe===e.INT||xe===e.UNSIGNED_INT||D.gpuType===qa;if(D.isInterleavedBufferAttribute){let J=D.data,ae=J.stride,ve=D.offset;if(J.isInstancedInterleavedBuffer){for(let Se=0;Se<H.locationSize;Se++)p(H.location+Se,J.meshPerAttribute);if(b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0)W._maxInstanceCount=J.meshPerAttribute*J.count}else for(let Se=0;Se<H.locationSize;Se++)f(H.location+Se);e.bindBuffer(e.ARRAY_BUFFER,ue);for(let Se=0;Se<H.locationSize;Se++)x(H.location+Se,ee/H.locationSize,xe,q,ae*G,(ve+ee/H.locationSize*Se)*G,U)}else{if(D.isInstancedBufferAttribute){for(let J=0;J<H.locationSize;J++)p(H.location+J,D.meshPerAttribute);if(b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0)W._maxInstanceCount=D.meshPerAttribute*D.count}else for(let J=0;J<H.locationSize;J++)f(H.location+J);e.bindBuffer(e.ARRAY_BUFFER,ue);for(let J=0;J<H.locationSize;J++)x(H.location+J,ee/H.locationSize,xe,q,ee*G,ee/H.locationSize*J*G,U)}}else if(j!==void 0){let q=j[Q];if(q!==void 0)switch(q.length){case 2:e.vertexAttrib2fv(H.location,q);break;case 3:e.vertexAttrib3fv(H.location,q);break;case 4:e.vertexAttrib4fv(H.location,q);break;default:e.vertexAttrib1fv(H.location,q)}}}}k()}function C(){O();for(let b in i){let E=i[b];for(let N in E){let W=E[N];for(let B in W)c(W[B].object),delete W[B];delete E[N]}delete i[b]}}function A(b){if(i[b.id]===void 0)return;let E=i[b.id];for(let N in E){let W=E[N];for(let B in W)c(W[B].object),delete W[B];delete E[N]}delete i[b.id]}function z(b){for(let E in i){let N=i[E];if(N[b.id]===void 0)continue;let W=N[b.id];for(let B in W)c(W[B].object),delete W[B];delete N[b.id]}}function O(){if(S(),a=!0,r===s)return;r=s,h(r.object)}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:z,initAttributes:y,enableAttribute:f,disableUnusedAttributes:k}}function Jm(e,t,n){let i;function s(h){i=h}function r(h,c){e.drawArrays(i,h,c),n.update(c,i,1)}function a(h,c,d){if(d===0)return;e.drawArraysInstanced(i,h,c,d),n.update(c,i,d)}function o(h,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,d);let m=0;for(let v=0;v<d;v++)m+=c[v];n.update(m,i,1)}function l(h,c,d,u){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<h.length;v++)a(h[v],c[v],u[v]);else{m.multiDrawArraysInstancedWEBGL(i,h,0,c,0,u,0,d);let v=0;for(let y=0;y<d;y++)v+=c[y]*u[y];n.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ym(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let z=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(z){if(z!==sn&&i.convert(z)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(z){let O=z===Es&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(z!==Qn&&i.convert(z)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==En&&!O)return!1;return!0}function l(z){if(z==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";z="mediump"}if(z==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let h=n.precision!==void 0?n.precision:"highp",c=l(h);if(c!==h)console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c;let d=n.logarithmicDepthBuffer===!0,u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),k=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),x=e.getParameter(e.MAX_VARYING_VECTORS),w=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),C=v>0,A=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:k,maxVaryings:x,maxFragmentUniforms:w,vertexTextures:C,maxSamples:A}}function $m(e){let t=this,n=null,i=0,s=!1,r=!1,a=new vn,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||i!==0||s;return s=u,i=d.length,m},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=c(d,u,0)},this.setState=function(d,u,m){let{clippingPlanes:v,clipIntersection:y,clipShadows:f}=d,p=e.get(d);if(!s||v===null||v.length===0||r&&!f)if(r)c(null);else h();else{let k=r?0:i,x=k*4,w=p.clippingState||null;l.value=w,w=c(v,u,x,m);for(let C=0;C!==x;++C)w[C]=n[C];p.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=k}};function h(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function c(d,u,m,v){let y=d!==null?d.length:0,f=null;if(y!==0){if(f=l.value,v!==!0||f===null){let p=m+y*4,k=u.matrixWorldInverse;if(o.getNormalMatrix(k),f===null||f.length<p)f=new Float32Array(p);for(let x=0,w=m;x!==y;++x,w+=4)a.copy(d[x]).applyMatrix4(k,o),a.normal.toArray(f,w),f[w+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,f}}function Qm(e){let t=new WeakMap;function n(a,o){if(o===Ki)a.mapping=Zi;else if(o===Pr)a.mapping=di;return a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ki||o===Pr)if(t.has(a)){let l=t.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new Ho(l.height);return h.fromEquirectangularTexture(e,a),t.set(a,h),a.addEventListener("dispose",s),n(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);if(l!==void 0)t.delete(o),l.dispose()}function r(){t=new WeakMap}return{get:i,dispose:r}}var os=4,Ac=[0.125,0.215,0.35,0.446,0.526,0.582],xi=20,rl=new el,Rc=new qe,al=null,ol=0,ll=0,hl=!1,bi=(1+Math.sqrt(5))/2,as=1/bi,zc=[new P(-bi,as,0),new P(bi,as,0),new P(-as,0,bi),new P(as,0,bi),new P(0,bi,-as),new P(0,bi,as),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],eg=new P;class Gs{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=eg}=s;al=this._renderer.getRenderTarget(),ol=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel(),hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let o=this._allocateTargets();if(o.depthBuffer=!0,this._sceneToCubeUV(e,n,i,o,a),t>0)this._blur(o,0,0,t);return this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Dc(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Pc(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(al,ol,ll),this._renderer.xr.enabled=hl,e.scissorTest=!1,Qr(e,0,0,e.width,e.height)}_fromTexture(e,t){if(e.mapping===Zi||e.mapping===di)this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);al=this._renderer.getRenderTarget(),ol=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel(),hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:Es,format:sn,colorSpace:zs,depthBuffer:!1},i=Cc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=Cc(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tg(s)),this._blurMaterial=ng(s,e,t)}return i}_compileMaterial(e){let t=new St(this._lodPlanes[0],e);this._renderer.compile(t,rl)}_sceneToCubeUV(e,t,n,i,s){let o=new Bt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,{autoClear:d,toneMapping:u}=c;if(c.getClearColor(Rc),c.toneMapping=_n,c.autoClear=!1,c.state.buffers.depth.getReversed())c.setRenderTarget(i),c.clearDepth(),c.setRenderTarget(null);let v=new ns({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),y=new St(new is,v),f=!1,p=e.background;if(p){if(p.isColor)v.color.copy(p),e.background=null,f=!0}else v.color.copy(Rc),f=!0;for(let k=0;k<6;k++){let x=k%3;if(x===0)o.up.set(0,l[k],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x+h[k],s.y,s.z);else if(x===1)o.up.set(0,0,l[k]),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y+h[k],s.z);else o.up.set(0,l[k],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y,s.z+h[k]);let w=this._cubeSize;if(Qr(i,x*w,k>2?w:0,w,w),c.setRenderTarget(i),f)c.render(y,o);c.render(e,o)}y.geometry.dispose(),y.material.dispose(),c.toneMapping=u,c.autoClear=d,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Zi||e.mapping===di;if(i){if(this._cubemapMaterial===null)this._cubemapMaterial=Dc();this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=Pc();let s=i?this._cubemapMaterial:this._equirectMaterial,r=new St(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let o=this._cubeSize;Qr(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(r,rl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=zc[(i-s-1)%zc.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,r,a){let o=this._renderer,l=this._blurMaterial;if(r!=="latitudinal"&&r!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let h=3,c=new St(this._lodPlanes[i],l),d=l.uniforms,u=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*xi-1),v=s/m,y=isFinite(s)?1+Math.floor(h*v):xi;if(y>xi)console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${xi}`);let f=[],p=0;for(let A=0;A<xi;++A){let z=A/v,O=Math.exp(-z*z/2);if(f.push(O),A===0)p+=O;else if(A<y)p+=2*O}for(let A=0;A<f.length;A++)f[A]=f[A]/p;if(d.envMap.value=e.texture,d.samples.value=y,d.weights.value=f,d.latitudinal.value=r==="latitudinal",a)d.poleAxis.value=a;let{_lodMax:k}=this;d.dTheta.value=m,d.mipInt.value=k-n;let x=this._sizeLods[i],w=3*x*(i>k-os?i-k+os:0),C=4*(this._cubeSize-x);Qr(t,w,C,3*x,2*x),o.setRenderTarget(t),o.render(c,rl)}}function tg(e){let t=[],n=[],i=[],s=e,r=e-os+1+Ac.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);n.push(o);let l=1/o;if(a>e-os)l=Ac[a-e+os-1];else if(a===0)l=0;i.push(l);let h=1/(o-2),c=-h,d=1+h,u=[c,c,d,c,d,d,c,c,d,d,c,d],m=6,v=6,y=3,f=2,p=1,k=new Float32Array(y*v*m),x=new Float32Array(f*v*m),w=new Float32Array(p*v*m);for(let A=0;A<m;A++){let z=A%3*2/3-1,O=A>2?0:-1,S=[z,O,0,z+0.6666666666666666,O,0,z+0.6666666666666666,O+1,0,z,O,0,z+0.6666666666666666,O+1,0,z,O+1,0];k.set(S,y*v*A),x.set(u,f*v*A);let b=[A,A,A,A,A,A];w.set(b,p*v*A)}let C=new Zt;if(C.setAttribute("position",new st(k,y)),C.setAttribute("uv",new st(x,f)),C.setAttribute("faceIndex",new st(w,p)),t.push(C),s>os)s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Cc(e,t,n){let i=new Nn(e,t,n);return i.texture.mapping=Ms,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qr(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function ng(e,t,n){let i=new Float32Array(xi),s=new P(0,1,0);return new cn({name:"SphericalGaussianBlur",defines:{n:xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ul(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Pc(){return new cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ul(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Dc(){return new cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function ul(){return`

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
	`}function ig(e){let t=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,h=l===Ki||l===Pr,c=l===Zi||l===di;if(h||c){let d=t.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u){if(n===null)n=new Gs(e);return d=h?n.fromEquirectangular(o,d):n.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture}else if(d!==void 0)return d.texture;else{let m=o.image;if(h&&m&&m.height>0||c&&m&&s(m)){if(n===null)n=new Gs(e);return d=h?n.fromEquirectangular(o):n.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let l=0,h=6;for(let c=0;c<h;c++)if(o[c]!==void 0)l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=t.get(l);if(h!==void 0)t.delete(l),h.dispose()}function a(){if(t=new WeakMap,n!==null)n.dispose(),n=null}return{get:i,dispose:a}}function sg(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)ji("THREE.WebGLRenderer: "+i+" extension not supported.");return s}}}function rg(e,t,n,i){let s={},r=new WeakMap;function a(d){let u=d.target;if(u.index!==null)t.remove(u.index);for(let v in u.attributes)t.remove(u.attributes[v]);u.removeEventListener("dispose",a),delete s[u.id];let m=r.get(u);if(m)t.remove(m),r.delete(u);if(i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0)delete u._maxInstanceCount;n.memory.geometries--}function o(d,u){if(s[u.id]===!0)return u;return u.addEventListener("dispose",a),s[u.id]=!0,n.memory.geometries++,u}function l(d){let u=d.attributes;for(let m in u)t.update(u[m],e.ARRAY_BUFFER)}function h(d){let u=[],m=d.index,v=d.attributes.position,y=0;if(m!==null){let k=m.array;y=m.version;for(let x=0,w=k.length;x<w;x+=3){let C=k[x+0],A=k[x+1],z=k[x+2];u.push(C,A,A,z,z,C)}}else if(v!==void 0){let k=v.array;y=v.version;for(let x=0,w=k.length/3-1;x<w;x+=3){let C=x+0,A=x+1,z=x+2;u.push(C,A,A,z,z,C)}}else return;let f=new((Uo(u))?Hr:Br)(u,1);f.version=y;let p=r.get(d);if(p)t.remove(p);r.set(d,f)}function c(d){let u=r.get(d);if(u){let m=d.index;if(m!==null){if(u.version<m.version)h(d)}}else h(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:c}}function ag(e,t,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,m){e.drawElements(i,m,r,u*a),n.update(m,i,1)}function h(u,m,v){if(v===0)return;e.drawElementsInstanced(i,m,r,u*a,v),n.update(m,i,v)}function c(u,m,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,u,0,v);let f=0;for(let p=0;p<v;p++)f+=m[p];n.update(f,i,1)}function d(u,m,v,y){if(v===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<u.length;p++)h(u[p]/a,m[p],y[p]);else{f.multiDrawElementsInstancedWEBGL(i,m,0,r,u,0,y,0,v);let p=0;for(let k=0;k<v;k++)p+=m[k]*y[k];n.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function og(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function lg(e,t,n){let i=new WeakMap,s=new bt;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,u=i.get(o);if(u===void 0||u.count!==d){let S=function(){z.dispose(),i.delete(o),o.removeEventListener("dispose",S)};if(u!==void 0)u.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],k=o.morphAttributes.color||[],x=0;if(m===!0)x=1;if(v===!0)x=2;if(y===!0)x=3;let w=o.attributes.position.count*x,C=1;if(w>t.maxTextureSize)C=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize;let A=new Float32Array(w*C*4*d),z=new Or(A,w,C,d);z.type=En,z.needsUpdate=!0;let O=x*4;for(let b=0;b<d;b++){let E=f[b],N=p[b],W=k[b],B=w*C*4*b;for(let Z=0;Z<E.count;Z++){let j=Z*O;if(m===!0)s.fromBufferAttribute(E,Z),A[B+j+0]=s.x,A[B+j+1]=s.y,A[B+j+2]=s.z,A[B+j+3]=0;if(v===!0)s.fromBufferAttribute(N,Z),A[B+j+4]=s.x,A[B+j+5]=s.y,A[B+j+6]=s.z,A[B+j+7]=0;if(y===!0)s.fromBufferAttribute(W,Z),A[B+j+8]=s.x,A[B+j+9]=s.y,A[B+j+10]=s.z,A[B+j+11]=W.itemSize===4?s.w:1}}u={count:d,texture:z,size:new Ge(w,C)},i.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let m=0;for(let y=0;y<h.length;y++)m+=h[y];let v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function hg(e,t,n,i){let s=new WeakMap;function r(l){let h=i.render.frame,c=l.geometry,d=t.get(l,c);if(s.get(d)!==h)t.update(d),s.set(d,h);if(l.isInstancedMesh){if(l.hasEventListener("dispose",o)===!1)l.addEventListener("dispose",o);if(s.get(l)!==h){if(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null)n.update(l.instanceColor,e.ARRAY_BUFFER);s.set(l,h)}}if(l.isSkinnedMesh){let u=l.skeleton;if(s.get(u)!==h)u.update(),s.set(u,h)}return d}function a(){s=new WeakMap}function o(l){let h=l.target;if(h.removeEventListener("dispose",o),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:r,dispose:a}}var $c=new Rt,Ic=new Xr(1,1),Qc=new Or,ed=new Ps,td=new Wr,Lc=[],Uc=[],Fc=new Float32Array(16),Nc=new Float32Array(9),Oc=new Float32Array(4);function ls(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Lc[s];if(r===void 0)r=new Float32Array(s),Lc[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function wt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Mt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function ta(e,t){let n=Uc[t];if(n===void 0)n=new Int32Array(t),Uc[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function cg(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function dg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(wt(n,t))return;e.uniform2fv(this.addr,t),Mt(n,t)}}function ug(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(wt(n,t))return;e.uniform3fv(this.addr,t),Mt(n,t)}}function fg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(wt(n,t))return;e.uniform4fv(this.addr,t),Mt(n,t)}}function pg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(wt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Mt(n,t)}else{if(wt(n,i))return;Oc.set(i),e.uniformMatrix2fv(this.addr,!1,Oc),Mt(n,i)}}function mg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(wt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Mt(n,t)}else{if(wt(n,i))return;Nc.set(i),e.uniformMatrix3fv(this.addr,!1,Nc),Mt(n,i)}}function gg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(wt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Mt(n,t)}else{if(wt(n,i))return;Fc.set(i),e.uniformMatrix4fv(this.addr,!1,Fc),Mt(n,i)}}function vg(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function yg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(wt(n,t))return;e.uniform2iv(this.addr,t),Mt(n,t)}}function _g(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(wt(n,t))return;e.uniform3iv(this.addr,t),Mt(n,t)}}function bg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(wt(n,t))return;e.uniform4iv(this.addr,t),Mt(n,t)}}function xg(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function Sg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(wt(n,t))return;e.uniform2uiv(this.addr,t),Mt(n,t)}}function wg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(wt(n,t))return;e.uniform3uiv(this.addr,t),Mt(n,t)}}function Mg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(wt(n,t))return;e.uniform4uiv(this.addr,t),Mt(n,t)}}function Tg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)Ic.compareFunction=Co,r=Ic;else r=$c;n.setTexture2D(t||r,s)}function kg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||ed,s)}function Eg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTextureCube(t||td,s)}function Ag(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||Qc,s)}function Rg(e){switch(e){case 5126:return cg;case 35664:return dg;case 35665:return ug;case 35666:return fg;case 35674:return pg;case 35675:return mg;case 35676:return gg;case 5124:case 35670:return vg;case 35667:case 35671:return yg;case 35668:case 35672:return _g;case 35669:case 35673:return bg;case 5125:return xg;case 36294:return Sg;case 36295:return wg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return kg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Ag}}function zg(e,t){e.uniform1fv(this.addr,t)}function Cg(e,t){let n=ls(t,this.size,2);e.uniform2fv(this.addr,n)}function Pg(e,t){let n=ls(t,this.size,3);e.uniform3fv(this.addr,n)}function Dg(e,t){let n=ls(t,this.size,4);e.uniform4fv(this.addr,n)}function Ig(e,t){let n=ls(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Lg(e,t){let n=ls(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ug(e,t){let n=ls(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Fg(e,t){e.uniform1iv(this.addr,t)}function Ng(e,t){e.uniform2iv(this.addr,t)}function Og(e,t){e.uniform3iv(this.addr,t)}function Bg(e,t){e.uniform4iv(this.addr,t)}function Hg(e,t){e.uniform1uiv(this.addr,t)}function Gg(e,t){e.uniform2uiv(this.addr,t)}function Wg(e,t){e.uniform3uiv(this.addr,t)}function jg(e,t){e.uniform4uiv(this.addr,t)}function Vg(e,t,n){let i=this.cache,s=t.length,r=ta(n,s);if(!wt(i,r))e.uniform1iv(this.addr,r),Mt(i,r);for(let a=0;a!==s;++a)n.setTexture2D(t[a]||$c,r[a])}function Xg(e,t,n){let i=this.cache,s=t.length,r=ta(n,s);if(!wt(i,r))e.uniform1iv(this.addr,r),Mt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||ed,r[a])}function Zg(e,t,n){let i=this.cache,s=t.length,r=ta(n,s);if(!wt(i,r))e.uniform1iv(this.addr,r),Mt(i,r);for(let a=0;a!==s;++a)n.setTextureCube(t[a]||td,r[a])}function Kg(e,t,n){let i=this.cache,s=t.length,r=ta(n,s);if(!wt(i,r))e.uniform1iv(this.addr,r),Mt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||Qc,r[a])}function qg(e){switch(e){case 5126:return zg;case 35664:return Cg;case 35665:return Pg;case 35666:return Dg;case 35674:return Ig;case 35675:return Lg;case 35676:return Ug;case 5124:case 35670:return Fg;case 35667:case 35671:return Ng;case 35668:case 35672:return Og;case 35669:case 35673:return Bg;case 5125:return Hg;case 36294:return Gg;case 36295:return Wg;case 36296:return jg;case 35678:case 36198:case 36298:case 36306:case 35682:return Vg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return Kg}}class nd{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Rg(t.type)}}class id{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qg(t.type)}}class sd{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var cl=/(\w+)(\])?(\[|\.)?/g;function Bc(e,t){e.seq.push(t),e.map[t.id]=t}function Jg(e,t,n){let i=e.name,s=i.length;cl.lastIndex=0;while(!0){let r=cl.exec(i),a=cl.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l)o=o|0;if(h===void 0||h==="["&&a+2===s){Bc(n,h===void 0?new nd(o,e,t):new id(o,e,t));break}else{let d=n.map[o];if(d===void 0)d=new sd(o),Bc(n,d);n=d}}}class Hs{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);Jg(s,r,this)}}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Hc(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Yg=37297,$g=0;function Qg(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var Gc=new We;function ev(e){$e._getMatrix(Gc,$e.workingColorSpace,e);let t=`mat3( ${Gc.elements.map((n)=>n.toFixed(4))} )`;switch($e.getTransfer(e)){case zo:return[t,"LinearTransferOETF"];case ft:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Wc(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+Qg(e.getShaderSource(t),o)}else return r}function tv(e,t){let n=ev(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function nv(e,t){let n;switch(t){case Kh:n="Linear";break;case qh:n="Reinhard";break;case Jh:n="Cineon";break;case Yh:n="ACESFilmic";break;case Qh:n="AgX";break;case ec:n="Neutral";break;case $h:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var ea=new P;function iv(){$e.getLuminanceCoefficients(ea);let e=ea.x.toFixed(4),t=ea.y.toFixed(4),n=ea.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function sv(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bs).join(`
`)}function rv(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function av(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Bs(e){return e!==""}function jc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function dl(e){return e.replace(ov,hv)}var lv=new Map;function hv(e,t){let n=Ve[t];if(n===void 0){let i=lv.get(t);if(i!==void 0)n=Ve[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw Error("Can not resolve #include <"+t+">")}return dl(n)}var cv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xc(e){return e.replace(cv,dv)}function dv(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zc(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}function uv(e){let t="SHADOWMAP_TYPE_BASIC";if(e.shadowMapType===Va)t="SHADOWMAP_TYPE_PCF";else if(e.shadowMapType===Eh)t="SHADOWMAP_TYPE_PCF_SOFT";else if(e.shadowMapType===Tn)t="SHADOWMAP_TYPE_VSM";return t}function fv(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Zi:case di:t="ENVMAP_TYPE_CUBE";break;case Ms:t="ENVMAP_TYPE_CUBE_UV";break}return t}function pv(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case di:t="ENVMAP_MODE_REFRACTION";break}return t}function mv(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Vh:t="ENVMAP_BLENDING_MULTIPLY";break;case Xh:t="ENVMAP_BLENDING_MIX";break;case Zh:t="ENVMAP_BLENDING_ADD";break}return t}function gv(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function vv(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=uv(n),h=fv(n),c=pv(n),d=mv(n),u=gv(n),m=sv(n),v=rv(r),y=s.createProgram(),f,p,k=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Bs).join(`
`),f.length>0)f+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Bs).join(`
`),p.length>0)p+=`
`}else f=[Zc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Bs).join(`
`),p=[Zc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==_n?"#define TONE_MAPPING":"",n.toneMapping!==_n?Ve.tonemapping_pars_fragment:"",n.toneMapping!==_n?nv("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,tv("linearToOutputTexel",n.outputColorSpace),iv(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Bs).join(`
`);if(a=dl(a),a=jc(a,n),a=Vc(a,n),o=dl(o),o=jc(o,n),o=Vc(o,n),a=Xc(a),o=Xc(o),n.isRawShaderMaterial!==!0)k=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,p=["#define varying in",n.glslVersion===Po?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Po?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let x=k+f+a,w=k+p+o,C=Hc(s,s.VERTEX_SHADER,x),A=Hc(s,s.FRAGMENT_SHADER,w);if(s.attachShader(y,C),s.attachShader(y,A),n.index0AttributeName!==void 0)s.bindAttribLocation(y,0,n.index0AttributeName);else if(n.morphTargets===!0)s.bindAttribLocation(y,0,"position");s.linkProgram(y);function z(E){if(e.debug.checkShaderErrors){let N=s.getProgramInfoLog(y)||"",W=s.getShaderInfoLog(C)||"",B=s.getShaderInfoLog(A)||"",Z=N.trim(),j=W.trim(),Q=B.trim(),H=!0,D=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,y,C,A);else{let q=Wc(s,C,"vertex"),ee=Wc(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+Z+`
`+q+`
`+ee)}else if(Z!=="")console.warn("THREE.WebGLProgram: Program Info Log:",Z);else if(j===""||Q==="")D=!1;if(D)E.diagnostics={runnable:H,programLog:Z,vertexShader:{log:j,prefix:f},fragmentShader:{log:Q,prefix:p}}}s.deleteShader(C),s.deleteShader(A),O=new Hs(s,y),S=av(s,y)}let O;this.getUniforms=function(){if(O===void 0)z(this);return O};let S;this.getAttributes=function(){if(S===void 0)z(this);return S};let b=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(b===!1)b=s.getProgramParameter(y,Yg);return b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=$g++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=C,this.fragmentShader=A,this}var yv=0;class rd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let{vertexShader:t,fragmentShader:n}=e,i=this._getShaderStage(t),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);if(r.has(i)===!1)r.add(i),i.usedTimes++;if(r.has(s)===!1)r.add(s),s.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new ad(e),t.set(e,n);return n}}class ad{constructor(e){this.id=yv++,this.code=e,this.usedTimes=0}}function _v(e,t,n,i,s,r,a){let o=new Is,l=new rd,h=new Set,c=[],{logarithmicDepthBuffer:d,vertexTextures:u,precision:m}=s,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){if(h.add(S),S===0)return"uv";return`uv${S}`}function f(S,b,E,N,W){let B=N.fog,Z=W.geometry,j=S.isMeshStandardMaterial?N.environment:null,Q=(S.isMeshStandardMaterial?n:t).get(S.envMap||j),H=!!Q&&Q.mapping===Ms?Q.image.height:null,D=v[S.type];if(S.precision!==null){if(m=s.getMaxPrecision(S.precision),m!==S.precision)console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead.")}let q=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ee=q!==void 0?q.length:0,re=0;if(Z.morphAttributes.position!==void 0)re=1;if(Z.morphAttributes.normal!==void 0)re=2;if(Z.morphAttributes.color!==void 0)re=3;let ue,xe,G,U;if(D){let rt=Rn[D];ue=rt.vertexShader,xe=rt.fragmentShader}else ue=S.vertexShader,xe=S.fragmentShader,l.update(S),G=l.getVertexShaderID(S),U=l.getFragmentShaderID(S);let J=e.getRenderTarget(),ae=e.state.buffers.depth.getReversed(),ve=W.isInstancedMesh===!0,Se=W.isBatchedMesh===!0,_e=!!S.map,M=!!S.matcap,pe=!!Q,Me=!!S.aoMap,ze=!!S.lightMap,we=!!S.bumpMap,je=!!S.normalMap,K=!!S.displacementMap,ne=!!S.emissiveMap,Ue=!!S.metalnessMap,Xe=!!S.roughnessMap,tt=S.anisotropy>0,T=S.clearcoat>0,g=S.dispersion>0,F=S.iridescence>0,te=S.sheen>0,se=S.transmission>0,Y=tt&&!!S.anisotropyMap,Te=T&&!!S.clearcoatMap,ce=T&&!!S.clearcoatNormalMap,Ce=T&&!!S.clearcoatRoughnessMap,Oe=F&&!!S.iridescenceMap,he=F&&!!S.iridescenceThicknessMap,ye=te&&!!S.sheenColorMap,Pe=te&&!!S.sheenRoughnessMap,De=!!S.specularMap,be=!!S.specularColorMap,Ze=!!S.specularIntensityMap,R=se&&!!S.transmissionMap,me=se&&!!S.thicknessMap,de=!!S.gradientMap,Ee=!!S.alphaMap,oe=S.alphaTest>0,ie=!!S.alphaHash,Re=!!S.extensions,He=_n;if(S.toneMapped){if(J===null||J.isXRRenderTarget===!0)He=e.toneMapping}let dt={shaderID:D,shaderType:S.type,shaderName:S.name,vertexShader:ue,fragmentShader:xe,defines:S.defines,customVertexShaderID:G,customFragmentShaderID:U,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:Se,batchingColor:Se&&W._colorsTexture!==null,instancing:ve,instancingColor:ve&&W.instanceColor!==null,instancingMorph:ve&&W.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:J===null?e.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:zs,alphaToCoverage:!!S.alphaToCoverage,map:_e,matcap:M,envMap:pe,envMapMode:pe&&Q.mapping,envMapCubeUVHeight:H,aoMap:Me,lightMap:ze,bumpMap:we,normalMap:je,displacementMap:u&&K,emissiveMap:ne,normalMapObjectSpace:je&&S.normalMapType===pc,normalMapTangentSpace:je&&S.normalMapType===fc,metalnessMap:Ue,roughnessMap:Xe,anisotropy:tt,anisotropyMap:Y,clearcoat:T,clearcoatMap:Te,clearcoatNormalMap:ce,clearcoatRoughnessMap:Ce,dispersion:g,iridescence:F,iridescenceMap:Oe,iridescenceThicknessMap:he,sheen:te,sheenColorMap:ye,sheenRoughnessMap:Pe,specularMap:De,specularColorMap:be,specularIntensityMap:Ze,transmission:se,transmissionMap:R,thicknessMap:me,gradientMap:de,opaque:S.transparent===!1&&S.blending===Ss&&S.alphaToCoverage===!1,alphaMap:Ee,alphaTest:oe,alphaHash:ie,combine:S.combine,mapUv:_e&&y(S.map.channel),aoMapUv:Me&&y(S.aoMap.channel),lightMapUv:ze&&y(S.lightMap.channel),bumpMapUv:we&&y(S.bumpMap.channel),normalMapUv:je&&y(S.normalMap.channel),displacementMapUv:K&&y(S.displacementMap.channel),emissiveMapUv:ne&&y(S.emissiveMap.channel),metalnessMapUv:Ue&&y(S.metalnessMap.channel),roughnessMapUv:Xe&&y(S.roughnessMap.channel),anisotropyMapUv:Y&&y(S.anisotropyMap.channel),clearcoatMapUv:Te&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:ce&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:he&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&y(S.sheenRoughnessMap.channel),specularMapUv:De&&y(S.specularMap.channel),specularColorMapUv:be&&y(S.specularColorMap.channel),specularIntensityMapUv:Ze&&y(S.specularIntensityMap.channel),transmissionMapUv:R&&y(S.transmissionMap.channel),thicknessMapUv:me&&y(S.thicknessMap.channel),alphaMapUv:Ee&&y(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(je||tt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!Z.attributes.uv&&(_e||Ee),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ae,skinning:W.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:re,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:e.shadowMap.enabled&&E.length>0,shadowMapType:e.shadowMap.type,toneMapping:He,decodeVideoTexture:_e&&S.map.isVideoTexture===!0&&$e.getTransfer(S.map.colorSpace)===ft,decodeVideoTextureEmissive:ne&&S.emissiveMap.isVideoTexture===!0&&$e.getTransfer(S.emissiveMap.colorSpace)===ft,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Dt,flipSided:S.side===nn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Re&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&S.extensions.multiDraw===!0||Se)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return dt.vertexUv1s=h.has(1),dt.vertexUv2s=h.has(2),dt.vertexUv3s=h.has(3),h.clear(),dt}function p(S){let b=[];if(S.shaderID)b.push(S.shaderID);else b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID);if(S.defines!==void 0)for(let E in S.defines)b.push(E),b.push(S.defines[E]);if(S.isRawShaderMaterial===!1)k(b,S),x(b,S),b.push(e.outputColorSpace);return b.push(S.customProgramCacheKey),b.join()}function k(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function x(S,b){if(o.disableAll(),b.supportsVertexTextures)o.enable(0);if(b.instancing)o.enable(1);if(b.instancingColor)o.enable(2);if(b.instancingMorph)o.enable(3);if(b.matcap)o.enable(4);if(b.envMap)o.enable(5);if(b.normalMapObjectSpace)o.enable(6);if(b.normalMapTangentSpace)o.enable(7);if(b.clearcoat)o.enable(8);if(b.iridescence)o.enable(9);if(b.alphaTest)o.enable(10);if(b.vertexColors)o.enable(11);if(b.vertexAlphas)o.enable(12);if(b.vertexUv1s)o.enable(13);if(b.vertexUv2s)o.enable(14);if(b.vertexUv3s)o.enable(15);if(b.vertexTangents)o.enable(16);if(b.anisotropy)o.enable(17);if(b.alphaHash)o.enable(18);if(b.batching)o.enable(19);if(b.dispersion)o.enable(20);if(b.batchingColor)o.enable(21);if(b.gradientMap)o.enable(22);if(S.push(o.mask),o.disableAll(),b.fog)o.enable(0);if(b.useFog)o.enable(1);if(b.flatShading)o.enable(2);if(b.logarithmicDepthBuffer)o.enable(3);if(b.reversedDepthBuffer)o.enable(4);if(b.skinning)o.enable(5);if(b.morphTargets)o.enable(6);if(b.morphNormals)o.enable(7);if(b.morphColors)o.enable(8);if(b.premultipliedAlpha)o.enable(9);if(b.shadowMapEnabled)o.enable(10);if(b.doubleSided)o.enable(11);if(b.flipSided)o.enable(12);if(b.useDepthPacking)o.enable(13);if(b.dithering)o.enable(14);if(b.transmission)o.enable(15);if(b.sheen)o.enable(16);if(b.opaque)o.enable(17);if(b.pointsUvs)o.enable(18);if(b.decodeVideoTexture)o.enable(19);if(b.decodeVideoTextureEmissive)o.enable(20);if(b.alphaToCoverage)o.enable(21);S.push(o.mask)}function w(S){let b=v[S.type],E;if(b){let N=Rn[b];E=Tc.clone(N.uniforms)}else E=S.uniforms;return E}function C(S,b){let E;for(let N=0,W=c.length;N<W;N++){let B=c[N];if(B.cacheKey===b){E=B,++E.usedTimes;break}}if(E===void 0)E=new vv(e,b,S,r),c.push(E);return E}function A(S){if(--S.usedTimes===0){let b=c.indexOf(S);c[b]=c[c.length-1],c.pop(),S.destroy()}}function z(S){l.remove(S)}function O(){l.dispose()}return{getParameters:f,getProgramCacheKey:p,getUniforms:w,acquireProgram:C,releaseProgram:A,releaseShaderCache:z,programs:c,dispose:O}}function bv(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function xv(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Kc(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function qc(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(d,u,m,v,y,f){let p=e[t];if(p===void 0)p={id:d.id,object:d,geometry:u,material:m,groupOrder:v,renderOrder:d.renderOrder,z:y,group:f},e[t]=p;else p.id=d.id,p.object=d,p.geometry=u,p.material=m,p.groupOrder=v,p.renderOrder=d.renderOrder,p.z=y,p.group=f;return t++,p}function o(d,u,m,v,y,f){let p=a(d,u,m,v,y,f);if(m.transmission>0)i.push(p);else if(m.transparent===!0)s.push(p);else n.push(p)}function l(d,u,m,v,y,f){let p=a(d,u,m,v,y,f);if(m.transmission>0)i.unshift(p);else if(m.transparent===!0)s.unshift(p);else n.unshift(p)}function h(d,u){if(n.length>1)n.sort(d||xv);if(i.length>1)i.sort(u||Kc);if(s.length>1)s.sort(u||Kc)}function c(){for(let d=t,u=e.length;d<u;d++){let m=e[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:c,sort:h}}function Sv(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new qc,e.set(i,[a]);else if(s>=r.length)a=new qc,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function wv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new P,color:new qe};break;case"SpotLight":n={position:new P,direction:new P,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new P,color:new qe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new P,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":n={color:new qe,position:new P,halfWidth:new P,halfHeight:new P};break}return e[t.id]=n,n}}}function Mv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var Tv=0;function kv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Ev(e){let t=new wv,n=Mv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new P);let s=new P,r=new ot,a=new ot;function o(h){let c=0,d=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let m=0,v=0,y=0,f=0,p=0,k=0,x=0,w=0,C=0,A=0,z=0;h.sort(kv);for(let S=0,b=h.length;S<b;S++){let E=h[S],{color:N,intensity:W,distance:B}=E,Z=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)c+=N.r*W,d+=N.g*W,u+=N.b*W;else if(E.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(E.sh.coefficients[j],W);z++}else if(E.isDirectionalLight){let j=t.get(E);if(j.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let Q=E.shadow,H=n.get(E);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,i.directionalShadow[m]=H,i.directionalShadowMap[m]=Z,i.directionalShadowMatrix[m]=E.shadow.matrix,k++}i.directional[m]=j,m++}else if(E.isSpotLight){let j=t.get(E);j.position.setFromMatrixPosition(E.matrixWorld),j.color.copy(N).multiplyScalar(W),j.distance=B,j.coneCos=Math.cos(E.angle),j.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),j.decay=E.decay,i.spot[y]=j;let Q=E.shadow;if(E.map){if(i.spotLightMap[C]=E.map,C++,Q.updateMatrices(E),E.castShadow)A++}if(i.spotLightMatrix[y]=Q.matrix,E.castShadow){let H=n.get(E);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,i.spotShadow[y]=H,i.spotShadowMap[y]=Z,w++}y++}else if(E.isRectAreaLight){let j=t.get(E);j.color.copy(N).multiplyScalar(W),j.halfWidth.set(E.width*0.5,0,0),j.halfHeight.set(0,E.height*0.5,0),i.rectArea[f]=j,f++}else if(E.isPointLight){let j=t.get(E);if(j.color.copy(E.color).multiplyScalar(E.intensity),j.distance=E.distance,j.decay=E.decay,E.castShadow){let Q=E.shadow,H=n.get(E);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,H.shadowCameraNear=Q.camera.near,H.shadowCameraFar=Q.camera.far,i.pointShadow[v]=H,i.pointShadowMap[v]=Z,i.pointShadowMatrix[v]=E.shadow.matrix,x++}i.point[v]=j,v++}else if(E.isHemisphereLight){let j=t.get(E);j.skyColor.copy(E.color).multiplyScalar(W),j.groundColor.copy(E.groundColor).multiplyScalar(W),i.hemi[p]=j,p++}}if(f>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2;else i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2;i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=u;let O=i.hash;if(O.directionalLength!==m||O.pointLength!==v||O.spotLength!==y||O.rectAreaLength!==f||O.hemiLength!==p||O.numDirectionalShadows!==k||O.numPointShadows!==x||O.numSpotShadows!==w||O.numSpotMaps!==C||O.numLightProbes!==z)i.directional.length=m,i.spot.length=y,i.rectArea.length=f,i.point.length=v,i.hemi.length=p,i.directionalShadow.length=k,i.directionalShadowMap.length=k,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=k,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=w+C-A,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=z,O.directionalLength=m,O.pointLength=v,O.spotLength=y,O.rectAreaLength=f,O.hemiLength=p,O.numDirectionalShadows=k,O.numPointShadows=x,O.numSpotShadows=w,O.numSpotMaps=C,O.numLightProbes=z,i.version=Tv++}function l(h,c){let d=0,u=0,m=0,v=0,y=0,f=c.matrixWorldInverse;for(let p=0,k=h.length;p<k;p++){let x=h[p];if(x.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),d++}else if(x.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),m++}else if(x.isRectAreaLight){let w=i.rectArea[v];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(f),a.identity(),r.copy(x.matrixWorld),r.premultiply(f),a.extractRotation(r),w.halfWidth.set(x.width*0.5,0,0),w.halfHeight.set(0,x.height*0.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(x.isPointLight){let w=i.point[u];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(f),u++}else if(x.isHemisphereLight){let w=i.hemi[y];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(f),y++}}}return{setup:o,setupView:l,state:i}}function Jc(e){let t=new Ev(e),n=[],i=[];function s(c){h.camera=c,n.length=0,i.length=0}function r(c){n.push(c)}function a(c){i.push(c)}function o(){t.setup(n)}function l(c){t.setupView(n,c)}let h={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Av(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new Jc(e),t.set(s,[o]);else if(r>=a.length)o=new Jc(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var Rv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zv=`uniform sampler2D shadow_pass;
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
}`;function Cv(e,t,n){let i=new Vr,s=new Ge,r=new Ge,a=new bt,o=new Go({depthPacking:uc}),l=new Wo,h={},c=n.maxTextureSize,d={[Yn]:nn,[nn]:Yn,[Dt]:Dt},u=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:Rv,fragmentShader:zv}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let v=new Zt;v.setAttribute("position",new st(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let y=new St(v,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Va;let p=this.type;this.render=function(A,z,O){if(f.enabled===!1)return;if(f.autoUpdate===!1&&f.needsUpdate===!1)return;if(A.length===0)return;let S=e.getRenderTarget(),b=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),N=e.state;if(N.setBlending($n),N.buffers.depth.getReversed()===!0)N.buffers.color.setClear(0,0,0,0);else N.buffers.color.setClear(1,1,1,1);N.buffers.depth.setTest(!0),N.setScissorTest(!1);let W=p!==Tn&&this.type===Tn,B=p===Tn&&this.type!==Tn;for(let Z=0,j=A.length;Z<j;Z++){let Q=A[Z],H=Q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let D=H.getFrameExtents();if(s.multiply(D),r.copy(H.mapSize),s.x>c||s.y>c){if(s.x>c)r.x=Math.floor(c/D.x),s.x=r.x*D.x,H.mapSize.x=r.x;if(s.y>c)r.y=Math.floor(c/D.y),s.y=r.y*D.y,H.mapSize.y=r.y}if(H.map===null||W===!0||B===!0){let ee=this.type!==Tn?{minFilter:Ji,magFilter:Ji}:{};if(H.map!==null)H.map.dispose();H.map=new Nn(s.x,s.y,ee),H.map.texture.name=Q.name+".shadowMap",H.camera.updateProjectionMatrix()}e.setRenderTarget(H.map),e.clear();let q=H.getViewportCount();for(let ee=0;ee<q;ee++){let re=H.getViewport(ee);a.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),N.viewport(a),H.updateMatrices(Q,ee),i=H.getFrustum(),w(z,O,H.camera,Q,this.type)}if(H.isPointLightShadow!==!0&&this.type===Tn)k(H,O);H.needsUpdate=!1}p=this.type,f.needsUpdate=!1,e.setRenderTarget(S,b,E)};function k(A,z){let O=t.update(y);if(u.defines.VSM_SAMPLES!==A.blurSamples)u.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new Nn(s.x,s.y);u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(z,null,O,u,y,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(z,null,O,m,y,null)}function x(A,z,O,S){let b=null,E=O.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(E!==void 0)b=E;else if(b=O.isPointLight===!0?l:o,e.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0||z.alphaToCoverage===!0){let N=b.uuid,W=z.uuid,B=h[N];if(B===void 0)B={},h[N]=B;let Z=B[W];if(Z===void 0)Z=b.clone(),B[W]=Z,z.addEventListener("dispose",C);b=Z}if(b.visible=z.visible,b.wireframe=z.wireframe,S===Tn)b.side=z.shadowSide!==null?z.shadowSide:z.side;else b.side=z.shadowSide!==null?z.shadowSide:d[z.side];if(b.alphaMap=z.alphaMap,b.alphaTest=z.alphaToCoverage===!0?0.5:z.alphaTest,b.map=z.map,b.clipShadows=z.clipShadows,b.clippingPlanes=z.clippingPlanes,b.clipIntersection=z.clipIntersection,b.displacementMap=z.displacementMap,b.displacementScale=z.displacementScale,b.displacementBias=z.displacementBias,b.wireframeLinewidth=z.wireframeLinewidth,b.linewidth=z.linewidth,O.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let N=e.properties.get(b);N.light=O}return b}function w(A,z,O,S,b){if(A.visible===!1)return;if(A.layers.test(z.layers)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&b===Tn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,A.matrixWorld);let W=t.update(A),B=A.material;if(Array.isArray(B)){let Z=W.groups;for(let j=0,Q=Z.length;j<Q;j++){let H=Z[j],D=B[H.materialIndex];if(D&&D.visible){let q=x(A,D,S,b);A.onBeforeShadow(e,A,z,O,W,q,H),e.renderBufferDirect(O,null,W,q,A,H),A.onAfterShadow(e,A,z,O,W,q,H)}}}else if(B.visible){let Z=x(A,B,S,b);A.onBeforeShadow(e,A,z,O,W,Z,null),e.renderBufferDirect(O,null,W,Z,A,null),A.onAfterShadow(e,A,z,O,W,Z,null)}}}let N=A.children;for(let W=0,B=N.length;W<B;W++)w(N[W],z,O,S,b)}function C(A){A.target.removeEventListener("dispose",C);for(let O in h){let S=h[O],b=A.target.uuid;if(b in S)S[b].dispose(),delete S[b]}}}var Pv={[kr]:Er,[Ar]:Xi,[Rr]:Cr,[ws]:zr,[Er]:kr,[Xi]:Ar,[Cr]:Rr,[zr]:ws};function Dv(e,t){function n(){let R=!1,me=new bt,de=null,Ee=new bt(0,0,0,0);return{setMask:function(oe){if(de!==oe&&!R)e.colorMask(oe,oe,oe,oe),de=oe},setLocked:function(oe){R=oe},setClear:function(oe,ie,Re,He,dt){if(dt===!0)oe*=He,ie*=He,Re*=He;if(me.set(oe,ie,Re,He),Ee.equals(me)===!1)e.clearColor(oe,ie,Re,He),Ee.copy(me)},reset:function(){R=!1,de=null,Ee.set(-1,0,0,0)}}}function i(){let R=!1,me=!1,de=null,Ee=null,oe=null;return{setReversed:function(ie){if(me!==ie){let Re=t.get("EXT_clip_control");if(ie)Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT);else Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT);me=ie;let He=oe;oe=null,this.setClear(He)}},getReversed:function(){return me},setTest:function(ie){if(ie)J(e.DEPTH_TEST);else ae(e.DEPTH_TEST)},setMask:function(ie){if(de!==ie&&!R)e.depthMask(ie),de=ie},setFunc:function(ie){if(me)ie=Pv[ie];if(Ee!==ie){switch(ie){case kr:e.depthFunc(e.NEVER);break;case Er:e.depthFunc(e.ALWAYS);break;case Ar:e.depthFunc(e.LESS);break;case ws:e.depthFunc(e.LEQUAL);break;case Rr:e.depthFunc(e.EQUAL);break;case zr:e.depthFunc(e.GEQUAL);break;case Xi:e.depthFunc(e.GREATER);break;case Cr:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Ee=ie}},setLocked:function(ie){R=ie},setClear:function(ie){if(oe!==ie){if(me)ie=1-ie;e.clearDepth(ie),oe=ie}},reset:function(){R=!1,de=null,Ee=null,oe=null,me=!1}}}function s(){let R=!1,me=null,de=null,Ee=null,oe=null,ie=null,Re=null,He=null,dt=null;return{setTest:function(rt){if(!R)if(rt)J(e.STENCIL_TEST);else ae(e.STENCIL_TEST)},setMask:function(rt){if(me!==rt&&!R)e.stencilMask(rt),me=rt},setFunc:function(rt,wn,Mn){if(de!==rt||Ee!==wn||oe!==Mn)e.stencilFunc(rt,wn,Mn),de=rt,Ee=wn,oe=Mn},setOp:function(rt,wn,Mn){if(ie!==rt||Re!==wn||He!==Mn)e.stencilOp(rt,wn,Mn),ie=rt,Re=wn,He=Mn},setLocked:function(rt){R=rt},setClear:function(rt){if(dt!==rt)e.clearStencil(rt),dt=rt},reset:function(){R=!1,me=null,de=null,Ee=null,oe=null,ie=null,Re=null,He=null,dt=null}}}let r=new n,a=new i,o=new s,l=new WeakMap,h=new WeakMap,c={},d={},u=new WeakMap,m=[],v=null,y=!1,f=null,p=null,k=null,x=null,w=null,C=null,A=null,z=new qe(0,0,0),O=0,S=!1,b=null,E=null,N=null,W=null,B=null,Z=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,Q=0,H=e.getParameter(e.VERSION);if(H.indexOf("WebGL")!==-1)Q=parseFloat(/^WebGL (\d)/.exec(H)[1]),j=Q>=1;else if(H.indexOf("OpenGL ES")!==-1)Q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),j=Q>=2;let D=null,q={},ee=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ue=new bt().fromArray(ee),xe=new bt().fromArray(re);function G(R,me,de,Ee){let oe=new Uint8Array(4),ie=e.createTexture();e.bindTexture(R,ie),e.texParameteri(R,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(R,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Re=0;Re<de;Re++)if(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)e.texImage3D(me,0,e.RGBA,1,1,Ee,0,e.RGBA,e.UNSIGNED_BYTE,oe);else e.texImage2D(me+Re,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,oe);return ie}let U={};U[e.TEXTURE_2D]=G(e.TEXTURE_2D,e.TEXTURE_2D,1),U[e.TEXTURE_CUBE_MAP]=G(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[e.TEXTURE_2D_ARRAY]=G(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),U[e.TEXTURE_3D]=G(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(e.DEPTH_TEST),a.setFunc(ws),we(!1),je(ja),J(e.CULL_FACE),Me($n);function J(R){if(c[R]!==!0)e.enable(R),c[R]=!0}function ae(R){if(c[R]!==!1)e.disable(R),c[R]=!1}function ve(R,me){if(d[R]!==me){if(e.bindFramebuffer(R,me),d[R]=me,R===e.DRAW_FRAMEBUFFER)d[e.FRAMEBUFFER]=me;if(R===e.FRAMEBUFFER)d[e.DRAW_FRAMEBUFFER]=me;return!0}return!1}function Se(R,me){let de=m,Ee=!1;if(R){if(de=u.get(me),de===void 0)de=[],u.set(me,de);let oe=R.textures;if(de.length!==oe.length||de[0]!==e.COLOR_ATTACHMENT0){for(let ie=0,Re=oe.length;ie<Re;ie++)de[ie]=e.COLOR_ATTACHMENT0+ie;de.length=oe.length,Ee=!0}}else if(de[0]!==e.BACK)de[0]=e.BACK,Ee=!0;if(Ee)e.drawBuffers(de)}function _e(R){if(v!==R)return e.useProgram(R),v=R,!0;return!1}let M={[Vi]:e.FUNC_ADD,[Ah]:e.FUNC_SUBTRACT,[Rh]:e.FUNC_REVERSE_SUBTRACT};M[zh]=e.MIN,M[Ch]=e.MAX;let pe={[Ph]:e.ZERO,[Mr]:e.ONE,[Dh]:e.SRC_COLOR,[Lh]:e.SRC_ALPHA,[Bh]:e.SRC_ALPHA_SATURATE,[Nh]:e.DST_COLOR,[Uh]:e.DST_ALPHA,[Ih]:e.ONE_MINUS_SRC_COLOR,[Tr]:e.ONE_MINUS_SRC_ALPHA,[Oh]:e.ONE_MINUS_DST_COLOR,[Fh]:e.ONE_MINUS_DST_ALPHA,[Hh]:e.CONSTANT_COLOR,[Gh]:e.ONE_MINUS_CONSTANT_COLOR,[Wh]:e.CONSTANT_ALPHA,[jh]:e.ONE_MINUS_CONSTANT_ALPHA};function Me(R,me,de,Ee,oe,ie,Re,He,dt,rt){if(R===$n){if(y===!0)ae(e.BLEND),y=!1;return}if(y===!1)J(e.BLEND),y=!0;if(R!==wr){if(R!==f||rt!==S){if(p!==Vi||w!==Vi)e.blendEquation(e.FUNC_ADD),p=Vi,w=Vi;if(rt)switch(R){case Ss:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Xa:e.blendFunc(e.ONE,e.ONE);break;case Za:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ka:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case Ss:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Xa:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Za:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ka:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}k=null,x=null,C=null,A=null,z.set(0,0,0),O=0,f=R,S=rt}return}if(oe=oe||me,ie=ie||de,Re=Re||Ee,me!==p||oe!==w)e.blendEquationSeparate(M[me],M[oe]),p=me,w=oe;if(de!==k||Ee!==x||ie!==C||Re!==A)e.blendFuncSeparate(pe[de],pe[Ee],pe[ie],pe[Re]),k=de,x=Ee,C=ie,A=Re;if(He.equals(z)===!1||dt!==O)e.blendColor(He.r,He.g,He.b,dt),z.copy(He),O=dt;f=R,S=!1}function ze(R,me){R.side===Dt?ae(e.CULL_FACE):J(e.CULL_FACE);let de=R.side===nn;if(me)de=!de;we(de),R.blending===Ss&&R.transparent===!1?Me($n):Me(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let Ee=R.stencilWrite;if(o.setTest(Ee),Ee)o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass);ne(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?J(e.SAMPLE_ALPHA_TO_COVERAGE):ae(e.SAMPLE_ALPHA_TO_COVERAGE)}function we(R){if(b!==R){if(R)e.frontFace(e.CW);else e.frontFace(e.CCW);b=R}}function je(R){if(R!==Th){if(J(e.CULL_FACE),R!==E)if(R===ja)e.cullFace(e.BACK);else if(R===kh)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else ae(e.CULL_FACE);E=R}function K(R){if(R!==N){if(j)e.lineWidth(R);N=R}}function ne(R,me,de){if(R){if(J(e.POLYGON_OFFSET_FILL),W!==me||B!==de)e.polygonOffset(me,de),W=me,B=de}else ae(e.POLYGON_OFFSET_FILL)}function Ue(R){if(R)J(e.SCISSOR_TEST);else ae(e.SCISSOR_TEST)}function Xe(R){if(R===void 0)R=e.TEXTURE0+Z-1;if(D!==R)e.activeTexture(R),D=R}function tt(R,me,de){if(de===void 0)if(D===null)de=e.TEXTURE0+Z-1;else de=D;let Ee=q[de];if(Ee===void 0)Ee={type:void 0,texture:void 0},q[de]=Ee;if(Ee.type!==R||Ee.texture!==me){if(D!==de)e.activeTexture(de),D=de;e.bindTexture(R,me||U[R]),Ee.type=R,Ee.texture=me}}function T(){let R=q[D];if(R!==void 0&&R.type!==void 0)e.bindTexture(R.type,null),R.type=void 0,R.texture=void 0}function g(){try{e.compressedTexImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function F(){try{e.compressedTexImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function te(){try{e.texSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function se(){try{e.texSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Y(){try{e.compressedTexSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Te(){try{e.compressedTexSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ce(){try{e.texStorage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ce(){try{e.texStorage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Oe(){try{e.texImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function he(){try{e.texImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ye(R){if(ue.equals(R)===!1)e.scissor(R.x,R.y,R.z,R.w),ue.copy(R)}function Pe(R){if(xe.equals(R)===!1)e.viewport(R.x,R.y,R.z,R.w),xe.copy(R)}function De(R,me){let de=h.get(me);if(de===void 0)de=new WeakMap,h.set(me,de);let Ee=de.get(R);if(Ee===void 0)Ee=e.getUniformBlockIndex(me,R.name),de.set(R,Ee)}function be(R,me){let Ee=h.get(me).get(R);if(l.get(me)!==Ee)e.uniformBlockBinding(me,Ee,R.__bindingPointIndex),l.set(me,Ee)}function Ze(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),c={},D=null,q={},d={},u=new WeakMap,m=[],v=null,y=!1,f=null,p=null,k=null,x=null,w=null,C=null,A=null,z=new qe(0,0,0),O=0,S=!1,b=null,E=null,N=null,W=null,B=null,ue.set(0,0,e.canvas.width,e.canvas.height),xe.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:ae,bindFramebuffer:ve,drawBuffers:Se,useProgram:_e,setBlending:Me,setMaterial:ze,setFlipSided:we,setCullFace:je,setLineWidth:K,setPolygonOffset:ne,setScissorTest:Ue,activeTexture:Xe,bindTexture:tt,unbindTexture:T,compressedTexImage2D:g,compressedTexImage3D:F,texImage2D:Oe,texImage3D:he,updateUBOMapping:De,uniformBlockBinding:be,texStorage2D:ce,texStorage3D:Ce,texSubImage2D:te,texSubImage3D:se,compressedTexSubImage2D:Y,compressedTexSubImage3D:Te,scissor:ye,viewport:Pe,reset:Ze}}function Iv(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ge,c=new WeakMap,d,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function v(T,g){return m?new OffscreenCanvas(T,g):Wi("canvas")}function y(T,g,F){let te=1,se=tt(T);if(se.width>F||se.height>F)te=F/Math.max(se.width,se.height);if(te<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let Y=Math.floor(te*se.width),Te=Math.floor(te*se.height);if(d===void 0)d=v(Y,Te);let ce=g?v(Y,Te):d;return ce.width=Y,ce.height=Te,ce.getContext("2d").drawImage(T,0,0,Y,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Y+"x"+Te+")."),ce}else{if("data"in T)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+").");return T}return T}function f(T){return T.generateMipmaps}function p(T){e.generateMipmap(T)}function k(T){if(T.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(T.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function x(T,g,F,te,se=!1){if(T!==null){if(e[T]!==void 0)return e[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Y=g;if(g===e.RED){if(F===e.FLOAT)Y=e.R32F;if(F===e.HALF_FLOAT)Y=e.R16F;if(F===e.UNSIGNED_BYTE)Y=e.R8}if(g===e.RED_INTEGER){if(F===e.UNSIGNED_BYTE)Y=e.R8UI;if(F===e.UNSIGNED_SHORT)Y=e.R16UI;if(F===e.UNSIGNED_INT)Y=e.R32UI;if(F===e.BYTE)Y=e.R8I;if(F===e.SHORT)Y=e.R16I;if(F===e.INT)Y=e.R32I}if(g===e.RG){if(F===e.FLOAT)Y=e.RG32F;if(F===e.HALF_FLOAT)Y=e.RG16F;if(F===e.UNSIGNED_BYTE)Y=e.RG8}if(g===e.RG_INTEGER){if(F===e.UNSIGNED_BYTE)Y=e.RG8UI;if(F===e.UNSIGNED_SHORT)Y=e.RG16UI;if(F===e.UNSIGNED_INT)Y=e.RG32UI;if(F===e.BYTE)Y=e.RG8I;if(F===e.SHORT)Y=e.RG16I;if(F===e.INT)Y=e.RG32I}if(g===e.RGB_INTEGER){if(F===e.UNSIGNED_BYTE)Y=e.RGB8UI;if(F===e.UNSIGNED_SHORT)Y=e.RGB16UI;if(F===e.UNSIGNED_INT)Y=e.RGB32UI;if(F===e.BYTE)Y=e.RGB8I;if(F===e.SHORT)Y=e.RGB16I;if(F===e.INT)Y=e.RGB32I}if(g===e.RGBA_INTEGER){if(F===e.UNSIGNED_BYTE)Y=e.RGBA8UI;if(F===e.UNSIGNED_SHORT)Y=e.RGBA16UI;if(F===e.UNSIGNED_INT)Y=e.RGBA32UI;if(F===e.BYTE)Y=e.RGBA8I;if(F===e.SHORT)Y=e.RGBA16I;if(F===e.INT)Y=e.RGBA32I}if(g===e.RGB){if(F===e.UNSIGNED_INT_5_9_9_9_REV)Y=e.RGB9_E5;if(F===e.UNSIGNED_INT_10F_11F_11F_REV)Y=e.R11F_G11F_B10F}if(g===e.RGBA){let Te=se?zo:$e.getTransfer(te);if(F===e.FLOAT)Y=e.RGBA32F;if(F===e.HALF_FLOAT)Y=e.RGBA16F;if(F===e.UNSIGNED_BYTE)Y=Te===ft?e.SRGB8_ALPHA8:e.RGBA8;if(F===e.UNSIGNED_SHORT_4_4_4_4)Y=e.RGBA4;if(F===e.UNSIGNED_SHORT_5_5_5_1)Y=e.RGB5_A1}if(Y===e.R16F||Y===e.R32F||Y===e.RG16F||Y===e.RG32F||Y===e.RGBA16F||Y===e.RGBA32F)t.get("EXT_color_buffer_float");return Y}function w(T,g){let F;if(T){if(g===null||g===$i||g===Qi)F=e.DEPTH24_STENCIL8;else if(g===En)F=e.DEPTH32F_STENCIL8;else if(g===ks)F=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(g===null||g===$i||g===Qi)F=e.DEPTH_COMPONENT24;else if(g===En)F=e.DEPTH_COMPONENT32F;else if(g===ks)F=e.DEPTH_COMPONENT16;return F}function C(T,g){if(f(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ji&&T.minFilter!==kn)return Math.log2(Math.max(g.width,g.height))+1;else if(T.mipmaps!==void 0&&T.mipmaps.length>0)return T.mipmaps.length;else if(T.isCompressedTexture&&Array.isArray(T.image))return g.mipmaps.length;else return 1}function A(T){let g=T.target;if(g.removeEventListener("dispose",A),O(g),g.isVideoTexture)c.delete(g)}function z(T){let g=T.target;g.removeEventListener("dispose",z),b(g)}function O(T){let g=i.get(T);if(g.__webglInit===void 0)return;let F=T.source,te=u.get(F);if(te){let se=te[g.__cacheKey];if(se.usedTimes--,se.usedTimes===0)S(T);if(Object.keys(te).length===0)u.delete(F)}i.remove(T)}function S(T){let g=i.get(T);e.deleteTexture(g.__webglTexture);let F=T.source,te=u.get(F);delete te[g.__cacheKey],a.memory.textures--}function b(T){let g=i.get(T);if(T.depthTexture)T.depthTexture.dispose(),i.remove(T.depthTexture);if(T.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(g.__webglFramebuffer[te]))for(let se=0;se<g.__webglFramebuffer[te].length;se++)e.deleteFramebuffer(g.__webglFramebuffer[te][se]);else e.deleteFramebuffer(g.__webglFramebuffer[te]);if(g.__webglDepthbuffer)e.deleteRenderbuffer(g.__webglDepthbuffer[te])}else{if(Array.isArray(g.__webglFramebuffer))for(let te=0;te<g.__webglFramebuffer.length;te++)e.deleteFramebuffer(g.__webglFramebuffer[te]);else e.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer)e.deleteRenderbuffer(g.__webglDepthbuffer);if(g.__webglMultisampledFramebuffer)e.deleteFramebuffer(g.__webglMultisampledFramebuffer);if(g.__webglColorRenderbuffer){for(let te=0;te<g.__webglColorRenderbuffer.length;te++)if(g.__webglColorRenderbuffer[te])e.deleteRenderbuffer(g.__webglColorRenderbuffer[te])}if(g.__webglDepthRenderbuffer)e.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let F=T.textures;for(let te=0,se=F.length;te<se;te++){let Y=i.get(F[te]);if(Y.__webglTexture)e.deleteTexture(Y.__webglTexture),a.memory.textures--;i.remove(F[te])}i.remove(T)}let E=0;function N(){E=0}function W(){let T=E;if(T>=s.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures);return E+=1,T}function B(T){let g=[];return g.push(T.wrapS),g.push(T.wrapT),g.push(T.wrapR||0),g.push(T.magFilter),g.push(T.minFilter),g.push(T.anisotropy),g.push(T.internalFormat),g.push(T.format),g.push(T.type),g.push(T.generateMipmaps),g.push(T.premultiplyAlpha),g.push(T.flipY),g.push(T.unpackAlignment),g.push(T.colorSpace),g.join()}function Z(T,g){let F=i.get(T);if(T.isVideoTexture)Ue(T);if(T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&F.__version!==T.version){let te=T.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(F,T,g);return}}else if(T.isExternalTexture)F.__webglTexture=T.sourceTexture?T.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,F.__webglTexture,e.TEXTURE0+g)}function j(T,g){let F=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){U(F,T,g);return}n.bindTexture(e.TEXTURE_2D_ARRAY,F.__webglTexture,e.TEXTURE0+g)}function Q(T,g){let F=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){U(F,T,g);return}n.bindTexture(e.TEXTURE_3D,F.__webglTexture,e.TEXTURE0+g)}function H(T,g){let F=i.get(T);if(T.version>0&&F.__version!==T.version){J(F,T,g);return}n.bindTexture(e.TEXTURE_CUBE_MAP,F.__webglTexture,e.TEXTURE0+g)}let D={[qi]:e.REPEAT,[tc]:e.CLAMP_TO_EDGE,[nc]:e.MIRRORED_REPEAT},q={[Ji]:e.NEAREST,[ic]:e.NEAREST_MIPMAP_NEAREST,[Ts]:e.NEAREST_MIPMAP_LINEAR,[kn]:e.LINEAR,[Dr]:e.LINEAR_MIPMAP_NEAREST,[Yi]:e.LINEAR_MIPMAP_LINEAR},ee={[mc]:e.NEVER,[xc]:e.ALWAYS,[gc]:e.LESS,[Co]:e.LEQUAL,[vc]:e.EQUAL,[bc]:e.GEQUAL,[yc]:e.GREATER,[_c]:e.NOTEQUAL};function re(T,g){if(g.type===En&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===kn||g.magFilter===Dr||g.magFilter===Ts||g.magFilter===Yi||g.minFilter===kn||g.minFilter===Dr||g.minFilter===Ts||g.minFilter===Yi))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(T,e.TEXTURE_WRAP_S,D[g.wrapS]),e.texParameteri(T,e.TEXTURE_WRAP_T,D[g.wrapT]),T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY)e.texParameteri(T,e.TEXTURE_WRAP_R,D[g.wrapR]);if(e.texParameteri(T,e.TEXTURE_MAG_FILTER,q[g.magFilter]),e.texParameteri(T,e.TEXTURE_MIN_FILTER,q[g.minFilter]),g.compareFunction)e.texParameteri(T,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(T,e.TEXTURE_COMPARE_FUNC,ee[g.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Ji)return;if(g.minFilter!==Ts&&g.minFilter!==Yi)return;if(g.type===En&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||i.get(g).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");e.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),i.get(g).__currentAnisotropy=g.anisotropy}}}function ue(T,g){let F=!1;if(T.__webglInit===void 0)T.__webglInit=!0,g.addEventListener("dispose",A);let te=g.source,se=u.get(te);if(se===void 0)se={},u.set(te,se);let Y=B(g);if(Y!==T.__cacheKey){if(se[Y]===void 0)se[Y]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,F=!0;se[Y].usedTimes++;let Te=se[T.__cacheKey];if(Te!==void 0){if(se[T.__cacheKey].usedTimes--,Te.usedTimes===0)S(g)}T.__cacheKey=Y,T.__webglTexture=se[Y].texture}return F}function xe(T,g,F){return Math.floor(Math.floor(T/F)/g)}function G(T,g,F,te){let Y=T.updateRanges;if(Y.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,g.width,g.height,F,te,g.data);else{Y.sort((he,ye)=>he.start-ye.start);let Te=0;for(let he=1;he<Y.length;he++){let ye=Y[Te],Pe=Y[he],De=ye.start+ye.count,be=xe(Pe.start,g.width,4),Ze=xe(ye.start,g.width,4);if(Pe.start<=De+1&&be===Ze&&xe(Pe.start+Pe.count-1,g.width,4)===be)ye.count=Math.max(ye.count,Pe.start+Pe.count-ye.start);else++Te,Y[Te]=Pe}Y.length=Te+1;let ce=e.getParameter(e.UNPACK_ROW_LENGTH),Ce=e.getParameter(e.UNPACK_SKIP_PIXELS),Oe=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,g.width);for(let he=0,ye=Y.length;he<ye;he++){let Pe=Y[he],De=Math.floor(Pe.start/4),be=Math.ceil(Pe.count/4),Ze=De%g.width,R=Math.floor(De/g.width),me=be,de=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ze),e.pixelStorei(e.UNPACK_SKIP_ROWS,R),n.texSubImage2D(e.TEXTURE_2D,0,Ze,R,me,1,F,te,g.data)}T.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ce),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ce),e.pixelStorei(e.UNPACK_SKIP_ROWS,Oe)}}function U(T,g,F){let te=e.TEXTURE_2D;if(g.isDataArrayTexture||g.isCompressedArrayTexture)te=e.TEXTURE_2D_ARRAY;if(g.isData3DTexture)te=e.TEXTURE_3D;let se=ue(T,g),Y=g.source;n.bindTexture(te,T.__webglTexture,e.TEXTURE0+F);let Te=i.get(Y);if(Y.version!==Te.__version||se===!0){n.activeTexture(e.TEXTURE0+F);let ce=$e.getPrimaries($e.workingColorSpace),Ce=g.colorSpace===ui?null:$e.getPrimaries(g.colorSpace),Oe=g.colorSpace===ui||ce===Ce?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let he=y(g.image,!1,s.maxTextureSize);he=Xe(g,he);let ye=r.convert(g.format,g.colorSpace),Pe=r.convert(g.type),De=x(g.internalFormat,ye,Pe,g.colorSpace,g.isVideoTexture);re(te,g);let be,Ze=g.mipmaps,R=g.isVideoTexture!==!0,me=Te.__version===void 0||se===!0,de=Y.dataReady,Ee=C(g,he);if(g.isDepthTexture){if(De=w(g.format===As,g.type),me)if(R)n.texStorage2D(e.TEXTURE_2D,1,De,he.width,he.height);else n.texImage2D(e.TEXTURE_2D,0,De,he.width,he.height,0,ye,Pe,null)}else if(g.isDataTexture)if(Ze.length>0){if(R&&me)n.texStorage2D(e.TEXTURE_2D,Ee,De,Ze[0].width,Ze[0].height);for(let oe=0,ie=Ze.length;oe<ie;oe++)if(be=Ze[oe],R){if(de)n.texSubImage2D(e.TEXTURE_2D,oe,0,0,be.width,be.height,ye,Pe,be.data)}else n.texImage2D(e.TEXTURE_2D,oe,De,be.width,be.height,0,ye,Pe,be.data);g.generateMipmaps=!1}else if(R){if(me)n.texStorage2D(e.TEXTURE_2D,Ee,De,he.width,he.height);if(de)G(g,he,ye,Pe)}else n.texImage2D(e.TEXTURE_2D,0,De,he.width,he.height,0,ye,Pe,he.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){if(R&&me)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ee,De,Ze[0].width,Ze[0].height,he.depth);for(let oe=0,ie=Ze.length;oe<ie;oe++)if(be=Ze[oe],g.format!==sn)if(ye!==null)if(R){if(de)if(g.layerUpdates.size>0){let Re=sl(be.width,be.height,g.format,g.type);for(let He of g.layerUpdates){let dt=be.data.subarray(He*Re/be.data.BYTES_PER_ELEMENT,(He+1)*Re/be.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,He,be.width,be.height,1,ye,dt)}g.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,0,be.width,be.height,he.depth,ye,be.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,oe,De,be.width,be.height,he.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(R){if(de)n.texSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,0,be.width,be.height,he.depth,ye,Pe,be.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,oe,De,be.width,be.height,he.depth,0,ye,Pe,be.data)}else{if(R&&me)n.texStorage2D(e.TEXTURE_2D,Ee,De,Ze[0].width,Ze[0].height);for(let oe=0,ie=Ze.length;oe<ie;oe++)if(be=Ze[oe],g.format!==sn)if(ye!==null)if(R){if(de)n.compressedTexSubImage2D(e.TEXTURE_2D,oe,0,0,be.width,be.height,ye,be.data)}else n.compressedTexImage2D(e.TEXTURE_2D,oe,De,be.width,be.height,0,be.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(R){if(de)n.texSubImage2D(e.TEXTURE_2D,oe,0,0,be.width,be.height,ye,Pe,be.data)}else n.texImage2D(e.TEXTURE_2D,oe,De,be.width,be.height,0,ye,Pe,be.data)}else if(g.isDataArrayTexture)if(R){if(me)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ee,De,he.width,he.height,he.depth);if(de)if(g.layerUpdates.size>0){let oe=sl(he.width,he.height,g.format,g.type);for(let ie of g.layerUpdates){let Re=he.data.subarray(ie*oe/he.data.BYTES_PER_ELEMENT,(ie+1)*oe/he.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ie,he.width,he.height,1,ye,Pe,Re)}g.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,ye,Pe,he.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,De,he.width,he.height,he.depth,0,ye,Pe,he.data);else if(g.isData3DTexture)if(R){if(me)n.texStorage3D(e.TEXTURE_3D,Ee,De,he.width,he.height,he.depth);if(de)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,ye,Pe,he.data)}else n.texImage3D(e.TEXTURE_3D,0,De,he.width,he.height,he.depth,0,ye,Pe,he.data);else if(g.isFramebufferTexture){if(me)if(R)n.texStorage2D(e.TEXTURE_2D,Ee,De,he.width,he.height);else{let oe=he.width,ie=he.height;for(let Re=0;Re<Ee;Re++)n.texImage2D(e.TEXTURE_2D,Re,De,oe,ie,0,ye,Pe,null),oe>>=1,ie>>=1}}else if(Ze.length>0){if(R&&me){let oe=tt(Ze[0]);n.texStorage2D(e.TEXTURE_2D,Ee,De,oe.width,oe.height)}for(let oe=0,ie=Ze.length;oe<ie;oe++)if(be=Ze[oe],R){if(de)n.texSubImage2D(e.TEXTURE_2D,oe,0,0,ye,Pe,be)}else n.texImage2D(e.TEXTURE_2D,oe,De,ye,Pe,be);g.generateMipmaps=!1}else if(R){if(me){let oe=tt(he);n.texStorage2D(e.TEXTURE_2D,Ee,De,oe.width,oe.height)}if(de)n.texSubImage2D(e.TEXTURE_2D,0,0,0,ye,Pe,he)}else n.texImage2D(e.TEXTURE_2D,0,De,ye,Pe,he);if(f(g))p(te);if(Te.__version=Y.version,g.onUpdate)g.onUpdate(g)}T.__version=g.version}function J(T,g,F){if(g.image.length!==6)return;let te=ue(T,g),se=g.source;n.bindTexture(e.TEXTURE_CUBE_MAP,T.__webglTexture,e.TEXTURE0+F);let Y=i.get(se);if(se.version!==Y.__version||te===!0){n.activeTexture(e.TEXTURE0+F);let Te=$e.getPrimaries($e.workingColorSpace),ce=g.colorSpace===ui?null:$e.getPrimaries(g.colorSpace),Ce=g.colorSpace===ui||Te===ce?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Oe=g.isCompressedTexture||g.image[0].isCompressedTexture,he=g.image[0]&&g.image[0].isDataTexture,ye=[];for(let ie=0;ie<6;ie++){if(!Oe&&!he)ye[ie]=y(g.image[ie],!0,s.maxCubemapSize);else ye[ie]=he?g.image[ie].image:g.image[ie];ye[ie]=Xe(g,ye[ie])}let Pe=ye[0],De=r.convert(g.format,g.colorSpace),be=r.convert(g.type),Ze=x(g.internalFormat,De,be,g.colorSpace),R=g.isVideoTexture!==!0,me=Y.__version===void 0||te===!0,de=se.dataReady,Ee=C(g,Pe);re(e.TEXTURE_CUBE_MAP,g);let oe;if(Oe){if(R&&me)n.texStorage2D(e.TEXTURE_CUBE_MAP,Ee,Ze,Pe.width,Pe.height);for(let ie=0;ie<6;ie++){oe=ye[ie].mipmaps;for(let Re=0;Re<oe.length;Re++){let He=oe[Re];if(g.format!==sn)if(De!==null)if(R){if(de)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re,0,0,He.width,He.height,De,He.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re,Ze,He.width,He.height,0,He.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(R){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re,0,0,He.width,He.height,De,be,He.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re,Ze,He.width,He.height,0,De,be,He.data)}}}else{if(oe=g.mipmaps,R&&me){if(oe.length>0)Ee++;let ie=tt(ye[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Ee,Ze,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(he){if(R){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ye[ie].width,ye[ie].height,De,be,ye[ie].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ze,ye[ie].width,ye[ie].height,0,De,be,ye[ie].data);for(let Re=0;Re<oe.length;Re++){let dt=oe[Re].image[ie].image;if(R){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re+1,0,0,dt.width,dt.height,De,be,dt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re+1,Ze,dt.width,dt.height,0,De,be,dt.data)}}else{if(R){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,De,be,ye[ie])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ze,De,be,ye[ie]);for(let Re=0;Re<oe.length;Re++){let He=oe[Re];if(R){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re+1,0,0,De,be,He.image[ie])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re+1,Ze,De,be,He.image[ie])}}}if(f(g))p(e.TEXTURE_CUBE_MAP);if(Y.__version=se.version,g.onUpdate)g.onUpdate(g)}T.__version=g.version}function ae(T,g,F,te,se,Y){let Te=r.convert(F.format,F.colorSpace),ce=r.convert(F.type),Ce=x(F.internalFormat,Te,ce,F.colorSpace),Oe=i.get(g),he=i.get(F);if(he.__renderTarget=g,!Oe.__hasExternalTextures){let ye=Math.max(1,g.width>>Y),Pe=Math.max(1,g.height>>Y);if(se===e.TEXTURE_3D||se===e.TEXTURE_2D_ARRAY)n.texImage3D(se,Y,Ce,ye,Pe,g.depth,0,Te,ce,null);else n.texImage2D(se,Y,Ce,ye,Pe,0,Te,ce,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,T),ne(g))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,te,se,he.__webglTexture,0,K(g));else if(se===e.TEXTURE_2D||se>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,te,se,he.__webglTexture,Y);n.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(T,g,F){if(e.bindRenderbuffer(e.RENDERBUFFER,T),g.depthBuffer){let te=g.depthTexture,se=te&&te.isDepthTexture?te.type:null,Y=w(g.stencilBuffer,se),Te=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ce=K(g);if(ne(g))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ce,Y,g.width,g.height);else if(F)e.renderbufferStorageMultisample(e.RENDERBUFFER,ce,Y,g.width,g.height);else e.renderbufferStorage(e.RENDERBUFFER,Y,g.width,g.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,Te,e.RENDERBUFFER,T)}else{let te=g.textures;for(let se=0;se<te.length;se++){let Y=te[se],Te=r.convert(Y.format,Y.colorSpace),ce=r.convert(Y.type),Ce=x(Y.internalFormat,Te,ce,Y.colorSpace),Oe=K(g);if(F&&ne(g)===!1)e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe,Ce,g.width,g.height);else if(ne(g))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe,Ce,g.width,g.height);else e.renderbufferStorage(e.RENDERBUFFER,Ce,g.width,g.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Se(T,g){if(g&&g.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,T),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=i.get(g.depthTexture);if(te.__renderTarget=g,!te.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0;Z(g.depthTexture,0);let se=te.__webglTexture,Y=K(g);if(g.depthTexture.format===Ir)if(ne(g))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,se,0,Y);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,se,0);else if(g.depthTexture.format===As)if(ne(g))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,se,0,Y);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,se,0);else throw Error("Unknown depthTexture format")}function _e(T){let g=i.get(T),F=T.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==T.depthTexture){let te=T.depthTexture;if(g.__depthDisposeCallback)g.__depthDisposeCallback();if(te){let se=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,te.removeEventListener("dispose",se)};te.addEventListener("dispose",se),g.__depthDisposeCallback=se}g.__boundDepthTexture=te}if(T.depthTexture&&!g.__autoAllocateDepthBuffer){if(F)throw Error("target.depthTexture not supported in Cube render targets");let te=T.texture.mipmaps;if(te&&te.length>0)Se(g.__webglFramebuffer[0],T);else Se(g.__webglFramebuffer,T)}else if(F){g.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[te]),g.__webglDepthbuffer[te]===void 0)g.__webglDepthbuffer[te]=e.createRenderbuffer(),ve(g.__webglDepthbuffer[te],T,!1);else{let se=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Y=g.__webglDepthbuffer[te];e.bindRenderbuffer(e.RENDERBUFFER,Y),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,Y)}}else{let te=T.texture.mipmaps;if(te&&te.length>0)n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer);if(g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=e.createRenderbuffer(),ve(g.__webglDepthbuffer,T,!1);else{let se=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Y=g.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Y),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,Y)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function M(T,g,F){let te=i.get(T);if(g!==void 0)ae(te.__webglFramebuffer,T,T.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(F!==void 0)_e(T)}function pe(T){let g=T.texture,F=i.get(T),te=i.get(g);T.addEventListener("dispose",z);let se=T.textures,Y=T.isWebGLCubeRenderTarget===!0,Te=se.length>1;if(!Te){if(te.__webglTexture===void 0)te.__webglTexture=e.createTexture();te.__version=g.version,a.memory.textures++}if(Y){F.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(g.mipmaps&&g.mipmaps.length>0){F.__webglFramebuffer[ce]=[];for(let Ce=0;Ce<g.mipmaps.length;Ce++)F.__webglFramebuffer[ce][Ce]=e.createFramebuffer()}else F.__webglFramebuffer[ce]=e.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){F.__webglFramebuffer=[];for(let ce=0;ce<g.mipmaps.length;ce++)F.__webglFramebuffer[ce]=e.createFramebuffer()}else F.__webglFramebuffer=e.createFramebuffer();if(Te)for(let ce=0,Ce=se.length;ce<Ce;ce++){let Oe=i.get(se[ce]);if(Oe.__webglTexture===void 0)Oe.__webglTexture=e.createTexture(),a.memory.textures++}if(T.samples>0&&ne(T)===!1){F.__webglMultisampledFramebuffer=e.createFramebuffer(),F.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ce=0;ce<se.length;ce++){let Ce=se[ce];F.__webglColorRenderbuffer[ce]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,F.__webglColorRenderbuffer[ce]);let Oe=r.convert(Ce.format,Ce.colorSpace),he=r.convert(Ce.type),ye=x(Ce.internalFormat,Oe,he,Ce.colorSpace,T.isXRRenderTarget===!0),Pe=K(T);e.renderbufferStorageMultisample(e.RENDERBUFFER,Pe,ye,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.RENDERBUFFER,F.__webglColorRenderbuffer[ce])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),T.depthBuffer)F.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(F.__webglDepthRenderbuffer,T,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Y){n.bindTexture(e.TEXTURE_CUBE_MAP,te.__webglTexture),re(e.TEXTURE_CUBE_MAP,g);for(let ce=0;ce<6;ce++)if(g.mipmaps&&g.mipmaps.length>0)for(let Ce=0;Ce<g.mipmaps.length;Ce++)ae(F.__webglFramebuffer[ce][Ce],T,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce);else ae(F.__webglFramebuffer[ce],T,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);if(f(g))p(e.TEXTURE_CUBE_MAP);n.unbindTexture()}else if(Te){for(let ce=0,Ce=se.length;ce<Ce;ce++){let Oe=se[ce],he=i.get(Oe),ye=e.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)ye=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(ye,he.__webglTexture),re(ye,Oe),ae(F.__webglFramebuffer,T,Oe,e.COLOR_ATTACHMENT0+ce,ye,0),f(Oe))p(ye)}n.unbindTexture()}else{let ce=e.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)ce=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(ce,te.__webglTexture),re(ce,g),g.mipmaps&&g.mipmaps.length>0)for(let Ce=0;Ce<g.mipmaps.length;Ce++)ae(F.__webglFramebuffer[Ce],T,g,e.COLOR_ATTACHMENT0,ce,Ce);else ae(F.__webglFramebuffer,T,g,e.COLOR_ATTACHMENT0,ce,0);if(f(g))p(ce);n.unbindTexture()}if(T.depthBuffer)_e(T)}function Me(T){let g=T.textures;for(let F=0,te=g.length;F<te;F++){let se=g[F];if(f(se)){let Y=k(T),Te=i.get(se).__webglTexture;n.bindTexture(Y,Te),p(Y),n.unbindTexture()}}}let ze=[],we=[];function je(T){if(T.samples>0){if(ne(T)===!1){let{textures:g,width:F,height:te}=T,se=e.COLOR_BUFFER_BIT,Y=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Te=i.get(T),ce=g.length>1;if(ce)for(let Oe=0;Oe<g.length;Oe++)n.bindFramebuffer(e.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Te.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let Ce=T.texture.mipmaps;if(Ce&&Ce.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Oe=0;Oe<g.length;Oe++){if(T.resolveDepthBuffer){if(T.depthBuffer)se|=e.DEPTH_BUFFER_BIT;if(T.stencilBuffer&&T.resolveStencilBuffer)se|=e.STENCIL_BUFFER_BIT}if(ce){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Te.__webglColorRenderbuffer[Oe]);let he=i.get(g[Oe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,he,0)}if(e.blitFramebuffer(0,0,F,te,0,0,F,te,se,e.NEAREST),l===!0){if(ze.length=0,we.length=0,ze.push(e.COLOR_ATTACHMENT0+Oe),T.depthBuffer&&T.resolveDepthBuffer===!1)ze.push(Y),we.push(Y),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,we);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ze)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ce)for(let Oe=0;Oe<g.length;Oe++){n.bindFramebuffer(e.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.RENDERBUFFER,Te.__webglColorRenderbuffer[Oe]);let he=i.get(g[Oe]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Te.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.TEXTURE_2D,he,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let g=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[g])}}}function K(T){return Math.min(s.maxSamples,T.samples)}function ne(T){let g=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Ue(T){let g=a.render.frame;if(c.get(T)!==g)c.set(T,g),T.update()}function Xe(T,g){let{colorSpace:F,format:te,type:se}=T;if(T.isCompressedTexture===!0||T.isVideoTexture===!0)return g;if(F!==zs&&F!==ui)if($e.getTransfer(F)===ft){if(te!==sn||se!==Qn)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",F);return g}function tt(T){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement)h.width=T.naturalWidth||T.width,h.height=T.naturalHeight||T.height;else if(typeof VideoFrame<"u"&&T instanceof VideoFrame)h.width=T.displayWidth,h.height=T.displayHeight;else h.width=T.width,h.height=T.height;return h}this.allocateTextureUnit=W,this.resetTextureUnits=N,this.setTexture2D=Z,this.setTexture2DArray=j,this.setTexture3D=Q,this.setTextureCube=H,this.rebindTextures=M,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=ne}function Lv(e,t){function n(i,s=ui){let r,a=$e.getTransfer(s);if(i===Qn)return e.UNSIGNED_BYTE;if(i===Ja)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Ya)return e.UNSIGNED_SHORT_5_5_5_1;if(i===ac)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===oc)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===sc)return e.BYTE;if(i===rc)return e.SHORT;if(i===ks)return e.UNSIGNED_SHORT;if(i===qa)return e.INT;if(i===$i)return e.UNSIGNED_INT;if(i===En)return e.FLOAT;if(i===Es)return e.HALF_FLOAT;if(i===lc)return e.ALPHA;if(i===hc)return e.RGB;if(i===sn)return e.RGBA;if(i===Ir)return e.DEPTH_COMPONENT;if(i===As)return e.DEPTH_STENCIL;if(i===cc)return e.RED;if(i===$a)return e.RED_INTEGER;if(i===dc)return e.RG;if(i===Qa)return e.RG_INTEGER;if(i===eo)return e.RGBA_INTEGER;if(i===Lr||i===Ur||i===Fr||i===Nr)if(a===ft)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===to||i===no||i===io||i===so)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===to)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===no)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===so)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ro||i===ao||i===oo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ro||i===ao)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===oo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===lo||i===ho||i===co||i===uo||i===fo||i===po||i===mo||i===go||i===vo||i===yo||i===_o||i===bo||i===xo||i===So)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===lo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ho)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===co)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===uo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===po)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===go)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_o)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===So)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wo||i===Mo||i===To)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===wo)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===To)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ko||i===Eo||i===Ao||i===Ro)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ko)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Eo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ro)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Qi)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var Uv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fv=`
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

}`;class od{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Zr(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new cn({vertexShader:Uv,fragmentShader:Fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new mi(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ld extends Fn{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,h=null,c=null,d=null,u=null,m=null,v=typeof XRWebGLBinding<"u",y=new od,f={},p=t.getContextAttributes(),k=null,x=null,w=[],C=[],A=new Ge,z=null,O=new Bt;O.viewport=new bt;let S=new Bt;S.viewport=new bt;let b=[O,S],E=new tl,N=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let U=w[G];if(U===void 0)U=new Ls,w[G]=U;return U.getTargetRaySpace()},this.getControllerGrip=function(G){let U=w[G];if(U===void 0)U=new Ls,w[G]=U;return U.getGripSpace()},this.getHand=function(G){let U=w[G];if(U===void 0)U=new Ls,w[G]=U;return U.getHandSpace()};function B(G){let U=C.indexOf(G.inputSource);if(U===-1)return;let J=w[U];if(J!==void 0)J.update(G.inputSource,G.frame,l||r),J.dispatchEvent({type:G.type,data:G.inputSource})}function Z(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",Z),i.removeEventListener("inputsourceschange",j);for(let G=0;G<w.length;G++){let U=C[G];if(U===null)continue;C[G]=null,w[G].disconnect(U)}N=null,W=null,y.reset();for(let G in f)delete f[G];e.setRenderTarget(k),u=null,d=null,c=null,i=null,x=null,xe.stop(),n.isPresenting=!1,e.setPixelRatio(z),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){if(s=G,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){if(a=G,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(c===null&&v)c=new XRWebGLBinding(i,t);return c},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(k=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",Z),i.addEventListener("inputsourceschange",j),p.xrCompatible!==!0)await t.makeXRCompatible();if(z=e.getPixelRatio(),e.getSize(A),!(v&&("createProjectionLayer"in XRWebGLBinding.prototype))){let J={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,J),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new Nn(u.framebufferWidth,u.framebufferHeight,{format:sn,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let J=null,ae=null,ve=null;if(p.depth)ve=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=p.stencil?As:Ir,ae=p.stencil?Qi:$i;let Se={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};c=this.getBinding(),d=c.createProjectionLayer(Se),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Nn(d.textureWidth,d.textureHeight,{format:sn,type:Qn,depthTexture:new Xr(d.textureWidth,d.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),xe.setContext(i),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function j(G){for(let U=0;U<G.removed.length;U++){let J=G.removed[U],ae=C.indexOf(J);if(ae>=0)C[ae]=null,w[ae].disconnect(J)}for(let U=0;U<G.added.length;U++){let J=G.added[U],ae=C.indexOf(J);if(ae===-1){for(let Se=0;Se<w.length;Se++)if(Se>=C.length){C.push(J),ae=Se;break}else if(C[Se]===null){C[Se]=J,ae=Se;break}if(ae===-1)break}let ve=w[ae];if(ve)ve.connect(J)}}let Q=new P,H=new P;function D(G,U,J){Q.setFromMatrixPosition(U.matrixWorld),H.setFromMatrixPosition(J.matrixWorld);let ae=Q.distanceTo(H),ve=U.projectionMatrix.elements,Se=J.projectionMatrix.elements,_e=ve[14]/(ve[10]-1),M=ve[14]/(ve[10]+1),pe=(ve[9]+1)/ve[5],Me=(ve[9]-1)/ve[5],ze=(ve[8]-1)/ve[0],we=(Se[8]+1)/Se[0],je=_e*ze,K=_e*we,ne=ae/(-ze+we),Ue=ne*-ze;if(U.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Ue),G.translateZ(ne),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),ve[10]===-1)G.projectionMatrix.copy(U.projectionMatrix),G.projectionMatrixInverse.copy(U.projectionMatrixInverse);else{let Xe=_e+ne,tt=M+ne,T=je-Ue,g=K+(ae-Ue),F=pe*M/tt*Xe,te=Me*M/tt*Xe;G.projectionMatrix.makePerspective(T,g,F,te,Xe,tt),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function q(G,U){if(U===null)G.matrixWorld.copy(G.matrix);else G.matrixWorld.multiplyMatrices(U.matrixWorld,G.matrix);G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;let{near:U,far:J}=G;if(y.texture!==null){if(y.depthNear>0)U=y.depthNear;if(y.depthFar>0)J=y.depthFar}if(E.near=S.near=O.near=U,E.far=S.far=O.far=J,N!==E.near||W!==E.far)i.updateRenderState({depthNear:E.near,depthFar:E.far}),N=E.near,W=E.far;E.layers.mask=G.layers.mask|6,O.layers.mask=E.layers.mask&3,S.layers.mask=E.layers.mask&5;let ae=G.parent,ve=E.cameras;q(E,ae);for(let Se=0;Se<ve.length;Se++)q(ve[Se],ae);if(ve.length===2)D(E,O,S);else E.projectionMatrix.copy(O.projectionMatrix);ee(G,E,ae)};function ee(G,U,J){if(J===null)G.matrix.copy(U.matrixWorld);else G.matrix.copy(J.matrixWorld),G.matrix.invert(),G.matrix.multiply(U.matrixWorld);if(G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(U.projectionMatrix),G.projectionMatrixInverse.copy(U.projectionMatrixInverse),G.isPerspectiveCamera)G.fov=Gi*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1}this.getCamera=function(){return E},this.getFoveation=function(){if(d===null&&u===null)return;return o},this.setFoveation=function(G){if(o=G,d!==null)d.fixedFoveation=G;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=G},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(E)},this.getCameraTexture=function(G){return f[G]};let re=null;function ue(G,U){if(h=U.getViewerPose(l||r),m=U,h!==null){let J=h.views;if(u!==null)e.setRenderTargetFramebuffer(x,u.framebuffer),e.setRenderTarget(x);let ae=!1;if(J.length!==E.cameras.length)E.cameras.length=0,ae=!0;for(let M=0;M<J.length;M++){let pe=J[M],Me=null;if(u!==null)Me=u.getViewport(pe);else{let we=c.getViewSubImage(d,pe);if(Me=we.viewport,M===0)e.setRenderTargetTextures(x,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(x)}let ze=b[M];if(ze===void 0)ze=new Bt,ze.layers.enable(M),ze.viewport=new bt,b[M]=ze;if(ze.matrix.fromArray(pe.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(pe.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(Me.x,Me.y,Me.width,Me.height),M===0)E.matrix.copy(ze.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale);if(ae===!0)E.cameras.push(ze)}let ve=i.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){c=n.getBinding();let M=c.getDepthInformation(J[0]);if(M&&M.isValid&&M.texture)y.init(M,i.renderState)}if(ve&&ve.includes("camera-access")&&v){e.state.unbindTexture(),c=n.getBinding();for(let M=0;M<J.length;M++){let pe=J[M].camera;if(pe){let Me=f[pe];if(!Me)Me=new Zr,f[pe]=Me;let ze=c.getCameraImage(pe);Me.sourceTexture=ze}}}}for(let J=0;J<w.length;J++){let ae=C[J],ve=w[J];if(ae!==null&&ve!==void 0)ve.update(ae,U,l||r)}if(re)re(G,U);if(U.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:U});m=null}let xe=new Yc;xe.setAnimationLoop(ue),this.setAnimationLoop=function(G){re=G},this.dispose=function(){}}}var _i=new yn,Nv=new ot;function Ov(e,t){function n(f,p){if(f.matrixAutoUpdate===!0)f.updateMatrix();p.value.copy(f.matrix)}function i(f,p){if(p.color.getRGB(f.fogColor.value,Oo(e)),p.isFog)f.fogNear.value=p.near,f.fogFar.value=p.far;else if(p.isFogExp2)f.fogDensity.value=p.density}function s(f,p,k,x,w){if(p.isMeshBasicMaterial)r(f,p);else if(p.isMeshLambertMaterial)r(f,p);else if(p.isMeshToonMaterial)r(f,p),d(f,p);else if(p.isMeshPhongMaterial)r(f,p),c(f,p);else if(p.isMeshStandardMaterial){if(r(f,p),u(f,p),p.isMeshPhysicalMaterial)m(f,p,w)}else if(p.isMeshMatcapMaterial)r(f,p),v(f,p);else if(p.isMeshDepthMaterial)r(f,p);else if(p.isMeshDistanceMaterial)r(f,p),y(f,p);else if(p.isMeshNormalMaterial)r(f,p);else if(p.isLineBasicMaterial){if(a(f,p),p.isLineDashedMaterial)o(f,p)}else if(p.isPointsMaterial)l(f,p,k,x);else if(p.isSpriteMaterial)h(f,p);else if(p.isShadowMaterial)f.color.value.copy(p.color),f.opacity.value=p.opacity;else if(p.isShaderMaterial)p.uniformsNeedUpdate=!1}function r(f,p){if(f.opacity.value=p.opacity,p.color)f.diffuse.value.copy(p.color);if(p.emissive)f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity);if(p.map)f.map.value=p.map,n(p.map,f.mapTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.bumpMap){if(f.bumpMap.value=p.bumpMap,n(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===nn)f.bumpScale.value*=-1}if(p.normalMap){if(f.normalMap.value=p.normalMap,n(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===nn)f.normalScale.value.negate()}if(p.displacementMap)f.displacementMap.value=p.displacementMap,n(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias;if(p.emissiveMap)f.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,f.emissiveMapTransform);if(p.specularMap)f.specularMap.value=p.specularMap,n(p.specularMap,f.specularMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest;let k=t.get(p),{envMap:x,envMapRotation:w}=k;if(x){if(f.envMap.value=x,_i.copy(w),_i.x*=-1,_i.y*=-1,_i.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1)_i.y*=-1,_i.z*=-1;f.envMapRotation.value.setFromMatrix4(Nv.makeRotationFromEuler(_i)),f.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio}if(p.lightMap)f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,f.lightMapTransform);if(p.aoMap)f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,f.aoMapTransform)}function a(f,p){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map)f.map.value=p.map,n(p.map,f.mapTransform)}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,k,x){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*k,f.scale.value=x*0.5,p.map)f.map.value=p.map,n(p.map,f.uvTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest}function h(f,p){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map)f.map.value=p.map,n(p.map,f.mapTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest}function c(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,0.0001)}function d(f,p){if(p.gradientMap)f.gradientMap.value=p.gradientMap}function u(f,p){if(f.metalness.value=p.metalness,p.metalnessMap)f.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,f.metalnessMapTransform);if(f.roughness.value=p.roughness,p.roughnessMap)f.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,f.roughnessMapTransform);if(p.envMap)f.envMapIntensity.value=p.envMapIntensity}function m(f,p,k){if(f.ior.value=p.ior,p.sheen>0){if(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap)f.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,f.sheenColorMapTransform);if(p.sheenRoughnessMap)f.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,f.sheenRoughnessMapTransform)}if(p.clearcoat>0){if(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap)f.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,f.clearcoatMapTransform);if(p.clearcoatRoughnessMap)f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform);if(p.clearcoatNormalMap){if(f.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn)f.clearcoatNormalScale.value.negate()}}if(p.dispersion>0)f.dispersion.value=p.dispersion;if(p.iridescence>0){if(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap)f.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,f.iridescenceMapTransform);if(p.iridescenceThicknessMap)f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform)}if(p.transmission>0){if(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=k.texture,f.transmissionSamplerSize.value.set(k.width,k.height),p.transmissionMap)f.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,f.transmissionMapTransform);if(f.thickness.value=p.thickness,p.thicknessMap)f.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,f.thicknessMapTransform);f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)}if(p.anisotropy>0){if(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap)f.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,f.anisotropyMapTransform)}if(f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap)f.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,f.specularColorMapTransform);if(p.specularIntensityMap)f.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,f.specularIntensityMapTransform)}function v(f,p){if(p.matcap)f.matcap.value=p.matcap}function y(f,p){let k=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(k.matrixWorld),f.nearDistance.value=k.shadow.camera.near,f.farDistance.value=k.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Bv(e,t,n,i){let s={},r={},a=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(k,x){let w=x.program;i.uniformBlockBinding(k,w)}function h(k,x){let w=s[k.id];if(w===void 0)v(k),w=c(k),s[k.id]=w,k.addEventListener("dispose",f);let C=x.program;i.updateUBOMapping(k,C);let A=t.render.frame;if(r[k.id]!==A)u(k),r[k.id]=A}function c(k){let x=d();k.__bindingPointIndex=x;let w=e.createBuffer(),{__size:C,usage:A}=k;return e.bindBuffer(e.UNIFORM_BUFFER,w),e.bufferData(e.UNIFORM_BUFFER,C,A),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,x,w),w}function d(){for(let k=0;k<o;k++)if(a.indexOf(k)===-1)return a.push(k),k;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(k){let x=s[k.id],{uniforms:w,__cache:C}=k;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let A=0,z=w.length;A<z;A++){let O=Array.isArray(w[A])?w[A]:[w[A]];for(let S=0,b=O.length;S<b;S++){let E=O[S];if(m(E,A,S,C)===!0){let N=E.__offset,W=Array.isArray(E.value)?E.value:[E.value],B=0;for(let Z=0;Z<W.length;Z++){let j=W[Z],Q=y(j);if(typeof j==="number"||typeof j==="boolean")E.__data[0]=j,e.bufferSubData(e.UNIFORM_BUFFER,N+B,E.__data);else if(j.isMatrix3)E.__data[0]=j.elements[0],E.__data[1]=j.elements[1],E.__data[2]=j.elements[2],E.__data[3]=0,E.__data[4]=j.elements[3],E.__data[5]=j.elements[4],E.__data[6]=j.elements[5],E.__data[7]=0,E.__data[8]=j.elements[6],E.__data[9]=j.elements[7],E.__data[10]=j.elements[8],E.__data[11]=0;else j.toArray(E.__data,B),B+=Q.storage/Float32Array.BYTES_PER_ELEMENT}e.bufferSubData(e.UNIFORM_BUFFER,N,E.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(k,x,w,C){let A=k.value,z=x+"_"+w;if(C[z]===void 0){if(typeof A==="number"||typeof A==="boolean")C[z]=A;else C[z]=A.clone();return!0}else{let O=C[z];if(typeof A==="number"||typeof A==="boolean"){if(O!==A)return C[z]=A,!0}else if(O.equals(A)===!1)return O.copy(A),!0}return!1}function v(k){let x=k.uniforms,w=0,C=16;for(let z=0,O=x.length;z<O;z++){let S=Array.isArray(x[z])?x[z]:[x[z]];for(let b=0,E=S.length;b<E;b++){let N=S[b],W=Array.isArray(N.value)?N.value:[N.value];for(let B=0,Z=W.length;B<Z;B++){let j=W[B],Q=y(j),H=w%C,D=H%Q.boundary,q=H+D;if(w+=D,q!==0&&C-q<Q.storage)w+=C-q;N.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=w,w+=Q.storage}}}let A=w%C;if(A>0)w+=C-A;return k.__size=w,k.__cache={},this}function y(k){let x={boundary:0,storage:0};if(typeof k==="number"||typeof k==="boolean")x.boundary=4,x.storage=4;else if(k.isVector2)x.boundary=8,x.storage=8;else if(k.isVector3||k.isColor)x.boundary=16,x.storage=12;else if(k.isVector4)x.boundary=16,x.storage=16;else if(k.isMatrix3)x.boundary=48,x.storage=48;else if(k.isMatrix4)x.boundary=64,x.storage=64;else if(k.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",k);return x}function f(k){let x=k.target;x.removeEventListener("dispose",f);let w=a.indexOf(x.__bindingPointIndex);a.splice(w,1),e.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let k in s)e.deleteBuffer(s[k]);a=[],s={},r={}}return{bind:l,update:h,dispose:p}}class fl{constructor(e={}){let{canvas:t=Sc(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;let m=new Uint32Array(4),v=new Int32Array(4),y=null,f=null,p=[],k=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,w=!1;this._outputColorSpace=Rs;let C=0,A=0,z=null,O=-1,S=null,b=new bt,E=new bt,N=null,W=new qe(0),B=0,{width:Z,height:j}=t,Q=1,H=null,D=null,q=new bt(0,0,Z,j),ee=new bt(0,0,Z,j),re=!1,ue=new Vr,xe=!1,G=!1,U=new ot,J=new P,ae=new bt,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function _e(){return z===null?Q:1}let M=n;function pe(_,I){return t.getContext(_,I)}try{let _={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Mh}`);if(t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),M===null){if(M=pe("webgl2",_),M===null)if(pe("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let Me,ze,we,je,K,ne,Ue,Xe,tt,T,g,F,te,se,Y,Te,ce,Ce,Oe,he,ye,Pe,De,be;function Ze(){if(Me=new sg(M),Me.init(),Pe=new Lv(M,Me),ze=new Ym(M,Me,e,Pe),we=new Dv(M,Me),ze.reversedDepthBuffer&&d)we.buffers.depth.setReversed(!0);je=new og(M),K=new bv,ne=new Iv(M,Me,we,K,ze,Pe,je),Ue=new Qm(x),Xe=new ig(x),tt=new ff(M),De=new qm(M,tt),T=new rg(M,tt,je,De),g=new hg(M,T,tt,je),Oe=new lg(M,ze,ne),Te=new $m(K),F=new _v(x,Ue,Xe,Me,ze,De,Te),te=new Ov(x,K),se=new Sv,Y=new Av(Me),Ce=new Km(x,Ue,Xe,we,g,u,o),ce=new Cv(x,g,ze),be=new Bv(M,je,ze,we),he=new Jm(M,Me,je),ye=new ag(M,Me,je),je.programs=F.programs,x.capabilities=ze,x.extensions=Me,x.properties=K,x.renderLists=se,x.shadowMap=ce,x.state=we,x.info=je}Ze();let R=new ld(x,M);this.xr=R,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let _=Me.get("WEBGL_lose_context");if(_)_.loseContext()},this.forceContextRestore=function(){let _=Me.get("WEBGL_lose_context");if(_)_.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(_){if(_===void 0)return;Q=_,this.setSize(Z,j,!1)},this.getSize=function(_){return _.set(Z,j)},this.setSize=function(_,I,V=!0){if(R.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(Z=_,j=I,t.width=Math.floor(_*Q),t.height=Math.floor(I*Q),V===!0)t.style.width=_+"px",t.style.height=I+"px";this.setViewport(0,0,_,I)},this.getDrawingBufferSize=function(_){return _.set(Z*Q,j*Q).floor()},this.setDrawingBufferSize=function(_,I,V){Z=_,j=I,Q=V,t.width=Math.floor(_*V),t.height=Math.floor(I*V),this.setViewport(0,0,_,I)},this.getCurrentViewport=function(_){return _.copy(b)},this.getViewport=function(_){return _.copy(q)},this.setViewport=function(_,I,V,X){if(_.isVector4)q.set(_.x,_.y,_.z,_.w);else q.set(_,I,V,X);we.viewport(b.copy(q).multiplyScalar(Q).round())},this.getScissor=function(_){return _.copy(ee)},this.setScissor=function(_,I,V,X){if(_.isVector4)ee.set(_.x,_.y,_.z,_.w);else ee.set(_,I,V,X);we.scissor(E.copy(ee).multiplyScalar(Q).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(_){we.setScissorTest(re=_)},this.setOpaqueSort=function(_){H=_},this.setTransparentSort=function(_){D=_},this.getClearColor=function(_){return _.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(_=!0,I=!0,V=!0){let X=0;if(_){let L=!1;if(z!==null){let le=z.texture.format;L=le===eo||le===Qa||le===$a}if(L){let le=z.texture.type,ge=le===Qn||le===$i||le===ks||le===Qi||le===Ja||le===Ya,Ae=Ce.getClearColor(),ke=Ce.getClearAlpha(),{r:Ne,g:Be,b:Ie}=Ae;if(ge)m[0]=Ne,m[1]=Be,m[2]=Ie,m[3]=ke,M.clearBufferuiv(M.COLOR,0,m);else v[0]=Ne,v[1]=Be,v[2]=Ie,v[3]=ke,M.clearBufferiv(M.COLOR,0,v)}else X|=M.COLOR_BUFFER_BIT}if(I)X|=M.DEPTH_BUFFER_BIT;if(V)X|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);M.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Ce.dispose(),se.dispose(),Y.dispose(),K.dispose(),Ue.dispose(),Xe.dispose(),g.dispose(),De.dispose(),be.dispose(),F.dispose(),R.dispose(),R.removeEventListener("sessionstart",wn),R.removeEventListener("sessionend",Mn),ri.stop()};function me(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let _=je.autoReset,I=ce.enabled,V=ce.autoUpdate,X=ce.needsUpdate,L=ce.type;Ze(),je.autoReset=_,ce.enabled=I,ce.autoUpdate=V,ce.needsUpdate=X,ce.type=L}function Ee(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function oe(_){let I=_.target;I.removeEventListener("dispose",oe),ie(I)}function ie(_){Re(_),K.remove(_)}function Re(_){let I=K.get(_).programs;if(I!==void 0){if(I.forEach(function(V){F.releaseProgram(V)}),_.isShaderMaterial)F.releaseShaderCache(_)}}this.renderBufferDirect=function(_,I,V,X,L,le){if(I===null)I=ve;let ge=L.isMesh&&L.matrixWorld.determinant()<0,Ae=fu(_,I,V,X,L);we.setMaterial(X,ge);let ke=V.index,Ne=1;if(X.wireframe===!0){if(ke=T.getWireframeAttribute(V),ke===void 0)return;Ne=2}let Be=V.drawRange,Ie=V.attributes.position,Je=Be.start*Ne,at=(Be.start+Be.count)*Ne;if(le!==null)Je=Math.max(Je,le.start*Ne),at=Math.min(at,(le.start+le.count)*Ne);if(ke!==null)Je=Math.max(Je,0),at=Math.min(at,ke.count);else if(Ie!==void 0&&Ie!==null)Je=Math.max(Je,0),at=Math.min(at,Ie.count);let _t=at-Je;if(_t<0||_t===1/0)return;De.setup(L,X,Ae,V,ke);let pt,ut=he;if(ke!==null)pt=tt.get(ke),ut=ye,ut.setIndex(pt);if(L.isMesh)if(X.wireframe===!0)we.setLineWidth(X.wireframeLinewidth*_e()),ut.setMode(M.LINES);else ut.setMode(M.TRIANGLES);else if(L.isLine){let Fe=X.linewidth;if(Fe===void 0)Fe=1;if(we.setLineWidth(Fe*_e()),L.isLineSegments)ut.setMode(M.LINES);else if(L.isLineLoop)ut.setMode(M.LINE_LOOP);else ut.setMode(M.LINE_STRIP)}else if(L.isPoints)ut.setMode(M.POINTS);else if(L.isSprite)ut.setMode(M.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)ji("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(!Me.get("WEBGL_multi_draw")){let{_multiDrawStarts:Fe,_multiDrawCounts:gt,_multiDrawCount:Qe}=L,$t=ke?tt.get(ke).bytesPerElement:1,ki=K.get(X).currentProgram.getUniforms();for(let Qt=0;Qt<Qe;Qt++)ki.setValue(M,"_gl_DrawID",Qt),ut.render(Fe[Qt]/$t,gt[Qt])}else ut.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else if(L.isInstancedMesh)ut.renderInstances(Je,_t,L.count);else if(V.isInstancedBufferGeometry){let Fe=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,gt=Math.min(V.instanceCount,Fe);ut.renderInstances(Je,_t,gt)}else ut.render(Je,_t)};function He(_,I,V){if(_.transparent===!0&&_.side===Dt&&_.forceSinglePass===!1)_.side=nn,_.needsUpdate=!0,ir(_,I,V),_.side=Yn,_.needsUpdate=!0,ir(_,I,V),_.side=Dt;else ir(_,I,V)}this.compile=function(_,I,V=null){if(V===null)V=_;if(f=Y.get(V),f.init(I),k.push(f),V.traverseVisible(function(L){if(L.isLight&&L.layers.test(I.layers)){if(f.pushLight(L),L.castShadow)f.pushShadow(L)}}),_!==V)_.traverseVisible(function(L){if(L.isLight&&L.layers.test(I.layers)){if(f.pushLight(L),L.castShadow)f.pushShadow(L)}});f.setupLights();let X=new Set;return _.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let le=L.material;if(le)if(Array.isArray(le))for(let ge=0;ge<le.length;ge++){let Ae=le[ge];He(Ae,V,L),X.add(Ae)}else He(le,V,L),X.add(le)}),f=k.pop(),X},this.compileAsync=function(_,I,V=null){let X=this.compile(_,I,V);return new Promise((L)=>{function le(){if(X.forEach(function(ge){if(K.get(ge).currentProgram.isReady())X.delete(ge)}),X.size===0){L(_);return}setTimeout(le,10)}if(Me.get("KHR_parallel_shader_compile")!==null)le();else setTimeout(le,10)})};let dt=null;function rt(_){if(dt)dt(_)}function wn(){ri.stop()}function Mn(){ri.start()}let ri=new Yc;if(ri.setAnimationLoop(rt),typeof self<"u")ri.setContext(self);this.setAnimationLoop=function(_){dt=_,R.setAnimationLoop(_),_===null?ri.stop():ri.start()},R.addEventListener("sessionstart",wn),R.addEventListener("sessionend",Mn),this.render=function(_,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(_.matrixWorldAutoUpdate===!0)_.updateMatrixWorld();if(I.parent===null&&I.matrixWorldAutoUpdate===!0)I.updateMatrixWorld();if(R.enabled===!0&&R.isPresenting===!0){if(R.cameraAutoUpdate===!0)R.updateCamera(I);I=R.getCamera()}if(_.isScene===!0)_.onBeforeRender(x,_,I,z);if(f=Y.get(_,k.length),f.init(I),k.push(f),U.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),ue.setFromProjectionMatrix(U,Do,I.reversedDepth),G=this.localClippingEnabled,xe=Te.init(this.clippingPlanes,G),y=se.get(_,p.length),y.init(),p.push(y),R.enabled===!0&&R.isPresenting===!0){let le=x.xr.getDepthSensingMesh();if(le!==null)ba(le,I,-1/0,x.sortObjects)}if(ba(_,I,0,x.sortObjects),y.finish(),x.sortObjects===!0)y.sort(H,D);if(Se=R.enabled===!1||R.isPresenting===!1||R.hasDepthSensing()===!1,Se)Ce.addToRenderList(y,_);if(this.info.render.frame++,xe===!0)Te.beginShadows();let V=f.state.shadowsArray;if(ce.render(V,_,I),xe===!0)Te.endShadows();if(this.info.autoReset===!0)this.info.reset();let X=y.opaque,L=y.transmissive;if(f.setupLights(),I.isArrayCamera){let le=I.cameras;if(L.length>0)for(let ge=0,Ae=le.length;ge<Ae;ge++){let ke=le[ge];eh(X,L,_,ke)}if(Se)Ce.render(_);for(let ge=0,Ae=le.length;ge<Ae;ge++){let ke=le[ge];Ql(y,_,ke,ke.viewport)}}else{if(L.length>0)eh(X,L,_,I);if(Se)Ce.render(_);Ql(y,_,I)}if(z!==null&&A===0)ne.updateMultisampleRenderTarget(z),ne.updateRenderTargetMipmap(z);if(_.isScene===!0)_.onAfterRender(x,_,I);if(De.resetDefaultState(),O=-1,S=null,k.pop(),k.length>0){if(f=k[k.length-1],xe===!0)Te.setGlobalState(x.clippingPlanes,f.state.camera)}else f=null;if(p.pop(),p.length>0)y=p[p.length-1];else y=null};function ba(_,I,V,X){if(_.visible===!1)return;if(_.layers.test(I.layers)){if(_.isGroup)V=_.renderOrder;else if(_.isLOD){if(_.autoUpdate===!0)_.update(I)}else if(_.isLight){if(f.pushLight(_),_.castShadow)f.pushShadow(_)}else if(_.isSprite){if(!_.frustumCulled||ue.intersectsSprite(_)){if(X)ae.setFromMatrixPosition(_.matrixWorld).applyMatrix4(U);let ge=g.update(_),Ae=_.material;if(Ae.visible)y.push(_,ge,Ae,V,ae.z,null)}}else if(_.isMesh||_.isLine||_.isPoints){if(!_.frustumCulled||ue.intersectsObject(_)){let ge=g.update(_),Ae=_.material;if(X){if(_.boundingSphere!==void 0){if(_.boundingSphere===null)_.computeBoundingSphere();ae.copy(_.boundingSphere.center)}else{if(ge.boundingSphere===null)ge.computeBoundingSphere();ae.copy(ge.boundingSphere.center)}ae.applyMatrix4(_.matrixWorld).applyMatrix4(U)}if(Array.isArray(Ae)){let ke=ge.groups;for(let Ne=0,Be=ke.length;Ne<Be;Ne++){let Ie=ke[Ne],Je=Ae[Ie.materialIndex];if(Je&&Je.visible)y.push(_,ge,Je,V,ae.z,Ie)}}else if(Ae.visible)y.push(_,ge,Ae,V,ae.z,null)}}}let le=_.children;for(let ge=0,Ae=le.length;ge<Ae;ge++)ba(le[ge],I,V,X)}function Ql(_,I,V,X){let{opaque:L,transmissive:le,transparent:ge}=_;if(f.setupLightsView(V),xe===!0)Te.setGlobalState(x.clippingPlanes,V);if(X)we.viewport(b.copy(X));if(L.length>0)nr(L,I,V);if(le.length>0)nr(le,I,V);if(ge.length>0)nr(ge,I,V);we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function eh(_,I,V,X){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(f.state.transmissionRenderTarget[X.id]===void 0)f.state.transmissionRenderTarget[X.id]=new Nn(1,1,{generateMipmaps:!0,type:Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float")?Es:Qn,minFilter:Yi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace});let le=f.state.transmissionRenderTarget[X.id],ge=X.viewport||b;le.setSize(ge.z*x.transmissionResolutionScale,ge.w*x.transmissionResolutionScale);let Ae=x.getRenderTarget(),ke=x.getActiveCubeFace(),Ne=x.getActiveMipmapLevel();if(x.setRenderTarget(le),x.getClearColor(W),B=x.getClearAlpha(),B<1)x.setClearColor(16777215,0.5);if(x.clear(),Se)Ce.render(V);let Be=x.toneMapping;x.toneMapping=_n;let Ie=X.viewport;if(X.viewport!==void 0)X.viewport=void 0;if(f.setupLightsView(X),xe===!0)Te.setGlobalState(x.clippingPlanes,X);if(nr(_,V,X),ne.updateMultisampleRenderTarget(le),ne.updateRenderTargetMipmap(le),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let at=0,_t=I.length;at<_t;at++){let pt=I[at],{object:ut,geometry:Fe,material:gt,group:Qe}=pt;if(gt.side===Dt&&ut.layers.test(X.layers)){let $t=gt.side;gt.side=nn,gt.needsUpdate=!0,th(ut,V,X,Fe,gt,Qe),gt.side=$t,gt.needsUpdate=!0,Je=!0}}if(Je===!0)ne.updateMultisampleRenderTarget(le),ne.updateRenderTargetMipmap(le)}if(x.setRenderTarget(Ae,ke,Ne),x.setClearColor(W,B),Ie!==void 0)X.viewport=Ie;x.toneMapping=Be}function nr(_,I,V){let X=I.isScene===!0?I.overrideMaterial:null;for(let L=0,le=_.length;L<le;L++){let ge=_[L],{object:Ae,geometry:ke,group:Ne,material:Be}=ge;if(Be.allowOverride===!0&&X!==null)Be=X;if(Ae.layers.test(V.layers))th(Ae,I,V,ke,Be,Ne)}}function th(_,I,V,X,L,le){if(_.onBeforeRender(x,I,V,X,L,le),_.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),L.onBeforeRender(x,I,V,X,_,le),L.transparent===!0&&L.side===Dt&&L.forceSinglePass===!1)L.side=nn,L.needsUpdate=!0,x.renderBufferDirect(V,I,X,L,_,le),L.side=Yn,L.needsUpdate=!0,x.renderBufferDirect(V,I,X,L,_,le),L.side=Dt;else x.renderBufferDirect(V,I,X,L,_,le);_.onAfterRender(x,I,V,X,L,le)}function ir(_,I,V){if(I.isScene!==!0)I=ve;let X=K.get(_),L=f.state.lights,le=f.state.shadowsArray,ge=L.state.version,Ae=F.getParameters(_,L.state,le,I,V),ke=F.getProgramCacheKey(Ae),Ne=X.programs;if(X.environment=_.isMeshStandardMaterial?I.environment:null,X.fog=I.fog,X.envMap=(_.isMeshStandardMaterial?Xe:Ue).get(_.envMap||X.environment),X.envMapRotation=X.environment!==null&&_.envMap===null?I.environmentRotation:_.envMapRotation,Ne===void 0)_.addEventListener("dispose",oe),Ne=new Map,X.programs=Ne;let Be=Ne.get(ke);if(Be!==void 0){if(X.currentProgram===Be&&X.lightsStateVersion===ge)return ih(_,Ae),Be}else Ae.uniforms=F.getUniforms(_),_.onBeforeCompile(Ae,x),Be=F.acquireProgram(Ae,ke),Ne.set(ke,Be),X.uniforms=Ae.uniforms;let Ie=X.uniforms;if(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)Ie.clippingPlanes=Te.uniform;if(ih(_,Ae),X.needsLights=mu(_),X.lightsStateVersion=ge,X.needsLights)Ie.ambientLightColor.value=L.state.ambient,Ie.lightProbe.value=L.state.probe,Ie.directionalLights.value=L.state.directional,Ie.directionalLightShadows.value=L.state.directionalShadow,Ie.spotLights.value=L.state.spot,Ie.spotLightShadows.value=L.state.spotShadow,Ie.rectAreaLights.value=L.state.rectArea,Ie.ltc_1.value=L.state.rectAreaLTC1,Ie.ltc_2.value=L.state.rectAreaLTC2,Ie.pointLights.value=L.state.point,Ie.pointLightShadows.value=L.state.pointShadow,Ie.hemisphereLights.value=L.state.hemi,Ie.directionalShadowMap.value=L.state.directionalShadowMap,Ie.directionalShadowMatrix.value=L.state.directionalShadowMatrix,Ie.spotShadowMap.value=L.state.spotShadowMap,Ie.spotLightMatrix.value=L.state.spotLightMatrix,Ie.spotLightMap.value=L.state.spotLightMap,Ie.pointShadowMap.value=L.state.pointShadowMap,Ie.pointShadowMatrix.value=L.state.pointShadowMatrix;return X.currentProgram=Be,X.uniformsList=null,Be}function nh(_){if(_.uniformsList===null){let I=_.currentProgram.getUniforms();_.uniformsList=Hs.seqWithValue(I.seq,_.uniforms)}return _.uniformsList}function ih(_,I){let V=K.get(_);V.outputColorSpace=I.outputColorSpace,V.batching=I.batching,V.batchingColor=I.batchingColor,V.instancing=I.instancing,V.instancingColor=I.instancingColor,V.instancingMorph=I.instancingMorph,V.skinning=I.skinning,V.morphTargets=I.morphTargets,V.morphNormals=I.morphNormals,V.morphColors=I.morphColors,V.morphTargetsCount=I.morphTargetsCount,V.numClippingPlanes=I.numClippingPlanes,V.numIntersection=I.numClipIntersection,V.vertexAlphas=I.vertexAlphas,V.vertexTangents=I.vertexTangents,V.toneMapping=I.toneMapping}function fu(_,I,V,X,L){if(I.isScene!==!0)I=ve;ne.resetTextureUnits();let le=I.fog,ge=X.isMeshStandardMaterial?I.environment:null,Ae=z===null?x.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:zs,ke=(X.isMeshStandardMaterial?Xe:Ue).get(X.envMap||ge),Ne=X.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Be=!!V.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ie=!!V.morphAttributes.position,Je=!!V.morphAttributes.normal,at=!!V.morphAttributes.color,_t=_n;if(X.toneMapped){if(z===null||z.isXRRenderTarget===!0)_t=x.toneMapping}let pt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ut=pt!==void 0?pt.length:0,Fe=K.get(X),gt=f.state.lights;if(xe===!0){if(G===!0||_!==S){let Nt=_===S&&X.id===O;Te.setState(X,_,Nt)}}let Qe=!1;if(X.version===Fe.__version){if(Fe.needsLights&&Fe.lightsStateVersion!==gt.state.version)Qe=!0;else if(Fe.outputColorSpace!==Ae)Qe=!0;else if(L.isBatchedMesh&&Fe.batching===!1)Qe=!0;else if(!L.isBatchedMesh&&Fe.batching===!0)Qe=!0;else if(L.isBatchedMesh&&Fe.batchingColor===!0&&L.colorTexture===null)Qe=!0;else if(L.isBatchedMesh&&Fe.batchingColor===!1&&L.colorTexture!==null)Qe=!0;else if(L.isInstancedMesh&&Fe.instancing===!1)Qe=!0;else if(!L.isInstancedMesh&&Fe.instancing===!0)Qe=!0;else if(L.isSkinnedMesh&&Fe.skinning===!1)Qe=!0;else if(!L.isSkinnedMesh&&Fe.skinning===!0)Qe=!0;else if(L.isInstancedMesh&&Fe.instancingColor===!0&&L.instanceColor===null)Qe=!0;else if(L.isInstancedMesh&&Fe.instancingColor===!1&&L.instanceColor!==null)Qe=!0;else if(L.isInstancedMesh&&Fe.instancingMorph===!0&&L.morphTexture===null)Qe=!0;else if(L.isInstancedMesh&&Fe.instancingMorph===!1&&L.morphTexture!==null)Qe=!0;else if(Fe.envMap!==ke)Qe=!0;else if(X.fog===!0&&Fe.fog!==le)Qe=!0;else if(Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==Te.numPlanes||Fe.numIntersection!==Te.numIntersection))Qe=!0;else if(Fe.vertexAlphas!==Ne)Qe=!0;else if(Fe.vertexTangents!==Be)Qe=!0;else if(Fe.morphTargets!==Ie)Qe=!0;else if(Fe.morphNormals!==Je)Qe=!0;else if(Fe.morphColors!==at)Qe=!0;else if(Fe.toneMapping!==_t)Qe=!0;else if(Fe.morphTargetsCount!==ut)Qe=!0}else Qe=!0,Fe.__version=X.version;let $t=Fe.currentProgram;if(Qe===!0)$t=ir(X,I,L);let ki=!1,Qt=!1,ms=!1,vt=$t.getUniforms(),rn=Fe.uniforms;if(we.useProgram($t.program))ki=!0,Qt=!0,ms=!0;if(X.id!==O)O=X.id,Qt=!0;if(ki||S!==_){if(we.buffers.depth.getReversed()&&_.reversedDepth!==!0)_._reversedDepth=!0,_.updateProjectionMatrix();vt.setValue(M,"projectionMatrix",_.projectionMatrix),vt.setValue(M,"viewMatrix",_.matrixWorldInverse);let Xt=vt.map.cameraPosition;if(Xt!==void 0)Xt.setValue(M,J.setFromMatrixPosition(_.matrixWorld));if(ze.logarithmicDepthBuffer)vt.setValue(M,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2));if(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)vt.setValue(M,"isOrthographic",_.isOrthographicCamera===!0);if(S!==_)S=_,Qt=!0,ms=!0}if(L.isSkinnedMesh){vt.setOptional(M,L,"bindMatrix"),vt.setOptional(M,L,"bindMatrixInverse");let Nt=L.skeleton;if(Nt){if(Nt.boneTexture===null)Nt.computeBoneTexture();vt.setValue(M,"boneTexture",Nt.boneTexture,ne)}}if(L.isBatchedMesh){if(vt.setOptional(M,L,"batchingTexture"),vt.setValue(M,"batchingTexture",L._matricesTexture,ne),vt.setOptional(M,L,"batchingIdTexture"),vt.setValue(M,"batchingIdTexture",L._indirectTexture,ne),vt.setOptional(M,L,"batchingColorTexture"),L._colorsTexture!==null)vt.setValue(M,"batchingColorTexture",L._colorsTexture,ne)}let an=V.morphAttributes;if(an.position!==void 0||an.normal!==void 0||an.color!==void 0)Oe.update(L,V,$t);if(Qt||Fe.receiveShadow!==L.receiveShadow)Fe.receiveShadow=L.receiveShadow,vt.setValue(M,"receiveShadow",L.receiveShadow);if(X.isMeshGouraudMaterial&&X.envMap!==null)rn.envMap.value=ke,rn.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1;if(X.isMeshStandardMaterial&&X.envMap===null&&I.environment!==null)rn.envMapIntensity.value=I.environmentIntensity;if(Qt){if(vt.setValue(M,"toneMappingExposure",x.toneMappingExposure),Fe.needsLights)pu(rn,ms);if(le&&X.fog===!0)te.refreshFogUniforms(rn,le);te.refreshMaterialUniforms(rn,X,Q,j,f.state.transmissionRenderTarget[_.id]),Hs.upload(M,nh(Fe),rn,ne)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0)Hs.upload(M,nh(Fe),rn,ne),X.uniformsNeedUpdate=!1;if(X.isSpriteMaterial)vt.setValue(M,"center",L.center);if(vt.setValue(M,"modelViewMatrix",L.modelViewMatrix),vt.setValue(M,"normalMatrix",L.normalMatrix),vt.setValue(M,"modelMatrix",L.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Nt=X.uniformsGroups;for(let Xt=0,xa=Nt.length;Xt<xa;Xt++){let ai=Nt[Xt];be.update(ai,$t),be.bind(ai,$t)}}return $t}function pu(_,I){_.ambientLightColor.needsUpdate=I,_.lightProbe.needsUpdate=I,_.directionalLights.needsUpdate=I,_.directionalLightShadows.needsUpdate=I,_.pointLights.needsUpdate=I,_.pointLightShadows.needsUpdate=I,_.spotLights.needsUpdate=I,_.spotLightShadows.needsUpdate=I,_.rectAreaLights.needsUpdate=I,_.hemisphereLights.needsUpdate=I}function mu(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(_,I,V){let X=K.get(_);if(X.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1)X.__useRenderToTexture=!1;K.get(_.texture).__webglTexture=I,K.get(_.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:V,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,I){let V=K.get(_);V.__webglFramebuffer=I,V.__useDefaultFramebuffer=I===void 0};let gu=M.createFramebuffer();this.setRenderTarget=function(_,I=0,V=0){z=_,C=I,A=V;let X=!0,L=null,le=!1,ge=!1;if(_){let ke=K.get(_);if(ke.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(M.FRAMEBUFFER,null),X=!1;else if(ke.__webglFramebuffer===void 0)ne.setupRenderTarget(_);else if(ke.__hasExternalTextures)ne.rebindTextures(_,K.get(_.texture).__webglTexture,K.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Ie=_.depthTexture;if(ke.__boundDepthTexture!==Ie){if(Ie!==null&&K.has(Ie)&&(_.width!==Ie.image.width||_.height!==Ie.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(_)}}let Ne=_.texture;if(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)ge=!0;let Be=K.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget){if(Array.isArray(Be[I]))L=Be[I][V];else L=Be[I];le=!0}else if(_.samples>0&&ne.useMultisampledRTT(_)===!1)L=K.get(_).__webglMultisampledFramebuffer;else if(Array.isArray(Be))L=Be[V];else L=Be;b.copy(_.viewport),E.copy(_.scissor),N=_.scissorTest}else b.copy(q).multiplyScalar(Q).floor(),E.copy(ee).multiplyScalar(Q).floor(),N=re;if(V!==0)L=gu;if(we.bindFramebuffer(M.FRAMEBUFFER,L)&&X)we.drawBuffers(_,L);if(we.viewport(b),we.scissor(E),we.setScissorTest(N),le){let ke=K.get(_.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+I,ke.__webglTexture,V)}else if(ge){let ke=I;for(let Ne=0;Ne<_.textures.length;Ne++){let Be=K.get(_.textures[Ne]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+Ne,Be.__webglTexture,V,ke)}}else if(_!==null&&V!==0){let ke=K.get(_.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,ke.__webglTexture,V)}O=-1},this.readRenderTargetPixels=function(_,I,V,X,L,le,ge,Ae=0){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=K.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ge!==void 0)ke=ke[ge];if(ke){we.bindFramebuffer(M.FRAMEBUFFER,ke);try{let Ne=_.textures[Ae],{format:Be,type:Ie}=Ne;if(!ze.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ze.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(I>=0&&I<=_.width-X&&(V>=0&&V<=_.height-L)){if(_.textures.length>1)M.readBuffer(M.COLOR_ATTACHMENT0+Ae);M.readPixels(I,V,X,L,Pe.convert(Be),Pe.convert(Ie),le)}}finally{let Ne=z!==null?K.get(z).__webglFramebuffer:null;we.bindFramebuffer(M.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(_,I,V,X,L,le,ge,Ae=0){if(!(_&&_.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=K.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ge!==void 0)ke=ke[ge];if(ke)if(I>=0&&I<=_.width-X&&(V>=0&&V<=_.height-L)){we.bindFramebuffer(M.FRAMEBUFFER,ke);let Ne=_.textures[Ae],{format:Be,type:Ie}=Ne;if(!ze.textureFormatReadable(Be))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ze.textureTypeReadable(Ie))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=M.createBuffer();if(M.bindBuffer(M.PIXEL_PACK_BUFFER,Je),M.bufferData(M.PIXEL_PACK_BUFFER,le.byteLength,M.STREAM_READ),_.textures.length>1)M.readBuffer(M.COLOR_ATTACHMENT0+Ae);M.readPixels(I,V,X,L,Pe.convert(Be),Pe.convert(Ie),0);let at=z!==null?K.get(z).__webglFramebuffer:null;we.bindFramebuffer(M.FRAMEBUFFER,at);let _t=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await wc(M,_t,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,Je),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,le),M.deleteBuffer(Je),M.deleteSync(_t),le}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,I=null,V=0){let X=Math.pow(2,-V),L=Math.floor(_.image.width*X),le=Math.floor(_.image.height*X),ge=I!==null?I.x:0,Ae=I!==null?I.y:0;ne.setTexture2D(_,0),M.copyTexSubImage2D(M.TEXTURE_2D,V,0,0,ge,Ae,L,le),we.unbindTexture()};let vu=M.createFramebuffer(),yu=M.createFramebuffer();if(this.copyTextureToTexture=function(_,I,V=null,X=null,L=0,le=null){if(le===null)if(L!==0)ji("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=L,L=0;else le=0;let ge,Ae,ke,Ne,Be,Ie,Je,at,_t,pt=_.isCompressedTexture?_.mipmaps[le]:_.image;if(V!==null)ge=V.max.x-V.min.x,Ae=V.max.y-V.min.y,ke=V.isBox3?V.max.z-V.min.z:1,Ne=V.min.x,Be=V.min.y,Ie=V.isBox3?V.min.z:0;else{let an=Math.pow(2,-L);if(ge=Math.floor(pt.width*an),Ae=Math.floor(pt.height*an),_.isDataArrayTexture)ke=pt.depth;else if(_.isData3DTexture)ke=Math.floor(pt.depth*an);else ke=1;Ne=0,Be=0,Ie=0}if(X!==null)Je=X.x,at=X.y,_t=X.z;else Je=0,at=0,_t=0;let ut=Pe.convert(I.format),Fe=Pe.convert(I.type),gt;if(I.isData3DTexture)ne.setTexture3D(I,0),gt=M.TEXTURE_3D;else if(I.isDataArrayTexture||I.isCompressedArrayTexture)ne.setTexture2DArray(I,0),gt=M.TEXTURE_2D_ARRAY;else ne.setTexture2D(I,0),gt=M.TEXTURE_2D;M.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,I.flipY),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),M.pixelStorei(M.UNPACK_ALIGNMENT,I.unpackAlignment);let Qe=M.getParameter(M.UNPACK_ROW_LENGTH),$t=M.getParameter(M.UNPACK_IMAGE_HEIGHT),ki=M.getParameter(M.UNPACK_SKIP_PIXELS),Qt=M.getParameter(M.UNPACK_SKIP_ROWS),ms=M.getParameter(M.UNPACK_SKIP_IMAGES);M.pixelStorei(M.UNPACK_ROW_LENGTH,pt.width),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,pt.height),M.pixelStorei(M.UNPACK_SKIP_PIXELS,Ne),M.pixelStorei(M.UNPACK_SKIP_ROWS,Be),M.pixelStorei(M.UNPACK_SKIP_IMAGES,Ie);let vt=_.isDataArrayTexture||_.isData3DTexture,rn=I.isDataArrayTexture||I.isData3DTexture;if(_.isDepthTexture){let an=K.get(_),Nt=K.get(I),Xt=K.get(an.__renderTarget),xa=K.get(Nt.__renderTarget);we.bindFramebuffer(M.READ_FRAMEBUFFER,Xt.__webglFramebuffer),we.bindFramebuffer(M.DRAW_FRAMEBUFFER,xa.__webglFramebuffer);for(let ai=0;ai<ke;ai++){if(vt)M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,K.get(_).__webglTexture,L,Ie+ai),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,K.get(I).__webglTexture,le,_t+ai);M.blitFramebuffer(Ne,Be,ge,Ae,Je,at,ge,Ae,M.DEPTH_BUFFER_BIT,M.NEAREST)}we.bindFramebuffer(M.READ_FRAMEBUFFER,null),we.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(L!==0||_.isRenderTargetTexture||K.has(_)){let an=K.get(_),Nt=K.get(I);we.bindFramebuffer(M.READ_FRAMEBUFFER,vu),we.bindFramebuffer(M.DRAW_FRAMEBUFFER,yu);for(let Xt=0;Xt<ke;Xt++){if(vt)M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,an.__webglTexture,L,Ie+Xt);else M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,an.__webglTexture,L);if(rn)M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Nt.__webglTexture,le,_t+Xt);else M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,Nt.__webglTexture,le);if(L!==0)M.blitFramebuffer(Ne,Be,ge,Ae,Je,at,ge,Ae,M.COLOR_BUFFER_BIT,M.NEAREST);else if(rn)M.copyTexSubImage3D(gt,le,Je,at,_t+Xt,Ne,Be,ge,Ae);else M.copyTexSubImage2D(gt,le,Je,at,Ne,Be,ge,Ae)}we.bindFramebuffer(M.READ_FRAMEBUFFER,null),we.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(rn)if(_.isDataTexture||_.isData3DTexture)M.texSubImage3D(gt,le,Je,at,_t,ge,Ae,ke,ut,Fe,pt.data);else if(I.isCompressedArrayTexture)M.compressedTexSubImage3D(gt,le,Je,at,_t,ge,Ae,ke,ut,pt.data);else M.texSubImage3D(gt,le,Je,at,_t,ge,Ae,ke,ut,Fe,pt);else if(_.isDataTexture)M.texSubImage2D(M.TEXTURE_2D,le,Je,at,ge,Ae,ut,Fe,pt.data);else if(_.isCompressedTexture)M.compressedTexSubImage2D(M.TEXTURE_2D,le,Je,at,pt.width,pt.height,ut,pt.data);else M.texSubImage2D(M.TEXTURE_2D,le,Je,at,ge,Ae,ut,Fe,pt);if(M.pixelStorei(M.UNPACK_ROW_LENGTH,Qe),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,$t),M.pixelStorei(M.UNPACK_SKIP_PIXELS,ki),M.pixelStorei(M.UNPACK_SKIP_ROWS,Qt),M.pixelStorei(M.UNPACK_SKIP_IMAGES,ms),le===0&&I.generateMipmaps)M.generateMipmap(gt);we.unbindTexture()},this.initRenderTarget=function(_){if(K.get(_).__webglFramebuffer===void 0)ne.setupRenderTarget(_)},this.initTexture=function(_){if(_.isCubeTexture)ne.setTextureCube(_,0);else if(_.isData3DTexture)ne.setTexture3D(_,0);else if(_.isDataArrayTexture||_.isCompressedArrayTexture)ne.setTexture2DArray(_,0);else ne.setTexture2D(_,0);we.unbindTexture()},this.resetState=function(){C=0,A=0,z=null,we.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Do}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}}var hd={type:"change"},ml={type:"start"},dd={type:"end"},na=new ts,cd=new vn,Hv=Math.cos(70*Lo.DEG2RAD),Tt=new P,Kt=2*Math.PI,lt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},pl=0.000001;class gl extends Yr{constructor(e,t=null){super(e,t);if(this.state=lt.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:qn.ROTATE,MIDDLE:qn.DOLLY,RIGHT:qn.PAN},this.touches={ONE:Jn.ROTATE,TWO:Jn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new bn,this._lastTargetPosition=new P,this._quat=new bn().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Os,this._sphericalDelta=new Os,this._scale=1,this._panOffset=new P,this._rotateStart=new Ge,this._rotateEnd=new Ge,this._rotateDelta=new Ge,this._panStart=new Ge,this._panEnd=new Ge,this._panDelta=new Ge,this._dollyStart=new Ge,this._dollyEnd=new Ge,this._dollyDelta=new Ge,this._dollyDirection=new P,this._mouse=new Ge,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Wv.bind(this),this._onPointerDown=Gv.bind(this),this._onPointerUp=jv.bind(this),this._onContextMenu=Yv.bind(this),this._onMouseWheel=Zv.bind(this),this._onKeyDown=Kv.bind(this),this._onTouchStart=qv.bind(this),this._onTouchMove=Jv.bind(this),this._onMouseDown=Vv.bind(this),this._onMouseMove=Xv.bind(this),this._interceptControlDown=$v.bind(this),this._interceptControlUp=Qv.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(hd),this.update(),this.state=lt.NONE}update(e=null){let t=this.object.position;if(Tt.copy(t).sub(this.target),Tt.applyQuaternion(this._quat),this._spherical.setFromVector3(Tt),this.autoRotate&&this.state===lt.NONE)this._rotateLeft(this._getAutoRotationAngle(e));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;if(isFinite(n)&&isFinite(i)){if(n<-Math.PI)n+=Kt;else if(n>Math.PI)n-=Kt;if(i<-Math.PI)i+=Kt;else if(i>Math.PI)i-=Kt;if(n<=i)this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(Tt.setFromSpherical(this._spherical),Tt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Tt),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let a=Tt.length();r=this._clampDistance(a*this._scale);let o=a-r;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),s=!!o}else if(this.object.isOrthographicCamera){let a=new P(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=o!==this.object.zoom;let l=new P(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),r=Tt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(r!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position);else if(na.origin.copy(this.object.position),na.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(na.direction))<Hv)this.object.lookAt(this.target);else cd.setFromNormalAndCoplanarPoint(this.object.up,this.target),na.intersectPlane(cd,this.target)}else if(this.object.isOrthographicCamera){let r=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom)this.object.updateProjectionMatrix(),s=!0}if(this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>pl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>pl||this._lastTargetPosition.distanceToSquared(this.target)>pl)return this.dispatchEvent(hd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(e){if(e!==null)return Kt/60*this.autoRotateSpeed*e;else return Kt/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*0.01);return Math.pow(0.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Tt.setFromMatrixColumn(t,0),Tt.multiplyScalar(-e),this._panOffset.add(Tt)}_panUp(e,t){if(this.screenSpacePanning===!0)Tt.setFromMatrixColumn(t,1);else Tt.setFromMatrixColumn(t,0),Tt.crossVectors(this.object.up,Tt);Tt.multiplyScalar(e),this._panOffset.add(Tt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Tt.copy(i).sub(this.target);let s=Tt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,s=t-n.top,{width:r,height:a}=n;this._mouse.x=i/r*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Kt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Kt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){if(this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){if(this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0)this._dollyIn(this._getZoomScale(e.deltaY));else if(e.deltaY>0)this._dollyOut(this._getZoomScale(e.deltaY));this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(Kt*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);t=!0;break;case this.keys.BOTTOM:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(-Kt*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);t=!0;break;case this.keys.LEFT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(Kt*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);t=!0;break;case this.keys.RIGHT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(-Kt*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);t=!0;break}if(t)e.preventDefault(),this.update()}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enablePan)this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enableRotate)this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=0.5*(e.pageX+n.x),s=0.5*(e.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Kt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Kt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*0.5,a=(e.pageY+t.y)*0.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enablePan)this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enableRotate)this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];if(t===void 0)t=new Ge,this._pointerPositions[e.pointerId]=t;t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}if(e.ctrlKey&&!this._controlActive)n.deltaY*=10;return n}}function Gv(e){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(e))return;if(this._addPointer(e),e.pointerType==="touch")this._onTouchStart(e);else this._onMouseDown(e)}function Wv(e){if(this.enabled===!1)return;if(e.pointerType==="touch")this._onTouchMove(e);else this._onMouseMove(e)}function jv(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(dd),this.state=lt.NONE;break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function Vv(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case qn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=lt.DOLLY;break;case qn.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=lt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=lt.ROTATE}break;case qn.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=lt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=lt.PAN}break;default:this.state=lt.NONE}if(this.state!==lt.NONE)this.dispatchEvent(ml)}function Xv(e){switch(this.state){case lt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case lt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case lt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function Zv(e){if(this.enabled===!1||this.enableZoom===!1||this.state!==lt.NONE)return;e.preventDefault(),this.dispatchEvent(ml),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(dd)}function Kv(e){if(this.enabled===!1)return;this._handleKeyDown(e)}function qv(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case Jn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=lt.TOUCH_ROTATE;break;case Jn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=lt.TOUCH_PAN;break;default:this.state=lt.NONE}break;case 2:switch(this.touches.TWO){case Jn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=lt.TOUCH_DOLLY_PAN;break;case Jn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=lt.TOUCH_DOLLY_ROTATE;break;default:this.state=lt.NONE}break;default:this.state=lt.NONE}if(this.state!==lt.NONE)this.dispatchEvent(ml)}function Jv(e){switch(this._trackPointer(e),this.state){case lt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case lt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case lt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case lt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=lt.NONE}}function Yv(e){if(this.enabled===!1)return;e.preventDefault()}function $v(e){if(e.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function Qv(e){if(e.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function ra(e,t,n){let i=e.length,s=new Uint32Array(2*i),r=new Float32Array(6*i),a=[];return e.forEach(([o,l,h],c)=>{let d=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let u=o;u<o+l;u++)for(let m=0,v=3*(n?n[u]:u);m<3;m++){let y=t[v+m];if(y<d[m])d[m]=y;if(y>d[m+3])d[m+3]=y}s[2*c]=o,s[2*c+1]=l,r.set(d,6*c),a.push(h)}),{n:i,at:s,box:r,id:a}}var vl=new ot,ud=new Ge,Si=new Jr,On=new P,Lt=new P,ia=new P;function ey(e,t,n){let i=0,s=n;for(let r=0;r<3;r++){let a=r?r===1?On.y:On.z:On.x,o=r?r===1?Lt.y:Lt.z:Lt.x,l=e[6*t+r]-0.000001,h=e[6*t+r+3]+0.000001;if(Math.abs(o)<0.000000000001){if(a<l||a>h)return 1/0;continue}let c=(l-a)/o,d=(h-a)/o;if(c<d){if(c>i)i=c;if(d<s)s=d}else{if(d>i)i=d;if(c<s)s=c}if(i>s)return 1/0}return i}function sa(e,t,n,i,s){let r=e[t],a=e[t+1],o=e[t+2],l=e[n]-r,h=e[n+1]-a,c=e[n+2]-o,d=e[i]-r,u=e[i+1]-a,m=e[i+2]-o,v=Lt.y*m-Lt.z*u,y=Lt.z*d-Lt.x*m,f=Lt.x*u-Lt.y*d,p=l*v+h*y+c*f;if(s?Math.abs(p)<0.00000000000000000001:p<0.00000000000000000001)return 1/0;let k=On.x-r,x=On.y-a,w=On.z-o,C=(k*v+x*y+w*f)/p;if(C<0||C>1)return 1/0;let A=x*c-w*h,z=w*l-k*c,O=k*h-x*l,S=(Lt.x*A+Lt.y*z+Lt.z*O)/p;if(S<0||C+S>1)return 1/0;return(d*A+u*z+m*O)/p}function fd({ren:e,cam:t,orb:n,roots:i,seen:s=()=>!0,front:r=()=>null,text:a,wide:o=()=>!1,redraw:l,tip:h}){let c=e.domElement,d=new Map,u=new Map,m=new Map,v=null,y=0,f=0,p=0,k=0,x=null,w=!1,C=!1,A=null,z=(D)=>{for(let q=D;q;q=q.parent)if(!q.visible)return!1;return!0},O=()=>A||=i.flatMap((D)=>{let q=[];return D.traverse((ee)=>{if(ee.isMesh&&!ee.userData.over&&!ee.userData.mute)q.push(ee)}),q});function S(D,q){t.updateMatrixWorld();for(let U of i)U.updateMatrixWorld();let ee=c.getBoundingClientRect();ud.set((D-ee.left)/ee.width*2-1,1-(q-ee.top)/ee.height*2),Si.setFromCamera(ud,t);let re=1/0,ue=null;for(let U of O()){if(U.material.transparent||!z(U))continue;let J=U.geometry,ae=J.attributes.position.array,ve=U.userData.parts,Se=U.material.side===Dt;vl.copy(U.matrixWorld).invert(),On.copy(Si.ray.origin).applyMatrix4(vl);{let M=vl.elements,pe=Si.ray.direction;Lt.set(M[0]*pe.x+M[4]*pe.y+M[8]*pe.z,M[1]*pe.x+M[5]*pe.y+M[9]*pe.z,M[2]*pe.x+M[6]*pe.y+M[10]*pe.z)}let _e=(M,pe)=>{if(M>t.near&&M<re&&s(U,ia.copy(Si.ray.direction).multiplyScalar(M).add(Si.ray.origin)))re=M,ue={m:U,who:pe}};if(ve){let M=J.index?.array;for(let pe=0;pe<ve.n;pe++)if(ey(ve.box,pe,re)<re)for(let Me=ve.at[2*pe],ze=Me+ve.at[2*pe+1];Me<ze;Me+=3)_e(M?sa(ae,3*M[Me],3*M[Me+1],3*M[Me+2],Se):sa(ae,3*Me,3*Me+3,3*Me+6,Se),ve.id[pe])}else{if(!J.boundingSphere)J.computeBoundingSphere();let M=J.boundingSphere,pe=ia.copy(M.center).sub(On).dot(Lt)/Lt.lengthSq();if(ia.copy(Lt).multiplyScalar(pe).add(On).distanceToSquared(M.center)>M.radius**2)continue;let Me=J.index?.array,ze=J.drawRange,we=Math.min(Me?Me.length:ae.length/3,ze.start+ze.count);for(let je=ze.start;je+2<we;je+=3)_e(Me?sa(ae,3*Me[je],3*Me[je+1],3*Me[je+2],Se):sa(ae,3*je,3*je+3,3*je+6,Se),null)}}if(!ue)return null;let xe=ue.who??b(ue.m),G=r(xe,ia.copy(Si.ray.direction).multiplyScalar(re).add(Si.ray.origin),t.position);return G?{m:ue.m,who:G,id:G}:{...ue,id:xe}}let b=(D)=>D.userData.help||D.userData.layer;function E(D,q){let ee=new Zt;for(let U in D.geometry.attributes)if(U==="position")ee.setAttribute(U,D.geometry.attributes[U]);if(ee.setIndex(D.geometry.index),!q)ee.setDrawRange(D.geometry.drawRange.start,D.geometry.drawRange.count);ee.boundingSphere=D.geometry.boundingSphere||(D.geometry.computeBoundingSphere(),D.geometry.boundingSphere);let re=D.material.clippingPlanes||null,ue=D.material.side,xe=ue+"|"+(re?re.length:0);if(!d.has(xe))d.set(xe,new ns({color:16757575,transparent:!0,opacity:0.3,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4,clippingPlanes:re,side:ue,toneMapped:!1}));for(let[U,J]of q||[])ee.addGroup(U,J,0);let G=new St(ee,q?[d.get(xe)]:d.get(xe));if(G.userData.over=!0,G.renderOrder=5,G.visible=!1,G.frustumCulled=D.frustumCulled,D.parent.add(G),!D.matrixAutoUpdate)G.matrixAutoUpdate=!1,G.matrix.copy(D.matrix);else G.position.copy(D.position),G.quaternion.copy(D.quaternion),G.scale.copy(D.scale);return G}function N(D){if(o(D.id))return[];let q=D.who===null?D.m.uuid:D.id;if(m.has(q))return m.get(q);let ee=[];if(D.who===null)ee.push(E(D.m,null));else for(let re of O()){let ue=re.userData.parts,xe=[];if(!ue)continue;for(let G=0;G<ue.n;G++)if(ue.id[G]===D.id){let U=ue.at[2*G],J=ue.at[2*G+1],ae=xe.at(-1);if(ae&&ae[0]+ae[1]===U)ae[1]+=J;else xe.push([U,J])}if(xe.length)ee.push(E(re,xe))}return m.set(q,ee),ee}function W(D,q,ee){let{offsetWidth:re,offsetHeight:ue}=h,G=c.getBoundingClientRect(),U=Math.min(innerWidth,Math.max(G.right,re+16))-8,J=innerHeight-8,ae=ee?D-re/2:D+16,ve=ee?q-ue-22:q+20;if(ae+re>U&&!ee)ae=D-re-12;if(ae=Math.max(8,Math.min(ae,U-re)),ve+ue>J)ve=q-ue-14;if(ve<8)ve=Math.min(q+22,J-ue);h.style.transform=`translate(${Math.round(ae)}px,${Math.round(ve)}px)`}function B(D){h.replaceChildren();let q=document.createElement("b");q.textContent=D[0],h.append(q);for(let[ee,re]of[[1,"veta"],[2,"jistota"]])if(D[ee]){let ue=document.createElement("span");ue.className=re,ue.textContent=D[ee],h.append(ue)}h.hidden=!1}function Z(){if(clearTimeout(y),h.dataset.kind)delete h.dataset.kind,h.hidden=!0;if(v){for(let D of v.l)D.visible=!1;v=null,l()}}function j(D,q,ee){if(C)return;let re=performance.now(),ue=S(D,q),xe=ue&&a(ue.id);if(k=performance.now(),H.ms=k-re,!xe)return Z();let G=ue.who===null?ue.m.uuid:ue.id;if(v?.own!==G){Z();let U=N(ue);for(let J of U)J.visible=!0;v={own:G,l:U,id:ue.id},B(xe),h.dataset.kind="cast",l()}W(D,q,ee)}c.addEventListener("pointermove",(D)=>{if(C||D.pointerType==="touch"||w||D.buttons)return;f=D.clientX,p=D.clientY,clearTimeout(y),y=setTimeout(j,v?Math.max(0,50-(performance.now()-k)):160,f,p)}),c.addEventListener("pointerleave",Z),c.addEventListener("wheel",Z,{passive:!0}),c.addEventListener("pointerdown",(D)=>{x=[D.clientX,D.clientY,D.pointerType],clearTimeout(y)}),n.addEventListener("start",()=>w=!0),n.addEventListener("end",()=>w=!1),n.addEventListener("change",()=>{if(w)Z()}),c.addEventListener("click",(D)=>{if(!x||Math.hypot(D.clientX-x[0],D.clientY-x[1])>6)return;let q=x[2]!=="mouse";if(j(D.clientX,D.clientY,q),q&&v)y=setTimeout(Z,9000)}),addEventListener("keydown",(D)=>{if(D.key==="Escape")Z()}),addEventListener("blur",Z),addEventListener("pointerdown",(D)=>{if(D.target!==c)Z()},!0);function Q(D){let q=()=>{if(C)return;Z(),B([D.getAttribute("aria-label")]),h.dataset.kind="tlacitko";let ee=D.getBoundingClientRect(),{offsetWidth:re,offsetHeight:ue}=h;h.style.transform=`translate(${Math.round(Math.min(Math.max(8,ee.left+ee.width/2-re/2),innerWidth-re-8))}px,${Math.round(ee.bottom+ue+14>innerHeight?ee.top-ue-8:ee.bottom+8)}px)`};D.addEventListener("pointerenter",(ee)=>{if(ee.pointerType==="mouse"&&!D.disabled)clearTimeout(y),y=setTimeout(q,350)}),D.addEventListener("focus",()=>{if(D.matches(":focus-visible"))q()});for(let ee of["pointerleave","blur","click"])D.addEventListener(ee,Z)}let H={pick:S,show:j,hide:Z,button:Q,ms:0,quiet(D){Z(),C=D},roots(D){if(Z(),i=D,A=null,!u.has(D[0]))u.set(D[0],new Map);m=u.get(D[0])},get id(){return v?.id??null},get count(){return O().length}};return H}var ty=[1,60,1440,86400];var ny={cs:"cs-CZ",en:"en-GB",de:"de-DE"},ei={pause:["Pozastavit","Pause","Anhalten"],start:["Spustit","Start","Starten"],speed:["Rychlost času","Speed of time","Geschwindigkeit der Zeit"],perday:["den/s","day/s","Tag/s"],moments:["Nastavit čas","Set the time","Zeit einstellen"],now:["Aktuální čas","Current time","Aktuelle Zeit"],service:["Uvedení do provozu","Put into service","Inbetriebnahme"],design:["Datum návrhu","Date of the design","Datum des Entwurfs"],when:["Datum a hodina","Date and time","Datum und Uhrzeit"],date:["Datum","Date","Datum"],hour:["Hodina","Time","Uhrzeit"],kind:["Druh času","Kind of time","Art der Zeit"],m30:["−30 dnů","−30 days","−30 Tage"],m1:["−1 den","−1 day","−1 Tag"],p1:["+1 den","+1 day","+1 Tag"],p30:["+30 dnů","+30 days","+30 Tage"],help:["Nápověda","Help","Hilfe"],done:["Zavřít","Close","Schließen"],hNow:["nastaví dnešní den a hodinu, čas pak běží dál","sets today’s date and time, and time runs on","stellt den heutigen Tag und die Uhrzeit ein, die Zeit läuft dann weiter"],hService:["nastaví den, kdy orloj začal sloužit; co o něm víme, je v ovládání","sets the day the clock came into use; the controls tell what is known about it","stellt den Tag ein, an dem die Uhr in Dienst ging; was darüber bekannt ist, steht in der Steuerung"],hDesign:["nastaví den, ke kterému se návrh váže; orloj podle něj nevznikl","sets the day connected with the design; the clock was never built to it","stellt den Tag ein, mit dem der Entwurf verbunden ist; gebaut wurde die Uhr danach nie"],hDrag:["Tažení","Dragging","Ziehen"],hDragT:["otáčí pohledem, dvěma prsty nebo pravým tlačítkem ho posunete","turns the view; two fingers or the right button move it","dreht die Ansicht, mit zwei Fingern oder der rechten Taste verschieben Sie sie"],hWheel:["Kolečko","Wheel","Mausrad"],hWheelT:["přiblíží a oddálí","zooms in and out","vergrößert und verkleinert"],hOver:["Najetí myší","Pointing","Zeigen"],hOverT:["po chvilce řekne, co část ukazuje nebo koho představuje, na telefonu klepněte","after a moment tells what a part shows or whom it represents; on a phone, tap","sagt nach einem Augenblick, was ein Teil zeigt oder wen er darstellt, auf dem Telefon tippen"],hSpace:["Mezerník","Space","Leertaste"],hSpaceT:["zastaví a pustí čas","stops and starts time","hält die Zeit an und startet sie"],hArrows:["předchozí a další zastávka","previous and next stop","vorige und nächste Station"],hO:["ovládání","controls","Steuerung"],hF:["celá obrazovka jen s modelem, zpět klávesou Esc","full screen with nothing but the model, Esc leads back","Vollbild nur mit dem Modell, zurück mit Esc"]},pd={solar:[["Pravý sluneční čas, od hodinek se liší.","True solar time, it differs from your watch.","Wahre Sonnenzeit, sie weicht von Ihrer Uhr ab."],["Hodiny ukazují pravý sluneční čas v Olomouci: ve dvanáct je Slunce nejvýš. Od dnešních hodinek se liší až o půl hodiny, v létě o další hodinu.","The dials show the true solar time of Olomouc: at twelve the Sun is highest. It differs from the watch by up to half an hour, in summer by one hour more.","Die Zifferblätter zeigen die wahre Sonnenzeit von Olmütz: Um zwölf steht die Sonne am höchsten. Sie weicht von der heutigen Uhr um bis zu einer halben Stunde ab, im Sommer um eine weitere Stunde."]],zone:[["Středoevropský čas bez letního posunu.","Central European Time without summer time.","Mitteleuropäische Zeit ohne Sommerzeit."],["Který čas orloj ukazoval, prameny nepíšou. Model počítá se středoevropským časem bez letního posunu, v létě je proto o hodinu pozadu za dnešními hodinkami.","The sources do not say which time the clock kept. The model uses Central European Time without summer time, so in summer it is an hour behind today’s watches.","Welche Zeit die Uhr zeigte, sagen die Quellen nicht. Das Modell rechnet mit mitteleuropäischer Zeit ohne Sommerzeit, im Sommer geht es daher eine Stunde hinter heutigen Uhren."]],watch:[["Čas dnešních hodinek v Olomouci.","The time of today’s watches in Olomouc.","Die Zeit heutiger Uhren in Olmütz."],["Model jde podle dnešních hodinek v Olomouci: středoevropský čas, v létě letní.","The model follows today’s watches in Olomouc: Central European Time, in summer summer time.","Das Modell folgt den heutigen Uhren in Olmütz: mitteleuropäische Zeit, im Sommer Sommerzeit."]],mean:[["Místní střední čas, nastavený podle dnešních hodinek.","Local mean time, set by today’s watches.","Mittlere Ortszeit, nach heutigen Uhren gestellt."],["Návrh počítá s místním středním časem olomouckým. Aktuální čas jen přebírá údaj dnešních hodinek v Olomouci. Skutečný místní čas by byl v zimě o 9 minut napřed, v létě o 51 minut pozadu.","The design reckons with the local mean time of Olomouc. The current time merely takes over what today’s watches in Olomouc show. The real local time would be 9 minutes ahead in winter and 51 minutes behind in summer.","Der Entwurf rechnet mit der mittleren Ortszeit von Olmütz. Die aktuelle Zeit übernimmt nur, was heutige Uhren in Olmütz zeigen. Die wirkliche Ortszeit ginge im Winter 9 Minuten vor und im Sommer 51 Minuten nach."]],local:[["Místní střední čas Olomouce, od hodinek se liší.","Local mean time of Olomouc, it differs from your watch.","Mittlere Ortszeit von Olmütz, sie weicht von Ihrer Uhr ab."],["Kterým časem se měl orloj řídit, nevíme. Model počítá s místním středním časem Olomouce. Proti dnešním hodinkám je v zimě o 9 minut napřed, v létě o 51 minut pozadu.","Which time the clock was to keep is not known. The model uses the local mean time of Olomouc. Compared with today’s watches it is 9 minutes ahead in winter and 51 minutes behind in summer.","Nach welcher Zeit die Uhr gehen sollte, wissen wir nicht. Das Modell rechnet mit der mittleren Ortszeit von Olmütz. Gegenüber heutigen Uhren geht es im Winter 9 Minuten vor und im Sommer 51 Minuten nach."]]},yl={1575:{at:[1575,9,28,10.25],kind:"solar",word:"service",line:["Zástupné datum. Astroláb vznikl v letech 1573 až 1575, den neznáme.","A stand-in date. The astrolabe was made from 1573 to 1575, the day is not known.","Ein Ersatzdatum. Das Astrolabium entstand von 1573 bis 1575, der Tag ist nicht bekannt."],more:["Smlouva s Paulem Fabriciem je z července 1573, nový astroláb pochází z let 1573 až 1575. Kdy orloj začal jít, nevíme. Datum 28. září 1575 i hodina 10.15 jsou zvolené. Počítáme podle dnešního kalendáře, tehdy se psalo 18. září.","The contract with Paul Fabricius dates from July 1573, the new astrolabe from 1573 to 1575. When the clock began to run is not known. The date, 28 September 1575, and the hour, 10:15, are chosen. We count by today’s calendar; at the time people wrote 18 September.","Der Vertrag mit Paul Fabricius ist vom Juli 1573, das neue Astrolabium stammt aus den Jahren 1573 bis 1575. Wann die Uhr in Gang kam, wissen wir nicht. Das Datum 28. September 1575 und die Uhrzeit 10.15 sind gewählt. Wir rechnen nach dem heutigen Kalender, damals schrieb man den 18. September."]},1662:{at:[1662,9,28,10.25],kind:"solar",word:"service",line:["Zástupné datum. Oprava je z let 1661 až 1662, den neznáme.","A stand-in date. The repair dates from 1661 to 1662, the day is not known.","Ein Ersatzdatum. Die Reparatur stammt von 1661 bis 1662, der Tag ist nicht bekannt."],more:["Orloj byl opravený v letech 1661 až 1662. Který den začal znovu jít, nevíme, a spodní část byla ještě v březnu 1664 nehotová. Datum 28. září 1662 i hodina 10.15 jsou zvolené.","The clock was repaired from 1661 to 1662. The day it began to run again is not known, and the lower part was still unfinished in March 1664. The date, 28 September 1662, and the hour, 10:15, are chosen.","Die Uhr wurde von 1661 bis 1662 repariert. An welchem Tag sie wieder in Gang kam, wissen wir nicht, und der untere Teil war noch im März 1664 unfertig. Das Datum 28. September 1662 und die Uhrzeit 10.15 sind gewählt."]},1747:{at:[1747,8,26,10.25],kind:"solar",word:"service",line:["Zástupné datum, den vjezdu kardinála Troyera. Kdy orloj začal jít, nevíme.","A stand-in date, the day Cardinal Troyer entered the town. When the clock began to run is not known.","Ein Ersatzdatum, der Tag des Einzugs von Kardinal Troyer. Wann die Uhr in Gang kam, wissen wir nicht."],more:["Den spuštění neznáme. V lednu 1747 stroje ještě nebyly hotové. Tlačítko proto nastaví 26. srpen 1747, kdy do Olomouce vjel kardinál Troyer. Hodina 10.15 je zvolená.","The day the clock was started is not known. In January 1747 the movements were not finished yet. The button therefore sets 26 August 1747, when Cardinal Troyer entered Olomouc. The hour, 10:15, is chosen.","Der Tag der Inbetriebnahme ist nicht bekannt. Im Januar 1747 waren die Werke noch nicht fertig. Die Schaltfläche stellt deshalb den 26. August 1747 ein, an dem Kardinal Troyer in Olmütz einzog. Die Uhrzeit 10.15 ist gewählt."]},1811:{at:[1811,7,30,10.25],kind:"solar",word:"service",line:["Červenec 1811, den neznáme. Nastavený je 30. červenec, den prohlídky znalců.","July 1811, the day is not known. The date set is 30 July, the day of an inspection by experts.","Juli 1811, der Tag ist nicht bekannt. Eingestellt ist der 30. Juli, der Tag einer Prüfung durch Sachverständige."],more:["Podle kalendáře Jurende na rok 1813 Briegel opravu dokončil v červenci 1811, den neuvádí. Tlačítko nastaví 30. červenec, kdy znalci zkoumali, jak orloj závisí na věžních hodinách. Hodina 10.15 je zvolená.","According to Jurende’s calendar for 1813 Briegel finished the repair in July 1811; it does not give the day. The button sets 30 July, when experts examined how the clock depended on the tower clock. The hour, 10:15, is chosen.","Nach Jurendes Kalender für 1813 vollendete Briegel die Wiederherstellung im Juli 1811, den Tag nennt er nicht. Die Schaltfläche stellt den 30. Juli ein, an dem Sachverständige prüften, wie die Kunstuhr von der Turmuhr abhing. Die Uhrzeit 10.15 ist gewählt."]},1832:{at:[1832,9,28,12],kind:"solar",word:"design",line:["Den, kterým je výkres datovaný. Orloj podle něj nevznikl.","The day written on the drawing. The clock was never built to it.","Der Tag, der auf der Zeichnung steht. Gebaut wurde die Uhr danach nie."],more:["Ludwig Leowille datoval výkres líce i řez strojem 28. září 1832. Podle literatury se návrh neuskutečnil, žádné uvedení do provozu proto není. Hodina dvanáct je zvolená, ručky na výkresu neukazují jeden okamžik.","Ludwig Leowille dated both the drawing of the front and the section of the movement 28 September 1832. According to the literature the design was not carried out, so it was never put into service. The hour, twelve, is chosen; the hands on the drawing do not show a single moment.","Ludwig Leowille datierte die Zeichnung der Schauseite und den Schnitt durch das Werk auf den 28. September 1832. Nach der Literatur wurde der Entwurf nicht ausgeführt, eine Inbetriebnahme gab es also nicht. Die Uhrzeit zwölf ist gewählt, die Zeiger auf der Zeichnung zeigen keinen einheitlichen Augenblick."]},1866:{at:[1866,6,10,12],kind:"watch",word:"design",line:["Den Holubovy nabídky. Orloj podle ní nevznikl.","The day of Holub’s offer. The clock was never built to it.","Der Tag von Holubs Angebot. Gebaut wurde die Uhr danach nie."],more:["Holub poslal nabídku 10. června 1866. Orloj podle ní nevznikl, žádné uvedení do provozu proto není. Hodina dvanáct je zvolená.","Holub sent his offer on 10 June 1866. The clock was never built to it, so it was never put into service. The hour, twelve, is chosen.","Holub schickte sein Angebot am 10. Juni 1866. Gebaut wurde die Uhr danach nie, eine Inbetriebnahme gab es also nicht. Die Uhrzeit zwölf ist gewählt."]},"1866-prokes":{at:[1866,2,25,10.25],kind:"local",word:"design",line:["Den zprávy o Prokešově nabídce. Orloj podle ní nevznikl.","The day of the report on Prokeš’s offer. The clock was never built to it.","Der Tag des Berichts über Prokešs Angebot. Gebaut wurde die Uhr danach nie."],more:["Dřevěný model datovaný není. Komise 25. února 1866 psala o Prokešově nabídce na opravu orloje a doporučila pozvat Holuba. Že k nabídce patřil právě tento model, je domněnka: kalendář na něm začíná až rokem 1870. Hodina 10.15 je zvolená.","The wooden model is not dated. On 25 February 1866 the committee reported on Prokeš’s offer to repair the clock and recommended inviting Holub. That this model belonged to the offer is conjecture: its calendar does not begin until 1870. The hour, 10:15, is chosen.","Das Holzmodell ist nicht datiert. Am 25. Februar 1866 berichtete die Kommission über Prokešs Angebot, die Uhr zu reparieren, und empfahl, Holub einzuladen. Dass gerade dieses Modell zum Angebot gehörte, ist eine Vermutung: Der Kalender darauf beginnt erst mit dem Jahr 1870. Die Uhrzeit 10.15 ist gewählt."]},1881:{at:[1881,11,29,10.133333333333333],kind:"mean",word:"design",line:["Den Holubova dopisu o návrhu. Orloj podle něj nevznikl.","The day of Holub’s letter on the design. The clock was never built to it.","Der Tag von Holubs Brief zum Entwurf. Gebaut wurde die Uhr danach nie."],more:["Holub 29. listopadu 1881 psal purkmistrovi, jak práce na návrhu pokračuje. Odevzdat ho měl do konce roku. Orloj podle něj nevznikl, žádné uvedení do provozu proto není. Hodina 10.08 je zvolená.","On 29 November 1881 Holub wrote to the mayor how the work on the design was going. He was to deliver it by the end of the year. The clock was never built to it, so it was never put into service. The hour, 10:08, is chosen.","Am 29. November 1881 schrieb Holub dem Bürgermeister, wie die Arbeit am Entwurf vorangeht. Abliefern sollte er ihn bis zum Jahresende. Gebaut wurde die Uhr danach nie, eine Inbetriebnahme gab es also nicht. Die Uhrzeit 10.08 ist gewählt."]},1898:{at:[1898,5,22,10.25],kind:"zone",word:"service",line:["Den slavnostního odhalení. Hodina je zvolená.","The day of the ceremonial unveiling. The hour is chosen.","Der Tag der feierlichen Enthüllung. Die Uhrzeit ist gewählt."],more:["Orloj byl odhalen v neděli 22. května 1898. V kolik hodin, prameny, které známe, nepíšou. Čas 10.15 je zvolený.","The clock was unveiled on Sunday 22 May 1898. The sources we know do not give the hour. The time 10:15 is chosen.","Die Uhr wurde am Sonntag, dem 22. Mai 1898, enthüllt. Die Stunde nennen die uns bekannten Quellen nicht. Die Uhrzeit 10.15 ist gewählt."]},1926:{at:[1926,7,1,10.25],kind:"zone",word:"service",line:["Zástupné datum. Přemalba je z let 1925 až 1927, den neznáme.","A stand-in date. The repainting dates from 1925 to 1927, the day is not known.","Ein Ersatzdatum. Die Neubemalung stammt von 1925 bis 1927, der Tag ist nicht bekannt."],more:["Jano Köhler orloj přemaloval v letech 1925 až 1927. Kdy byla nová podoba předána, nevíme. Datum 1. července 1926 i hodina 10.15 jsou zvolené.","Jano Köhler repainted the clock from 1925 to 1927. When the new state was handed over is not known. The date, 1 July 1926, and the hour, 10:15, are chosen.","Jano Köhler bemalte die Uhr in den Jahren 1925 bis 1927 neu. Wann die neue Fassung übergeben wurde, wissen wir nicht. Das Datum 1. Juli 1926 und die Uhrzeit 10.15 sind gewählt."]},1955:{at:[1955,5,9,11],kind:"watch",word:"service",line:["Slavnostní odhalení v 11 hodin, podle knihy Jana Drábka.","The ceremonial unveiling at 11 o’clock, according to the book by Jan Drábek.","Die feierliche Enthüllung um 11 Uhr, nach dem Buch von Jan Drábek."],more:["Orloj byl odhalen v pondělí 9. května 1955 v 11 hodin dopoledne. Datum i hodinu uvádí Jan Drábek v knize Olomoucký orloj z roku 1957.","The clock was unveiled on Monday 9 May 1955 at 11 in the morning. Both the date and the hour come from Jan Drábek’s book Olomoucký orloj of 1957.","Die Uhr wurde am Montag, dem 9. Mai 1955, um 11 Uhr vormittags enthüllt. Datum und Uhrzeit nennt Jan Drábek in seinem Buch Olomoucký orloj von 1957."]},2027:{at:[2026,12,31,15.25],kind:"watch",word:"design",line:["Den, kdy si orloj vymyslela umělá inteligence. Nikdy nevznikl.","The day artificial intelligence made the clock up. It was never built.","Der Tag, an dem sich eine künstliche Intelligenz die Uhr ausdachte. Gebaut wurde sie nie."],more:["Orloj 2027 je vymyšlený. Umělá inteligence ho navrhla 31. prosince 2026 odpoledne, nikdy nevznikl a nikdo ho stavět nechce. Hodina 15.15 je zvolená.","The clock of 2027 is invented. Artificial intelligence designed it on the afternoon of 31 December 2026; it was never built and nobody means to build it. The hour, 15:15, is chosen.","Die Uhr von 2027 ist erfunden. Eine künstliche Intelligenz entwarf sie am Nachmittag des 31. Dezember 2026; gebaut wurde sie nie, und niemand hat es vor. Die Uhrzeit 15.15 ist gewählt."]}},Cx=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Prague",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23"});var nt=(e,t={},...n)=>{let i=document.createElement(e);for(let s in t)if(s in i)i[s]=t[s];else i.setAttribute(s,t[s]);return i.append(...n),i},md=(e,t)=>(e%t+t)%t,iy=(e,t,n)=>Math.min(n,Math.max(t,e)),aa=(e)=>String(e).padStart(2,"0");function gd({lang:e,id:t,day:n,date:i,low:s,high:r,now:a,moved:o,step:l,keys:h=[],plain:c,still:d,from:u=s,speed:m=1}){let v=(K)=>document.querySelector(K),y=(K)=>e()==="cs"?K.replace(/(^|[\s(„])((?:[kosuvzaiKOSUVZAI] )+)/g,(ne,Ue,Xe)=>Ue+Xe.replace(/ /g," ")):K,f=(K)=>y(K[{cs:0,en:1,de:2}[e()]]),p=!c&&!d,k=()=>{let[K,ne,Ue,Xe]=yl[t()].at;return n(K,ne,Ue)+Xe/24},x=p?a():u,w=!d&&!matchMedia("(prefers-reduced-motion: reduce)").matches,C=p?"now":"",A=0,z=[],O=(K,ne)=>(z.push([K,ne]),K),S=(K,ne)=>(K.onclick=ne,K),b=(K)=>{w=K&&!d,j.textContent=f(ei[w?"pause":"start"])},E=(K)=>{m=K;for(let ne of re)ne.setAttribute("aria-pressed",+ne.dataset.speed===K)},N=(K)=>{if(C=K,!p)return;let ne=yl[t()];D.setAttribute("aria-pressed",K==="now"),q.setAttribute("aria-pressed",K==="own"),ee.textContent=f(K==="own"?ne.line:pd[ne.kind][0])},W=(K,ne)=>{x=iy(K,s,r),we(ne),o(x,ne)},B=(K)=>{N(""),W(K,!0)},Z=(K)=>{N(K),E(1),b(!0),W(K==="now"?a():k(),!0)},j=S(nt("button",{id:"hrat",className:"hlavni"}),()=>b(!w)),Q=nt("span",{id:"den"}),H=nt("span",{id:"hodina"}),D=S(O(nt("button",{id:"dnes"}),"now"),()=>Z("now")),q=S(nt("button",{id:"puvodni"}),()=>Z("own")),ee=nt("p",{id:"okamzik","aria-live":"polite"}),re=ty.map((K)=>{let ne=S(nt("button",{textContent:K+"×"}),()=>{E(K),b(!0)});return ne.dataset.speed=K,ne}),ue=(K,ne,...Ue)=>{let Xe=nt("div",{id:K,className:"dily",role:"group"},...Ue);return Xe.dataset.word=ne,Xe},xe=[...p?[ue("okamziky","moments",D,q)]:[],ue("rychlost","speed",...re)];v("#ovladac").prepend(j,...xe.slice(0,-1),nt("div",{id:"cas"},Q,H),xe.at(-1),...p?[ee]:[]);let G=nt("input",{type:"date",id:"datum"}),U=nt("input",{type:"time",id:"hodiny"}),J=nt("p",{id:"druh",className:"pozn"}),ae=nt("p",{id:"okamzik-vic",className:"pozn"});if(p){let K=(ne)=>i(ne).toISOString().slice(0,10);G.min=K(s),G.max=K(r),G.oninput=()=>{let[ne,Ue,Xe]=G.value.split("-").map(Number),tt=Ue&&Xe?n(ne,Ue,Xe):NaN;if(tt>=Math.floor(s)&&tt<=r)B(tt+md(x,1))},U.oninput=()=>{let[ne,Ue]=U.value.split(":").map(Number);if(Ue>=0)B(Math.floor(x)+(ne*60+Ue)/1440)},v("#kdy").append(O(nt("h3"),"when"),nt("div",{className:"pole"},O(nt("label",{htmlFor:"datum"}),"date"),G,O(nt("label",{htmlFor:"hodiny"}),"hour"),U),nt("div",{className:"rada ctyri",style:"margin-top:.6rem"},...[[-30,"m30"],[-1,"m1"],[1,"p1"],[30,"p30"]].map(([ne,Ue])=>{let Xe=S(O(nt("button"),Ue),()=>B(x+ne));return Xe.dataset.add=ne,Xe})),J,ae)}else v("#kdy").hidden=!0;let ve=v("#napoveda>dl"),Se=(...K)=>nt("dt",{},...K.flatMap((ne,Ue)=>Ue?[" ",nt("kbd",{textContent:ne})]:[ne.nodeType?ne:nt("kbd",{textContent:ne})])),_e=(K,ne)=>ve.append(K.tagName==="DT"?K:nt("dt",{},K),typeof ne==="string"?O(nt("dd"),ne):ne),M=(K)=>O(nt("dt"),K);_e(M("hDrag"),"hDragT"),_e(M("hWheel"),"hWheelT");for(let K of[...ve.children].slice(-4))K.className="mys";_e(M("hOver"),"hOverT");let pe=nt("dt"),Me=nt("dd");if(p)_e(M("now"),"hNow"),ve.append(pe,Me);if(!d)_e(Se(O(nt("kbd"),"hSpace")),"hSpaceT");_e(Se("←","→"),"hArrows");let ze=h.map(([K,ne])=>{let Ue=nt("dd");return _e(Se(K),Ue),[Ue,ne]});_e(Se("O"),"hO"),_e(Se("F"),"hF"),O(v("#napoveda>h2"),"help"),O(v("#napoveda form button"),"done"),addEventListener("keydown",(K)=>{let ne=document.activeElement,Ue=K.key.toLowerCase(),Xe=h.find((tt)=>tt[0].toLowerCase()===Ue);if(K.ctrlKey||K.metaKey||K.altKey||/INPUT|TEXTAREA|SELECT/.test(ne.tagName)||v("#napoveda").open)return;if(K.code==="Space"&&ne.tagName!=="BUTTON")b(!w);else if(Ue==="arrowright")l(1);else if(Ue==="arrowleft")l(-1);else if(Ue==="o")v("#panel-btn").click();else if(Ue==="f")v("#cela").click();else if(Xe)Xe[2]();else return;K.preventDefault()});function we(K){let ne=performance.now();if(!K&&ne-A<120)return;A=ne;let Ue=(se,Y,Te)=>{if(se[Y]!==Te)se[Y]=Te};if(d)return;if(c)return Ue(H,"textContent",c(x));let Xe=x+0.000000011574074074074074,tt=Math.floor(md(Xe,1)*86400),T=Math.floor(tt/3600),g=Math.floor(tt/60)%60,F=i(Xe),te=(se)=>F.toLocaleDateString(ny[e()],{...se,timeZone:"UTC"});if(Ue(H,"textContent",`${T}:${aa(g)}:${aa(tt%60)}`),Ue(Q,"textContent",te({day:"numeric",month:"short",year:"numeric"})),Ue(v("#h-datum"),"textContent",te({weekday:"long",day:"numeric",month:"long",year:"numeric"})),document.activeElement!==G)Ue(G,"value",F.toISOString().slice(0,10));if(document.activeElement!==U)Ue(U,"value",`${aa(T)}:${aa(g)}`)}function je(){for(let[K,ne]of z)K.textContent=f(ei[ne]);for(let[K,ne]of ze)K.textContent=f(ne);for(let K of xe)K.setAttribute("aria-label",f(ei[K.dataset.word]));if(re.at(-1).textContent=f(ei.perday),p){let K=yl[t()];q.textContent=pe.textContent=f(ei[K.word]),Me.textContent=f(ei[K.word==="design"?"hDesign":"hService"]);for(let[ne,Ue,Xe]of[[J,ei.kind,pd[K.kind][1]],[ae,ei[K.word],K.more]])ne.replaceChildren(nt("b",{textContent:f(Ue)+": "}),f(Xe))}N(C),b(w),we(!0)}return E(m),{play:b,speeds:E,go:B,words:je,get D(){return x},get run(){return w},get speed(){return m},get lit(){return C},state(){if(C==="own")W(k(),!0);je()},tick(K){if(C&&w&&m!==1)N("");if(C==="now"&&!w&&Math.abs(a()-x)>0.0006944444444444445)N("");if(!w)return!1;let ne=C==="now"?a():x+K*m/86400;if(ne>r)b(!1);return W(ne),!0}}}function _l(e){e.style.removeProperty("--radek");let t=document.createRange();t.selectNodeContents(e);let n=[...t.getClientRects()];if(n.length>1)e.style.setProperty("--radek",Math.ceil(Math.max(...n.map((i)=>i.right))-Math.min(...n.map((i)=>i.left))+1)+"px")}var sy={1575:1575,1662:1662,1747:1747,"1881-gotika":1881,1881:1881,1898:1898,1926:1926,2027:2027},cs={music:["Hudba","Music","Musik"],sounds:["Hudba hraje","Music is playing","Musik läuft"],pieces:["Skladby","Pieces","Stücke"],made:["Zvuk vytváří prohlížeč výpočtem, není to nahrávka.","The sound is computed by the browser, it is not a recording.","Den Klang berechnet der Browser, es ist keine Aufnahme."],loading:["Načítám hudbu…","Loading the music…","Musik wird geladen…"],failed:["Hudbu se nepodařilo načíst.","The music could not be loaded.","Die Musik konnte nicht geladen werden."],again:["Zkusit znovu","Try again","Erneut versuchen"]},vd={"1881-gotika":["Zvonkohru s 37 zvony navrhl až na podzim 1881 k renesančnímu líci, u gotického návrhu je tedy domněnkou i ona.","He designed the carillon of 37 bells only in the autumn of 1881 for the Renaissance front, so with the Gothic design the carillon itself is a conjecture too.","Das Glockenspiel mit 37 Glocken entwarf er erst im Herbst 1881 für die Renaissancefassade, beim gotischen Entwurf ist also auch das Glockenspiel selbst eine Vermutung."]};var qt=(e,t,...n)=>{let i=Object.assign(document.createElement(e),t);return i.append(...n),i},yd=(e)=>{let t=document.createElementNS("http://www.w3.org/2000/svg","svg"),n=document.createElementNS("http://www.w3.org/2000/svg","path");return t.setAttribute("viewBox","0 0 24 24"),t.setAttribute("aria-hidden","true"),n.setAttribute("d",e),t.append(n),t};function _d({lang:e,id:t}){let n=(E)=>document.querySelector(E),i=document.documentElement,s=()=>({cs:0,en:1,de:2})[e()],r=(E)=>e()==="cs"?E.replace(/(^|[\s(„])((?:[kosuvzaiKOSUVZAI] )+)/g,(N,W,B)=>W+B.replace(/ /g," ")):E,a=(E)=>r(E[s()]),o=i.dataset.hudba,l=()=>o&&sy[t()],h=qt("button",{id:"hudba-btn",className:"ikona",hidden:!0},yd("M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z")),c=qt("button",{hidden:!0}),d=qt("div",{className:"list",hidden:!0}),u=null,m=null,v=!1,y=null,f=[],p=0;c.setAttribute("role","tab"),c.setAttribute("aria-selected","false"),c.dataset.tab="hudba",d.setAttribute("role","tabpanel"),d.dataset.panel="hudba",n("[data-tab=cas]").after(c),n("[data-panel=cas]").after(d),n("#panel-btn").after(h);let k=()=>c.getAttribute("aria-selected")==="true",x=()=>document.body.classList.contains("bez-panelu");h.onclick=()=>{if(!x()&&k())return n("#panel-btn").click();if(x())n("#panel-btn").click();c.click()},c.addEventListener("click",w);async function w(){if(u||m||!l())return;v=!1,m=import(new URL(o,document.baseURI).href),O();try{u=await m,y=u.music(),y.onchange=z}catch(E){console.error(E),v=!0}m=null,O()}let C=()=>y?.stop();function A(E){let N=y.playing;if(N&&N.piece===E)return C();try{if(navigator.audioSession)navigator.audioSession.type="playback"}catch{}y.play(l(),E)}function z(){cancelAnimationFrame(p);let E=y?.playing||null,N=a(cs[E?"sounds":"music"]);if(h.classList.toggle("hraje",!!E),h.getAttribute("aria-label")!==N)h.setAttribute("aria-label",N);if(f.forEach(({b:W,p:B,bar:Z},j)=>{let Q=E?.piece===j;if(W.getAttribute("aria-pressed")!==String(Q))W.setAttribute("aria-pressed",Q),B.setAttribute("d",Q?"M6 6h12v12H6z":"M7 4.5v15l12-7.5z");Z.style.width=Q?Math.min(100,100*Math.max(0,E.at)/E.length)+"%":0}),E)p=requestAnimationFrame(z)}function O(){let E=l(),N=(B)=>qt("p",{className:"pozn",textContent:B});if(f=[],!E)return d.replaceChildren();if(!u){let B=qt("button",{textContent:a(cs.again)});return B.onclick=w,d.replaceChildren(qt("section",{},N(a(cs[v?"failed":"loading"])),...v?[qt("div",{className:"rada",style:"margin-top:.6rem"},B)]:[]))}let W=u.VERSIONS[E];f=W.pieces.map((B,Z)=>{let[j,Q]=u.title(B,s()).split(" · "),H=yd("M7 4.5v15l12-7.5z"),D=qt("i"),q=qt("button",{className:"skladba"},H,qt("span",{textContent:r(j)}),...Q?[qt("small",{textContent:Q})]:[],D);return q.setAttribute("aria-pressed","false"),q.onclick=()=>A(Z),{b:q,bar:D,p:H.firstChild}}),d.replaceChildren(qt("section",{},qt("h3",{textContent:a(cs.pieces)}),N(r(W.note[e()])),...vd[t()]?[N(a(vd[t()]))]:[],qt("div",{className:"skladby"},...f.map((B)=>B.b)),N(a(cs.made)))),z()}function S(){c.textContent=a(cs.music),O(),z()}function b(){C();let E=l();if(i.toggleAttribute("data-skladby",!!E),h.hidden=c.hidden=!E,!E&&k())n("[data-tab=cas]").click();if(S(),E&&k())w()}return document.addEventListener("visibilitychange",()=>{if(document.hidden)C()}),addEventListener("pagehide",C),{words:S,state:b,stop:C,get player(){return y}}}var ry=["Zpět z celé obrazovky","Leave full screen","Vollbild beenden"],ay=2500;function oy(e,t){let n=(o,l,h)=>{let c=Math.max(-h,o-l),d=Math.min(h,o+l);return d-c>0.5*Math.min(h,l)?[(c+d)/2,(d-c)/2]:[0,h]},[i,s]=n(t[0],t[2],e[0]),[r,a]=n(t[1],t[3],e[1]);return[i,r,s,a]}var ly=(e,t,n,i)=>Math.max(t,e/n)/i;function bd({lang:e,cam:t,orb:n,help:i,size:s,covered:r,whole:a,hold:o,again:l}){let h=(U)=>document.querySelector(U),c=document.documentElement,d=h("#scena"),u=h("#cela"),m=Object.assign(document.createElement("button"),{id:"cela-zpet",type:"button",className:"ikona"});m.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>',d.append(m);let v=!1,y=!1,f=null,p=null,k=!1,x=0,w=null,C=0,A=!1,z=null,O=()=>Math.tan(t.fov/2*Math.PI/180),S=new P,b=new P,E=new P,N=new P,W=()=>{t.updateMatrixWorld(),t.matrixWorld.extractBasis(S,b,E)};function B(){let U=d.getBoundingClientRect(),[J,ae]=r(U),ve=O(),Se=t.position.distanceTo(n.target);if(W(),f)return{at:new P(...f.at),w:f.w/2*1.05,h:f.h/2*1.05};let _e=n.target.clone().addScaledVector(b,-Se*ve*ae),M=[Se*ve*(U.width-J)/U.height,Se*ve*(1-ae)];N.set(...a[0]).sub(_e);let pe=Se/Math.max(Se/4,Se-N.dot(E)),[Me,ze]=a[1],[we,je,K,ne]=oy(M,[N.dot(S)*pe,N.dot(b)*pe,(Math.abs(S.x)*Me+Math.abs(S.y)*ze)/2*pe,(Math.abs(b.x)*Me+Math.abs(b.y)*ze)/2*pe]);return{at:_e.addScaledVector(S,we).addScaledVector(b,je),w:K,h:ne}}function Z(U,J){if(W(),J>n.maxDistance)w.mine=n.maxDistance=J;t.far=Math.max(w.far,J+110),n.target.copy(U),t.position.copy(U).addScaledVector(E,J),t.updateProjectionMatrix(),n.update()}function j(){if(!k)return Z(p.at,ly(p.w,p.h,t.aspect,O()));let U=x/Math.min(1,t.aspect);if(Math.abs(U-t.position.distanceTo(n.target))>0.000001*U)Z(n.target.clone(),U)}let Q=()=>{let U=n.enableDamping;n.enableDamping=!1,n.update(),n.enableDamping=U};function H(){if(clearTimeout(C),!v)return;if(A)A=!1,delete c.dataset.klid;C=setTimeout(()=>{A=!0,c.dataset.klid=""},ay)}function D(){if(v||h("dialog[open]"))return;let U=o();Q(),p=B(),k=!1,w={eye:t.position.clone(),at:n.target.clone(),stop:f,notes:U,far:t.far,limit:n.maxDistance,mine:null,looked:!1,focus:document.activeElement,rolled:[...document.querySelectorAll("body *")].filter((ae)=>ae.scrollTop||ae.scrollLeft).map((ae)=>[ae,ae.scrollTop,ae.scrollLeft])},v=!0,i.quiet(!0),c.dataset.cela="",s(),m.focus({preventScroll:!0}),H();let J=c.requestFullscreen||c.webkitRequestFullscreen;if(!J||!(document.fullscreenEnabled??document.webkitFullscreenEnabled))return;Promise.resolve().then(()=>J.call(c,{navigationUI:"hide"})).then(()=>{if(y=!!q(),!v&&y)ee()},()=>{})}let q=()=>document.fullscreenElement||document.webkitFullscreenElement,ee=()=>{y=!1,(document.exitFullscreen||document.webkitExitFullscreen).call(document)?.catch?.(()=>{})};function re(){if(!v)return;if(v=!1,clearTimeout(C),A=!1,delete c.dataset.klid,delete c.dataset.cela,Q(),t.far=w.far,w.mine!==null&&n.maxDistance===w.mine)n.maxDistance=w.limit;if(w.notes(),q())ee();if(f=w.looked?f:w.stop,s(),w.looked)l();else t.position.copy(w.eye),n.target.copy(w.at),n.update();(w.focus?.isConnected&&w.focus!==document.body?w.focus:u).focus({preventScroll:!0});let U=((J)=>()=>{if(!v)for(let[ae,ve,Se]of J)ae.scrollTop=ve,ae.scrollLeft=Se})(w.rolled);U(),addEventListener("resize",U),setTimeout(()=>removeEventListener("resize",U),1000),setTimeout(()=>{if(!v)i.quiet(!1)},500)}u.onclick=D;for(let U of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(U,()=>{if(q())y=v;else if(y)y=!1,re()});m.addEventListener("pointerdown",()=>{z=A},!0),m.onclick=(U)=>{if(z&&U.detail)return z=null,H();re()};let ue=()=>{if(v&&k)x=t.position.distanceTo(n.target)*Math.min(1,t.aspect)};n.addEventListener("start",()=>{if(f=null,v)k=!0,ue()}),n.addEventListener("change",ue);let xe=-1,G=-1;d.addEventListener("pointermove",(U)=>{if(U.clientX!==xe||U.clientY!==G){if(xe=U.clientX,G=U.clientY,v)H()}},!0);for(let U of["pointerdown","pointerup","wheel"])d.addEventListener(U,()=>{if(v)setTimeout(H)},{capture:!0,passive:!0});return addEventListener("keydown",(U)=>{let J=U.key.toLowerCase()==="f"&&!U.ctrlKey&&!U.metaKey&&!U.altKey;if(J&&U.repeat)return U.stopImmediatePropagation();if(!v)return;if(H(),U.key==="Escape"||J)U.preventDefault(),re();U.stopImmediatePropagation()},!0),{get on(){return v},fit:j,enter:D,leave:re,framed(U,J,ae){if(f={at:U,w:J,h:ae},v)w.looked=!0,k=!1,p={at:new P(...U),w:J/2*1.05,h:ae/2*1.05}},words(){let U=ry[{cs:0,en:1,de:2}[e()]];m.setAttribute("aria-label",U),m.title=U+" (Esc)"}}}var bl=["Líc","Front","Schauseite"],hy={stroj:{h:["Stroj a soukolí","Movement and wheels","Uhrwerk und Räder"],b:[bl,["Líc i stroj","Front and movement","Schauseite und Werk"],["Jen stroj","Movement only","Nur Werk"]]},stroje:{h:["Stroje a soukolí","Works and wheels","Werke und Räder"],b:[bl,["Líc i stroje","Front and works","Schauseite und Werke"],["Jen stroje","Works only","Nur Werke"]]},kola:{h:["Kola za lícem","Wheels behind the front","Räder hinter der Schauseite"],b:[bl,["Líc i kola","Front and wheels","Schauseite und Räder"],["Jen kola","Wheels only","Nur Räder"]]},1881:{h:["Stroje a soukolí","Machines and wheels","Werke und Räder"],b:[["Průčelí","Front","Schauseite"],["Průčelí i stroje","Front and machines","Schauseite und Werke"],["Jen stroje","Machines only","Nur Werke"]]}},cy=["lic","oba","stroj"];function Sd({lang:e,kind:t,put:n}){let i=(c)=>document.querySelector(c),s=(c,d,...u)=>{let m=Object.assign(document.createElement(c),d);return m.append(...u),m},r=matchMedia("(max-width: 800px) and (min-height: 521px)"),a=s("h3",{id:"ukazat-nadpis"}),o=cy.map((c)=>{let d=s("button",{type:"button"});return d.dataset.ukaz=c,d}),l=s("div",{className:"dily"},...o),h=null;l.setAttribute("role","group"),l.setAttribute("aria-labelledby",a.id),i("#zalozky").after(s("section",{id:"ukazat"},a,l));for(let c of o)c.onclick=()=>{if(c.dataset.ukaz===h)return;if(r.matches)i("#panel-btn").click(),i("#panel-btn").focus();n(c.dataset.ukaz)};return{words(){let c=(u)=>u[{cs:0,en:1,de:2}[e()]].replace(/(^|\s)i /g,"$1i "),d=hy[t];a.textContent=c(d.h),o.forEach((u,m)=>{u.textContent=c(d.b[m])})},light(c,d){h=d?null:c;for(let u of o){let m=String(u.dataset.ukaz===c);if(u.getAttribute("aria-pressed")!==m)u.setAttribute("aria-pressed",m)}}}}function wd(){let e=(a)=>document.querySelector(a),t=matchMedia("(min-width: 801px) and (min-height: 521px)"),n=Object.assign(document.createElement("div"),{id:"police"}),i=["#ukazat","#pohled"].map(e).filter(Boolean).map((a)=>{let o=document.createComment("");return a.before(o),[a,o]}),s=!1,r=()=>{let a=t.matches&&document.body.classList.contains("bez-panelu");if(a!==s)for(let[o,l]of i)if(a)n.append(o);else l.after(o);s=a};e("#vpravo").append(n),r(),t.addEventListener("change",r),new MutationObserver(r).observe(document.body,{attributes:!0,attributeFilter:["class"]})}var ds=new P,xd=new ot;function xl(e,t){let n=new Set;t.updateMatrixWorld();for(let i of e)i.updateMatrixWorld(!0),i.traverse((s)=>{if(!s.isMesh||!s.visible)return;let r=s.geometry.attributes.position,a=Math.max(1,Math.floor(r.count/3000));xd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(s.matrixWorld);for(let o=0;o<r.count;o+=a)if(ds.fromBufferAttribute(r,o).applyMatrix4(xd),Math.abs(ds.x)<1&&Math.abs(ds.y)<1&&Math.abs(ds.z)<1)n.add(Math.floor((ds.x+1)*6)+12*Math.floor((ds.y+1)*6))});return n.size/144}var Md=0.07;var Td={title:["Barokní orloj v olomoucké radnici","The Baroque clock of the Olomouc town hall","Die barocke Uhr am Olmützer Rathaus"],back:["Všechny podoby orloje","All versions of the clock","Alle Fassungen der Uhr"],name1747:["Tereziánský orloj, 1747","The clock under Maria Theresa, 1747","Die Uhr unter Maria Theresia, 1747"],name1811:["Briegelův orloj, 1811","Briegel’s clock, 1811","Briegels Uhr, 1811"],over:["Orloj v olomoucké radnici","The clock of the Olomouc town hall","Die Uhr am Olmützer Rathaus"],states:["Podoba orloje","State of the clock","Zustand der Uhr"],loading:["Načítám model…","Loading the model…","Modell wird geladen…"],failed:["Model se nepodařilo načíst. Zkuste stránku obnovit.","The model could not be loaded. Please reload the page.","Das Modell konnte nicht geladen werden. Bitte die Seite neu laden."],ruler:["Vládce dne","Ruler of the day","Tagesregent"],sunin:["Slunce ve znamení","Sun in the sign of","Sonne im Zeichen"],age:["Stáří Měsíce","Age of the Moon","Mondalter"],controls:["Ovládání","Controls","Steuerung"],close:["Zavřít ovládání","Close the controls","Steuerung schließen"],parts:["Části ovládání","Parts of the controls","Teile der Steuerung"],theme:["Světlý nebo tmavý vzhled","Light or dark appearance","Helles oder dunkles Aussehen"],full:["Celá obrazovka","Full screen","Vollbild"],help:["Nápověda","Help","Hilfe"],tour:["Prohlídka","Tour","Rundgang"],stops:["Zastávky prohlídky","Stops of the tour","Stationen des Rundgangs"],prev:["Předchozí zastávka","Previous stop","Vorige Station"],next:["Další zastávka","Next stop","Nächste Station"],nth:["Zastávka {0} z {1}","Stop {0} of {1}","Station {0} von {1}"],note:["Polohy ručiček jsou dnešní výpočet, ne doklad o chodu původního stroje.","The positions of the hands are computed today; they are no evidence of how the original movement ran.","Die Stellungen der Zeiger sind heute berechnet und kein Beleg für den Gang des ursprünglichen Werks."],tabTime:["Čas","Time","Zeit"],tabModel:["O modelu","About the model","Zum Modell"],shows:["Co orloj právě ukazuje","What the clock shows now","Was die Uhr gerade zeigt"],rHour:["Hodina na astrolábu","Hour on the astrolabe","Stunde am Astrolabium"],rThird1747:["Naposledy odbilo","Last struck","Zuletzt geschlagen"],rThird1811:["Sekundy","Seconds","Sekunden"],rDay:["Den v kalendáři","Day in the calendar","Tag im Kalender"],rMoon:["Fáze Měsíce","Phase of the Moon","Mondphase"],whatis:["Co model ukazuje","What the model shows","Was das Modell zeigt"],moves:["Co se hýbe a co ne","What moves and what does not","Was sich bewegt und was nicht"],moves1:["Ručky, měsíční koule, síť hvězd, kalendář, kotouč vládců dnů a Měsíc v okně se otáčejí tak, jak to popisují prameny nebo jak plyne z dochovaných kusů. Kde se smysl nebo krok nezachoval, je zvolený dnes: kotouč vládců dnů například přeskakuje o půlnoci.","The hands, the Moon ball, the net of stars, the calendar, the disc of the rulers of the days and the Moon in the window turn as the sources describe or as follows from the surviving pieces. Where the sense or the step is not recorded it is a present-day choice: the disc of the rulers, for example, jumps at midnight.","Zeiger, Mondkugel, Sternennetz, Kalender, Scheibe der Tagesregenten und der Mond im Fenster drehen sich so, wie es die Quellen beschreiben oder wie es aus den erhaltenen Stücken folgt. Wo Drehsinn oder Schritt nicht überliefert sind, ist es eine heutige Wahl: Die Scheibe der Regenten springt zum Beispiel um Mitternacht."],moves2:["Figury, andělé a zvonky stojí. Prameny píšou, že se hýbaly, ale ne jak.","The figures, the angels and the bells stand still. The sources say that they moved, but not how.","Figuren, Engel und Glocken stehen still. Die Quellen schreiben, dass sie sich bewegten, aber nicht wie."],later:["Stav v roce 1863","The state in 1863","Der Zustand 1863"],credits:["Autor a použitá díla","Author and works used","Urheber und verwendete Werke"],author:["© 2026–2027 David Knespl. Prameny: Vlastivědné muzeum v Olomouci (dochované kusy a fotografie orloje z roku 1863), popisy z let 1746 a 1813, akvarel J. V. Fischera z roku 1805.","© 2026–2027 David Knespl. Sources: Regional Museum in Olomouc (surviving pieces and the photograph of the clock from 1863), descriptions of 1746 and 1813, a watercolour by J. V. Fischer of 1805.","© 2026–2027 David Knespl. Quellen: Heimatkundliches Museum in Olmütz (erhaltene Stücke und die Fotografie der Uhr von 1863), Beschreibungen von 1746 und 1813, ein Aquarell von J. V. Fischer von 1805."],lib:["Prostor vykresluje knihovna three.js (licence MIT). Písmo na ciferníku vládců dnů je Yfrak od Yannise Haralambouse (licence SIL OFL 1.1).","The scene is drawn by the three.js library (MIT licence). The lettering on the dial of the rulers of the days is Yfrak by Yannis Haralambous (SIL OFL 1.1 licence).","Den Raum zeichnet die Bibliothek three.js (MIT-Lizenz). Die Schrift auf dem Zifferblatt der Tagesregenten ist Yfrak von Yannis Haralambous (Lizenz SIL OFL 1.1)."],hP:["přepne podobu 1747 a 1811","switches between 1747 and 1811","wechselt zwischen 1747 und 1811"],display:["Zobrazení","Display","Anzeige"],aGrille:["Skrýt mříž","Hide railing","Gitter ausblenden"],aGrilleBack:["Zobrazit mříž","Show railing","Gitter einblenden"],aHour:["Hodina za minutu","An hour a minute","Eine Stunde pro Minute"],aStrike:["Na celou hodinu","To the full hour","Zur vollen Stunde"],aMidnight:["Ukázat půlnoc","Show midnight","Mitternacht zeigen"],aDay:["Den za minutu","A day a minute","Ein Tag pro Minute"],aMonth:["O 30 dnů dál","30 days on","30 Tage weiter"],aMoon:["Den za sekundu","A day a second","Ein Tag pro Sekunde"],aWall:["Protější stěna","Opposite wall","Gegenüberliegende Wand"]};var kd=[["Beran","Aries","Widder"],["Býk","Taurus","Stier"],["Blíženci","Gemini","Zwillinge"],["Rak","Cancer","Krebs"],["Lev","Leo","Löwe"],["Panna","Virgo","Jungfrau"],["Váhy","Libra","Waage"],["Štír","Scorpio","Skorpion"],["Střelec","Sagittarius","Schütze"],["Kozoroh","Capricorn","Steinbock"],["Vodnář","Aquarius","Wassermann"],["Ryby","Pisces","Fische"]];var Ws=Math.PI/180,Ed=17.25;var Sl=86400000,Bn=(e,t)=>(e%t+t)%t;var js=(e,t,n,i=0)=>(Date.UTC(2000,t-1,n)+(Date.UTC(e,t-1,n)-Date.UTC(2000,t-1,n))-Date.UTC(2000,0,1))/86400000+i/24,Vs=(e)=>new Date(Date.UTC(2000,0,1)+Math.floor(e)*86400000);var us={d:["Tvar podle dochovaného kusu v muzeu.","Shape after the surviving piece in the museum.","Form nach dem erhaltenen Stück im Museum."],k:["Dochovaný kus, model podle fotografie muzea. Boky a záda doplnil generativní model.","A surviving piece, modelled after the museum’s photograph. A generative model added the sides and the back.","Erhaltenes Stück, nach der Fotografie des Museums modelliert. Seiten und Rücken ergänzte ein generatives Modell."],o:["Tvar odečtený z fotografie z roku 1863.","Shape read from the photograph of 1863.","Form nach der Fotografie von 1863."],a:["Tvar odečtený ze starých vyobrazení.","Shape read from old pictures.","Form nach alten Abbildungen."],h:["Podoba je domněnka.","Its look is conjecture.","Das Aussehen ist eine Vermutung."],s:["Kdo tu stál, je doložené. Podobu vytvořil generativní model.","Who stood here is documented. The look was created by a generative model.","Wer hier stand, ist belegt. Das Aussehen schuf ein generatives Modell."],p:["Postavu dokládají vyobrazení. Podobu vytvořil generativní model.","The figure is known from pictures. The look was created by a generative model.","Die Figur ist durch Abbildungen belegt. Das Aussehen schuf ein generatives Modell."],m:["Námět je doložený. Provedení vytvořil generativní model.","The subject is documented. The execution is by a generative model.","Das Thema ist belegt. Die Ausführung schuf ein generatives Modell."],n:["Dnešní doplněk, bez opory v pramenech.","A present-day addition without support in the sources.","Heutige Ergänzung ohne Grundlage in den Quellen."],t:["Stav z 60. let 19. století podle fotografií. Jak tato část vypadala v době tohoto orloje, není ověřené.","The state of the 1860s after photographs. How this part looked in the time of this clock is not certain.","Zustand der 1860er Jahre nach Fotografien. Wie dieser Teil zur Zeit dieser Uhr aussah, ist nicht gesichert."]};var wl=[[/^sd_dno/,"podlaha"],[/^sd_rad_cifernik/,"veznihodiny"],[/^sd_rad_(vezicka|zvonicka|helma|krajka|ochoz|okno_veze|chrlic)/,"vez"],[/^sd_rad_(kram|napis|pilir|bok_kramu|okenice|poprsen|terasa|orel)/,"kram"],[/^sd_rad_(okno|okenka|sklo|vikyr)/,"okno"],[/^sd_rad_(tasky|hreben|uzlabi|vetrak|bedneni|podbiti|zlab)/,"strecha"],[/^sd_rad_/,"radnice"],[/^sd_(stit|svitek|fronton|jehlan|podstavec_|koule_|vaza|krytina_f|lem_stitu|lista_stitu|pas_stitu|pata_stitu|oval_stitu|rimsa_frontonu|telo_rimsy_stitu)/,"stitu"],[/^sd_/,"portal"]],Nx=[[/^mriz_/,"mriz"],...wl,[/^ciselnik_ctvrti/,"ctvrti"],[/^ciselnik_hodiny/,"hodiny"],[/^ciselnik_(udery|vteriny)/,"treti"],[/^rucka_hodin/,"r_hodin"],[/^rucka_ctvrti/,"r_ctvrti"],[/^rucka_(uderu|vterin)|^rucka_naboj_1/,"r_treti"],[/^regenti/,"regenti"],[/^kotouc_dne/,"den"],[/^prsten_/,"prsten"],[/^deska_s_mapou/,"mapa"],[/^pole_stred/,"pole"],[/^rete_(kostra|zaplata|pasek|podlozky|nyty_zezadu)/,"kostra"],[/^rete/,"rete"],[/^rucka_slunecni|^slunce_/,"r_slunce"],[/^mesic_koule/,"mkoule"],[/^rucka_mesicni_(kolo|hridel|pouzdro|deska|kryt_kola)/,"prevod"],[/^rucka_mesicni/,"r_mesic"],[/^naboj_rucek/,"naboj"],[/^kalendar_kruh|^kalendar_ruzice/,"kalendar"],[/^kalendar_/,"kalram"],[/^ukazatel/,"ukazatel"],[/^napis_na_soklu|^ram_napisu/,"napis"],[/^sokl/,"sokl"],[/^andel_/,"andel"],[/^kladivko/,"kladivko"],[/^zvonek/,"zvonek"],[/^oblacek/,"oblacek"],[/^portret/,"portret"],[/^rok_/,"rok"],[/^mesic_kryt/,"kryt"],[/^mesic_tvar/,"lunatvar"],[/^mesic_(kotouc|hvezdy|kolo|naboj|osa|otvor)/,"luna"],[/^mesic_/,"mesram"],[/^busta_Augustus/,"augustus"],[/^busta_Caesar/,"caesar"],[/^busta_podstavec/,"baldachyn"],[/^malba_stena_L/,"stena_L"],[/^malba_stena_P/,"stena_P"],[/^malba_zaklenku_L/,"zaklenek_L"],[/^malba_zaklenku_P/,"zaklenek_P"],[/^malba_vrchol/,"vrchol"],[/^malba_luneta/,"luneta"],[/^malba_dole_L/,"dole_L"],[/^malba_dole_P/,"dole_P"],[/^malba_panel|^ram_panelu/,"panel"],[/^malba_pilire|^medailon_pilire/,"pilire"],[/^tabule_verse/,"verse"],[/^napis_inventores/,"inventores"],[/^svaty_vaclav/,"vaclav"],[/^svaty_jiri|^drak/,"jiri"],[/^dva_kralove|^kral_\d/,"kralove"],[/^utek|^josef/,"utek"],[/^madona/,"madona"],[/^muz_s_ruzencem/,"ruzenec"],[/^muz_s_kladivem/,"kladivo"],[/^trubac/,"trubac"],[/^muz_s_provazem|^provaz/,"provaz"],[/^cimbal/,"cimbal"],[/^adam|^eva/,"adam"],[/^strom_s_hadem/,"strom"],[/^stromek_stredni/,"stromek"],[/^zvire_/,"zvirata"],[/^kral_[abc]|^velbloud|^pohunek/,"kralove"],[/^hvezda/,"hvezda"],[/^mestan_strelec/,"strelec"],[/^lancknecht_L|^palice_L/,"lancknecht"],[/^lancknecht_P|^palice_P/,"lancknecht2"],[/^baldachyn|^trasen_baldachyn/,"baldachyn"],[/^sloupek_(toceny|pata|hlavice)/,"toceny"],[/^sloupek_s_koulemi/,"koule"],[/^konzola_[LP]|^rimsa_konzoly/,"konzola"],[/dvirka|dvere/,"dvirka"],[/^(ram_|lista_[LPs]|linka|pole_|spara|koliky|zaves|vypln_vedle)/,"ram"],[/^(galerie|balustrada|kuzelka|hreben|trasen|krajka|spary|police|lista_pod|oblouky_pod|rimsa_pod|tmavy)/,"galerie"],[/^zvonkohra_pozadi|^stredni_vlys/,"zvonkohra"],[/^(patro_|nahore_|vyklenek_|horni_stena|atika|rimsa_horni)/,"patro"],[/^(osteni|rimsa_osteni|lizena)/,"vyklenek"],[/^zadni_stena/,"zadni"],[/^podlaha/,"podlaha"],[/^namesti/,"namesti"]],Hn={ctvrti:["o",["Ciferník čtvrtí","Ručka ho oběhne jednou za hodinu, ukazuje tedy čtvrti a minuty."],["Dial of the quarters","Its hand goes round once an hour and so shows the quarters and minutes."],["Zifferblatt der Viertelstunden","Der Zeiger umläuft es einmal in der Stunde und zeigt so Viertel und Minuten."]],r_ctvrti:["d",["Ručka čtvrtí","Oběhne ciferník za hodinu. Který z dochovaných kusů patřil na který ciferník, je domněnka."],["Quarter hand","It goes round in an hour. Which surviving hand belonged to which dial is conjecture."],["Viertelstundenzeiger","Er umläuft das Zifferblatt in einer Stunde. Welcher erhaltene Zeiger zu welchem Zifferblatt gehörte, ist eine Vermutung."]],hodiny:["o",["Hodinový ciferník","Dělí se na dvanáct hodin, ručka ho oběhne dvakrát za den."],["Hour dial","It is divided into twelve hours; the hand goes round twice a day."],["Stundenzifferblatt","Es ist in zwölf Stunden geteilt, der Zeiger umläuft es zweimal am Tag."]],r_hodin:["d",["Hodinová ručka","Oběhne ciferník za dvanáct hodin. Který z dochovaných kusů patřil na který ciferník, je domněnka."],["Hour hand","It goes round in twelve hours. Which surviving hand belonged to which dial is conjecture."],["Stundenzeiger","Er umläuft das Zifferblatt in zwölf Stunden. Welcher erhaltene Zeiger zu welchem Zifferblatt gehörte, ist eine Vermutung."]],treti1747:["a",["Ciferník počtu úderů","Ukazoval, kolik hodin naposledy odbilo. Číslice jsou rozestavěné nerovnoměrně jako zářezy na počítacím kole."],["Dial of the strokes","It showed how many hours had last been struck. The numerals are spaced unevenly, like the notches of a count wheel."],["Zifferblatt der Schläge","Es zeigte, wie viele Stunden zuletzt geschlagen wurden. Die Ziffern stehen ungleich weit voneinander, wie die Einschnitte einer Schlossscheibe."]],r_treti1747:["h",["Ručka počtu úderů","Hodinu stojí na číslici a s dalším bitím bleskově přeskočí na následující. Skok popisuje text z roku 1746."],["Hand of the strokes","It stands on a numeral for an hour and jumps to the next one in a flash when the clock strikes. The jump is described in a text of 1746."],["Zeiger der Schläge","Er steht eine Stunde auf einer Ziffer und springt beim nächsten Schlagen blitzschnell weiter. Den Sprung beschreibt ein Text von 1746."]],treti1811:["o",["Sekundový ciferník","Zavedl ho Briegel při opravě roku 1810 až 1811 místo ciferníku počtu úderů."],["Seconds dial","Briegel introduced it during the repair of 1810–1811 in place of the dial of the strokes."],["Sekundenzifferblatt","Briegel führte es bei der Reparatur von 1810–1811 anstelle des Zifferblatts der Schläge ein."]],r_treti1811:["o",["Sekundová ručka","Oběhne ciferník za minutu. Nedochovala se, model má jehlu z fotografie."],["Seconds hand","It goes round in a minute. It has not survived; the model has the needle seen on the photograph."],["Sekundenzeiger","Er umläuft das Zifferblatt in einer Minute. Er ist nicht erhalten, das Modell zeigt die Nadel der Fotografie."]],regenti1747:["a",["Vládci dnů a planetních hodin","V okénku stál vládce dne, půlkruh udával, která planeta vládne které hodině. Znamení jsou podle akvarelu z roku 1805, jejich pořadí je domněnka. Ručka doložená není, proto se půlkruh nehýbe."],["Rulers of the days and planetary hours","The window showed the ruler of the day, the half circle which planet ruled which hour. The signs follow a watercolour of 1805, their order is conjecture. No hand is documented, so the half circle does not move."],["Regenten der Tage und Planetenstunden","Im Fenster stand der Tagesregent, der Halbkreis gab an, welcher Planet welche Stunde regiert. Die Zeichen folgen einem Aquarell von 1805, ihre Reihenfolge ist eine Vermutung. Ein Zeiger ist nicht belegt, daher bewegt sich der Halbkreis nicht."]],regenti1811:["o",["Vládci dnů","Zjednodušený ciferník po Briegelově opravě: devět polí se znameními sedmi planet. Jak se na něm četlo, prameny nepíšou, proto stojí. Písmo nápisu je kreslené nově."],["Rulers of the days","The simplified dial after Briegel’s repair: nine fields with the signs of the seven planets. The sources do not say how it was read, so it stands still. The lettering is newly drawn."],["Tagesregenten","Das vereinfachte Zifferblatt nach Briegels Reparatur: neun Felder mit den Zeichen der sieben Planeten. Wie man es las, sagen die Quellen nicht, daher steht es still. Die Schrift ist neu gezeichnet."]],den:["m",["Vládce dne","Kotouč se sedmi obrazy se každý den pootočí o sedminu: v neděli Slunce, pak Měsíc, Mars, Merkur, Jupiter, Venuše a v sobotu Saturn."],["Ruler of the day","The disc with seven pictures turns by one seventh every day: the Sun on Sunday, then the Moon, Mars, Mercury, Jupiter, Venus, and Saturn on Saturday."],["Tagesregent","Die Scheibe mit sieben Bildern dreht sich täglich um ein Siebentel: am Sonntag die Sonne, dann Mond, Mars, Merkur, Jupiter, Venus und am Samstag Saturn."]],prsten:["o",["Prstenec 24 hodin","Konec sluneční ručky na něm ukazuje hodinu dne i noci."],["Ring of 24 hours","The end of the Sun hand shows the hour of day and night on it."],["Ring der 24 Stunden","Das Ende des Sonnenzeigers zeigt darauf die Stunde von Tag und Nacht."]],mapa:["h",["Deska astrolábu s mapou Země","Nehybná deska pod sítí s mapou Země a čarami pro šířku Olomouce. Kotouče astrolábu navrhl roku 1574 Paul Fabricius."],["Plate of the astrolabe with a map of the Earth","The fixed plate under the net, with a map of the Earth and lines for the latitude of Olomouc. The discs of the astrolabe were designed by Paul Fabricius in 1574."],["Astrolabscheibe mit Erdkarte","Die feste Scheibe unter dem Netz mit einer Erdkarte und Linien für die Breite von Olmütz. Die Scheiben des Astrolabiums entwarf Paul Fabricius 1574."]],rete:["d",["Rete, síť hvězd","Ukazuje polohu zvěrokruhu a jasných hvězd nad Olomoucí, otočí se jednou za hvězdný den. Měděná síť z roku 1574 se dochovala."],["Rete, the net of stars","It shows the position of the zodiac and the bright stars over Olomouc and turns once in a sidereal day. The copper net of 1574 has survived."],["Rete, das Sternennetz","Es zeigt die Stellung von Tierkreis und hellen Sternen über Olmütz und dreht sich einmal am Sterntag. Das kupferne Netz von 1574 ist erhalten."]],r_slunce:["d",["Sluneční ručka","Oběhne za den, ukazuje hodinu a polohu Slunce ve zvěrokruhu. Ručka je z černého železa, zlacené je jen Slunce. Jeho poškozená místa jsou doplněná, hloubka reliéfu je odhad."],["Sun hand","It goes round in a day and shows the hour and the place of the Sun in the zodiac. The hand is of black iron, only the Sun is gilded. Its damaged parts are made good, and the depth of the relief is an estimate."],["Sonnenzeiger","Er läuft an einem Tag um und zeigt die Stunde und den Ort der Sonne im Tierkreis. Der Zeiger ist aus schwarzem Eisen, nur die Sonne ist vergoldet. Ihre beschädigten Stellen sind ergänzt, die Tiefe des Reliefs ist geschätzt."]],r_mesic:["d",["Měsíční ručka","Ukazuje polohu Měsíce, za Sluncem se denně opozdí asi o 50 minut. Je z černého železa, původní povrch ramene neznáme."],["Moon hand","It shows the place of the Moon and falls behind the Sun by some 50 minutes a day. It is of black iron; the original surface of the arm is not known."],["Mondzeiger","Er zeigt den Ort des Mondes und bleibt täglich etwa 50 Minuten hinter der Sonne zurück. Er ist aus schwarzem Eisen, die ursprüngliche Oberfläche des Arms kennen wir nicht."]],mkoule:["d",["Měsíční koule","Ukazuje fázi: o úplňku je vpředu zlacená polovina s tváří, o novu černá s hvězdami. Otáčí se kolem ručky, jednou od novu k novu. Hůř dochovaná polovina tváře je doplněná souměrně. Hloubka reliéfu je odhad, počet hvězd domněnka."],["Moon ball","It shows the phase: at full Moon the gilded half with the face is in front, at new Moon the black one with stars. It turns about the hand once from new Moon to new Moon. The less well preserved half of the face is completed by symmetry. The depth of the relief is an estimate, the number of stars conjecture."],["Mondkugel","Sie zeigt die Phase: Bei Vollmond steht die vergoldete Hälfte mit dem Gesicht vorn, bei Neumond die schwarze mit Sternen. Sie dreht sich um den Zeiger, einmal von Neumond zu Neumond. Die schlechter erhaltene Hälfte des Gesichts ist symmetrisch ergänzt. Die Tiefe des Reliefs ist geschätzt, die Zahl der Sterne eine Vermutung."]],prevod:["d",["Převod měsíční koule","V pouzdře je kolo se 30 zuby. Odvaluje se po 30 kolíčcích sluneční ručky a hřídelí otáčí koulí. Hloubky dílů jsou domněnka."],["Gear of the Moon ball","In the case is a wheel of 30 teeth. It rolls on the 30 pins of the Sun hand and turns the ball by a shaft. The depths of the parts are conjecture."],["Getriebe der Mondkugel","Im Gehäuse sitzt ein Rad mit 30 Zähnen. Es rollt auf den 30 Stiften des Sonnenzeigers ab und dreht über eine Welle die Kugel. Die Tiefen der Teile sind eine Vermutung."]],kostra:["d",["Kostra rete","Železná obruč s rameny drží čtyři díly sítě pohromadě. Zepředu prosvítá jen u středu a ve dvou okénkách zvířetníku."],["Frame of the rete","An iron hoop with arms holds the four parts of the net together. From the front it shows only near the centre and in two openings of the zodiac."],["Gerüst der Rete","Ein Eisenreif mit Armen hält die vier Teile des Netzes zusammen. Von vorn sieht man ihn nur nahe der Mitte und in zwei Öffnungen des Tierkreises."]],naboj:["h",["Osa ručiček","Na trubce sedí síť hvězd, na ose uvnitř se otáčejí ručky Slunce a Měsíce."],["Axis of the hands","The net of stars sits on a tube; the hands of the Sun and the Moon turn on the axis inside."],["Achse der Zeiger","Auf einem Rohr sitzt das Sternennetz, auf der Achse darin drehen sich Sonnen- und Mondzeiger."]],pole1747:["a",["Střední pole","Malovaná deska kolem astrolábu."],["Central field","The painted board around the astrolabe."],["Mittelfeld","Die bemalte Tafel um das Astrolabium."]],pole1811:["a",["Střední pole s větry","Malovaná deska kolem astrolábu, v rozích čtyři větry. Jejich hlavy vytvořil generativní model podle dobových map."],["Central field with the winds","The painted board around the astrolabe with four winds in the corners. Their heads were made by a generative model after maps of the period."],["Mittelfeld mit den Winden","Die bemalte Tafel um das Astrolabium mit vier Winden in den Ecken. Ihre Köpfe schuf ein generatives Modell nach Karten der Zeit."]],kalendar:["d",["Kalendářní kotouč","Dřevěný kotouč se dny, svátky a stoletou tabulkou od roku 1746 se otočí jednou za rok. Den ukazuje okřídlená postava vlevo."],["Calendar disc","The wooden disc with days, feasts and a hundred-year table from 1746 turns once a year. The winged figure on the left points to the day."],["Kalenderscheibe","Die Holzscheibe mit Tagen, Festen und einer hundertjährigen Tafel ab 1746 dreht sich einmal im Jahr. Den Tag zeigt die geflügelte Figur links."]],kalram:["o",["Rám kalendáře","Pevná deska a obruč kolem otočného kotouče."],["Frame of the calendar","The fixed board and hoop around the turning disc."],["Rahmen des Kalenders","Feste Tafel und Reif um die drehbare Scheibe."]],ukazatel:["p",["Ukazatel kalendáře","Okřídlená postava ukazuje na kotouči dnešní den. Popis z roku 1746 ji nazývá andělem, kresba z roku 1832 má dvě tváře jako Janus."],["Calendar pointer","The winged figure points to the day on the disc. The description of 1746 calls it an angel; a drawing of 1832 gives it two faces, like Janus."],["Kalenderweiser","Die geflügelte Figur zeigt auf der Scheibe den Tag. Die Beschreibung von 1746 nennt sie einen Engel, eine Zeichnung von 1832 gibt ihr zwei Gesichter wie Janus."]],napis:["h",["Nápis na soklu","Znění je z pramenů, písmo a rozvržení jsou kreslené nově."],["Inscription on the plinth","The wording comes from the sources; the lettering and layout are newly drawn."],["Inschrift am Sockel","Der Wortlaut stammt aus den Quellen, Schrift und Aufteilung sind neu gezeichnet."]],mriz:["o",["Mříž před výklenkem","Svislé tyče s hroty a jedním příčníkem. Jestli byla v této době stejná, nevíme."],["Railing in front of the niche","Upright bars with spear points and one cross rail. Whether it was the same at this time is not known."],["Gitter vor der Nische","Senkrechte Stäbe mit Spitzen und einer Querstange. Ob es damals gleich aussah, wissen wir nicht."]],sokl:["o",["Sokl","Nese kalendář a celou dřevěnou stěnu orloje."],["Plinth","It carries the calendar and the whole wooden front of the clock."],["Sockel","Er trägt den Kalender und die ganze hölzerne Schauwand."]],andel:["k",["Anděl zvonkohry","Jeden ze šestnácti řezaných andělů. Když hrála zvonkohra, zvedali kladívka a zdálo se, že hrají oni. Táhlo k paži je v modelu, pohyb ne. Místo na líci je u většiny andělů domněnka."],["Angel of the carillon","One of sixteen carved angels. While the carillon played they moved their mallets and seemed to be the players. The model has the pull of the arm but not the movement. For most angels the place on the front is conjecture."],["Engel des Glockenspiels","Einer von sechzehn geschnitzten Engeln. Spielte das Glockenspiel, bewegten sie ihre Hämmer und schienen selbst zu spielen. Der Zug am Arm ist im Modell, die Bewegung nicht. Bei den meisten Engeln ist der Platz eine Vermutung."]],kladivko:["k",["Kladívko anděla","Železné kladívko, kterým anděl naoko bil na zvonek."],["The angel’s mallet","The iron mallet with which the angel made as if to strike the bell."],["Hammer des Engels","Der eiserne Hammer, mit dem der Engel zum Schein auf die Glocke schlug."]],zvonek1747:["o",["Zvonek u anděla","Podle popisů jen dřevěná miska. Melodii hrálo šestnáct skutečných zvonků, které byly schované za stěnou."],["Bell beside an angel","According to the descriptions only a wooden bowl. The melody was played by sixteen real bells hidden behind the wall."],["Glocke beim Engel","Nach den Beschreibungen nur eine hölzerne Schale. Die Melodie spielten sechzehn echte Glocken, die hinter der Wand verborgen waren."]],zvonek1811:["o",["Zvonek u anděla","Podle popisů jen dřevěná miska. Melodii hrály skutečné zvonky schované za stěnou, při Briegelově opravě jich přibylo jedenáct nových."],["Bell beside an angel","According to the descriptions only a wooden bowl. The melody was played by real bells hidden behind the wall; eleven new ones came with Briegel’s repair."],["Glocke beim Engel","Nach den Beschreibungen nur eine hölzerne Schale. Die Melodie spielten echte Glocken hinter der Wand, bei Briegels Reparatur kamen elf neue hinzu."]],oblacek:["k",["Obláček","Řezaný oblak, který patřil k andělům zvonkohry. Jeho místo na líci je domněnka."],["Small cloud","A carved cloud belonging to the angels of the carillon. Its place on the front is conjecture."],["Wölkchen","Eine geschnitzte Wolke, die zu den Engeln des Glockenspiels gehörte. Ihr Platz ist eine Vermutung."]],zvonkohra:["o",["Pole zvonkohry","Stěna, před kterou visí andělé se zvonky."],["Field of the carillon","The wall before which the angels and their bells hang."],["Feld des Glockenspiels","Die Wand, vor der die Engel mit ihren Glocken hängen."]],vaclav:["s",["Svatý Václav","Podle popisu z roku 1746 otáčel hlavou s každým kyvem kyvadla. Převod popsaný není, proto v modelu stojí."],["Saint Wenceslas","According to the description of 1746 he turned his head with every swing of the pendulum. The linkage is not described, so he stands still in the model."],["Heiliger Wenzel","Nach der Beschreibung von 1746 drehte er den Kopf mit jedem Schwung des Pendels. Die Übertragung ist nicht beschrieben, daher steht er im Modell still."]],jiri:["s",["Svatý Jiří s drakem","Zápas svatého Jiří s drakem stál nad svatým Václavem. Z barokního kusu známe jen námět a barvy, tvar je volně převzatý z řezby Bernharda Hoetgera z roku 1898."],["Saint George and the dragon","The fight of Saint George with the dragon stood above Saint Wenceslas. Of the Baroque piece only the subject and the colours are known; the shape is freely adapted from a carving by Bernhard Hoetger of 1898."],["Heiliger Georg mit dem Drachen","Der Kampf des heiligen Georg mit dem Drachen stand über dem heiligen Wenzel. Vom barocken Stück kennen wir nur Thema und Farben, die Form ist frei nach einer Schnitzerei von Bernhard Hoetger aus dem Jahr 1898."]],kralove1747:["s",["Tři králové","Skupina vyjížděla, když hrály varhany. Jak byla poháněná, prameny nepíšou, proto v modelu stojí."],["The Three Kings","The group came out while the organ played. The sources do not say how it was driven, so it stands still in the model."],["Die Heiligen Drei Könige","Die Gruppe erschien, während die Orgel spielte. Wie sie angetrieben wurde, sagen die Quellen nicht, daher steht sie im Modell still."]],utek:["s",["Útěk do Egypta","Marie na oslu a Josef, skupina nad Třemi králi. Vyjížděla, když hrály varhany."],["Flight into Egypt","Mary on the donkey and Joseph, the group above the Three Kings. It came out while the organ played."],["Flucht nach Ägypten","Maria auf dem Esel und Josef, die Gruppe über den Drei Königen. Sie erschien, während die Orgel spielte."]],madona1747:["p",["Trůnící Madona","Je jen na akvarelu z roku 1805, popis z roku 1746 ji nejmenuje."],["Enthroned Madonna","She appears only on the watercolour of 1805; the description of 1746 does not name her."],["Thronende Madonna","Sie ist nur auf dem Aquarell von 1805 zu sehen, die Beschreibung von 1746 nennt sie nicht."]],ruzenec:["s",["Muž s růžencem","Na dvanácti zrnech odpočítával hodiny a zvedal ukazovák."],["Man with a rosary","He counted the hours on twelve beads and raised his forefinger."],["Mann mit dem Rosenkranz","Er zählte die Stunden an zwölf Perlen und hob den Zeigefinger."]],kladivo:["s",["Muž s kladivem","Odbíjel hodiny."],["Man with a hammer","He struck the hours."],["Mann mit dem Hammer","Er schlug die Stunden."]],provaz:["s",["Muž s provazem","Zvonil na hodinový zvonek."],["Man with a rope","He rang the hour bell."],["Mann mit dem Seil","Er läutete die Stundenglocke."]],trubac:["s",["Trubač","Podle popisu troubil melodii."],["Trumpeter","According to the description he blew a tune."],["Trompeter","Nach der Beschreibung blies er eine Melodie."]],cimbal:["o",["Cimbál","Zvonek, na který bily horní figury."],["Bell","The bell struck by the upper figures."],["Glocke","Die Glocke, die von den oberen Figuren angeschlagen wurde."]],adam:["s",["Adam a Eva","Nové figury z roku 1811, stály pod rajským stromem. Oděv z listí je volba modelu."],["Adam and Eve","New figures of 1811 standing under the tree of Paradise. The clothing of leaves is a choice of the model."],["Adam und Eva","Neue Figuren von 1811 unter dem Paradiesbaum. Die Kleidung aus Laub ist eine Wahl des Modells."]],strom:["o",["Rajský strom s hadem","Podle zprávy z roku 1813 se had na stromě ovíjel s každou sekundou. Jak to stroj dělal, nevíme, proto se v modelu nehýbe."],["Tree of Paradise with the snake","According to a report of 1813 the snake wound round the tree with every second. We do not know how the movement did it, so it stays still in the model."],["Paradiesbaum mit der Schlange","Nach einem Bericht von 1813 wand sich die Schlange mit jeder Sekunde um den Baum. Wie das Werk das tat, wissen wir nicht, daher ruht sie im Modell."]],stromek:["o",["Stromek","Zeleň v prostřední nice, je vidět na fotografii."],["Small tree","Greenery in the middle niche, seen on the photograph."],["Bäumchen","Grün in der mittleren Nische, auf der Fotografie zu sehen."]],zvirata:["s",["Zvířata v ráji","Zpráva z roku 1813 jmenuje mimo jiné slona, lva, jelena a jednorožce."],["Animals in Paradise","The report of 1813 names an elephant, a lion, a stag and a unicorn, among others."],["Tiere im Paradies","Der Bericht von 1813 nennt unter anderem Elefant, Löwe, Hirsch und Einhorn."]],kralove1811:["s",["Tři králové s průvodem","Přicházeli se poklonit dítěti. Kolik postav průvod měl a kudy šel, prameny nepíšou, proto v modelu stojí."],["The Three Kings and their train","They came to worship the Child. The sources do not say how many figures there were or where they passed, so they stand still in the model."],["Die Heiligen Drei Könige mit Gefolge","Sie kamen, um das Kind anzubeten. Wie viele Figuren es waren und wo sie gingen, sagen die Quellen nicht, daher stehen sie im Modell still."]],madona1811:["p",["Madona s dítětem","Sedící žena s dítětem je na fotografii z roku 1863. Že jde o Madonu, je výklad."],["Madonna and Child","A seated woman with a child is on the photograph of 1863. That she is the Madonna is an interpretation."],["Madonna mit Kind","Eine sitzende Frau mit Kind ist auf der Fotografie von 1863 zu sehen. Dass es die Madonna ist, ist eine Deutung."]],hvezda:["h",["Hvězda","Hvězda nad průvodem Tří králů."],["Star","The star above the train of the Three Kings."],["Stern","Der Stern über dem Zug der Heiligen Drei Könige."]],strelec:["s",["Olomoucký měšťan","Podle zprávy z roku 1813 pochodovali nahoře ozbrojení měšťané. Místo i pohyb jsou domněnka, proto v modelu stojí."],["A burgher of Olomouc","According to the report of 1813 armed burghers marched at the top. The place and the movement are conjecture, so he stands still in the model."],["Olmützer Bürger","Nach dem Bericht von 1813 marschierten oben bewaffnete Bürger. Platz und Bewegung sind eine Vermutung, daher steht er im Modell still."]],lancknecht:["k",["Lancknecht","Figurka, která odbíjela čas na cimbál nad sebou. Kladivo v ruce je domněnka."],["Lansquenet","A figure that struck the time on the bell above. The hammer in his hand is conjecture."],["Landsknecht","Eine Figur, die die Zeit an der Glocke darüber schlug. Der Hammer in der Hand ist eine Vermutung."]],lancknecht2:["h",["Druhý lancknecht","Na fotografii z roku 1863 stojí dva, dochoval se jeden. Tento je jeho zrcadlová kopie."],["Second lansquenet","There are two on the photograph of 1863, one has survived. This is its mirror copy."],["Zweiter Landsknecht","Auf der Fotografie von 1863 stehen zwei, erhalten ist einer. Dieser ist seine gespiegelte Kopie."]],portret1747:["m",["Marie Terezie","Portrét panovnice, za které se orloj roku 1746 přestavěl."],["Maria Theresa","Portrait of the sovereign under whom the clock was rebuilt in 1746."],["Maria Theresia","Bildnis der Herrscherin, unter der die Uhr 1746 umgebaut wurde."]],portret1811:["m",["Císař František I.","Portrét nahradil roku 1811 Marii Terezii."],["Emperor Francis I","In 1811 this portrait replaced that of Maria Theresa."],["Kaiser Franz I.","Das Bildnis ersetzte 1811 jenes Maria Theresias."]],rok:["d",["Letopočet 1746","Rok tereziánské přestavby."],["The year 1746","The year of the rebuilding under Maria Theresa."],["Jahreszahl 1746","Das Jahr des Umbaus unter Maria Theresia."]],luna:["d",["Měsíční okno","Za krytem se otáčí kotouč se dvěma tvářemi Měsíce a ukazuje jeho fázi. Celou otočku udělá za dvě lunace. Kotouč i jeho kolo o 235 zubech se dochovaly."],["Moon window","Behind the cover a disc with two faces of the Moon turns and shows its phase. A full turn takes two lunations. The disc and its wheel of 235 teeth have survived."],["Mondfenster","Hinter der Blende dreht sich eine Scheibe mit zwei Mondgesichtern und zeigt die Phase. Eine volle Umdrehung dauert zwei Mondumläufe. Die Scheibe und ihr Rad mit 235 Zähnen sind erhalten."]],lunatvar:["d",["Tvář Měsíce","Kotouč nese dvě různé tváře, v okně se střídají po jedné lunaci. Rysy jsou odměřené na fotografiích rubu. Že líc vypadal stejně a která tvář byla v daný den vidět, je domněnka."],["Face of the Moon","The disc carries two different faces, which take turns in the window from one lunation to the next. The features are measured on photographs of the back. That the front looked the same, and which face was seen on a given day, is conjecture."],["Mondgesicht","Die Scheibe trägt zwei verschiedene Gesichter, die sich im Fenster von einem Mondumlauf zum nächsten abwechseln. Die Züge sind auf Fotografien der Rückseite gemessen. Dass die Vorderseite gleich aussah und welches Gesicht an einem bestimmten Tag zu sehen war, ist eine Vermutung."]],kryt:["m",["Kryt měsíčního okna s Lunou","Oblouky krytu zakrývají přibývající a ubývající Měsíc. Kryt se nedochoval, tvar je podle akvarelu z roku 1805, kresby z roku 1832 a fotografie z roku 1863. Olejomalba podle Handkeho je dohad: dřevěné části orloje roku 1746 přemaloval olejem, Lunu ale nejmenuje. Na předlohách je Luna polonahá a kotouče za ní jsou světlé a leží o něco níž. Látka přes prsa, tmavá barva kotoučů a jejich poloha jsou domněnka."],["Cover of the Moon window with Luna","The curves of the cover hide the waxing and waning Moon. The cover has not survived; its shape follows a watercolour of 1805, a drawing of 1832 and a photograph of 1863. The oil painting after Handke is a guess: in 1746 he repainted the wooden parts of the clock in oil, but he does not mention Luna. In the originals Luna is half-naked, and the discs behind her are light and sit slightly lower. The cloth across her breast, the dark colour of the discs and their position are conjecture."],["Blende des Mondfensters mit Luna","Die Bögen der Blende verdecken den zu- und abnehmenden Mond. Die Blende ist nicht erhalten, ihre Form folgt einem Aquarell von 1805, einer Zeichnung von 1832 und einer Fotografie von 1863. Das Ölbild nach Handke ist eine Annahme: Er übermalte 1746 die hölzernen Teile der Uhr mit Öl, nennt Luna aber nicht. In den Vorlagen ist Luna halb nackt, die Scheiben hinter ihr sind hell und liegen etwas tiefer. Das Tuch über der Brust, die dunkle Farbe der Scheiben und ihre Lage sind Vermutung."]],mesram:["o",["Rám měsíčního okna","Oblouk s ostěním kolem kotouče Měsíce."],["Frame of the Moon window","The arch and reveal around the disc of the Moon."],["Rahmen des Mondfensters","Bogen und Laibung um die Mondscheibe."]],augustus:["k",["Císař Augustus","Busta na levém baldachýnu. Špička nosu je v modelu doplněná, dnes je uražená."],["Emperor Augustus","The bust on the left canopy. The tip of the nose, now broken off, is restored in the model."],["Kaiser Augustus","Die Büste auf dem linken Baldachin. Die heute abgeschlagene Nasenspitze ist im Modell ergänzt."]],caesar:["k",["Julius Caesar","Busta na pravém baldachýnu."],["Julius Caesar","The bust on the right canopy."],["Julius Caesar","Die Büste auf dem rechten Baldachin."]],stena_L:["m",["Levá stěna: Svobodná umění","Shora Gramatika, Aritmetika, Mechanika a Astronomie. Malby Jana Kryštofa Handkeho z roku 1746 se nedochovaly, model vychází z jeho barevných skic. Děti u Mechaniky mají proti skice kolem boků látku."],["Left wall: the Liberal Arts","From the top Grammar, Arithmetic, Mechanics and Astronomy. Jan Kryštof Handke’s paintings of 1746 have not survived; the model follows his coloured sketches. Unlike in the sketch, the children beside Mechanics wear loincloths."],["Linke Wand: die Freien Künste","Von oben Grammatik, Arithmetik, Mechanik und Astronomie. Jan Kryštof Handkes Malereien von 1746 sind nicht erhalten, das Modell folgt seinen farbigen Skizzen. Anders als in der Skizze tragen die Kinder bei der Mechanik ein Tuch um die Hüften."]],stena_P:["m",["Pravá stěna: Svobodná umění","Shora Dialektika, Hudba, Geometrie a Píle. Malby Jana Kryštofa Handkeho z roku 1746 se nedochovaly, model vychází z jeho barevných skic. Děti u Hudby mají proti skice kolem boků látku."],["Right wall: the Liberal Arts","From the top Dialectic, Music, Geometry and Diligence. Jan Kryštof Handke’s paintings of 1746 have not survived; the model follows his coloured sketches. Unlike in the sketch, the children beside Music wear loincloths."],["Rechte Wand: die Freien Künste","Von oben Dialektik, Musik, Geometrie und Fleiß. Jan Kryštof Handkes Malereien von 1746 sind nicht erhalten, das Modell folgt seinen farbigen Skizzen. Anders als in der Skizze tragen die Kinder bei der Musik ein Tuch um die Hüften."]],zaklenek_L:["m",["Matematik","Malba v náběhu klenby podle Handkeho skici. Místo je domněnka."],["Mathematician","Painting at the springing of the vault after Handke’s sketch. The place is conjecture."],["Mathematiker","Malerei am Gewölbeansatz nach Handkes Skizze. Der Platz ist eine Vermutung."]],zaklenek_P:["m",["Astronom","Malba v náběhu klenby podle Handkeho skici. Místo je domněnka."],["Astronomer","Painting at the springing of the vault after Handke’s sketch. The place is conjecture."],["Astronom","Malerei am Gewölbeansatz nach Handkes Skizze. Der Platz ist eine Vermutung."]],vrchol:["m",["Vrchol klenby","Apollo, Múza a Pegas."],["Crown of the vault","Apollo, a Muse and Pegasus."],["Gewölbescheitel","Apollo, eine Muse und Pegasus."]],luneta:["m",["Lunetová malba","Hvězdáři nad měsíčním oknem."],["Painting in the lunette","Astronomers above the Moon window."],["Lünettenbild","Sternkundige über dem Mondfenster."]],dole_L1747:["m",["Malíř","Postava vlevo dole vedle kalendáře."],["Painter","The figure at the lower left beside the calendar."],["Maler","Die Figur links unten neben dem Kalender."]],dole_L1811:["m",["Johann Martin Briegel","Hodinář, který orloj v letech 1810 až 1811 opravil. Skutečnou tvář neznáme."],["Johann Martin Briegel","The clockmaker who repaired the clock in 1810–1811. His real face is unknown."],["Johann Martin Briegel","Der Uhrmacher, der die Uhr 1810–1811 reparierte. Sein wirkliches Gesicht kennen wir nicht."]],dole_P:["m",["Hodinář Hans Pohl","V 70. letech 16. století postavil nový stroj orloje. Skutečnou tvář neznáme."],["The clockmaker Hans Pohl","He built a new movement for the clock in the 1570s. His real face is unknown."],["Der Uhrmacher Hans Pohl","Er baute in den 1570er Jahren ein neues Uhrwerk. Sein wirkliches Gesicht kennen wir nicht."]],panel:["m",["Malba za balustrádou","Polopostavy v panelu za kuželkami."],["Painting behind the balustrade","Half-length figures in the panel behind the balusters."],["Malerei hinter der Balustrade","Halbfiguren im Feld hinter den Balustern."]],pilire:["a",["Malba na pilíři","Malované pilíře a medailony po stranách výklenku."],["Painting on the pillar","Painted pillars and medallions at the sides of the niche."],["Malerei am Pfeiler","Bemalte Pfeiler und Medaillons an den Seiten der Nische."]],verse:["a",["Tabule s verši","Nápisová tabule ze stavu po Briegelově opravě. Písmo je kreslené nově."],["Board with verses","An inscription board from the time after Briegel’s repair. The lettering is newly drawn."],["Tafel mit Versen","Eine Schrifttafel aus der Zeit nach Briegels Reparatur. Die Schrift ist neu gezeichnet."]],inventores:["a",["Strabo a Ptolemaios","Latinský nápis je uvádí jako vynálezce astronomie."],["Strabo and Ptolemy","The Latin inscription calls them the inventors of astronomy."],["Strabo und Ptolemäus","Die lateinische Inschrift nennt sie die Erfinder der Astronomie."]],baldachyn:["o",["Baldachýn","Mušlový baldachýn nad horními figurami, nahoře stojí busta."],["Canopy","The shell canopy above the upper figures, with a bust on top."],["Baldachin","Muschelbaldachin über den oberen Figuren, darauf eine Büste."]],toceny:["o",["Točený sloupek","Po stranách ciferníkového patra."],["Twisted column","At the sides of the dial storey."],["Gedrehte Säule","An den Seiten des Zifferblattgeschosses."]],koule:["o",["Sloupek s koulemi","Pilířek mezi poli s řadami bílých koulí."],["Post with balls","A small post between the fields with rows of white balls."],["Pfosten mit Kugeln","Kleiner Pfeiler zwischen den Feldern mit Reihen weißer Kugeln."]],konzola:["o",["Konzola","Řezaná konzola vedle kalendáře nese ciferníkové patro."],["Bracket","The carved bracket beside the calendar carries the dial storey."],["Konsole","Die geschnitzte Konsole neben dem Kalender trägt das Zifferblattgeschoss."]],dvirka:["o",["Dvířka v galerii","Jak se otevírala a co se za nimi dělo, prameny nepíšou, proto jsou v modelu zavřená."],["Doors in the gallery","The sources do not say how they opened or what happened behind them, so they stay closed in the model."],["Türchen in der Galerie","Wie sie sich öffneten und was dahinter geschah, sagen die Quellen nicht, daher bleiben sie im Modell geschlossen."]],ram:["o",["Rám ciferníkového patra","Pevný střed a dvě křídla na závěsech, za kterými byl přístup ke stroji."],["Frame of the dial storey","A fixed centre and two hinged wings that gave access to the movement."],["Rahmen des Zifferblattgeschosses","Feste Mitte und zwei Flügel an Scharnieren, die den Zugang zum Uhrwerk öffneten."]],galerie:["o",["Galerie","Vyklenutý balkon s vyřezávaným lemem, na kterém stály figury."],["Gallery","A curved balcony with a carved edge on which the figures stood."],["Galerie","Geschwungener Balkon mit geschnitztem Rand, auf dem die Figuren standen."]],patro:["o",["Stěna figurálního patra","Dřevěná stěna s nikami pro figury."],["Wall of the figure storey","The wooden wall with niches for the figures."],["Wand des Figurengeschosses","Die hölzerne Wand mit Nischen für die Figuren."]],portal:["t",["Portál výklenku","Pilíře, oblouk a římsa kolem výklenku."],["Portal of the niche","The piers, arch and cornice around the niche."],["Portal der Nische","Pfeiler, Bogen und Gesims um die Nische."]],stitu:["t",["Štít portálu","Zděný štít s oválem nad výklenkem."],["Gable of the portal","The masonry gable with an oval above the niche."],["Giebel des Portals","Der gemauerte Giebel mit einem Oval über der Nische."]],vez:["t",["Radniční věž a zvonička","Věž stojí vlevo od výklenku, vížka na bloku za štítem."],["Town hall tower and bell turret","The tower stands to the left of the niche, the turret on the block behind the gable."],["Rathausturm und Glockentürmchen","Der Turm steht links von der Nische, das Türmchen auf dem Block hinter dem Giebel."]],veznihodiny:["t",["Věžní hodiny","Ciferník na radniční věži, k orloji nepatří."],["Tower clock","A dial on the town hall tower; it does not belong to the astronomical clock."],["Turmuhr","Ein Zifferblatt am Rathausturm, es gehört nicht zur Kunstuhr."]],kram:["t",["Krámky","Řada obchodů s terasou před přízemím radnice. Vývěsky a zboží jsou jen kulisa."],["Shops","A row of shops with a terrace in front of the ground floor of the town hall. Signs and goods are only a backdrop."],["Läden","Eine Reihe von Läden mit Terrasse vor dem Erdgeschoss des Rathauses. Schilder und Waren sind nur Kulisse."]],okno:["t",["Okno radnice","Nad krámky jsou dvě řady oken."],["Window of the town hall","Above the shops are two rows of windows."],["Fenster des Rathauses","Über den Läden liegen zwei Fensterreihen."]],strecha:["t",["Střecha radnice","Za štítem portálu je nízká, výš začíná blok s vlastním štítem."],["Roof of the town hall","Behind the gable of the portal it is low; higher up begins a block with a gable of its own."],["Dach des Rathauses","Hinter dem Giebel des Portals ist es niedrig, darüber beginnt ein Block mit eigenem Giebel."]],vyklenek:["o",["Výklenek orloje","Výklenek ve zdi radnice pochází nejpozději z poloviny 15. století. Stály v něm všechny podoby orloje."],["The niche of the clock","The niche in the town hall wall dates from the middle of the 15th century at the latest. Every version of the clock stood in it."],["Die Nische der Uhr","Die Nische in der Rathausmauer stammt spätestens aus der Mitte des 15. Jahrhunderts. In ihr standen alle Fassungen der Uhr."]],zadni:["h",["Zadní stěna výklenku","Zeď, za kterou stály stroje."],["Back wall of the niche","The wall behind which the movements stood."],["Rückwand der Nische","Die Wand, hinter der die Uhrwerke standen."]],podlaha:["o",["Podlaha výklenku","Dlažba a stupeň před soklem."],["Floor of the niche","The paving and the step before the plinth."],["Boden der Nische","Pflaster und Stufe vor dem Sockel."]],radnice:["t",["Radnice","Severní průčelí do náměstí."],["Town hall","The north front facing the square."],["Rathaus","Die Nordfront zum Platz."]],namesti:["n",["Náměstí","Dlažba před radnicí je jen kulisa."],["The square","The paving in front of the town hall is only a backdrop."],["Der Platz","Das Pflaster vor dem Rathaus ist nur Kulisse."]]};var Ml={k:us.k,a:["Dochovaný kus, model podle fotografií muzea. Hlavu, boky a záda vytvořil generativní model, část paží a rukou je domodelovaná.","A surviving piece, modelled from museum photographs. The head, the sides and the back were created by a generative model; some of the arms and hands were modelled anew.","Erhaltenes Stück, modelliert nach Fotografien des Museums. Kopf, Seiten und Rücken schuf ein generatives Modell, ein Teil der Arme und Hände ist neu modelliert."],o:["Tvar odečtený z dobových fotografií, barva je domněnka.","Shape read from period photographs; the colour is conjecture.","Form nach zeitgenössischen Fotografien, die Farbe ist eine Vermutung."],d:["Popsali ho současníci, tvar je podle fotografií.","Described by contemporaries; the shape follows photographs.","Von Zeitgenossen beschrieben, die Form folgt Fotografien."],g:["Postoj a oděv jsou podle fotografie. Prostorovou podobu, barvy, boky a záda vytvořil generativní model.","Posture and dress follow a photograph. The three-dimensional shape, the colours, the sides and the back were made by a generative model.","Haltung und Kleidung folgen einer Fotografie. Die räumliche Gestalt, Farben, Seiten und Rücken schuf ein generatives Modell."],f:["Postoj a oděv jsou podle staré fotografie, barvy podle snímků dochované figury, jejich odstín jen přibližně. Prostorovou podobu vytvořil generativní model, boky a záda jsou domněnka.","Posture and dress follow an old photograph; the colours follow pictures of the surviving figure, their shade only roughly. The three-dimensional shape was made by a generative model; the sides and the back are conjecture.","Haltung und Kleidung folgen einer alten Fotografie, die Farben Aufnahmen der erhaltenen Figur, im Ton nur annähernd. Die räumliche Gestalt schuf ein generatives Modell, Seiten und Rücken sind Vermutung."],j:["Postoj, oděv i barvy jsou podle snímku dochované figury, odstín jen přibližně. Prostorovou podobu vytvořil generativní model, boky a záda jsou domněnka.","Posture, dress and colours follow a picture of the surviving figure, the shade only roughly. The three-dimensional shape was made by a generative model; the sides and the back are conjecture.","Haltung, Kleidung und Farben folgen einer Aufnahme der erhaltenen Figur, der Farbton nur annähernd. Die räumliche Gestalt schuf ein generatives Modell, Seiten und Rücken sind Vermutung."],c:["Postoj je podle staré fotografie, barvy podle snímků dochované figury, jejich odstín jen přibližně. Prostorovou podobu vytvořil generativní model, boky a záda jsou domněnka.","The posture follows an old photograph; the colours follow pictures of the surviving figure, their shade only roughly. The three-dimensional shape was made by a generative model; the sides and the back are conjecture.","Die Haltung folgt einer alten Fotografie, die Farben Aufnahmen der erhaltenen Figur, im Ton nur annähernd. Die räumliche Gestalt schuf ein generatives Modell, Seiten und Rücken sind Vermutung."],m:["Rozvržení je podle fotografie. Obraz vytvořil generativní model, barvy a tváře jsou domněnka.","The composition follows a photograph. The picture was made by a generative model; colours and faces are conjecture.","Die Komposition folgt einer Fotografie. Das Bild schuf ein generatives Modell, Farben und Gesichter sind Vermutung."],n:["Námět je doložený, podobu žádný snímek neukazuje. Obraz vytvořil generativní model.","The subject is documented; no photograph shows what it looked like. The picture was made by a generative model.","Das Thema ist belegt, das Aussehen zeigt keine Fotografie. Das Bild schuf ein generatives Modell."],e:["Podle dochované desky v muzeu. Obraz překreslil generativní model.","After the surviving panel in the museum. The picture was redrawn by a generative model.","Nach der erhaltenen Tafel im Museum. Das Bild zeichnete ein generatives Modell nach."],h:us.h,z:us.d,t:us.t,v:["Tvar podle fotografií z 60. let 19. století. Snímek z roku 1899 ukazuje totéž.","Shape after photographs of the 1860s. A photograph of 1899 shows the same.","Form nach Fotografien der 1860er Jahre. Eine Aufnahme von 1899 zeigt dasselbe."],p:["Tvar podle fotografií z doby po roce 1926. Barvy a hloubky jsou domněnka.","Shape after photographs taken after 1926. Colours and depths are conjecture.","Form nach Fotografien aus der Zeit nach 1926. Farben und Tiefen sind Vermutung."],x:us.n,q:["Podle fotografie a tisku z roku 1900. Jaro a Léto vytvořil generativní model, barvy jsou domněnka.","After a photograph and a print of 1900. Spring and Summer were made by a generative model; the colours are conjecture.","Nach einer Fotografie und einem Druck von 1900. Frühling und Sommer schuf ein generatives Modell, die Farben sind Vermutung."],r:["Trojlístky a barvy jsou podle dochované desky, postavy dětí jsou domněnka.","The trefoils and the colours follow the surviving plate; the figures of the children are conjecture.","Dreipässe und Farben folgen der erhaltenen Tafel, die Kinderfiguren sind Vermutung."],s:["Tvar trojlístků je podle fotografií, barvy a postavy dětí jsou domněnka.","The shape of the trefoils follows photographs; the colours and the figures of the children are conjecture.","Die Form der Dreipässe folgt Fotografien, Farben und Kinderfiguren sind Vermutung."]},Tl=new Set(["zadni","radnice","namesti","podlaha","portal","stitu","vez","kram","okno","strecha","stenacis","stenapole","chodnik","prestavba","mriz"]),dy=[...wl,[/^(minuty|hodiny|hvezdny|slunecni)_kruzba/,"kruzbacis"],[/^minuty_rucka/,"r_minuty"],[/^minuty_/,"minuty"],[/^hodiny_rucka/,"r_hodiny"],[/^hodiny_/,"hodiny"],[/^hvezdny_rucka/,"r_hvezdny"],[/^hvezdny_kotouc/,"obloha"],[/^hvezdny_/,"hvezdny"],[/^slunecni_rucka/,"r_slunecni"],[/^slunecni_/,"slunecni"],[/^planeta_1/,"merkur"],[/^planeta_2/,"venuse"],[/^planeta_3_mesic/,"mesicek"],[/^planeta_3/,"zeme"],[/^planeta_4/,"mars"],[/^planeta_5/,"jupiter"],[/^planeta_6/,"saturn"],[/^planetarium_slunce/,"slunce"],[/^planetarium_deska/,"planetarium"],[/^planetarium_podklad/,"rohyplan"],[/^planetarium_lemy/,"lemyplan"],[/^ram_ciselniku_0/,"skloplan"],[/^planetarium_osteni/,"osteni"],[/^planetarium_|^ram_ciselniku/,"ramcis"],[/^ciselnikova_stena/,"stenacis"],[/^tordovany|^sloupek_(hlavice|pata)/,"toceny"],[/^kalendar_prstenec/,"prstenec"],[/^kalendar_deska/,"kalendar"],[/^kalendar_rucka_1/,"tyden"],[/^kalendar_rucka_2/,"datum"],[/^kalendar_rucka_3/,"mesicroku"],[/^kalendar_lista_skla/,"sklokal"],[/^kalendar_podklad/,"rohykal"],[/^kalendar_lemy/,"lemykal"],[/^kalendar_/,"kalram"],[/^andel_ukazatel/,"ukazatel"],[/^deska_s_napisem/,"deska"],[/^deska_bocni/,"deskab"],[/^konzola/,"konzola"],[/^malba_dole_L/,"dole_L"],[/^malba_dole_P/,"dole_P"],[/^malba_dole_ram|^stena_(dole|trojuhelnik)/,"stenadole"],[/^sokl/,"sokl"],[/^rimsa_ciselniku/,"ramcis"],[/^andel_[ow]/,"andel"],[/^kladivko_/,"kladivko"],[/^sloupek_zvonku/,"sloupekzv"],[/^oblacek_/,"oblacek"],[/^zvonek/,"zvonek"],[/^fiala/,"fiala"],[/^police_andelu/,"police"],[/^portret_ram|^stred_pozadi/,"stred"],[/^portret/,"portret"],[/^balkon|^police/,"balkon"],[/^dvere/,"dvere"],[/^kraby|^krizova|^kruzb|^osli|^oblouk|^slepa/,"kruzba"],[/^nika_pozadi/,"nika"],[/^stena_pole/,"stenapole"],[/^figura_adam/,"adam"],[/^figura_knez/,"knez"],[/^figura_kohout/,"kohout"],[/^figura_kovar/,"kovar"],[/^figura_kral/,"kralove"],[/^figura_madona/,"madona"],[/^figura_mnich/,"mnich"],[/^figura_pastyrek/,"pastyrek"],[/^figura_rudolf/,"rudolf"],[/^figura_sv_jiri/,"jiri"],[/^figura_tovarys/,"tovarys"],[/^figura_utek/,"utek"],[/^kohout_podstavec/,"kohout"],[/^sloupek_se_zvony|^zvon_/,"zvony"],[/^letopocty|^letopocet/,"letopocty"],[/^malba_horni_L/,"horni_L"],[/^malba_horni_P/,"horni_P"],[/^mesic_(kotouc|obloha)/,"luna"],[/^mesicni_deska/,"mesdeska"],[/^hlavni_tram|^horni_ram|^stitek_ramu|^sloupek_mesice/,"hornir"],[/^malba_bok_L/,"bok_L"],[/^malba_bok_P/,"bok_P"],[/^malba_klenby/,"klenba"],[/^malba_luneta/,"luneta"],[/^prodlouzeni|^zadni_stena/,"zadni"],[/^mriz/,"mriz"],[/^podezdivka/,"podezdivka"],[/^spary_portalu/,"portal"],[/^znak_ve_stitu/,"znak"],[/^chodnik/,"chodnik"],[/^(narozni_kvadry|okno|okna|pruceli|svod)/,"prestavba"],[/^vezicka/,"vezicka"],[/^lucerna/,"lucerna"],[/^markyza/,"markyza"],[/^vez_/,"vlevo"],[/^vyveska/,"vyveska"],[/^namesti/,"namesti"]],Ad={minuty:["d",["Ciferník minut","Dělí se na šedesát minut a má jedinou ručku."],["Minute dial","It is divided into sixty minutes and has a single hand."],["Minutenzifferblatt","Es ist in sechzig Minuten geteilt und hat nur einen Zeiger."]],r_minuty:["o",["Minutová ručka","Oběhne ciferník jednou za hodinu."],["Minute hand","It goes round once an hour."],["Minutenzeiger","Er umläuft das Zifferblatt einmal in der Stunde."]],hodiny:["d",["Ciferník hodin","Hodiny I až XII. Který čas orloj ukazoval, prameny nepíšou, model počítá se středoevropským."],["Hour dial","Hours I to XII. The sources do not say which time the clock kept; the model uses Central European Time."],["Stundenzifferblatt","Stunden I bis XII. Welche Zeit die Uhr zeigte, sagen die Quellen nicht, das Modell rechnet mit mitteleuropäischer Zeit."]],r_hodiny:["o",["Hodinová ručka","Oběhne ciferník jednou za dvanáct hodin."],["Hour hand","It goes round once in twelve hours."],["Stundenzeiger","Er umläuft das Zifferblatt einmal in zwölf Stunden."]],hvezdny:["d",["Hvězdný čas","Ciferník s 24 hodinami hvězdného dne, který je asi o čtyři minuty kratší než sluneční."],["Sidereal time","A dial with the 24 hours of the sidereal day, which is some four minutes shorter than the solar day."],["Sternzeit","Ein Zifferblatt mit den 24 Stunden des Sterntags, der rund vier Minuten kürzer ist als der Sonnentag."]],r_hvezdny:["o",["Ručka hvězdného času","Oběhne ciferník jednou za hvězdný den. V modelu ukazuje místní hvězdný čas Olomouce."],["Hand of sidereal time","It goes round once in a sidereal day. In the model it shows the local sidereal time of Olomouc."],["Zeiger der Sternzeit","Er läuft einmal am Sterntag um. Im Modell zeigt er die örtliche Sternzeit von Olmütz."]],obloha:["d",["Severní obloha","Modrý kotouč se severními hvězdami se otočí jednou za den. Kresba hvězd je náhradní a smysl otáčení je zvolený podle skutečné oblohy."],["The northern sky","The blue disc with the northern stars turns once a day. The drawing of the stars is a substitute, and the sense of rotation is chosen after the real sky."],["Der Nordhimmel","Die blaue Scheibe mit den Sternen des Nordens dreht sich einmal am Tag. Die Zeichnung der Sterne ist ein Ersatz, der Drehsinn ist nach dem wirklichen Himmel gewählt."]],slunecni:["d",["Sluneční čas","Ciferník s 24 hodinami dne, půlnoc je nahoře."],["Solar time","A dial with the 24 hours of the day; midnight is at the top."],["Sonnenzeit","Ein Zifferblatt mit den 24 Stunden des Tages, Mitternacht steht oben."]],r_slunecni:["o",["Ručka slunečního času","Oběhne ciferník jednou za den. Poháněl ji stejný stroj jako hodiny, v modelu proto ukazuje tentýž čas."],["Hand of solar time","It goes round once a day. The same movement drove it as the hours, so in the model it shows the same time."],["Zeiger der Sonnenzeit","Er läuft einmal am Tag um. Ihn trieb dasselbe Werk wie die Stunden, im Modell zeigt er daher dieselbe Zeit."]],planetarium1898:["q",["Planetárium","Čtyři roční doby oddělené tenkými čarami, německé názvy měsíců a zvěrokruh. Znamení jsou proti měsícům otočená o půl roku, protože deska ukazuje Zemi viděnou od Slunce. Jaro a Léto jsou na předloze polonahé, v modelu mají šaty."],["Planetarium","Four seasons divided by thin lines, the German names of the months and the zodiac. The signs are turned by half a year against the months, because the plate shows the Earth as seen from the Sun. Spring and Summer are half naked in the original; in the model they are clothed."],["Planetarium","Vier Jahreszeiten, durch dünne Linien getrennt, die deutschen Monatsnamen und der Tierkreis. Die Zeichen sind gegen die Monate um ein halbes Jahr gedreht, denn die Scheibe zeigt die Erde von der Sonne aus gesehen. Frühling und Sommer sind auf der Vorlage halb nackt, im Modell tragen sie Kleider."]],planetarium1926:["q",["Planetárium","Deska z roku 1898 zůstala, Jaro a Léto mají v modelu proti předloze šaty. Německé názvy měsíců jsou domněnka: na snímcích po roce 1926 jim odpovídá délka slov, písmena se přečíst nedají. Dochovaná deska má názvy české, podle popisu v olomouckém archivu od opravy v roce 1926."],["Planetarium","The plate of 1898 stayed; in the model, unlike the original, Spring and Summer are clothed. The German names of the months are conjecture: on photographs taken after 1926 the lengths of the words agree with them, but the letters cannot be read. The surviving plate has Czech names, according to the Olomouc archives since the repair of 1926."],["Planetarium","Die Scheibe von 1898 blieb, Frühling und Sommer sind im Modell abweichend von der Vorlage bekleidet. Die deutschen Monatsnamen sind eine Vermutung: Auf Aufnahmen nach 1926 passt die Länge der Wörter dazu, die Buchstaben sind nicht lesbar. Die erhaltene Scheibe trägt tschechische Namen, laut Olmützer Archiv seit der Reparatur von 1926."]],slunce:["d",["Slunce","Zlacený kotouč s 36 paprsky na konci osy, asi 22 cm před malovanou deskou. Kolem něj obíhá šest planet. Na desce pod ním je tmavá hvězdice."],["The Sun","A gilded disc with 36 rays at the end of the axle, some 22 cm in front of the painted plate. Six planets revolve around it. On the plate behind it is a dark star."],["Die Sonne","Eine vergoldete Scheibe mit 36 Strahlen am Ende der Achse, rund 22 cm vor der bemalten Tafel. Um sie kreisen sechs Planeten. Auf der Tafel dahinter liegt ein dunkler Stern."]],slunce1926:["d",["Slunce","Zlacený kotouč na konci osy, asi 22 cm před malovanou deskou. Že měl i po roce 1926 stejných 36 paprsků, je domněnka, na snímcích se spočítat nedají."],["The Sun","A gilded disc at the end of the axle, some 22 cm in front of the painted plate. That it kept its 36 rays after 1926 is conjecture; they cannot be counted on the photographs."],["Die Sonne","Eine vergoldete Scheibe am Ende der Achse, rund 22 cm vor der bemalten Tafel. Dass sie auch nach 1926 dieselben 36 Strahlen hatte, ist eine Vermutung, zählen lassen sie sich auf den Aufnahmen nicht."]],merkur:["d",["Merkur","Přední a nejkratší ručka, oběhne Slunce za 88 dní. V květnu 1899 se lišila od skutečné polohy o 22 stupňů."],["Mercury","The foremost and shortest hand; it revolves around the Sun in 88 days. In May 1899 it was 22 degrees away from the true place."],["Merkur","Der vorderste und kürzeste Zeiger, er umläuft die Sonne in 88 Tagen. Im Mai 1899 wich er um 22 Grad vom wahren Ort ab."]],venuse:["d",["Venuše","Druhá ručka zpředu, oběhne Slunce za 225 dní. Místo znamení na ručce je domněnka."],["Venus","The second hand from the front; it revolves around the Sun in 225 days. The place of the sign on the hand is conjecture."],["Venus","Der zweite Zeiger von vorn, er umläuft die Sonne in 225 Tagen. Wo das Zeichen auf dem Zeiger saß, ist eine Vermutung."]],zeme:["d",["Země","Hnědočervená koule oběhne za rok a ukazuje měsíc a znamení. Na druhém konci ručky ji vyvažuje závaží."],["The Earth","The red-brown ball goes round in a year and shows the month and the sign. A weight on the other end of the hand balances it."],["Die Erde","Die rotbraune Kugel läuft in einem Jahr um und zeigt Monat und Zeichen. Ein Gewicht am anderen Ende des Zeigers gleicht sie aus."]],mesicek:["h",["Měsíc u Země","Že kolem Země obíhala malá zlacená koule Měsíce, píšou současníci. V modelu ji oběhne za 27 dní jako skutečný Měsíc."],["The Moon at the Earth","Contemporaries write that a small gilded ball for the Moon revolved around the Earth. In the model it takes 27 days, like the real Moon."],["Der Mond bei der Erde","Dass eine kleine vergoldete Mondkugel um die Erde kreiste, schreiben Zeitgenossen. Im Modell braucht sie 27 Tage wie der wirkliche Mond."]],mars:["d",["Mars","Oběhne Slunce za necelé dva roky. Konec ručky žádný snímek zblízka neukazuje, její délka je domněnka."],["Mars","It revolves around the Sun in a little less than two years. No close photograph shows the end of the hand; its length is conjecture."],["Mars","Er umläuft die Sonne in knapp zwei Jahren. Das Ende des Zeigers zeigt keine Nahaufnahme, seine Länge ist eine Vermutung."]],jupiter:["d",["Jupiter","Oběhne Slunce za necelých dvanáct let. Která ze dvou zadních ruček patřila Jupiteru a která Saturnu, je domněnka, stejně jako jejich délka."],["Jupiter","It revolves around the Sun in a little less than twelve years. Which of the two rear hands was Jupiter and which Saturn is conjecture, and so is their length."],["Jupiter","Er umläuft die Sonne in knapp zwölf Jahren. Welcher der beiden hinteren Zeiger zu Jupiter gehörte und welcher zu Saturn, ist eine Vermutung, ebenso ihre Länge."]],saturn:["d",["Saturn","Oběhne Slunce asi za 29 a půl roku. Která ze dvou zadních ruček patřila Saturnu a která Jupiteru, je domněnka, stejně jako jejich délka. Uran a Neptun na orloji nebyly."],["Saturn","It revolves around the Sun in about 29 and a half years. Which of the two rear hands was Saturn and which Jupiter is conjecture, and so is their length. Uranus and Neptune were not on the clock."],["Saturn","Er umläuft die Sonne in etwa 29 und einem halben Jahr. Welcher der beiden hinteren Zeiger zu Saturn gehörte und welcher zu Jupiter, ist eine Vermutung, ebenso ihre Länge. Uranus und Neptun fehlten auf der Uhr."]],rohyplan:["r",["Malované rohy","V každém rohu je v malovaném trojlístku okřídlené dítě v oblacích. V modelu jsou děti namalované podle dochovaných andělů ze zvonkohry."],["Painted corners","In each corner a winged child in clouds is painted in a trefoil. In the model the children follow the surviving angels of the carillon."],["Gemalte Ecken","In jeder Ecke sitzt in einem gemalten Dreipass ein geflügeltes Kind in Wolken. Im Modell sind die Kinder nach den erhaltenen Engeln des Glockenspiels gemalt."]],lemyplan:["o",["Obruby planetária","Vystouplé lišty kolem měsíců a kolem zvěrokruhu. Jejich výška je domněnka."],["Rims of the planetarium","Raised mouldings around the months and around the zodiac. Their height is conjecture."],["Ränder des Planetariums","Erhabene Leisten um die Monate und um den Tierkreis. Ihre Höhe ist eine Vermutung."]],kruzbacis:["o",["Kružba v rohu ciferníku","Tenká zlacená řezba mezi ciferníkem a rámem. Její síla je domněnka."],["Tracery in the corner of the dial","Thin gilded carving between the dial and its frame. Its thickness is conjecture."],["Maßwerk in der Ecke des Zifferblatts","Dünne vergoldete Schnitzerei zwischen Zifferblatt und Rahmen. Ihre Stärke ist eine Vermutung."]],skloplan:["d",["Sklo planetária","Zlacený rám drží tabuli skla přes celé pole. V modelu zrcadlí jen slabě, aby deska zůstala čitelná. Že bylo těsně před Sluncem, je domněnka."],["Glass of the planetarium","The gilded frame holds a pane of glass over the whole field. In the model it reflects only faintly, so that the plate stays legible. That it was just in front of the Sun is conjecture."],["Glas des Planetariums","Der vergoldete Rahmen hält eine Glasscheibe über dem ganzen Feld. Im Modell spiegelt sie nur schwach, damit die Tafel lesbar bleibt. Dass sie dicht vor der Sonne lag, ist eine Vermutung."]],osteni:["o",["Zapuštěné pole","Malovaná deska leží asi 16 cm za lícem stěny. Vychází to ze čtyř fotografií, s přesností na 2 cm. Bednění kolem pole je domněnka."],["The recessed field","The painted plate lies some 16 cm behind the face of the wall. This follows from four photographs, to within 2 cm. The boarding round the field is conjecture."],["Das vertiefte Feld","Die bemalte Tafel liegt rund 16 cm hinter der Wandfläche. Das ergibt sich aus vier Fotografien, auf 2 cm genau. Die Verschalung um das Feld ist eine Vermutung."]],ramcis:["o",["Rámy ciferníků","Lišty a římsy ciferníkového patra."],["Frames of the dials","The mouldings and cornices of the dial storey."],["Rahmen der Zifferblätter","Leisten und Gesimse des Zifferblattgeschosses."]],stenacis:["o",["Stěna ciferníkového patra","Dřevěná stěna, za planetáriem stál hlavní stroj."],["Wall of the dial storey","The wooden wall; the main movement stood behind the planetarium."],["Wand des Zifferblattgeschosses","Die hölzerne Wand, hinter dem Planetarium stand das Hauptwerk."]],toceny:["o",["Točený sloupek","Na krajích ciferníkového patra."],["Twisted column","At the edges of the dial storey."],["Gedrehte Säule","An den Rändern des Zifferblattgeschosses."]],prstenec1898:["d",["Prstenec dnů","Má 365 polí a každou půlnoc se posune o jedno po směru hodin. Devětadvacátého února stojí. Jména svatých, která u čísel stála, v modelu chybějí."],["Ring of the days","It has 365 fields and moves on by one, clockwise, every midnight. On 29 February it stands still. The names of the saints beside the numbers are missing in the model."],["Ring der Tage","Er hat 365 Felder und rückt jede Mitternacht um eines im Uhrzeigersinn weiter. Am 29. Februar steht er. Die Heiligennamen neben den Zahlen fehlen im Modell."]],prstenec1926:["d",["Prstenec dnů","Má 365 polí a každou půlnoc se posune o jedno po směru hodin. Devětadvacátého února stojí. Jména svatých chybějí, na snímcích po roce 1926 se text nedá přečíst."],["Ring of the days","It has 365 fields and moves on by one, clockwise, every midnight. On 29 February it stands still. The names of the saints are missing; the text cannot be read on photographs taken after 1926."],["Ring der Tage","Er hat 365 Felder und rückt jede Mitternacht um eines im Uhrzeigersinn weiter. Am 29. Februar steht er. Die Heiligennamen fehlen, auf Aufnahmen nach 1926 ist der Text nicht lesbar."]],kalendar1898:["d",["Pevný střed kalendáře","Čtyři malé kruhy: vlevo den v týdnu, vpravo datum, dole měsíc a nahoře fáze Měsíce. Jak se fáze měnila, prameny nepíšou, proto je tu jen nakreslená."],["Fixed centre of the calendar","Four small circles: on the left the day of the week, on the right the date, below the month and above the phase of the Moon. The sources do not say how the phase changed, so here it is only drawn."],["Feste Mitte des Kalenders","Vier kleine Kreise: links der Wochentag, rechts das Datum, unten der Monat und oben die Mondphase. Wie sich die Phase änderte, sagen die Quellen nicht, hier ist sie nur gezeichnet."]],kalendar1926:["d",["Pevný střed kalendáře","Den v týdnu, datum, měsíc a fáze Měsíce. Německé popisy jsou po roce 1926 domněnka, české jsou doložené až na kalendáři z roku 1955."],["Fixed centre of the calendar","Day of the week, date, month and phase of the Moon. German lettering after 1926 is conjecture; Czech is documented only on the calendar of 1955."],["Feste Mitte des Kalenders","Wochentag, Datum, Monat und Mondphase. Deutsche Beschriftung nach 1926 ist eine Vermutung, tschechische ist erst am Kalender von 1955 belegt."]],tyden:["o",["Den v týdnu","Ručka přeskočí o půlnoci na další den, neděle je nahoře."],["Day of the week","The hand moves to the next day at midnight; Sunday is at the top."],["Wochentag","Der Zeiger rückt um Mitternacht auf den nächsten Tag, Sonntag steht oben."]],datum:["o",["Datum","Dny 1 až 31. Kotouč se zářezy, který se otočil jednou za čtyři roky, posouval ručku správně i na konci kratších měsíců."],["Date","Days 1 to 31. A notched disc that turned once in four years moved the hand correctly even at the end of the shorter months."],["Datum","Tage 1 bis 31. Eine Scheibe mit Einschnitten, die sich einmal in vier Jahren drehte, führte den Zeiger auch am Ende kürzerer Monate richtig."]],mesicroku:["o",["Měsíc v roce","Ručka postoupí s prvním dnem měsíce, prosinec je nahoře."],["Month","The hand moves on the first day of the month; December is at the top."],["Monat","Der Zeiger rückt am ersten Tag des Monats weiter, Dezember steht oben."]],rohykal:["s",["Malované rohy kalendáře","Trojlístky s okřídlenými dětmi v oblacích, dole jsou obrácené. Podobu dětí má model od dochovaných andělů ze zvonkohry."],["Painted corners of the calendar","Trefoils with winged children in clouds; the lower ones are turned upside down. In the model the children follow the surviving angels of the carillon."],["Gemalte Ecken des Kalenders","Dreipässe mit geflügelten Kindern in Wolken, unten stehen sie auf dem Kopf. Im Modell folgen die Kinder den erhaltenen Engeln des Glockenspiels."]],lemykal:["o",["Obruby kalendáře","Vystouplé lišty kolem čtyř malých kruhů a kolem prstence dnů. Jejich výška je domněnka."],["Rims of the calendar","Raised mouldings around the four small circles and around the ring of the days. Their height is conjecture."],["Ränder des Kalenders","Erhabene Leisten um die vier kleinen Kreise und um den Ring der Tage. Ihre Höhe ist eine Vermutung."]],kalram:["o",["Rám kalendáře","Pevná deska a obruč kolem otočného prstence."],["Frame of the calendar","The fixed board and hoop around the turning ring."],["Rahmen des Kalenders","Feste Tafel und Reif um den drehbaren Ring."]],sklokal:["p",["Sklo kalendáře","Na snímku se přes celé čtvercové pole odráží náměstí, kalendář tedy byl zasklený. Pro rok 1898 to žádný pramen neříká."],["Glass of the calendar","On the photograph the square is reflected across the whole field, so the calendar was under glass. No source says so for 1898."],["Glas des Kalenders","Auf der Aufnahme spiegelt sich der Platz über das ganze Feld, der Kalender war also verglast. Für 1898 sagt das keine Quelle."]],ukazatel:["g",["Anděl s tyčkou","Zlacenou tyčkou ukazuje dnešní den. Podle popisů měl dvě tváře jako Janus, v modelu má jednu."],["Angel with a rod","The gilded rod points to the day. According to the descriptions the angel had two faces like Janus; in the model it has one."],["Engel mit dem Stab","Sein vergoldeter Stab zeigt den Tag. Nach den Beschreibungen hatte er zwei Gesichter wie Janus, im Modell hat er eines."]],deska:["d",["Deska s nápisem","Mramorová deska s Goethovým veršem „Was du ererbt von deinen Vätern hast, erwirb es, um es zu besitzen“ a poděkováním za obnovu. Písmo je kreslené nově."],["Inscribed tablet","A marble tablet with Goethe’s verse “Was du ererbt von deinen Vätern hast, erwirb es, um es zu besitzen” and thanks for the renewal. The lettering is newly drawn."],["Inschrifttafel","Eine Marmortafel mit Goethes Vers „Was du ererbt von deinen Vätern hast, erwirb es, um es zu besitzen“ und dem Dank für die Erneuerung. Die Schrift ist neu gezeichnet."]],deskab:["p",["Tmavá deska","Na snímku jsou na ní světlé řádky, které se nedají přečíst. V modelu proto zůstala prázdná."],["Dark tablet","The photograph shows light lines on it that cannot be read, so it stays blank in the model."],["Dunkle Tafel","Die Aufnahme zeigt darauf helle Zeilen, die sich nicht lesen lassen. Im Modell blieb sie daher leer."]],konzola:["o",["Konzola s volutou","Má stejný obrys jako konzoly barokního orloje, nejspíš tedy zůstala z něj."],["Bracket with a volute","It has the same outline as the brackets of the Baroque clock and was probably kept from it."],["Konsole mit Volute","Sie hat denselben Umriss wie die Konsolen der barocken Uhr und stammt wohl von ihr."]],sokl:["o",["Sokl","Nese kalendář a celou dřevěnou stěnu orloje."],["Plinth","It carries the calendar and the whole wooden front of the clock."],["Sockel","Er trägt den Kalender und die ganze hölzerne Schauwand."]],stenadole1898:["o",["Dolní stěna","Stěna vedle kalendáře, na které visí obrazy k pověsti o mistrovi."],["Lower wall","The wall beside the calendar with the pictures of the legend of the master."],["Untere Wand","Die Wand neben dem Kalender mit den Bildern zur Sage vom Meister."]],stenadole1926:["o",["Dolní stěna","Stěna vedle kalendáře. Obrazy dostaly po roce 1926 světlé rámy."],["Lower wall","The wall beside the calendar. After 1926 the pictures had light frames."],["Untere Wand","Die Wand neben dem Kalender. Nach 1926 hatten die Bilder helle Rahmen."]],dole_L1898:["m",["Mistr Pohl v dílně","Podle pověsti postavil první orloj kolem roku 1420 Anton Pohl. Bitterlich mu dal tvář starosty Josefa Engela. Prameny takového hodináře neznají."],["Master Pohl in his workshop","According to legend Anton Pohl built the first clock around 1420. Bitterlich gave him the face of mayor Josef Engel. The sources know no such clockmaker."],["Meister Pohl in der Werkstatt","Der Sage nach baute Anton Pohl um 1420 die erste Uhr. Bitterlich gab ihm das Gesicht des Bürgermeisters Josef Engel. Die Quellen kennen keinen solchen Uhrmacher."]],dole_P1898:["m",["Oslepený mistr","Podle pověsti dala rada mistra oslepit, aby jinde nepostavil druhý takový orloj, a on svůj stroj zničil. Mladík před ním představuje Závist."],["The blinded master","According to legend the council had the master blinded so that he could not build another such clock elsewhere, and he destroyed his work. The youth before him stands for Envy."],["Der geblendete Meister","Der Sage nach ließ der Rat den Meister blenden, damit er anderswo keine zweite solche Uhr baue, und er zerstörte sein Werk. Der Jüngling vor ihm stellt den Neid dar."]],dole_L1926:["n",["Mistr Hanuš, práce tvořivá","Köhler namaloval pověst o staviteli orloje znovu. Na snímku je obraz za mříží skoro nečitelný."],["Master Hanuš, creative work","Köhler painted the legend of the builder of the clock anew. On the photograph the picture behind the grille can hardly be made out."],["Meister Hanuš, schaffende Arbeit","Köhler malte die Sage vom Erbauer der Uhr neu. Auf der Aufnahme ist das Bild hinter dem Gitter kaum zu erkennen."]],dole_P1926:["n",["Mistr Hanuš, práce ničivá","Protějšek levého obrazu: mistr své dílo ničí."],["Master Hanuš, destructive work","The counterpart of the picture on the left: the master destroys his work."],["Meister Hanuš, zerstörende Arbeit","Das Gegenstück zum linken Bild: Der Meister zerstört sein Werk."]],andel1926:["a",["Anděl zvonkohry","Jeden ze šestnácti andělů, většina pochází ze starého orloje. Hru jen předstírali. Rozmístění je podle fotografií z doby po roce 1926. Dva ze sedících si proti roku 1898 nejspíš vyměnili místo. Který kus seděl kde, je u většiny sedících domněnka."],["Angel of the carillon","One of sixteen angels, most of them taken over from the old clock. They only pretended to play. Their arrangement follows photographs taken after 1926. Two of the seated ones had probably changed places since 1898. Which piece sat where is conjecture for most of the seated ones."],["Engel des Glockenspiels","Einer von sechzehn Engeln, die meisten stammen von der alten Uhr. Sie spielten nur zum Schein. Die Anordnung folgt Fotografien aus der Zeit nach 1926. Zwei der sitzenden haben gegenüber 1898 wahrscheinlich den Platz getauscht. Welches Stück wo saß, ist bei den meisten sitzenden eine Vermutung."]],andel1898:["a",["Anděl zvonkohry","Jeden ze šestnácti andělů, většina pochází ze starého orloje. Hru jen předstírali. Rozmístění a zdvižené ruce jsou podle fotografie z roku 1898. Který anděl patřil ke kterému zvonku, je u většiny sedících domněnka."],["Angel of the carillon","One of sixteen angels, most of them taken over from the old clock. They only pretended to play. Their arrangement and raised arms follow a photograph of 1898. Which angel belonged to which bell is conjecture for most of the seated ones."],["Engel des Glockenspiels","Einer von sechzehn Engeln, die meisten stammen von der alten Uhr. Sie spielten nur zum Schein. Anordnung und erhobene Arme folgen einer Fotografie von 1898. Welcher Engel zu welcher Glocke gehörte, ist bei den meisten sitzenden eine Vermutung."]],kladivko:["z",["Kladívko anděla","Podle zprávy z roku 1899 se kladívka andělů při hře pohybovala, melodii ale hrály skutečné zvony za stěnou. V modelu se nehýbají."],["Mallet of an angel","According to a report of 1899 the angels’ mallets moved during the performance, but the melody was played by real bells behind the wall. In the model they do not move."],["Hämmerchen eines Engels","Nach einem Bericht von 1899 bewegten sich die Hämmerchen der Engel beim Spiel, die Melodie spielten aber echte Glocken hinter der Wand. Im Modell bewegen sie sich nicht."]],sloupekzv:["z",["Sloupek zvonku","Dřevěný sloupek nese misku zvonku. Dochoval se jeden, délka ostatních a jejich místo na stěně jsou domněnka."],["Post of a bell","A wooden post carries the bowl of the bell. One survives; the length of the others and their place on the wall are conjecture."],["Säulchen einer Glocke","Ein hölzernes Säulchen trägt die Glockenschale. Eines ist erhalten; die Länge der übrigen und ihr Platz an der Wand sind Vermutung."]],oblacek1898:["k",["Obláček","Dochovaný řezaný obláček. Místo je podle fotografie z roku 1898."],["Small cloud","A surviving carved cloud. Its place follows a photograph of 1898."],["Kleine Wolke","Eine erhaltene geschnitzte Wolke. Ihr Platz folgt einer Fotografie von 1898."]],oblacek1926:["k",["Obláček","Dochovaný řezaný obláček. Místo je podle fotografií z roku 1898 a z doby po roce 1926."],["Small cloud","A surviving carved cloud. Its place follows photographs of 1898 and from after 1926."],["Kleine Wolke","Eine erhaltene geschnitzte Wolke. Ihr Platz folgt Fotografien von 1898 und aus der Zeit nach 1926."]],zvonek1898:["o",["Zvonek u anděla","Podle popisu je dřevěný. Miska je v modelu tmavá a lesklá podle fotografie z roku 1898. Tvar a bronzový nátěr má podle jednoho dochovaného zvonku, že byly stejné všechny, je domněnka. Melodii hrálo šestnáct skutečných zvonů za stěnou, do každého bila dvě kladiva."],["Bell beside an angel","According to a description it is made of wood. In the model the bowl is dark and glossy after a photograph of 1898. Its shape and bronze paint follow the one bell that survives; that all of them were alike is conjecture. The melody was played by sixteen real bells behind the wall, each struck by two hammers."],["Glocke beim Engel","Nach einer Beschreibung ist sie aus Holz. Im Modell ist die Schale dunkel und glänzend, nach einer Fotografie von 1898. Form und bronzener Anstrich folgen einer erhaltenen Glocke; dass alle gleich waren, ist Vermutung. Die Melodie spielten sechzehn echte Glocken hinter der Wand, jede mit zwei Hämmern."]],zvonek1926:["o",["Zvonek u anděla","Podle popisu je dřevěný. Melodii hrálo šestnáct skutečných zvonů za stěnou, do každého bila dvě kladiva."],["Bell beside an angel","According to a description it is made of wood. The melody was played by sixteen real bells behind the wall, each struck by two hammers."],["Glocke beim Engel","Nach einer Beschreibung ist sie aus Holz. Die Melodie spielten sechzehn echte Glocken hinter der Wand, jede mit zwei Hämmern."]],police:["o",["Police andělů","Tři patra s řezanou krajkou."],["Shelves of the angels","Three tiers with carved lace."],["Borde der Engel","Drei Stockwerke mit geschnitzter Spitze."]],stred1926:["o",["Střední pole","Stěna za anděly a portrétem. Že byla za anděly světlá, ukazují fotografie z doby po roce 1926. Modrý odstín je domněnka podle malovaného střeleckého terče z roku 1898."],["Central field","The wall behind the angels and the portrait. Photographs taken after 1926 show that it was light behind the angels. The blue shade is conjecture after a painted shooting target of 1898."],["Mittelfeld","Die Wand hinter den Engeln und dem Bildnis. Dass sie hinter den Engeln hell war, zeigen Fotografien aus der Zeit nach 1926. Der blaue Farbton ist Vermutung nach einer gemalten Schützenscheibe von 1898."]],stred1898:["o",["Střední pole","Stěna za anděly a portrétem. Za anděly je světle modrá podle malovaného střeleckého terče z roku 1898, přesný odstín je domněnka."],["Central field","The wall behind the angels and the portrait. Behind the angels it is light blue after a painted shooting target of 1898; the exact shade is conjecture."],["Mittelfeld","Die Wand hinter den Engeln und dem Bildnis. Hinter den Engeln ist sie hellblau nach einer gemalten Schützenscheibe von 1898, der genaue Farbton ist Vermutung."]],fiala:["o",["Fiála","Štíhlá gotická věžička s kraby a křížovou kyticí. Na líci jsou čtyři."],["Pinnacle","A slender Gothic turret with crockets and a finial. There are four on the front."],["Fiale","Ein schlankes gotisches Türmchen mit Krabben und Kreuzblume. An der Schauseite stehen vier."]],portret1898:["m",["Marie Terezie","Portrét v životní velikosti na místě, kde panovnice visela už před rokem 1811."],["Maria Theresa","A life-size portrait in the place where her picture had hung before 1811."],["Maria Theresia","Ein lebensgroßes Bildnis an der Stelle, an der ihr Bild schon vor 1811 hing."]],portret1926:["e",["Alegorie Moravy","Köhlerův obraz nahradil Marii Terezii. Žena v knížecí koruně drží štít s šachovanou orlicí. Deska se dochovala i se stopami střel z května 1945."],["Allegory of Moravia","Köhler’s picture replaced Maria Theresa. A woman in a princely crown holds a shield with the chequered eagle. The panel survives, with bullet marks from May 1945."],["Allegorie Mährens","Köhlers Bild ersetzte Maria Theresia. Eine Frau mit Fürstenkrone hält einen Schild mit dem geschachten Adler. Die Tafel ist erhalten, mit Einschüssen vom Mai 1945."]],jiri:["g",["Svatý Jiří s drakem","Stál uprostřed levé strany a nehýbal se."],["Saint George and the dragon","He stood in the middle of the left side and did not move."],["Heiliger Georg mit dem Drachen","Er stand in der Mitte der linken Seite und bewegte sich nicht."]],rudolf:["f",["Rudolf Habsburský s koněm","Podle pověsti přenechal koně knězi, který nesl svátost nemocnému. Při první polední skladbě skupina obcházela, v modelu stojí."],["Rudolf of Habsburg with his horse","According to legend he gave his horse to a priest who was carrying the sacrament to a sick man. The group moved round during the first tune at noon; in the model it stands still."],["Rudolf von Habsburg mit dem Pferd","Der Sage nach überließ er sein Pferd einem Priester, der einem Kranken das Sakrament brachte. Beim ersten Stück am Mittag zog die Gruppe um, im Modell steht sie still."]],knez:["f",["Kněz s ministrantem","Druhá část skupiny s Rudolfem Habsburským."],["Priest with a server","The second part of the group with Rudolf of Habsburg."],["Priester mit Ministrant","Der zweite Teil der Gruppe mit Rudolf von Habsburg."]],adam:["h",["Adam a Eva","Že tu byli, je doložené. Snímek zblízka se nenašel, proto je tu jen jednoduchý náhradní tvar."],["Adam and Eve","That they were here is documented. No close photograph has been found, so there is only a simple substitute shape."],["Adam und Eva","Dass sie hier standen, ist belegt. Eine Nahaufnahme fand sich nicht, daher steht hier nur eine einfache Ersatzform."]],tovarys:["j",["Tovaryš","Oběma kladívky bil čtvrti na zvon, který je vyřezaný s ním. Podle popisu měl podobu malíře Bitterlicha, tvář v modelu je jen přibližná. Který z obou kovářů je tovaryš, zbývá ověřit."],["Journeyman","He struck the quarters with two hammers on the bell that is carved together with him. According to a description he had the features of the painter Bitterlich; the face in the model is only approximate. Which of the two smiths is the journeyman remains to be verified."],["Geselle","Er schlug mit zwei Hämmern die Viertel auf die Glocke, die mit ihm geschnitzt ist. Nach einer Beschreibung trug er die Züge des Malers Bitterlich, das Gesicht im Modell ist nur annähernd. Welcher der beiden Schmiede der Geselle ist, bleibt zu klären."]],kovar:["f",["Kovář","Kladivem odbíjel hodiny. Podle popisu měl podobu starosty Josefa Engela, tvář v modelu je jen přibližná."],["Smith","He struck the hours with his hammer. According to a description he had the features of mayor Josef Engel; the face in the model is only approximate."],["Schmied","Er schlug mit dem Hammer die Stunden. Nach einer Beschreibung trug er die Züge des Bürgermeisters Josef Engel, das Gesicht im Modell ist nur annähernd."]],zvony:["o",["Zvon na sloupku","Na malý zvon vlevo nahoře bil hodiny kovář. Zvon, na který se bily čtvrti, je vyřezaný u tovaryše."],["Bell on a post","The smith struck the hours on the small bell at the top left. The bell for the quarters is carved together with the journeyman."],["Glocke am Pfosten","Auf die kleine Glocke links oben schlug der Schmied die Stunden. Die Glocke für die Viertel ist beim Gesellen geschnitzt."]],madona:["g",["Trůnící Madona","Seděla uprostřed pravé strany a nehýbala se."],["Enthroned Madonna","She sat in the middle of the right side and did not move."],["Thronende Madonna","Sie saß in der Mitte der rechten Seite und bewegte sich nicht."]],kralove:["f",["Tři králové","Při druhé polední skladbě obcházeli trůn Madony. V modelu stojí, který z nich je zrovna v okně, je domněnka."],["The Three Kings","They walked round the Madonna’s throne during the second tune at noon. In the model they stand still; which of them is just at the window is conjecture."],["Die Heiligen Drei Könige","Beim zweiten Stück am Mittag umschritten sie den Thron der Madonna. Im Modell stehen sie still, wer gerade am Fenster steht, ist eine Vermutung."]],utek:["k",["Útěk do Egypta","Skupina nad Madonou, vyjížděla při druhé polední skladbě."],["Flight into Egypt","The group above the Madonna; it came out during the second tune at noon."],["Flucht nach Ägypten","Die Gruppe über der Madonna, sie erschien beim zweiten Stück am Mittag."]],pastyrek:["f",["Pastýřek","Po odbití poledne zahrál na šalmaj. Šest krátkých skladeb pro něj složil Wladimir Labler."],["Shepherd boy","After noon had struck he played his shawm. Wladimir Labler wrote six short pieces for him."],["Hirtenknabe","Nach dem Mittagsschlag spielte er auf der Schalmei. Sechs kurze Stücke schrieb Wladimir Labler für ihn."]],mnich:["f",["Mnich","Stařec odpočítával na růženci hodiny, které kovář odbíjel."],["Monk","The old man counted on his rosary the hours struck by the smith."],["Mönch","Der Greis zählte am Rosenkranz die Stunden, die der Schmied schlug."]],kohout:["c",["Kohout","Polední hru zakončil trojím zakokrháním. Měl vlastní stroj."],["Cock","It ended the noon performance by crowing three times. It had a movement of its own."],["Hahn","Er beschloss das Mittagsspiel mit dreimaligem Krähen. Er hatte ein eigenes Werk."]],balkon:["o",["Balkon","Římsa s řezanou krajkou, na které stojí figury."],["Balcony","A cornice with carved lace on which the figures stand."],["Balkon","Ein Gesims mit geschnitzter Spitze, auf dem die Figuren stehen."]],dvere:["o",["Okno pro figury","Oblouk s vimperkem, ve kterém se objevovaly pohyblivé figury."],["Window for the figures","A gabled arch in which the moving figures appeared."],["Fenster für die Figuren","Ein Bogen mit Wimperg, in dem die beweglichen Figuren erschienen."]],kruzba:["o",["Kružby a oslí oblouk","Novogotická řezba, kterou podle Dammerova návrhu vyřezal Franz Celler."],["Tracery and ogee arch","Neo-Gothic carving by Franz Celler after a design by Robert Dammer."],["Maßwerk und Kielbogen","Neugotische Schnitzerei von Franz Celler nach einem Entwurf Robert Dammers."]],nika:["h",["Tmavé pozadí","Prostor za figurami. Dráhy, po kterých jezdily, v modelu nejsou."],["Dark background","The space behind the figures. The tracks on which they moved are not in the model."],["Dunkler Hintergrund","Der Raum hinter den Figuren. Die Bahnen, auf denen sie fuhren, sind nicht im Modell."]],stenapole:["o",["Stěna figurálního patra","Dřevěná stěna s okny pro figury."],["Wall of the figure storey","The wooden wall with windows for the figures."],["Wand des Figurengeschosses","Die hölzerne Wand mit Fenstern für die Figuren."]],letopocty1898:["d",["Letopočty 1420–1898","Rok, do kterého pověst klade první orloj, a rok nového. Po stranách dva malé štítky, jejich barvy jsou domněnka."],["The years 1420–1898","The year in which legend places the first clock and the year of the new one. The colours of the two small shields are conjecture."],["Jahreszahlen 1420–1898","Das Jahr, in das die Sage die erste Uhr setzt, und das Jahr der neuen. Die Farben der beiden kleinen Schilde sind eine Vermutung."]],letopocty1926:["d",["Letopočty 1420–1898 a 1926","Pod starší letopočty přibyly zlacené číslice roku, kdy orloj přemaloval Jano Köhler."],["The years 1420–1898 and 1926","Below the older years, gilded figures were added for the year in which Jano Köhler repainted the clock."],["Jahreszahlen 1420–1898 und 1926","Unter die älteren Jahreszahlen kamen vergoldete Ziffern für das Jahr, in dem Jano Köhler die Uhr neu ausmalte."]],mesdeska1898:["m",["Deska s Lunou","Krycí deska z roku 1898 se dochovala, Bitterlichovu Lunu na ní ale roku 1926 překryl nový nátěr. Obraz v modelu vytvořila umělá inteligence, není to kopie původní malby. Postoj, mrak za hlavou, hvězdy a mrak vpravo odpovídají fotografii. Tvář, barvy, drapérie, ruka u brady a krajina jsou domněnka."],["Board with Luna","The cover board of 1898 has survived, but Bitterlich’s Luna on it was painted over in 1926. The picture in the model was made by artificial intelligence; it is not a copy of the original painting. Her pose, the cloud behind her head, the stars and the cloud on the right agree with a photograph. Her face, the colours, the drapery, the hand at her chin and the landscape are conjecture."],["Tafel mit Luna","Die Deckplatte von 1898 ist erhalten, Bitterlichs Luna darauf wurde aber 1926 übermalt. Das Bild im Modell hat künstliche Intelligenz erzeugt, es ist keine Kopie der ursprünglichen Malerei. Haltung, Wolke hinter dem Kopf, Sterne und die Wolke rechts entsprechen einer Fotografie. Gesicht, Farben, Faltenwurf, die Hand am Kinn und die Landschaft sind Vermutung."]],mesdeska1926:["d",["Krycí deska měsíčního okna","Köhler dal desce z roku 1898 modrý, šedý a nakonec černý nátěr. Deska se dochovala v olomouckém muzeu."],["Cover board of the Moon window","Köhler gave the board of 1898 a blue, a grey and finally a black coat. It survives in the Olomouc museum."],["Deckplatte des Mondfensters","Köhler gab der Tafel von 1898 einen blauen, einen grauen und zuletzt einen schwarzen Anstrich. Sie ist im Olmützer Museum erhalten."]],luna1898:["o",["Měsíc","Měsíc s malovanou tváří za hrby desky. Co viditelné není, je domyšlené. Jak se otáčel, prameny nepíšou, proto stojí."],["The Moon","The Moon with a painted face behind the humps of the board. What cannot be seen is made up. The sources do not say how it turned, so it stands still."],["Der Mond","Der Mond mit gemaltem Gesicht hinter den Höckern der Tafel. Was nicht zu sehen ist, ist ergänzt. Wie er sich drehte, sagen die Quellen nicht, daher steht er still."]],luna1926:["o",["Měsíc","Srpek je podle jednoho ze snímků po roce 1926. Jak se kotouč otáčel, prameny nepíšou, proto stojí."],["The Moon","The crescent follows one of the photographs taken after 1926. The sources do not say how the disc turned, so it stands still."],["Der Mond","Die Sichel folgt einer der Aufnahmen nach 1926. Wie sich die Scheibe drehte, sagen die Quellen nicht, daher steht sie still."]],hornir:["o",["Rámy horních obrazů","Dřevěné rámy kolem horních obrazů a měsíčního okna."],["Frames of the upper pictures","Wooden frames around the upper pictures and the Moon window."],["Rahmen der oberen Bilder","Holzrahmen um die oberen Bilder und das Mondfenster."]],horni_L1898:["m",["Skupina u balustrády","Bitterlichovy postavy ve starých krojích se opírají o gotické zábradlí."],["Group at the balustrade","Bitterlich’s figures in old costume lean on a Gothic parapet."],["Gruppe an der Balustrade","Bitterlichs Figuren in alter Tracht lehnen an einer gotischen Brüstung."]],horni_P1898:["m",["Skupina u balustrády","Protějšek levého obrazu, tři muži v rozhovoru."],["Group at the balustrade","The counterpart of the picture on the left, three men in conversation."],["Gruppe an der Balustrade","Das Gegenstück zum linken Bild, drei Männer im Gespräch."]],horni_L1926:["m",["Olomoučtí měšťané","Köhlerovy postavy v krojích ze 14. až 19. století, za nimi věž svatého Mořice."],["Townspeople of Olomouc","Köhler’s figures in costumes of the 14th to 19th centuries, behind them the tower of Saint Maurice."],["Olmützer Bürger","Köhlers Figuren in Trachten des 14. bis 19. Jahrhunderts, hinter ihnen der Turm von Sankt Mauritz."]],horni_P1926:["e",["Olomoučtí měšťané","Köhlerovy postavy v krojích ze 14. až 19. století, za nimi sloup Nejsvětější Trojice."],["Townspeople of Olomouc","Köhler’s figures in costumes of the 14th to 19th centuries, behind them the Holy Trinity Column."],["Olmützer Bürger","Köhlers Figuren in Trachten des 14. bis 19. Jahrhunderts, hinter ihnen die Dreifaltigkeitssäule."]],luneta1898:["n",["Strabón a Ptolemaios","Dva antičtí zeměpisci u glóbu."],["Strabo and Ptolemy","The two ancient geographers at a globe."],["Strabo und Ptolemäus","Die beiden antiken Geographen an einem Globus."]],luneta1926:["n",["Strabón a Ptolemaios","Pod obrazem stojí STRABO : PTOLOMEUS. Nápis a členění stěny ukazuje fotografie, malba sama je na ní tmavá."],["Strabo and Ptolemy","Below the picture stands STRABO : PTOLOMEUS. The photograph shows the inscription and the division of the wall; the painting itself is dark."],["Strabo und Ptolemäus","Unter dem Bild steht STRABO : PTOLOMEUS. Die Aufnahme zeigt Inschrift und Gliederung der Wand, die Malerei selbst ist darauf dunkel."]],klenba1898:["n",["Apollo s Múzou a Pegasem","Bitterlichova malba na klenbě převzala námět barokní výzdoby."],["Apollo with a Muse and Pegasus","Bitterlich’s painting on the vault took up the subject of the Baroque decoration."],["Apollo mit Muse und Pegasus","Bitterlichs Gemälde im Gewölbe übernahm das Thema der barocken Ausmalung."]],klenba1926:["o",["Klenba s kružbou","Tmavá plocha se světlou malovanou kružbou, překreslená z fotografie."],["Vault with tracery","A dark surface with light painted tracery, redrawn from a photograph."],["Gewölbe mit Maßwerk","Eine dunkle Fläche mit hell gemaltem Maßwerk, nach einer Fotografie gezeichnet."]],bok_L1898:["n",["Umění a vědy vlevo","Shora Aritmetika, Astronomie, Architektura s Mechanikou a Hudba. Už roku 1899 byly boční malby zase poškozené."],["Arts and sciences on the left","From the top Arithmetic, Astronomy, Architecture with Mechanics, and Music. By 1899 the side paintings were damaged again."],["Künste und Wissenschaften links","Von oben Arithmetik, Astronomie, Architektur mit Mechanik und Musik. Schon 1899 waren die seitlichen Malereien wieder beschädigt."]],bok_P1898:["n",["Umění a vědy vpravo","Shora Rétorika, Geografie s Geometrií, Gramatika a Píle."],["Arts and sciences on the right","From the top Rhetoric, Geography with Geometry, Grammar, and Diligence."],["Künste und Wissenschaften rechts","Von oben Rhetorik, Geographie mit Geometrie, Grammatik und Fleiß."]],bok_L1926:["n",["Umění a vědy vlevo","Köhler obrazy zmenšil, zarámoval a opatřil nápisy. Pořadí polí je domněnka a portrét starosty Engela, který tu byl také, v modelu chybí."],["Arts and sciences on the left","Köhler made the pictures smaller, framed them and gave them captions. Their order is conjecture, and the portrait of mayor Engel, which was here too, is missing in the model."],["Künste und Wissenschaften links","Köhler verkleinerte die Bilder, rahmte sie und versah sie mit Inschriften. Ihre Reihenfolge ist eine Vermutung, das Bildnis des Bürgermeisters Engel, das auch hier war, fehlt im Modell."]],bok_P1926:["n",["Umění a vědy vpravo","Köhler obrazy zmenšil, zarámoval a opatřil nápisy. Pořadí polí je domněnka a portrét starosty Fischera, který tu byl také, v modelu chybí."],["Arts and sciences on the right","Köhler made the pictures smaller, framed them and gave them captions. Their order is conjecture, and the portrait of mayor Fischer, which was here too, is missing in the model."],["Künste und Wissenschaften rechts","Köhler verkleinerte die Bilder, rahmte sie und versah sie mit Inschriften. Ihre Reihenfolge ist eine Vermutung, das Bildnis des Bürgermeisters Fischer, das auch hier war, fehlt im Modell."]],zadni:["h",["Zadní stěna výklenku","Zeď, za kterou stály stroje."],["Back wall of the niche","The wall behind which the movements stood."],["Rückwand der Nische","Die Wand, hinter der die Uhrwerke standen."]],podlaha:["v",["Podlaha výklenku","Dlažba za mříží."],["Floor of the niche","The paving behind the grille."],["Boden der Nische","Das Pflaster hinter dem Gitter."]],mriz:["d",["Mříž","Kovaná gotická mříž od Johanna Lefendy podle Dammerova výkresu. Podrobnosti dolního pásu jsou domněnka."],["Grille","A wrought Gothic grille by Johann Lefenda after a drawing by Robert Dammer. The details of the lower band are conjecture."],["Gitter","Ein geschmiedetes gotisches Gitter von Johann Lefenda nach einer Zeichnung Robert Dammers. Einzelheiten des unteren Bandes sind Vermutung."]],podezdivka:["o",["Podezdívka mříže","Kamenná zídka s patkami pod sloupky mříže."],["Base of the grille","A low stone wall with footings under the posts of the grille."],["Sockel des Gitters","Eine niedrige Steinmauer mit Füßen unter den Pfosten des Gitters."]],znak1898:["h",["Městský znak ve štítu","Šachovaná orlice s písmeny F. M. T. je doložená, kresba je převzatá z orlice z doby po roce 1926."],["Town arms in the gable","The chequered eagle with the letters F. M. T. is documented; the drawing is taken from the eagle of the time after 1926."],["Stadtwappen im Giebel","Der geschachte Adler mit den Buchstaben F. M. T. ist belegt, die Zeichnung ist vom Adler aus der Zeit nach 1926 übernommen."]],znak1926:["p",["Městský znak ve štítu","Šachovaná orlice s písmeny S P Q O. Horní část je na snímku uříznutá, hlavy a horní křídla jsou proto domněnka."],["Town arms in the gable","The chequered eagle with the letters S P Q O. The photograph cuts off the upper part, so the head and the upper wings are conjecture."],["Stadtwappen im Giebel","Der geschachte Adler mit den Buchstaben S P Q O. Der obere Teil ist auf der Aufnahme abgeschnitten, Kopf und obere Flügel sind daher Vermutung."]],portal:["v",...Hn.portal.slice(1)],stitu:["v",...Hn.stitu.slice(1)],vez:Hn.vez,veznihodiny:Hn.veznihodiny,okno:Hn.okno,strecha:Hn.strecha,radnice:Hn.radnice,namesti:["x",...Hn.namesti.slice(1)],kram1898:["v",["Krámky","Řada obchodů s terasou před přízemím radnice. Vývěsky a zboží jsou jen kulisa."],["Shops","A row of shops with a terrace in front of the ground floor of the town hall. Signs and goods are only a backdrop."],["Läden","Eine Reihe von Läden mit Terrasse vor dem Erdgeschoss des Rathauses. Schilder und Waren sind nur Kulisse."]],kram1926:["t",["Krámky vpravo","Krámek se zábradlím vpravo od portálu zůstal, krámky vlevo zmizely."],["Shops on the right","The shop with the railing to the right of the portal stayed; those on the left were gone."],["Läden rechts","Der Laden mit dem Geländer rechts vom Portal blieb, die Läden links waren verschwunden."]],chodnik:["p",["Chodník","Deskový chodník s obrubníkem, dlažba náměstí je o 14 cm výš než v 19. století."],["Pavement","A slab pavement with a kerb; the paving of the square lies 14 cm higher than in the 19th century."],["Gehsteig","Ein Plattenweg mit Bordstein, das Pflaster des Platzes liegt 14 cm höher als im 19. Jahrhundert."]],prestavba:["p",["Přestavěné průčelí","Obě okna, nárožní kvádry a svod vedle portálu jsou z přestavby radnice v letech 1902 až 1904."],["Rebuilt front","Both windows, the quoins and the drainpipe beside the portal date from the rebuilding of the town hall in 1902–1904."],["Umgebaute Fassade","Beide Fenster, die Eckquader und das Fallrohr neben dem Portal stammen vom Umbau des Rathauses 1902 bis 1904."]],vezicka:["p",["Věžička nad svodem","Její špička leží nad okrajem obou fotografií, je proto domyšlená."],["Turret above the drainpipe","Its top lies above the edge of both photographs and is made up."],["Türmchen über dem Fallrohr","Die Spitze liegt über dem Rand beider Aufnahmen und ist ergänzt."]],lucerna:["p",["Lucerna","Místo na kraji chodníku je odečtené ze dvou fotografií."],["Street lamp","Its place at the edge of the pavement was read from two photographs."],["Laterne","Ihr Platz am Rand des Gehsteigs ist aus zwei Aufnahmen abgelesen."]],markyza:["p",["Markýza krámku","Stínila vchod do krámku vpravo od portálu."],["Awning of the shop","It shaded the door of the shop to the right of the portal."],["Markise des Ladens","Sie beschattete die Tür des Ladens rechts vom Portal."]],vlevo:["p",["Zeď vlevo od portálu","Místo krámků tu byla zeď s vodorovnými pásy a dveřmi."],["Wall to the left of the portal","In place of the shops there was a wall with horizontal bands and a door."],["Wand links vom Portal","Anstelle der Läden stand hier eine Wand mit waagrechten Bändern und einer Tür."]],vyveska:["p",["Vývěska krámku","Jméno majitelky je čtené z fotografie, písmo je náhradní."],["Shop sign","The owner’s name was read from the photograph; the lettering is a substitute."],["Ladenschild","Der Name der Besitzerin ist von der Aufnahme abgelesen, die Schrift ist ein Ersatz."]]},Rd=(e)=>(dy.find(([t])=>t.test(e))||[])[1],kl=(e,t)=>Ad[e+t]||Ad[e];var ti={...Td,title:["Novogotický orloj v olomoucké radnici","The neo-Gothic clock of the Olomouc town hall","Die neugotische Uhr am Olmützer Rathaus"],name1898:["Novogotický orloj, 1898","The neo-Gothic clock, 1898","Die neugotische Uhr, 1898"],name1926:["Orloj první republiky, 1926","The clock of the First Republic, 1926","Die Uhr der Ersten Republik, 1926"],rStar:["Hvězdný čas","Sidereal time","Sternzeit"],rRing:["Den v roce","Day of the year","Tag im Jahr"],rEarth:["Země ve znamení","Earth in the sign of","Erde im Zeichen"],rTime:["Hodiny a minuty","Hours and minutes","Stunden und Minuten"],rSun:["Sluneční ciferník","Solar dial","Sonnenzifferblatt"],rWeek:["Den v týdnu","Day of the week","Wochentag"],rDate:["Datum a měsíc","Date and month","Datum und Monat"],moves1:["Ručky, planety, hvězdný kotouč a kalendář se otáčejí tak, jak to popisují prameny z let 1898 až 1928. Planety i Měsíc u Země jdou rovnoměrně svými skutečnými oběžnými dobami, od polohy na obloze se proto trochu liší. Smysl otáčení hvězdného kotouče je dnešní volba.","The hands, the planets, the star disc and the calendar turn as the sources of 1898 to 1928 describe. The planets and the Moon at the Earth move uniformly with their true orbital periods and so differ a little from their places in the sky. The sense in which the star disc turns is a present-day choice.","Zeiger, Planeten, Sternscheibe und Kalender drehen sich so, wie es die Quellen von 1898 bis 1928 beschreiben. Die Planeten und der Mond bei der Erde laufen gleichmäßig mit ihren wahren Umlaufzeiten und weichen daher etwas von ihrem Ort am Himmel ab. Der Drehsinn der Sternscheibe ist eine heutige Wahl."],moves2:["Figury, andělé a Měsíc v horním okně stojí. Prameny píšou, co se v poledne dělo, ale dráhy figur ani převod k Měsíci nepopisují.","The figures, the angels and the Moon in the upper window stand still. The sources tell what happened at noon, but describe neither the paths of the figures nor the gearing of the Moon.","Figuren, Engel und der Mond im oberen Fenster stehen still. Die Quellen berichten, was am Mittag geschah, beschreiben aber weder die Bahnen der Figuren noch das Getriebe des Mondes."],author:["© 2026–2027 David Knespl. Autoři orloje z roku 1898: návrh Holitzky a Robert Dammer, malby Richard Bitterlich, figury Bernhard Hoetger, řezby Franz Celler, stroje Ed. Korfhage & Söhne; malby z let 1925–1927 Jano Köhler. Prameny: Deutsche Uhrmacher-Zeitung 1899, Borrée 1898, Parsch 1900, Nešpor 1928, Drábek 1957, Janus Hlavičková a kol. (doi 10.35686/1934202019).","© 2026–2027 David Knespl. Makers of the clock of 1898: design by Holitzky and Robert Dammer, paintings by Richard Bitterlich, figures by Bernhard Hoetger, carving by Franz Celler, movements by Ed. Korfhage & Söhne; paintings of 1925–1927 by Jano Köhler. Sources: Deutsche Uhrmacher-Zeitung 1899, Borrée 1898, Parsch 1900, Nešpor 1928, Drábek 1957, Janus Hlavičková et al. (doi 10.35686/1934202019).","© 2026–2027 David Knespl. Urheber der Uhr von 1898: Entwurf Holitzky und Robert Dammer, Malereien Richard Bitterlich, Figuren Bernhard Hoetger, Schnitzereien Franz Celler, Werke Ed. Korfhage & Söhne; Malereien von 1925–1927 Jano Köhler. Quellen: Deutsche Uhrmacher-Zeitung 1899, Borrée 1898, Parsch 1900, Nešpor 1928, Drábek 1957, Janus Hlavičková u. a. (doi 10.35686/1934202019)."],lib:["Prostor vykresluje knihovna three.js (licence MIT).","The scene is drawn by the three.js library (MIT licence).","Den Raum zeichnet die Bibliothek three.js (MIT-Lizenz)."],hP:["přepne podobu 1898 a 1926","switches between 1898 and 1926","wechselt zwischen 1898 und 1926"],aPlanets:["Měsíc za sekundu","A month a second","Ein Monat pro Sekunde"],aGlass:["Odstranit sklo","Remove the glass","Glas entfernen"],aGlassBack:["Vrátit sklo","Put the glass back","Glas wieder einsetzen"],aGrille:["Skrýt mříž","Hide grille","Gitter ausblenden"],aGrilleBack:["Zobrazit mříž","Show grille","Gitter einblenden"]},El={celek:{b:["Celek","Whole","Ganzes"],h1898:["Líc orloje v roce 1898","The front in 1898","Die Schauseite 1898"],h1926:["Líc orloje v roce 1926","The front in 1926","Die Schauseite 1926"],t1898:["Nový orloj odhalili 22. května 1898. Dole je kalendář, nad ním planetárium se čtyřmi malými ciferníky, výš zvonkohra s anděly, figury a nahoře okno s Měsícem. Stroje dodala firma Korfhage z vestfálského Bueru.","The new clock was unveiled on 22 May 1898. At the bottom is the calendar, above it the planetarium with four small dials, higher up the carillon with its angels, the figures, and at the top the window with the Moon. The movements came from the Korfhage firm of Buer in Westphalia.","Die neue Uhr wurde am 22. Mai 1898 enthüllt. Unten ist der Kalender, darüber das Planetarium mit vier kleinen Zifferblättern, weiter oben das Glockenspiel mit den Engeln, die Figuren und ganz oben das Fenster mit dem Mond. Die Werke lieferte die Firma Korfhage aus Buer in Westfalen."],t1926:["Stroje, řezby i figury z roku 1898 zůstaly. Jano Köhler nahradil starší malby vlastními, na místo Marie Terezie přišla Alegorie Moravy a v poledne zněly české a slovenské písně. Hnědý odstín dřeva je domněnka.","The movements, carvings and figures of 1898 stayed. Jano Köhler replaced the older paintings with his own, the Allegory of Moravia took the place of Maria Theresa, and Czech and Slovak songs were played at noon. The brown shade of the wood is conjecture.","Werke, Schnitzereien und Figuren von 1898 blieben. Jano Köhler ersetzte die älteren Malereien durch eigene, an die Stelle Maria Theresias trat die Allegorie Mährens, und am Mittag erklangen tschechische und slowakische Lieder. Der braune Ton des Holzes ist eine Vermutung."]},hodiny:{b:["Hodiny a minuty","Hours and minutes","Stunden und Minuten"],h:["Levé ciferníky","The left dials","Die linken Zifferblätter"],t:["Dole hodiny, nahoře minuty, každé na vlastním ciferníku a s jedinou ručkou. Poháněl je jicí stroj stejně jako oba ciferníky vpravo.","Hours below, minutes above, each on a dial of its own with a single hand. They were driven by the going train, like the two dials on the right.","Unten die Stunden, oben die Minuten, jeweils auf einem eigenen Zifferblatt mit nur einem Zeiger. Sie trieb das Gehwerk an, ebenso wie die beiden Zifferblätter rechts."],act:"aHour"},hvezdy:{b:["Hvězdný čas","Sidereal time","Sternzeit"],h:["Pravé ciferníky","The right dials","Die rechten Zifferblätter"],t:["Nahoře hvězdný čas: ručka oběhne 24 hodin asi o čtyři minuty rychleji než Slunce a uprostřed se otáčí modrý kotouč se severní oblohou. Dole je 24 hodin slunečního dne, půlnoc nahoře.","Above, sidereal time: the hand runs through 24 hours some four minutes faster than the Sun, and a blue disc with the northern sky turns in the middle. Below are the 24 hours of the solar day, midnight at the top.","Oben die Sternzeit: Der Zeiger durchläuft 24 Stunden rund vier Minuten schneller als die Sonne, und in der Mitte dreht sich eine blaue Scheibe mit dem Nordhimmel. Unten sind die 24 Stunden des Sonnentags, Mitternacht oben."],act:"aDay"},planety:{b:["Planetárium","Planetarium","Planetarium"],h:["Planetárium","The planetarium","Das Planetarium"],t1898:["Šest planet obíhá Slunce proti směru hodin, Merkur za 88 dní, Saturn asi za 29 a půl roku, a kolem Země krouží malý Měsíc. Země ukazuje měsíc a znamení. Postavení planet je dnešní výpočet, jak byly nastavené v roce 1898, nevíme.","Six planets revolve around the Sun counterclockwise, Mercury in 88 days, Saturn in about 29 and a half years, and a small Moon circles the Earth. The Earth shows the month and the sign. The positions are computed today; how they were set in 1898 is not known.","Sechs Planeten umlaufen die Sonne gegen den Uhrzeigersinn, Merkur in 88 Tagen, Saturn in etwa 29 und einem halben Jahr, und ein kleiner Mond kreist um die Erde. Die Erde zeigt Monat und Zeichen. Die Stellungen sind heute berechnet, wie sie 1898 eingestellt waren, wissen wir nicht."],t1926:["Šest planet obíhá Slunce proti směru hodin, Merkur za 88 dní, Saturn asi za 29 a půl roku, a kolem Země krouží malý Měsíc. Země ukazuje měsíc a znamení. Postavení planet je dnešní výpočet. Na jednom dobovém snímku odpovídají čtyři ručky srpnu 1929.","Six planets revolve around the Sun counterclockwise, Mercury in 88 days, Saturn in about 29 and a half years, and a small Moon circles the Earth. The Earth shows the month and the sign. The positions are computed today. On one period photograph four of the hands agree with August 1929.","Sechs Planeten umlaufen die Sonne gegen den Uhrzeigersinn, Merkur in 88 Tagen, Saturn in etwa 29 und einem halben Jahr, und ein kleiner Mond kreist um die Erde. Die Erde zeigt Monat und Zeichen. Die Stellungen sind heute berechnet. Auf einer alten Aufnahme passen vier Zeiger zum August 1929."],act:"aPlanets"},kalendar:{b:["Kalendář","Calendar","Kalender"],h:["Kalendář","The calendar","Der Kalender"],t:["Prstenec s 365 dny se každou půlnoc posune o jeden den, 29. února stojí. Dnešní den ukazuje tyčkou anděl vlevo. Malé ručky uprostřed ukazují den v týdnu, datum a měsíc.","The ring with 365 days moves on by one day every midnight and stands still on 29 February. The angel on the left points to the day with a rod. The small hands in the centre show the day of the week, the date and the month.","Der Ring mit 365 Tagen rückt jede Mitternacht um einen Tag weiter, am 29. Februar steht er. Den Tag zeigt links ein Engel mit seinem Stab. Die kleinen Zeiger in der Mitte zeigen Wochentag, Datum und Monat."],act:"aMidnight"},andele:{b:["Zvonkohra","Carillon","Glockenspiel"],h:["Andělé se zvonky","The angels and their bells","Die Engel mit den Glocken"],t1898:["Šestnáct andělů hru jen předstíralo. Za stěnou hrál válec s více než jedenácti tisíci kolíčků na šestnáct zvonů, mimo jiné rakouskou hymnu Zachovej nám, Hospodine, Tichou noc, O sanctissima a píseň o princi Evženovi.","The sixteen angels only pretended to play. Behind the wall a cylinder with more than eleven thousand pins played sixteen bells: among other tunes the Austrian anthem, Silent Night, O sanctissima and the song of Prince Eugene.","Die sechzehn Engel spielten nur zum Schein. Hinter der Wand spielte eine Walze mit mehr als elftausend Stiften auf sechzehn Glocken, unter anderem die österreichische Hymne, Stille Nacht, O sanctissima und das Lied vom Prinzen Eugen."],t1926:["Andělé, zvony i hrací válec zůstaly, od roku 1918 ale zvonkohra hrála jen v poledne: Kde domov můj, Nad Tatrou sa blýska, Moravo, Moravo a O sanctissima.","The angels, the bells and the cylinder stayed, but from 1918 the carillon played only at noon: Kde domov můj, Nad Tatrou sa blýska, Moravo, Moravo and O sanctissima.","Engel, Glocken und Walze blieben, doch ab 1918 spielte das Glockenspiel nur noch am Mittag: Kde domov můj, Nad Tatrou sa blýska, Moravo, Moravo und O sanctissima."]},levo:{b:["Figury vlevo","Figures on the left","Figuren links"],h:["Svatý Jiří a Rudolf Habsburský","Saint George and Rudolf of Habsburg","Heiliger Georg und Rudolf von Habsburg"],t:["Uprostřed stál svatý Jiří s drakem, kolem něj obcházel Rudolf s koněm a kněz s ministrantem. Nad nimi se ukazovali Adam a Eva, zatím jen jako náhradní tvar. Nahoře tovaryš tloukl čtvrti a kovář hodiny.","In the middle stood Saint George with the dragon; Rudolf with his horse and a priest with a server moved round him. Above them Adam and Eve appeared, here only as a substitute shape. At the top the journeyman struck the quarters and the smith the hours.","In der Mitte stand der heilige Georg mit dem Drachen, um ihn zogen Rudolf mit dem Pferd und ein Priester mit Ministrant. Darüber erschienen Adam und Eva, hier vorerst nur als Ersatzform. Oben schlug der Geselle die Viertel und der Schmied die Stunden."]},figvpravo:{b:["Figury vpravo","Figures on the right","Figuren rechts"],h:["Madona a Tři králové","The Madonna and the Three Kings","Madonna und die Heiligen Drei Könige"],t:["Uprostřed trůnila Madona, kolem ní obcházeli Tři králové a nad ní vyjížděl Útěk do Egypta. Nahoře stojí pastýřek s šalmají, kohout a mnich, který na růženci odpočítával hodiny.","In the middle sat the Madonna; the Three Kings walked round her, and above her came the Flight into Egypt. At the top stand the shepherd boy with his shawm, the cock, and the monk who counted the hours on his rosary.","In der Mitte thronte die Madonna, um sie zogen die Heiligen Drei Könige, und über ihr erschien die Flucht nach Ägypten. Oben stehen der Hirtenknabe mit der Schalmei, der Hahn und der Mönch, der am Rosenkranz die Stunden zählte."]},poledne:{b:["Polední hra","Noon performance","Mittagsspiel"],h:["Co se dělo v poledne","What happened at noon","Was am Mittag geschah"],t:["Tovaryš odbil čtvrti, kovář hodiny, pastýřek zahrál a zvonkohra spustila tři skladby: při první obcházely figury vlevo, při druhé vpravo, při třetí všechny. Nakonec třikrát zakokrhal kohout. V modelu figury stojí, jejich dráhy prameny nepopisují.","The journeyman struck the quarters, the smith the hours, the shepherd played, and the carillon began three tunes: during the first the figures on the left moved, during the second those on the right, during the third all of them. At the end the cock crowed three times. In the model the figures stand still; the sources do not describe their paths.","Der Geselle schlug die Viertel, der Schmied die Stunden, der Hirte spielte, und das Glockenspiel begann drei Stücke: Beim ersten bewegten sich die Figuren links, beim zweiten die rechts, beim dritten alle. Zuletzt krähte der Hahn dreimal. Im Modell stehen die Figuren still, ihre Bahnen beschreiben die Quellen nicht."]},horni:{b:["Horní obrazy","Upper pictures","Obere Bilder"],h1898:["Marie Terezie a Bitterlichovy obrazy","Maria Theresa and Bitterlich’s pictures","Maria Theresia und Bitterlichs Bilder"],h1926:["Alegorie Moravy a olomoučtí měšťané","The Allegory of Moravia and the townspeople","Allegorie Mährens und Olmützer Bürger"],t1898:["Dole Marie Terezie v životní velikosti, po stranách lidé ve starých krojích u gotického zábradlí. Na klenbě Apollo s Múzou a Pegasem, pod ní Strabón a Ptolemaios. Podobu klenby a lunety žádný snímek neukazuje.","Below, Maria Theresa life-size; at the sides, people in old costume at a Gothic parapet. In the vault Apollo with a Muse and Pegasus, below it Strabo and Ptolemy. No photograph shows what the vault and the lunette looked like.","Unten Maria Theresia in Lebensgröße, seitlich Menschen in alter Tracht an einer gotischen Brüstung. Im Gewölbe Apollo mit Muse und Pegasus, darunter Strabo und Ptolemäus. Wie Gewölbe und Lünette aussahen, zeigt keine Fotografie."],t1926:["Dole Morava jako žena v knížecí koruně se šachovanou orlicí na štítě. Po stranách měšťané v krojích 14. až 19. století s věží svatého Mořice a sloupem Nejsvětější Trojice. Alegorie i pravý obraz jsou v muzeu.","Below, Moravia as a woman in a princely crown with the chequered eagle on her shield. At the sides, townspeople in costumes of the 14th to 19th centuries with the tower of Saint Maurice and the Holy Trinity Column. The Allegory and the picture on the right are in the museum.","Unten Mähren als Frau mit Fürstenkrone und dem geschachten Adler im Schild. Seitlich Bürger in Trachten des 14. bis 19. Jahrhunderts mit dem Turm von Sankt Mauritz und der Dreifaltigkeitssäule. Die Allegorie und das rechte Bild sind im Museum."]},mesic:{b:["Měsíc","Moon","Mond"],h:["Okno s Měsícem","The Moon window","Das Mondfenster"],t1898:["Měsíc s malovanou tváří vystupuje zpoza hrbů krycí desky, na kterou Bitterlich namaloval Lunu. Deska se dochovala, roku 1926 ji ale Köhler přemaloval. Barvy Luny jsou domněnka.","The Moon with its painted face rises behind the humps of the cover board on which Bitterlich painted Luna. The board has survived, but Köhler painted it over in 1926. Luna’s colours are conjecture.","Der Mond mit gemaltem Gesicht steigt hinter den Höckern der Deckplatte auf, auf die Bitterlich Luna malte. Die Platte ist erhalten, wurde aber 1926 von Köhler übermalt. Die Farben der Luna sind Vermutung."],t1926:["Desku s Bitterlichovou Lunou přemaloval Köhler modře, šedě a nakonec černě a přibyl na ni zlacený letopočet 1926. Deska se dochovala. Jak se Měsíc za ní otáčel, prameny nepíšou, proto stojí.","Köhler painted the board with Bitterlich’s Luna over in blue, grey and finally black, and the gilded year 1926 was added. The board has survived. The sources do not say how the Moon behind it turned, so it stands still.","Die Tafel mit Bitterlichs Luna übermalte Köhler blau, grau und zuletzt schwarz, dazu kam die vergoldete Jahreszahl 1926. Die Tafel ist erhalten. Wie sich der Mond dahinter drehte, sagen die Quellen nicht, daher steht er still."]},malby:{b:["Boční stěny","Side walls","Seitenwände"],h:["Umění a vědy","Arts and sciences","Künste und Wissenschaften"],t1898:["Richard Bitterlich namaloval po stranách výklenku umění a vědy, náměty převzal ze starší výzdoby. Už roku 1899 byly malby zase poškozené a žádný snímek je zřetelně neukazuje, provedení je proto domněnka.","Richard Bitterlich painted the arts and sciences on the sides of the niche, taking the subjects from the older decoration. By 1899 the paintings were damaged again, and no photograph shows them clearly, so the execution is conjecture.","Richard Bitterlich malte an die Seiten der Nische die Künste und Wissenschaften, die Themen übernahm er aus der älteren Ausmalung. Schon 1899 waren die Malereien wieder beschädigt, und keine Fotografie zeigt sie deutlich, die Ausführung ist daher eine Vermutung."],t1926:["Jano Köhler obrazy umění a věd zmenšil, dal je do rámů a připsal názvy. Byly tu i portréty starostů Engela a Fischera a dva učenci. Jejich místo ani podobu neznáme, v modelu proto chybějí.","Jano Köhler made the pictures of the arts and sciences smaller, set them in frames and added their names. There were also portraits of mayors Engel and Fischer and of two scholars. Neither their place nor their look is known, so they are missing in the model.","Jano Köhler verkleinerte die Bilder der Künste und Wissenschaften, setzte sie in Rahmen und schrieb ihre Namen dazu. Hier waren auch Bildnisse der Bürgermeister Engel und Fischer und zweier Gelehrter. Weder Ort noch Aussehen sind bekannt, im Modell fehlen sie daher."],act:"aWall"},dole:{b:["Dolní obrazy","Lower pictures","Untere Bilder"],h1898:["Pověst o mistru Pohlovi","The legend of Master Pohl","Die Sage vom Meister Pohl"],h1926:["Pověst o mistru Hanušovi","The legend of Master Hanuš","Die Sage vom Meister Hanuš"],t1898:["Vlevo mistr v dílně, vpravo oslepený u svého rozbitého díla. Pověst klade stavbu orloje do let kolem 1420, prameny takového hodináře neznají. Uprostřed je deska s Goethovým veršem. Kovaná mříž je nová, nahradila prostou z 19. století.","On the left the master in his workshop, on the right blinded beside his broken work. The legend places the building of the clock around 1420; the sources know no such clockmaker. In the middle is a tablet with a verse by Goethe. The wrought grille is new and replaced a plain one of the 19th century.","Links der Meister in der Werkstatt, rechts geblendet neben seinem zerbrochenen Werk. Die Sage setzt den Bau der Uhr um 1420 an, die Quellen kennen keinen solchen Uhrmacher. In der Mitte ist eine Tafel mit einem Vers Goethes. Das geschmiedete Gitter ist neu und ersetzte ein schlichtes aus dem 19. Jahrhundert."],t1926:["Köhler namaloval pověst znovu jako práci tvořivou a ničivou. Na jediném snímku jsou obrazy za mříží skoro nečitelné, provedení je proto domněnka. Tmavé desky pod nimi nesly text, který se nedá přečíst.","Köhler painted the legend anew as creative and destructive work. On the only photograph the pictures behind the grille can hardly be made out, so the execution is conjecture. The dark tablets below them carried a text that cannot be read.","Köhler malte die Sage neu als schaffende und zerstörende Arbeit. Auf der einzigen Aufnahme sind die Bilder hinter dem Gitter kaum zu erkennen, die Ausführung ist daher eine Vermutung. Die dunklen Tafeln darunter trugen einen Text, der sich nicht lesen lässt."],act:"aGrille"},radnice:{b:["Radnice","Town hall","Rathaus"],h:["Radnice kolem výklenku","The town hall around the niche","Das Rathaus um die Nische"],t1898:["Radnice je v modelu společná pro všechny podoby orloje a ukazuje stav z 60. let 19. století. Portál výklenku se od té doby nezměnil, jen omítka má na snímku z roku 1899 spáry a ve štítu je městská orlice.","The town hall is the same in all versions of the clock and shows the state of the 1860s. The portal of the niche had not changed since then; only the plaster has joints on the photograph of 1899 and the town eagle stands in the gable.","Das Rathaus ist im Modell für alle Fassungen der Uhr dasselbe und zeigt den Zustand der 1860er Jahre. Das Portal der Nische hatte sich seither nicht verändert, nur hat der Putz auf der Aufnahme von 1899 Fugen und im Giebel steht der Stadtadler."],t1926:["Vedle portálu je průčelí po přestavbě z let 1902 až 1904: dvě okna, věžička nad svodem, nárožní kvádry a chodník s lucernou, krámky vlevo zmizely. Jak se změnil zbytek radnice, nevíme, ukazuje proto stav z 60. let 19. století.","Beside the portal is the front after the rebuilding of 1902–1904: two windows, a turret above the drainpipe, quoins and a pavement with a street lamp; the shops on the left are gone. How the rest of the town hall changed is not known to us, so it shows the state of the 1860s.","Neben dem Portal ist die Fassade nach dem Umbau von 1902 bis 1904: zwei Fenster, ein Türmchen über dem Fallrohr, Eckquader und ein Gehsteig mit Laterne, die Läden links sind verschwunden. Wie sich das übrige Rathaus veränderte, wissen wir nicht, es zeigt daher den Zustand der 1860er Jahre."]}};var Rl=[1898,2100],Pd=null,ni=[-0.125,5.03],oa={1898:{merkur:34,venuse:277,zeme:150,mars:106,jupiter:112,saturn:189},1926:{merkur:44,venuse:229,zeme:154,mars:24,jupiter:243,saturn:90}},uy=216/Math.PI,zd=(e)=>[ni[0]+0.67*Math.cos(oa[e].zeme*Math.PI/180),ni[1]+0.67*Math.sin(oa[e].zeme*Math.PI/180),"zeme"],Dd={1898:{mesicek:zd(1898)},1926:{mesicek:zd(1926)},minuta:[-1.99,5.64],hodina:[-1.99,4.5],hvezdna:[1.74,5.64],obloha:[1.74,5.64],slunecni:[1.74,4.5],kalendar:[-0.125,2.68],tyden:[-0.525,2.68],datum:[0.275,2.68],mesic:[-0.125,2.28],merkur:ni,venuse:ni,zeme:ni,mars:ni,jupiter:ni,saturn:ni,mriz:[0,0],sklo:[0,0]},Al={merkur:[87.969,252.251],venuse:[224.701,181.98],zeme:[365.257,100.466],mars:[686.96,355.433],jupiter:[4332.59,34.352],saturn:[10757.7,50.077]},Id=0.041666666666666664,Ld=(e)=>(e-Date.UTC(2000,0,1))/Sl+Id;function Xs(e,t){let n=Math.floor(t),i=(t-n)*24,s=t-Id-0.5,r=Bn(18.697374558+24.06570982441908*s+Ed/15,24),a=Vs(t),o=a.getUTCFullYear(),l=a.getUTCMonth(),h=a.getUTCDate(),c=a.getUTCDay(),d=o%4===0&&(o%100!==0||o%400===0),u=Math.round((Date.UTC(o,l,h)-Date.UTC(o,0,1))/Sl)+1-(d&&(l>1||l===1&&h===29)?1:0),m={minuta:90-360*Bn(i,1),hodina:90-30*i,slunecni:90-15*i,hvezdna:90-15*r,obloha:15*r,kalendar:-u*360/365,tyden:90-c*360/7,datum:90-h%31*360/31,mesic:90-(l+1)%12*30,mriz:0,sklo:0},v={};for(let y in Al)v[y]=Bn(Al[y][1]+360/Al[y][0]*s,360),m[y]=v[y]-180;return m.mesicek=Bn(218.316+13.176396*s,360)-v.zeme,{s:{t:i,star:r,day:u,week:c,L:v},a:m}}var Cd={minuta:78,hodina:120,hvezdna:-10,obloha:0,slunecni:-100,kalendar:0,tyden:90,datum:90,mesic:90,mesicek:uy,mriz:0,sklo:0},la={1898:{...Cd,...oa[1898]},1926:{...Cd,...oa[1926]}},fy=new Set(["andel","kladivko","sloupekzv","oblacek","zvonek","kralove","radnice"]),py=new Set(["balkon","dvere","kruzba","konzola","toceny","hornir","stenadole","ramcis","deskab"]),Ud=(e)=>{let t=Rd(e);return!t?e:fy.has(t)?t+"|"+e:py.has(t)?t+"|"+(e.match(/_([LP])(_|$)/)?.[1]??""):t==="kruzbacis"?t+"|"+e.split("_")[0]:t==="fiala"?t+"|"+e.split("_")[0]+e.match(/_(\d)(_|$)/)?.[1]:t},zl={celek:[[-0.125,7.1,0],[6.4,14.6],[-0.1,-0.02,1]],hodiny:[[-1.99,5.08,0],[1.5,2.5],[0.16,-0.05,1]],hvezdy:[[1.74,5.06,0],[1.6,2.6],[-0.16,-0.05,1]],planety:[[-0.125,5.03,0],[2.4,2.4],[0.1,-0.06,1]],kalendar:[[-0.125,2.68,0],[2.7,2.3],[-0.1,0.48,1]],andele:[[-0.125,7.12,0],[2,1.95],[0.12,-0.18,1]],levo:[[-1.77,7.6,0],[2,3.2],[0.14,-0.14,1]],figvpravo:[[1.52,7.6,0],[2,3.2],[-0.14,-0.14,1]],poledne:[[-0.125,7.95,0],[5.7,3.9],[0.05,-0.16,1]],mesic:[[-0.125,10.72,0],[2,2.3],[0.05,-0.24,1]],horni:[[-0.125,10.4,0],[5.8,5],[-0.05,-0.26,1]],malby:[[-2.97,5.6,0.9],[3.2,8.6],[0.82,-0.1,0.74]],dole:[[-0.125,1.72,0],[5.9,2.7],[0.02,0.1,1]],radnice:[[3.8,11.3,0],[49,26.6],[-0.22,-0.09,1]]},Fd=[-2.97,2.71],my=(e)=>String(e).padStart(2,"0"),gy=(e)=>{let t=Math.floor(e*60+0.001);return`${Math.floor(t/60)%24}:${my(t%60)}`},Nd=["rStar",(e)=>gy(e.s.star)],Od=["rRing",(e)=>String(e.s.day)],Bd=["rEarth",(e)=>e.say(kd[Math.floor(e.s.L.zeme/30)%12])],Cl=[Nd,Od,Bd],Pl=[["rTime",(e)=>e.hm],["rSun",(e)=>e.hm],Nd,Od,["rWeek",(e)=>e.day({weekday:"long"})],["rDate",(e)=>e.day({day:"numeric",month:"long"})],Bd];var vy=async(e)=>new Uint8Array(await new Response(e.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer());async function ca(e){let t=await fetch(e);if(!t.ok)throw Error(e+" "+t.status);let n=await vy(t),i=new DataView(n.buffer).getUint32(0,!0);return[JSON.parse(new TextDecoder().decode(n.subarray(4,4+i))),n.subarray(4+i)]}function da(e,t,n){let i=0;for(let s of e){let r=3*s.t,a=s.v,o=new Uint32Array(r),l=new Float32Array(3*a),h=new Int8Array(4*a),c=(u,m=0)=>{let v=0;for(let y=0;y<a;y++)v=v+(t[i+y]|t[i+a+y]<<8)&65535,u(y,v+m);i+=2*a};for(let u=0,m=0;u<r;u++){let v=t[i+u]|t[i+r+u]<<8|t[i+2*r+u]<<16;if(o[u]=m-v,!v)m++}i+=3*r,c((u,m)=>l[3*u]=s.lo[0]+m*s.st),c((u,m)=>l[3*u+2]=-(s.lo[1]+m*s.st)),c((u,m)=>l[3*u+1]=s.lo[2]+m*s.st);for(let u=0,m=0,v=0;u<a;u++){m=m+t[i+u]&255,v=v+t[i+a+u]&255;let y=m/127-1,f=v/127-1,p=1-Math.abs(y)-Math.abs(f);if(p<0){let x=y;y=(1-Math.abs(f))*(x<0?-1:1),f=(1-Math.abs(x))*(f<0?-1:1)}let k=127/Math.hypot(y,f,p);h[4*u]=Math.round(y*k),h[4*u+1]=Math.round(p*k),h[4*u+2]=Math.round(-f*k)}i+=2*a;let d=null;if(s.uv)d=new Float32Array(2*a),c((u,m)=>d[2*u]=(m+s.uv[0])/8192),c((u,m)=>d[2*u+1]=(m+s.uv[1])/8192);n.push({I:o,P:l,N:h,U:d,v:a})}return i}var yy={1747:0.25,1811:0.4,1898:0.05,1926:0.1,1575:0.22,1662:0.22,1832:0.22,"1866-prokes":0.22},_y={1747:!0,1811:!0,1575:!0,1662:!0,1832:!0,"1866-prokes":!0},ha=(e)=>{let t=new qe(e);return`vec3(${[t.r,t.g,t.b].map((n)=>n.toFixed(4))})`},Jt={nater:(e)=>({tone:[-0.1,0.08],mid:0.035,flow:0.09+0.14*e,fc:"#4b4236",dust:0.22+0.3*e,dc:"#948a78",bare:[0.885-0.115*e,0.8],bc:"#a28b6d",dirt:0.34+0.3*e,rough:[0.4,0.56,0.25]}),malba:(e)=>({tone:[-0.1,0.08],mid:0.035,flow:0.08+0.12*e,fc:"#4b4236",dust:0.22+0.3*e,dc:"#948a78",bare:[0.91-0.115*e,0.14],bc:"#a28b6d",dirt:0.34+0.3*e,rough:[0.62,0.78,0.25]}),freska:(e)=>({tone:[-0.1,0.07],mid:0.05,flow:0.07+0.12*e,fc:"#6f6452",dust:0.1,dc:"#d9d3c3",bare:[0.88-0.11*e,0.2],bc:"#cfc6b1",dirt:0.45,rough:[0.88,0.94,0]}),omitka:(e)=>({tone:[-0.13,0.08],mid:0.05,flow:0.09+0.12*e,fc:"#7d7260",dust:0.45,dc:"#7d7668",bare:[0.84-0.05*e,0.5],bc:"#a99a80",dirt:0.45,rough:[0.87,0.93,0]}),zlato:(e)=>({tone:[-0.12,0.1],mid:0.02,flow:0,fc:"#000000",dust:0.2,dc:"#857a66",bare:[0.86-0.08*e,0.55],bc:"#7a3b22",dirt:0.55,rough:[0.24,0.42,0.2]}),zelezo:(e)=>({tone:[-0.12,0.1],mid:0.05,flow:0,fc:"#000000",dust:0.2,dc:"#857a66",bare:[0.74-0.03*e,0.6],bc:"#6d4630",dirt:0.55,rough:[0.55,0.74,0.1]}),zlato_hladke:(e)=>({...Jt.zlato(e),bare:[2,0]}),cerne:()=>({tone:[-0.15,0.2],mid:0.05,flow:0,fc:"#000000",dust:0.12,dc:"#857a66",bare:[2,0],bc:"#000000",dirt:0.4,rough:[0.34,0.48,0.1]}),socha:(e)=>({tone:[-0.03,0.03],mid:0.05,flow:0,fc:"#000000",dust:0.1+0.22*e,dc:"#948a78",bare:[0.9-0.08*e,0.5],bc:"#b0a188",dirt:0.4+0.25*e,rough:null}),tma:()=>({tone:[0,0],mid:0,flow:0,fc:"#000000",dust:0,dc:"#000000",bare:[2,0],bc:"#000000",dirt:0,rough:[0.95,0.95,0]}),sklo:()=>({tone:[0,0],mid:0,flow:0,fc:"#000000",dust:0,dc:"#000000",bare:[2,0],bc:"#000000",dirt:0,rough:[0.08,0.08,0]})};Jt.nezname=()=>({...Jt.tma(),rough:[0.85,0.85,0]});Jt.ciste=Jt.nezname;Jt.tabule=()=>({...Jt.sklo(),rough:[0.02,0.02,0]});var Dl=0.08,by=0.22;Jt.dlazba=Jt.omitka;Jt.zed=(e)=>({...Jt.omitka(e),tone:[-0.07,0.05],mid:0.03,dust:0.14});Jt.taska=(e)=>({...Jt.omitka(e),tone:[-0.22,0.16],dust:0.08});var Et=(e)=>Number(e).toFixed(4),xy=`{
#define VIEW(x) texture(prevod, clamp((log2(max(x, 1e-5)) + 8.) / 14., 0., 1.) * RANGE + HALF).rgb
vec3 m = ${Et(Dl*by)} * gl_FragColor.rgb, a = VIEW(vec3(.02)), b = VIEW(vec3(.3)), c = VIEW(m + ${Et(1-Dl)} * .02), d = VIEW(m + ${Et(1-Dl)} * .3); float k = clamp(dot((d - c) / (b - a), vec3(1. / 3.)), 0., 1.); gl_FragColor = vec4(max(c - k * a, 0.), 1. - k); }`;function Sy(e,t,n,i,s){let r=Jt[t](yy[n]),a=_y[n]&&r.bare[1]>0;return e.onBeforeCompile=(o)=>{Object.assign(o.uniforms,i),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 svetlo; uniform float jas; uniform vec3 modra; varying vec3 vSky, vAt, vUp;`).replace("#include <color_vertex>",`#include <color_vertex>
#ifdef USE_COLOR_ALPHA
vColor.rgb *= vColor.rgb;
#endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ float l = svetlo.x * svetlo.x * jas, r = .5 + svetlo.y * 255. / 31., b = clamp((modra.x * r + modra.y) * r + modra.z, .2, 2.4); vSky = l * vec3(r, (1. - .2126 * r - .0722 * b) / .7152, b); } vAt = position; vUp = normal;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D sum; uniform highp sampler3D prevod; varying vec3 vSky, vAt, vUp; float dust = 0., grain = .5, bare = 0.;`).replace("#include <color_fragment>",`#include <color_fragment>
{ vec3 n = abs(vUp), dx = dFdx(vAt), dy = dFdy(vAt); vec2 p, a, b; if (n.z >= n.x && n.z >= n.y) { p = vAt.xy; a = dx.xy; b = dy.xy; } else if (n.x >= n.y) { p = vAt.zy + 3.7; a = dx.zy; b = dy.zy; } else { p = vAt.xz + 7.1; a = dx.xz; b = dy.xz; }
#define AT(k) textureGrad(sum, p * (k), a * (k), b * (k))
vec3 big = AT(vec2(.21)).rgb; grain = AT(vec2(1.12)).g; vec3 c = diffuseColor.rgb; float t = mix(${Et(r.tone[0])}, ${Et(r.tone[1])}, smoothstep(.30, .72, big.r));
c *= 1. + t + ${Et(r.mid)} * (2. * smoothstep(.3, .7, grain) - 1.); c = max(mix(vec3(dot(c, vec3(.2126, .7152, .0722))), c, 1. + .6 * t), 0.);
${a?`bare = ${Et(r.bare[1])} * smoothstep(0., .022, AT(vec2(5.75)).b * .62 + AT(vec2(.39)).b * .55 - ${Et(r.bare[0])}); c = mix(c, ${ha(r.bc)}, bare);`:""}
${r.flow?`if (n.y < .6) { float r = AT(vec2(.875, .069)).g; c *= mix(vec3(1.), ${ha(r.fc)}, ${Et(r.flow)} * smoothstep(.52, .78, r)); }`:""}
c *= mix(vec3(1.), ${ha("#2f281f")}, ${Et(r.dirt)} * .8 * (1. - smoothstep(.0, .12, vSky.g)));
dust = smoothstep(.45, .95, vUp.y); c = mix(c, ${ha(r.dc)}, dust * ${Et(r.dust)}); diffuseColor.rgb = c; }`).replace("#include <roughnessmap_fragment>",r.rough?`float roughnessFactor = min(1., mix(${Et(r.rough[0])}, ${Et(r.rough[1])}, smoothstep(.3, .7, grain)) + ${Et(r.rough[2])} * dust + .3 * bare);`:`#include <roughnessmap_fragment>
roughnessFactor = min(1., roughnessFactor + .15 * dust);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor *= 1. - bare;`+(s?`
#ifdef USE_MAP
metalnessFactor *= clamp((dot(texture2D(map, vMapUv).rgb, vec3(.2126, .7152, .0722)) - .05) / .2, 0., 1.);
#endif`:"")).replace("#include <lights_fragment_maps>",`#if defined(USE_ENVMAP) && defined(RE_IndirectSpecular)
radiance += getIBLRadiance(geometryViewDir, geometryNormal, material.roughness);
#endif`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= vSky; reflectedLight.indirectSpecular *= mix(.06, 1., clamp(vSky.g * 2.6, 0., 1.));").replace("#include <tonemapping_fragment>",t==="tabule"?xy.replaceAll("RANGE",Et((i.prevod.value.image.width-1)/i.prevod.value.image.width)).replaceAll("HALF",Et(0.5/i.prevod.value.image.width)):"gl_FragColor.rgb = texture(prevod, clamp((log2(max(gl_FragColor.rgb, 1e-5)) + 8.) / 14., 0., 1.) * RANGE + HALF).rgb;".replace("RANGE",Et((i.prevod.value.image.width-1)/i.prevod.value.image.width)).replace("HALF",Et(0.5/i.prevod.value.image.width))).replace("#include <colorspace_fragment>","")},e.customProgramCacheKey=()=>t+n+(s?"r":"")+(e.map?"m":""),e}function Il(e,t,n){let i=e**3,s=new Uint8Array(4*i).fill(255);for(let a=0;a<3;a++,n+=i)for(let o=0,l=0;o<i;o++)s[4*o+a]=l=l+t[n+o]&255;let r=new Ps(s,e,e,e);return r.format=sn,r.minFilter=r.magFilter=kn,r.unpackAlignment=1,r.needsUpdate=!0,r}function Ll(e){let t=new Float32Array(32768);for(let i=0;i<64;i++)for(let s=0;s<128;s++)t.set([...e[128*i+(s+32)%128],1],4*(128*i+s));let n=new jr(t,128,64,sn,En);return n.mapping=Ki,n.magFilter=n.minFilter=kn,n.needsUpdate=!0,n}function wy(e,t,n,i){let s=new Map,r=new Ns;return(a,o=!0)=>{if(!s.has(a))s.set(a,new Promise((l)=>r.load(`${e}${a}.webp?v=${t}`,(h)=>{if(n&&!/^(kalendar|hlavni|sum|orloj)/.test(a)&&h.image.width>600){let d=document.createElement("canvas");d.width=h.image.width>>1,d.height=h.image.height>>1,d.getContext("2d").drawImage(h.image,0,0,d.width,d.height),h.image=d}if(o)h.colorSpace=Rs;h.anisotropy=8,i(),l(h)},null,()=>l(null))));return s.get(a)}}function Hd({base:e,version:t,pictures:n,small:i,redraw:s,axes:r,who:a=(o)=>o}){let o=(d)=>`${e}${d}?v=${t}`,l=wy(e+"obr/",n,i,s),h=null,c=null;return async(d)=>{let u=l("sum",!1).then((S)=>(S.wrapS=S.wrapT=qi,S.needsUpdate=!0,S)),[[m,v],[y,f],p]=await Promise.all([h||=ca(o("spolecne.bin")),ca(o(d+".bin")),u]),k=[],x=da(m.g,v,k),w=da(y.g,f,k),C={sum:{value:p},prevod:{value:c||=Il(m.cube,v,x)},jas:{value:y.light},modra:{value:new P(...y.warm)}},A=new hn,z={},O=new Map;for(let[S,b,E,N,W,B,Z]of y.rows){let j=k[S],Q=new Uint8Array(2*j.v);for(let D=0;D<2;D++,w+=j.v)for(let q=0,ee=0;q<j.v;q++)Q[2*q+D]=ee=ee+f[w+q]&255;let H=[Z,E,N,B].join("|");if(!O.has(H))O.set(H,[]);O.get(H).push({s:j,L:Q,col:W,name:y.names[b]})}for(let[S,b]of O){let[E,N,W,B]=S.split("|"),Z=b.reduce((_e,M)=>_e+M.s.v,0),j=b.reduce((_e,M)=>_e+M.s.I.length,0),Q=new Float32Array(3*Z),H=new Int8Array(4*Z),D=new Uint8Array(4*Z),q=new Uint8Array(2*Z),ee=W||N==="dlazba"?new Float32Array(2*Z):null,re=new Uint32Array(j),ue=[],xe=0,G=0;for(let _e of b){if(Q.set(_e.s.P,3*xe),H.set(_e.s.N,4*xe),q.set(_e.L,2*xe),ee)if(_e.s.U)ee.set(_e.s.U,2*xe);else for(let pe=0;pe<_e.s.v;pe++)ee[2*(xe+pe)]=_e.s.P[3*pe]/2,ee[2*(xe+pe)+1]=_e.s.P[3*pe+2]/2;let M=[..._e.col.map((pe)=>Math.round(255*Math.sqrt(pe))),255];for(let pe=0;pe<_e.s.v;pe++)D.set(M,4*(xe+pe));for(let pe=0;pe<_e.s.I.length;pe++)re[G+pe]=_e.s.I[pe]+xe;ue.push([G,_e.s.I.length,a(_e.name)]),xe+=_e.s.v,G+=_e.s.I.length}let U=new Zt;if(U.setAttribute("position",new st(Q,3)),U.setAttribute("normal",new st(H,4,!0)),U.setAttribute("svetlo",new st(q,2,!0)),ee)U.setAttribute("uv",new st(ee,2));U.setIndex(new st(re,1));let J=Sy(new ss({metalness:+B,roughness:1,side:N==="socha"?Yn:Dt}),N,d,C,W==="rete"),ae=N==="dlazba"?"dlazba_namesti":W;if(N==="tabule")Object.assign(J,{transparent:!0,depthWrite:!1,blending:wr,blendSrc:Mr,blendDst:Tr});if(ae){if(J.color.setRGB(...b[0].col),l(ae).then((_e)=>{if(!_e)return;if(N==="dlazba")_e.wrapS=_e.wrapT=qi;J.map=_e,J.color.set(16777215),J.needsUpdate=!0,s()}),N==="socha")J.roughness=0.55,l(ae+"_kov",!1).then((_e)=>{if(!_e)return;J.metalnessMap=J.roughnessMap=_e,J.metalness=J.roughness=1,J.needsUpdate=!0,s()})}else U.setAttribute("color",new st(D,4,!0)),J.vertexColors=!0;let ve=new St(U,J);ve.userData.parts=ra(ue,Q,re);let Se=(_e)=>{if(!_e)return A;if(!z[_e]){let M=z[_e]=new hn,[pe,Me,ze,we=0,je]=r[d]?.[_e]||r[_e];M.matrixAutoUpdate=!1,M.userData={x:pe,y:Me,z:we,axis:je&&new P(...je)},Se(ze).add(M)}return z[_e]};Se(E).add(ve)}return{root:A,turn:z,mirror:Ll(y.okoli),tri:k.reduce((S,b)=>S+b.I.length/3,0)}}}var Gd=[[/^podlaha_sterbina/,"sterbina"],[/^strop_/,"strop"],[/^krok_soukoli/,"kolokroku"],[/^krok_/,"krok"],[/^stul_deska_zadni/,"stulzadni"],[/^stul_(noha_prava|vzpera_prava_zadni)/,"stulpravy"],[/^stul_(noha|vzpera)/,"stulnohy"],[/^stul_/,"stul"],[/^(ram|rozpera|stojan_leva)_/,"ramy"],[/^nastavec_/,"nastavce"],[/^hridel_drzak/,"tycnastavcu"],[/^kyvadlo_zaves/,"zaveskyvadla"],[/^kyvadlo_tyc/,"tyckyvadla"],[/^kyvadlo_/,"cocka"],[/^natahovani_prevod/,"prevodnatahovani"],[/^natahovani_/,"natahovani"],[/^klika_/,"klika"],[/^rohatka_/,"rohatky"],[/^pastorek_kola_bubnu/,"pastorekbubnu"],[/^(buben|kolo_bubnu)_/,"bubny"],[/^lano_druhe/,"lanonavic"],[/^lano_/,"lana"],[/^kolo_kolikove|^kotouc_u_kolik/,"kolikove"],[/^(kolo|kotouc|pouzdro)_/,"kola"],[/^(paka|cep)_/,"paky"],[/^vetrnik/,"vetrnik"],[/^hridel_/,"hridel"],[/^(tyc_k_planetariu|planetarium_(kolo_hnaci|konzola))/,"tycplanet"],[/^planetarium_|^Hridel_planet/,"kolaplanet"],[/^(Kolo_tyce_k_minutam|Tyc_minuty_O|Hridel_minuty)/,"tycminuty"],[/^(Tyc_hodiny_O|Hridel_hodiny)/,"tychodiny"],[/^Tyc_(minuty|hodiny)_kola/,"kolatyci"],[/^(Kolo_kotoucove|Tyc_ke_kalendari)/,"tyckalendar"],[/^hraci_valec/,"valec"],[/^valec_paky/,"pakyvalce"],[/^valec_/,"podstavecvalce"],[/^draty_ke/,"dratky"]],Wd={sterbina:["s",["Štěrbina pro kyvadlo","Podlahou jí prochází kyvadlová tyč."],["Slot for the pendulum","The pendulum rod passes through it to the floor below."],["Schlitz für das Pendel","Durch ihn geht die Pendelstange durch den Boden."]],strop:["s",["Strop strojovny","Jen prkna se štěrbinami, kterými procházejí lana závaží a dráty zvonkohry."],["Ceiling of the clock room","Only the boards with the slots for the ropes of the weights and the wires of the carillon."],["Decke der Uhrenkammer","Nur die Bretter mit den Schlitzen für die Gewichtsseile und die Drähte des Glockenspiels."]],stul:["s",["Stůl stroje","Nese litinové rámy se soukolím."],["Table of the movement","It carries the cast-iron frames with the wheels."],["Werktisch","Er trägt die gusseisernen Gestelle mit dem Räderwerk."]],stulzadni:["h",["Stůl stroje","Zadní hranu stolu snímky neukazují."],["Table of the movement","Photographs do not show the rear edge of the table."],["Werktisch","Die hintere Kante des Tisches zeigt keine Aufnahme."]],stulnohy:["s",["Nohy a vzpěry stolu","Litinové nohy se prohýbají napříč stolem, vzpěry jsou ploché pásy. Levá zadní noha je na snímku jen zčásti."],["Legs and braces of the table","The cast-iron legs curve across the table; the braces are flat bars. The left rear leg is only partly seen on the photograph."],["Beine und Streben des Tisches","Die gusseisernen Beine sind quer zum Tisch geschwungen, die Streben sind flache Bänder. Das linke hintere Bein ist auf der Aufnahme nur zum Teil zu sehen."]],stulpravy:["w",["Pravá strana stolu","Obě nohy a zadní vzpěra. Snímky je neukazují."],["Right side of the table","Both legs and the rear brace. Photographs do not show them."],["Rechte Seite des Tisches","Beide Beine und die hintere Strebe. Die Aufnahmen zeigen sie nicht."]],ramy:["s",["Litinové rámy","Nesou hřídele a kola jednotlivých strojů. Který rám patří kterému stroji, ze snímků nevíme."],["Cast-iron frames","They carry the arbors and wheels of the separate trains. Photographs do not tell which frame belongs to which."],["Gusseiserne Gestelle","Sie tragen Wellen und Räder der einzelnen Werke. Welches Gestell zu welchem Werk gehört, verraten die Aufnahmen nicht."]],nastavce:["s",["Litinové nástavce","Dva nízké nástavce stojí na středním rámu, vpředu a vzadu. Leží na nich vodorovná tyč."],["Cast-iron brackets","Two low brackets stand on the middle frame, at the front and at the back. A horizontal bar lies on them."],["Gusseiserne Aufsätze","Zwei niedrige Aufsätze stehen auf dem mittleren Gestell, vorn und hinten. Auf ihnen liegt eine waagerechte Stange."]],tycnastavcu:["s",["Tyč nad středním rámem","Leží na dvou litinových nástavcích. Na jejím zadním konci nejspíš visí kyvadlo, štěrbina v podlaze je přímo pod ním."],["Bar over the middle frame","It lies on two cast-iron brackets. The pendulum probably hangs from its rear end: the slot in the floor is directly below."],["Stange über dem mittleren Gestell","Sie liegt auf zwei gusseisernen Aufsätzen. An ihrem hinteren Ende hängt wahrscheinlich das Pendel, der Schlitz im Boden liegt direkt darunter."]],zaveskyvadla:["h",["Závěs kyvadla","Je na zadním konci tyče nad středním rámem. Snímky ho zřetelně neukazují."],["Pendulum suspension","It is at the rear end of the bar over the middle frame. Photographs do not show it clearly."],["Pendelaufhängung","Sie sitzt am hinteren Ende der Stange über dem mittleren Gestell. Auf den Aufnahmen ist sie nicht deutlich zu sehen."]],tyckyvadla:["z",["Kyvadlová tyč","Je z jasanu. Podle V. Vackové (2023) kyvadlo udělá 35 kyvů za minutu, z toho vychází délka asi 2,9 m."],["Pendulum rod","It is made of ash. According to V. Vacková (2023) the pendulum makes 35 swings a minute, which gives a length of about 2.9 m."],["Pendelstange","Sie ist aus Eschenholz. Nach V. Vacková (2023) macht das Pendel 35 Schwingungen in der Minute, daraus ergibt sich eine Länge von etwa 2,9 m."]],cocka:["h",["Kyvadlová čočka","Kývá až pod podlahou strojovny. Podle zprávy z roku 1899 váží 50 kg, její tvar neznáme."],["Pendulum bob","It swings below the floor of the clock room. A report of 1899 gives its weight as 50 kg; its shape is not known."],["Pendellinse","Sie schwingt erst unter dem Boden der Uhrenkammer. Nach einem Bericht von 1899 wiegt sie 50 kg, ihre Form ist unbekannt."]],natahovani:["s",["Natahovací hřídel","Je jich osm, sedm v řadě a jeden výš. Stejný je i počet závaží."],["Winding arbor","There are eight, seven in a row and one higher up. The number of weights is the same."],["Aufzugswelle","Es gibt acht, sieben in einer Reihe und eine höher. Ebenso viele Gewichte hat das Werk."]],prevodnatahovani:["s",["Převod k natahování","Pastorek na hřídeli s čtyřhranem otáčí větším kolem. Počet jeho zubů je závěr."],["Winding gear","A pinion on the squared arbor turns a larger wheel. The number of its teeth is an inference."],["Aufzugsgetriebe","Ein Trieb auf der Welle mit Vierkant dreht ein größeres Rad. Die Zahl seiner Zähne ist erschlossen."]],klika:["s",["Klika s těžkým kotoučem","Je před svislým hřídelem. K čemu slouží, nevíme, její čep je domněnka."],["Crank with a heavy disc","It is in front of the vertical shaft. We do not know its purpose; its pivot is conjecture."],["Kurbel mit schwerer Scheibe","Sie sitzt vor der senkrechten Welle. Ihren Zweck kennen wir nicht, ihr Zapfen ist eine Vermutung."]],rohatky:["s",["Rohatka","Je na bubnu mezi lanem a velkým kolem. Sklon zubů je závěr, západky v modelu nejsou."],["Ratchet wheel","It sits on the drum between the rope and the great wheel. The slant of its teeth is an inference; the clicks are not in the model."],["Sperrrad","Es sitzt auf der Trommel zwischen Seil und großem Rad. Die Richtung der Zähne ist erschlossen, die Sperrklinken fehlen im Modell."]],pastorekbubnu:["s",["Pastorek nad kolem bubnu","Leží nad velkým kolem horního bubnu. Počet zubů je domněnka."],["Pinion above the drum wheel","It lies above the great wheel of the upper drum. The number of its teeth is conjecture."],["Trieb über dem Trommelrad","Er liegt über dem großen Rad der oberen Trommel. Die Zahl der Zähne ist eine Vermutung."]],bubny:["s",["Lanový buben","Navíjí se na něj lano závaží."],["Rope drum","The rope of a weight winds onto it."],["Seiltrommel","Auf sie wickelt sich das Seil eines Gewichts."]],lana:["s",["Lana závaží","Osm lan mizí ve štěrbinách stropu. Kudy vedou dál, nevíme, závaží proto v modelu nejsou."],["Ropes of the weights","Eight ropes disappear into slots in the ceiling. We do not know where they go from there, so the weights are not in the model."],["Gewichtsseile","Acht Seile verschwinden in Schlitzen der Decke. Ihren weiteren Weg kennen wir nicht, deshalb fehlen die Gewichte im Modell."]],lanonavic:["s",["Deváté lano","Vede stejnou štěrbinou jako jedno z lan závaží. K čemu slouží, nevíme."],["The ninth rope","It passes through the same slot as one of the ropes of the weights. We do not know its purpose."],["Das neunte Seil","Es läuft durch denselben Schlitz wie eines der Gewichtsseile. Seinen Zweck kennen wir nicht."]],kolikove:["s",["Kolo s kolíky","Kolíky má po obou stranách věnce. K čemu slouží, ze snímků neplyne."],["Wheel with pins","It has pins on both sides of the rim. Photographs do not show what they are for."],["Rad mit Stiften","Es trägt Stifte auf beiden Seiten des Kranzes. Wozu sie dienen, zeigen die Aufnahmen nicht."]],kola:["s",["Kola stroje","V modelu jsou jen kola, která ukazují fotografie. Převody mezi nimi model neřeší, proto stojí."],["Wheels of the movement","The model has only the wheels seen in photographs. It does not cover the gearing between them, so they stand still."],["Räder des Werks","Das Modell hat nur die Räder, die auf Fotografien zu sehen sind. Ihre Übersetzungen bildet es nicht nach, deshalb stehen sie still."]],paky:["s",["Páky","Vedou podél předních rámů. Co spouštějí, ze snímků nevíme."],["Levers","They run along the front frames. Photographs do not tell what they release."],["Hebel","Sie laufen an den vorderen Gestellen entlang. Was sie auslösen, zeigen die Aufnahmen nicht."]],vetrnik:["s",["Větrník","Lopatky brzdí o vzduch, aby stroj po spuštění neběžel příliš rychle."],["Fly","Its blades brake against the air, so that the train does not run too fast once released."],["Windfang","Seine Flügel bremsen an der Luft, damit das Werk nach dem Auslösen nicht zu schnell läuft."]],hridel:["s",["Svislý hřídel k ciferníkům","Kuželová kola převádějí jeho otáčení na tyč, která vede ke zdi."],["Vertical shaft to the dials","Bevel wheels pass its motion on to the rod that leads to the wall."],["Senkrechte Welle zu den Zifferblättern","Kegelräder übertragen ihre Drehung auf die Stange, die zur Wand führt."]],tycplanet:["s",["Tyč ke kolům planet","Vede od svislého hřídele nad stolem až ke zdi s ciferníky."],["Rod to the wheels of the planets","It runs from the vertical shaft over the table to the wall with the dials."],["Stange zu den Planetenrädern","Sie läuft von der senkrechten Welle über den Tisch zur Wand mit den Zifferblättern."]],kolaplanet:["s",["Kola planet","Pohánějí ručky velkého ciferníku. Které kolo patří které planetě, nevíme."],["Wheels of the planets","They drive the hands of the large dial. We do not know which wheel belongs to which planet."],["Planetenräder","Sie treiben die Zeiger des großen Zifferblatts. Welches Rad zu welchem Planeten gehört, wissen wir nicht."]],tycminuty:["s",["Tyč k minutám","Vede od kol planet k ciferníku minut."],["Rod to the minutes","It leads from the wheels of the planets to the minute dial."],["Stange zu den Minuten","Sie führt von den Planetenrädern zum Minutenzifferblatt."]],tychodiny:["s",["Tyč k hodinám","Vede od kol planet k ciferníku hodin."],["Rod to the hours","It leads from the wheels of the planets to the hour dial."],["Stange zu den Stunden","Sie führt von den Planetenrädern zum Stundenzifferblatt."]],kolatyci:["h",["Kola na konci tyče","Převádějí otáčení tyče na hřídel ručky. Snímky je neukazují."],["Wheels at the end of the rod","They pass the motion of the rod on to the arbor of the hand. Photographs do not show them."],["Räder am Ende der Stange","Sie übertragen die Drehung der Stange auf die Zeigerwelle. Aufnahmen zeigen sie nicht."]],tyckalendar:["s",["Tyč ke kalendáři","Prochází podlahou dolů. Kde a jak na kalendář navazuje, nevíme."],["Rod to the calendar","It goes down through the floor. We do not know where and how it joins the calendar."],["Stange zum Kalender","Sie geht durch den Boden nach unten. Wo und wie sie an den Kalender anschließt, wissen wir nicht."]],krok:["h",["Gravitační krok","Že ho stroj měl, píše časopis z roku 1899. Na žádném snímku vidět není, podoba v modelu se drží Denisonova návrhu."],["Gravity escapement","A journal of 1899 says that the movement had one. No photograph shows it; its shape in the model follows Denison’s design."],["Schwerkrafthemmung","Dass das Werk eine hatte, schreibt eine Zeitschrift von 1899. Keine Aufnahme zeigt sie, ihre Form im Modell folgt Denisons Entwurf."]],kolokroku:["s",["Kolo před krokem","Mosazné kolo leží v ose kyvadla mezi rámy. Jak hluboko, je odhad."],["Wheel in front of the escapement","A brass wheel on the axis of the pendulum, between the frames. How deep it lies is an estimate."],["Rad vor der Hemmung","Ein Messingrad in der Achse des Pendels zwischen den Gestellen. Wie tief es liegt, ist geschätzt."]],valec:["s",["Hrací válec zvonkohry","Do otvorů se zasazují kolíky, které zvedají páky zvonků. Je novější než stroj, vyměnil se po roce 1953."],["Playing drum of the carillon","Pins set in its holes lift the levers of the bells. It is newer than the movement and was replaced after 1953."],["Spielwalze des Glockenspiels","In die Löcher werden Stifte gesetzt, die die Hebel der Glocken heben. Sie ist jünger als das Werk und wurde nach 1953 ausgetauscht."]],pakyvalce:["h",["Páky u válce","Kolíky je zvedají a dráty táhnou kladívka zvonků. Na snímcích je zakrývá válec."],["Levers by the drum","The pins lift them and the wires pull the hammers of the bells. In the photographs the drum hides them."],["Hebel an der Walze","Die Stifte heben sie, und die Drähte ziehen die Hämmer der Glocken. Auf den Aufnahmen verdeckt sie die Walze."]],podstavecvalce:["h",["Podstavec válce","Snímky ukazují jen jeho část, zbytek a uložení válce jsou doplněné."],["Stand of the drum","Photographs show only a part of it; the rest and the bearings of the drum are filled in."],["Gestell der Walze","Die Aufnahmen zeigen nur einen Teil, der Rest und die Lagerung der Walze sind ergänzt."]],dratky:["s",["Dráty ke zvonkům","Štěrbinou ve stropě vedou ke kladívkům šestnácti zvonků. Zvonky v modelu nejsou, protože jejich místo neznáme."],["Wires to the bells","Through a slot in the ceiling they lead to the hammers of sixteen bells. The bells are not in the model, because we do not know their place."],["Drähte zu den Glocken","Durch einen Schlitz in der Decke führen sie zu den Hämmern von sechzehn Glocken. Die Glocken fehlen im Modell, weil wir ihren Platz nicht kennen."]]},Ul={keys:Gd,help:Wd},My=[[/^Stand_0(2[7-9]|3[0-4])_/,"stulpravy"],[/^Stand_\d+_(leg|diagonal|lower_tie)/,"stulnohy"],[/^Stand_\d+_(inscription|plaque|plate_screw|screw_)/,"tabulka"],[/^Stand_/,"stul"],[/^Frames_/,"ramy"],[/^Transmission_\d+_crown_casting/,"nastavce"],[/^Transmission_\d+_crown_bar/,"tycnastavcu"],[/^Transmission_\d+_(dial_|mitre_|upper_|angle_|mounting_|motion_work|pivot_cap)/,"hridel"],[/^Transmission_\d+_bridge/,"loziska"],[/^Transmission_/,"skrytakola"],[/^Winding_\d+_(wound_cable|drum_)/,"bubny"],[/^Winding_\d+_suspended_line/,"lana"],[/^Winding_\d+_(ratchet|click)/,"rohatky"],[/^Winding_\d+_great_wheel/,"kolobubnu"],[/^Winding_\d+_(winding_gear|winding_pinion|gear_)/,"prevodnatahovani"],[/^Winding_|^Wheels_\d+_(upper_|wind_)/,"natahovani"],[/^Wheels_\d+_(trip_pin|pin_foot)/,"kolikove"],[/^Wheels_/,"kola"],[/^Linkages_\d+_setting_/,"klika"],[/^Linkages_/,"paky"],[/^Governors_/,"vetrnik"],[/^Escapement_/,"krok"],[/^Pendulum_\d+_ash_rod/,"tyckyvadla"],[/^Pendulum_\d+_(suspension|spring_)/,"zaveskyvadla"],[/^Pendulum_/,"cocka"]],$x=[...My,[/^Zed_strojovny/,"zed"],[/^podlaha_mistnosti/,"podlahastroj"],[/^schodiste_/,"schody"],[/^zebrik/,"zebrik"],[/^podlaha_2_patra/,"podlahadruhe"],[/^Rok_valec/,"bubnyroku"],[/^Rok_knoflik/,"knoflikroku"],[/^Rok_/,"strojroku"],[/^kalendar_prstenec/,"kalprstenec"],[/^kalendar_(segment|hvezda)/,"kalsegment"],[/^kalendar_kotouc/,"kalkotouc"],[/^kalendar_kolo_datum/,"kaldatum"],[/^kalendar_kolo/,"kalkola"],[/^kalendar_(paka|zavazi)/,"kalpaky"],[/^kalendar_/,"kalstroj"],[/^Kohout_(sloupek|stojka|tyc|vzpera)/,"drzakkohouta"],[/^Kovar_(levy|pravy)_(paka|drat)/,"pakakovare"],[/^zvon_(predni|zadni)_\d+_H/,"zvonyskryte"],[/^zvon_/,"zvony"],[/^kladivo_/,"kladivazvonu"],[/^stolice_/,"stolice"],[/^varhanky_pistala_7/,"sedmapistala"],[/^varhanky_(valecek|hridel)/,"valecekvarhanek"],[/^varhanky_pohon/,"pohonvarhanek"],[/^varhanky_/,"varhanky"],[/^kohout_/,"hlaskohouta"],[/^Prkno_v_otvoru/,"prkno"],[/^(kladka_|lano_vedeni)/,"vedenilan"],[/^zavazi_/,"zavazi"],...Gd],{stulzadni:Qx,pastorekbubnu:eS,kolokroku:tS,...Ty}=Wd,nS={...Ty,stul:["s",["Stůl stroje","Nese litinové rámy se soukolím. Jeho délka je přesná asi na 10 cm, zadní hranu snímky neukazují."],["Table of the movement","It carries the cast-iron frames with the wheels. Its length is accurate to about 10 cm; photographs do not show the rear edge."],["Werktisch","Er trägt die gusseisernen Gestelle mit dem Räderwerk. Seine Länge ist auf etwa 10 cm genau, die hintere Kante zeigt keine Aufnahme."]],stulnohy:["s",["Nohy a vzpěry stolu","Litinové nohy se prohýbají napříč stolem, vzpěry jsou ploché pásy."],["Legs and braces of the table","The cast-iron legs curve across the table; the braces are flat bars."],["Beine und Streben des Tisches","Die gusseisernen Beine sind quer zum Tisch geschwungen, die Streben sind flache Bänder."]],stulpravy:["w",["Pravá zadní noha stolu","Snímky neukazují ji ani její vzpěru."],["Right rear leg of the table","Photographs show neither it nor its brace."],["Rechtes hinteres Tischbein","Die Aufnahmen zeigen weder das Bein noch seine Strebe."]],tabulka:["s",["Tabulka","Připomíná Konráda Schustera, který stroj opravil a doplnil."],["Plate","It commemorates Konrád Schuster, who repaired and extended the movement."],["Tafel","Sie erinnert an Konrád Schuster, der das Werk instand setzte und ergänzte."]],skrytakola:["h",["Skrytá kola mezi rámy","Fotografie je neukazují. Jejich velikost, počet i místo si model domýšlí."],["Hidden wheels between the frames","Photographs do not show them. Their size, number and place are the model’s own guess."],["Verdeckte Räder zwischen den Gestellen","Die Aufnahmen zeigen sie nicht. Größe, Zahl und Lage nimmt das Modell nur an."]],loziska:["h",["Ložiska mezi rámy","Nesou skrytá kola. Fotografie je neukazují."],["Bearings between the frames","They carry the hidden wheels. Photographs do not show them."],["Lager zwischen den Gestellen","Sie tragen die verdeckten Räder. Die Aufnahmen zeigen sie nicht."]],kola:["s",["Kola stroje","Přední kola jsou podle fotografií, počet zubů je přibližný. Převody model neřeší, proto stojí."],["Wheels of the movement","The front wheels follow photographs; the number of their teeth is approximate. The model does not cover the gearing, so they stand still."],["Räder des Werks","Die vorderen Räder folgen den Aufnahmen, ihre Zähnezahl ist ungefähr. Die Übersetzungen bildet das Modell nicht nach, deshalb stehen sie still."]],rohatky:["s",["Rohatka se západkou","Je na bubnu mezi lanem a velkým kolem. Západky jsou domněnka."],["Ratchet wheel and click","It sits on the drum between the rope and the great wheel. The clicks are conjecture."],["Sperrrad mit Klinke","Es sitzt auf der Trommel zwischen Seil und großem Rad. Die Sperrklinken sind eine Vermutung."]],kolobubnu:["s",["Velké kolo bubnu","Přenáší tah závaží do stroje. Jak hluboko leží a kolik má zubů, je odhad."],["Great wheel of the drum","It passes the pull of the weight on to the train. How deep it lies and how many teeth it has are estimates."],["Großes Rad der Trommel","Es gibt den Zug des Gewichts an das Werk weiter. Wie tief es liegt und wie viele Zähne es hat, ist geschätzt."]],paky:["s",["Páky","Vedou podél předních rámů. Co spouštějí, ze snímků nevíme. Jejich hloubka a čepy jsou odhad."],["Levers","They run along the front frames. Photographs do not tell what they release. Their depth and pivots are estimates."],["Hebel","Sie laufen an den vorderen Gestellen entlang. Was sie auslösen, zeigen die Aufnahmen nicht. Tiefe und Zapfen sind geschätzt."]],vetrnik:["s",["Větrník","Lopatky brzdí o vzduch, aby stroj po spuštění neběžel příliš rychle. Převod k němu je domněnka."],["Fly","Its blades brake against the air, so that the train does not run too fast once released. The gearing that drives it is conjecture."],["Windfang","Seine Flügel bremsen an der Luft, damit das Werk nach dem Auslösen nicht zu schnell läuft. Die Übersetzung zu ihm ist eine Vermutung."]],zed:["h",["Zeď s ciferníky zezadu","Ze strojovny je omítnutá. Boční stěny v modelu nejsou, místnost nikdo nezaměřil."],["Wall with the dials, from behind","On the side of the clock room it is plastered. The side walls are not in the model, because the room has not been measured."],["Wand mit den Zifferblättern von hinten","Zur Uhrenkammer hin ist sie verputzt. Die Seitenwände fehlen im Modell, der Raum ist nicht vermessen."]],podlahastroj:["h",["Podlaha strojovny","Její výška je odvozená ze stroje, místnost nikdo nezaměřil."],["Floor of the clock room","Its height is inferred from the movement, because the room has not been measured."],["Boden der Uhrenkammer","Seine Höhe ist aus dem Werk erschlossen, der Raum ist nicht vermessen."]],schody:["j",["Otvor schodiště","Kulatým otvorem vedou dolů točité schody. Jejich stupně v modelu nejsou."],["Opening of the staircase","A spiral staircase leads down through the round hole. Its steps are not in the model."],["Treppenöffnung","Durch die runde Öffnung führt eine Wendeltreppe hinunter. Ihre Stufen fehlen im Modell."]],zebrik:["j",["Žebřík","Vede výlezem ve stropě do 2. patra."],["Ladder","It leads through a hatch in the ceiling to the second floor."],["Leiter","Sie führt durch eine Luke in der Decke in den 2. Stock."]],strop:["s",["Strop strojovny","Má štěrbiny pro lana závaží a dráty zvonkohry a výlez do 2. patra."],["Ceiling of the clock room","It has slots for the ropes of the weights and the wires of the carillon and a hatch to the second floor."],["Decke der Uhrenkammer","Sie hat Schlitze für die Gewichtsseile und die Drähte des Glockenspiels und eine Luke zum 2. Stock."]],podlahadruhe:["h",["Podlaha 2. patra","Stojí na ní zvonkohra, varhánky a měch kohouta."],["Floor of the second storey","The carillon, the little organ and the cock’s bellows stand on it."],["Boden des 2. Stocks","Auf ihm stehen Glockenspiel, Hirtenorgel und der Blasebalg des Hahns."]],strojroku:["s",["Stroj letopočtu","Postavil ho Konrád Schuster. Čtyři bubny s číslicemi stojí mezi dvěma tmavými bočnicemi. Pohon ani spojení s okénkem na líci neznáme."],["Machine of the year number","It was built by Konrád Schuster. Four drums with digits stand between two dark side plates. We know neither its drive nor how it is connected with the window on the front."],["Werk der Jahreszahl","Gebaut hat es Konrád Schuster. Vier Walzen mit Ziffern stehen zwischen zwei dunklen Seitenplatten. Den Antrieb und die Verbindung zum Fenster der Schauseite kennen wir nicht."]],bubnyroku:["s",["Bubny letopočtu","Každý má deset stran s vystouplými číslicemi, v modelu jsou natočené na rok 1955. Písmo číslic a měděná barva jsou domněnka."],["Drums of the year number","Each has ten sides with raised digits; in the model they are turned to 1955. The lettering and the copper colour are conjecture."],["Walzen der Jahreszahl","Jede hat zehn Seiten mit erhabenen Ziffern, im Modell stehen sie auf 1955. Schriftform und Kupferfarbe sind eine Vermutung."]],knoflikroku:["s",["Knoflík na hřídeli","Vyčnívá z bočnice stroje letopočtu. K čemu slouží, nevíme."],["Knob on the arbor","It sticks out of the side plate of the year machine. We do not know its purpose."],["Knopf auf der Welle","Er ragt aus der Seitenplatte des Jahreswerks. Seinen Zweck kennen wir nicht."]],kalstroj:["s",["Rám kalendářního stroje","Stroj je v podobě po přestavbě Konráda Schustera z let 1946 až 1955."],["Frame of the calendar work","The machine is shown as Konrád Schuster rebuilt it between 1946 and 1955."],["Gestell des Kalenderwerks","Das Werk ist nach dem Umbau durch Konrád Schuster zwischen 1946 und 1955 gezeigt."]],kalprstenec:["s",["Prstenec kalendáře","Otáčí prstencem dnů na líci. Časopis z roku 1899 uvádí 363 zubů a k nim segment se třemi, článek z roku 2015 365 zubů. Ze snímku to rozhodnout nejde."],["Ring of the calendar","It turns the ring of the days on the front. A journal of 1899 gives 363 teeth and a segment with three more, an article of 2015 gives 365. The photograph cannot settle it."],["Ring des Kalenders","Er dreht den Ring der Tage an der Schauseite. Eine Zeitschrift von 1899 nennt 363 Zähne und dazu ein Segment mit dreien, ein Artikel von 2015 nennt 365. Die Aufnahme kann es nicht entscheiden."]],kalsegment:["h",["Segment a hvězda","Segment se třemi zuby a pohyblivou čtyřcípou hvězdu popisuje časopis z roku 1899. Na snímku je nerozeznáme."],["Segment and star","A journal of 1899 describes a segment with three teeth and a movable four-pointed star. We cannot make them out in the photograph."],["Segment und Stern","Ein Segment mit drei Zähnen und einen beweglichen vierzackigen Stern beschreibt eine Zeitschrift von 1899. Auf der Aufnahme sind sie nicht zu erkennen."]],kalkotouc:["s",["Kotouč 48 měsíců","Otočí se jednou za čtyři roky. Zářezy na obvodu odlišují kratší měsíce, nejhlubší patří únorům."],["Disc of 48 months","It turns once in four years. Notches in its edge mark the shorter months; the deepest belong to February."],["Scheibe der 48 Monate","Sie dreht sich einmal in vier Jahren. Kerben am Rand kennzeichnen die kürzeren Monate, die tiefsten gehören zum Februar."]],kaldatum:["s",["Kolo s 31 zuby","Že počítá dny v měsíci, je náš výklad."],["Wheel with 31 teeth","That it counts the days of the month is our interpretation."],["Rad mit 31 Zähnen","Dass es die Tage des Monats zählt, ist unsere Deutung."]],kalkola:["s",["Kola kalendářního stroje","Počty zubů vycházejí z rozteče na snímku. Jak do sebe kola zabírají, model neřeší."],["Wheels of the calendar work","The numbers of teeth follow from their spacing in the photograph. How the wheels engage is not covered by the model."],["Räder des Kalenderwerks","Die Zähnezahlen ergeben sich aus der Teilung auf der Aufnahme. Wie die Räder ineinandergreifen, bildet das Modell nicht nach."]],kalpaky:["s",["Páky se závažími","Časopis z roku 1899 píše, že každou půlnoc spadne páka. Jak páky spolupracují, jsme nerozluštili."],["Levers with weights","A journal of 1899 says that a lever drops every midnight. We have not worked out how the levers act together."],["Hebel mit Gewichten","Eine Zeitschrift von 1899 schreibt, dass jede Mitternacht ein Hebel fällt. Wie die Hebel zusammenwirken, haben wir nicht entschlüsselt."]],zvony:["p",["Zvony","Je jich šestnáct ve čtyřech řadách a dohromady váží 300 kg. Jejich velikost je dopočtená z poměrů na snímku a z váhy, tóny neznáme."],["Bells","There are sixteen in four rows, weighing 300 kg together. Their size is computed from the proportions in the photograph and the weight; their notes are not known."],["Glocken","Es sind sechzehn in vier Reihen, zusammen 300 kg schwer. Ihre Größe ist aus den Verhältnissen auf der Aufnahme und dem Gewicht berechnet, die Töne sind unbekannt."]],zvonyskryte:["h",["Zvon, který snímek neukazuje","Doplněný je podle doloženého počtu: šestnáct zvonů ve čtyřech řadách."],["A bell not seen in the photograph","It is added to match the documented number: sixteen bells in four rows."],["Glocke, die die Aufnahme nicht zeigt","Sie ist nach der belegten Zahl ergänzt: sechzehn Glocken in vier Reihen."]],kladivazvonu:["p",["Kladiva zvonů","Každý zvon má dvě. Druhý prut za ramenem je nejspíš pero, které drží hlavu kousek od zvonu."],["Hammers of the bells","Each bell has two. The second bar behind the arm is probably a spring that keeps the head just off the bell."],["Glockenhämmer","Jede Glocke hat zwei. Der zweite Stab hinter dem Arm ist wahrscheinlich eine Feder, die den Kopf knapp von der Glocke fernhält."]],stolice:["p",["Zvonová stolice","Zvony visí na obou jejích stranách, dráty vedou středem."],["Bell frame","The bells hang on both its sides; the wires run up the middle."],["Glockenstuhl","Die Glocken hängen an seinen beiden Seiten, die Drähte laufen in der Mitte."]],varhanky:["p",["Pastýřské varhánky","Mají měch a jedenáct míst pro píšťaly. Nejspíš právě ony hrají v poledne pastorále Vladimíra Lablera."],["Shepherd’s little organ","It has bellows and places for eleven pipes. It is probably this machine that plays Vladimír Labler’s pastorale at noon."],["Hirtenorgel","Sie hat einen Blasebalg und Plätze für elf Pfeifen. Wahrscheinlich spielt sie mittags die Pastorale von Vladimír Labler."]],sedmapistala:["h",["Sedmá píšťala","Na snímku je její místo prázdné, model ji doplňuje."],["The seventh pipe","Its place is empty in the photograph; the model adds it."],["Die siebte Pfeife","Ihr Platz ist auf der Aufnahme leer, das Modell ergänzt sie."]],valecekvarhanek:["h",["Váleček varhánek","Leží pod klávesami, snímek ho neukazuje."],["Barrel of the little organ","It lies under the keys; the photograph does not show it."],["Walze der Hirtenorgel","Sie liegt unter den Tasten, die Aufnahme zeigt sie nicht."]],pohonvarhanek:["p",["Díly u varhánek","Tvary jsou jen přibližné, účel dílů neznáme."],["Parts beside the little organ","Their shapes are only approximate and we do not know their purpose."],["Teile neben der Hirtenorgel","Ihre Formen sind nur ungefähr, den Zweck kennen wir nicht."]],hlaskohouta:["p",["Hlas kohouta","Měch s dvoudílnou píšťalou. Kohout jím v poledne zakokrhá."],["The voice of the cock","Bellows with a two-part pipe. With them the cock crows at noon."],["Die Stimme des Hahns","Ein Blasebalg mit zweiteiliger Pfeife. Damit kräht der Hahn mittags."]],drzakkohouta:["s",["Držák kohouta","Sloupek drží bidlo s kohoutem a tyč ke středu mříže. Čím se pohybují křídla, na snímku vidět není."],["Holder of the cock","The post carries the perch with the cock and a rod to the centre of the grille. The photograph does not show what moves the wings."],["Halter des Hahns","Der Pfosten trägt die Stange mit dem Hahn und einen Stab zur Mitte des Gitters. Was die Flügel bewegt, zeigt die Aufnahme nicht."]],pakakovare:["s",["Páka kováře","Hýbe jeho paží. Má kulaté protizávaží a drát, který vede skrz prkno. Kam pokračuje, nevíme."],["Lever of the smith","It moves his arm. It has a round counterweight and a wire that passes through the board. We do not know where the wire goes from there."],["Hebel des Schmieds","Er bewegt den Arm. Er hat ein rundes Gegengewicht und einen Draht, der durch das Brett geht. Wohin er weiterläuft, wissen wir nicht."]],prkno:["s",["Prkno v otvoru","Stojí na něm kováři a v druhém otvoru hudebníci. Končí asi 25 cm za lícem."],["Board in the opening","The smiths stand on it and, in the other opening, the musicians. It ends about 25 cm behind the front."],["Brett in der Öffnung","Auf ihm stehen die Schmiede und in der anderen Öffnung die Musiker. Es endet etwa 25 cm hinter der Schauseite."]],lana:["s",["Lana závaží","Osm lan mizí ve štěrbinách stropu. Jejich další cesta je domněnka."],["Ropes of the weights","Eight ropes disappear into slots in the ceiling. Their course from there is conjecture."],["Gewichtsseile","Acht Seile verschwinden in Schlitzen der Decke. Ihr weiterer Weg ist eine Vermutung."]],vedenilan:["h",["Kladky a lana nad stropem","Model vede lana k šachtě tak, aby se nekřížila. Jak vedou ve skutečnosti, nevíme."],["Pulleys and ropes above the ceiling","The model leads the ropes to the shaft so that they do not cross. How they really run is not known."],["Rollen und Seile über der Decke","Das Modell führt die Seile kreuzungsfrei zum Schacht. Wie sie wirklich laufen, wissen wir nicht."]],zavazi:["i",["Závaží","Je jich osm a váží 25 až 70 kg. Kde šachta je a které závaží patří ke kterému lanu, nevíme."],["Weights","There are eight, weighing 25 to 70 kg. We do not know where the shaft is and which weight belongs to which rope."],["Gewichte","Es sind acht, 25 bis 70 kg schwer. Wo der Schacht liegt und welches Gewicht zu welchem Seil gehört, wissen wir nicht."]],dratky:["s",["Dráty ke zvonům","Štěrbinou ve stropě vedou ke kladivům zvonkohry. Který drát patří ke kterému kladivu, je domněnka."],["Wires to the bells","Through a slot in the ceiling they lead to the hammers of the carillon. Which wire belongs to which hammer is conjecture."],["Drähte zu den Glocken","Durch einen Schlitz in der Decke führen sie zu den Hämmern des Glockenspiels. Welcher Draht zu welchem Hammer gehört, ist eine Vermutung."]]};var ky={s:["Odečteno z fotografií stroje z let 1955 až 2019.","Read from photographs of the movement taken between 1955 and 2019.","Aus Fotografien des Werks von 1955 bis 2019 abgelesen."],r:["Odečteno z dnešního snímku strojovny.","Read from a present-day photograph of the clock room.","Aus einer heutigen Aufnahme der Uhrenkammer abgelesen."],h:["Tvar a poloha jsou domněnka.","Its shape and place are conjecture.","Form und Lage sind eine Vermutung."],w:["Jejich tvar je závěr.","Their shape is an inference.","Ihre Form ist erschlossen."],z:["Závěr z několika snímků, přímo to vidět není.","Concluded from several photographs; it is not seen directly.","Aus mehreren Aufnahmen erschlossen, direkt zu sehen ist es nicht."]},Ey=[[/^podlaha_mistnosti/,"podlahastroj"],[/^schodiste_/,"schody"],...Ul.keys],Ay={...Ul.help,podlahastroj:["h",["Podlaha strojovny","Výška i rozsah jsou odvozené, místnost nikdo nezaměřil. Stěny v modelu nejsou."],["Floor of the clock room","Its height and extent are inferred, because the room has not been measured. The walls are not in the model."],["Boden der Uhrenkammer","Höhe und Ausdehnung sind erschlossen, der Raum ist nicht vermessen. Die Wände fehlen im Modell."]],schody:["r",["Otvor schodiště","Kulatým otvorem vedou dolů točité schody, jejich stupně v modelu nejsou."],["Opening of the staircase","A spiral staircase leads down through the round hole; its steps are not in the model."],["Treppenöffnung","Durch die runde Öffnung führt eine Wendeltreppe hinunter, ihre Stufen fehlen im Modell."]],strop:["s",["Strop strojovny","Jen prkna se štěrbinami, kterými procházejí lana závaží."],["Ceiling of the clock room","Only the boards with the slots for the ropes of the weights."],["Decke der Uhrenkammer","Nur die Bretter mit den Schlitzen für die Gewichtsseile."]],valec:["s",["Hrací válec zvonkohry","Do otvorů se zasazují kolíky, které zvedají páky zvonků. Dnešní válec je novější než rok 1953, rozměr 70 × 80 cm uvádí už zpráva z roku 1899."],["Playing drum of the carillon","Pins set in its holes lift the levers of the bells. Today’s drum is later than 1953, but a report of 1899 already gives the size of 70 × 80 cm."],["Spielwalze des Glockenspiels","In die Löcher werden Stifte gesetzt, die die Hebel der Glocken heben. Die heutige Walze ist jünger als 1953, die Größe von 70 × 80 cm nennt aber schon ein Bericht von 1899."]]},Ye={kind:"stroj",side:{mid:Math.PI,turn:1.45,far:13,ground:1.6,box:[[-1.9,2.3,-2.6],[2.1,6.1,0]]},who:(e)=>"stroj/"+((Ey.find(([t])=>t.test(e))||[])[1]||e),wide:new Set(["stroj/podlahastroj"]),helpOf:(e)=>{let t=Ay[e.slice(6)];return t&&[t,ky[t[0]]]},stops:{stroj:{room:"through",view:[[0.1,4.25,-0.6],[5,4.7],[0,0,1]],b:["Stroj za lícem","Movement","Uhrwerk"],h:["Stroj firmy Korfhage","The Korfhage movement","Das Werk der Firma Korfhage"],t:["Líc je tu průhledný. Stojí za ním stroj firmy Ed. Korfhage & Söhne z roku 1898, kola planet leží v ose velkého ciferníku. Fotografie známe až z let 1955 až 2019, po opravě Konráda Schustera. Že stroj stejně vypadal i v letech 1898 a 1926, je závěr.","Here you see through the front. Behind it stands the movement by Ed. Korfhage & Söhne of 1898; the wheels of the planets lie on the axis of the large dial. We know photographs only from 1955 to 2019, after Konrád Schuster’s repair. That it looked the same in 1898 and 1926 is an inference.","Hier ist die Schauseite durchsichtig. Dahinter steht das Werk der Firma Ed. Korfhage & Söhne von 1898, die Planetenräder liegen in der Achse des großen Zifferblatts. Fotografien kennen wir erst von 1955 bis 2019, nach Konrád Schusters Instandsetzung. Dass es 1898 und 1926 ebenso aussah, ist erschlossen."]},strojovna:{room:"alone",view:[[0.05,4.15,-1.3],[5.5,4.3],[-3,1.5,-5.6]],b:["Ze strojovny","Clock room","Uhrenkammer"],h:["Pohled ze strojovny","Seen from the clock room","Blick aus der Uhrenkammer"],t:["Na stole stojí litinové rámy se soukolím, za nimi hrací válec zvonkohry a vzadu kola planet. Kola se nehýbou, převody ani krok model neřeší. Podoba kroku je domněnka. Stěna s ciferníky, kalendářní stroj, zvony a závaží tu chybí.","Cast-iron frames with the wheels stand on the table, behind them the playing drum of the carillon and at the back the wheels of the planets. Nothing moves: the model covers neither the gearing nor the escapement, whose shape is conjecture. The wall with the dials, the calendar work, the bells and the weights are left out.","Auf dem Tisch stehen die gusseisernen Gestelle mit dem Räderwerk, dahinter die Spielwalze und hinten die Planetenräder. Nichts bewegt sich: Übersetzungen und Hemmung bildet das Modell nicht nach, die Form der Hemmung ist eine Vermutung. Die Wand mit den Zifferblättern, Kalenderwerk, Glocken und Gewichte fehlen."]}},about:["Stroj za lícem dodala roku 1898 firma Ed. Korfhage & Söhne. Jeho model vznikl na základě textových a obrazových pramenů a je odečtený z fotografií skutečného stroje. Ty pocházejí až z let 1955 až 2019, tedy po opravě Konráda Schustera z let 1946 až 1955. Snímek stroje z let 1898 až 1945 neznáme; že stejně vypadal i v letech 1898 a 1926, je závěr. Hrací válec je po roce 1953 nový, rozměr 70 × 80 cm je doložený už v roce 1899. Gravitační krok je doložený v textu, jeho podoba v modelu je domněnka podle Denisonova návrhu. Místo stroje za lícem je odvozené z osy velkého ciferníku, strojovna zaměřená není. Pravé nohy stolu a jeho pravá zadní vzpěra jsou závěr, čočka a závěs kyvadla domněnka. Barvy jsou podle snímků z let 2015 a 2019, původní nátěr neznáme. Kalendářní stroj, zvonkohra a závaží v pohledu chybí.","The movement behind the front was supplied in 1898 by Ed. Korfhage & Söhne. Its model is based on written and pictorial sources and read from photographs of the real movement. These date only from 1955 to 2019, after Konrád Schuster’s repair of 1946 to 1955. We know no photograph of the movement from 1898 to 1945; that it looked the same in 1898 and 1926 is an inference. The playing drum is new since 1953, but its size of 70 × 80 cm is documented as early as 1899. The gravity escapement is documented in writing; its shape in the model is conjecture after Denison’s design. The place of the movement behind the front is inferred from the axis of the large dial, and the clock room has not been measured. The right legs of the table and its right rear brace are an inference; the bob and the suspension of the pendulum are conjecture. The colours follow photographs of 2015 and 2019; the original paint is not known. The calendar work, the carillon and the weights are left out of the view.","Das Werk hinter der Schauseite lieferte 1898 die Firma Ed. Korfhage & Söhne. Sein Modell beruht auf Text- und Bildquellen und ist aus Fotografien des wirklichen Werks abgelesen. Diese stammen erst aus den Jahren 1955 bis 2019, also nach Konrád Schusters Instandsetzung von 1946 bis 1955. Eine Aufnahme des Werks aus den Jahren 1898 bis 1945 kennen wir nicht; dass es 1898 und 1926 ebenso aussah, ist erschlossen. Die Spielwalze ist seit 1953 neu, ihre Größe von 70 × 80 cm ist aber schon 1899 belegt. Die Schwerkrafthemmung ist schriftlich belegt, ihre Form im Modell ist eine Vermutung nach Denisons Entwurf. Die Lage des Werks hinter der Schauseite ist aus der Achse des großen Zifferblatts erschlossen, die Uhrenkammer ist nicht vermessen. Die rechten Tischbeine und die rechte hintere Strebe sind erschlossen, Linse und Aufhängung des Pendels sind Vermutung. Die Farben folgen Aufnahmen von 2015 und 2019, der ursprüngliche Anstrich ist unbekannt. Kalenderwerk, Glockenspiel und Gewichte fehlen in der Ansicht."],stands:["Stojí i celý stroj za lícem, protože jeho převody ani krok model neřeší.","The whole movement behind the front stands still as well, because the model covers neither its gearing nor its escapement.","Auch das ganze Werk hinter der Schauseite steht still, weil das Modell weder seine Übersetzungen noch die Hemmung nachbildet."]};var jd=(e)=>Number(e).toFixed(4);function Ry(e,t,n){return e.onBeforeCompile=(i)=>{if(Object.assign(i.uniforms,t),n)i.uniforms.podle={value:n.light},i.uniforms.stred={value:n.lit};i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSky; ${n?"uniform vec3 podle[16], stred;":"attribute vec3 svetlo; uniform float jas, zpredu;"}`).replace("#include <color_vertex>",`#include <color_vertex>
#ifdef USE_COLOR_ALPHA
vColor.rgb *= vColor.rgb;
#endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(n?"{ vec3 n = normalize(mat3(modelMatrix) * normal), p = (modelMatrix * vec4(position, 1.)).xyz - stred; vSky = max(podle[0] + podle[1] * n.x + podle[2] * n.y + podle[3] * n.z + podle[4] * n.x * n.y + podle[5] * n.y * n.z + podle[6] * n.x * n.z + podle[7] * (n.x * n.x - n.z * n.z) + podle[8] * (3. * n.y * n.y - 1.) + podle[9] * p.x + podle[10] * p.y + podle[11] * p.z + podle[12] * p.x * p.x + podle[13] * p.z * p.z + podle[14] * p.z * n.z + podle[15] * p.x * n.x, vec3(.002)); }":"{ float l = svetlo.x * svetlo.x * jas, r = svetlo.y * 255. / 31.5, b = svetlo.z * 255. / 31.5; vSky = l * vec3(r, (1. - .2126 * r - .0722 * b) / .7152, b) + zpredu * (.35 + .65 * max(normal.z, 0.)); }"));let s=t.prevod.value.image.width;i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform highp sampler3D prevod; varying vec3 vSky;`).replace("#include <lights_fragment_maps>",`#if defined(USE_ENVMAP) && defined(RE_IndirectSpecular)
radiance += getIBLRadiance(geometryViewDir, geometryNormal, material.roughness);
#endif`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= vSky; reflectedLight.indirectSpecular *= mix(.06, 1., clamp(vSky.g * 1.8, 0., 1.));").replace("#include <tonemapping_fragment>",`gl_FragColor.rgb = texture(prevod, clamp((log2(max(gl_FragColor.rgb, 1e-5)) + 8.) / 14., 0., 1.) * ${jd((s-1)/s)} + ${jd(0.5/s)}).rgb;`).replace("#include <colorspace_fragment>","")},e.customProgramCacheKey=()=>n?"toci":"stoji",e}async function Fl(e,t,n,i=()=>!1){let[s,r]=await ca(e),a=[],o=da(s.g,r,a),l={prevod:{value:Il(s.cube,r,o)},jas:{value:s.light},zpredu:{value:0}};o+=3*s.cube**3;let h=(f)=>{let p=i(f);return p===!0?"okoli":p||""},c=new hn,d={},u=new Map,m=[],v=[];s.rows.forEach(([f,p,k,x,w,C,A="",z=1],O)=>{let S=a[O],b={s:S,col:p,other:C||p,two:!!C,name:s.names[f],L:null};if(!w){b.L=new Uint8Array(3*S.v);for(let N=0;N<3;N++,o+=S.v)for(let W=0,B=0;W<S.v;W++)b.L[3*W+N]=B=B+r[o+W]&255}let E=[w,k,x,A,z,h(b.name)].join("|");if(!u.has(E))u.set(E,[]);u.get(E).push(b)});for(let f in s.turn){let p=d[f]=new hn,k=s.turn[f];p.matrixAutoUpdate=!1,p.userData={at:new P(...k.at),axis:new P(...k.axis),lit:new P(...k.lit||k.at),light:Array.from({length:16},(x,w)=>new P(...k.light.slice(3*w,3*w+3)))},c.add(p)}for(let[f,p]of u){let[k,x,w,C,A,z]=f.split("|"),O=p.reduce((re,ue)=>re+ue.s.v,0),S=p.reduce((re,ue)=>re+ue.s.I.length,0),b=new Float32Array(3*O),E=new Int8Array(4*O),N=new Uint8Array(4*O),W=new Uint8Array(4*O),B=k?null:new Uint8Array(3*O),Z=C?new Float32Array(2*O):null,j=new Uint32Array(S),Q=[],H=0,D=0;for(let re of p){if(b.set(re.s.P,3*H),E.set(re.s.N,4*H),B)B.set(re.L,3*H);if(Z)Z.set(re.s.U,2*H);for(let[ue,xe]of[[N,re.col],[W,re.other]]){let G=[...xe.map((U)=>Math.round(255*Math.sqrt(U))),255];for(let U=0;U<re.s.v;U++)ue.set(G,4*(H+U))}for(let ue=0;ue<re.s.I.length;ue++)j[D+ue]=re.s.I[ue]+H;Q.push([D,re.s.I.length,t(re.name)]),H+=re.s.v,D+=re.s.I.length}let q=new Zt;if(q.setAttribute("position",new st(b,3)),q.setAttribute("normal",new st(E,4,!0)),Z)q.setAttribute("uv",new st(Z,2));else q.setAttribute("color",new st(N,4,!0));if(B)q.setAttribute("svetlo",new st(B,3,!0));q.setIndex(new st(j,1));let ee=new St(q,Ry(new ss({metalness:+w,roughness:+x,side:Dt,vertexColors:!C}),l,k&&d[k].userData));if(ee.userData.parts=ra(Q,b,j),ee.userData.layer=z,(k?d[k]:c).add(ee),C)ee.material.color.setRGB(...p[0].col),n(C,Z.some((re)=>re>1.02)).then((re)=>{if(re)ee.material.map=re,ee.userData.gain=+A,ee.material.color.setScalar(+A*(ee.userData.dim||1)),ee.material.needsUpdate=!0});else if(p.some((re)=>re.two))m.push([ee,new st(W,4,!0),q.attributes.color,+w]);if(C&&p[0].two)v.push([ee,p[0].other[1]/p[0].col[1]])}return{root:c,turn:d,colours:(f,p)=>{if(p)for(let[k,x]of v){let w=f?x:1;k.material.color.multiplyScalar(w/(k.userData.dim||1)),k.userData.dim=w}for(let[k,x,w,C]of m)k.geometry.setAttribute("color",f?x:w),k.material.metalness=f?0:C},front:(f)=>{l.zpredu.value=f},mirror:Ll(s.okoli),tri:a.reduce((f,p)=>f+p.I.length/3,0)}}var{states:Ks,base:Qd,version:zy,room:Cy,pictures:Py,about:Dy,later:Iy}=window.LIC,Le=(e)=>document.querySelector(e),xn=(e)=>[...document.querySelectorAll(e)],eu=(e,t,n)=>Math.min(n,Math.max(t,e)),qs={cs:0,en:1,de:2},Nl={cs:"cs-CZ",en:"en-GB",de:"de-DE"},tu=Math.min(screen.width,screen.height)<700,mt="cs",et=document.documentElement.dataset.state,Js=(e)=>mt==="cs"?e.replace(/(^|[\s(„])([kosuvzaiKOSUVZAI]) /g,"$1$2 "):e,Gt=(e)=>Js(e[qs[mt]]),Wt=(e,...t)=>Gt(ti[e+et]||ti[e]).replace(/\{(\d)\}/g,(n,i)=>t[i]),Vt={...El,...Ye?.stops},Ly=(e,t=1)=>e.toFixed(t).replace(".",mt==="en"?".":","),Ut=new fl({antialias:!0,alpha:!0});Ut.setPixelRatio(Math.min(devicePixelRatio,tu?1.75:2));Ut.toneMapping=_n;Le("#scena").prepend(Ut.domElement);var un=new Us,ht=new Bt(30,1,0.1,260),ct=new gl(ht,Ut.domElement);ct.enableDamping=!0;ct.dampingFactor=0.12;ct.minDistance=0.35;ct.maxDistance=90;ct.minAzimuthAngle=-1.2;ct.maxAzimuthAngle=1.2;ct.minPolarAngle=0.5;ct.maxPolarAngle=2.7;var nu=new Gs(Ut);un.add(new qr(16777215,Math.PI));var Uy=js(Rl[0],1,1),Fy=js(Rl[1]+1,1,1)-0.000001,wi=gd({lang:()=>mt,id:()=>et,day:js,date:Vs,low:Uy,high:Fy,now:()=>Ld(Date.now()),moved:(e,t)=>{if(Gn=e,su(),t)_a(!0)},step:(e)=>Kl(e),keys:ti.hP?[["P",ti.hP,()=>ga(Ks[(Ks.indexOf(et)+1)%Ks.length])]]:[]}),Vl=_d({lang:()=>mt,id:()=>et}),Gn=wi.D,zt=!0,ii=Xs(et,Gn),Ny=Hd({base:Qd,version:zy,pictures:Py,small:tu,axes:Dd,redraw:()=>zt=!0,who:Ud}),Ft={},fn=fd({ren:Ut,cam:ht,orb:ct,roots:[],tip:Le("#nazev"),wide:(e)=>Tl.has(e.split("|")[0])||!!Ye?.wide.has(e),redraw:()=>zt=!0,text:(e)=>{let t=Ye&&e.startsWith("stroj/")&&Ye.helpOf(e,et);if(t)return[...t[0][1+qs[mt]],t[1]?Gt(t[1]):""].map(Js);let n=kl(e.split("|")[0],et);return n&&[...n[1+qs[mt]],n[0]?Gt(Ml[n[0]]):""].map(Js)}});xn(".ikona, #predchozi, #dalsi, #jazyk button").forEach(fn.button);var Oy=new P(0,0,1),fa=new ot;function iu(){if(!yt||!Ye.rest)return;let e=la[Ye.rest],t=(n)=>{let{at:i,axis:s}=yt.turn[n].userData;return new ot().makeTranslation(i).multiply(fa.makeRotationAxis(s,(s.z<0?-1:1)*Bn(ii.a[n]-e[n],360)*Ws)).multiply(fa.makeTranslation(-i.x,-i.y,-i.z))};for(let n in yt.turn){let i=yt.turn[n],s=Ye.carried[n];if(i.matrix.copy(t(n)),s)i.matrix.premultiply(t(s));i.matrixWorldNeedsUpdate=!0}zt=!0}function su(){ii=Xs(et,Gn);let e=Ft[et];if(jt)iu();if(!e)return;for(let t in e.turn){let n=e.turn[t],i=Bn(ii.a[t]-la[et][t],360),s=ii.shift?.[t]||0;if(n.userData.w===i&&n.userData.far===s)continue;n.userData.w=i,n.userData.far=s;let{x:r,y:a,z:o,axis:l}=n.userData,h=la[et][t]*Ws;n.matrix.makeTranslation(r,a,o).multiply(fa.makeRotationAxis(l||Oy,i*Ws)).multiply(fa.makeTranslation(s*Math.cos(h)-r,s*Math.sin(h)-a,-o)),n.matrixWorldNeedsUpdate=!0,zt=!0}}var ua=0;async function ga(e){et=e,ua++;let t=ua;if(fn.hide(),cu(),!Xl(Yt))ps("celek");if(document.documentElement.dataset.state=e,history.replaceState(null,"",`../${e}/${location.search}${location.hash}`),ii=Xs(e,Gn),tr(),wi.state(),Vl.state(),!Ft[e]){let n=Le("#nacitam");n.hidden=!1,n.textContent=Wt("loading");try{Ft[e]=await Ny(e)}catch(i){if(console.error(i),t===ua)n.textContent=Wt("failed");return}if(Ft[e].root.visible=!1,un.add(Ft[e].root),!un.environment)un.environment=nu.fromEquirectangular(Ft[e].mirror).texture;Ft[e].mirror.dispose()}if(t!==ua)return;Le("#nacitam").hidden=!0,fs(),va(),su(),_a(!0)}var yt=null,Vd=null,Ys=!1,Ol=!1,jt,Bl="celek";function va(){let e=jt,t=e?yt?.root:Ft[et]?.root;for(let i in Ft)Ft[i].root.visible=i===et&&e!=="alone";if(yt){if(yt.root.visible=!!e,e)By(e),iu()}let n=e==="alone"?Ye.side:{mid:0,turn:1.2,far:90};if(ct.minAzimuthAngle=n.mid-n.turn,ct.maxAzimuthAngle=n.mid+n.turn,ct.maxDistance=n.far,Ye?.colours)Le("#podle").hidden=!e;if(t)fn.roots([t]),Le("#nacitam").hidden=!!Ft[et]||e==="alone";if(zt=!0,e&&!yt)Hy();lu()}function By(e){if(Ye.shown)yt.root.traverse((t)=>{let n=t.userData,i=n.layer;if(!i)return;t.visible=Ye.shown(i,e,et);let s=Ye.unknown(i,et),r=t.geometry;if(s===!!n.own)return;if(s){let a=r.attributes.color,o=new qe(Ye.pale).toArray().map((l)=>Math.round(255*Math.sqrt(l)));n.own=[a,t.material.metalness,t.material.roughness],r.setAttribute("color",n.pale||=new st(a.array.map((l,h)=>o[h%4]??255),4,!0)),t.material.metalness=0,t.material.roughness=0.85}else r.setAttribute("color",n.own[0]),[,t.material.metalness,t.material.roughness]=n.own,n.own=null})}async function Hy(){let e=Le("#nacitam");Ol=!1,e.hidden=!1,e.textContent=Wt("loading");try{let t=await(Vd||=Fl(`${Qd}stroj.bin?v=${Cy}`,Ye.who,async()=>null,Ye.around));if(!yt){if(yt=t,t.light=nu.fromEquirectangular(t.mirror).texture,t.mirror.dispose(),Ye.at){let n=new P(...Ye.at);t.root.position.copy(n);for(let i in t.turn)t.turn[i].userData.lit.add(n)}if(Ys)t.colours(!0);un.add(t.root)}if(va(),jt==="alone"&&!Vt[Yt].room)hu()}catch(t){if(console.error(t),Vd=null,Ol=!0,jt)e.textContent=Wt("failed");lu()}}var ru=new Us,au=new St(new mi(2,2),new cn({vertexShader:"void main() { gl_Position = vec4(position.xy, .99999, 1.); }",fragmentShader:"void main() { gl_FragColor = vec4(vec3(.93, .92, .89) * .62, .62); }",transparent:!0,premultipliedAlpha:!0,depthWrite:!1,depthFunc:Xi,toneMapped:!1}));au.frustumCulled=!1;ru.add(au);function Gy(){let e=jt,t=Ft[et];if(!e||!yt)return Ut.render(un,ht);let n=un.environment,i=yt.root,s=e==="through";if(s)i.visible=!1,Ut.render(un,ht),Ut.autoClear=!1,Ut.render(ru,ht),Ut.clearDepth(),t.root.visible=!1,i.visible=!0,yt.front(0.6);if(un.environment=yt.light,Ut.render(un,ht),un.environment=n,s)yt.front(0),Ut.autoClear=!0,t.root.visible=!0}var Hl={lic:void 0,oba:"through",stroj:"alone"},Xd=(e)=>Object.keys(Vt).find((t)=>Vt[t].room===e),Gl=Ye&&{oba:Xd("through"),stroj:Xd("alone")},ou=Ye&&Sd({lang:()=>mt,kind:Ye.kind,put:Wy});function lu(){let e=Ol&&!!jt;ou?.light(e?jt==="alone"?"":"lic":Object.keys(Hl).find((t)=>Hl[t]===jt),e)}function Wy(e){let t=Hl[e],n=t==="alone"?Ye.side:{mid:0,turn:1.2},i=Vt[Yt].room;if(!(Math.abs(Bn(ct.getAzimuthalAngle()-n.mid+Math.PI,2*Math.PI)-Math.PI)<=n.turn&&!Object.values(Gl).includes(Yt)&&(t||!i)&&(t==="alone"||jt!=="alone"||ht.position.z>1)))return ps(t?Gl[e]:Xl(Bl)?Bl:"celek");if(jt=t,fn.hide(),va(),fs(),ya(),t==="alone"&&yt)hu()}var hu=()=>{if(xl([yt.root],ht)<Md)ps(Gl.stroj)},Xl=(e)=>!Vt[e].only||Vt[e].only===et,si=[],Yt="celek",At=null,$s=-1,Mi=!1,Wl=!1,pa=!0,jy=()=>{for(let[e,t,n]of[["mriz",Mi,"aGrille"],["sklo",!pa,"aGlass"]]){let i=Le("#"+e);if(i)i.textContent=Wt(i.dataset.t=t?n+"Back":n),i.disabled=jt==="alone"}},fs=()=>{let{mriz:e,sklo:t}=Ft[et]?.turn||{};if(e)e.visible=!Mi;if(t)t.visible=pa;for(let n in qs){let i=Ft[et]?.turn["napis_"+n];if(i)i.visible=n===mt}jy(),zt=!0},Zl=(e)=>e.width<800||Ti.on?0:Math.min(Le("#nahore").getBoundingClientRect().right-e.left,0.45*e.width);function er(e,t){let{tall:n}=Vt[e],i=Sn(Vt[e],"view"),s=Le("#scena").getBoundingClientRect(),r=Math.tan(ht.fov/2*Ws),a=(s.width-Zl(s))/s.height,o=s.width<800&&!Ti.on,l=o?0.25:0,[h,[c,d],u]=i||zl[e];if(n&&c/a>1.1*d/(1-l))[h,[c,d]]=n;let m=new P(...h),v=new P(...u).normalize();if(e==="malby")m.x=Fd[$s<0?0:1],v.x*=-$s;Ti.framed(m.toArray(),c,d);let y=Math.max(d/(1-l),c/a)/(2*r)*1.05;m.y+=y*r*l;let f=m.clone().addScaledVector(v,y),p=t||matchMedia("(prefers-reduced-motion: reduce)").matches;if(At=p?null:{a:ht.position.clone(),b:f,ta:ct.target.clone(),tb:m,u:0},p)ht.position.copy(f),ct.target.copy(m),ct.update();zt=!0}var Sn=(e,t)=>e[t+et]||e[t];function ya(){let e=Vt[Yt],t=si.indexOf(Yt),n=Le("#zast-akce"),i=Sn(e,"act");Le("#zast-poradi").textContent=Wt("nth",t+1,si.length),Le("#zast-nazev").textContent=Gt(Sn(e,"h")),Le("#zast-text").textContent=Gt(Sn(e,"t")),Le("#zast-text").scrollTop=0,Le("#zastavka").toggleAttribute("data-dlouha",!!e.long);let s=Sn(e,"more");if(s){let o=document.createElement("a");o.className="vic",o.href=s.to[qs[mt]],o.textContent=Gt(s.t),Le("#zast-text").append(" ",o)}if(n.hidden=!i,i)n.textContent=Wt(Mi&&i==="aGrille"?i+"Back":i);for(let o of xn("#zastavky button"))o.setAttribute("aria-pressed",o.dataset.view===Yt),o.textContent=Gt(Sn(Vt[o.dataset.view],"b"));Le("#stav").textContent=e.note?Gt(e.note):Wt("note"),Le("#predchozi").disabled=!t,Le("#dalsi").disabled=t===si.length-1;let r=Le(`#zastavky [data-view=${Yt}]`),a=Le("#zastavky");a.scrollTo({left:r.offsetLeft-(a.clientWidth-r.offsetWidth)/2})}var ps=(e,t)=>{let n=Vt[e].room,i=n==="alone"!==(jt==="alone");if(fn.hide(),Yt=e,jt=n,!n)Bl=e;if($s=-1,e==="mriz")Wl=!1;Mi=Wl||!!Vt[e].clear,fs(),va(),er(e,t||i),ya()},Kl=(e)=>ps(si[eu(si.indexOf(Yt)+e,0,si.length-1)]);function cu(){si=Object.keys(Vt).filter(Xl),Le("#zastavky").replaceChildren(...si.map((e)=>{let t=document.createElement("button");return t.dataset.view=e,t.onclick=()=>ps(e),t}))}Le("#predchozi").onclick=()=>Kl(-1);Le("#dalsi").onclick=()=>Kl(1);var{go:ql,play:Jl,speeds:Yl}=wi,Zs=(e)=>()=>{Yl(e),Jl(!0)},Zd=(e)=>{ql(e),Yl(1),Jl(!0)},du={aHour:Zs(60),aDay:Zs(1440),aWheels:Zs(8640),aMoon:Zs(86400),aPlanets:Zs(2592000),aStrike:()=>Zd((Math.floor(Gn*24+0.0011111111111111111)+1)/24-0.00003472222222222222),aMidnight:()=>Zd(Math.floor(Gn+0.000046296296296296294)+1-0.00003472222222222222),aMonth:()=>ql(Gn+30),aWall:()=>{$s=-$s,er("malby")},aGrille:()=>{Mi=Wl=!Mi,fn.hide(),fs(),ya()}};Le("#zast-akce").onclick=()=>du[Sn(Vt[Yt],"act")]?.();Le("#mriz").onclick=du.aGrille;if(!ti.aGlass)Le("#sklo").remove();else Le("#sklo").onclick=()=>{pa=!pa,fn.hide(),fs()};if(!Ye?.colours)Le("#podle").remove();else xn("#barvy button").forEach((e,t)=>e.onclick=()=>{Ys=!!t,yt?.colours(Ys),zt=!0,tr()});var Kd=0,jl=([,,e])=>!e||e===et;function _a(e){let t=performance.now();if(!e&&t-Kd<120)return;Kd=t;let n=ii.s,i=Vs(Gn),s=Math.floor(n.t*3600+0.001),r=(c)=>String(c).padStart(2,"0"),a=(c,d)=>{let u=Le(c);if(u.textContent!==d)u.textContent=d},o=(c)=>i.toLocaleDateString(Nl[mt],{...c,timeZone:"UTC"}),l=`${Math.floor(s/3600)}:${r(Math.floor(s/60)%60)}`,h={now:ii,s:n,state:et,lang:mt,say:Gt,nr:Ly,day:o,hm:l};for(let[c,d]of[[Cl,"h"],[Pl,"r"]])c.filter(jl).forEach(([,u],m)=>a(`#${d}-${m}`,u(h)))}var qd=(e,t)=>{let n=document.createElement("dt"),i=document.createElement("dd");return n.textContent=Wt(e),i.id=t,[n,i]};for(let e of Ks){let t=document.createElement("button");t.dataset.state=e,t.textContent=ti["label"+e]?.[0]||e,t.onclick=()=>e!==et&&ga(e),Le("#stavy").append(t)}Le("#stavy").hidden=Ks.length<2;function tr(){document.documentElement.lang=mt,document.title=Wt("name")+" – "+Wt("over"),Le("#jmeno").textContent=Wt("name"),Le("#zverejneni").textContent=Js(Dy[et][mt])+(Ye?" "+Gt(Sn(Ye,"about")):"");for(let n of xn("[data-t]"))n.textContent=Wt(n.dataset.t);if(Ye&&Sn(Ye,"stands"))Le("[data-t=moves2]").textContent+=" "+Gt(Sn(Ye,"stands"));for(let n of xn("[data-l]"))n.setAttribute("aria-label",Wt(n.dataset.l));if(Ye?.credits)Le("[data-t=author]").textContent+=" "+Gt(Ye.credits);if(Ye?.colours){let n=Ye.colours,i=Le("#legenda");Le("#barvy-nadpis").textContent=Gt(n.h),xn("#barvy button").forEach((s,r)=>{s.textContent=Gt(n.b[r]),s.setAttribute("aria-pressed",!!r===Ys)}),i.hidden=!Ys,i.replaceChildren(...n.list.map(([s,r])=>{let a=document.createElement("li"),o=document.createElement("i");return o.style.background=s,a.append(o,Gt(r)),a}))}Le("#zpet").href="../"+(mt==="cs"?"":mt+"/")+"#v"+et;for(let n of xn("#jazyk button"))n.setAttribute("aria-pressed",n.lang===mt);for(let n of xn("#stavy button"))n.setAttribute("aria-pressed",n.dataset.state===et);Le("#hud").replaceChildren(...Cl.filter(jl).map(([n],i)=>{let s=document.createElement("div");return s.append(...qd(n,"h-"+i)),s})),Le("#cisla").replaceChildren(...Pl.filter(jl).flatMap(([n],i)=>qd(n,"r-"+i)));let e=Le("#pozdeji"),t=e.querySelector("img");if(e.hidden=et!==Pd,!e.hidden){if(t.alt=Wt("later"),e.querySelector("figcaption").textContent=Js(Iy[mt]),!t.src)t.src=t.dataset.src}wi.words(),Vl.words(),ou?.words(),Ti.words(),ya(),_a(!0),fs(),_l(Le("#jmeno"))}var ma=Le("#panel-btn"),Jd=xn("[data-tab]");ma.onclick=()=>{let e=document.body.classList.toggle("bez-panelu");ma.setAttribute("aria-expanded",!e)};Le("#lab-zavrit").onclick=()=>{ma.click(),ma.focus()};Jd.forEach((e)=>e.onclick=()=>{for(let t of Jd)t.setAttribute("aria-selected",t===e);for(let t of xn("[data-panel]"))t.hidden=t.dataset.panel!==e.dataset.tab});Le("#vzhled").onclick=()=>{let e=document.documentElement.dataset.vzhled==="tmavy"?"svetly":"tmavy";document.documentElement.dataset.vzhled=e;try{localStorage.vzhled=e}catch{}};Le("#napoveda-btn").onclick=()=>Le("#napoveda").showModal();var Ti=bd({lang:()=>mt,cam:ht,orb:ct,help:fn,size:()=>$l(),covered:(e)=>[Zl(e),e.width<800?0.25:0],whole:zl.celek||Sn(Vt.celek,"view"),again:()=>er(Yt,!0),hold:()=>{if(At)ht.position.copy(At.b),ct.target.copy(At.tb),At=null;let e=Qs;return()=>{Qs=e}}}),uu=()=>{let e=location.hash.slice(1);try{if(!Nl[e])e=localStorage.jazyk}catch{}return Nl[e]?e:"cs"};xn("#jazyk button").forEach((e)=>e.onclick=()=>{fn.hide(),mt=e.lang,tr(),history.replaceState(null,"",mt==="cs"?location.pathname+location.search:"#"+mt);try{localStorage.jazyk=mt}catch{}});addEventListener("hashchange",()=>{fn.hide(),mt=uu(),tr()});var Qs=!0;function $l(){let e=Le("#scena").getBoundingClientRect();if(!e.width||!e.height)return;_l(Le("#jmeno")),Ut.setSize(e.width,e.height),ht.aspect=e.width/e.height;let t=Zl(e);if(t)ht.setViewOffset(e.width,e.height,-t/2,0,e.width,e.height);else ht.clearViewOffset();if(ht.updateProjectionMatrix(),Ti.on)Ti.fit();else if(Qs)er(Yt,!0);zt=!0}wd();mt=uu();cu();tr();new ResizeObserver($l).observe(Le("#scena"));$l();ct.addEventListener("start",()=>{Qs=!1,At=null});ga(et);var Yd=performance.now(),Vy=new An(new P(-14,0.3,-1),new P(24,26,4)),Xy=Ye&&new An(...Ye.side.box.map((e)=>new P(...e))),$d=new P;Ut.setAnimationLoop((e)=>{let t=Math.min(1,(e-Yd)/1000),n=jt==="alone",i=n?Xy:Vy,s=n?Ye.side.ground:0.25;if(Yd=e,wi.tick(t),At){Qs=!1,fn.hide(),At.u=Math.min(1,At.u+t/0.7);let r=At.u*At.u*(3-2*At.u);if(ht.position.lerpVectors(At.a,At.b,r),ct.target.lerpVectors(At.ta,At.tb,r),At.u===1)At=null;zt=!0}else if(!i.containsPoint(ct.target))$d.copy(ct.target),i.clampPoint(ct.target,ct.target),ht.position.add(ct.target).sub($d),zt=!0;if(ct.update())zt=!0;if(ht.position.y<s)ht.position.y=s,zt=!0;{let r=eu(ht.position.distanceTo(ct.target)*0.05,0.03,1);if(Math.abs(r-ht.near)>0.1*ht.near)ht.near=r,ht.updateProjectionMatrix(),zt=!0}if(zt&&(n?yt:Ft[et]))Gy(),zt=!1;if(wi.run)_a()});window.__lic={time:wi,music:Vl,help:fn,bare:Ti,M:Ft,get open(){return Mi},get at(){return Yt},get mode(){return jt||""},reach:()=>yt?xl([yt.root],ht):0,get room(){return yt},ren:Ut,cam:ht,orb:ct,sc:un,view:ps,look:er,go:ql,play:Jl,speeds:Yl,change:ga,angles:Xs,get D(){return Gn},get state(){return et},get now(){return ii},draw:()=>{zt=!0}};
