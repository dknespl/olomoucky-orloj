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
var Hl="180",Vn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Wn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Gl=0,Sa=1,Vl=2;var wa=1,Wl=2,vn=3,ii=0,Zt=1,Ft=2,jn=0,ls=1,Ma=2,Ta=3,Ea=4,jl=5,Ui=100,Xl=101,Zl=102,ql=103,Kl=104,Yl=200,Jl=201,$l=202,Ql=203,eh=204,th=205,nh=206,ih=207,sh=208,rh=209,ah=210,oh=211,lh=212,hh=213,ch=214,ar=0,or=1,lr=2,hs=3,hr=4,cr=5,dr=6,ur=7,dh=0,uh=1,fh=2,cn=0,ph=1,mh=2,gh=3,vh=4,_h=5,yh=6,bh=7;var Ni=301,si=302,Fi=303,fr=304,cs=306,ds=1000,xh=1001,Sh=1002,Oi=1003,wh=1004;var us=1005;var _n=1006,pr=1007;var Bi=1008;var Xn=1009,Mh=1010,Th=1011,fs=1012,Aa=1013,Hi=1014,yn=1015,ps=1016,ka=1017,Ra=1018,Gi=1020,Eh=35902,Ah=35899,kh=1021,Rh=1022,qt=1023,mr=1026,ms=1027,Ch=1028,Ca=1029,Ih=1030,Ia=1031;var Pa=1033,gr=33776,vr=33777,_r=33778,yr=33779,za=35840,Da=35841,La=35842,Ua=35843,Na=36196,Fa=37492,Oa=37496,Ba=37808,Ha=37809,Ga=37810,Va=37811,Wa=37812,ja=37813,Xa=37814,Za=37815,qa=37816,Ka=37817,Ya=37818,Ja=37819,$a=37820,Qa=37821,eo=36492,to=36494,no=36495,io=36283,so=36284,ro=36285,ao=36286;var Ph=3201;var zh=0,Dh=1,ri="",gs="srgb",vs="srgb-linear",oo="linear",rt="srgb";var Lh=512,Uh=513,Nh=514,lo=515,Fh=516,Oh=517,Bh=518,Hh=519;var ho="300 es",co=2000;class Cn{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var At=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xl=1234567,as=Math.PI/180,zi=180/Math.PI;function Vi(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(At[e&255]+At[e>>8&255]+At[e>>16&255]+At[e>>24&255]+"-"+At[t&255]+At[t>>8&255]+"-"+At[t>>16&15|64]+At[t>>24&255]+"-"+At[n&63|128]+At[n>>8&255]+"-"+At[n>>16&255]+At[n>>24&255]+At[i&255]+At[i>>8&255]+At[i>>16&255]+At[i>>24&255]).toLowerCase()}function Xe(e,t,n){return Math.max(t,Math.min(n,e))}function uo(e,t){return(e%t+t)%t}function zd(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function Dd(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function os(e,t,n){return(1-n)*e+n*t}function Ld(e,t,n,i){return os(e,t,1-Math.exp(-n*i))}function Ud(e,t=1){return t-Math.abs(uo(e,t*2)-t)}function Nd(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function Fd(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function Od(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Bd(e,t){return e+Math.random()*(t-e)}function Hd(e){return e*(0.5-Math.random())}function Gd(e){if(e!==void 0)xl=e;let t=xl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Vd(e){return e*as}function Wd(e){return e*zi}function jd(e){return(e&e-1)===0&&e!==0}function Xd(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function Zd(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function qd(e,t,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),l=a(n/2),h=r((t+i)/2),c=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),m=r((i-t)/2),y=a((i-t)/2);switch(s){case"XYX":e.set(o*c,l*d,l*u,o*h);break;case"YZY":e.set(l*u,o*c,l*d,o*h);break;case"ZXZ":e.set(l*d,l*u,o*c,o*h);break;case"XZX":e.set(o*c,l*y,l*m,o*h);break;case"YXY":e.set(l*m,o*c,l*y,o*h);break;case"ZYZ":e.set(l*y,l*m,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ii(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error("Invalid component type.")}}function Lt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error("Invalid component type.")}}var fo={DEG2RAD:as,RAD2DEG:zi,generateUUID:Vi,clamp:Xe,euclideanModulo:uo,mapLinear:zd,inverseLerp:Dd,lerp:os,damp:Ld,pingpong:Ud,smoothstep:Nd,smootherstep:Fd,randInt:Od,randFloat:Bd,randFloatSpread:Hd,seededRandom:Gd,degToRad:Vd,radToDeg:Wd,isPowerOfTwo:jd,ceilPowerOfTwo:Xd,floorPowerOfTwo:Zd,setQuaternionFromProperEuler:qd,normalize:Lt,denormalize:Ii};class Oe{constructor(e=0,t=0){Oe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class dn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],h=n[i+2],c=n[i+3],d=s[r+0],u=s[r+1],m=s[r+2],y=s[r+3];if(a===0){e[t+0]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c;return}if(a===1){e[t+0]=d,e[t+1]=u,e[t+2]=m,e[t+3]=y;return}if(c!==y||o!==d||l!==u||h!==m){let _=1-a,f=o*d+l*u+h*m+c*y,p=f>=0?1:-1,k=1-f*f;if(k>Number.EPSILON){let T=Math.sqrt(k),D=Math.atan2(T,f*p);_=Math.sin(_*D)/T,a=Math.sin(a*D)/T}let x=a*p;if(o=o*_+d*x,l=l*_+u*x,h=h*_+m*x,c=c*_+y*x,_===1-a){let T=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=T,l*=T,h*=T,c*=T}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],h=n[i+3],c=s[r],d=s[r+1],u=s[r+2],m=s[r+3];return e[t]=a*m+h*c+o*u-l*d,e[t+1]=o*m+h*d+l*c-a*u,e[t+2]=l*m+h*u+a*d-o*c,e[t+3]=h*m-a*c-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),h=a(i/2),c=a(s/2),d=o(n/2),u=o(i/2),m=o(s/2);switch(r){case"XYZ":this._x=d*h*c+l*u*m,this._y=l*u*c-d*h*m,this._z=l*h*m+d*u*c,this._w=l*h*c-d*u*m;break;case"YXZ":this._x=d*h*c+l*u*m,this._y=l*u*c-d*h*m,this._z=l*h*m-d*u*c,this._w=l*h*c+d*u*m;break;case"ZXY":this._x=d*h*c-l*u*m,this._y=l*u*c+d*h*m,this._z=l*h*m+d*u*c,this._w=l*h*c-d*u*m;break;case"ZYX":this._x=d*h*c-l*u*m,this._y=l*u*c+d*h*m,this._z=l*h*m-d*u*c,this._w=l*h*c+d*u*m;break;case"YZX":this._x=d*h*c+l*u*m,this._y=l*u*c+d*h*m,this._z=l*h*m-d*u*c,this._w=l*h*c-d*u*m;break;case"XZY":this._x=d*h*c-l*u*m,this._y=l*u*c-d*h*m,this._z=l*h*m+d*u*c,this._w=l*h*c+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],c=t[10],d=n+a+c;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(h-o)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>a&&n>c){let u=2*Math.sqrt(1+n-a-c);this._w=(h-o)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(a>c){let u=2*Math.sqrt(1+a-n-c);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(o+h)/u}else{let u=2*Math.sqrt(1+c-n-a);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(o+h)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:h}=t;return this._x=n*h+r*a+i*l-s*o,this._y=i*h+r*o+s*a-n*l,this._z=s*h+r*l+n*o-i*a,this._w=r*h-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,r=this._w,a=r*e._w+n*e._x+i*e._y+s*e._z;if(a<0)this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a;else this.copy(e);if(a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let o=1-a*a;if(o<=Number.EPSILON){let u=1-t;return this._w=u*r+t*this._w,this._x=u*n+t*this._x,this._y=u*i+t*this._y,this._z=u*s+t*this._z,this.normalize(),this}let l=Math.sqrt(o),h=Math.atan2(l,a),c=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=r*c+this._w*d,this._x=n*c+this._x*d,this._y=i*c+this._y*d,this._z=s*c+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),h=2*(a*t-s*i),c=2*(s*n-r*t);return this.x=t+o*l+r*c-a*h,this.y=n+o*h+a*l-s*c,this.z=i+o*c+s*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ea.copy(this).projectOnVector(e),this.sub(ea)}reflect(e){return this.sub(ea.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var ea=new L,Sl=new dn;class He{constructor(e,t,n,i,s,r,a,o,l){if(He.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=o,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],h=n[4],c=n[7],d=n[2],u=n[5],m=n[8],y=i[0],_=i[3],f=i[6],p=i[1],k=i[4],x=i[7],T=i[2],D=i[5],A=i[8];return s[0]=r*y+a*p+o*T,s[3]=r*_+a*k+o*D,s[6]=r*f+a*x+o*A,s[1]=l*y+h*p+c*T,s[4]=l*_+h*k+c*D,s[7]=l*f+h*x+c*A,s[2]=d*y+u*p+m*T,s[5]=d*_+u*k+m*D,s[8]=d*f+u*x+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],h=e[8];return t*r*h-t*a*l-n*s*h+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],h=e[8],c=h*r-a*l,d=a*o-h*s,u=l*s-r*o,m=t*c+n*d+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=c*y,e[1]=(i*l-h*n)*y,e[2]=(a*n-i*r)*y,e[3]=d*y,e[4]=(h*t-i*o)*y,e[5]=(i*s-a*t)*y,e[6]=u*y,e[7]=(n*o-l*t)*y,e[8]=(r*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ta.makeScale(e,t)),this}rotate(e){return this.premultiply(ta.makeRotation(-e)),this}translate(e,t){return this.premultiply(ta.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var ta=new He;function po(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Di(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Gh(){let e=Di("canvas");return e.style.display="block",e}var wl={};function Li(e){if(e in wl)return;wl[e]=!0,console.warn(e)}function Vh(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Ml=new He().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Tl=new He().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Kd(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=kn(s.r),s.g=kn(s.g),s.b=kn(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Li("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Li("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,r)}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:Ml,fromXYZ:Tl,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:Ml,fromXYZ:Tl,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var Ke=Kd();function kn(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Pi(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var _i;class mo{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(_i===void 0)_i=Di("canvas");_i.width=e.width,_i.height=e.height;let i=_i.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=_i}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Di("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=kn(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(kn(t[n]/255)*255);else t[n]=kn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Yd=0;class _s{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Vi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(t instanceof VideoFrame)e.set(t.displayHeight,t.displayWidth,0);else if(t!==null)e.set(t.width,t.height,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(na(i[r].image));else s.push(na(i[r]))}else s=na(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function na(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return mo.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var Jd=0,ia=new L;class Tt extends Cn{constructor(e=Tt.DEFAULT_IMAGE,t=Tt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Tt.DEFAULT_ANISOTROPY,h=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Vi(),this.name="",this.source=new _s(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(ia).x}get height(){return this.source.getSize(ia).y}get depth(){return this.source.getSize(ia).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Tt.DEFAULT_IMAGE=null;Tt.DEFAULT_MAPPING=300;Tt.DEFAULT_ANISOTROPY=1;class dt{constructor(e=0,t=0,n=0,i=1){dt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);if(t<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/t,this.y=e.y/t,this.z=e.z/t;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],h=o[4],c=o[8],d=o[1],u=o[5],m=o[9],y=o[2],_=o[6],f=o[10];if(Math.abs(h-d)<0.01&&Math.abs(c-y)<0.01&&Math.abs(m-_)<0.01){if(Math.abs(h+d)<0.1&&Math.abs(c+y)<0.1&&Math.abs(m+_)<0.1&&Math.abs(l+u+f-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let k=(l+1)/2,x=(u+1)/2,T=(f+1)/2,D=(h+d)/4,A=(c+y)/4,I=(m+_)/4;if(k>x&&k>T)if(k<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(k),i=D/n,s=A/n;else if(x>T)if(x<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(x),n=D/i,s=I/i;else if(T<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(T),n=A/s,i=I/s;return this.set(n,i,s,t),this}let p=Math.sqrt((_-m)*(_-m)+(c-y)*(c-y)+(d-h)*(d-h));if(Math.abs(p)<0.001)p=1;return this.x=(_-m)/p,this.y=(c-y)/p,this.z=(d-h)/p,this.w=Math.acos((l+u+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class go extends Cn{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new Tt(i);this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(e!==null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new _s(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null)this.depthTexture=e.depthTexture.clone();return this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class In extends go{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class br extends Tt{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ys extends Tt{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pn{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=rn.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,rn);else rn.fromBufferAttribute(s,r);rn.applyMatrix4(e.matrixWorld),this.expandByPoint(rn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Hs.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Hs.copy(n.boundingBox)}Hs.applyMatrix4(e.matrixWorld),this.union(Hs)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,rn),rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ns),Gs.subVectors(this.max,ns),yi.subVectors(e.a,ns),bi.subVectors(e.b,ns),xi.subVectors(e.c,ns),Nn.subVectors(bi,yi),Fn.subVectors(xi,bi),Qn.subVectors(yi,xi);let t=[0,-Nn.z,Nn.y,0,-Fn.z,Fn.y,0,-Qn.z,Qn.y,Nn.z,0,-Nn.x,Fn.z,0,-Fn.x,Qn.z,0,-Qn.x,-Nn.y,Nn.x,0,-Fn.y,Fn.x,0,-Qn.y,Qn.x,0];if(!sa(t,yi,bi,xi,Gs))return!1;if(t=[1,0,0,0,1,0,0,0,1],!sa(t,yi,bi,xi,Gs))return!1;return Vs.crossVectors(Nn,Fn),t=[Vs.x,Vs.y,Vs.z],sa(t,yi,bi,xi,Gs)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(rn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wn),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var wn=[new L,new L,new L,new L,new L,new L,new L,new L],rn=new L,Hs=new Pn,yi=new L,bi=new L,xi=new L,Nn=new L,Fn=new L,Qn=new L,ns=new L,Gs=new L,Vs=new L,ei=new L;function sa(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){ei.fromArray(e,r);let o=s.x*Math.abs(ei.x)+s.y*Math.abs(ei.y)+s.z*Math.abs(ei.z),l=t.dot(ei),h=n.dot(ei),c=i.dot(ei);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var $d=new Pn,is=new L,ra=new L;class bs{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else $d.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;is.subVectors(e,this.center);let t=is.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(is,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else ra.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(is.copy(e.center).add(ra)),this.expandByPoint(is.copy(e.center).sub(ra));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Mn=new L,aa=new L,Ws=new L,On=new L,oa=new L,js=new L,la=new L;class Wi{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mn.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Mn.copy(this.origin).addScaledVector(this.direction,t),Mn.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){aa.copy(e).add(t).multiplyScalar(0.5),Ws.copy(t).sub(e).normalize(),On.copy(this.origin).sub(aa);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(Ws),a=On.dot(this.direction),o=-On.dot(Ws),l=On.lengthSq(),h=Math.abs(1-r*r),c,d,u,m;if(h>0)if(c=r*o-a,d=r*a-o,m=s*h,c>=0)if(d>=-m)if(d<=m){let y=1/h;c*=y,d*=y,u=c*(c+r*d+2*a)+d*(r*c+d+2*o)+l}else d=s,c=Math.max(0,-(r*d+a)),u=-c*c+d*(d+2*o)+l;else d=-s,c=Math.max(0,-(r*d+a)),u=-c*c+d*(d+2*o)+l;else if(d<=-m)c=Math.max(0,-(-r*s+a)),d=c>0?-s:Math.min(Math.max(-s,-o),s),u=-c*c+d*(d+2*o)+l;else if(d<=m)c=0,d=Math.min(Math.max(-s,-o),s),u=d*(d+2*o)+l;else c=Math.max(0,-(r*s+a)),d=c>0?s:Math.min(Math.max(-s,-o),s),u=-c*c+d*(d+2*o)+l;else d=r>0?-s:s,c=Math.max(0,-(r*d+a)),u=-c*c+d*(d+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,c);if(i)i.copy(aa).addScaledVector(Ws,d);return u}intersectSphere(e,t){Mn.subVectors(e.center,this.origin);let n=Mn.dot(this.direction),i=Mn.dot(Mn)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,d=this.origin;if(l>=0)n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l;else n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l;if(h>=0)s=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h;else s=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(c>=0)a=(e.min.z-d.z)*c,o=(e.max.z-d.z)*c;else a=(e.max.z-d.z)*c,o=(e.min.z-d.z)*c;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Mn)!==null}intersectTriangle(e,t,n,i,s){oa.subVectors(t,e),js.subVectors(n,e),la.crossVectors(oa,js);let r=this.direction.dot(la),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;On.subVectors(this.origin,e);let o=a*this.direction.dot(js.crossVectors(On,js));if(o<0)return null;let l=a*this.direction.dot(oa.cross(On));if(l<0)return null;if(o+l>r)return null;let h=-a*On.dot(la);if(h<0)return null;return this.at(h/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class st{constructor(e,t,n,i,s,r,a,o,l,h,c,d,u,m,y,_){if(st.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,h,c,d,u,m,y,_)}set(e,t,n,i,s,r,a,o,l,h,c,d,u,m,y,_){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=s,f[5]=r,f[9]=a,f[13]=o,f[2]=l,f[6]=h,f[10]=c,f[14]=d,f[3]=u,f[7]=m,f[11]=y,f[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new st().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Si.setFromMatrixColumn(e,0).length(),s=1/Si.setFromMatrixColumn(e,1).length(),r=1/Si.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),h=Math.cos(s),c=Math.sin(s);if(e.order==="XYZ"){let d=r*h,u=r*c,m=a*h,y=a*c;t[0]=o*h,t[4]=-o*c,t[8]=l,t[1]=u+m*l,t[5]=d-y*l,t[9]=-a*o,t[2]=y-d*l,t[6]=m+u*l,t[10]=r*o}else if(e.order==="YXZ"){let d=o*h,u=o*c,m=l*h,y=l*c;t[0]=d+y*a,t[4]=m*a-u,t[8]=r*l,t[1]=r*c,t[5]=r*h,t[9]=-a,t[2]=u*a-m,t[6]=y+d*a,t[10]=r*o}else if(e.order==="ZXY"){let d=o*h,u=o*c,m=l*h,y=l*c;t[0]=d-y*a,t[4]=-r*c,t[8]=m+u*a,t[1]=u+m*a,t[5]=r*h,t[9]=y-d*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let d=r*h,u=r*c,m=a*h,y=a*c;t[0]=o*h,t[4]=m*l-u,t[8]=d*l+y,t[1]=o*c,t[5]=y*l+d,t[9]=u*l-m,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let d=r*o,u=r*l,m=a*o,y=a*l;t[0]=o*h,t[4]=y-d*c,t[8]=m*c+u,t[1]=c,t[5]=r*h,t[9]=-a*h,t[2]=-l*h,t[6]=u*c+m,t[10]=d-y*c}else if(e.order==="XZY"){let d=r*o,u=r*l,m=a*o,y=a*l;t[0]=o*h,t[4]=-c,t[8]=l*h,t[1]=d*c+y,t[5]=r*h,t[9]=u*c-m,t[2]=m*c-u,t[6]=a*h,t[10]=y*c+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qd,e,eu)}lookAt(e,t,n){let i=this.elements;if(jt.subVectors(e,t),jt.lengthSq()===0)jt.z=1;if(jt.normalize(),Bn.crossVectors(n,jt),Bn.lengthSq()===0){if(Math.abs(n.z)===1)jt.x+=0.0001;else jt.z+=0.0001;jt.normalize(),Bn.crossVectors(n,jt)}return Bn.normalize(),Xs.crossVectors(jt,Bn),i[0]=Bn.x,i[4]=Xs.x,i[8]=jt.x,i[1]=Bn.y,i[5]=Xs.y,i[9]=jt.y,i[2]=Bn.z,i[6]=Xs.z,i[10]=jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],h=n[1],c=n[5],d=n[9],u=n[13],m=n[2],y=n[6],_=n[10],f=n[14],p=n[3],k=n[7],x=n[11],T=n[15],D=i[0],A=i[4],I=i[8],H=i[12],S=i[1],b=i[5],C=i[9],W=i[13],X=i[2],N=i[6],Y=i[10],G=i[14],J=i[3],E=i[7],j=i[11],q=i[15];return s[0]=r*D+a*S+o*X+l*J,s[4]=r*A+a*b+o*N+l*E,s[8]=r*I+a*C+o*Y+l*j,s[12]=r*H+a*W+o*G+l*q,s[1]=h*D+c*S+d*X+u*J,s[5]=h*A+c*b+d*N+u*E,s[9]=h*I+c*C+d*Y+u*j,s[13]=h*H+c*W+d*G+u*q,s[2]=m*D+y*S+_*X+f*J,s[6]=m*A+y*b+_*N+f*E,s[10]=m*I+y*C+_*Y+f*j,s[14]=m*H+y*W+_*G+f*q,s[3]=p*D+k*S+x*X+T*J,s[7]=p*A+k*b+x*N+T*E,s[11]=p*I+k*C+x*Y+T*j,s[15]=p*H+k*W+x*G+T*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],h=e[2],c=e[6],d=e[10],u=e[14],m=e[3],y=e[7],_=e[11],f=e[15];return m*(+s*o*c-i*l*c-s*a*d+n*l*d+i*a*u-n*o*u)+y*(+t*o*u-t*l*d+s*r*d-i*r*u+i*l*h-s*o*h)+_*(+t*l*c-t*a*u-s*r*c+n*r*u+s*a*h-n*l*h)+f*(-i*a*h-t*o*c+t*a*d+i*r*c-n*r*d+n*o*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],h=e[8],c=e[9],d=e[10],u=e[11],m=e[12],y=e[13],_=e[14],f=e[15],p=c*_*l-y*d*l+y*o*u-a*_*u-c*o*f+a*d*f,k=m*d*l-h*_*l-m*o*u+r*_*u+h*o*f-r*d*f,x=h*y*l-m*c*l+m*a*u-r*y*u-h*a*f+r*c*f,T=m*c*o-h*y*o-m*a*d+r*y*d+h*a*_-r*c*_,D=t*p+n*k+i*x+s*T;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/D;return e[0]=p*A,e[1]=(y*d*s-c*_*s-y*i*u+n*_*u+c*i*f-n*d*f)*A,e[2]=(a*_*s-y*o*s+y*i*l-n*_*l-a*i*f+n*o*f)*A,e[3]=(c*o*s-a*d*s-c*i*l+n*d*l+a*i*u-n*o*u)*A,e[4]=k*A,e[5]=(h*_*s-m*d*s+m*i*u-t*_*u-h*i*f+t*d*f)*A,e[6]=(m*o*s-r*_*s-m*i*l+t*_*l+r*i*f-t*o*f)*A,e[7]=(r*d*s-h*o*s+h*i*l-t*d*l-r*i*u+t*o*u)*A,e[8]=x*A,e[9]=(m*c*s-h*y*s-m*n*u+t*y*u+h*n*f-t*c*f)*A,e[10]=(r*y*s-m*a*s+m*n*l-t*y*l-r*n*f+t*a*f)*A,e[11]=(h*a*s-r*c*s-h*n*l+t*c*l+r*n*u-t*a*u)*A,e[12]=T*A,e[13]=(h*y*i-m*c*i+m*n*d-t*y*d-h*n*_+t*c*_)*A,e[14]=(m*a*i-r*y*i-m*n*o+t*y*o+r*n*_-t*a*_)*A,e[15]=(r*c*i-h*a*i+h*n*o-t*c*o-r*n*d+t*a*d)*A,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,h=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,h*a+n,h*o-i*r,0,l*o-i*a,h*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,h=r+r,c=a+a,d=s*l,u=s*h,m=s*c,y=r*h,_=r*c,f=a*c,p=o*l,k=o*h,x=o*c,{x:T,y:D,z:A}=n;return i[0]=(1-(y+f))*T,i[1]=(u+x)*T,i[2]=(m-k)*T,i[3]=0,i[4]=(u-x)*D,i[5]=(1-(d+f))*D,i[6]=(_+p)*D,i[7]=0,i[8]=(m+k)*A,i[9]=(_-p)*A,i[10]=(1-(d+y))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Si.set(i[0],i[1],i[2]).length(),r=Si.set(i[4],i[5],i[6]).length(),a=Si.set(i[8],i[9],i[10]).length();if(this.determinant()<0)s=-s;e.x=i[12],e.y=i[13],e.z=i[14],an.copy(this);let l=1/s,h=1/r,c=1/a;return an.elements[0]*=l,an.elements[1]*=l,an.elements[2]*=l,an.elements[4]*=h,an.elements[5]*=h,an.elements[6]*=h,an.elements[8]*=c,an.elements[9]*=c,an.elements[10]*=c,t.setFromRotationMatrix(an),n.x=s,n.y=r,n.z=a,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,h=2*s/(t-e),c=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),m,y;if(o)m=s/(r-s),y=r*s/(r-s);else if(a===2000)m=-(r+s)/(r-s),y=-2*r*s/(r-s);else if(a===2001)m=-r/(r-s),y=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,h=2/(t-e),c=2/(n-i),d=-(t+e)/(t-e),u=-(n+i)/(n-i),m,y;if(o)m=1/(r-s),y=r/(r-s);else if(a===2000)m=-2/(r-s),y=-(r+s)/(r-s);else if(a===2001)m=-1/(r-s),y=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=c,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Si=new L,an=new st,Qd=new L(0,0,0),eu=new L(1,1,1),Bn=new L,Xs=new L,jt=new L,El=new st,Al=new dn;class hn{constructor(e=0,t=0,n=0,i=hn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],h=i[9],c=i[2],d=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(Xe(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<0.9999999)this._y=Math.atan2(a,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-c,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(Xe(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-c,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-Xe(c,-1,1)),Math.abs(c)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(Xe(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-h,l),this._y=Math.atan2(-c,s);else this._x=0,this._y=Math.atan2(a,u);break;case"XZY":if(this._z=Math.asin(-Xe(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-h,u),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return El.makeRotationFromQuaternion(e),this.setFromRotationMatrix(El,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Al.setFromEuler(this),this.setFromQuaternion(Al,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hn.DEFAULT_ORDER="XYZ";class xs{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var tu=0,kl=new L,wi=new dn,Tn=new st,Zs=new L,ss=new L,nu=new L,iu=new dn,Rl=new L(1,0,0),Cl=new L(0,1,0),Il=new L(0,0,1),Pl={type:"added"},su={type:"removed"},Mi={type:"childadded",child:null},ha={type:"childremoved",child:null};class Nt extends Cn{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Nt.DEFAULT_UP.clone();let e=new L,t=new hn,n=new dn,i=new L(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new st},normalMatrix:{value:new He}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=Nt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wi.setFromAxisAngle(e,t),this.quaternion.multiply(wi),this}rotateOnWorldAxis(e,t){return wi.setFromAxisAngle(e,t),this.quaternion.premultiply(wi),this}rotateX(e){return this.rotateOnAxis(Rl,e)}rotateY(e){return this.rotateOnAxis(Cl,e)}rotateZ(e){return this.rotateOnAxis(Il,e)}translateOnAxis(e,t){return kl.copy(e).applyQuaternion(this.quaternion),this.position.add(kl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rl,e)}translateY(e){return this.translateOnAxis(Cl,e)}translateZ(e){return this.translateOnAxis(Il,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)Zs.copy(e);else Zs.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Tn.lookAt(ss,Zs,this.up);else Tn.lookAt(Zs,ss,this.up);if(this.quaternion.setFromRotationMatrix(Tn),i)Tn.extractRotation(i.matrixWorld),wi.setFromRotationMatrix(Tn),this.quaternion.premultiply(wi.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pl),Mi.child=e,this.dispatchEvent(Mi),Mi.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(su),ha.child=e,this.dispatchEvent(ha),ha.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Tn.multiply(e.parent.matrixWorld);return e.applyMatrix4(Tn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pl),Mi.child=e,this.dispatchEvent(Mi),Mi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,e,nu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,iu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null)n.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(t===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,this.name!=="")i.name=this.name;if(this.castShadow===!0)i.castShadow=!0;if(this.receiveShadow===!0)i.receiveShadow=!0;if(this.visible===!1)i.visible=!1;if(this.frustumCulled===!1)i.frustumCulled=!1;if(this.renderOrder!==0)i.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1)i.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,h=o.length;l<h;l++){let c=o[l];s(e.shapes,c)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),h=r(e.images),c=r(e.shapes),d=r(e.skeletons),u=r(e.animations),m=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(h.length>0)n.images=h;if(c.length>0)n.shapes=c;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(m.length>0)n.nodes=m}return n.object=i,n;function r(a){let o=[];for(let l in a){let h=a[l];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}}Nt.DEFAULT_UP=new L(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var on=new L,En=new L,ca=new L,An=new L,Ti=new L,Ei=new L,zl=new L,da=new L,ua=new L,fa=new L,pa=new dt,ma=new dt,ga=new dt;class en{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),on.subVectors(e,t),i.cross(on);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){on.subVectors(i,t),En.subVectors(n,t),ca.subVectors(e,t);let r=on.dot(on),a=on.dot(En),o=on.dot(ca),l=En.dot(En),h=En.dot(ca),c=r*l-a*a;if(c===0)return s.set(0,0,0),null;let d=1/c,u=(l*o-a*h)*d,m=(r*h-a*o)*d;return s.set(1-u-m,m,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,An)===null)return!1;return An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,An)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,An.x),o.addScaledVector(r,An.y),o.addScaledVector(a,An.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return pa.setScalar(0),ma.setScalar(0),ga.setScalar(0),pa.fromBufferAttribute(e,t),ma.fromBufferAttribute(e,n),ga.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(pa,s.x),r.addScaledVector(ma,s.y),r.addScaledVector(ga,s.z),r}static isFrontFacing(e,t,n,i){return on.subVectors(n,t),En.subVectors(e,t),on.cross(En).dot(i)<0?!0:!1}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return on.subVectors(this.c,this.b),En.subVectors(this.a,this.b),on.cross(En).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return en.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return en.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return en.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return en.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return en.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;Ti.subVectors(i,n),Ei.subVectors(s,n),da.subVectors(e,n);let o=Ti.dot(da),l=Ei.dot(da);if(o<=0&&l<=0)return t.copy(n);ua.subVectors(e,i);let h=Ti.dot(ua),c=Ei.dot(ua);if(h>=0&&c<=h)return t.copy(i);let d=o*c-h*l;if(d<=0&&o>=0&&h<=0)return r=o/(o-h),t.copy(n).addScaledVector(Ti,r);fa.subVectors(e,s);let u=Ti.dot(fa),m=Ei.dot(fa);if(m>=0&&u<=m)return t.copy(s);let y=u*l-o*m;if(y<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Ei,a);let _=h*m-u*c;if(_<=0&&c-h>=0&&u-m>=0)return zl.subVectors(s,i),a=(c-h)/(c-h+(u-m)),t.copy(i).addScaledVector(zl,a);let f=1/(_+y+d);return r=y*f,a=d*f,t.copy(n).addScaledVector(Ti,r).addScaledVector(Ei,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}var Wh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},qs={h:0,s:0,l:0};function va(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class qe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ke.workingColorSpace){if(e=uo(e,1),t=Xe(t,0,1),n=Xe(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=va(r,s,e+0.3333333333333333),this.g=va(r,s,e),this.b=va(r,s,e-0.3333333333333333)}return Ke.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Wh[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else console.warn("THREE.Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=kn(e.r),this.g=kn(e.g),this.b=kn(e.b),this}copyLinearToSRGB(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return Ke.workingToColorSpace(kt.copy(this),e),Math.round(Xe(kt.r*255,0,255))*65536+Math.round(Xe(kt.g*255,0,255))*256+Math.round(Xe(kt.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(kt.copy(this),t);let{r:n,g:i,b:s}=kt,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,h=(a+r)/2;if(a===r)o=0,l=0;else{let c=r-a;switch(l=h<=0.5?c/(r+a):c/(2-r-a),r){case n:o=(i-s)/c+(i<s?6:0);break;case i:o=(s-n)/c+2;break;case s:o=(n-i)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(kt.copy(this),t),e.r=kt.r,e.g=kt.g,e.b=kt.b,e}getStyle(e="srgb"){Ke.workingToColorSpace(kt.copy(this),e);let{r:t,g:n,b:i}=kt;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Hn),this.setHSL(Hn.h+e,Hn.s+t,Hn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hn),e.getHSL(qs);let n=os(Hn.h,qs.h,t),i=os(Hn.s,qs.s,t),s=os(Hn.l,qs.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var kt=new qe;qe.NAMES=Wh;var ru=0;class ai extends Cn{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!=="")n.name=this.name;if(this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)n.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.shadowSide!==null)n.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)n.blending=this.blending;if(this.side!==0)n.side=this.side;if(this.vertexColors===!0)n.vertexColors=!0;if(this.opacity<1)n.opacity=this.opacity;if(this.transparent===!0)n.transparent=!0;if(this.blendSrc!==204)n.blendSrc=this.blendSrc;if(this.blendDst!==205)n.blendDst=this.blendDst;if(this.blendEquation!==100)n.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)n.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)n.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)n.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)n.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)n.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)n.depthFunc=this.depthFunc;if(this.depthTest===!1)n.depthTest=this.depthTest;if(this.depthWrite===!1)n.depthWrite=this.depthWrite;if(this.colorWrite===!1)n.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)n.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)n.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)n.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)n.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)n.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)n.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)n.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)n.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)n.rotation=this.rotation;if(this.polygonOffset===!0)n.polygonOffset=!0;if(this.polygonOffsetFactor!==0)n.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)n.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)n.linewidth=this.linewidth;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.dithering===!0)n.dithering=!0;if(this.alphaTest>0)n.alphaTest=this.alphaTest;if(this.alphaHash===!0)n.alphaHash=!0;if(this.alphaToCoverage===!0)n.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)n.premultipliedAlpha=!0;if(this.forceSinglePass===!0)n.forceSinglePass=!0;if(this.wireframe===!0)n.wireframe=!0;if(this.wireframeLinewidth>1)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)n.flatShading=!0;if(this.visible===!1)n.visible=!1;if(this.toneMapped===!1)n.toneMapped=!1;if(this.fog===!1)n.fog=!1;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}class ji extends ai{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var gt=new L,Ks=new Oe,au=0;class pt{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:au++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ks.fromBufferAttribute(this,t),Ks.applyMatrix3(e),this.setXY(t,Ks.x,Ks.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix3(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix4(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyNormalMatrix(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.transformDirection(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=Ii(n,this.array);return n}setComponent(e,t,n){if(this.normalized)n=Lt(n,this.array);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=Ii(t,this.array);return t}setX(e,t){if(this.normalized)t=Lt(t,this.array);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=Ii(t,this.array);return t}setY(e,t){if(this.normalized)t=Lt(t,this.array);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=Ii(t,this.array);return t}setZ(e,t){if(this.normalized)t=Lt(t,this.array);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=Ii(t,this.array);return t}setW(e,t){if(this.normalized)t=Lt(t,this.array);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=Lt(t,this.array),n=Lt(n,this.array);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=Lt(t,this.array),n=Lt(n,this.array),i=Lt(i,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=Lt(t,this.array),n=Lt(n,this.array),i=Lt(i,this.array),s=Lt(s,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")e.name=this.name;if(this.usage!==35044)e.usage=this.usage;return e}}class xr extends pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Sr extends pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Rn extends pt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var ou=0,Qt=new st,_a=new Nt,Ai=new L,Xt=new Pn,rs=new Pn,St=new L;class Kt extends Cn{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((po(e))?Sr:xr)(e,1);else this.index=e;return this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new He().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(e){return Qt.makeRotationFromQuaternion(e),this.applyMatrix4(Qt),this}rotateX(e){return Qt.makeRotationX(e),this.applyMatrix4(Qt),this}rotateY(e){return Qt.makeRotationY(e),this.applyMatrix4(Qt),this}rotateZ(e){return Qt.makeRotationZ(e),this.applyMatrix4(Qt),this}translate(e,t,n){return Qt.makeTranslation(e,t,n),this.applyMatrix4(Qt),this}scale(e,t,n){return Qt.makeScale(e,t,n),this.applyMatrix4(Qt),this}lookAt(e){return _a.lookAt(e),_a.updateMatrix(),this.applyMatrix4(_a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ai).negate(),this.translate(Ai.x,Ai.y,Ai.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Rn(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Pn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(Xt.setFromBufferAttribute(s),this.morphTargetsRelative)St.addVectors(this.boundingBox.min,Xt.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,Xt.max),this.boundingBox.expandByPoint(St);else this.boundingBox.expandByPoint(Xt.min),this.boundingBox.expandByPoint(Xt.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new bs;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Xt.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(rs.setFromBufferAttribute(a),this.morphTargetsRelative)St.addVectors(Xt.min,rs.min),Xt.expandByPoint(St),St.addVectors(Xt.max,rs.max),Xt.expandByPoint(St);else Xt.expandByPoint(rs.min),Xt.expandByPoint(rs.max)}Xt.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)St.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(St));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++){if(St.fromBufferAttribute(a,l),o)Ai.fromBufferAttribute(e,l),St.add(Ai);i=Math.max(i,n.distanceToSquared(St))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new pt(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],o=[];for(let I=0;I<n.count;I++)a[I]=new L,o[I]=new L;let l=new L,h=new L,c=new L,d=new Oe,u=new Oe,m=new Oe,y=new L,_=new L;function f(I,H,S){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,H),c.fromBufferAttribute(n,S),d.fromBufferAttribute(s,I),u.fromBufferAttribute(s,H),m.fromBufferAttribute(s,S),h.sub(l),c.sub(l),u.sub(d),m.sub(d);let b=1/(u.x*m.y-m.x*u.y);if(!isFinite(b))return;y.copy(h).multiplyScalar(m.y).addScaledVector(c,-u.y).multiplyScalar(b),_.copy(c).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(b),a[I].add(y),a[H].add(y),a[S].add(y),o[I].add(_),o[H].add(_),o[S].add(_)}let p=this.groups;if(p.length===0)p=[{start:0,count:e.count}];for(let I=0,H=p.length;I<H;++I){let S=p[I],{start:b,count:C}=S;for(let W=b,X=b+C;W<X;W+=3)f(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let k=new L,x=new L,T=new L,D=new L;function A(I){T.fromBufferAttribute(i,I),D.copy(T);let H=a[I];k.copy(H),k.sub(T.multiplyScalar(T.dot(H))).normalize(),x.crossVectors(D,H);let b=x.dot(o[I])<0?-1:1;r.setXYZW(I,k.x,k.y,k.z,b)}for(let I=0,H=p.length;I<H;++I){let S=p[I],{start:b,count:C}=S;for(let W=b,X=b+C;W<X;W+=3)A(e.getX(W+0)),A(e.getX(W+1)),A(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new L,s=new L,r=new L,a=new L,o=new L,l=new L,h=new L,c=new L;if(e)for(let d=0,u=e.count;d<u;d+=3){let m=e.getX(d+0),y=e.getX(d+1),_=e.getX(d+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,_),h.subVectors(r,s),c.subVectors(i,s),h.cross(c),a.fromBufferAttribute(n,m),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,_),a.add(h),o.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,s),c.subVectors(i,s),h.cross(c),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:h,normalized:c}=a,d=new l.constructor(o.length*h),u=0,m=0;for(let y=0,_=o.length;y<_;y++){if(a.isInterleavedBufferAttribute)u=o[y]*a.data.stride+a.offset;else u=o[y]*h;for(let f=0;f<h;f++)d[m++]=l[u++]}return new pt(d,h,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Kt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let h=0,c=l.length;h<c;h++){let d=l[h],u=e(d,n);o.push(u)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!=="")e.name=this.name;if(Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],h=[];for(let c=0,d=l.length;c<d;c++){let u=l[c];h.push(u.toJSON(e.data))}if(h.length>0)i[o]=h,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],c=s[l];for(let d=0,u=c.length;d<u;d++)h.push(c[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,h=r.length;l<h;l++){let c=r[l];this.addGroup(c.start,c.count,c.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Dl=new st,ti=new Wi,Ys=new bs,Ll=new L,Js=new L,$s=new L,Qs=new L,ya=new L,er=new L,Ul=new L,tr=new L;class Rt extends Nt{constructor(e=new Kt,t=new ji){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){er.set(0,0,0);for(let o=0,l=s.length;o<l;o++){let h=a[o],c=s[o];if(h===0)continue;if(ya.fromBufferAttribute(c,e),r)er.addScaledVector(ya,h);else er.addScaledVector(ya.sub(t),h)}t.add(er)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Ys.copy(n.boundingSphere),Ys.applyMatrix4(s),ti.copy(e.ray).recast(e.near),Ys.containsPoint(ti.origin)===!1){if(ti.intersectSphere(Ys,Ll)===null)return;if(ti.origin.distanceToSquared(Ll)>(e.far-e.near)**2)return}if(Dl.copy(s).invert(),ti.copy(e.ray).applyMatrix4(Dl),n.boundingBox!==null){if(ti.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,ti)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,c=s.attributes.normal,{groups:d,drawRange:u}=s;if(a!==null)if(Array.isArray(r))for(let m=0,y=d.length;m<y;m++){let _=d[m],f=r[_.materialIndex],p=Math.max(_.start,u.start),k=Math.min(a.count,Math.min(_.start+_.count,u.start+u.count));for(let x=p,T=k;x<T;x+=3){let D=a.getX(x),A=a.getX(x+1),I=a.getX(x+2);if(i=nr(this,f,e,n,l,h,c,D,A,I),i)i.faceIndex=Math.floor(x/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let m=Math.max(0,u.start),y=Math.min(a.count,u.start+u.count);for(let _=m,f=y;_<f;_+=3){let p=a.getX(_),k=a.getX(_+1),x=a.getX(_+2);if(i=nr(this,r,e,n,l,h,c,p,k,x),i)i.faceIndex=Math.floor(_/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let m=0,y=d.length;m<y;m++){let _=d[m],f=r[_.materialIndex],p=Math.max(_.start,u.start),k=Math.min(o.count,Math.min(_.start+_.count,u.start+u.count));for(let x=p,T=k;x<T;x+=3){let D=x,A=x+1,I=x+2;if(i=nr(this,f,e,n,l,h,c,D,A,I),i)i.faceIndex=Math.floor(x/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let m=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);for(let _=m,f=y;_<f;_+=3){let p=_,k=_+1,x=_+2;if(i=nr(this,r,e,n,l,h,c,p,k,x),i)i.faceIndex=Math.floor(_/3),t.push(i)}}}}function lu(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;tr.copy(o),tr.applyMatrix4(e.matrixWorld);let h=n.ray.origin.distanceTo(tr);if(h<n.near||h>n.far)return null;return{distance:h,point:tr.clone(),object:e}}function nr(e,t,n,i,s,r,a,o,l,h){e.getVertexPosition(o,Js),e.getVertexPosition(l,$s),e.getVertexPosition(h,Qs);let c=lu(e,t,n,i,Js,$s,Qs,Ul);if(c){let d=new L;if(en.getBarycoord(Ul,Js,$s,Qs,d),s)c.uv=en.getInterpolatedAttribute(s,o,l,h,d,new Oe);if(r)c.uv1=en.getInterpolatedAttribute(r,o,l,h,d,new Oe);if(a){if(c.normal=en.getInterpolatedAttribute(a,o,l,h,d,new L),c.normal.dot(i.direction)>0)c.normal.multiplyScalar(-1)}let u={a:o,b:l,c:h,normal:new L,materialIndex:0};en.getNormal(Js,$s,Qs,u.normal),c.face=u,c.barycoord=d}return c}class Xi extends Kt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],h=[],c=[],d=0,u=0;m("z","y","x",-1,-1,n,t,e,r,s,0),m("z","y","x",1,-1,n,t,-e,r,s,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new Rn(l,3)),this.setAttribute("normal",new Rn(h,3)),this.setAttribute("uv",new Rn(c,2));function m(y,_,f,p,k,x,T,D,A,I,H){let S=x/A,b=T/I,C=x/2,W=T/2,X=D/2,N=A+1,Y=I+1,G=0,J=0,E=new L;for(let j=0;j<Y;j++){let q=j*b-W;for(let he=0;he<N;he++){let oe=he*S-C;E[y]=oe*p,E[_]=q*k,E[f]=X,l.push(E.x,E.y,E.z),E[y]=0,E[_]=0,E[f]=D>0?1:-1,h.push(E.x,E.y,E.z),c.push(he/A),c.push(1-j/I),G+=1}}for(let j=0;j<I;j++)for(let q=0;q<A;q++){let he=d+q+N*j,oe=d+q+N*(j+1),je=d+(q+1)+N*(j+1),we=d+(q+1)+N*j;o.push(he,oe,we),o.push(oe,je,we),J+=6}a.addGroup(u,J,H),u+=J,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function oi(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion))if(s.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))t[n][i]=s.slice();else t[n][i]=s}}return t}function Ct(e){let t={};for(let n=0;n<e.length;n++){let i=oi(e[n]);for(let s in i)t[s]=i[s]}return t}function hu(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function vo(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return Ke.workingColorSpace}var jh={clone:oi,merge:Ct},cu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,du=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bn extends ai{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cu,this.fragmentShader=du,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=oi(e.uniforms),this.uniformsGroups=hu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}}class wr extends Nt{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var Gn=new L,Nl=new Oe,Fl=new Oe;class Ut extends wr{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=zi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(as*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return zi*2*Math.atan(Math.tan(as*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gn.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z),Gn.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z)}getViewSize(e,t){return this.getViewBounds(e,Nl,Fl),t.subVectors(Fl,Nl)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(as*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}var ki=-90,Ri=1;class _o extends Nt{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ut(ki,Ri,e,t);i.layers=this.layers,this.add(i);let s=new Ut(ki,Ri,e,t);s.layers=this.layers,this.add(s);let r=new Ut(ki,Ri,e,t);r.layers=this.layers,this.add(r);let a=new Ut(ki,Ri,e,t);a.layers=this.layers,this.add(a);let o=new Ut(ki,Ri,e,t);o.layers=this.layers,this.add(o);let l=new Ut(ki,Ri,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,h]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,o),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(c,d,u),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Mr extends Tt{constructor(e=[],t=301,n,i,s,r,a,o,l,h){super(e,t,n,i,s,r,a,o,l,h);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class yo extends In{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Mr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Xi(5,5,5),s=new bn({name:"CubemapFromEquirect",uniforms:oi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let r=new Rt(i,s),a=t.minFilter;if(t.minFilter===1008)t.minFilter=1006;return new _o(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class gn extends Nt{constructor(){super();this.isGroup=!0,this.type="Group"}}var uu={type:"move"};class Ss{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let y of e.hand.values()){let _=t.getJointPose(y,n),f=this._getHandJoint(l,y);if(_!==null)f.matrix.fromArray(_.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=_.radius;f.visible=_!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],d=h.position.distanceTo(c.position),u=0.02,m=0.005;if(l.inputState.pinching&&d>u+m)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&d<=u-m)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(uu)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Tr extends Nt{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){if(super.copy(e,t),e.background!==null)this.background=e.background.clone();if(e.environment!==null)this.environment=e.environment.clone();if(e.fog!==null)this.fog=e.fog.clone();if(this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null)this.overrideMaterial=e.overrideMaterial.clone();return this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)t.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)t.object.backgroundIntensity=this.backgroundIntensity;if(t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)t.object.environmentIntensity=this.environmentIntensity;return t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Er extends Tt{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,h=1003,c,d){super(null,r,a,o,l,h,i,s,c,d);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var ba=new L,fu=new L,pu=new He;class ln{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ba.subVectors(n,t).cross(fu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ba),i=this.normal.dot(n);if(i===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let s=-(e.start.dot(this.normal)+this.constant)/i;if(s<0||s>1)return null;return t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pu.getNormalMatrix(e),i=this.coplanarPoint(ba).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}var ni=new bs,mu=new Oe(0.5,0.5),ir=new L;class Ar{constructor(e=new ln,t=new ln,n=new ln,i=new ln,s=new ln,r=new ln){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],c=s[5],d=s[6],u=s[7],m=s[8],y=s[9],_=s[10],f=s[11],p=s[12],k=s[13],x=s[14],T=s[15];if(i[0].setComponents(l-r,u-h,f-m,T-p).normalize(),i[1].setComponents(l+r,u+h,f+m,T+p).normalize(),i[2].setComponents(l+a,u+c,f+y,T+k).normalize(),i[3].setComponents(l-a,u-c,f-y,T-k).normalize(),n)i[4].setComponents(o,d,_,x).normalize(),i[5].setComponents(l-o,u-d,f-_,T-x).normalize();else if(i[4].setComponents(l-o,u-d,f-_,T-x).normalize(),t===2000)i[5].setComponents(l+o,u+d,f+_,T+x).normalize();else if(t===2001)i[5].setComponents(o,d,_,x).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();ni.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();ni.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ni)}intersectsSprite(e){ni.center.set(0,0,0);let t=mu.distanceTo(e.center);return ni.radius=0.7071067811865476+t,ni.applyMatrix4(e.matrixWorld),this.intersectsSphere(ni)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ir.x=i.normal.x>0?e.max.x:e.min.x,ir.y=i.normal.y>0?e.max.y:e.min.y,ir.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ir)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class kr extends Tt{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,h=1026,c=1){if(h!==1026&&h!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:c};super(d,i,s,r,a,o,h,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _s(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);if(this.compareFunction!==null)t.compareFunction=this.compareFunction;return t}}class Rr extends Tt{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ws extends Kt{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,h=o+1,c=e/a,d=t/o,u=[],m=[],y=[],_=[];for(let f=0;f<h;f++){let p=f*d-r;for(let k=0;k<l;k++){let x=k*c-s;m.push(x,-p,0),y.push(0,0,1),_.push(k/a),_.push(1-f/o)}}for(let f=0;f<o;f++)for(let p=0;p<a;p++){let k=p+l*f,x=p+l*(f+1),T=p+1+l*(f+1),D=p+1+l*f;u.push(k,x,D),u.push(x,T,D)}this.setIndex(u),this.setAttribute("position",new Rn(m,3)),this.setAttribute("normal",new Rn(y,3)),this.setAttribute("uv",new Rn(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ws(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ms extends ai{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class bo extends ai{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class xo extends ai{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function sr(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function gu(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}class Zi{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class So extends Zi{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,h=this._offsetPrev,c=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-t)/(i-t),y=m*m,_=y*m,f=-d*_+2*d*y-d*m,p=(1+d)*_+(-1.5-2*d)*y+(-0.5+d)*m+1,k=(-1-u)*_+(1.5+u)*y+0.5*m,x=u*_-u*y;for(let T=0;T!==a;++T)s[T]=f*r[h+T]+p*r[l+T]+k*r[o+T]+x*r[c+T];return s}}class wo extends Zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,h=(n-t)/(i-t),c=1-h;for(let d=0;d!==a;++d)s[d]=r[l+d]*c+r[o+d]*h;return s}}class Mo extends Zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class tn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sr(t,this.TimeBufferType),this.values=sr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:sr(e.times,Array),values:sr(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new So(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(gu(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(!i){let c=a*n,d=c-n,u=c+n;for(let m=0;m!==n;++m){let y=t[c+m];if(y!==t[d+m]||y!==t[u+m]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let c=a*n,d=r*n;for(let u=0;u!==n;++u)t[d+u]=t[c+u]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}tn.prototype.ValueTypeName="";tn.prototype.TimeBufferType=Float32Array;tn.prototype.ValueBufferType=Float32Array;tn.prototype.DefaultInterpolation=2301;class li extends tn{constructor(e,t,n){super(e,t,n)}}li.prototype.ValueTypeName="bool";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=2300;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;class To extends tn{constructor(e,t,n,i){super(e,t,n,i)}}To.prototype.ValueTypeName="color";class Eo extends tn{constructor(e,t,n,i){super(e,t,n,i)}}Eo.prototype.ValueTypeName="number";class Ao extends Zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)dn.slerpFlat(s,0,r,l-a,r,l,o);return s}}class Cr extends tn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ao(this.times,this.values,this.getValueSize(),e)}}Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;class hi extends tn{constructor(e,t,n){super(e,t,n)}}hi.prototype.ValueTypeName="string";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=2300;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;class ko extends tn{constructor(e,t,n,i){super(e,t,n,i)}}ko.prototype.ValueTypeName="vector";var rr={enabled:!1,files:{},add:function(e,t){if(this.enabled===!1)return;this.files[e]=t},get:function(e){if(this.enabled===!1)return;return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};class Ro{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(h,r,a)}s=!0},this.itemEnd=function(h){if(r++,i.onProgress!==void 0)i.onProgress(h,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(h){if(i.onError!==void 0)i.onError(h)},this.resolveURL=function(h){if(o)return o(h);return h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);if(c!==-1)l.splice(c,2);return this},this.getHandler=function(h){for(let c=0,d=l.length;c<d;c+=2){let u=l[c],m=l[c+1];if(u.global)u.lastIndex=0;if(u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var Xh=new Ro;class Ts{constructor(e){this.manager=e!==void 0?e:Xh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Ts.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ci=new WeakMap;class Co extends Ts{constructor(e){super(e)}load(e,t,n,i){if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=this,r=rr.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){if(t)t(r);s.manager.itemEnd(e)},0);else{let c=Ci.get(r);if(c===void 0)c=[],Ci.set(r,c);c.push({onLoad:t,onError:i})}return r}let a=Di("img");function o(){if(h(),t)t(this);let c=Ci.get(this)||[];for(let d=0;d<c.length;d++){let u=c[d];if(u.onLoad)u.onLoad(this)}Ci.delete(this),s.manager.itemEnd(e)}function l(c){if(h(),i)i(c);rr.remove(`image:${e}`);let d=Ci.get(this)||[];for(let u=0;u<d.length;u++){let m=d[u];if(m.onError)m.onError(c)}Ci.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",o,!1),a.removeEventListener("error",l,!1)}if(a.addEventListener("load",o,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)a.crossOrigin=this.crossOrigin}return rr.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}}class Es extends Ts{constructor(e){super(e)}load(e,t,n,i){let s=new Tt,r=new Co(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){if(s.image=a,s.needsUpdate=!0,t!==void 0)t(s)},n,i),s}}class Io extends Nt{constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);if(t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0)t.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)t.object.distance=this.distance;if(this.angle!==void 0)t.object.angle=this.angle;if(this.decay!==void 0)t.object.decay=this.decay;if(this.penumbra!==void 0)t.object.penumbra=this.penumbra;if(this.shadow!==void 0)t.object.shadow=this.shadow.toJSON();if(this.target!==void 0)t.object.target=this.target.uuid;return t}}class Po extends wr{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=h*this.view.offsetY,o=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Ir extends Io{constructor(e,t){super(e,t);this.isAmbientLight=!0,this.type="AmbientLight"}}class zo extends Ut{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}var Do="\\[\\]\\.:\\/",vu=new RegExp("["+Do+"]","g"),Lo="[^"+Do+"]",_u="[^"+Do.replace("\\.","")+"]",yu=/((?:WC+[\/:])*)/.source.replace("WC",Lo),bu=/(WCOD+)?/.source.replace("WCOD",_u),xu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lo),Su=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lo),wu=new RegExp("^"+yu+bu+xu+Su+"$"),Mu=["material","materials","bones","map"];class Zh{constructor(e,t,n){let i=n||$e.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class $e{constructor(e,t,n){this.path=t,this.parsedPath=n||$e.parseTrackName(t),this.node=$e.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new $e(e,t,n);else return new $e.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vu,"")}static parseTrackName(e){let t=wu.exec(e);if(t===null)throw Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Mu.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=$e.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}$e.Composite=Zh;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wv=new Float32Array(1);var Ol=new st;class Pr{constructor(e,t,n=0,i=1/0){this.ray=new Wi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new xs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ol.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ol),this}intersectObject(e,t=!0,n=[]){return xa(e,this,n,t),n.sort(Bl),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)xa(e[i],this,n,t);return n.sort(Bl),n}}function Bl(e,t){return e.distance-t.distance}function xa(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let a=0,o=r.length;a<o;a++)xa(r[a],t,n,!0)}}class As{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Xe(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){if(this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(e,n),this.phi=Math.acos(Xe(t/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class zr extends Cn{constructor(e,t=null){super();this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}if(this.domElement!==null)this.disconnect();this.domElement=e}disconnect(){}dispose(){}update(){}}function Uo(e,t,n,i){let s=Tu(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Tu(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="180";function vc(){let e=null,t=!1,n=null,i=null;function s(r,a){n(r,a),i=e.requestAnimationFrame(s)}return{start:function(){if(t===!0)return;if(n===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Eu(e){let t=new WeakMap;function n(o,l){let{array:h,usage:c}=o,d=h.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,h,c),o.onUploadCallback();let m;if(h instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=e.HALF_FLOAT;else if(h instanceof Uint16Array)if(o.isFloat16BufferAttribute)m=e.HALF_FLOAT;else m=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=e.SHORT;else if(h instanceof Uint32Array)m=e.UNSIGNED_INT;else if(h instanceof Int32Array)m=e.INT;else if(h instanceof Int8Array)m=e.BYTE;else if(h instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,h){let{array:c,updateRanges:d}=l;if(e.bindBuffer(h,o),d.length===0)e.bufferSubData(h,0,c);else{d.sort((m,y)=>m.start-y.start);let u=0;for(let m=1;m<d.length;m++){let y=d[u],_=d[m];if(_.start<=y.start+y.count+1)y.count=Math.max(y.count,_.start+_.count-y.start);else++u,d[u]=_}d.length=u+1;for(let m=0,y=d.length;m<y;m++){let _=d[m];e.bufferSubData(h,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){if(o.isInterleavedBufferAttribute)o=o.data;return t.get(o)}function r(o){if(o.isInterleavedBufferAttribute)o=o.data;let l=t.get(o);if(l)e.deleteBuffer(l.buffer),t.delete(o)}function a(o,l){if(o.isInterleavedBufferAttribute)o=o.data;if(o.isGLBufferAttribute){let c=t.get(o);if(!c||c.version<o.version)t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,n(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var Au=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ku=`#ifdef USE_ALPHAHASH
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
#endif`,Ru=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Iu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zu=`#ifdef USE_AOMAP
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
#endif`,Du=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lu=`#ifdef USE_BATCHING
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
#endif`,Uu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ou=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bu=`#ifdef USE_IRIDESCENCE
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
#endif`,Hu=`#ifdef USE_BUMPMAP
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
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ju=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ku=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yu=`#define PI 3.141592653589793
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
} // validated`,Ju=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$u=`vec3 transformedNormal = objectNormal;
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
#endif`,Qu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ef=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sf="gl_FragColor = linearToOutputTexel( gl_FragColor );",rf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,af=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lf=`#ifdef USE_ENVMAP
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
#endif`,hf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cf=`#ifdef USE_ENVMAP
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
#endif`,df=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ff=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mf=`#ifdef USE_GRADIENTMAP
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
}`,gf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yf=`uniform bool receiveShadow;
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
#endif`,bf=`#ifdef USE_ENVMAP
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
#endif`,xf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tf=`PhysicalMaterial material;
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
#endif`,Ef=`struct PhysicalMaterial {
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
}`,Af=`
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
#endif`,kf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,If=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Df=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nf=`#if defined( USE_POINTS_UV )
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
#endif`,Ff=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Of=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vf=`#ifdef USE_MORPHTARGETS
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
#endif`,Wf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yf=`#ifdef USE_NORMALMAP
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
#endif`,Jf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$f=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ep=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,np=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ip=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ap=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,up=`float getShadowMask() {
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
}`,fp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pp=`#ifdef USE_SKINNING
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
#endif`,mp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gp=`#ifdef USE_SKINNING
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
#endif`,vp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_p=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xp=`#ifdef USE_TRANSMISSION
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
#endif`,Sp=`#ifdef USE_TRANSMISSION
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ep=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ap=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kp=`uniform sampler2D t2D;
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
}`,Rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`#include <common>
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
}`,Dp=`#if DEPTH_PACKING == 3200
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
}`,Lp=`#define DISTANCE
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
}`,Up=`#define DISTANCE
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
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`uniform float scale;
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
}`,Bp=`uniform vec3 diffuse;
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
}`,Hp=`#include <common>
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Vp=`#define LAMBERT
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
}`;var Wp=`#define LAMBERT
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
}`,jp=`#define MATCAP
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
}`,Xp=`#define MATCAP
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
}`,Zp=`#define NORMAL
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
}`,qp=`#define NORMAL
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
}`,Kp=`#define PHONG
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
}`,Yp=`#define PHONG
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
}`,Jp=`#define STANDARD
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
}`,$p=`#define STANDARD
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
}`,Qp=`#define TOON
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
}`,em=`#define TOON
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
}`,tm=`uniform float size;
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
}`,nm=`uniform vec3 diffuse;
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
}`,im=`#include <common>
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
}`,sm=`uniform vec3 color;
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
}`,rm=`uniform float rotation;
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
}`,am=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:Au,alphahash_pars_fragment:ku,alphamap_fragment:Ru,alphamap_pars_fragment:Cu,alphatest_fragment:Iu,alphatest_pars_fragment:Pu,aomap_fragment:zu,aomap_pars_fragment:Du,batching_pars_vertex:Lu,batching_vertex:Uu,begin_vertex:Nu,beginnormal_vertex:Fu,bsdfs:Ou,iridescence_fragment:Bu,bumpmap_pars_fragment:Hu,clipping_planes_fragment:Gu,clipping_planes_pars_fragment:Vu,clipping_planes_pars_vertex:Wu,clipping_planes_vertex:ju,color_fragment:Xu,color_pars_fragment:Zu,color_pars_vertex:qu,color_vertex:Ku,common:Yu,cube_uv_reflection_fragment:Ju,defaultnormal_vertex:$u,displacementmap_pars_vertex:Qu,displacementmap_vertex:ef,emissivemap_fragment:tf,emissivemap_pars_fragment:nf,colorspace_fragment:sf,colorspace_pars_fragment:rf,envmap_fragment:af,envmap_common_pars_fragment:of,envmap_pars_fragment:lf,envmap_pars_vertex:hf,envmap_physical_pars_fragment:bf,envmap_vertex:cf,fog_vertex:df,fog_pars_vertex:uf,fog_fragment:ff,fog_pars_fragment:pf,gradientmap_pars_fragment:mf,lightmap_pars_fragment:gf,lights_lambert_fragment:vf,lights_lambert_pars_fragment:_f,lights_pars_begin:yf,lights_toon_fragment:xf,lights_toon_pars_fragment:Sf,lights_phong_fragment:wf,lights_phong_pars_fragment:Mf,lights_physical_fragment:Tf,lights_physical_pars_fragment:Ef,lights_fragment_begin:Af,lights_fragment_maps:kf,lights_fragment_end:Rf,logdepthbuf_fragment:Cf,logdepthbuf_pars_fragment:If,logdepthbuf_pars_vertex:Pf,logdepthbuf_vertex:zf,map_fragment:Df,map_pars_fragment:Lf,map_particle_fragment:Uf,map_particle_pars_fragment:Nf,metalnessmap_fragment:Ff,metalnessmap_pars_fragment:Of,morphinstance_vertex:Bf,morphcolor_vertex:Hf,morphnormal_vertex:Gf,morphtarget_pars_vertex:Vf,morphtarget_vertex:Wf,normal_fragment_begin:jf,normal_fragment_maps:Xf,normal_pars_fragment:Zf,normal_pars_vertex:qf,normal_vertex:Kf,normalmap_pars_fragment:Yf,clearcoat_normal_fragment_begin:Jf,clearcoat_normal_fragment_maps:$f,clearcoat_pars_fragment:Qf,iridescence_pars_fragment:ep,opaque_fragment:tp,packing:np,premultiplied_alpha_fragment:ip,project_vertex:sp,dithering_fragment:rp,dithering_pars_fragment:ap,roughnessmap_fragment:op,roughnessmap_pars_fragment:lp,shadowmap_pars_fragment:hp,shadowmap_pars_vertex:cp,shadowmap_vertex:dp,shadowmask_pars_fragment:up,skinbase_vertex:fp,skinning_pars_vertex:pp,skinning_vertex:mp,skinnormal_vertex:gp,specularmap_fragment:vp,specularmap_pars_fragment:_p,tonemapping_fragment:yp,tonemapping_pars_fragment:bp,transmission_fragment:xp,transmission_pars_fragment:Sp,uv_pars_fragment:wp,uv_pars_vertex:Mp,uv_vertex:Tp,worldpos_vertex:Ep,background_vert:Ap,background_frag:kp,backgroundCube_vert:Rp,backgroundCube_frag:Cp,cube_vert:Ip,cube_frag:Pp,depth_vert:zp,depth_frag:Dp,distanceRGBA_vert:Lp,distanceRGBA_frag:Up,equirect_vert:Np,equirect_frag:Fp,linedashed_vert:Op,linedashed_frag:Bp,meshbasic_vert:Hp,meshbasic_frag:Gp,meshlambert_vert:Vp,meshlambert_frag:Wp,meshmatcap_vert:jp,meshmatcap_frag:Xp,meshnormal_vert:Zp,meshnormal_frag:qp,meshphong_vert:Kp,meshphong_frag:Yp,meshphysical_vert:Jp,meshphysical_frag:$p,meshtoon_vert:Qp,meshtoon_frag:em,points_vert:tm,points_frag:nm,shadow_vert:im,shadow_frag:sm,sprite_vert:rm,sprite_frag:am},le={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Oe(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},xn={basic:{uniforms:Ct([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Ct([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new qe(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Ct([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Ct([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Ct([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new qe(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Ct([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Ct([le.points,le.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Ct([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Ct([le.common,le.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Ct([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Ct([le.sprite,le.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:Ct([le.common,le.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:Ct([le.lights,le.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};xn.physical={uniforms:Ct([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var Dr={r:0,b:0,g:0},ci=new hn,om=new st;function lm(e,t,n,i,s,r,a){let o=new qe(0),l=r===!0?0:1,h,c,d=null,u=0,m=null;function y(x){let T=x.isScene===!0?x.background:null;if(T&&T.isTexture)T=(x.backgroundBlurriness>0?n:t).get(T);return T}function _(x){let T=!1,D=y(x);if(D===null)p(o,l);else if(D&&D.isColor)p(D,1),T=!0;let A=e.xr.getEnvironmentBlendMode();if(A==="additive")i.buffers.color.setClear(0,0,0,1,a);else if(A==="alpha-blend")i.buffers.color.setClear(0,0,0,0,a);if(e.autoClear||T)i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function f(x,T){let D=y(T);if(D&&(D.isCubeTexture||D.mapping===cs)){if(c===void 0)c=new Rt(new Xi(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:oi(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,I,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c);if(ci.copy(T.backgroundRotation),ci.x*=-1,ci.y*=-1,ci.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1)ci.y*=-1,ci.z*=-1;if(c.material.uniforms.envMap.value=D,c.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(om.makeRotationFromEuler(ci)),c.material.toneMapped=Ke.getTransfer(D.colorSpace)!==rt,d!==D||u!==D.version||m!==e.toneMapping)c.material.needsUpdate=!0,d=D,u=D.version,m=e.toneMapping;c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)}else if(D&&D.isTexture){if(h===void 0)h=new Rt(new ws(2,2),new bn({name:"BackgroundMaterial",uniforms:oi(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h);if(h.material.uniforms.t2D.value=D,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.toneMapped=Ke.getTransfer(D.colorSpace)!==rt,D.matrixAutoUpdate===!0)D.updateMatrix();if(h.material.uniforms.uvTransform.value.copy(D.matrix),d!==D||u!==D.version||m!==e.toneMapping)h.material.needsUpdate=!0,d=D,u=D.version,m=e.toneMapping;h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)}}function p(x,T){x.getRGB(Dr,vo(e)),i.buffers.color.setClear(Dr.r,Dr.g,Dr.b,T,a)}function k(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(h!==void 0)h.geometry.dispose(),h.material.dispose(),h=void 0}return{getClearColor:function(){return o},setClearColor:function(x,T=1){o.set(x),l=T,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:_,addToRenderList:f,dispose:k}}function hm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(b,C,W,X,N){let Y=!1,G=d(X,W,C);if(r!==G)r=G,h(r.object);if(Y=m(b,X,W,N),Y)y(b,X,W,N);if(N!==null)t.update(N,e.ELEMENT_ARRAY_BUFFER);if(Y||a){if(a=!1,T(b,C,W,X),N!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(N).buffer)}}function l(){return e.createVertexArray()}function h(b){return e.bindVertexArray(b)}function c(b){return e.deleteVertexArray(b)}function d(b,C,W){let X=W.wireframe===!0,N=i[b.id];if(N===void 0)N={},i[b.id]=N;let Y=N[C.id];if(Y===void 0)Y={},N[C.id]=Y;let G=Y[X];if(G===void 0)G=u(l()),Y[X]=G;return G}function u(b){let C=[],W=[],X=[];for(let N=0;N<n;N++)C[N]=0,W[N]=0,X[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:W,attributeDivisors:X,object:b,attributes:{},index:null}}function m(b,C,W,X){let N=r.attributes,Y=C.attributes,G=0,J=W.getAttributes();for(let E in J)if(J[E].location>=0){let q=N[E],he=Y[E];if(he===void 0){if(E==="instanceMatrix"&&b.instanceMatrix)he=b.instanceMatrix;if(E==="instanceColor"&&b.instanceColor)he=b.instanceColor}if(q===void 0)return!0;if(q.attribute!==he)return!0;if(he&&q.data!==he.data)return!0;G++}if(r.attributesNum!==G)return!0;if(r.index!==X)return!0;return!1}function y(b,C,W,X){let N={},Y=C.attributes,G=0,J=W.getAttributes();for(let E in J)if(J[E].location>=0){let q=Y[E];if(q===void 0){if(E==="instanceMatrix"&&b.instanceMatrix)q=b.instanceMatrix;if(E==="instanceColor"&&b.instanceColor)q=b.instanceColor}let he={};if(he.attribute=q,q&&q.data)he.data=q.data;N[E]=he,G++}r.attributes=N,r.attributesNum=G,r.index=X}function _(){let b=r.newAttributes;for(let C=0,W=b.length;C<W;C++)b[C]=0}function f(b){p(b,0)}function p(b,C){let W=r.newAttributes,X=r.enabledAttributes,N=r.attributeDivisors;if(W[b]=1,X[b]===0)e.enableVertexAttribArray(b),X[b]=1;if(N[b]!==C)e.vertexAttribDivisor(b,C),N[b]=C}function k(){let b=r.newAttributes,C=r.enabledAttributes;for(let W=0,X=C.length;W<X;W++)if(C[W]!==b[W])e.disableVertexAttribArray(W),C[W]=0}function x(b,C,W,X,N,Y,G){if(G===!0)e.vertexAttribIPointer(b,C,W,N,Y);else e.vertexAttribPointer(b,C,W,X,N,Y)}function T(b,C,W,X){_();let N=X.attributes,Y=W.getAttributes(),G=C.defaultAttributeValues;for(let J in Y){let E=Y[J];if(E.location>=0){let j=N[J];if(j===void 0){if(J==="instanceMatrix"&&b.instanceMatrix)j=b.instanceMatrix;if(J==="instanceColor"&&b.instanceColor)j=b.instanceColor}if(j!==void 0){let q=j.normalized,he=j.itemSize,oe=t.get(j);if(oe===void 0)continue;let{buffer:je,type:we,bytesPerElement:B}=oe,te=we===e.INT||we===e.UNSIGNED_INT||j.gpuType===Aa;if(j.isInterleavedBufferAttribute){let ee=j.data,pe=ee.stride,Ce=j.offset;if(ee.isInstancedInterleavedBuffer){for(let ze=0;ze<E.locationSize;ze++)p(E.location+ze,ee.meshPerAttribute);if(b.isInstancedMesh!==!0&&X._maxInstanceCount===void 0)X._maxInstanceCount=ee.meshPerAttribute*ee.count}else for(let ze=0;ze<E.locationSize;ze++)f(E.location+ze);e.bindBuffer(e.ARRAY_BUFFER,je);for(let ze=0;ze<E.locationSize;ze++)x(E.location+ze,he/E.locationSize,we,q,pe*B,(Ce+he/E.locationSize*ze)*B,te)}else{if(j.isInstancedBufferAttribute){for(let ee=0;ee<E.locationSize;ee++)p(E.location+ee,j.meshPerAttribute);if(b.isInstancedMesh!==!0&&X._maxInstanceCount===void 0)X._maxInstanceCount=j.meshPerAttribute*j.count}else for(let ee=0;ee<E.locationSize;ee++)f(E.location+ee);e.bindBuffer(e.ARRAY_BUFFER,je);for(let ee=0;ee<E.locationSize;ee++)x(E.location+ee,he/E.locationSize,we,q,he*B,he/E.locationSize*ee*B,te)}}else if(G!==void 0){let q=G[J];if(q!==void 0)switch(q.length){case 2:e.vertexAttrib2fv(E.location,q);break;case 3:e.vertexAttrib3fv(E.location,q);break;case 4:e.vertexAttrib4fv(E.location,q);break;default:e.vertexAttrib1fv(E.location,q)}}}}k()}function D(){H();for(let b in i){let C=i[b];for(let W in C){let X=C[W];for(let N in X)c(X[N].object),delete X[N];delete C[W]}delete i[b]}}function A(b){if(i[b.id]===void 0)return;let C=i[b.id];for(let W in C){let X=C[W];for(let N in X)c(X[N].object),delete X[N];delete C[W]}delete i[b.id]}function I(b){for(let C in i){let W=i[C];if(W[b.id]===void 0)continue;let X=W[b.id];for(let N in X)c(X[N].object),delete X[N];delete W[b.id]}}function H(){if(S(),a=!0,r===s)return;r=s,h(r.object)}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:H,resetDefaultState:S,dispose:D,releaseStatesOfGeometry:A,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:f,disableUnusedAttributes:k}}function cm(e,t,n){let i;function s(h){i=h}function r(h,c){e.drawArrays(i,h,c),n.update(c,i,1)}function a(h,c,d){if(d===0)return;e.drawArraysInstanced(i,h,c,d),n.update(c,i,d)}function o(h,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,d);let m=0;for(let y=0;y<d;y++)m+=c[y];n.update(m,i,1)}function l(h,c,d,u){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let y=0;y<h.length;y++)a(h[y],c[y],u[y]);else{m.multiDrawArraysInstancedWEBGL(i,h,0,c,0,u,0,d);let y=0;for(let _=0;_<d;_++)y+=c[_]*u[_];n.update(y,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function dm(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){if(I!==qt&&i.convert(I)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(I){let H=I===ps&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(I!==Xn&&i.convert(I)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==yn&&!H)return!1;return!0}function l(I){if(I==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";I="mediump"}if(I==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let h=n.precision!==void 0?n.precision:"highp",c=l(h);if(c!==h)console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c;let d=n.logarithmicDepthBuffer===!0,u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),k=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),x=e.getParameter(e.MAX_VARYING_VECTORS),T=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),D=y>0,A=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:y,maxTextureSize:_,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:k,maxVaryings:x,maxFragmentUniforms:T,vertexTextures:D,maxSamples:A}}function um(e){let t=this,n=null,i=0,s=!1,r=!1,a=new ln,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||i!==0||s;return s=u,i=d.length,m},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=c(d,u,0)},this.setState=function(d,u,m){let{clippingPlanes:y,clipIntersection:_,clipShadows:f}=d,p=e.get(d);if(!s||y===null||y.length===0||r&&!f)if(r)c(null);else h();else{let k=r?0:i,x=k*4,T=p.clippingState||null;l.value=T,T=c(y,u,x,m);for(let D=0;D!==x;++D)T[D]=n[D];p.clippingState=T,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=k}};function h(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function c(d,u,m,y){let _=d!==null?d.length:0,f=null;if(_!==0){if(f=l.value,y!==!0||f===null){let p=m+_*4,k=u.matrixWorldInverse;if(o.getNormalMatrix(k),f===null||f.length<p)f=new Float32Array(p);for(let x=0,T=m;x!==_;++x,T+=4)a.copy(d[x]).applyMatrix4(k,o),a.normal.toArray(f,T),f[T+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}function fm(e){let t=new WeakMap;function n(a,o){if(o===Fi)a.mapping=Ni;else if(o===fr)a.mapping=si;return a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Fi||o===fr)if(t.has(a)){let l=t.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new yo(l.height);return h.fromEquirectangularTexture(e,a),t.set(a,h),a.addEventListener("dispose",s),n(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);if(l!==void 0)t.delete(o),l.dispose()}function r(){t=new WeakMap}return{get:i,dispose:r}}var Ki=4,qh=[0.125,0.215,0.35,0.446,0.526,0.582],fi=20,No=new Po,Kh=new qe,Fo=null,Oo=0,Bo=0,Ho=!1,ui=(1+Math.sqrt(5))/2,qi=1/ui,Yh=[new L(-ui,qi,0),new L(ui,qi,0),new L(-qi,0,ui),new L(qi,0,ui),new L(0,ui,-qi),new L(0,ui,qi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],pm=new L;class Cs{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=pm}=s;Fo=this._renderer.getRenderTarget(),Oo=this._renderer.getActiveCubeFace(),Bo=this._renderer.getActiveMipmapLevel(),Ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let o=this._allocateTargets();if(o.depthBuffer=!0,this._sceneToCubeUV(e,n,i,o,a),t>0)this._blur(o,0,0,t);return this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Qh(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=$h(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Fo,Oo,Bo),this._renderer.xr.enabled=Ho,e.scissorTest=!1,Lr(e,0,0,e.width,e.height)}_fromTexture(e,t){if(e.mapping===Ni||e.mapping===si)this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);Fo=this._renderer.getRenderTarget(),Oo=this._renderer.getActiveCubeFace(),Bo=this._renderer.getActiveMipmapLevel(),Ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:ps,format:qt,colorSpace:vs,depthBuffer:!1},i=Jh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=Jh(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mm(s)),this._blurMaterial=gm(s,e,t)}return i}_compileMaterial(e){let t=new Rt(this._lodPlanes[0],e);this._renderer.compile(t,No)}_sceneToCubeUV(e,t,n,i,s){let o=new Ut(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,{autoClear:d,toneMapping:u}=c;if(c.getClearColor(Kh),c.toneMapping=cn,c.autoClear=!1,c.state.buffers.depth.getReversed())c.setRenderTarget(i),c.clearDepth(),c.setRenderTarget(null);let y=new ji({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),_=new Rt(new Xi,y),f=!1,p=e.background;if(p){if(p.isColor)y.color.copy(p),e.background=null,f=!0}else y.color.copy(Kh),f=!0;for(let k=0;k<6;k++){let x=k%3;if(x===0)o.up.set(0,l[k],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x+h[k],s.y,s.z);else if(x===1)o.up.set(0,0,l[k]),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y+h[k],s.z);else o.up.set(0,l[k],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y,s.z+h[k]);let T=this._cubeSize;if(Lr(i,x*T,k>2?T:0,T,T),c.setRenderTarget(i),f)c.render(_,o);c.render(e,o)}_.geometry.dispose(),_.material.dispose(),c.toneMapping=u,c.autoClear=d,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ni||e.mapping===si;if(i){if(this._cubemapMaterial===null)this._cubemapMaterial=Qh();this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=$h();let s=i?this._cubemapMaterial:this._equirectMaterial,r=new Rt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let o=this._cubeSize;Lr(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(r,No)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Yh[(i-s-1)%Yh.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,r,a){let o=this._renderer,l=this._blurMaterial;if(r!=="latitudinal"&&r!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let h=3,c=new Rt(this._lodPlanes[i],l),d=l.uniforms,u=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*fi-1),y=s/m,_=isFinite(s)?1+Math.floor(h*y):fi;if(_>fi)console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${fi}`);let f=[],p=0;for(let A=0;A<fi;++A){let I=A/y,H=Math.exp(-I*I/2);if(f.push(H),A===0)p+=H;else if(A<_)p+=2*H}for(let A=0;A<f.length;A++)f[A]=f[A]/p;if(d.envMap.value=e.texture,d.samples.value=_,d.weights.value=f,d.latitudinal.value=r==="latitudinal",a)d.poleAxis.value=a;let{_lodMax:k}=this;d.dTheta.value=m,d.mipInt.value=k-n;let x=this._sizeLods[i],T=3*x*(i>k-Ki?i-k+Ki:0),D=4*(this._cubeSize-x);Lr(t,T,D,3*x,2*x),o.setRenderTarget(t),o.render(c,No)}}function mm(e){let t=[],n=[],i=[],s=e,r=e-Ki+1+qh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);n.push(o);let l=1/o;if(a>e-Ki)l=qh[a-e+Ki-1];else if(a===0)l=0;i.push(l);let h=1/(o-2),c=-h,d=1+h,u=[c,c,d,c,d,d,c,c,d,d,c,d],m=6,y=6,_=3,f=2,p=1,k=new Float32Array(_*y*m),x=new Float32Array(f*y*m),T=new Float32Array(p*y*m);for(let A=0;A<m;A++){let I=A%3*2/3-1,H=A>2?0:-1,S=[I,H,0,I+0.6666666666666666,H,0,I+0.6666666666666666,H+1,0,I,H,0,I+0.6666666666666666,H+1,0,I,H+1,0];k.set(S,_*y*A),x.set(u,f*y*A);let b=[A,A,A,A,A,A];T.set(b,p*y*A)}let D=new Kt;if(D.setAttribute("position",new pt(k,_)),D.setAttribute("uv",new pt(x,f)),D.setAttribute("faceIndex",new pt(T,p)),t.push(D),s>Ki)s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Jh(e,t,n){let i=new In(e,t,n);return i.texture.mapping=cs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Lr(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function gm(e,t,n){let i=new Float32Array(fi),s=new L(0,1,0);return new bn({name:"SphericalGaussianBlur",defines:{n:fi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wo(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function $h(){return new bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wo(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Qh(){return new bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Wo(){return`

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
	`}function vm(e){let t=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,h=l===Fi||l===fr,c=l===Ni||l===si;if(h||c){let d=t.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u){if(n===null)n=new Cs(e);return d=h?n.fromEquirectangular(o,d):n.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture}else if(d!==void 0)return d.texture;else{let m=o.image;if(h&&m&&m.height>0||c&&m&&s(m)){if(n===null)n=new Cs(e);return d=h?n.fromEquirectangular(o):n.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let l=0,h=6;for(let c=0;c<h;c++)if(o[c]!==void 0)l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=t.get(l);if(h!==void 0)t.delete(l),h.dispose()}function a(){if(t=new WeakMap,n!==null)n.dispose(),n=null}return{get:i,dispose:a}}function _m(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Li("THREE.WebGLRenderer: "+i+" extension not supported.");return s}}}function ym(e,t,n,i){let s={},r=new WeakMap;function a(d){let u=d.target;if(u.index!==null)t.remove(u.index);for(let y in u.attributes)t.remove(u.attributes[y]);u.removeEventListener("dispose",a),delete s[u.id];let m=r.get(u);if(m)t.remove(m),r.delete(u);if(i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0)delete u._maxInstanceCount;n.memory.geometries--}function o(d,u){if(s[u.id]===!0)return u;return u.addEventListener("dispose",a),s[u.id]=!0,n.memory.geometries++,u}function l(d){let u=d.attributes;for(let m in u)t.update(u[m],e.ARRAY_BUFFER)}function h(d){let u=[],m=d.index,y=d.attributes.position,_=0;if(m!==null){let k=m.array;_=m.version;for(let x=0,T=k.length;x<T;x+=3){let D=k[x+0],A=k[x+1],I=k[x+2];u.push(D,A,A,I,I,D)}}else if(y!==void 0){let k=y.array;_=y.version;for(let x=0,T=k.length/3-1;x<T;x+=3){let D=x+0,A=x+1,I=x+2;u.push(D,A,A,I,I,D)}}else return;let f=new((po(u))?Sr:xr)(u,1);f.version=_;let p=r.get(d);if(p)t.remove(p);r.set(d,f)}function c(d){let u=r.get(d);if(u){let m=d.index;if(m!==null){if(u.version<m.version)h(d)}}else h(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:c}}function bm(e,t,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,m){e.drawElements(i,m,r,u*a),n.update(m,i,1)}function h(u,m,y){if(y===0)return;e.drawElementsInstanced(i,m,r,u*a,y),n.update(m,i,y)}function c(u,m,y){if(y===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,u,0,y);let f=0;for(let p=0;p<y;p++)f+=m[p];n.update(f,i,1)}function d(u,m,y,_){if(y===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<u.length;p++)h(u[p]/a,m[p],_[p]);else{f.multiDrawElementsInstancedWEBGL(i,m,0,r,u,0,_,0,y);let p=0;for(let k=0;k<y;k++)p+=m[k]*_[k];n.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function xm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Sm(e,t,n){let i=new WeakMap,s=new dt;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,u=i.get(o);if(u===void 0||u.count!==d){let S=function(){I.dispose(),i.delete(o),o.removeEventListener("dispose",S)};if(u!==void 0)u.texture.dispose();let m=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],k=o.morphAttributes.color||[],x=0;if(m===!0)x=1;if(y===!0)x=2;if(_===!0)x=3;let T=o.attributes.position.count*x,D=1;if(T>t.maxTextureSize)D=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize;let A=new Float32Array(T*D*4*d),I=new br(A,T,D,d);I.type=yn,I.needsUpdate=!0;let H=x*4;for(let b=0;b<d;b++){let C=f[b],W=p[b],X=k[b],N=T*D*4*b;for(let Y=0;Y<C.count;Y++){let G=Y*H;if(m===!0)s.fromBufferAttribute(C,Y),A[N+G+0]=s.x,A[N+G+1]=s.y,A[N+G+2]=s.z,A[N+G+3]=0;if(y===!0)s.fromBufferAttribute(W,Y),A[N+G+4]=s.x,A[N+G+5]=s.y,A[N+G+6]=s.z,A[N+G+7]=0;if(_===!0)s.fromBufferAttribute(X,Y),A[N+G+8]=s.x,A[N+G+9]=s.y,A[N+G+10]=s.z,A[N+G+11]=X.itemSize===4?s.w:1}}u={count:d,texture:I,size:new Oe(T,D)},i.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let m=0;for(let _=0;_<h.length;_++)m+=h[_];let y=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",y),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function wm(e,t,n,i){let s=new WeakMap;function r(l){let h=i.render.frame,c=l.geometry,d=t.get(l,c);if(s.get(d)!==h)t.update(d),s.set(d,h);if(l.isInstancedMesh){if(l.hasEventListener("dispose",o)===!1)l.addEventListener("dispose",o);if(s.get(l)!==h){if(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null)n.update(l.instanceColor,e.ARRAY_BUFFER);s.set(l,h)}}if(l.isSkinnedMesh){let u=l.skeleton;if(s.get(u)!==h)u.update(),s.set(u,h)}return d}function a(){s=new WeakMap}function o(l){let h=l.target;if(h.removeEventListener("dispose",o),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:r,dispose:a}}var _c=new Tt,ec=new kr(1,1),yc=new br,bc=new ys,xc=new Mr,tc=[],nc=[],ic=new Float32Array(16),sc=new Float32Array(9),rc=new Float32Array(4);function Yi(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=tc[s];if(r===void 0)r=new Float32Array(s),tc[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function _t(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function yt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Nr(e,t){let n=nc[t];if(n===void 0)n=new Int32Array(t),nc[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Mm(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function Tm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(_t(n,t))return;e.uniform2fv(this.addr,t),yt(n,t)}}function Em(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(_t(n,t))return;e.uniform3fv(this.addr,t),yt(n,t)}}function Am(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(_t(n,t))return;e.uniform4fv(this.addr,t),yt(n,t)}}function km(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(_t(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),yt(n,t)}else{if(_t(n,i))return;rc.set(i),e.uniformMatrix2fv(this.addr,!1,rc),yt(n,i)}}function Rm(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(_t(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),yt(n,t)}else{if(_t(n,i))return;sc.set(i),e.uniformMatrix3fv(this.addr,!1,sc),yt(n,i)}}function Cm(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(_t(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),yt(n,t)}else{if(_t(n,i))return;ic.set(i),e.uniformMatrix4fv(this.addr,!1,ic),yt(n,i)}}function Im(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function Pm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(_t(n,t))return;e.uniform2iv(this.addr,t),yt(n,t)}}function zm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(_t(n,t))return;e.uniform3iv(this.addr,t),yt(n,t)}}function Dm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(_t(n,t))return;e.uniform4iv(this.addr,t),yt(n,t)}}function Lm(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function Um(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(_t(n,t))return;e.uniform2uiv(this.addr,t),yt(n,t)}}function Nm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(_t(n,t))return;e.uniform3uiv(this.addr,t),yt(n,t)}}function Fm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(_t(n,t))return;e.uniform4uiv(this.addr,t),yt(n,t)}}function Om(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)ec.compareFunction=lo,r=ec;else r=_c;n.setTexture2D(t||r,s)}function Bm(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||bc,s)}function Hm(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTextureCube(t||xc,s)}function Gm(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||yc,s)}function Vm(e){switch(e){case 5126:return Mm;case 35664:return Tm;case 35665:return Em;case 35666:return Am;case 35674:return km;case 35675:return Rm;case 35676:return Cm;case 5124:case 35670:return Im;case 35667:case 35671:return Pm;case 35668:case 35672:return zm;case 35669:case 35673:return Dm;case 5125:return Lm;case 36294:return Um;case 36295:return Nm;case 36296:return Fm;case 35678:case 36198:case 36298:case 36306:case 35682:return Om;case 35679:case 36299:case 36307:return Bm;case 35680:case 36300:case 36308:case 36293:return Hm;case 36289:case 36303:case 36311:case 36292:return Gm}}function Wm(e,t){e.uniform1fv(this.addr,t)}function jm(e,t){let n=Yi(t,this.size,2);e.uniform2fv(this.addr,n)}function Xm(e,t){let n=Yi(t,this.size,3);e.uniform3fv(this.addr,n)}function Zm(e,t){let n=Yi(t,this.size,4);e.uniform4fv(this.addr,n)}function qm(e,t){let n=Yi(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Km(e,t){let n=Yi(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ym(e,t){let n=Yi(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Jm(e,t){e.uniform1iv(this.addr,t)}function $m(e,t){e.uniform2iv(this.addr,t)}function Qm(e,t){e.uniform3iv(this.addr,t)}function eg(e,t){e.uniform4iv(this.addr,t)}function tg(e,t){e.uniform1uiv(this.addr,t)}function ng(e,t){e.uniform2uiv(this.addr,t)}function ig(e,t){e.uniform3uiv(this.addr,t)}function sg(e,t){e.uniform4uiv(this.addr,t)}function rg(e,t,n){let i=this.cache,s=t.length,r=Nr(n,s);if(!_t(i,r))e.uniform1iv(this.addr,r),yt(i,r);for(let a=0;a!==s;++a)n.setTexture2D(t[a]||_c,r[a])}function ag(e,t,n){let i=this.cache,s=t.length,r=Nr(n,s);if(!_t(i,r))e.uniform1iv(this.addr,r),yt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||bc,r[a])}function og(e,t,n){let i=this.cache,s=t.length,r=Nr(n,s);if(!_t(i,r))e.uniform1iv(this.addr,r),yt(i,r);for(let a=0;a!==s;++a)n.setTextureCube(t[a]||xc,r[a])}function lg(e,t,n){let i=this.cache,s=t.length,r=Nr(n,s);if(!_t(i,r))e.uniform1iv(this.addr,r),yt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||yc,r[a])}function hg(e){switch(e){case 5126:return Wm;case 35664:return jm;case 35665:return Xm;case 35666:return Zm;case 35674:return qm;case 35675:return Km;case 35676:return Ym;case 5124:case 35670:return Jm;case 35667:case 35671:return $m;case 35668:case 35672:return Qm;case 35669:case 35673:return eg;case 5125:return tg;case 36294:return ng;case 36295:return ig;case 36296:return sg;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return og;case 36289:case 36303:case 36311:case 36292:return lg}}class Sc{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vm(t.type)}}class wc{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hg(t.type)}}class Mc{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var Go=/(\w+)(\])?(\[|\.)?/g;function ac(e,t){e.seq.push(t),e.map[t.id]=t}function cg(e,t,n){let i=e.name,s=i.length;Go.lastIndex=0;while(!0){let r=Go.exec(i),a=Go.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l)o=o|0;if(h===void 0||h==="["&&a+2===s){ac(n,h===void 0?new Sc(o,e,t):new wc(o,e,t));break}else{let d=n.map[o];if(d===void 0)d=new Mc(o),ac(n,d);n=d}}}class Rs{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);cg(s,r,this)}}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function oc(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var dg=37297,ug=0;function fg(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var lc=new He;function pg(e){Ke._getMatrix(lc,Ke.workingColorSpace,e);let t=`mat3( ${lc.elements.map((n)=>n.toFixed(4))} )`;switch(Ke.getTransfer(e)){case oo:return[t,"LinearTransferOETF"];case rt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function hc(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+fg(e.getShaderSource(t),o)}else return r}function mg(e,t){let n=pg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function gg(e,t){let n;switch(t){case ph:n="Linear";break;case mh:n="Reinhard";break;case gh:n="Cineon";break;case vh:n="ACESFilmic";break;case yh:n="AgX";break;case bh:n="Neutral";break;case _h:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Ur=new L;function vg(){Ke.getLuminanceCoefficients(Ur);let e=Ur.x.toFixed(4),t=Ur.y.toFixed(4),n=Ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function _g(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ks).join(`
`)}function yg(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function bg(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ks(e){return e!==""}function cc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vo(e){return e.replace(xg,wg)}var Sg=new Map;function wg(e,t){let n=Ve[t];if(n===void 0){let i=Sg.get(t);if(i!==void 0)n=Ve[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw Error("Can not resolve #include <"+t+">")}return Vo(n)}var Mg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uc(e){return e.replace(Mg,Tg)}function Tg(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fc(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}function Eg(e){let t="SHADOWMAP_TYPE_BASIC";if(e.shadowMapType===wa)t="SHADOWMAP_TYPE_PCF";else if(e.shadowMapType===Wl)t="SHADOWMAP_TYPE_PCF_SOFT";else if(e.shadowMapType===vn)t="SHADOWMAP_TYPE_VSM";return t}function Ag(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Ni:case si:t="ENVMAP_TYPE_CUBE";break;case cs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function kg(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case si:t="ENVMAP_MODE_REFRACTION";break}return t}function Rg(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case dh:t="ENVMAP_BLENDING_MULTIPLY";break;case uh:t="ENVMAP_BLENDING_MIX";break;case fh:t="ENVMAP_BLENDING_ADD";break}return t}function Cg(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function Ig(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=Eg(n),h=Ag(n),c=kg(n),d=Rg(n),u=Cg(n),m=_g(n),y=yg(r),_=s.createProgram(),f,p,k=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(ks).join(`
`),f.length>0)f+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(ks).join(`
`),p.length>0)p+=`
`}else f=[fc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(ks).join(`
`),p=[fc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==cn?"#define TONE_MAPPING":"",n.toneMapping!==cn?Ve.tonemapping_pars_fragment:"",n.toneMapping!==cn?gg("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,mg("linearToOutputTexel",n.outputColorSpace),vg(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ks).join(`
`);if(a=Vo(a),a=cc(a,n),a=dc(a,n),o=Vo(o),o=cc(o,n),o=dc(o,n),a=uc(a),o=uc(o),n.isRawShaderMaterial!==!0)k=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,p=["#define varying in",n.glslVersion===ho?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===ho?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let x=k+f+a,T=k+p+o,D=oc(s,s.VERTEX_SHADER,x),A=oc(s,s.FRAGMENT_SHADER,T);if(s.attachShader(_,D),s.attachShader(_,A),n.index0AttributeName!==void 0)s.bindAttribLocation(_,0,n.index0AttributeName);else if(n.morphTargets===!0)s.bindAttribLocation(_,0,"position");s.linkProgram(_);function I(C){if(e.debug.checkShaderErrors){let W=s.getProgramInfoLog(_)||"",X=s.getShaderInfoLog(D)||"",N=s.getShaderInfoLog(A)||"",Y=W.trim(),G=X.trim(),J=N.trim(),E=!0,j=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(E=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,_,D,A);else{let q=hc(s,D,"vertex"),he=hc(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+Y+`
`+q+`
`+he)}else if(Y!=="")console.warn("THREE.WebGLProgram: Program Info Log:",Y);else if(G===""||J==="")j=!1;if(j)C.diagnostics={runnable:E,programLog:Y,vertexShader:{log:G,prefix:f},fragmentShader:{log:J,prefix:p}}}s.deleteShader(D),s.deleteShader(A),H=new Rs(s,_),S=bg(s,_)}let H;this.getUniforms=function(){if(H===void 0)I(this);return H};let S;this.getAttributes=function(){if(S===void 0)I(this);return S};let b=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(b===!1)b=s.getProgramParameter(_,dg);return b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ug++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=A,this}var Pg=0;class Tc{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let{vertexShader:t,fragmentShader:n}=e,i=this._getShaderStage(t),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);if(r.has(i)===!1)r.add(i),i.usedTimes++;if(r.has(s)===!1)r.add(s),s.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Ec(e),t.set(e,n);return n}}class Ec{constructor(e){this.id=Pg++,this.code=e,this.usedTimes=0}}function zg(e,t,n,i,s,r,a){let o=new xs,l=new Tc,h=new Set,c=[],{logarithmicDepthBuffer:d,vertexTextures:u,precision:m}=s,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){if(h.add(S),S===0)return"uv";return`uv${S}`}function f(S,b,C,W,X){let N=W.fog,Y=X.geometry,G=S.isMeshStandardMaterial?W.environment:null,J=(S.isMeshStandardMaterial?n:t).get(S.envMap||G),E=!!J&&J.mapping===cs?J.image.height:null,j=y[S.type];if(S.precision!==null){if(m=s.getMaxPrecision(S.precision),m!==S.precision)console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead.")}let q=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,he=q!==void 0?q.length:0,oe=0;if(Y.morphAttributes.position!==void 0)oe=1;if(Y.morphAttributes.normal!==void 0)oe=2;if(Y.morphAttributes.color!==void 0)oe=3;let je,we,B,te;if(j){let Qe=xn[j];je=Qe.vertexShader,we=Qe.fragmentShader}else je=S.vertexShader,we=S.fragmentShader,l.update(S),B=l.getVertexShaderID(S),te=l.getFragmentShaderID(S);let ee=e.getRenderTarget(),pe=e.state.buffers.depth.getReversed(),Ce=X.isInstancedMesh===!0,ze=X.isBatchedMesh===!0,Be=!!S.map,M=!!S.matcap,Ge=!!J,De=!!S.aoMap,Le=!!S.lightMap,me=!!S.bumpMap,ot=!!S.normalMap,Ae=!!S.displacementMap,Ie=!!S.emissiveMap,Mt=!!S.metalnessMap,xt=!!S.roughnessMap,ft=S.anisotropy>0,w=S.clearcoat>0,g=S.dispersion>0,U=S.iridescence>0,Z=S.sheen>0,Q=S.transmission>0,V=ft&&!!S.anisotropyMap,ve=w&&!!S.clearcoatMap,re=w&&!!S.clearcoatNormalMap,Me=w&&!!S.clearcoatRoughnessMap,Ue=U&&!!S.iridescenceMap,se=U&&!!S.iridescenceThicknessMap,ue=Z&&!!S.sheenColorMap,Te=Z&&!!S.sheenRoughnessMap,Ee=!!S.specularMap,fe=!!S.specularColorMap,We=!!S.specularIntensityMap,R=Q&&!!S.transmissionMap,ce=Q&&!!S.thicknessMap,ae=!!S.gradientMap,_e=!!S.alphaMap,ne=S.alphaTest>0,K=!!S.alphaHash,be=!!S.extensions,Fe=cn;if(S.toneMapped){if(ee===null||ee.isXRRenderTarget===!0)Fe=e.toneMapping}let nt={shaderID:j,shaderType:S.type,shaderName:S.name,vertexShader:je,fragmentShader:we,defines:S.defines,customVertexShaderID:B,customFragmentShaderID:te,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:ze,batchingColor:ze&&X._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&X.instanceColor!==null,instancingMorph:Ce&&X.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:vs,alphaToCoverage:!!S.alphaToCoverage,map:Be,matcap:M,envMap:Ge,envMapMode:Ge&&J.mapping,envMapCubeUVHeight:E,aoMap:De,lightMap:Le,bumpMap:me,normalMap:ot,displacementMap:u&&Ae,emissiveMap:Ie,normalMapObjectSpace:ot&&S.normalMapType===Dh,normalMapTangentSpace:ot&&S.normalMapType===zh,metalnessMap:Mt,roughnessMap:xt,anisotropy:ft,anisotropyMap:V,clearcoat:w,clearcoatMap:ve,clearcoatNormalMap:re,clearcoatRoughnessMap:Me,dispersion:g,iridescence:U,iridescenceMap:Ue,iridescenceThicknessMap:se,sheen:Z,sheenColorMap:ue,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:fe,specularIntensityMap:We,transmission:Q,transmissionMap:R,thicknessMap:ce,gradientMap:ae,opaque:S.transparent===!1&&S.blending===ls&&S.alphaToCoverage===!1,alphaMap:_e,alphaTest:ne,alphaHash:K,combine:S.combine,mapUv:Be&&_(S.map.channel),aoMapUv:De&&_(S.aoMap.channel),lightMapUv:Le&&_(S.lightMap.channel),bumpMapUv:me&&_(S.bumpMap.channel),normalMapUv:ot&&_(S.normalMap.channel),displacementMapUv:Ae&&_(S.displacementMap.channel),emissiveMapUv:Ie&&_(S.emissiveMap.channel),metalnessMapUv:Mt&&_(S.metalnessMap.channel),roughnessMapUv:xt&&_(S.roughnessMap.channel),anisotropyMapUv:V&&_(S.anisotropyMap.channel),clearcoatMapUv:ve&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:re&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:se&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Te&&_(S.sheenRoughnessMap.channel),specularMapUv:Ee&&_(S.specularMap.channel),specularColorMapUv:fe&&_(S.specularColorMap.channel),specularIntensityMapUv:We&&_(S.specularIntensityMap.channel),transmissionMapUv:R&&_(S.transmissionMap.channel),thicknessMapUv:ce&&_(S.thicknessMap.channel),alphaMapUv:_e&&_(S.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(ot||ft),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!Y.attributes.uv&&(Be||_e),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pe,skinning:X.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:oe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:Fe,decodeVideoTexture:Be&&S.map.isVideoTexture===!0&&Ke.getTransfer(S.map.colorSpace)===rt,decodeVideoTextureEmissive:Ie&&S.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(S.emissiveMap.colorSpace)===rt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ft,flipSided:S.side===Zt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:be&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&S.extensions.multiDraw===!0||ze)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return nt.vertexUv1s=h.has(1),nt.vertexUv2s=h.has(2),nt.vertexUv3s=h.has(3),h.clear(),nt}function p(S){let b=[];if(S.shaderID)b.push(S.shaderID);else b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID);if(S.defines!==void 0)for(let C in S.defines)b.push(C),b.push(S.defines[C]);if(S.isRawShaderMaterial===!1)k(b,S),x(b,S),b.push(e.outputColorSpace);return b.push(S.customProgramCacheKey),b.join()}function k(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function x(S,b){if(o.disableAll(),b.supportsVertexTextures)o.enable(0);if(b.instancing)o.enable(1);if(b.instancingColor)o.enable(2);if(b.instancingMorph)o.enable(3);if(b.matcap)o.enable(4);if(b.envMap)o.enable(5);if(b.normalMapObjectSpace)o.enable(6);if(b.normalMapTangentSpace)o.enable(7);if(b.clearcoat)o.enable(8);if(b.iridescence)o.enable(9);if(b.alphaTest)o.enable(10);if(b.vertexColors)o.enable(11);if(b.vertexAlphas)o.enable(12);if(b.vertexUv1s)o.enable(13);if(b.vertexUv2s)o.enable(14);if(b.vertexUv3s)o.enable(15);if(b.vertexTangents)o.enable(16);if(b.anisotropy)o.enable(17);if(b.alphaHash)o.enable(18);if(b.batching)o.enable(19);if(b.dispersion)o.enable(20);if(b.batchingColor)o.enable(21);if(b.gradientMap)o.enable(22);if(S.push(o.mask),o.disableAll(),b.fog)o.enable(0);if(b.useFog)o.enable(1);if(b.flatShading)o.enable(2);if(b.logarithmicDepthBuffer)o.enable(3);if(b.reversedDepthBuffer)o.enable(4);if(b.skinning)o.enable(5);if(b.morphTargets)o.enable(6);if(b.morphNormals)o.enable(7);if(b.morphColors)o.enable(8);if(b.premultipliedAlpha)o.enable(9);if(b.shadowMapEnabled)o.enable(10);if(b.doubleSided)o.enable(11);if(b.flipSided)o.enable(12);if(b.useDepthPacking)o.enable(13);if(b.dithering)o.enable(14);if(b.transmission)o.enable(15);if(b.sheen)o.enable(16);if(b.opaque)o.enable(17);if(b.pointsUvs)o.enable(18);if(b.decodeVideoTexture)o.enable(19);if(b.decodeVideoTextureEmissive)o.enable(20);if(b.alphaToCoverage)o.enable(21);S.push(o.mask)}function T(S){let b=y[S.type],C;if(b){let W=xn[b];C=jh.clone(W.uniforms)}else C=S.uniforms;return C}function D(S,b){let C;for(let W=0,X=c.length;W<X;W++){let N=c[W];if(N.cacheKey===b){C=N,++C.usedTimes;break}}if(C===void 0)C=new Ig(e,b,S,r),c.push(C);return C}function A(S){if(--S.usedTimes===0){let b=c.indexOf(S);c[b]=c[c.length-1],c.pop(),S.destroy()}}function I(S){l.remove(S)}function H(){l.dispose()}return{getParameters:f,getProgramCacheKey:p,getUniforms:T,acquireProgram:D,releaseProgram:A,releaseShaderCache:I,programs:c,dispose:H}}function Dg(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Lg(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function pc(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function mc(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(d,u,m,y,_,f){let p=e[t];if(p===void 0)p={id:d.id,object:d,geometry:u,material:m,groupOrder:y,renderOrder:d.renderOrder,z:_,group:f},e[t]=p;else p.id=d.id,p.object=d,p.geometry=u,p.material=m,p.groupOrder=y,p.renderOrder=d.renderOrder,p.z=_,p.group=f;return t++,p}function o(d,u,m,y,_,f){let p=a(d,u,m,y,_,f);if(m.transmission>0)i.push(p);else if(m.transparent===!0)s.push(p);else n.push(p)}function l(d,u,m,y,_,f){let p=a(d,u,m,y,_,f);if(m.transmission>0)i.unshift(p);else if(m.transparent===!0)s.unshift(p);else n.unshift(p)}function h(d,u){if(n.length>1)n.sort(d||Lg);if(i.length>1)i.sort(u||pc);if(s.length>1)s.sort(u||pc)}function c(){for(let d=t,u=e.length;d<u;d++){let m=e[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:c,sort:h}}function Ug(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new mc,e.set(i,[a]);else if(s>=r.length)a=new mc,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function Ng(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new L,color:new qe};break;case"SpotLight":n={position:new L,direction:new L,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new L,color:new qe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new L,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":n={color:new qe,position:new L,halfWidth:new L,halfHeight:new L};break}return e[t.id]=n,n}}}function Fg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var Og=0;function Bg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Hg(e){let t=new Ng,n=Fg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new L);let s=new L,r=new st,a=new st;function o(h){let c=0,d=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let m=0,y=0,_=0,f=0,p=0,k=0,x=0,T=0,D=0,A=0,I=0;h.sort(Bg);for(let S=0,b=h.length;S<b;S++){let C=h[S],{color:W,intensity:X,distance:N}=C,Y=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)c+=W.r*X,d+=W.g*X,u+=W.b*X;else if(C.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(C.sh.coefficients[G],X);I++}else if(C.isDirectionalLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let J=C.shadow,E=n.get(C);E.shadowIntensity=J.intensity,E.shadowBias=J.bias,E.shadowNormalBias=J.normalBias,E.shadowRadius=J.radius,E.shadowMapSize=J.mapSize,i.directionalShadow[m]=E,i.directionalShadowMap[m]=Y,i.directionalShadowMatrix[m]=C.shadow.matrix,k++}i.directional[m]=G,m++}else if(C.isSpotLight){let G=t.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(W).multiplyScalar(X),G.distance=N,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,i.spot[_]=G;let J=C.shadow;if(C.map){if(i.spotLightMap[D]=C.map,D++,J.updateMatrices(C),C.castShadow)A++}if(i.spotLightMatrix[_]=J.matrix,C.castShadow){let E=n.get(C);E.shadowIntensity=J.intensity,E.shadowBias=J.bias,E.shadowNormalBias=J.normalBias,E.shadowRadius=J.radius,E.shadowMapSize=J.mapSize,i.spotShadow[_]=E,i.spotShadowMap[_]=Y,T++}_++}else if(C.isRectAreaLight){let G=t.get(C);G.color.copy(W).multiplyScalar(X),G.halfWidth.set(C.width*0.5,0,0),G.halfHeight.set(0,C.height*0.5,0),i.rectArea[f]=G,f++}else if(C.isPointLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){let J=C.shadow,E=n.get(C);E.shadowIntensity=J.intensity,E.shadowBias=J.bias,E.shadowNormalBias=J.normalBias,E.shadowRadius=J.radius,E.shadowMapSize=J.mapSize,E.shadowCameraNear=J.camera.near,E.shadowCameraFar=J.camera.far,i.pointShadow[y]=E,i.pointShadowMap[y]=Y,i.pointShadowMatrix[y]=C.shadow.matrix,x++}i.point[y]=G,y++}else if(C.isHemisphereLight){let G=t.get(C);G.skyColor.copy(C.color).multiplyScalar(X),G.groundColor.copy(C.groundColor).multiplyScalar(X),i.hemi[p]=G,p++}}if(f>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=le.LTC_FLOAT_1,i.rectAreaLTC2=le.LTC_FLOAT_2;else i.rectAreaLTC1=le.LTC_HALF_1,i.rectAreaLTC2=le.LTC_HALF_2;i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=u;let H=i.hash;if(H.directionalLength!==m||H.pointLength!==y||H.spotLength!==_||H.rectAreaLength!==f||H.hemiLength!==p||H.numDirectionalShadows!==k||H.numPointShadows!==x||H.numSpotShadows!==T||H.numSpotMaps!==D||H.numLightProbes!==I)i.directional.length=m,i.spot.length=_,i.rectArea.length=f,i.point.length=y,i.hemi.length=p,i.directionalShadow.length=k,i.directionalShadowMap.length=k,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=k,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=T+D-A,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=I,H.directionalLength=m,H.pointLength=y,H.spotLength=_,H.rectAreaLength=f,H.hemiLength=p,H.numDirectionalShadows=k,H.numPointShadows=x,H.numSpotShadows=T,H.numSpotMaps=D,H.numLightProbes=I,i.version=Og++}function l(h,c){let d=0,u=0,m=0,y=0,_=0,f=c.matrixWorldInverse;for(let p=0,k=h.length;p<k;p++){let x=h[p];if(x.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),d++}else if(x.isSpotLight){let T=i.spot[m];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),m++}else if(x.isRectAreaLight){let T=i.rectArea[y];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(f),a.identity(),r.copy(x.matrixWorld),r.premultiply(f),a.extractRotation(r),T.halfWidth.set(x.width*0.5,0,0),T.halfHeight.set(0,x.height*0.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(x.isPointLight){let T=i.point[u];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(f),u++}else if(x.isHemisphereLight){let T=i.hemi[_];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(f),_++}}}return{setup:o,setupView:l,state:i}}function gc(e){let t=new Hg(e),n=[],i=[];function s(c){h.camera=c,n.length=0,i.length=0}function r(c){n.push(c)}function a(c){i.push(c)}function o(){t.setup(n)}function l(c){t.setupView(n,c)}let h={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Gg(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new gc(e),t.set(s,[o]);else if(r>=a.length)o=new gc(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var Vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wg=`uniform sampler2D shadow_pass;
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
}`;function jg(e,t,n){let i=new Ar,s=new Oe,r=new Oe,a=new dt,o=new bo({depthPacking:Ph}),l=new xo,h={},c=n.maxTextureSize,d={[ii]:Zt,[Zt]:ii,[Ft]:Ft},u=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:Vg,fragmentShader:Wg}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let y=new Kt;y.setAttribute("position",new pt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let _=new Rt(y,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wa;let p=this.type;this.render=function(A,I,H){if(f.enabled===!1)return;if(f.autoUpdate===!1&&f.needsUpdate===!1)return;if(A.length===0)return;let S=e.getRenderTarget(),b=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),W=e.state;if(W.setBlending(jn),W.buffers.depth.getReversed()===!0)W.buffers.color.setClear(0,0,0,0);else W.buffers.color.setClear(1,1,1,1);W.buffers.depth.setTest(!0),W.setScissorTest(!1);let X=p!==vn&&this.type===vn,N=p===vn&&this.type!==vn;for(let Y=0,G=A.length;Y<G;Y++){let J=A[Y],E=J.shadow;if(E===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(E.autoUpdate===!1&&E.needsUpdate===!1)continue;s.copy(E.mapSize);let j=E.getFrameExtents();if(s.multiply(j),r.copy(E.mapSize),s.x>c||s.y>c){if(s.x>c)r.x=Math.floor(c/j.x),s.x=r.x*j.x,E.mapSize.x=r.x;if(s.y>c)r.y=Math.floor(c/j.y),s.y=r.y*j.y,E.mapSize.y=r.y}if(E.map===null||X===!0||N===!0){let he=this.type!==vn?{minFilter:Oi,magFilter:Oi}:{};if(E.map!==null)E.map.dispose();E.map=new In(s.x,s.y,he),E.map.texture.name=J.name+".shadowMap",E.camera.updateProjectionMatrix()}e.setRenderTarget(E.map),e.clear();let q=E.getViewportCount();for(let he=0;he<q;he++){let oe=E.getViewport(he);a.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),W.viewport(a),E.updateMatrices(J,he),i=E.getFrustum(),T(I,H,E.camera,J,this.type)}if(E.isPointLightShadow!==!0&&this.type===vn)k(E,H);E.needsUpdate=!1}p=this.type,f.needsUpdate=!1,e.setRenderTarget(S,b,C)};function k(A,I){let H=t.update(_);if(u.defines.VSM_SAMPLES!==A.blurSamples)u.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new In(s.x,s.y);u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(I,null,H,u,_,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(I,null,H,m,_,null)}function x(A,I,H,S){let b=null,C=H.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)b=C;else if(b=H.isPointLight===!0?l:o,e.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let W=b.uuid,X=I.uuid,N=h[W];if(N===void 0)N={},h[W]=N;let Y=N[X];if(Y===void 0)Y=b.clone(),N[X]=Y,I.addEventListener("dispose",D);b=Y}if(b.visible=I.visible,b.wireframe=I.wireframe,S===vn)b.side=I.shadowSide!==null?I.shadowSide:I.side;else b.side=I.shadowSide!==null?I.shadowSide:d[I.side];if(b.alphaMap=I.alphaMap,b.alphaTest=I.alphaToCoverage===!0?0.5:I.alphaTest,b.map=I.map,b.clipShadows=I.clipShadows,b.clippingPlanes=I.clippingPlanes,b.clipIntersection=I.clipIntersection,b.displacementMap=I.displacementMap,b.displacementScale=I.displacementScale,b.displacementBias=I.displacementBias,b.wireframeLinewidth=I.wireframeLinewidth,b.linewidth=I.linewidth,H.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let W=e.properties.get(b);W.light=H}return b}function T(A,I,H,S,b){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&b===vn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,A.matrixWorld);let X=t.update(A),N=A.material;if(Array.isArray(N)){let Y=X.groups;for(let G=0,J=Y.length;G<J;G++){let E=Y[G],j=N[E.materialIndex];if(j&&j.visible){let q=x(A,j,S,b);A.onBeforeShadow(e,A,I,H,X,q,E),e.renderBufferDirect(H,null,X,q,A,E),A.onAfterShadow(e,A,I,H,X,q,E)}}}else if(N.visible){let Y=x(A,N,S,b);A.onBeforeShadow(e,A,I,H,X,Y,null),e.renderBufferDirect(H,null,X,Y,A,null),A.onAfterShadow(e,A,I,H,X,Y,null)}}}let W=A.children;for(let X=0,N=W.length;X<N;X++)T(W[X],I,H,S,b)}function D(A){A.target.removeEventListener("dispose",D);for(let H in h){let S=h[H],b=A.target.uuid;if(b in S)S[b].dispose(),delete S[b]}}}var Xg={[ar]:or,[lr]:dr,[hr]:ur,[hs]:cr,[or]:ar,[dr]:lr,[ur]:hr,[cr]:hs};function Zg(e,t){function n(){let R=!1,ce=new dt,ae=null,_e=new dt(0,0,0,0);return{setMask:function(ne){if(ae!==ne&&!R)e.colorMask(ne,ne,ne,ne),ae=ne},setLocked:function(ne){R=ne},setClear:function(ne,K,be,Fe,nt){if(nt===!0)ne*=Fe,K*=Fe,be*=Fe;if(ce.set(ne,K,be,Fe),_e.equals(ce)===!1)e.clearColor(ne,K,be,Fe),_e.copy(ce)},reset:function(){R=!1,ae=null,_e.set(-1,0,0,0)}}}function i(){let R=!1,ce=!1,ae=null,_e=null,ne=null;return{setReversed:function(K){if(ce!==K){let be=t.get("EXT_clip_control");if(K)be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT);else be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT);ce=K;let Fe=ne;ne=null,this.setClear(Fe)}},getReversed:function(){return ce},setTest:function(K){if(K)ee(e.DEPTH_TEST);else pe(e.DEPTH_TEST)},setMask:function(K){if(ae!==K&&!R)e.depthMask(K),ae=K},setFunc:function(K){if(ce)K=Xg[K];if(_e!==K){switch(K){case ar:e.depthFunc(e.NEVER);break;case or:e.depthFunc(e.ALWAYS);break;case lr:e.depthFunc(e.LESS);break;case hs:e.depthFunc(e.LEQUAL);break;case hr:e.depthFunc(e.EQUAL);break;case cr:e.depthFunc(e.GEQUAL);break;case dr:e.depthFunc(e.GREATER);break;case ur:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}_e=K}},setLocked:function(K){R=K},setClear:function(K){if(ne!==K){if(ce)K=1-K;e.clearDepth(K),ne=K}},reset:function(){R=!1,ae=null,_e=null,ne=null,ce=!1}}}function s(){let R=!1,ce=null,ae=null,_e=null,ne=null,K=null,be=null,Fe=null,nt=null;return{setTest:function(Qe){if(!R)if(Qe)ee(e.STENCIL_TEST);else pe(e.STENCIL_TEST)},setMask:function(Qe){if(ce!==Qe&&!R)e.stencilMask(Qe),ce=Qe},setFunc:function(Qe,pn,mn){if(ae!==Qe||_e!==pn||ne!==mn)e.stencilFunc(Qe,pn,mn),ae=Qe,_e=pn,ne=mn},setOp:function(Qe,pn,mn){if(K!==Qe||be!==pn||Fe!==mn)e.stencilOp(Qe,pn,mn),K=Qe,be=pn,Fe=mn},setLocked:function(Qe){R=Qe},setClear:function(Qe){if(nt!==Qe)e.clearStencil(Qe),nt=Qe},reset:function(){R=!1,ce=null,ae=null,_e=null,ne=null,K=null,be=null,Fe=null,nt=null}}}let r=new n,a=new i,o=new s,l=new WeakMap,h=new WeakMap,c={},d={},u=new WeakMap,m=[],y=null,_=!1,f=null,p=null,k=null,x=null,T=null,D=null,A=null,I=new qe(0,0,0),H=0,S=!1,b=null,C=null,W=null,X=null,N=null,Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,J=0,E=e.getParameter(e.VERSION);if(E.indexOf("WebGL")!==-1)J=parseFloat(/^WebGL (\d)/.exec(E)[1]),G=J>=1;else if(E.indexOf("OpenGL ES")!==-1)J=parseFloat(/^OpenGL ES (\d)/.exec(E)[1]),G=J>=2;let j=null,q={},he=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),je=new dt().fromArray(he),we=new dt().fromArray(oe);function B(R,ce,ae,_e){let ne=new Uint8Array(4),K=e.createTexture();e.bindTexture(R,K),e.texParameteri(R,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(R,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let be=0;be<ae;be++)if(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)e.texImage3D(ce,0,e.RGBA,1,1,_e,0,e.RGBA,e.UNSIGNED_BYTE,ne);else e.texImage2D(ce+be,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ne);return K}let te={};te[e.TEXTURE_2D]=B(e.TEXTURE_2D,e.TEXTURE_2D,1),te[e.TEXTURE_CUBE_MAP]=B(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[e.TEXTURE_2D_ARRAY]=B(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),te[e.TEXTURE_3D]=B(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(e.DEPTH_TEST),a.setFunc(hs),me(!1),ot(Sa),ee(e.CULL_FACE),De(jn);function ee(R){if(c[R]!==!0)e.enable(R),c[R]=!0}function pe(R){if(c[R]!==!1)e.disable(R),c[R]=!1}function Ce(R,ce){if(d[R]!==ce){if(e.bindFramebuffer(R,ce),d[R]=ce,R===e.DRAW_FRAMEBUFFER)d[e.FRAMEBUFFER]=ce;if(R===e.FRAMEBUFFER)d[e.DRAW_FRAMEBUFFER]=ce;return!0}return!1}function ze(R,ce){let ae=m,_e=!1;if(R){if(ae=u.get(ce),ae===void 0)ae=[],u.set(ce,ae);let ne=R.textures;if(ae.length!==ne.length||ae[0]!==e.COLOR_ATTACHMENT0){for(let K=0,be=ne.length;K<be;K++)ae[K]=e.COLOR_ATTACHMENT0+K;ae.length=ne.length,_e=!0}}else if(ae[0]!==e.BACK)ae[0]=e.BACK,_e=!0;if(_e)e.drawBuffers(ae)}function Be(R){if(y!==R)return e.useProgram(R),y=R,!0;return!1}let M={[Ui]:e.FUNC_ADD,[Xl]:e.FUNC_SUBTRACT,[Zl]:e.FUNC_REVERSE_SUBTRACT};M[ql]=e.MIN,M[Kl]=e.MAX;let Ge={[Yl]:e.ZERO,[Jl]:e.ONE,[$l]:e.SRC_COLOR,[eh]:e.SRC_ALPHA,[ah]:e.SRC_ALPHA_SATURATE,[sh]:e.DST_COLOR,[nh]:e.DST_ALPHA,[Ql]:e.ONE_MINUS_SRC_COLOR,[th]:e.ONE_MINUS_SRC_ALPHA,[rh]:e.ONE_MINUS_DST_COLOR,[ih]:e.ONE_MINUS_DST_ALPHA,[oh]:e.CONSTANT_COLOR,[lh]:e.ONE_MINUS_CONSTANT_COLOR,[hh]:e.CONSTANT_ALPHA,[ch]:e.ONE_MINUS_CONSTANT_ALPHA};function De(R,ce,ae,_e,ne,K,be,Fe,nt,Qe){if(R===jn){if(_===!0)pe(e.BLEND),_=!1;return}if(_===!1)ee(e.BLEND),_=!0;if(R!==jl){if(R!==f||Qe!==S){if(p!==Ui||T!==Ui)e.blendEquation(e.FUNC_ADD),p=Ui,T=Ui;if(Qe)switch(R){case ls:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ma:e.blendFunc(e.ONE,e.ONE);break;case Ta:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ea:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case ls:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ma:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Ta:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ea:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}k=null,x=null,D=null,A=null,I.set(0,0,0),H=0,f=R,S=Qe}return}if(ne=ne||ce,K=K||ae,be=be||_e,ce!==p||ne!==T)e.blendEquationSeparate(M[ce],M[ne]),p=ce,T=ne;if(ae!==k||_e!==x||K!==D||be!==A)e.blendFuncSeparate(Ge[ae],Ge[_e],Ge[K],Ge[be]),k=ae,x=_e,D=K,A=be;if(Fe.equals(I)===!1||nt!==H)e.blendColor(Fe.r,Fe.g,Fe.b,nt),I.copy(Fe),H=nt;f=R,S=!1}function Le(R,ce){R.side===Ft?pe(e.CULL_FACE):ee(e.CULL_FACE);let ae=R.side===Zt;if(ce)ae=!ae;me(ae),R.blending===ls&&R.transparent===!1?De(jn):De(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let _e=R.stencilWrite;if(o.setTest(_e),_e)o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass);Ie(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?ee(e.SAMPLE_ALPHA_TO_COVERAGE):pe(e.SAMPLE_ALPHA_TO_COVERAGE)}function me(R){if(b!==R){if(R)e.frontFace(e.CW);else e.frontFace(e.CCW);b=R}}function ot(R){if(R!==Gl){if(ee(e.CULL_FACE),R!==C)if(R===Sa)e.cullFace(e.BACK);else if(R===Vl)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else pe(e.CULL_FACE);C=R}function Ae(R){if(R!==W){if(G)e.lineWidth(R);W=R}}function Ie(R,ce,ae){if(R){if(ee(e.POLYGON_OFFSET_FILL),X!==ce||N!==ae)e.polygonOffset(ce,ae),X=ce,N=ae}else pe(e.POLYGON_OFFSET_FILL)}function Mt(R){if(R)ee(e.SCISSOR_TEST);else pe(e.SCISSOR_TEST)}function xt(R){if(R===void 0)R=e.TEXTURE0+Y-1;if(j!==R)e.activeTexture(R),j=R}function ft(R,ce,ae){if(ae===void 0)if(j===null)ae=e.TEXTURE0+Y-1;else ae=j;let _e=q[ae];if(_e===void 0)_e={type:void 0,texture:void 0},q[ae]=_e;if(_e.type!==R||_e.texture!==ce){if(j!==ae)e.activeTexture(ae),j=ae;e.bindTexture(R,ce||te[R]),_e.type=R,_e.texture=ce}}function w(){let R=q[j];if(R!==void 0&&R.type!==void 0)e.bindTexture(R.type,null),R.type=void 0,R.texture=void 0}function g(){try{e.compressedTexImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function U(){try{e.compressedTexImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Z(){try{e.texSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Q(){try{e.texSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function V(){try{e.compressedTexSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ve(){try{e.compressedTexSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function re(){try{e.texStorage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Me(){try{e.texStorage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ue(){try{e.texImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function se(){try{e.texImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ue(R){if(je.equals(R)===!1)e.scissor(R.x,R.y,R.z,R.w),je.copy(R)}function Te(R){if(we.equals(R)===!1)e.viewport(R.x,R.y,R.z,R.w),we.copy(R)}function Ee(R,ce){let ae=h.get(ce);if(ae===void 0)ae=new WeakMap,h.set(ce,ae);let _e=ae.get(R);if(_e===void 0)_e=e.getUniformBlockIndex(ce,R.name),ae.set(R,_e)}function fe(R,ce){let _e=h.get(ce).get(R);if(l.get(ce)!==_e)e.uniformBlockBinding(ce,_e,R.__bindingPointIndex),l.set(ce,_e)}function We(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),c={},j=null,q={},d={},u=new WeakMap,m=[],y=null,_=!1,f=null,p=null,k=null,x=null,T=null,D=null,A=null,I=new qe(0,0,0),H=0,S=!1,b=null,C=null,W=null,X=null,N=null,je.set(0,0,e.canvas.width,e.canvas.height),we.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ee,disable:pe,bindFramebuffer:Ce,drawBuffers:ze,useProgram:Be,setBlending:De,setMaterial:Le,setFlipSided:me,setCullFace:ot,setLineWidth:Ae,setPolygonOffset:Ie,setScissorTest:Mt,activeTexture:xt,bindTexture:ft,unbindTexture:w,compressedTexImage2D:g,compressedTexImage3D:U,texImage2D:Ue,texImage3D:se,updateUBOMapping:Ee,uniformBlockBinding:fe,texStorage2D:re,texStorage3D:Me,texSubImage2D:Z,texSubImage3D:Q,compressedTexSubImage2D:V,compressedTexSubImage3D:ve,scissor:ue,viewport:Te,reset:We}}function qg(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Oe,c=new WeakMap,d,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(w){}function y(w,g){return m?new OffscreenCanvas(w,g):Di("canvas")}function _(w,g,U){let Z=1,Q=ft(w);if(Q.width>U||Q.height>U)Z=U/Math.max(Q.width,Q.height);if(Z<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let V=Math.floor(Z*Q.width),ve=Math.floor(Z*Q.height);if(d===void 0)d=y(V,ve);let re=g?y(V,ve):d;return re.width=V,re.height=ve,re.getContext("2d").drawImage(w,0,0,V,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+V+"x"+ve+")."),re}else{if("data"in w)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+").");return w}return w}function f(w){return w.generateMipmaps}function p(w){e.generateMipmap(w)}function k(w){if(w.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(w.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function x(w,g,U,Z,Q=!1){if(w!==null){if(e[w]!==void 0)return e[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let V=g;if(g===e.RED){if(U===e.FLOAT)V=e.R32F;if(U===e.HALF_FLOAT)V=e.R16F;if(U===e.UNSIGNED_BYTE)V=e.R8}if(g===e.RED_INTEGER){if(U===e.UNSIGNED_BYTE)V=e.R8UI;if(U===e.UNSIGNED_SHORT)V=e.R16UI;if(U===e.UNSIGNED_INT)V=e.R32UI;if(U===e.BYTE)V=e.R8I;if(U===e.SHORT)V=e.R16I;if(U===e.INT)V=e.R32I}if(g===e.RG){if(U===e.FLOAT)V=e.RG32F;if(U===e.HALF_FLOAT)V=e.RG16F;if(U===e.UNSIGNED_BYTE)V=e.RG8}if(g===e.RG_INTEGER){if(U===e.UNSIGNED_BYTE)V=e.RG8UI;if(U===e.UNSIGNED_SHORT)V=e.RG16UI;if(U===e.UNSIGNED_INT)V=e.RG32UI;if(U===e.BYTE)V=e.RG8I;if(U===e.SHORT)V=e.RG16I;if(U===e.INT)V=e.RG32I}if(g===e.RGB_INTEGER){if(U===e.UNSIGNED_BYTE)V=e.RGB8UI;if(U===e.UNSIGNED_SHORT)V=e.RGB16UI;if(U===e.UNSIGNED_INT)V=e.RGB32UI;if(U===e.BYTE)V=e.RGB8I;if(U===e.SHORT)V=e.RGB16I;if(U===e.INT)V=e.RGB32I}if(g===e.RGBA_INTEGER){if(U===e.UNSIGNED_BYTE)V=e.RGBA8UI;if(U===e.UNSIGNED_SHORT)V=e.RGBA16UI;if(U===e.UNSIGNED_INT)V=e.RGBA32UI;if(U===e.BYTE)V=e.RGBA8I;if(U===e.SHORT)V=e.RGBA16I;if(U===e.INT)V=e.RGBA32I}if(g===e.RGB){if(U===e.UNSIGNED_INT_5_9_9_9_REV)V=e.RGB9_E5;if(U===e.UNSIGNED_INT_10F_11F_11F_REV)V=e.R11F_G11F_B10F}if(g===e.RGBA){let ve=Q?oo:Ke.getTransfer(Z);if(U===e.FLOAT)V=e.RGBA32F;if(U===e.HALF_FLOAT)V=e.RGBA16F;if(U===e.UNSIGNED_BYTE)V=ve===rt?e.SRGB8_ALPHA8:e.RGBA8;if(U===e.UNSIGNED_SHORT_4_4_4_4)V=e.RGBA4;if(U===e.UNSIGNED_SHORT_5_5_5_1)V=e.RGB5_A1}if(V===e.R16F||V===e.R32F||V===e.RG16F||V===e.RG32F||V===e.RGBA16F||V===e.RGBA32F)t.get("EXT_color_buffer_float");return V}function T(w,g){let U;if(w){if(g===null||g===Hi||g===Gi)U=e.DEPTH24_STENCIL8;else if(g===yn)U=e.DEPTH32F_STENCIL8;else if(g===fs)U=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(g===null||g===Hi||g===Gi)U=e.DEPTH_COMPONENT24;else if(g===yn)U=e.DEPTH_COMPONENT32F;else if(g===fs)U=e.DEPTH_COMPONENT16;return U}function D(w,g){if(f(w)===!0||w.isFramebufferTexture&&w.minFilter!==Oi&&w.minFilter!==_n)return Math.log2(Math.max(g.width,g.height))+1;else if(w.mipmaps!==void 0&&w.mipmaps.length>0)return w.mipmaps.length;else if(w.isCompressedTexture&&Array.isArray(w.image))return g.mipmaps.length;else return 1}function A(w){let g=w.target;if(g.removeEventListener("dispose",A),H(g),g.isVideoTexture)c.delete(g)}function I(w){let g=w.target;g.removeEventListener("dispose",I),b(g)}function H(w){let g=i.get(w);if(g.__webglInit===void 0)return;let U=w.source,Z=u.get(U);if(Z){let Q=Z[g.__cacheKey];if(Q.usedTimes--,Q.usedTimes===0)S(w);if(Object.keys(Z).length===0)u.delete(U)}i.remove(w)}function S(w){let g=i.get(w);e.deleteTexture(g.__webglTexture);let U=w.source,Z=u.get(U);delete Z[g.__cacheKey],a.memory.textures--}function b(w){let g=i.get(w);if(w.depthTexture)w.depthTexture.dispose(),i.remove(w.depthTexture);if(w.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(g.__webglFramebuffer[Z]))for(let Q=0;Q<g.__webglFramebuffer[Z].length;Q++)e.deleteFramebuffer(g.__webglFramebuffer[Z][Q]);else e.deleteFramebuffer(g.__webglFramebuffer[Z]);if(g.__webglDepthbuffer)e.deleteRenderbuffer(g.__webglDepthbuffer[Z])}else{if(Array.isArray(g.__webglFramebuffer))for(let Z=0;Z<g.__webglFramebuffer.length;Z++)e.deleteFramebuffer(g.__webglFramebuffer[Z]);else e.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer)e.deleteRenderbuffer(g.__webglDepthbuffer);if(g.__webglMultisampledFramebuffer)e.deleteFramebuffer(g.__webglMultisampledFramebuffer);if(g.__webglColorRenderbuffer){for(let Z=0;Z<g.__webglColorRenderbuffer.length;Z++)if(g.__webglColorRenderbuffer[Z])e.deleteRenderbuffer(g.__webglColorRenderbuffer[Z])}if(g.__webglDepthRenderbuffer)e.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let U=w.textures;for(let Z=0,Q=U.length;Z<Q;Z++){let V=i.get(U[Z]);if(V.__webglTexture)e.deleteTexture(V.__webglTexture),a.memory.textures--;i.remove(U[Z])}i.remove(w)}let C=0;function W(){C=0}function X(){let w=C;if(w>=s.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures);return C+=1,w}function N(w){let g=[];return g.push(w.wrapS),g.push(w.wrapT),g.push(w.wrapR||0),g.push(w.magFilter),g.push(w.minFilter),g.push(w.anisotropy),g.push(w.internalFormat),g.push(w.format),g.push(w.type),g.push(w.generateMipmaps),g.push(w.premultiplyAlpha),g.push(w.flipY),g.push(w.unpackAlignment),g.push(w.colorSpace),g.join()}function Y(w,g){let U=i.get(w);if(w.isVideoTexture)Mt(w);if(w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&U.__version!==w.version){let Z=w.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(U,w,g);return}}else if(w.isExternalTexture)U.__webglTexture=w.sourceTexture?w.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,U.__webglTexture,e.TEXTURE0+g)}function G(w,g){let U=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&U.__version!==w.version){te(U,w,g);return}n.bindTexture(e.TEXTURE_2D_ARRAY,U.__webglTexture,e.TEXTURE0+g)}function J(w,g){let U=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&U.__version!==w.version){te(U,w,g);return}n.bindTexture(e.TEXTURE_3D,U.__webglTexture,e.TEXTURE0+g)}function E(w,g){let U=i.get(w);if(w.version>0&&U.__version!==w.version){ee(U,w,g);return}n.bindTexture(e.TEXTURE_CUBE_MAP,U.__webglTexture,e.TEXTURE0+g)}let j={[ds]:e.REPEAT,[xh]:e.CLAMP_TO_EDGE,[Sh]:e.MIRRORED_REPEAT},q={[Oi]:e.NEAREST,[wh]:e.NEAREST_MIPMAP_NEAREST,[us]:e.NEAREST_MIPMAP_LINEAR,[_n]:e.LINEAR,[pr]:e.LINEAR_MIPMAP_NEAREST,[Bi]:e.LINEAR_MIPMAP_LINEAR},he={[Lh]:e.NEVER,[Hh]:e.ALWAYS,[Uh]:e.LESS,[lo]:e.LEQUAL,[Nh]:e.EQUAL,[Bh]:e.GEQUAL,[Fh]:e.GREATER,[Oh]:e.NOTEQUAL};function oe(w,g){if(g.type===yn&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===_n||g.magFilter===pr||g.magFilter===us||g.magFilter===Bi||g.minFilter===_n||g.minFilter===pr||g.minFilter===us||g.minFilter===Bi))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(w,e.TEXTURE_WRAP_S,j[g.wrapS]),e.texParameteri(w,e.TEXTURE_WRAP_T,j[g.wrapT]),w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY)e.texParameteri(w,e.TEXTURE_WRAP_R,j[g.wrapR]);if(e.texParameteri(w,e.TEXTURE_MAG_FILTER,q[g.magFilter]),e.texParameteri(w,e.TEXTURE_MIN_FILTER,q[g.minFilter]),g.compareFunction)e.texParameteri(w,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(w,e.TEXTURE_COMPARE_FUNC,he[g.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Oi)return;if(g.minFilter!==us&&g.minFilter!==Bi)return;if(g.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||i.get(g).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");e.texParameterf(w,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),i.get(g).__currentAnisotropy=g.anisotropy}}}function je(w,g){let U=!1;if(w.__webglInit===void 0)w.__webglInit=!0,g.addEventListener("dispose",A);let Z=g.source,Q=u.get(Z);if(Q===void 0)Q={},u.set(Z,Q);let V=N(g);if(V!==w.__cacheKey){if(Q[V]===void 0)Q[V]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,U=!0;Q[V].usedTimes++;let ve=Q[w.__cacheKey];if(ve!==void 0){if(Q[w.__cacheKey].usedTimes--,ve.usedTimes===0)S(g)}w.__cacheKey=V,w.__webglTexture=Q[V].texture}return U}function we(w,g,U){return Math.floor(Math.floor(w/U)/g)}function B(w,g,U,Z){let V=w.updateRanges;if(V.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,g.width,g.height,U,Z,g.data);else{V.sort((se,ue)=>se.start-ue.start);let ve=0;for(let se=1;se<V.length;se++){let ue=V[ve],Te=V[se],Ee=ue.start+ue.count,fe=we(Te.start,g.width,4),We=we(ue.start,g.width,4);if(Te.start<=Ee+1&&fe===We&&we(Te.start+Te.count-1,g.width,4)===fe)ue.count=Math.max(ue.count,Te.start+Te.count-ue.start);else++ve,V[ve]=Te}V.length=ve+1;let re=e.getParameter(e.UNPACK_ROW_LENGTH),Me=e.getParameter(e.UNPACK_SKIP_PIXELS),Ue=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,g.width);for(let se=0,ue=V.length;se<ue;se++){let Te=V[se],Ee=Math.floor(Te.start/4),fe=Math.ceil(Te.count/4),We=Ee%g.width,R=Math.floor(Ee/g.width),ce=fe,ae=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,We),e.pixelStorei(e.UNPACK_SKIP_ROWS,R),n.texSubImage2D(e.TEXTURE_2D,0,We,R,ce,1,U,Z,g.data)}w.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,re),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Me),e.pixelStorei(e.UNPACK_SKIP_ROWS,Ue)}}function te(w,g,U){let Z=e.TEXTURE_2D;if(g.isDataArrayTexture||g.isCompressedArrayTexture)Z=e.TEXTURE_2D_ARRAY;if(g.isData3DTexture)Z=e.TEXTURE_3D;let Q=je(w,g),V=g.source;n.bindTexture(Z,w.__webglTexture,e.TEXTURE0+U);let ve=i.get(V);if(V.version!==ve.__version||Q===!0){n.activeTexture(e.TEXTURE0+U);let re=Ke.getPrimaries(Ke.workingColorSpace),Me=g.colorSpace===ri?null:Ke.getPrimaries(g.colorSpace),Ue=g.colorSpace===ri||re===Me?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let se=_(g.image,!1,s.maxTextureSize);se=xt(g,se);let ue=r.convert(g.format,g.colorSpace),Te=r.convert(g.type),Ee=x(g.internalFormat,ue,Te,g.colorSpace,g.isVideoTexture);oe(Z,g);let fe,We=g.mipmaps,R=g.isVideoTexture!==!0,ce=ve.__version===void 0||Q===!0,ae=V.dataReady,_e=D(g,se);if(g.isDepthTexture){if(Ee=T(g.format===ms,g.type),ce)if(R)n.texStorage2D(e.TEXTURE_2D,1,Ee,se.width,se.height);else n.texImage2D(e.TEXTURE_2D,0,Ee,se.width,se.height,0,ue,Te,null)}else if(g.isDataTexture)if(We.length>0){if(R&&ce)n.texStorage2D(e.TEXTURE_2D,_e,Ee,We[0].width,We[0].height);for(let ne=0,K=We.length;ne<K;ne++)if(fe=We[ne],R){if(ae)n.texSubImage2D(e.TEXTURE_2D,ne,0,0,fe.width,fe.height,ue,Te,fe.data)}else n.texImage2D(e.TEXTURE_2D,ne,Ee,fe.width,fe.height,0,ue,Te,fe.data);g.generateMipmaps=!1}else if(R){if(ce)n.texStorage2D(e.TEXTURE_2D,_e,Ee,se.width,se.height);if(ae)B(g,se,ue,Te)}else n.texImage2D(e.TEXTURE_2D,0,Ee,se.width,se.height,0,ue,Te,se.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){if(R&&ce)n.texStorage3D(e.TEXTURE_2D_ARRAY,_e,Ee,We[0].width,We[0].height,se.depth);for(let ne=0,K=We.length;ne<K;ne++)if(fe=We[ne],g.format!==qt)if(ue!==null)if(R){if(ae)if(g.layerUpdates.size>0){let be=Uo(fe.width,fe.height,g.format,g.type);for(let Fe of g.layerUpdates){let nt=fe.data.subarray(Fe*be/fe.data.BYTES_PER_ELEMENT,(Fe+1)*be/fe.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,Fe,fe.width,fe.height,1,ue,nt)}g.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,0,fe.width,fe.height,se.depth,ue,fe.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ne,Ee,fe.width,fe.height,se.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(R){if(ae)n.texSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,0,fe.width,fe.height,se.depth,ue,Te,fe.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,ne,Ee,fe.width,fe.height,se.depth,0,ue,Te,fe.data)}else{if(R&&ce)n.texStorage2D(e.TEXTURE_2D,_e,Ee,We[0].width,We[0].height);for(let ne=0,K=We.length;ne<K;ne++)if(fe=We[ne],g.format!==qt)if(ue!==null)if(R){if(ae)n.compressedTexSubImage2D(e.TEXTURE_2D,ne,0,0,fe.width,fe.height,ue,fe.data)}else n.compressedTexImage2D(e.TEXTURE_2D,ne,Ee,fe.width,fe.height,0,fe.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(R){if(ae)n.texSubImage2D(e.TEXTURE_2D,ne,0,0,fe.width,fe.height,ue,Te,fe.data)}else n.texImage2D(e.TEXTURE_2D,ne,Ee,fe.width,fe.height,0,ue,Te,fe.data)}else if(g.isDataArrayTexture)if(R){if(ce)n.texStorage3D(e.TEXTURE_2D_ARRAY,_e,Ee,se.width,se.height,se.depth);if(ae)if(g.layerUpdates.size>0){let ne=Uo(se.width,se.height,g.format,g.type);for(let K of g.layerUpdates){let be=se.data.subarray(K*ne/se.data.BYTES_PER_ELEMENT,(K+1)*ne/se.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,K,se.width,se.height,1,ue,Te,be)}g.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ue,Te,se.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Ee,se.width,se.height,se.depth,0,ue,Te,se.data);else if(g.isData3DTexture)if(R){if(ce)n.texStorage3D(e.TEXTURE_3D,_e,Ee,se.width,se.height,se.depth);if(ae)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ue,Te,se.data)}else n.texImage3D(e.TEXTURE_3D,0,Ee,se.width,se.height,se.depth,0,ue,Te,se.data);else if(g.isFramebufferTexture){if(ce)if(R)n.texStorage2D(e.TEXTURE_2D,_e,Ee,se.width,se.height);else{let ne=se.width,K=se.height;for(let be=0;be<_e;be++)n.texImage2D(e.TEXTURE_2D,be,Ee,ne,K,0,ue,Te,null),ne>>=1,K>>=1}}else if(We.length>0){if(R&&ce){let ne=ft(We[0]);n.texStorage2D(e.TEXTURE_2D,_e,Ee,ne.width,ne.height)}for(let ne=0,K=We.length;ne<K;ne++)if(fe=We[ne],R){if(ae)n.texSubImage2D(e.TEXTURE_2D,ne,0,0,ue,Te,fe)}else n.texImage2D(e.TEXTURE_2D,ne,Ee,ue,Te,fe);g.generateMipmaps=!1}else if(R){if(ce){let ne=ft(se);n.texStorage2D(e.TEXTURE_2D,_e,Ee,ne.width,ne.height)}if(ae)n.texSubImage2D(e.TEXTURE_2D,0,0,0,ue,Te,se)}else n.texImage2D(e.TEXTURE_2D,0,Ee,ue,Te,se);if(f(g))p(Z);if(ve.__version=V.version,g.onUpdate)g.onUpdate(g)}w.__version=g.version}function ee(w,g,U){if(g.image.length!==6)return;let Z=je(w,g),Q=g.source;n.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+U);let V=i.get(Q);if(Q.version!==V.__version||Z===!0){n.activeTexture(e.TEXTURE0+U);let ve=Ke.getPrimaries(Ke.workingColorSpace),re=g.colorSpace===ri?null:Ke.getPrimaries(g.colorSpace),Me=g.colorSpace===ri||ve===re?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let Ue=g.isCompressedTexture||g.image[0].isCompressedTexture,se=g.image[0]&&g.image[0].isDataTexture,ue=[];for(let K=0;K<6;K++){if(!Ue&&!se)ue[K]=_(g.image[K],!0,s.maxCubemapSize);else ue[K]=se?g.image[K].image:g.image[K];ue[K]=xt(g,ue[K])}let Te=ue[0],Ee=r.convert(g.format,g.colorSpace),fe=r.convert(g.type),We=x(g.internalFormat,Ee,fe,g.colorSpace),R=g.isVideoTexture!==!0,ce=V.__version===void 0||Z===!0,ae=Q.dataReady,_e=D(g,Te);oe(e.TEXTURE_CUBE_MAP,g);let ne;if(Ue){if(R&&ce)n.texStorage2D(e.TEXTURE_CUBE_MAP,_e,We,Te.width,Te.height);for(let K=0;K<6;K++){ne=ue[K].mipmaps;for(let be=0;be<ne.length;be++){let Fe=ne[be];if(g.format!==qt)if(Ee!==null)if(R){if(ae)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,0,0,Fe.width,Fe.height,Ee,Fe.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,We,Fe.width,Fe.height,0,Fe.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(R){if(ae)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,0,0,Fe.width,Fe.height,Ee,fe,Fe.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,We,Fe.width,Fe.height,0,Ee,fe,Fe.data)}}}else{if(ne=g.mipmaps,R&&ce){if(ne.length>0)_e++;let K=ft(ue[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,_e,We,K.width,K.height)}for(let K=0;K<6;K++)if(se){if(R){if(ae)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ue[K].width,ue[K].height,Ee,fe,ue[K].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,We,ue[K].width,ue[K].height,0,Ee,fe,ue[K].data);for(let be=0;be<ne.length;be++){let nt=ne[be].image[K].image;if(R){if(ae)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,0,0,nt.width,nt.height,Ee,fe,nt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,We,nt.width,nt.height,0,Ee,fe,nt.data)}}else{if(R){if(ae)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ee,fe,ue[K])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,We,Ee,fe,ue[K]);for(let be=0;be<ne.length;be++){let Fe=ne[be];if(R){if(ae)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,0,0,Ee,fe,Fe.image[K])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,We,Ee,fe,Fe.image[K])}}}if(f(g))p(e.TEXTURE_CUBE_MAP);if(V.__version=Q.version,g.onUpdate)g.onUpdate(g)}w.__version=g.version}function pe(w,g,U,Z,Q,V){let ve=r.convert(U.format,U.colorSpace),re=r.convert(U.type),Me=x(U.internalFormat,ve,re,U.colorSpace),Ue=i.get(g),se=i.get(U);if(se.__renderTarget=g,!Ue.__hasExternalTextures){let ue=Math.max(1,g.width>>V),Te=Math.max(1,g.height>>V);if(Q===e.TEXTURE_3D||Q===e.TEXTURE_2D_ARRAY)n.texImage3D(Q,V,Me,ue,Te,g.depth,0,ve,re,null);else n.texImage2D(Q,V,Me,ue,Te,0,ve,re,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,w),Ie(g))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Z,Q,se.__webglTexture,0,Ae(g));else if(Q===e.TEXTURE_2D||Q>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,Z,Q,se.__webglTexture,V);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ce(w,g,U){if(e.bindRenderbuffer(e.RENDERBUFFER,w),g.depthBuffer){let Z=g.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,V=T(g.stencilBuffer,Q),ve=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,re=Ae(g);if(Ie(g))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,re,V,g.width,g.height);else if(U)e.renderbufferStorageMultisample(e.RENDERBUFFER,re,V,g.width,g.height);else e.renderbufferStorage(e.RENDERBUFFER,V,g.width,g.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,ve,e.RENDERBUFFER,w)}else{let Z=g.textures;for(let Q=0;Q<Z.length;Q++){let V=Z[Q],ve=r.convert(V.format,V.colorSpace),re=r.convert(V.type),Me=x(V.internalFormat,ve,re,V.colorSpace),Ue=Ae(g);if(U&&Ie(g)===!1)e.renderbufferStorageMultisample(e.RENDERBUFFER,Ue,Me,g.width,g.height);else if(Ie(g))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ue,Me,g.width,g.height);else e.renderbufferStorage(e.RENDERBUFFER,Me,g.width,g.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ze(w,g){if(g&&g.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,w),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(g.depthTexture);if(Z.__renderTarget=g,!Z.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0;Y(g.depthTexture,0);let Q=Z.__webglTexture,V=Ae(g);if(g.depthTexture.format===mr)if(Ie(g))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Q,0,V);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Q,0);else if(g.depthTexture.format===ms)if(Ie(g))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Q,0,V);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Q,0);else throw Error("Unknown depthTexture format")}function Be(w){let g=i.get(w),U=w.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==w.depthTexture){let Z=w.depthTexture;if(g.__depthDisposeCallback)g.__depthDisposeCallback();if(Z){let Q=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),g.__depthDisposeCallback=Q}g.__boundDepthTexture=Z}if(w.depthTexture&&!g.__autoAllocateDepthBuffer){if(U)throw Error("target.depthTexture not supported in Cube render targets");let Z=w.texture.mipmaps;if(Z&&Z.length>0)ze(g.__webglFramebuffer[0],w);else ze(g.__webglFramebuffer,w)}else if(U){g.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[Z]),g.__webglDepthbuffer[Z]===void 0)g.__webglDepthbuffer[Z]=e.createRenderbuffer(),Ce(g.__webglDepthbuffer[Z],w,!1);else{let Q=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,V=g.__webglDepthbuffer[Z];e.bindRenderbuffer(e.RENDERBUFFER,V),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,V)}}else{let Z=w.texture.mipmaps;if(Z&&Z.length>0)n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer);if(g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=e.createRenderbuffer(),Ce(g.__webglDepthbuffer,w,!1);else{let Q=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,V=g.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,V),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,V)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function M(w,g,U){let Z=i.get(w);if(g!==void 0)pe(Z.__webglFramebuffer,w,w.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(U!==void 0)Be(w)}function Ge(w){let g=w.texture,U=i.get(w),Z=i.get(g);w.addEventListener("dispose",I);let Q=w.textures,V=w.isWebGLCubeRenderTarget===!0,ve=Q.length>1;if(!ve){if(Z.__webglTexture===void 0)Z.__webglTexture=e.createTexture();Z.__version=g.version,a.memory.textures++}if(V){U.__webglFramebuffer=[];for(let re=0;re<6;re++)if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer[re]=[];for(let Me=0;Me<g.mipmaps.length;Me++)U.__webglFramebuffer[re][Me]=e.createFramebuffer()}else U.__webglFramebuffer[re]=e.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer=[];for(let re=0;re<g.mipmaps.length;re++)U.__webglFramebuffer[re]=e.createFramebuffer()}else U.__webglFramebuffer=e.createFramebuffer();if(ve)for(let re=0,Me=Q.length;re<Me;re++){let Ue=i.get(Q[re]);if(Ue.__webglTexture===void 0)Ue.__webglTexture=e.createTexture(),a.memory.textures++}if(w.samples>0&&Ie(w)===!1){U.__webglMultisampledFramebuffer=e.createFramebuffer(),U.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let re=0;re<Q.length;re++){let Me=Q[re];U.__webglColorRenderbuffer[re]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,U.__webglColorRenderbuffer[re]);let Ue=r.convert(Me.format,Me.colorSpace),se=r.convert(Me.type),ue=x(Me.internalFormat,Ue,se,Me.colorSpace,w.isXRRenderTarget===!0),Te=Ae(w);e.renderbufferStorageMultisample(e.RENDERBUFFER,Te,ue,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,U.__webglColorRenderbuffer[re])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),w.depthBuffer)U.__webglDepthRenderbuffer=e.createRenderbuffer(),Ce(U.__webglDepthRenderbuffer,w,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(V){n.bindTexture(e.TEXTURE_CUBE_MAP,Z.__webglTexture),oe(e.TEXTURE_CUBE_MAP,g);for(let re=0;re<6;re++)if(g.mipmaps&&g.mipmaps.length>0)for(let Me=0;Me<g.mipmaps.length;Me++)pe(U.__webglFramebuffer[re][Me],w,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+re,Me);else pe(U.__webglFramebuffer[re],w,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);if(f(g))p(e.TEXTURE_CUBE_MAP);n.unbindTexture()}else if(ve){for(let re=0,Me=Q.length;re<Me;re++){let Ue=Q[re],se=i.get(Ue),ue=e.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)ue=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(ue,se.__webglTexture),oe(ue,Ue),pe(U.__webglFramebuffer,w,Ue,e.COLOR_ATTACHMENT0+re,ue,0),f(Ue))p(ue)}n.unbindTexture()}else{let re=e.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)re=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(re,Z.__webglTexture),oe(re,g),g.mipmaps&&g.mipmaps.length>0)for(let Me=0;Me<g.mipmaps.length;Me++)pe(U.__webglFramebuffer[Me],w,g,e.COLOR_ATTACHMENT0,re,Me);else pe(U.__webglFramebuffer,w,g,e.COLOR_ATTACHMENT0,re,0);if(f(g))p(re);n.unbindTexture()}if(w.depthBuffer)Be(w)}function De(w){let g=w.textures;for(let U=0,Z=g.length;U<Z;U++){let Q=g[U];if(f(Q)){let V=k(w),ve=i.get(Q).__webglTexture;n.bindTexture(V,ve),p(V),n.unbindTexture()}}}let Le=[],me=[];function ot(w){if(w.samples>0){if(Ie(w)===!1){let{textures:g,width:U,height:Z}=w,Q=e.COLOR_BUFFER_BIT,V=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ve=i.get(w),re=g.length>1;if(re)for(let Ue=0;Ue<g.length;Ue++)n.bindFramebuffer(e.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ue,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ve.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ue,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);let Me=w.texture.mipmaps;if(Me&&Me.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Ue=0;Ue<g.length;Ue++){if(w.resolveDepthBuffer){if(w.depthBuffer)Q|=e.DEPTH_BUFFER_BIT;if(w.stencilBuffer&&w.resolveStencilBuffer)Q|=e.STENCIL_BUFFER_BIT}if(re){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ve.__webglColorRenderbuffer[Ue]);let se=i.get(g[Ue]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,se,0)}if(e.blitFramebuffer(0,0,U,Z,0,0,U,Z,Q,e.NEAREST),l===!0){if(Le.length=0,me.length=0,Le.push(e.COLOR_ATTACHMENT0+Ue),w.depthBuffer&&w.resolveDepthBuffer===!1)Le.push(V),me.push(V),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,me);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Le)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),re)for(let Ue=0;Ue<g.length;Ue++){n.bindFramebuffer(e.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ue,e.RENDERBUFFER,ve.__webglColorRenderbuffer[Ue]);let se=i.get(g[Ue]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ve.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ue,e.TEXTURE_2D,se,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let g=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[g])}}}function Ae(w){return Math.min(s.maxSamples,w.samples)}function Ie(w){let g=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Mt(w){let g=a.render.frame;if(c.get(w)!==g)c.set(w,g),w.update()}function xt(w,g){let{colorSpace:U,format:Z,type:Q}=w;if(w.isCompressedTexture===!0||w.isVideoTexture===!0)return g;if(U!==vs&&U!==ri)if(Ke.getTransfer(U)===rt){if(Z!==qt||Q!==Xn)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",U);return g}function ft(w){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement)h.width=w.naturalWidth||w.width,h.height=w.naturalHeight||w.height;else if(typeof VideoFrame<"u"&&w instanceof VideoFrame)h.width=w.displayWidth,h.height=w.displayHeight;else h.width=w.width,h.height=w.height;return h}this.allocateTextureUnit=X,this.resetTextureUnits=W,this.setTexture2D=Y,this.setTexture2DArray=G,this.setTexture3D=J,this.setTextureCube=E,this.rebindTextures=M,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Ie}function Kg(e,t){function n(i,s=ri){let r,a=Ke.getTransfer(s);if(i===Xn)return e.UNSIGNED_BYTE;if(i===ka)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Ra)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Eh)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Ah)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Mh)return e.BYTE;if(i===Th)return e.SHORT;if(i===fs)return e.UNSIGNED_SHORT;if(i===Aa)return e.INT;if(i===Hi)return e.UNSIGNED_INT;if(i===yn)return e.FLOAT;if(i===ps)return e.HALF_FLOAT;if(i===kh)return e.ALPHA;if(i===Rh)return e.RGB;if(i===qt)return e.RGBA;if(i===mr)return e.DEPTH_COMPONENT;if(i===ms)return e.DEPTH_STENCIL;if(i===Ch)return e.RED;if(i===Ca)return e.RED_INTEGER;if(i===Ih)return e.RG;if(i===Ia)return e.RG_INTEGER;if(i===Pa)return e.RGBA_INTEGER;if(i===gr||i===vr||i===_r||i===yr)if(a===rt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===za||i===Da||i===La||i===Ua)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Da)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===La)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ua)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Na||i===Fa||i===Oa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Na||i===Fa)return a===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Oa)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ba||i===Ha||i===Ga||i===Va||i===Wa||i===ja||i===Xa||i===Za||i===qa||i===Ka||i===Ya||i===Ja||i===$a||i===Qa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ba)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ha)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ga)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Va)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wa)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ja)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xa)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Za)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qa)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ka)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ya)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ja)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$a)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qa)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===eo||i===to||i===no)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===eo)return a===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===to)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===no)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===io||i===so||i===ro||i===ao)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===io)return r.COMPRESSED_RED_RGTC1_EXT;if(i===so)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ao)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Gi)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var Yg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jg=`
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

}`;class Ac{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Rr(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new bn({vertexShader:Yg,fragmentShader:Jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new ws(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kc extends Cn{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,h=null,c=null,d=null,u=null,m=null,y=typeof XRWebGLBinding<"u",_=new Ac,f={},p=t.getContextAttributes(),k=null,x=null,T=[],D=[],A=new Oe,I=null,H=new Ut;H.viewport=new dt;let S=new Ut;S.viewport=new dt;let b=[H,S],C=new zo,W=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let te=T[B];if(te===void 0)te=new Ss,T[B]=te;return te.getTargetRaySpace()},this.getControllerGrip=function(B){let te=T[B];if(te===void 0)te=new Ss,T[B]=te;return te.getGripSpace()},this.getHand=function(B){let te=T[B];if(te===void 0)te=new Ss,T[B]=te;return te.getHandSpace()};function N(B){let te=D.indexOf(B.inputSource);if(te===-1)return;let ee=T[te];if(ee!==void 0)ee.update(B.inputSource,B.frame,l||r),ee.dispatchEvent({type:B.type,data:B.inputSource})}function Y(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",G);for(let B=0;B<T.length;B++){let te=D[B];if(te===null)continue;D[B]=null,T[B].disconnect(te)}W=null,X=null,_.reset();for(let B in f)delete f[B];e.setRenderTarget(k),u=null,d=null,c=null,i=null,x=null,we.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){if(s=B,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){if(a=B,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(c===null&&y)c=new XRWebGLBinding(i,t);return c},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(B){if(i=B,i!==null){if(k=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",G),p.xrCompatible!==!0)await t.makeXRCompatible();if(I=e.getPixelRatio(),e.getSize(A),!(y&&("createProjectionLayer"in XRWebGLBinding.prototype))){let ee={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new In(u.framebufferWidth,u.framebufferHeight,{format:qt,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let ee=null,pe=null,Ce=null;if(p.depth)Ce=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=p.stencil?ms:mr,pe=p.stencil?Gi:Hi;let ze={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:s};c=this.getBinding(),d=c.createProjectionLayer(ze),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new In(d.textureWidth,d.textureHeight,{format:qt,type:Xn,depthTexture:new kr(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),we.setContext(i),we.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function G(B){for(let te=0;te<B.removed.length;te++){let ee=B.removed[te],pe=D.indexOf(ee);if(pe>=0)D[pe]=null,T[pe].disconnect(ee)}for(let te=0;te<B.added.length;te++){let ee=B.added[te],pe=D.indexOf(ee);if(pe===-1){for(let ze=0;ze<T.length;ze++)if(ze>=D.length){D.push(ee),pe=ze;break}else if(D[ze]===null){D[ze]=ee,pe=ze;break}if(pe===-1)break}let Ce=T[pe];if(Ce)Ce.connect(ee)}}let J=new L,E=new L;function j(B,te,ee){J.setFromMatrixPosition(te.matrixWorld),E.setFromMatrixPosition(ee.matrixWorld);let pe=J.distanceTo(E),Ce=te.projectionMatrix.elements,ze=ee.projectionMatrix.elements,Be=Ce[14]/(Ce[10]-1),M=Ce[14]/(Ce[10]+1),Ge=(Ce[9]+1)/Ce[5],De=(Ce[9]-1)/Ce[5],Le=(Ce[8]-1)/Ce[0],me=(ze[8]+1)/ze[0],ot=Be*Le,Ae=Be*me,Ie=pe/(-Le+me),Mt=Ie*-Le;if(te.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(Mt),B.translateZ(Ie),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),Ce[10]===-1)B.projectionMatrix.copy(te.projectionMatrix),B.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let xt=Be+Ie,ft=M+Ie,w=ot-Mt,g=Ae+(pe-Mt),U=Ge*M/ft*xt,Z=De*M/ft*xt;B.projectionMatrix.makePerspective(w,g,U,Z,xt,ft),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function q(B,te){if(te===null)B.matrixWorld.copy(B.matrix);else B.matrixWorld.multiplyMatrices(te.matrixWorld,B.matrix);B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(i===null)return;let{near:te,far:ee}=B;if(_.texture!==null){if(_.depthNear>0)te=_.depthNear;if(_.depthFar>0)ee=_.depthFar}if(C.near=S.near=H.near=te,C.far=S.far=H.far=ee,W!==C.near||X!==C.far)i.updateRenderState({depthNear:C.near,depthFar:C.far}),W=C.near,X=C.far;C.layers.mask=B.layers.mask|6,H.layers.mask=C.layers.mask&3,S.layers.mask=C.layers.mask&5;let pe=B.parent,Ce=C.cameras;q(C,pe);for(let ze=0;ze<Ce.length;ze++)q(Ce[ze],pe);if(Ce.length===2)j(C,H,S);else C.projectionMatrix.copy(H.projectionMatrix);he(B,C,pe)};function he(B,te,ee){if(ee===null)B.matrix.copy(te.matrixWorld);else B.matrix.copy(ee.matrixWorld),B.matrix.invert(),B.matrix.multiply(te.matrixWorld);if(B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(te.projectionMatrix),B.projectionMatrixInverse.copy(te.projectionMatrixInverse),B.isPerspectiveCamera)B.fov=zi*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1}this.getCamera=function(){return C},this.getFoveation=function(){if(d===null&&u===null)return;return o},this.setFoveation=function(B){if(o=B,d!==null)d.fixedFoveation=B;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=B},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(C)},this.getCameraTexture=function(B){return f[B]};let oe=null;function je(B,te){if(h=te.getViewerPose(l||r),m=te,h!==null){let ee=h.views;if(u!==null)e.setRenderTargetFramebuffer(x,u.framebuffer),e.setRenderTarget(x);let pe=!1;if(ee.length!==C.cameras.length)C.cameras.length=0,pe=!0;for(let M=0;M<ee.length;M++){let Ge=ee[M],De=null;if(u!==null)De=u.getViewport(Ge);else{let me=c.getViewSubImage(d,Ge);if(De=me.viewport,M===0)e.setRenderTargetTextures(x,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(x)}let Le=b[M];if(Le===void 0)Le=new Ut,Le.layers.enable(M),Le.viewport=new dt,b[M]=Le;if(Le.matrix.fromArray(Ge.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(Ge.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(De.x,De.y,De.width,De.height),M===0)C.matrix.copy(Le.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale);if(pe===!0)C.cameras.push(Le)}let Ce=i.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){c=n.getBinding();let M=c.getDepthInformation(ee[0]);if(M&&M.isValid&&M.texture)_.init(M,i.renderState)}if(Ce&&Ce.includes("camera-access")&&y){e.state.unbindTexture(),c=n.getBinding();for(let M=0;M<ee.length;M++){let Ge=ee[M].camera;if(Ge){let De=f[Ge];if(!De)De=new Rr,f[Ge]=De;let Le=c.getCameraImage(Ge);De.sourceTexture=Le}}}}for(let ee=0;ee<T.length;ee++){let pe=D[ee],Ce=T[ee];if(pe!==null&&Ce!==void 0)Ce.update(pe,te,l||r)}if(oe)oe(B,te);if(te.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:te});m=null}let we=new vc;we.setAnimationLoop(je),this.setAnimationLoop=function(B){oe=B},this.dispose=function(){}}}var di=new hn,$g=new st;function Qg(e,t){function n(f,p){if(f.matrixAutoUpdate===!0)f.updateMatrix();p.value.copy(f.matrix)}function i(f,p){if(p.color.getRGB(f.fogColor.value,vo(e)),p.isFog)f.fogNear.value=p.near,f.fogFar.value=p.far;else if(p.isFogExp2)f.fogDensity.value=p.density}function s(f,p,k,x,T){if(p.isMeshBasicMaterial)r(f,p);else if(p.isMeshLambertMaterial)r(f,p);else if(p.isMeshToonMaterial)r(f,p),d(f,p);else if(p.isMeshPhongMaterial)r(f,p),c(f,p);else if(p.isMeshStandardMaterial){if(r(f,p),u(f,p),p.isMeshPhysicalMaterial)m(f,p,T)}else if(p.isMeshMatcapMaterial)r(f,p),y(f,p);else if(p.isMeshDepthMaterial)r(f,p);else if(p.isMeshDistanceMaterial)r(f,p),_(f,p);else if(p.isMeshNormalMaterial)r(f,p);else if(p.isLineBasicMaterial){if(a(f,p),p.isLineDashedMaterial)o(f,p)}else if(p.isPointsMaterial)l(f,p,k,x);else if(p.isSpriteMaterial)h(f,p);else if(p.isShadowMaterial)f.color.value.copy(p.color),f.opacity.value=p.opacity;else if(p.isShaderMaterial)p.uniformsNeedUpdate=!1}function r(f,p){if(f.opacity.value=p.opacity,p.color)f.diffuse.value.copy(p.color);if(p.emissive)f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity);if(p.map)f.map.value=p.map,n(p.map,f.mapTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.bumpMap){if(f.bumpMap.value=p.bumpMap,n(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===Zt)f.bumpScale.value*=-1}if(p.normalMap){if(f.normalMap.value=p.normalMap,n(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===Zt)f.normalScale.value.negate()}if(p.displacementMap)f.displacementMap.value=p.displacementMap,n(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias;if(p.emissiveMap)f.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,f.emissiveMapTransform);if(p.specularMap)f.specularMap.value=p.specularMap,n(p.specularMap,f.specularMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest;let k=t.get(p),{envMap:x,envMapRotation:T}=k;if(x){if(f.envMap.value=x,di.copy(T),di.x*=-1,di.y*=-1,di.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1)di.y*=-1,di.z*=-1;f.envMapRotation.value.setFromMatrix4($g.makeRotationFromEuler(di)),f.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio}if(p.lightMap)f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,f.lightMapTransform);if(p.aoMap)f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,f.aoMapTransform)}function a(f,p){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map)f.map.value=p.map,n(p.map,f.mapTransform)}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,k,x){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*k,f.scale.value=x*0.5,p.map)f.map.value=p.map,n(p.map,f.uvTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest}function h(f,p){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map)f.map.value=p.map,n(p.map,f.mapTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest}function c(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,0.0001)}function d(f,p){if(p.gradientMap)f.gradientMap.value=p.gradientMap}function u(f,p){if(f.metalness.value=p.metalness,p.metalnessMap)f.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,f.metalnessMapTransform);if(f.roughness.value=p.roughness,p.roughnessMap)f.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,f.roughnessMapTransform);if(p.envMap)f.envMapIntensity.value=p.envMapIntensity}function m(f,p,k){if(f.ior.value=p.ior,p.sheen>0){if(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap)f.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,f.sheenColorMapTransform);if(p.sheenRoughnessMap)f.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,f.sheenRoughnessMapTransform)}if(p.clearcoat>0){if(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap)f.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,f.clearcoatMapTransform);if(p.clearcoatRoughnessMap)f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform);if(p.clearcoatNormalMap){if(f.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Zt)f.clearcoatNormalScale.value.negate()}}if(p.dispersion>0)f.dispersion.value=p.dispersion;if(p.iridescence>0){if(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap)f.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,f.iridescenceMapTransform);if(p.iridescenceThicknessMap)f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform)}if(p.transmission>0){if(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=k.texture,f.transmissionSamplerSize.value.set(k.width,k.height),p.transmissionMap)f.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,f.transmissionMapTransform);if(f.thickness.value=p.thickness,p.thicknessMap)f.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,f.thicknessMapTransform);f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)}if(p.anisotropy>0){if(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap)f.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,f.anisotropyMapTransform)}if(f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap)f.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,f.specularColorMapTransform);if(p.specularIntensityMap)f.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,f.specularIntensityMapTransform)}function y(f,p){if(p.matcap)f.matcap.value=p.matcap}function _(f,p){let k=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(k.matrixWorld),f.nearDistance.value=k.shadow.camera.near,f.farDistance.value=k.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ev(e,t,n,i){let s={},r={},a=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(k,x){let T=x.program;i.uniformBlockBinding(k,T)}function h(k,x){let T=s[k.id];if(T===void 0)y(k),T=c(k),s[k.id]=T,k.addEventListener("dispose",f);let D=x.program;i.updateUBOMapping(k,D);let A=t.render.frame;if(r[k.id]!==A)u(k),r[k.id]=A}function c(k){let x=d();k.__bindingPointIndex=x;let T=e.createBuffer(),{__size:D,usage:A}=k;return e.bindBuffer(e.UNIFORM_BUFFER,T),e.bufferData(e.UNIFORM_BUFFER,D,A),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,x,T),T}function d(){for(let k=0;k<o;k++)if(a.indexOf(k)===-1)return a.push(k),k;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(k){let x=s[k.id],{uniforms:T,__cache:D}=k;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let A=0,I=T.length;A<I;A++){let H=Array.isArray(T[A])?T[A]:[T[A]];for(let S=0,b=H.length;S<b;S++){let C=H[S];if(m(C,A,S,D)===!0){let W=C.__offset,X=Array.isArray(C.value)?C.value:[C.value],N=0;for(let Y=0;Y<X.length;Y++){let G=X[Y],J=_(G);if(typeof G==="number"||typeof G==="boolean")C.__data[0]=G,e.bufferSubData(e.UNIFORM_BUFFER,W+N,C.__data);else if(G.isMatrix3)C.__data[0]=G.elements[0],C.__data[1]=G.elements[1],C.__data[2]=G.elements[2],C.__data[3]=0,C.__data[4]=G.elements[3],C.__data[5]=G.elements[4],C.__data[6]=G.elements[5],C.__data[7]=0,C.__data[8]=G.elements[6],C.__data[9]=G.elements[7],C.__data[10]=G.elements[8],C.__data[11]=0;else G.toArray(C.__data,N),N+=J.storage/Float32Array.BYTES_PER_ELEMENT}e.bufferSubData(e.UNIFORM_BUFFER,W,C.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(k,x,T,D){let A=k.value,I=x+"_"+T;if(D[I]===void 0){if(typeof A==="number"||typeof A==="boolean")D[I]=A;else D[I]=A.clone();return!0}else{let H=D[I];if(typeof A==="number"||typeof A==="boolean"){if(H!==A)return D[I]=A,!0}else if(H.equals(A)===!1)return H.copy(A),!0}return!1}function y(k){let x=k.uniforms,T=0,D=16;for(let I=0,H=x.length;I<H;I++){let S=Array.isArray(x[I])?x[I]:[x[I]];for(let b=0,C=S.length;b<C;b++){let W=S[b],X=Array.isArray(W.value)?W.value:[W.value];for(let N=0,Y=X.length;N<Y;N++){let G=X[N],J=_(G),E=T%D,j=E%J.boundary,q=E+j;if(T+=j,q!==0&&D-q<J.storage)T+=D-q;W.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=T,T+=J.storage}}}let A=T%D;if(A>0)T+=D-A;return k.__size=T,k.__cache={},this}function _(k){let x={boundary:0,storage:0};if(typeof k==="number"||typeof k==="boolean")x.boundary=4,x.storage=4;else if(k.isVector2)x.boundary=8,x.storage=8;else if(k.isVector3||k.isColor)x.boundary=16,x.storage=12;else if(k.isVector4)x.boundary=16,x.storage=16;else if(k.isMatrix3)x.boundary=48,x.storage=48;else if(k.isMatrix4)x.boundary=64,x.storage=64;else if(k.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",k);return x}function f(k){let x=k.target;x.removeEventListener("dispose",f);let T=a.indexOf(x.__bindingPointIndex);a.splice(T,1),e.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let k in s)e.deleteBuffer(s[k]);a=[],s={},r={}}return{bind:l,update:h,dispose:p}}class jo{constructor(e={}){let{canvas:t=Gh(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;let m=new Uint32Array(4),y=new Int32Array(4),_=null,f=null,p=[],k=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,T=!1;this._outputColorSpace=gs;let D=0,A=0,I=null,H=-1,S=null,b=new dt,C=new dt,W=null,X=new qe(0),N=0,{width:Y,height:G}=t,J=1,E=null,j=null,q=new dt(0,0,Y,G),he=new dt(0,0,Y,G),oe=!1,je=new Ar,we=!1,B=!1,te=new st,ee=new L,pe=new dt,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function Be(){return I===null?J:1}let M=n;function Ge(v,P){return t.getContext(v,P)}try{let v={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Hl}`);if(t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",ae,!1),t.addEventListener("webglcontextcreationerror",_e,!1),M===null){if(M=Ge("webgl2",v),M===null)if(Ge("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let De,Le,me,ot,Ae,Ie,Mt,xt,ft,w,g,U,Z,Q,V,ve,re,Me,Ue,se,ue,Te,Ee,fe;function We(){if(De=new _m(M),De.init(),Te=new Kg(M,De),Le=new dm(M,De,e,Te),me=new Zg(M,De),Le.reversedDepthBuffer&&d)me.buffers.depth.setReversed(!0);ot=new xm(M),Ae=new Dg,Ie=new qg(M,De,me,Ae,Le,Te,ot),Mt=new fm(x),xt=new vm(x),ft=new Eu(M),Ee=new hm(M,ft),w=new ym(M,ft,ot,Ee),g=new wm(M,w,ft,ot),Ue=new Sm(M,Le,Ie),ve=new um(Ae),U=new zg(x,Mt,xt,De,Le,Ee,ve),Z=new Qg(x,Ae),Q=new Ug,V=new Gg(De),Me=new lm(x,Mt,xt,me,g,u,o),re=new jg(x,g,Le),fe=new ev(M,ot,Le,me),se=new cm(M,De,ot),ue=new bm(M,De,ot),ot.programs=U.programs,x.capabilities=Le,x.extensions=De,x.properties=Ae,x.renderLists=Q,x.shadowMap=re,x.state=me,x.info=ot}We();let R=new kc(x,M);this.xr=R,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let v=De.get("WEBGL_lose_context");if(v)v.loseContext()},this.forceContextRestore=function(){let v=De.get("WEBGL_lose_context");if(v)v.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(v){if(v===void 0)return;J=v,this.setSize(Y,G,!1)},this.getSize=function(v){return v.set(Y,G)},this.setSize=function(v,P,F=!0){if(R.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(Y=v,G=P,t.width=Math.floor(v*J),t.height=Math.floor(P*J),F===!0)t.style.width=v+"px",t.style.height=P+"px";this.setViewport(0,0,v,P)},this.getDrawingBufferSize=function(v){return v.set(Y*J,G*J).floor()},this.setDrawingBufferSize=function(v,P,F){Y=v,G=P,J=F,t.width=Math.floor(v*F),t.height=Math.floor(P*F),this.setViewport(0,0,v,P)},this.getCurrentViewport=function(v){return v.copy(b)},this.getViewport=function(v){return v.copy(q)},this.setViewport=function(v,P,F,O){if(v.isVector4)q.set(v.x,v.y,v.z,v.w);else q.set(v,P,F,O);me.viewport(b.copy(q).multiplyScalar(J).round())},this.getScissor=function(v){return v.copy(he)},this.setScissor=function(v,P,F,O){if(v.isVector4)he.set(v.x,v.y,v.z,v.w);else he.set(v,P,F,O);me.scissor(C.copy(he).multiplyScalar(J).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(v){me.setScissorTest(oe=v)},this.setOpaqueSort=function(v){E=v},this.setTransparentSort=function(v){j=v},this.getClearColor=function(v){return v.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(v=!0,P=!0,F=!0){let O=0;if(v){let z=!1;if(I!==null){let ie=I.texture.format;z=ie===Pa||ie===Ia||ie===Ca}if(z){let ie=I.texture.type,de=ie===Xn||ie===Hi||ie===fs||ie===Gi||ie===ka||ie===Ra,ye=Me.getClearColor(),ge=Me.getClearAlpha(),{r:Pe,g:Ne,b:ke}=ye;if(de)m[0]=Pe,m[1]=Ne,m[2]=ke,m[3]=ge,M.clearBufferuiv(M.COLOR,0,m);else y[0]=Pe,y[1]=Ne,y[2]=ke,y[3]=ge,M.clearBufferiv(M.COLOR,0,y)}else O|=M.COLOR_BUFFER_BIT}if(P)O|=M.DEPTH_BUFFER_BIT;if(F)O|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);M.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",ae,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Me.dispose(),Q.dispose(),V.dispose(),Ae.dispose(),Mt.dispose(),xt.dispose(),g.dispose(),Ee.dispose(),fe.dispose(),U.dispose(),R.dispose(),R.removeEventListener("sessionstart",pn),R.removeEventListener("sessionend",mn),Jn.stop()};function ce(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ae(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let v=ot.autoReset,P=re.enabled,F=re.autoUpdate,O=re.needsUpdate,z=re.type;We(),ot.autoReset=v,re.enabled=P,re.autoUpdate=F,re.needsUpdate=O,re.type=z}function _e(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function ne(v){let P=v.target;P.removeEventListener("dispose",ne),K(P)}function K(v){be(v),Ae.remove(v)}function be(v){let P=Ae.get(v).programs;if(P!==void 0){if(P.forEach(function(F){U.releaseProgram(F)}),v.isShaderMaterial)U.releaseShaderCache(v)}}this.renderBufferDirect=function(v,P,F,O,z,ie){if(P===null)P=Ce;let de=z.isMesh&&z.matrixWorld.determinant()<0,ye=Ad(v,P,F,O,z);me.setMaterial(O,de);let ge=F.index,Pe=1;if(O.wireframe===!0){if(ge=w.getWireframeAttribute(F),ge===void 0)return;Pe=2}let Ne=F.drawRange,ke=F.attributes.position,Ze=Ne.start*Pe,et=(Ne.start+Ne.count)*Pe;if(ie!==null)Ze=Math.max(Ze,ie.start*Pe),et=Math.min(et,(ie.start+ie.count)*Pe);if(ge!==null)Ze=Math.max(Ze,0),et=Math.min(et,ge.count);else if(ke!==void 0&&ke!==null)Ze=Math.max(Ze,0),et=Math.min(et,ke.count);let ct=et-Ze;if(ct<0||ct===1/0)return;Ee.setup(z,O,ye,F,ge);let at,it=se;if(ge!==null)at=ft.get(ge),it=ue,it.setIndex(at);if(z.isMesh)if(O.wireframe===!0)me.setLineWidth(O.wireframeLinewidth*Be()),it.setMode(M.LINES);else it.setMode(M.TRIANGLES);else if(z.isLine){let Re=O.linewidth;if(Re===void 0)Re=1;if(me.setLineWidth(Re*Be()),z.isLineSegments)it.setMode(M.LINES);else if(z.isLineLoop)it.setMode(M.LINE_LOOP);else it.setMode(M.LINE_STRIP)}else if(z.isPoints)it.setMode(M.POINTS);else if(z.isSprite)it.setMode(M.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Li("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),it.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(!De.get("WEBGL_multi_draw")){let{_multiDrawStarts:Re,_multiDrawCounts:lt,_multiDrawCount:Ye}=z,Vt=ge?ft.get(ge).bytesPerElement:1,vi=Ae.get(O).currentProgram.getUniforms();for(let Wt=0;Wt<Ye;Wt++)vi.setValue(M,"_gl_DrawID",Wt),it.render(Re[Wt]/Vt,lt[Wt])}else it.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else if(z.isInstancedMesh)it.renderInstances(Ze,ct,z.count);else if(F.isInstancedBufferGeometry){let Re=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,lt=Math.min(F.instanceCount,Re);it.renderInstances(Ze,ct,lt)}else it.render(Ze,ct)};function Fe(v,P,F){if(v.transparent===!0&&v.side===Ft&&v.forceSinglePass===!1)v.side=Zt,v.needsUpdate=!0,Bs(v,P,F),v.side=ii,v.needsUpdate=!0,Bs(v,P,F),v.side=Ft;else Bs(v,P,F)}this.compile=function(v,P,F=null){if(F===null)F=v;if(f=V.get(F),f.init(P),k.push(f),F.traverseVisible(function(z){if(z.isLight&&z.layers.test(P.layers)){if(f.pushLight(z),z.castShadow)f.pushShadow(z)}}),v!==F)v.traverseVisible(function(z){if(z.isLight&&z.layers.test(P.layers)){if(f.pushLight(z),z.castShadow)f.pushShadow(z)}});f.setupLights();let O=new Set;return v.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ie=z.material;if(ie)if(Array.isArray(ie))for(let de=0;de<ie.length;de++){let ye=ie[de];Fe(ye,F,z),O.add(ye)}else Fe(ie,F,z),O.add(ie)}),f=k.pop(),O},this.compileAsync=function(v,P,F=null){let O=this.compile(v,P,F);return new Promise((z)=>{function ie(){if(O.forEach(function(de){if(Ae.get(de).currentProgram.isReady())O.delete(de)}),O.size===0){z(v);return}setTimeout(ie,10)}if(De.get("KHR_parallel_shader_compile")!==null)ie();else setTimeout(ie,10)})};let nt=null;function Qe(v){if(nt)nt(v)}function pn(){Jn.stop()}function mn(){Jn.start()}let Jn=new vc;if(Jn.setAnimationLoop(Qe),typeof self<"u")Jn.setContext(self);this.setAnimationLoop=function(v){nt=v,R.setAnimationLoop(v),v===null?Jn.stop():Jn.start()},R.addEventListener("sessionstart",pn),R.addEventListener("sessionend",mn),this.render=function(v,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(v.matrixWorldAutoUpdate===!0)v.updateMatrixWorld();if(P.parent===null&&P.matrixWorldAutoUpdate===!0)P.updateMatrixWorld();if(R.enabled===!0&&R.isPresenting===!0){if(R.cameraAutoUpdate===!0)R.updateCamera(P);P=R.getCamera()}if(v.isScene===!0)v.onBeforeRender(x,v,P,I);if(f=V.get(v,k.length),f.init(P),k.push(f),te.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),je.setFromProjectionMatrix(te,co,P.reversedDepth),B=this.localClippingEnabled,we=ve.init(this.clippingPlanes,B),_=Q.get(v,p.length),_.init(),p.push(_),R.enabled===!0&&R.isPresenting===!0){let ie=x.xr.getDepthSensingMesh();if(ie!==null)$r(ie,P,-1/0,x.sortObjects)}if($r(v,P,0,x.sortObjects),_.finish(),x.sortObjects===!0)_.sort(E,j);if(ze=R.enabled===!1||R.isPresenting===!1||R.hasDepthSensing()===!1,ze)Me.addToRenderList(_,v);if(this.info.render.frame++,we===!0)ve.beginShadows();let F=f.state.shadowsArray;if(re.render(F,v,P),we===!0)ve.endShadows();if(this.info.autoReset===!0)this.info.reset();let O=_.opaque,z=_.transmissive;if(f.setupLights(),P.isArrayCamera){let ie=P.cameras;if(z.length>0)for(let de=0,ye=ie.length;de<ye;de++){let ge=ie[de];vl(O,z,v,ge)}if(ze)Me.render(v);for(let de=0,ye=ie.length;de<ye;de++){let ge=ie[de];gl(_,v,ge,ge.viewport)}}else{if(z.length>0)vl(O,z,v,P);if(ze)Me.render(v);gl(_,v,P)}if(I!==null&&A===0)Ie.updateMultisampleRenderTarget(I),Ie.updateRenderTargetMipmap(I);if(v.isScene===!0)v.onAfterRender(x,v,P);if(Ee.resetDefaultState(),H=-1,S=null,k.pop(),k.length>0){if(f=k[k.length-1],we===!0)ve.setGlobalState(x.clippingPlanes,f.state.camera)}else f=null;if(p.pop(),p.length>0)_=p[p.length-1];else _=null};function $r(v,P,F,O){if(v.visible===!1)return;if(v.layers.test(P.layers)){if(v.isGroup)F=v.renderOrder;else if(v.isLOD){if(v.autoUpdate===!0)v.update(P)}else if(v.isLight){if(f.pushLight(v),v.castShadow)f.pushShadow(v)}else if(v.isSprite){if(!v.frustumCulled||je.intersectsSprite(v)){if(O)pe.setFromMatrixPosition(v.matrixWorld).applyMatrix4(te);let de=g.update(v),ye=v.material;if(ye.visible)_.push(v,de,ye,F,pe.z,null)}}else if(v.isMesh||v.isLine||v.isPoints){if(!v.frustumCulled||je.intersectsObject(v)){let de=g.update(v),ye=v.material;if(O){if(v.boundingSphere!==void 0){if(v.boundingSphere===null)v.computeBoundingSphere();pe.copy(v.boundingSphere.center)}else{if(de.boundingSphere===null)de.computeBoundingSphere();pe.copy(de.boundingSphere.center)}pe.applyMatrix4(v.matrixWorld).applyMatrix4(te)}if(Array.isArray(ye)){let ge=de.groups;for(let Pe=0,Ne=ge.length;Pe<Ne;Pe++){let ke=ge[Pe],Ze=ye[ke.materialIndex];if(Ze&&Ze.visible)_.push(v,de,Ze,F,pe.z,ke)}}else if(ye.visible)_.push(v,de,ye,F,pe.z,null)}}}let ie=v.children;for(let de=0,ye=ie.length;de<ye;de++)$r(ie[de],P,F,O)}function gl(v,P,F,O){let{opaque:z,transmissive:ie,transparent:de}=v;if(f.setupLightsView(F),we===!0)ve.setGlobalState(x.clippingPlanes,F);if(O)me.viewport(b.copy(O));if(z.length>0)Os(z,P,F);if(ie.length>0)Os(ie,P,F);if(de.length>0)Os(de,P,F);me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function vl(v,P,F,O){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;if(f.state.transmissionRenderTarget[O.id]===void 0)f.state.transmissionRenderTarget[O.id]=new In(1,1,{generateMipmaps:!0,type:De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float")?ps:Xn,minFilter:Bi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace});let ie=f.state.transmissionRenderTarget[O.id],de=O.viewport||b;ie.setSize(de.z*x.transmissionResolutionScale,de.w*x.transmissionResolutionScale);let ye=x.getRenderTarget(),ge=x.getActiveCubeFace(),Pe=x.getActiveMipmapLevel();if(x.setRenderTarget(ie),x.getClearColor(X),N=x.getClearAlpha(),N<1)x.setClearColor(16777215,0.5);if(x.clear(),ze)Me.render(F);let Ne=x.toneMapping;x.toneMapping=cn;let ke=O.viewport;if(O.viewport!==void 0)O.viewport=void 0;if(f.setupLightsView(O),we===!0)ve.setGlobalState(x.clippingPlanes,O);if(Os(v,F,O),Ie.updateMultisampleRenderTarget(ie),Ie.updateRenderTargetMipmap(ie),De.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let et=0,ct=P.length;et<ct;et++){let at=P[et],{object:it,geometry:Re,material:lt,group:Ye}=at;if(lt.side===Ft&&it.layers.test(O.layers)){let Vt=lt.side;lt.side=Zt,lt.needsUpdate=!0,_l(it,F,O,Re,lt,Ye),lt.side=Vt,lt.needsUpdate=!0,Ze=!0}}if(Ze===!0)Ie.updateMultisampleRenderTarget(ie),Ie.updateRenderTargetMipmap(ie)}if(x.setRenderTarget(ye,ge,Pe),x.setClearColor(X,N),ke!==void 0)O.viewport=ke;x.toneMapping=Ne}function Os(v,P,F){let O=P.isScene===!0?P.overrideMaterial:null;for(let z=0,ie=v.length;z<ie;z++){let de=v[z],{object:ye,geometry:ge,group:Pe,material:Ne}=de;if(Ne.allowOverride===!0&&O!==null)Ne=O;if(ye.layers.test(F.layers))_l(ye,P,F,ge,Ne,Pe)}}function _l(v,P,F,O,z,ie){if(v.onBeforeRender(x,P,F,O,z,ie),v.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),z.onBeforeRender(x,P,F,O,v,ie),z.transparent===!0&&z.side===Ft&&z.forceSinglePass===!1)z.side=Zt,z.needsUpdate=!0,x.renderBufferDirect(F,P,O,z,v,ie),z.side=ii,z.needsUpdate=!0,x.renderBufferDirect(F,P,O,z,v,ie),z.side=Ft;else x.renderBufferDirect(F,P,O,z,v,ie);v.onAfterRender(x,P,F,O,z,ie)}function Bs(v,P,F){if(P.isScene!==!0)P=Ce;let O=Ae.get(v),z=f.state.lights,ie=f.state.shadowsArray,de=z.state.version,ye=U.getParameters(v,z.state,ie,P,F),ge=U.getProgramCacheKey(ye),Pe=O.programs;if(O.environment=v.isMeshStandardMaterial?P.environment:null,O.fog=P.fog,O.envMap=(v.isMeshStandardMaterial?xt:Mt).get(v.envMap||O.environment),O.envMapRotation=O.environment!==null&&v.envMap===null?P.environmentRotation:v.envMapRotation,Pe===void 0)v.addEventListener("dispose",ne),Pe=new Map,O.programs=Pe;let Ne=Pe.get(ge);if(Ne!==void 0){if(O.currentProgram===Ne&&O.lightsStateVersion===de)return bl(v,ye),Ne}else ye.uniforms=U.getUniforms(v),v.onBeforeCompile(ye,x),Ne=U.acquireProgram(ye,ge),Pe.set(ge,Ne),O.uniforms=ye.uniforms;let ke=O.uniforms;if(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)ke.clippingPlanes=ve.uniform;if(bl(v,ye),O.needsLights=Rd(v),O.lightsStateVersion=de,O.needsLights)ke.ambientLightColor.value=z.state.ambient,ke.lightProbe.value=z.state.probe,ke.directionalLights.value=z.state.directional,ke.directionalLightShadows.value=z.state.directionalShadow,ke.spotLights.value=z.state.spot,ke.spotLightShadows.value=z.state.spotShadow,ke.rectAreaLights.value=z.state.rectArea,ke.ltc_1.value=z.state.rectAreaLTC1,ke.ltc_2.value=z.state.rectAreaLTC2,ke.pointLights.value=z.state.point,ke.pointLightShadows.value=z.state.pointShadow,ke.hemisphereLights.value=z.state.hemi,ke.directionalShadowMap.value=z.state.directionalShadowMap,ke.directionalShadowMatrix.value=z.state.directionalShadowMatrix,ke.spotShadowMap.value=z.state.spotShadowMap,ke.spotLightMatrix.value=z.state.spotLightMatrix,ke.spotLightMap.value=z.state.spotLightMap,ke.pointShadowMap.value=z.state.pointShadowMap,ke.pointShadowMatrix.value=z.state.pointShadowMatrix;return O.currentProgram=Ne,O.uniformsList=null,Ne}function yl(v){if(v.uniformsList===null){let P=v.currentProgram.getUniforms();v.uniformsList=Rs.seqWithValue(P.seq,v.uniforms)}return v.uniformsList}function bl(v,P){let F=Ae.get(v);F.outputColorSpace=P.outputColorSpace,F.batching=P.batching,F.batchingColor=P.batchingColor,F.instancing=P.instancing,F.instancingColor=P.instancingColor,F.instancingMorph=P.instancingMorph,F.skinning=P.skinning,F.morphTargets=P.morphTargets,F.morphNormals=P.morphNormals,F.morphColors=P.morphColors,F.morphTargetsCount=P.morphTargetsCount,F.numClippingPlanes=P.numClippingPlanes,F.numIntersection=P.numClipIntersection,F.vertexAlphas=P.vertexAlphas,F.vertexTangents=P.vertexTangents,F.toneMapping=P.toneMapping}function Ad(v,P,F,O,z){if(P.isScene!==!0)P=Ce;Ie.resetTextureUnits();let ie=P.fog,de=O.isMeshStandardMaterial?P.environment:null,ye=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:vs,ge=(O.isMeshStandardMaterial?xt:Mt).get(O.envMap||de),Pe=O.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Ne=!!F.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),ke=!!F.morphAttributes.position,Ze=!!F.morphAttributes.normal,et=!!F.morphAttributes.color,ct=cn;if(O.toneMapped){if(I===null||I.isXRRenderTarget===!0)ct=x.toneMapping}let at=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,it=at!==void 0?at.length:0,Re=Ae.get(O),lt=f.state.lights;if(we===!0){if(B===!0||v!==S){let Dt=v===S&&O.id===H;ve.setState(O,v,Dt)}}let Ye=!1;if(O.version===Re.__version){if(Re.needsLights&&Re.lightsStateVersion!==lt.state.version)Ye=!0;else if(Re.outputColorSpace!==ye)Ye=!0;else if(z.isBatchedMesh&&Re.batching===!1)Ye=!0;else if(!z.isBatchedMesh&&Re.batching===!0)Ye=!0;else if(z.isBatchedMesh&&Re.batchingColor===!0&&z.colorTexture===null)Ye=!0;else if(z.isBatchedMesh&&Re.batchingColor===!1&&z.colorTexture!==null)Ye=!0;else if(z.isInstancedMesh&&Re.instancing===!1)Ye=!0;else if(!z.isInstancedMesh&&Re.instancing===!0)Ye=!0;else if(z.isSkinnedMesh&&Re.skinning===!1)Ye=!0;else if(!z.isSkinnedMesh&&Re.skinning===!0)Ye=!0;else if(z.isInstancedMesh&&Re.instancingColor===!0&&z.instanceColor===null)Ye=!0;else if(z.isInstancedMesh&&Re.instancingColor===!1&&z.instanceColor!==null)Ye=!0;else if(z.isInstancedMesh&&Re.instancingMorph===!0&&z.morphTexture===null)Ye=!0;else if(z.isInstancedMesh&&Re.instancingMorph===!1&&z.morphTexture!==null)Ye=!0;else if(Re.envMap!==ge)Ye=!0;else if(O.fog===!0&&Re.fog!==ie)Ye=!0;else if(Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==ve.numPlanes||Re.numIntersection!==ve.numIntersection))Ye=!0;else if(Re.vertexAlphas!==Pe)Ye=!0;else if(Re.vertexTangents!==Ne)Ye=!0;else if(Re.morphTargets!==ke)Ye=!0;else if(Re.morphNormals!==Ze)Ye=!0;else if(Re.morphColors!==et)Ye=!0;else if(Re.toneMapping!==ct)Ye=!0;else if(Re.morphTargetsCount!==it)Ye=!0}else Ye=!0,Re.__version=O.version;let Vt=Re.currentProgram;if(Ye===!0)Vt=Bs(O,P,z);let vi=!1,Wt=!1,ts=!1,ht=Vt.getUniforms(),Jt=Re.uniforms;if(me.useProgram(Vt.program))vi=!0,Wt=!0,ts=!0;if(O.id!==H)H=O.id,Wt=!0;if(vi||S!==v){if(me.buffers.depth.getReversed()&&v.reversedDepth!==!0)v._reversedDepth=!0,v.updateProjectionMatrix();ht.setValue(M,"projectionMatrix",v.projectionMatrix),ht.setValue(M,"viewMatrix",v.matrixWorldInverse);let Bt=ht.map.cameraPosition;if(Bt!==void 0)Bt.setValue(M,ee.setFromMatrixPosition(v.matrixWorld));if(Le.logarithmicDepthBuffer)ht.setValue(M,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2));if(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)ht.setValue(M,"isOrthographic",v.isOrthographicCamera===!0);if(S!==v)S=v,Wt=!0,ts=!0}if(z.isSkinnedMesh){ht.setOptional(M,z,"bindMatrix"),ht.setOptional(M,z,"bindMatrixInverse");let Dt=z.skeleton;if(Dt){if(Dt.boneTexture===null)Dt.computeBoneTexture();ht.setValue(M,"boneTexture",Dt.boneTexture,Ie)}}if(z.isBatchedMesh){if(ht.setOptional(M,z,"batchingTexture"),ht.setValue(M,"batchingTexture",z._matricesTexture,Ie),ht.setOptional(M,z,"batchingIdTexture"),ht.setValue(M,"batchingIdTexture",z._indirectTexture,Ie),ht.setOptional(M,z,"batchingColorTexture"),z._colorsTexture!==null)ht.setValue(M,"batchingColorTexture",z._colorsTexture,Ie)}let $t=F.morphAttributes;if($t.position!==void 0||$t.normal!==void 0||$t.color!==void 0)Ue.update(z,F,Vt);if(Wt||Re.receiveShadow!==z.receiveShadow)Re.receiveShadow=z.receiveShadow,ht.setValue(M,"receiveShadow",z.receiveShadow);if(O.isMeshGouraudMaterial&&O.envMap!==null)Jt.envMap.value=ge,Jt.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1;if(O.isMeshStandardMaterial&&O.envMap===null&&P.environment!==null)Jt.envMapIntensity.value=P.environmentIntensity;if(Wt){if(ht.setValue(M,"toneMappingExposure",x.toneMappingExposure),Re.needsLights)kd(Jt,ts);if(ie&&O.fog===!0)Z.refreshFogUniforms(Jt,ie);Z.refreshMaterialUniforms(Jt,O,J,G,f.state.transmissionRenderTarget[v.id]),Rs.upload(M,yl(Re),Jt,Ie)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0)Rs.upload(M,yl(Re),Jt,Ie),O.uniformsNeedUpdate=!1;if(O.isSpriteMaterial)ht.setValue(M,"center",z.center);if(ht.setValue(M,"modelViewMatrix",z.modelViewMatrix),ht.setValue(M,"normalMatrix",z.normalMatrix),ht.setValue(M,"modelMatrix",z.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){let Dt=O.uniformsGroups;for(let Bt=0,Qr=Dt.length;Bt<Qr;Bt++){let $n=Dt[Bt];fe.update($n,Vt),fe.bind($n,Vt)}}return Vt}function kd(v,P){v.ambientLightColor.needsUpdate=P,v.lightProbe.needsUpdate=P,v.directionalLights.needsUpdate=P,v.directionalLightShadows.needsUpdate=P,v.pointLights.needsUpdate=P,v.pointLightShadows.needsUpdate=P,v.spotLights.needsUpdate=P,v.spotLightShadows.needsUpdate=P,v.rectAreaLights.needsUpdate=P,v.hemisphereLights.needsUpdate=P}function Rd(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(v,P,F){let O=Ae.get(v);if(O.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1)O.__useRenderToTexture=!1;Ae.get(v.texture).__webglTexture=P,Ae.get(v.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:F,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,P){let F=Ae.get(v);F.__webglFramebuffer=P,F.__useDefaultFramebuffer=P===void 0};let Cd=M.createFramebuffer();this.setRenderTarget=function(v,P=0,F=0){I=v,D=P,A=F;let O=!0,z=null,ie=!1,de=!1;if(v){let ge=Ae.get(v);if(ge.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(M.FRAMEBUFFER,null),O=!1;else if(ge.__webglFramebuffer===void 0)Ie.setupRenderTarget(v);else if(ge.__hasExternalTextures)Ie.rebindTextures(v,Ae.get(v.texture).__webglTexture,Ae.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let ke=v.depthTexture;if(ge.__boundDepthTexture!==ke){if(ke!==null&&Ae.has(ke)&&(v.width!==ke.image.width||v.height!==ke.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(v)}}let Pe=v.texture;if(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)de=!0;let Ne=Ae.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget){if(Array.isArray(Ne[P]))z=Ne[P][F];else z=Ne[P];ie=!0}else if(v.samples>0&&Ie.useMultisampledRTT(v)===!1)z=Ae.get(v).__webglMultisampledFramebuffer;else if(Array.isArray(Ne))z=Ne[F];else z=Ne;b.copy(v.viewport),C.copy(v.scissor),W=v.scissorTest}else b.copy(q).multiplyScalar(J).floor(),C.copy(he).multiplyScalar(J).floor(),W=oe;if(F!==0)z=Cd;if(me.bindFramebuffer(M.FRAMEBUFFER,z)&&O)me.drawBuffers(v,z);if(me.viewport(b),me.scissor(C),me.setScissorTest(W),ie){let ge=Ae.get(v.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+P,ge.__webglTexture,F)}else if(de){let ge=P;for(let Pe=0;Pe<v.textures.length;Pe++){let Ne=Ae.get(v.textures[Pe]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+Pe,Ne.__webglTexture,F,ge)}}else if(v!==null&&F!==0){let ge=Ae.get(v.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,ge.__webglTexture,F)}H=-1},this.readRenderTargetPixels=function(v,P,F,O,z,ie,de,ye=0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Ae.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&de!==void 0)ge=ge[de];if(ge){me.bindFramebuffer(M.FRAMEBUFFER,ge);try{let Pe=v.textures[ye],{format:Ne,type:ke}=Pe;if(!Le.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(P>=0&&P<=v.width-O&&(F>=0&&F<=v.height-z)){if(v.textures.length>1)M.readBuffer(M.COLOR_ATTACHMENT0+ye);M.readPixels(P,F,O,z,Te.convert(Ne),Te.convert(ke),ie)}}finally{let Pe=I!==null?Ae.get(I).__webglFramebuffer:null;me.bindFramebuffer(M.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(v,P,F,O,z,ie,de,ye=0){if(!(v&&v.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Ae.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&de!==void 0)ge=ge[de];if(ge)if(P>=0&&P<=v.width-O&&(F>=0&&F<=v.height-z)){me.bindFramebuffer(M.FRAMEBUFFER,ge);let Pe=v.textures[ye],{format:Ne,type:ke}=Pe;if(!Le.textureFormatReadable(Ne))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(ke))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=M.createBuffer();if(M.bindBuffer(M.PIXEL_PACK_BUFFER,Ze),M.bufferData(M.PIXEL_PACK_BUFFER,ie.byteLength,M.STREAM_READ),v.textures.length>1)M.readBuffer(M.COLOR_ATTACHMENT0+ye);M.readPixels(P,F,O,z,Te.convert(Ne),Te.convert(ke),0);let et=I!==null?Ae.get(I).__webglFramebuffer:null;me.bindFramebuffer(M.FRAMEBUFFER,et);let ct=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await Vh(M,ct,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,Ze),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,ie),M.deleteBuffer(Ze),M.deleteSync(ct),ie}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,P=null,F=0){let O=Math.pow(2,-F),z=Math.floor(v.image.width*O),ie=Math.floor(v.image.height*O),de=P!==null?P.x:0,ye=P!==null?P.y:0;Ie.setTexture2D(v,0),M.copyTexSubImage2D(M.TEXTURE_2D,F,0,0,de,ye,z,ie),me.unbindTexture()};let Id=M.createFramebuffer(),Pd=M.createFramebuffer();if(this.copyTextureToTexture=function(v,P,F=null,O=null,z=0,ie=null){if(ie===null)if(z!==0)Li("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=z,z=0;else ie=0;let de,ye,ge,Pe,Ne,ke,Ze,et,ct,at=v.isCompressedTexture?v.mipmaps[ie]:v.image;if(F!==null)de=F.max.x-F.min.x,ye=F.max.y-F.min.y,ge=F.isBox3?F.max.z-F.min.z:1,Pe=F.min.x,Ne=F.min.y,ke=F.isBox3?F.min.z:0;else{let $t=Math.pow(2,-z);if(de=Math.floor(at.width*$t),ye=Math.floor(at.height*$t),v.isDataArrayTexture)ge=at.depth;else if(v.isData3DTexture)ge=Math.floor(at.depth*$t);else ge=1;Pe=0,Ne=0,ke=0}if(O!==null)Ze=O.x,et=O.y,ct=O.z;else Ze=0,et=0,ct=0;let it=Te.convert(P.format),Re=Te.convert(P.type),lt;if(P.isData3DTexture)Ie.setTexture3D(P,0),lt=M.TEXTURE_3D;else if(P.isDataArrayTexture||P.isCompressedArrayTexture)Ie.setTexture2DArray(P,0),lt=M.TEXTURE_2D_ARRAY;else Ie.setTexture2D(P,0),lt=M.TEXTURE_2D;M.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,P.flipY),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),M.pixelStorei(M.UNPACK_ALIGNMENT,P.unpackAlignment);let Ye=M.getParameter(M.UNPACK_ROW_LENGTH),Vt=M.getParameter(M.UNPACK_IMAGE_HEIGHT),vi=M.getParameter(M.UNPACK_SKIP_PIXELS),Wt=M.getParameter(M.UNPACK_SKIP_ROWS),ts=M.getParameter(M.UNPACK_SKIP_IMAGES);M.pixelStorei(M.UNPACK_ROW_LENGTH,at.width),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,at.height),M.pixelStorei(M.UNPACK_SKIP_PIXELS,Pe),M.pixelStorei(M.UNPACK_SKIP_ROWS,Ne),M.pixelStorei(M.UNPACK_SKIP_IMAGES,ke);let ht=v.isDataArrayTexture||v.isData3DTexture,Jt=P.isDataArrayTexture||P.isData3DTexture;if(v.isDepthTexture){let $t=Ae.get(v),Dt=Ae.get(P),Bt=Ae.get($t.__renderTarget),Qr=Ae.get(Dt.__renderTarget);me.bindFramebuffer(M.READ_FRAMEBUFFER,Bt.__webglFramebuffer),me.bindFramebuffer(M.DRAW_FRAMEBUFFER,Qr.__webglFramebuffer);for(let $n=0;$n<ge;$n++){if(ht)M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Ae.get(v).__webglTexture,z,ke+$n),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Ae.get(P).__webglTexture,ie,ct+$n);M.blitFramebuffer(Pe,Ne,de,ye,Ze,et,de,ye,M.DEPTH_BUFFER_BIT,M.NEAREST)}me.bindFramebuffer(M.READ_FRAMEBUFFER,null),me.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(z!==0||v.isRenderTargetTexture||Ae.has(v)){let $t=Ae.get(v),Dt=Ae.get(P);me.bindFramebuffer(M.READ_FRAMEBUFFER,Id),me.bindFramebuffer(M.DRAW_FRAMEBUFFER,Pd);for(let Bt=0;Bt<ge;Bt++){if(ht)M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,$t.__webglTexture,z,ke+Bt);else M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,$t.__webglTexture,z);if(Jt)M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Dt.__webglTexture,ie,ct+Bt);else M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,Dt.__webglTexture,ie);if(z!==0)M.blitFramebuffer(Pe,Ne,de,ye,Ze,et,de,ye,M.COLOR_BUFFER_BIT,M.NEAREST);else if(Jt)M.copyTexSubImage3D(lt,ie,Ze,et,ct+Bt,Pe,Ne,de,ye);else M.copyTexSubImage2D(lt,ie,Ze,et,Pe,Ne,de,ye)}me.bindFramebuffer(M.READ_FRAMEBUFFER,null),me.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(Jt)if(v.isDataTexture||v.isData3DTexture)M.texSubImage3D(lt,ie,Ze,et,ct,de,ye,ge,it,Re,at.data);else if(P.isCompressedArrayTexture)M.compressedTexSubImage3D(lt,ie,Ze,et,ct,de,ye,ge,it,at.data);else M.texSubImage3D(lt,ie,Ze,et,ct,de,ye,ge,it,Re,at);else if(v.isDataTexture)M.texSubImage2D(M.TEXTURE_2D,ie,Ze,et,de,ye,it,Re,at.data);else if(v.isCompressedTexture)M.compressedTexSubImage2D(M.TEXTURE_2D,ie,Ze,et,at.width,at.height,it,at.data);else M.texSubImage2D(M.TEXTURE_2D,ie,Ze,et,de,ye,it,Re,at);if(M.pixelStorei(M.UNPACK_ROW_LENGTH,Ye),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,Vt),M.pixelStorei(M.UNPACK_SKIP_PIXELS,vi),M.pixelStorei(M.UNPACK_SKIP_ROWS,Wt),M.pixelStorei(M.UNPACK_SKIP_IMAGES,ts),ie===0&&P.generateMipmaps)M.generateMipmap(lt);me.unbindTexture()},this.initRenderTarget=function(v){if(Ae.get(v).__webglFramebuffer===void 0)Ie.setupRenderTarget(v)},this.initTexture=function(v){if(v.isCubeTexture)Ie.setTextureCube(v,0);else if(v.isData3DTexture)Ie.setTexture3D(v,0);else if(v.isDataArrayTexture||v.isCompressedArrayTexture)Ie.setTexture2DArray(v,0);else Ie.setTexture2D(v,0);me.unbindTexture()},this.resetState=function(){D=0,A=0,I=null,me.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return co}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}var Rc={type:"change"},Zo={type:"start"},Ic={type:"end"},Or=new Wi,Cc=new ln,tv=Math.cos(70*fo.DEG2RAD),bt=new L,Ht=2*Math.PI,tt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Xo=0.000001;class qo extends zr{constructor(e,t=null){super(e,t);if(this.state=tt.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vn.ROTATE,MIDDLE:Vn.DOLLY,RIGHT:Vn.PAN},this.touches={ONE:Wn.ROTATE,TWO:Wn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new dn,this._lastTargetPosition=new L,this._quat=new dn().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new As,this._sphericalDelta=new As,this._scale=1,this._panOffset=new L,this._rotateStart=new Oe,this._rotateEnd=new Oe,this._rotateDelta=new Oe,this._panStart=new Oe,this._panEnd=new Oe,this._panDelta=new Oe,this._dollyStart=new Oe,this._dollyEnd=new Oe,this._dollyDelta=new Oe,this._dollyDirection=new L,this._mouse=new Oe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=iv.bind(this),this._onPointerDown=nv.bind(this),this._onPointerUp=sv.bind(this),this._onContextMenu=dv.bind(this),this._onMouseWheel=ov.bind(this),this._onKeyDown=lv.bind(this),this._onTouchStart=hv.bind(this),this._onTouchMove=cv.bind(this),this._onMouseDown=rv.bind(this),this._onMouseMove=av.bind(this),this._interceptControlDown=uv.bind(this),this._interceptControlUp=fv.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Rc),this.update(),this.state=tt.NONE}update(e=null){let t=this.object.position;if(bt.copy(t).sub(this.target),bt.applyQuaternion(this._quat),this._spherical.setFromVector3(bt),this.autoRotate&&this.state===tt.NONE)this._rotateLeft(this._getAutoRotationAngle(e));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;if(isFinite(n)&&isFinite(i)){if(n<-Math.PI)n+=Ht;else if(n>Math.PI)n-=Ht;if(i<-Math.PI)i+=Ht;else if(i>Math.PI)i-=Ht;if(n<=i)this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(bt.setFromSpherical(this._spherical),bt.applyQuaternion(this._quatInverse),t.copy(this.target).add(bt),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let a=bt.length();r=this._clampDistance(a*this._scale);let o=a-r;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),s=!!o}else if(this.object.isOrthographicCamera){let a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=o!==this.object.zoom;let l=new L(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),r=bt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(r!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position);else if(Or.origin.copy(this.object.position),Or.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Or.direction))<tv)this.object.lookAt(this.target);else Cc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Or.intersectPlane(Cc,this.target)}else if(this.object.isOrthographicCamera){let r=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom)this.object.updateProjectionMatrix(),s=!0}if(this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Xo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Xo||this._lastTargetPosition.distanceToSquared(this.target)>Xo)return this.dispatchEvent(Rc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(e){if(e!==null)return Ht/60*this.autoRotateSpeed*e;else return Ht/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*0.01);return Math.pow(0.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){bt.setFromMatrixColumn(t,0),bt.multiplyScalar(-e),this._panOffset.add(bt)}_panUp(e,t){if(this.screenSpacePanning===!0)bt.setFromMatrixColumn(t,1);else bt.setFromMatrixColumn(t,0),bt.crossVectors(this.object.up,bt);bt.multiplyScalar(e),this._panOffset.add(bt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;bt.copy(i).sub(this.target);let s=bt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,s=t-n.top,{width:r,height:a}=n;this._mouse.x=i/r*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ht*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ht*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){if(this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){if(this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0)this._dollyIn(this._getZoomScale(e.deltaY));else if(e.deltaY>0)this._dollyOut(this._getZoomScale(e.deltaY));this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(Ht*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);t=!0;break;case this.keys.BOTTOM:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(-Ht*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);t=!0;break;case this.keys.LEFT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(Ht*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);t=!0;break;case this.keys.RIGHT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(-Ht*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);t=!0;break}if(t)e.preventDefault(),this.update()}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enablePan)this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enableRotate)this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=0.5*(e.pageX+n.x),s=0.5*(e.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ht*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ht*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*0.5,a=(e.pageY+t.y)*0.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enablePan)this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enableRotate)this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];if(t===void 0)t=new Oe,this._pointerPositions[e.pointerId]=t;t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}if(e.ctrlKey&&!this._controlActive)n.deltaY*=10;return n}}function nv(e){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(e))return;if(this._addPointer(e),e.pointerType==="touch")this._onTouchStart(e);else this._onMouseDown(e)}function iv(e){if(this.enabled===!1)return;if(e.pointerType==="touch")this._onTouchMove(e);else this._onMouseMove(e)}function sv(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ic),this.state=tt.NONE;break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function rv(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Vn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=tt.DOLLY;break;case Vn.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=tt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=tt.ROTATE}break;case Vn.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=tt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=tt.PAN}break;default:this.state=tt.NONE}if(this.state!==tt.NONE)this.dispatchEvent(Zo)}function av(e){switch(this.state){case tt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case tt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case tt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function ov(e){if(this.enabled===!1||this.enableZoom===!1||this.state!==tt.NONE)return;e.preventDefault(),this.dispatchEvent(Zo),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Ic)}function lv(e){if(this.enabled===!1)return;this._handleKeyDown(e)}function hv(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case Wn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=tt.TOUCH_ROTATE;break;case Wn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=tt.TOUCH_PAN;break;default:this.state=tt.NONE}break;case 2:switch(this.touches.TWO){case Wn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=tt.TOUCH_DOLLY_PAN;break;case Wn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=tt.TOUCH_DOLLY_ROTATE;break;default:this.state=tt.NONE}break;default:this.state=tt.NONE}if(this.state!==tt.NONE)this.dispatchEvent(Zo)}function cv(e){switch(this._trackPointer(e),this.state){case tt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case tt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case tt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case tt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=tt.NONE}}function dv(e){if(this.enabled===!1)return;e.preventDefault()}function uv(e){if(e.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function fv(e){if(e.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function Yo(e,t,n){let i=e.length,s=new Uint32Array(2*i),r=new Float32Array(6*i),a=[];return e.forEach(([o,l,h],c)=>{let d=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let u=o;u<o+l;u++)for(let m=0,y=3*(n?n[u]:u);m<3;m++){let _=t[y+m];if(_<d[m])d[m]=_;if(_>d[m+3])d[m+3]=_}s[2*c]=o,s[2*c+1]=l,r.set(d,6*c),a.push(h)}),{n:i,at:s,box:r,id:a}}var Ko=new st,Pc=new Oe,pi=new Pr,zn=new L,It=new L,Br=new L;function pv(e,t,n){let i=0,s=n;for(let r=0;r<3;r++){let a=r?r===1?zn.y:zn.z:zn.x,o=r?r===1?It.y:It.z:It.x,l=e[6*t+r]-0.000001,h=e[6*t+r+3]+0.000001;if(Math.abs(o)<0.000000000001){if(a<l||a>h)return 1/0;continue}let c=(l-a)/o,d=(h-a)/o;if(c<d){if(c>i)i=c;if(d<s)s=d}else{if(d>i)i=d;if(c<s)s=c}if(i>s)return 1/0}return i}function Hr(e,t,n,i,s){let r=e[t],a=e[t+1],o=e[t+2],l=e[n]-r,h=e[n+1]-a,c=e[n+2]-o,d=e[i]-r,u=e[i+1]-a,m=e[i+2]-o,y=It.y*m-It.z*u,_=It.z*d-It.x*m,f=It.x*u-It.y*d,p=l*y+h*_+c*f;if(s?Math.abs(p)<0.00000000000000000001:p<0.00000000000000000001)return 1/0;let k=zn.x-r,x=zn.y-a,T=zn.z-o,D=(k*y+x*_+T*f)/p;if(D<0||D>1)return 1/0;let A=x*c-T*h,I=T*l-k*c,H=k*h-x*l,S=(It.x*A+It.y*I+It.z*H)/p;if(S<0||D+S>1)return 1/0;return(d*A+u*I+m*H)/p}function zc({ren:e,cam:t,orb:n,roots:i,seen:s=()=>!0,front:r=()=>null,text:a,wide:o=()=>!1,redraw:l,tip:h}){let c=e.domElement,d=new Map,u=new Map,m=new Map,y=null,_=0,f=0,p=0,k=0,x=null,T=!1,D=null,A=(E)=>{for(let j=E;j;j=j.parent)if(!j.visible)return!1;return!0},I=()=>D||=i.flatMap((E)=>{let j=[];return E.traverse((q)=>{if(q.isMesh&&!q.userData.over&&!q.userData.mute)j.push(q)}),j});function H(E,j){t.updateMatrixWorld();for(let B of i)B.updateMatrixWorld();let q=c.getBoundingClientRect();Pc.set((E-q.left)/q.width*2-1,1-(j-q.top)/q.height*2),pi.setFromCamera(Pc,t);let he=1/0,oe=null;for(let B of I()){if(B.material.transparent||!A(B))continue;let te=B.geometry,ee=te.attributes.position.array,pe=B.userData.parts,Ce=B.material.side===Ft;Ko.copy(B.matrixWorld).invert(),zn.copy(pi.ray.origin).applyMatrix4(Ko);{let Be=Ko.elements,M=pi.ray.direction;It.set(Be[0]*M.x+Be[4]*M.y+Be[8]*M.z,Be[1]*M.x+Be[5]*M.y+Be[9]*M.z,Be[2]*M.x+Be[6]*M.y+Be[10]*M.z)}let ze=(Be,M)=>{if(Be>t.near&&Be<he&&s(B,Br.copy(pi.ray.direction).multiplyScalar(Be).add(pi.ray.origin)))he=Be,oe={m:B,who:M}};if(pe){let Be=te.index?.array;for(let M=0;M<pe.n;M++)if(pv(pe.box,M,he)<he)for(let Ge=pe.at[2*M],De=Ge+pe.at[2*M+1];Ge<De;Ge+=3)ze(Be?Hr(ee,3*Be[Ge],3*Be[Ge+1],3*Be[Ge+2],Ce):Hr(ee,3*Ge,3*Ge+3,3*Ge+6,Ce),pe.id[M])}else{if(!te.boundingSphere)te.computeBoundingSphere();let Be=te.boundingSphere,M=Br.copy(Be.center).sub(zn).dot(It)/It.lengthSq();if(Br.copy(It).multiplyScalar(M).add(zn).distanceToSquared(Be.center)>Be.radius**2)continue;let Ge=te.index?.array,De=te.drawRange,Le=Math.min(Ge?Ge.length:ee.length/3,De.start+De.count);for(let me=De.start;me+2<Le;me+=3)ze(Ge?Hr(ee,3*Ge[me],3*Ge[me+1],3*Ge[me+2],Ce):Hr(ee,3*me,3*me+3,3*me+6,Ce),null)}}if(!oe)return null;let je=oe.who??S(oe.m),we=r(je,Br.copy(pi.ray.direction).multiplyScalar(he).add(pi.ray.origin),t.position);return we?{m:oe.m,who:we,id:we}:{...oe,id:je}}let S=(E)=>E.userData.help||E.userData.layer;function b(E,j){let q=new Kt;for(let B in E.geometry.attributes)if(B==="position")q.setAttribute(B,E.geometry.attributes[B]);if(q.setIndex(E.geometry.index),!j)q.setDrawRange(E.geometry.drawRange.start,E.geometry.drawRange.count);q.boundingSphere=E.geometry.boundingSphere||(E.geometry.computeBoundingSphere(),E.geometry.boundingSphere);let he=E.material.clippingPlanes||null,oe=E.material.side,je=oe+"|"+(he?he.length:0);if(!d.has(je))d.set(je,new ji({color:16757575,transparent:!0,opacity:0.3,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4,clippingPlanes:he,side:oe,toneMapped:!1}));for(let[B,te]of j||[])q.addGroup(B,te,0);let we=new Rt(q,j?[d.get(je)]:d.get(je));if(we.userData.over=!0,we.renderOrder=5,we.visible=!1,we.frustumCulled=E.frustumCulled,E.parent.add(we),!E.matrixAutoUpdate)we.matrixAutoUpdate=!1,we.matrix.copy(E.matrix);else we.position.copy(E.position),we.quaternion.copy(E.quaternion),we.scale.copy(E.scale);return we}function C(E){if(o(E.id))return[];let j=E.who===null?E.m.uuid:E.id;if(m.has(j))return m.get(j);let q=[];if(E.who===null)q.push(b(E.m,null));else for(let he of I()){let oe=he.userData.parts,je=[];if(!oe)continue;for(let we=0;we<oe.n;we++)if(oe.id[we]===E.id){let B=oe.at[2*we],te=oe.at[2*we+1],ee=je.at(-1);if(ee&&ee[0]+ee[1]===B)ee[1]+=te;else je.push([B,te])}if(je.length)q.push(b(he,je))}return m.set(j,q),q}function W(E,j,q){let{offsetWidth:he,offsetHeight:oe}=h,we=c.getBoundingClientRect(),B=Math.min(innerWidth,Math.max(we.right,he+16))-8,te=innerHeight-8,ee=q?E-he/2:E+16,pe=q?j-oe-22:j+20;if(ee+he>B&&!q)ee=E-he-12;if(ee=Math.max(8,Math.min(ee,B-he)),pe+oe>te)pe=j-oe-14;if(pe<8)pe=Math.min(j+22,te-oe);h.style.transform=`translate(${Math.round(ee)}px,${Math.round(pe)}px)`}function X(E){h.replaceChildren();let j=document.createElement("b");j.textContent=E[0],h.append(j);for(let[q,he]of[[1,"veta"],[2,"jistota"]])if(E[q]){let oe=document.createElement("span");oe.className=he,oe.textContent=E[q],h.append(oe)}h.hidden=!1}function N(){if(clearTimeout(_),h.dataset.kind)delete h.dataset.kind,h.hidden=!0;if(y){for(let E of y.l)E.visible=!1;y=null,l()}}function Y(E,j,q){let he=performance.now(),oe=H(E,j),je=oe&&a(oe.id);if(k=performance.now(),J.ms=k-he,!je)return N();let we=oe.who===null?oe.m.uuid:oe.id;if(y?.own!==we){N();let B=C(oe);for(let te of B)te.visible=!0;y={own:we,l:B,id:oe.id},X(je),h.dataset.kind="cast",l()}W(E,j,q)}c.addEventListener("pointermove",(E)=>{if(E.pointerType==="touch"||T||E.buttons)return;f=E.clientX,p=E.clientY,clearTimeout(_),_=setTimeout(Y,y?Math.max(0,50-(performance.now()-k)):160,f,p)}),c.addEventListener("pointerleave",N),c.addEventListener("wheel",N,{passive:!0}),c.addEventListener("pointerdown",(E)=>{x=[E.clientX,E.clientY,E.pointerType],clearTimeout(_)}),n.addEventListener("start",()=>T=!0),n.addEventListener("end",()=>T=!1),n.addEventListener("change",()=>{if(T)N()}),c.addEventListener("click",(E)=>{if(!x||Math.hypot(E.clientX-x[0],E.clientY-x[1])>6)return;let j=x[2]!=="mouse";if(Y(E.clientX,E.clientY,j),j&&y)_=setTimeout(N,9000)}),addEventListener("keydown",(E)=>{if(E.key==="Escape")N()}),addEventListener("blur",N),addEventListener("pointerdown",(E)=>{if(E.target!==c)N()},!0);function G(E){let j=()=>{N(),X([E.getAttribute("aria-label")]),h.dataset.kind="tlacitko";let q=E.getBoundingClientRect(),{offsetWidth:he,offsetHeight:oe}=h;h.style.transform=`translate(${Math.round(Math.min(Math.max(8,q.left+q.width/2-he/2),innerWidth-he-8))}px,${Math.round(q.bottom+oe+14>innerHeight?q.top-oe-8:q.bottom+8)}px)`};E.addEventListener("pointerenter",(q)=>{if(q.pointerType==="mouse"&&!E.disabled)clearTimeout(_),_=setTimeout(j,350)}),E.addEventListener("focus",()=>{if(E.matches(":focus-visible"))j()});for(let q of["pointerleave","blur","click"])E.addEventListener(q,N)}let J={pick:H,show:Y,hide:N,button:G,ms:0,roots(E){if(N(),i=E,D=null,!u.has(E[0]))u.set(E[0],new Map);m=u.get(E[0])},get id(){return y?.id??null},get count(){return I().length}};return J}var Dc={title:["Barokní orloj v olomoucké radnici","The Baroque clock of the Olomouc town hall","Die barocke Uhr am Olmützer Rathaus"],back:["Všechny podoby orloje","All versions of the clock","Alle Fassungen der Uhr"],name1747:["Tereziánský orloj, 1747","The clock under Maria Theresa, 1747","Die Uhr unter Maria Theresia, 1747"],name1811:["Briegelův orloj, 1811","Briegel’s clock, 1811","Briegels Uhr, 1811"],over:["Orloj v olomoucké radnici","The clock of the Olomouc town hall","Die Uhr am Olmützer Rathaus"],states:["Podoba orloje","State of the clock","Zustand der Uhr"],loading:["Načítám model…","Loading the model…","Modell wird geladen…"],failed:["Model se nepodařilo načíst. Zkuste stránku obnovit.","The model could not be loaded. Please reload the page.","Das Modell konnte nicht geladen werden. Bitte die Seite neu laden."],ruler:["Vládce dne","Ruler of the day","Tagesregent"],sunin:["Slunce ve znamení","Sun in the sign of","Sonne im Zeichen"],age:["Stáří Měsíce","Age of the Moon","Mondalter"],controls:["Ovládání","Controls","Steuerung"],close:["Zavřít ovládání","Close the controls","Steuerung schließen"],parts:["Části ovládání","Parts of the controls","Teile der Steuerung"],theme:["Světlý nebo tmavý vzhled","Light or dark appearance","Helles oder dunkles Aussehen"],full:["Celá obrazovka","Full screen","Vollbild"],help:["Nápověda","Help","Hilfe"],tour:["Prohlídka","Tour","Rundgang"],stops:["Zastávky prohlídky","Stops of the tour","Stationen des Rundgangs"],prev:["Předchozí zastávka","Previous stop","Vorige Station"],next:["Další zastávka","Next stop","Nächste Station"],nth:["Zastávka {0} z {1}","Stop {0} of {1}","Station {0} von {1}"],pause:["Pozastavit","Pause","Anhalten"],start:["Spustit","Start","Starten"],speed:["Rychlost času","Speed of time","Geschwindigkeit der Zeit"],perday:["den/s","day/s","Tag/s"],note:["Polohy ručiček jsou dnešní výpočet, ne doklad o chodu původního stroje.","The positions of the hands are computed today; they are no evidence of how the original movement ran.","Die Stellungen der Zeiger sind heute berechnet und kein Beleg für den Gang des ursprünglichen Werks."],tabTime:["Čas","Time","Zeit"],tabModel:["O modelu","About the model","Zum Modell"],when:["Datum a hodina","Date and hour","Datum und Stunde"],date:["Datum","Date","Datum"],hour:["Sluneční čas","Solar time","Sonnenzeit"],m30:["−30 dnů","−30 days","−30 Tage"],m1:["−1 den","−1 day","−1 Tag"],p1:["+1 den","+1 day","+1 Tag"],p30:["+30 dnů","+30 days","+30 Tage"],today:["Dnešní den a hodina","Today and now","Heute und jetzt"],own1747:["26. srpen 1747","26 August 1747","26. August 1747"],own1811:["30. červenec 1811","30 July 1811","30. Juli 1811"],solar:["Hodiny ukazují pravý sluneční čas v Olomouci: ve dvanáct je Slunce nejvýš. Od dnešních hodinek se liší až o půl hodiny, v létě o další hodinu.","The dials show the true solar time of Olomouc: at twelve the Sun is highest. It differs from the watch by up to half an hour, in summer by one hour more.","Die Zifferblätter zeigen die wahre Sonnenzeit von Olmütz: Um zwölf steht die Sonne am höchsten. Sie weicht von der heutigen Uhr um bis zu einer halben Stunde ab, im Sommer um eine weitere Stunde."],shows:["Co orloj právě ukazuje","What the clock shows now","Was die Uhr gerade zeigt"],rHour:["Hodina na astrolábu","Hour on the astrolabe","Stunde am Astrolabium"],rThird1747:["Naposledy odbilo","Last struck","Zuletzt geschlagen"],rThird1811:["Sekundy","Seconds","Sekunden"],rDay:["Den v kalendáři","Day in the calendar","Tag im Kalender"],rMoon:["Fáze Měsíce","Phase of the Moon","Mondphase"],whatis:["Co model ukazuje","What the model shows","Was das Modell zeigt"],moves:["Co se hýbe a co ne","What moves and what does not","Was sich bewegt und was nicht"],moves1:["Ručky, síť hvězd, kalendář, kotouč vládců dnů a Měsíc se otáčejí tak, jak to popisují prameny nebo jak plyne z dochovaných kusů. Kde se smysl nebo krok nezachoval, je zvolený dnes: kotouč vládců dnů například přeskakuje o půlnoci.","The hands, the net of stars, the calendar, the disc of the rulers of the days and the Moon turn as the sources describe or as follows from the surviving pieces. Where the sense or the step is not recorded it is a present-day choice: the disc of the rulers, for example, jumps at midnight.","Zeiger, Sternennetz, Kalender, Scheibe der Tagesregenten und Mond drehen sich so, wie es die Quellen beschreiben oder wie es aus den erhaltenen Stücken folgt. Wo Drehsinn oder Schritt nicht überliefert sind, ist es eine heutige Wahl: Die Scheibe der Regenten springt zum Beispiel um Mitternacht."],moves2:["Figury, andělé, zvonky a měsíční koule stojí. Prameny píšou, že se hýbaly, ale ne jak.","The figures, the angels, the bells and the Moon ball stand still. The sources say that they moved, but not how.","Figuren, Engel, Glocken und Mondkugel stehen still. Die Quellen schreiben, dass sie sich bewegten, aber nicht wie."],later:["Stav v roce 1863","The state in 1863","Der Zustand 1863"],credits:["Autor a použitá díla","Author and works used","Urheber und verwendete Werke"],author:["© 2026 David Knespl. Prameny: Vlastivědné muzeum v Olomouci (dochované kusy a fotografie orloje z roku 1863), popisy z let 1746 a 1813, akvarel J. V. Fischera z roku 1805.","© 2026 David Knespl. Sources: Regional Museum in Olomouc (surviving pieces and the photograph of the clock from 1863), descriptions of 1746 and 1813, a watercolour by J. V. Fischer of 1805.","© 2026 David Knespl. Quellen: Heimatkundliches Museum in Olmütz (erhaltene Stücke und die Fotografie der Uhr von 1863), Beschreibungen von 1746 und 1813, ein Aquarell von J. V. Fischer von 1805."],lib:["Prostor vykresluje knihovna three.js (licence MIT). Písmo na ciferníku vládců dnů je Yfrak od Yannise Haralambouse (licence SIL OFL 1.1).","The scene is drawn by the three.js library (MIT licence). The lettering on the dial of the rulers of the days is Yfrak by Yannis Haralambous (SIL OFL 1.1 licence).","Den Raum zeichnet die Bibliothek three.js (MIT-Lizenz). Die Schrift auf dem Zifferblatt der Tagesregenten ist Yfrak von Yannis Haralambous (Lizenz SIL OFL 1.1)."],hDrag:["Tažení","Dragging","Ziehen"],hDragT:["otáčí pohledem, dvěma prsty nebo pravým tlačítkem ho posunete","turns the view; two fingers or the right button move it","dreht die Ansicht, mit zwei Fingern oder der rechten Taste verschieben Sie sie"],hWheel:["Kolečko","Wheel","Mausrad"],hWheelT:["přiblíží a oddálí","zooms in and out","vergrößert und verkleinert"],hOver:["Najetí myší","Pointing","Zeigen"],hOverT:["po chvilce řekne, co část ukazuje nebo koho představuje, na telefonu klepněte","after a moment tells what a part shows or whom it represents; on a phone, tap","sagt nach einem Augenblick, was ein Teil zeigt oder wen er darstellt, auf dem Telefon tippen"],hSpace:["Mezerník","Space","Leertaste"],hSpaceT:["zastaví a pustí čas","stops and starts time","hält die Zeit an und startet sie"],hArrows:["předchozí a další zastávka","previous and next stop","vorige und nächste Station"],hO:["ovládání","controls","Steuerung"],hF:["celá obrazovka","full screen","Vollbild"],hP:["přepne podobu 1747 a 1811","switches between 1747 and 1811","wechselt zwischen 1747 und 1811"],done:["Zavřít","Close","Schließen"],aHour:["Hodina za minutu","An hour a minute","Eine Stunde pro Minute"],aStrike:["Na celou hodinu","To the full hour","Zur vollen Stunde"],aMidnight:["Ukázat půlnoc","Show midnight","Mitternacht zeigen"],aDay:["Den za minutu","A day a minute","Ein Tag pro Minute"],aMonth:["O 30 dnů dál","30 days on","30 Tage weiter"],aMoon:["Den za sekundu","A day a second","Ein Tag pro Sekunde"],aWall:["Protější stěna","Opposite wall","Gegenüberliegende Wand"],aNow:["Dnešní den a hodina","Today and now","Heute und jetzt"]};var mv="back over loading failed controls close parts theme full help tour stops prev next nth pause start speed perday tabTime tabModel when date m30 m1 p1 p30 today shows whatis moves credits hDrag hDragT hWheel hWheelT hOver hOverT hSpace hSpaceT hArrows hO hF done aHour aDay aMoon aMonth aNow".split(" "),Lc={...Object.fromEntries(mv.map((e)=>[e,Dc[e]])),hour:["Hodina","Time","Uhrzeit"],hideNotice:["Skrýt upozornění","Hide the notice","Hinweis ausblenden"],lib:["Prostor vykresluje knihovna three.js (licence MIT).","The scene is drawn by the three.js library (MIT licence).","Den Raum zeichnet die Bibliothek three.js (MIT-Lizenz)."]};var Jo=Math.PI/180;var ut=(e,t)=>(e%t+t)%t;var nn=(e,t,n,i=0)=>(Date.UTC(2000,t-1,n)+(Date.UTC(e,t-1,n)-Date.UTC(2000,t-1,n))-Date.UTC(2000,0,1))/86400000+i/24,Gr=(e)=>new Date(Date.UTC(2000,0,1)+Math.floor(e)*86400000);var gv=async(e)=>new Uint8Array(await new Response(e.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer());async function Uc(e){let t=await fetch(e);if(!t.ok)throw Error(e+" "+t.status);let n=await gv(t),i=new DataView(n.buffer).getUint32(0,!0);return[JSON.parse(new TextDecoder().decode(n.subarray(4,4+i))),n.subarray(4+i)]}function Nc(e,t,n){let i=0;for(let s of e){let r=3*s.t,a=s.v,o=new Uint32Array(r),l=new Float32Array(3*a),h=new Int8Array(4*a),c=(u,m=0)=>{let y=0;for(let _=0;_<a;_++)y=y+(t[i+_]|t[i+a+_]<<8)&65535,u(_,y+m);i+=2*a};for(let u=0,m=0;u<r;u++){let y=t[i+u]|t[i+r+u]<<8|t[i+2*r+u]<<16;if(o[u]=m-y,!y)m++}i+=3*r,c((u,m)=>l[3*u]=s.lo[0]+m*s.st),c((u,m)=>l[3*u+2]=-(s.lo[1]+m*s.st)),c((u,m)=>l[3*u+1]=s.lo[2]+m*s.st);for(let u=0,m=0,y=0;u<a;u++){m=m+t[i+u]&255,y=y+t[i+a+u]&255;let _=m/127-1,f=y/127-1,p=1-Math.abs(_)-Math.abs(f);if(p<0){let x=_;_=(1-Math.abs(f))*(x<0?-1:1),f=(1-Math.abs(x))*(f<0?-1:1)}let k=127/Math.hypot(_,f,p);h[4*u]=Math.round(_*k),h[4*u+1]=Math.round(p*k),h[4*u+2]=Math.round(-f*k)}i+=2*a;let d=null;if(s.uv)d=new Float32Array(2*a),c((u,m)=>d[2*u]=(m+s.uv[0])/8192),c((u,m)=>d[2*u+1]=(m+s.uv[1])/8192);n.push({I:o,P:l,N:h,U:d,v:a})}return i}var Ji={nater:(e)=>({tone:[-0.1,0.08],mid:0.035,flow:0.09+0.14*e,fc:"#4b4236",dust:0.22+0.3*e,dc:"#948a78",bare:[0.885-0.115*e,0.8],bc:"#a28b6d",dirt:0.34+0.3*e,rough:[0.4,0.56,0.25]}),malba:(e)=>({tone:[-0.1,0.08],mid:0.035,flow:0.08+0.12*e,fc:"#4b4236",dust:0.22+0.3*e,dc:"#948a78",bare:[0.91-0.115*e,0.14],bc:"#a28b6d",dirt:0.34+0.3*e,rough:[0.62,0.78,0.25]}),freska:(e)=>({tone:[-0.1,0.07],mid:0.05,flow:0.07+0.12*e,fc:"#6f6452",dust:0.1,dc:"#d9d3c3",bare:[0.88-0.11*e,0.2],bc:"#cfc6b1",dirt:0.45,rough:[0.88,0.94,0]}),omitka:(e)=>({tone:[-0.13,0.08],mid:0.05,flow:0.09+0.12*e,fc:"#7d7260",dust:0.45,dc:"#7d7668",bare:[0.84-0.05*e,0.5],bc:"#a99a80",dirt:0.45,rough:[0.87,0.93,0]}),zlato:(e)=>({tone:[-0.12,0.1],mid:0.02,flow:0,fc:"#000000",dust:0.2,dc:"#857a66",bare:[0.86-0.08*e,0.55],bc:"#7a3b22",dirt:0.55,rough:[0.24,0.42,0.2]}),zelezo:(e)=>({tone:[-0.12,0.1],mid:0.05,flow:0,fc:"#000000",dust:0.2,dc:"#857a66",bare:[0.74-0.03*e,0.6],bc:"#6d4630",dirt:0.55,rough:[0.55,0.74,0.1]}),socha:(e)=>({tone:[-0.03,0.03],mid:0.05,flow:0,fc:"#000000",dust:0.1+0.22*e,dc:"#948a78",bare:[0.9-0.08*e,0.5],bc:"#b0a188",dirt:0.4+0.25*e,rough:null}),tma:()=>({tone:[0,0],mid:0,flow:0,fc:"#000000",dust:0,dc:"#000000",bare:[2,0],bc:"#000000",dirt:0,rough:[0.95,0.95,0]}),sklo:()=>({tone:[0,0],mid:0,flow:0,fc:"#000000",dust:0,dc:"#000000",bare:[2,0],bc:"#000000",dirt:0,rough:[0.08,0.08,0]})};Ji.dlazba=Ji.omitka;Ji.zed=(e)=>({...Ji.omitka(e),tone:[-0.07,0.05],mid:0.03,dust:0.14});Ji.taska=(e)=>({...Ji.omitka(e),tone:[-0.22,0.16],dust:0.08});function Fc(e,t,n){let i=e**3,s=new Uint8Array(4*i).fill(255);for(let a=0;a<3;a++,n+=i)for(let o=0,l=0;o<i;o++)s[4*o+a]=l=l+t[n+o]&255;let r=new ys(s,e,e,e);return r.format=qt,r.minFilter=r.magFilter=_n,r.unpackAlignment=1,r.needsUpdate=!0,r}function Oc(e){let t=new Float32Array(32768);for(let i=0;i<64;i++)for(let s=0;s<128;s++)t.set([...e[128*i+(s+32)%128],1],4*(128*i+s));let n=new Er(t,128,64,qt,yn);return n.mapping=Fi,n.magFilter=n.minFilter=_n,n.needsUpdate=!0,n}var Bc=(e)=>Number(e).toFixed(4);function vv(e,t,n){return e.onBeforeCompile=(i)=>{if(Object.assign(i.uniforms,t),n)i.uniforms.podle={value:n.light},i.uniforms.stred={value:n.lit};i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSky; ${n?"uniform vec3 podle[16], stred;":"attribute vec3 svetlo; uniform float jas;"}`).replace("#include <color_vertex>",`#include <color_vertex>
#ifdef USE_COLOR_ALPHA
vColor.rgb *= vColor.rgb;
#endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(n?"{ vec3 n = normalize(mat3(modelMatrix) * normal), p = (modelMatrix * vec4(position, 1.)).xyz - stred; vSky = max(podle[0] + podle[1] * n.x + podle[2] * n.y + podle[3] * n.z + podle[4] * n.x * n.y + podle[5] * n.y * n.z + podle[6] * n.x * n.z + podle[7] * (n.x * n.x - n.z * n.z) + podle[8] * (3. * n.y * n.y - 1.) + podle[9] * p.x + podle[10] * p.y + podle[11] * p.z + podle[12] * p.x * p.x + podle[13] * p.z * p.z + podle[14] * p.z * n.z + podle[15] * p.x * n.x, vec3(.002)); }":"{ float l = svetlo.x * svetlo.x * jas, r = svetlo.y * 255. / 31.5, b = svetlo.z * 255. / 31.5; vSky = l * vec3(r, (1. - .2126 * r - .0722 * b) / .7152, b); }"));let s=t.prevod.value.image.width;i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform highp sampler3D prevod; varying vec3 vSky;`).replace("#include <lights_fragment_maps>",`#if defined(USE_ENVMAP) && defined(RE_IndirectSpecular)
radiance += getIBLRadiance(geometryViewDir, geometryNormal, material.roughness);
#endif`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= vSky; reflectedLight.indirectSpecular *= mix(.06, 1., clamp(vSky.g * 1.8, 0., 1.));").replace("#include <tonemapping_fragment>",`gl_FragColor.rgb = texture(prevod, clamp((log2(max(gl_FragColor.rgb, 1e-5)) + 8.) / 14., 0., 1.) * ${Bc((s-1)/s)} + ${Bc(0.5/s)}).rgb;`).replace("#include <colorspace_fragment>","")},e.customProgramCacheKey=()=>n?"toci":"stoji",e}function Hc({base:e,mark:t,small:n,redraw:i}){let s=new Map,r=new Es;return(a,o)=>{if(!s.has(a))s.set(a,new Promise((l)=>r.load(`${e}${a}${n?"_m":""}.webp?v=${t}`,(h)=>{if(h.colorSpace=gs,h.anisotropy=8,o)h.wrapS=h.wrapT=ds;l(h),i()},null,()=>l(null))));return s.get(a)}}async function Gc(e,t,n){let[i,s]=await Uc(e),r=[],a=Nc(i.g,s,r),o={prevod:{value:Fc(i.cube,s,a)},jas:{value:i.light}};a+=3*i.cube**3;let l=new gn,h={},c=new Map,d=[];i.rows.forEach(([m,y,_,f,p,k,x="",T=1],D)=>{let A=r[D],I={s:A,col:y,other:k||y,name:i.names[m],L:null};if(!p){I.L=new Uint8Array(3*A.v);for(let S=0;S<3;S++,a+=A.v)for(let b=0,C=0;b<A.v;b++)I.L[3*b+S]=C=C+s[a+b]&255}let H=[p,_,f,x,T].join("|");if(!c.has(H))c.set(H,[]);c.get(H).push(I)});for(let m in i.turn){let y=h[m]=new gn,_=i.turn[m];y.matrixAutoUpdate=!1,y.userData={at:new L(..._.at),axis:new L(..._.axis),lit:new L(..._.lit||_.at),light:Array.from({length:16},(f,p)=>new L(..._.light.slice(3*p,3*p+3)))},l.add(y)}for(let[m,y]of c){let[_,f,p,k,x]=m.split("|"),T=y.reduce((E,j)=>E+j.s.v,0),D=y.reduce((E,j)=>E+j.s.I.length,0),A=new Float32Array(3*T),I=new Int8Array(4*T),H=new Uint8Array(4*T),S=new Uint8Array(4*T),b=_?null:new Uint8Array(3*T),C=k?new Float32Array(2*T):null,W=new Uint32Array(D),X=[],N=0,Y=0;for(let E of y){if(A.set(E.s.P,3*N),I.set(E.s.N,4*N),b)b.set(E.L,3*N);if(C)C.set(E.s.U,2*N);for(let[j,q]of[[H,E.col],[S,E.other]]){let he=[...q.map((oe)=>Math.round(255*Math.sqrt(oe))),255];for(let oe=0;oe<E.s.v;oe++)j.set(he,4*(N+oe))}for(let j=0;j<E.s.I.length;j++)W[Y+j]=E.s.I[j]+N;X.push([Y,E.s.I.length,t(E.name)]),N+=E.s.v,Y+=E.s.I.length}let G=new Kt;if(G.setAttribute("position",new pt(A,3)),G.setAttribute("normal",new pt(I,4,!0)),C)G.setAttribute("uv",new pt(C,2));else G.setAttribute("color",new pt(H,4,!0));if(b)G.setAttribute("svetlo",new pt(b,3,!0));G.setIndex(new pt(W,1));let J=new Rt(G,vv(new Ms({metalness:+p,roughness:+f,side:Ft,vertexColors:!k}),o,_&&h[_].userData));if(J.userData.parts=Yo(X,A,W),(_?h[_]:l).add(J),k)J.material.color.setRGB(...y[0].col),n(k,C.some((E)=>E>1.02)).then((E)=>{if(E)J.material.map=E,J.material.color.setScalar(+x),J.material.needsUpdate=!0});else d.push([J,new pt(S,4,!0),G.attributes.color,+p])}return{root:l,turn:h,colours:(m)=>{for(let[y,_,f,p]of d)y.geometry.setAttribute("color",m?_:f),y.material.metalness=m?0:p},mirror:Oc(i.okoli),tri:r.reduce((m,y)=>m+y.I.length/3,0)}}var Is=1,Vr=0.9661016949152542,Wc=-(Vr-Is)*59/6,jc=-Wc*6/30,Vc=Is-jc*3/73,$o={vlozeny:-12.543,obezne:-4.774,zverokruh:1.762},Qo=0,_v=400,yv=["Nevíme, nakolik tento řez zachycuje stroj po Briegelově opravě a nakolik Leowillův návrh obnovy. Hloubky všech dílů jsou odhad, výkres je jen čelní pohled.","We do not know how far this section records the movement after Briegel’s repair and how far it is Leowille’s proposal for a renewal. The depths of all parts are an estimate, as the drawing shows only a front view.","Wir wissen nicht, wie weit dieser Schnitt das Werk nach Briegels Reparatur zeigt und wie weit Leowilles Vorschlag zur Erneuerung. Die Tiefen aller Teile sind geschätzt, denn die Zeichnung zeigt nur die Vorderansicht."],Dn=["Tato část stojí, výkres neuvádí počty zubů.","This part stands still; the drawing gives no numbers of teeth.","Dieser Teil steht still, die Zeichnung nennt keine Zähnezahlen."],Xc={id:"1832",fov:20,speeds:[1,60,1440,8640,86400],speed:1440,carried:{vlozeny:"slunce",obezne:"slunce"},name:["Leowillův řez strojem, 1832","Leowille’s section drawing, 1832","Leowilles Schnittzeichnung, 1832"],notice:yv,about:["Rekonstrukce na základě textových a obrazových pramenů, především řezu, který 28. září 1832 podepsal olomoucký hodinář Ludwig Leowille. Výkres má u částí jen čísla, jejich názvy jsou náš výklad podle polohy a podle Jurendova popisu orloje z roku 1813. Měřítko je odvozené ze šířky výklenku a souhlasí s dochovanými koly. Odhadnuté jsou hloubky a tloušťky, zadní polovina rámů, materiály, barvy i rozmístění kolíků na válci zvonkohry. Líc v modelu není. Otevřené zůstává, zda řez kreslí stroj, jak ho Leowille našel, nebo jak ho chtěl postavit.","A reconstruction based on written and pictorial sources, above all the section signed by the Olomouc clockmaker Ludwig Leowille on 28 September 1832. The drawing labels the parts only with numbers; their names are our interpretation from their position and from Jurende’s description of the clock of 1813. The scale is derived from the width of the niche and agrees with the surviving wheels. Depths and thicknesses, the rear half of the frames, materials, colours and the arrangement of the pins on the barrel of the carillon are estimates. The front is not in the model. It remains open whether the section shows the movement as Leowille found it or as he wanted to build it.","Eine Rekonstruktion auf der Grundlage schriftlicher und bildlicher Quellen, vor allem des Schnitts, den der Olmützer Uhrmacher Ludwig Leowille am 28. September 1832 unterzeichnete. Die Zeichnung bezeichnet die Teile nur mit Nummern; ihre Namen sind unsere Deutung nach der Lage und nach Jurendes Beschreibung der Uhr von 1813. Der Maßstab ist aus der Breite der Nische abgeleitet und stimmt mit den erhaltenen Rädern überein. Tiefen und Stärken, die hintere Hälfte der Rahmen, Materialien, Farben und die Verteilung der Stifte auf der Walze des Glockenspiels sind geschätzt. Die Schauseite ist nicht im Modell. Offen bleibt, ob der Schnitt das Werk zeigt, wie Leowille es vorfand, oder wie er es bauen wollte."],moves:["Točí se jen dochovaná kola ukazovacího stroje, protože jen u nich známe počty zubů: 114, 118, 73, 59 a 30. Sluneční kolo se otočí jednou za den, měsíční 0,9661krát a kolo zvěrokruhu 1,0027krát. Pastorky se šesti a třemi zuby se nedochovaly, jejich počty jsou dopočtené.","Only the surviving wheels of the indicating work turn, because only for them do we know the numbers of teeth: 114, 118, 73, 59 and 30. The Sun wheel turns once a day, the Moon wheel 0.9661 times and the zodiac wheel 1.0027 times. The pinions of six and three have not survived; their numbers are calculated.","Es drehen sich nur die erhaltenen Räder des Zeigerwerks, denn nur bei ihnen kennen wir die Zähnezahlen: 114, 118, 73, 59 und 30. Das Sonnenrad dreht sich einmal am Tag, das Mondrad 0,9661-mal und das Tierkreisrad 1,0027-mal. Die Triebe mit sechs und drei Zähnen sind nicht erhalten, ihre Zahlen sind berechnet."],stands:["Ostatní kola, bití, zvonkohra, figury i závaží stojí. Výkres u nich zuby neuvádí a neříká, jak rychle se pohybovaly. Chybí i to, co nezakreslil: kyvadlo hlavního stroje, závaží bicího stroje a zvonkohry a záběr, kterým hlavní stroj poháněl ukazovací.","The other wheels, the striking, the carillon, the figures and the weights stand still. The drawing gives no teeth for them and does not say how fast they moved. What it does not show is missing here too: the pendulum of the main movement, the weights of the striking and the carillon, and the gear through which the main movement drove the indicating work.","Die übrigen Räder, Schlagwerk, Glockenspiel, Figuren und Gewichte stehen still. Die Zeichnung nennt bei ihnen keine Zähne und sagt nicht, wie schnell sie sich bewegten. Auch was sie nicht zeigt, fehlt hier: das Pendel des Hauptwerks, die Gewichte von Schlagwerk und Glockenspiel und der Eingriff, über den das Hauptwerk das Zeigerwerk trieb."],credits:["Model © 2026 David Knespl. Prameny: L. Leowille, výkres stroje z 28. září 1832, Státní okresní archiv Olomouc, Archiv města Olomouce, M1-1, inv. č. 318; Jurende’s Mährischer Wanderer, 1813; D. Knespl a Šimek, 2019; Vacková, bakalářská práce, Univerzita Palackého, 2023.","Model © 2026 David Knespl. Sources: L. Leowille, drawing of the movement, 28 September 1832, State District Archives Olomouc, Olomouc city archives, M1-1, inv. no. 318; Jurende’s Mährischer Wanderer, 1813; D. Knespl and Šimek, 2019; Vacková, bachelor’s thesis, Palacký University, 2023.","Modell © 2026 David Knespl. Quellen: L. Leowille, Zeichnung des Werks vom 28. September 1832, Staatliches Bezirksarchiv Olmütz, Stadtarchiv Olmütz, M1-1, Inv.-Nr. 318; Jurende’s Mährischer Wanderer, 1813; D. Knespl und Šimek, 2019; Vacková, Bachelorarbeit, Palacký-Universität, 2023."],status:["Točí se jen dochovaná kola ukazovacího stroje.","Only the surviving wheels of the indicating work turn.","Es drehen sich nur die erhaltenen Räder des Zeigerwerks."],TX:{aWheels:["Pustit den za deset sekund","Run a day in ten seconds","Einen Tag in zehn Sekunden laufen lassen"],shows:["Otáčky kol od začátku","Turns of the wheels since the start","Umdrehungen der Räder seit dem Start"]},acts:(e)=>({aWheels:()=>{e.speeds(8640),e.play(!0)}}),time:{low:Qo,high:_v,own:Qo,start:()=>Qo,plain:(e,{nr:t,say:n})=>{let i=Math.floor(e*24+0.000001);return n(["{d} d {h} h","{d} d {h} h","{d} T {h} Std."]).replace("{d}",Math.floor(i/24)).replace("{h}",i%24)}},side:{1832:{far:45,box:[[-3,0,-2.5],[3,13,1.5]]}},colours:{h:["Barvy dílů","Colours of the parts","Farben der Teile"],b:[["Podle materiálu","By material","Nach Material"],["Podle pramene","By source","Nach Quelle"]],list:[["#d59a3c",["Dochované kolo, průměr a počet zubů podle literatury","Surviving wheel, diameter and number of teeth from the literature","Erhaltenes Rad, Durchmesser und Zähnezahl nach der Literatur"]],["#3d79a8",["Funkci zná literatura, hlavně Jurende 1813, tvar je z výkresu","Function known from the literature, mainly Jurende 1813, shape from the drawing","Funktion aus der Literatur bekannt, vor allem Jurende 1813, Form aus der Zeichnung"]],["#a3a3a3",["Známe jen z výkresu","Known only from the drawing","Nur aus der Zeichnung bekannt"]],["#9c4038",["Doplněné nebo odhadnuté, výkres to neurčuje","Added or estimated, not determined by the drawing","Ergänzt oder geschätzt, durch die Zeichnung nicht bestimmt"]]]},pose:(e)=>({turn:{slunce:360*Is*e,mesic:360*Vr*e,zverokruh:360*Vc*e+$o.zverokruh,vlozeny:360*Wc*e+$o.vlozeny,obezne:360*jc*e+$o.obezne}}),shows:(e,{say:t,nr:n})=>[[t(["Sluneční kolo, 114 zubů","Sun wheel, 114 teeth","Sonnenrad, 114 Zähne"]),n(Is*e,2)],[t(["Měsíční kolo, 118 zubů","Moon wheel, 118 teeth","Mondrad, 118 Zähne"]),n(Vr*e,2)],[t(["Kolo zvěrokruhu, 73 zubů","Zodiac wheel, 73 teeth","Tierkreisrad, 73 Zähne"]),n(Vc*e,2)],[t(["Měsíc za Sluncem","Moon behind the Sun","Mond hinter der Sonne"]),Math.floor(ut(360*(Is-Vr)*e,360))+"°"]],stops:{celek:{b:["Celý stroj","Whole movement","Ganzes Werk"],h:["Stroj podle Leowillova řezu","The movement on Leowille’s section","Das Werk nach Leowilles Schnitt"],view:[[0,6.42,-0.8],[5.2,13.2],[0,0,1]],t:["Podle literatury se orloj zastavil roku 1823. Když ho chtěl magistrát obnovit, nakreslil mu hodinář Ludwig Leowille řez strojem. Díly označil jen čísly a jeho popis se zatím nenašel, názvy na této stránce jsou proto náš výklad.","According to the literature the clock stopped in 1823. When the town council wanted to renew it, the clockmaker Ludwig Leowille drew a section of the movement. He marked the parts only with numbers and his description has not been found yet, so the names on this page are our interpretation.","Nach der Literatur blieb die Uhr 1823 stehen. Als der Magistrat sie erneuern wollte, zeichnete ihm der Uhrmacher Ludwig Leowille einen Schnitt durch das Werk. Die Teile bezeichnete er nur mit Nummern, und seine Beschreibung ist bisher nicht gefunden; die Namen auf dieser Seite sind daher unsere Deutung."]},ukazovaci:{b:["Ukazovací stroj","Indicating work","Zeigerwerk"],h:["Ukazovací stroj","The indicating work","Das Zeigerwerk"],view:[[-0.12,5.12,-0.2],[2.3,1.35],[-0.3,0.1,1]],act:"aWheels",t:["Číslo VII na výkresu. Velká kola souhlasí rozměrem s koly dochovanými v muzeu, proto se v modelu točí. Kolo se 114 zuby neslo Slunce, kolo se 118 zuby Měsíc a kolo se 73 zuby zvěrokruh.","Number VII on the drawing. The large wheels agree in size with those that survive in the museum, so they turn in the model. The wheel with 114 teeth carried the Sun, the one with 118 teeth the Moon and the one with 73 teeth the zodiac.","Nummer VII der Zeichnung. Die großen Räder stimmen in der Größe mit den im Museum erhaltenen überein, deshalb drehen sie sich im Modell. Das Rad mit 114 Zähnen trug die Sonne, das mit 118 Zähnen den Mond und das mit 73 Zähnen den Tierkreis."]},hlavni:{b:["Hlavní stroj","Main movement","Hauptwerk"],h:["Hlavní stroj","The main movement","Das Hauptwerk"],view:[[-1.13,9.55,-1.1],[1.7,2.1],[-0.5,0.14,1]],status:Dn,t:["Číslo I: tři kola nad sebou, kotva a závaží na kladce. Svislý hřídel z něj vede nahoru k Měsíci a dolů k ukazovacímu stroji. Kyvadlo Leowille nenakreslil, v modelu proto chybí.","Number I: three wheels one above the other, an anchor and a weight on a pulley. A vertical arbor leads from it up to the Moon and down to the indicating work. Leowille did not draw a pendulum, so the model has none.","Nummer I: drei Räder übereinander, ein Anker und ein Gewicht an einer Rolle. Eine senkrechte Welle führt von ihm hinauf zum Mond und hinunter zum Zeigerwerk. Ein Pendel zeichnete Leowille nicht, daher fehlt es im Modell."]},mesic:{b:["Měsíc","Moon","Mond"],h:["Kotouč Měsíce","The Moon disc","Die Mondscheibe"],view:[[-0.35,10.42,-0.4],[2.5,1.9],[-0.35,0.06,1]],status:Dn,t:["Číslo XII je kotouč o průměru asi 1,4 m se dvěma terči. Podle Jurendeho ho poháněl hlavní stroj. Jak se pohyb z vodorovného hřídele na kotouč přenášel, výkres neukazuje.","Number XII is a disc about 1.4 m across with two roundels. According to Jurende it was driven by the main movement. The drawing does not show how the horizontal arbor turned the disc.","Nummer XII ist eine Scheibe von etwa 1,4 m Durchmesser mit zwei Kreisflächen. Nach Jurende trieb sie das Hauptwerk an. Wie die waagerechte Welle die Scheibe drehte, zeigt die Zeichnung nicht."]},biti:{b:["Bicí stroj","Striking movement","Schlagwerk"],h:["Bicí stroj","The striking movement","Das Schlagwerk"],view:[[1.6,9.65,-1.2],[1.6,2],[0.5,0.14,1]],status:Dn,t:["Číslo II má dvě kola, páky a táhlo vedoucí vzhůru. Zda odbíjelo hodiny, nebo čtvrti, z výkresu nepoznáme. Kruh nahoře může být zvon i kotouč. Závaží na výkresu chybí.","Number II has two wheels, levers and a rod leading upwards. The drawing does not reveal whether it struck the hours or the quarters. The circle at the top may be a bell or a disc. The weight is missing from the drawing.","Nummer II hat zwei Räder, Hebel und eine nach oben führende Zugstange. Ob es die Stunden oder die Viertel schlug, lässt die Zeichnung nicht erkennen. Der Kreis oben kann eine Glocke oder eine Scheibe sein. Das Gewicht fehlt auf der Zeichnung."]},zvonkohra:{b:["Zvonkohra","Carillon","Glockenspiel"],h:["Zvonkohra","The carillon","Das Glockenspiel"],view:[[0.25,6.82,-0.6],[2.2,1.25],[-0.22,0.26,1]],status:Dn,t:["Vlevo je válec s kolíky a zvonky, číslo VI, vpravo jeho vlastní stroj, číslo IIII. Výkres má asi 19 zvonků, Jurende napočítal 11. Skladby neznáme, kolíky jsou proto rozmístěné náhodně.","On the left is the pinned barrel with the bells, number VI, on the right its own movement, number IIII. The drawing has about 19 bells, while Jurende counted 11. The tunes are unknown, so the pins are placed at random.","Links ist die Stiftwalze mit den Glocken, Nummer VI, rechts ihr eigenes Werk, Nummer IIII. Die Zeichnung hat etwa 19 Glocken, Jurende zählte 11. Die Melodien sind unbekannt, die Stifte daher zufällig verteilt."]},figury:{b:["Figury","Figures","Figuren"],h:["Pohon figur","The drive of the figures","Der Antrieb der Figuren"],view:[[0,7.08,-0.62],[4.7,2.1],[0,0.2,1]],status:Dn,t:["Dva kolotoče, číslo XI, nosily figury. Podle Jurendeho to byli Tři králové a zvířata a poháněl je stroj zvonkohry. Pohyb na druhou stranu přenášel vodorovný hřídel, číslo III. Figury na výkresu nejsou.","Two carousels, number XI, carried figures. According to Jurende these were the Three Kings and the animals, driven by the movement of the carillon. A horizontal arbor, number III, took the motion to the other side. The drawing shows no figures.","Zwei Karusselle, Nummer XI, trugen Figuren. Nach Jurende waren es die Heiligen Drei Könige und die Tiere, angetrieben vom Werk des Glockenspiels. Eine waagerechte Welle, Nummer III, übertrug die Bewegung auf die andere Seite. Figuren zeigt die Zeichnung nicht."]},hodiny:{b:["Hodiny a čtvrti","Hours and quarters","Stunden und Viertel"],h:["Hodiny a čtvrti","Hours and quarters","Stunden und Viertel"],view:[[-1.6,5.08,-0.15],[1.5,1.8],[-0.35,0.1,1]],status:Dn,t:["Kola pod číslem IX leží přesně za dvěma malými ciferníky, které Leowille nakreslil na jiném listu. Horní ukazoval čtvrti, dolní hodiny. Poháněl je hlavní stroj.","The wheels under number IX lie exactly behind two small dials that Leowille drew on another sheet. The upper one showed the quarters, the lower one the hours. They were driven by the main movement.","Die Räder unter Nummer IX liegen genau hinter zwei kleinen Zifferblättern, die Leowille auf einem anderen Blatt zeichnete. Das obere zeigte die Viertel, das untere die Stunden. Angetrieben wurden sie vom Hauptwerk."]},tyden:{b:["Dny v týdnu","Days of the week","Wochentage"],h:["Týdenní kotouč","The weekly disc","Die Wochenscheibe"],view:[[1.55,5.5,-0.1],[2.1,1.5],[0.28,0.05,1]],status:Dn,t:["Číslo X je kotouč se sedmi poli, každý den ho o jedno posunula páka. Na výkresu jsou v polích vládci dnů se znaky planet, model je nemá.","Number X is a disc with seven fields; every day a lever moved it on by one. On the drawing the fields contain the rulers of the days with the signs of the planets, which the model leaves out.","Nummer X ist eine Scheibe mit sieben Feldern, die ein Hebel täglich um eines weiterschob. Auf der Zeichnung stehen darin die Tagesherrscher mit den Planetenzeichen, im Modell fehlen sie."]},sekundy:{b:["Sekundový stroj","Seconds movement","Sekundenwerk"],h:["Hodiny za sekundovým ciferníkem","The clock behind the seconds dial","Die Uhr hinter dem Sekundenzifferblatt"],view:[[1.9,3.1,-0.45],[1.3,4.1],[-0.4,0.08,1]],status:Dn,t:["Číslo V jsou samostatné hodiny s kyvadlem a závažím. Jurende přitom napsal, že sekundovou ručku pohání hlavní stroj. Buď se mýlil, nebo tyto hodiny někdo přidal později, anebo je navrhl teprve Leowille.","Number V is a separate clock with a pendulum and a weight. Yet Jurende wrote that the main movement drove the seconds hand. Either he was mistaken, or someone added this clock later, or it was Leowille’s own proposal.","Nummer V ist eine eigene Uhr mit Pendel und Gewicht. Jurende schrieb jedoch, das Hauptwerk treibe den Sekundenzeiger. Entweder irrte er, oder jemand fügte diese Uhr später hinzu, oder erst Leowille schlug sie vor."]},kalendar:{b:["Kalendář","Calendar","Kalender"],h:["Kalendářní deska","The calendar plate","Die Kalenderscheibe"],view:[[0,3.25,-0.1],[2,3.1],[0.28,0.08,1]],status:Dn,t:["Číslo VIII je otočná deska o průměru asi 1,55 m, model na ní žádné údaje nemá. Tyč nad ní vede k ukazovacímu stroji. Jak jím byla deska poháněná, výkres neukazuje.","Number VIII is a turning plate about 1.55 m across; the model shows no data on it. The rod above it leads to the indicating work. The drawing does not show how the plate was driven from there.","Nummer VIII ist eine drehbare Scheibe von etwa 1,55 m Durchmesser, im Modell ohne Angaben. Die Stange darüber führt zum Zeigerwerk. Wie die Scheibe von dort angetrieben wurde, zeigt die Zeichnung nicht."]}},sure:{v:["Dochovalo se v muzeu.","It survives in the museum.","Im Museum erhalten."],j:["Tuto část stroje zmiňuje Jurende roku 1813, tvar je z výkresu a hloubka je odhad.","Jurende mentions this part of the movement in 1813; the shape is from the drawing, the depth is an estimate.","Diesen Teil des Werks erwähnt Jurende 1813, die Form ist aus der Zeichnung, die Tiefe geschätzt."],k:["Funkce je podle Knespla a Šimka (2019), tvar je z výkresu. Jurende tu roku 1813 popisuje jiný ukazatel.","The function follows Knespl and Šimek (2019), the shape is from the drawing. In 1813 Jurende describes a different indicator here.","Die Funktion nach Knespl und Šimek (2019), die Form aus der Zeichnung. Jurende beschreibt hier 1813 eine andere Anzeige."],h:["Tloušťka i poloha jsou odhad.","Its thickness and place are an estimate.","Stärke und Lage sind geschätzt."],d:["Známe jen z výkresu, hloubka je odhad.","Known only from the drawing; the depth is an estimate.","Nur aus der Zeichnung bekannt, die Tiefe ist geschätzt."],q:["Výkres to neukazuje, díl je doplněný.","The drawing does not show it; the part is added.","Die Zeichnung zeigt es nicht, das Teil ist ergänzt."],o:["Nedochoval se, počet zubů je dopočtený.","It has not survived; the number of teeth is calculated.","Nicht erhalten, die Zähnezahl ist berechnet."],e:["Je to domněnka podle polohy.","This is an assumption from its position.","Das ist eine Vermutung nach der Lage."]},wide:new Set(["podlaha","stojka","nosnik"]),keys:[[/^VII_(slunecni)/,"k114"],[/^VII_mesicni/,"k118"],[/^VII_vnitrni/,"k59"],[/^VII_zverokruh/,"k73"],[/^VII_obezne/,"k30"],[/^VII_pastorek_6/,"k6"],[/^VII_pastorek_3/,"k3"],[/^VII_cep/,"cep"],[/^VII_osa/,"osa"],[/^VII_(mezikolo|hridel_mezikola)/,"mezikolo"],[/^VII_(hnaci|hridel_hnaciho)/,"hnaci"],[/^VIII_deska/,"deska"],[/^VIII_osa/,"osadesky"],[/^VIII_/,"tyc"],[/^VI_valec|^VI_hridel|^VI_celo/,"valec"],[/^VI_kolik/,"koliky"],[/^VI_zvonek/,"zvonky"],[/^VI_(paka|klaviatura)/,"klaviatura"],[/^VI_/,"stojanVI"],[/^I_kolo|^I_hridel/,"kolaI"],[/^I_(kotva)/,"kotvaI"],[/^I_svisly/,"svisly"],[/^I_druhy/,"druhy"],[/^I_(odber|venec)/,"odber"],[/^I_pastorek/,"pastorkyI"],[/^I_buben/,"bubenI"],[/^I_(zavazi|kladka|hak|lano)/,"zavaziI"],[/^I_/,"ramI"],[/^II_kolo|^II_hridel/,"kolaII"],[/^II_kotouc|^II_tahlo_kotouce/,"kruhII"],[/^II_(kladivo|paka_kladiva|tahlo_vzhuru)/,"kladivo"],[/^II_(paka|tahlo)/,"pakyII"],[/^II_/,"ramII"],[/^III_(cevnik|hridel_cevniku)/,"cevnik"],[/^III_/,"hridelIII"],[/^XI_kolo/,"kolotoc"],[/^XI_(hridel_[lp]|cep)/,"hridelXI"],[/^XI_/,"cevnikXI"],[/^IIII_vetrnik|^IIII_(hridel|pastorek)_vetrniku/,"vetrnik"],[/^IIII_(buben|lano)/,"bubenIIII"],[/^IIII_paka/,"pakaIIII"],[/^IIII_(kolo|pastorek|hridel)/,"kolaIIII"],[/^IIII_spojka/,"spojka"],[/^IIII_/,"ramIIII"],[/^V_(paka|vodorovne|uhlova)/,"vypousteni"],[/^V_snura/,"snury"],[/^V_kyvadlo/,"kyvadlo"],[/^V_(kolo|hridel)/,"kolaV"],[/^V_kotva/,"kotvaV"],[/^V_pastorek/,"pastorkyV"],[/^V_buben/,"bubenV"],[/^V_(zavazi|kladka|hak|lano)/,"zavaziV"],[/^V_/,"ramV"],[/^IX_(kolo_dolni|dolni_osa)/,"hodinyIX"],[/^IX_(kolo_horni|horni_osa)/,"ctvrtiIX"],[/^IX_/,"prevodIX"],[/^X_(kotouc|osa)/,"tyden"],[/^X_paprsek/,"paprsek"],[/^X_pero/,"pero"],[/^X_/,"pakaX"],[/^XII_mesic/,"terce"],[/^XII_(kotouc|pole|osa)/,"kotouc"],[/^XII_/,"prevodXII"],[/^podlaha/,"podlaha"],[/^stojka/,"stojka"],[/^nosnik/,"nosnik"],[/^(podstavec|konzola)/,"podstavec"]],help:{k114:["v",["Sluneční kolo, 114 zubů","Otočí se jednou za den a nese s sebou oběžné kolo. Průměr má 93 cm."],["Sun wheel, 114 teeth","It turns once a day and carries the planet wheel with it. It is 93 cm across."],["Sonnenrad, 114 Zähne","Es dreht sich einmal am Tag und trägt das Umlaufrad mit. Sein Durchmesser beträgt 93 cm."]],k118:["v",["Měsíční kolo, 118 zubů","Má o čtyři zuby víc než sluneční, proto se za ním denně opozdí o 12 stupňů."],["Moon wheel, 118 teeth","It has four teeth more than the Sun wheel, so it falls 12 degrees behind it every day."],["Mondrad, 118 Zähne","Es hat vier Zähne mehr als das Sonnenrad und bleibt daher täglich um 12 Grad hinter ihm zurück."]],k59:["v",["Vnitřní kolo, 59 zubů","Je spojené s měsíčním kolem a pohání vložený pastorek."],["Inner wheel, 59 teeth","It is joined to the Moon wheel and drives the inserted pinion."],["Inneres Rad, 59 Zähne","Es ist mit dem Mondrad verbunden und treibt den eingesetzten Trieb."]],k73:["v",["Kolo zvěrokruhu, 73 zubů","Za rok udělá o jednu otáčku víc než Slunce."],["Zodiac wheel, 73 teeth","In a year it makes one turn more than the Sun."],["Tierkreisrad, 73 Zähne","In einem Jahr macht es eine Umdrehung mehr als die Sonne."]],k30:["v",["Oběžné kolo, 30 zubů","Obíhá se slunečním kolem a vůči němu se otočí za 15 dní."],["Planet wheel, 30 teeth","It goes round with the Sun wheel and turns against it in 15 days."],["Umlaufrad, 30 Zähne","Es läuft mit dem Sonnenrad um und dreht sich ihm gegenüber in 15 Tagen einmal."]],k6:["o",["Vložený pastorek, 6 zubů","Přenáší pohyb z kola s 59 zuby na oběžné kolo. Na výkresu je to malý kroužek mezi nimi."],["Inserted pinion, 6 teeth","It passes the motion from the wheel with 59 teeth to the planet wheel. On the drawing it is a small circle between them."],["Eingesetzter Trieb, 6 Zähne","Er überträgt die Bewegung vom Rad mit 59 Zähnen auf das Umlaufrad. Auf der Zeichnung ist er ein kleiner Kreis dazwischen."]],k3:["o",["Pastorek, 3 zuby","Sedí na ose oběžného kola a posouvá zvěrokruh proti Slunci o jednu otáčku za rok."],["Pinion, 3 teeth","It sits on the axis of the planet wheel and moves the zodiac against the Sun by one turn a year."],["Trieb, 3 Zähne","Er sitzt auf der Achse des Umlaufrads und verschiebt den Tierkreis gegen die Sonne um eine Umdrehung im Jahr."]],cep:["q",["Čep oběžného kola","Nese ho sluneční kolo."],["Stud of the planet wheel","It is carried by the Sun wheel."],["Zapfen des Umlaufrads","Ihn trägt das Sonnenrad."]],osa:["q",["Osa ukazovacího stroje","Společná osa kol Slunce, Měsíce a zvěrokruhu."],["Axis of the indicating work","The common axis of the wheels of the Sun, the Moon and the zodiac."],["Achse des Zeigerwerks","Die gemeinsame Achse der Räder von Sonne, Mond und Tierkreis."]],mezikolo:["j",["Mezilehlé kolo","Mělo pohánět sluneční i měsíční kolo. Na výkresu je větší než dochovaný kus a zuby nemá, proto stojí."],["Intermediate wheel","It was to drive both the Sun wheel and the Moon wheel. On the drawing it is larger than the surviving piece and has no teeth, so it stands still."],["Zwischenrad","Es sollte Sonnen- und Mondrad treiben. Auf der Zeichnung ist es größer als das erhaltene Stück und hat keine Zähne, deshalb steht es still."]],hnaci:["j",["Hnací kolo","Sem měl přicházet pohyb od hlavního stroje. Záběr se svislým hřídelem Leowille nezakreslil."],["Driving wheel","Here the motion was to arrive from the main movement. Leowille did not draw how it meshed with the vertical arbor."],["Antriebsrad","Hier sollte die Bewegung vom Hauptwerk ankommen. Den Eingriff mit der senkrechten Welle zeichnete Leowille nicht."]],deska:["j",["Kalendářní deska","Otočná deska kalendáře. Její údaje model nemá."],["Calendar plate","The turning plate of the calendar. The model leaves out its data."],["Kalenderscheibe","Die drehbare Scheibe des Kalenders. Ihre Angaben fehlen im Modell."]],osadesky:["q",["Osa kalendářní desky","Deska se na ní otáčela."],["Axis of the calendar plate","The plate turned on it."],["Achse der Kalenderscheibe","Auf ihr drehte sich die Scheibe."]],tyc:["j",["Tyč ke kalendáři","Vede od ukazovacího stroje k desce. Jak s ní hýbala, výkres neukazuje."],["Rod to the calendar","It leads from the indicating work to the plate. The drawing does not show how it moved the plate."],["Stange zum Kalender","Sie führt vom Zeigerwerk zur Scheibe. Wie sie diese bewegte, zeigt die Zeichnung nicht."]],valec:["j",["Válec zvonkohry","Dřevěný válec o průměru asi 44 cm, kolíky na něm zvedají páky ke zvonkům."],["Barrel of the carillon","A wooden barrel about 44 cm across; its pins lift the levers to the bells."],["Walze des Glockenspiels","Eine Holzwalze von etwa 44 cm Durchmesser, ihre Stifte heben die Hebel zu den Glocken."]],koliky:["q",["Kolíky na válci","Určovaly melodii. Skladby neznáme, jejich rozmístění je proto náhodné."],["Pins on the barrel","They determined the tune. The tunes are unknown, so the pins are placed at random."],["Stifte auf der Walze","Sie bestimmten die Melodie. Die Melodien sind unbekannt, die Verteilung ist daher zufällig."]],zvonky:["j",["Zvonky","Výkres jich má asi 19, Jurende roku 1813 napočítal 11. Velikost a rozestupy jsou odhad."],["Bells","The drawing has about 19; in 1813 Jurende counted 11. Their size and spacing are an estimate."],["Glocken","Die Zeichnung hat etwa 19, Jurende zählte 1813 elf. Größe und Abstände sind geschätzt."]],klaviatura:["j",["Klaviatura","Páky, které kolíky zvedají a které tlučou do zvonků."],["Keyboard","Levers that are lifted by the pins and strike the bells."],["Klaviatur","Hebel, die von den Stiften gehoben werden und die Glocken anschlagen."]],stojanVI:["j",["Stojan zvonkohry","Nese válec, páky i zvonky."],["Stand of the carillon","It carries the barrel, the levers and the bells."],["Gestell des Glockenspiels","Es trägt Walze, Hebel und Glocken."]],kolaI:["j",["Kola hlavního stroje","Tři kola nad sebou, největší má průměr asi 49 cm. Počty zubů neznáme, věnce jsou proto hladké."],["Wheels of the main movement","Three wheels one above the other, the largest about 49 cm across. We do not know the numbers of teeth, so the rims are smooth."],["Räder des Hauptwerks","Drei Räder übereinander, das größte mit etwa 49 cm Durchmesser. Die Zähnezahlen sind unbekannt, die Kränze daher glatt."]],kotvaI:["j",["Kotva hlavního stroje","Řídila chod stroje. Kyvadlo k ní Leowille nenakreslil."],["Anchor of the main movement","It controlled the going of the movement. Leowille did not draw its pendulum."],["Anker des Hauptwerks","Er regelte den Gang des Werks. Das Pendel dazu zeichnete Leowille nicht."]],svisly:["j",["Svislý hřídel","Přenáší pohyb hlavního stroje nahoru k Měsíci a dolů k ukazovacímu stroji."],["Vertical arbor","It takes the motion of the main movement up to the Moon and down to the indicating work."],["Senkrechte Welle","Sie überträgt die Bewegung des Hauptwerks hinauf zum Mond und hinunter zum Zeigerwerk."]],druhy:["d",["Druhý svislý hřídel","K čemu sloužil, výkres neukazuje."],["Second vertical arbor","The drawing does not show what it was for."],["Zweite senkrechte Welle","Wozu sie diente, zeigt die Zeichnung nicht."]],odber:["j",["Odběr pohybu","Malé kolo na hřídeli velkého kola pohání věnce na svislých hřídelích."],["Take-off of the motion","A small wheel on the arbor of the great wheel drives the rims on the vertical arbors."],["Abnahme der Bewegung","Ein kleines Rad auf der Welle des Bodenrads treibt die Kränze auf den senkrechten Wellen."]],pastorkyI:["q",["Pastorky hlavního stroje","Spojují kola mezi sebou."],["Pinions of the main movement","They connect the wheels with one another."],["Triebe des Hauptwerks","Sie verbinden die Räder miteinander."]],bubenI:["q",["Buben hlavního stroje","Navíjí se na něj lano závaží."],["Drum of the main movement","The rope of the weight is wound on it."],["Trommel des Hauptwerks","Auf sie wird das Seil des Gewichts gewickelt."]],zavaziI:["j",["Závaží hlavního stroje","Visí na kladce a dvou pramenech lana. V modelu stojí."],["Weight of the main movement","It hangs from a pulley on two lengths of rope. In the model it stands still."],["Gewicht des Hauptwerks","Es hängt an einer Rolle und zwei Seilsträngen. Im Modell steht es still."]],ramI:["j",["Rám hlavního stroje","Asi 55 cm široký a 105 cm vysoký. Přední strana je z výkresu, zadní je doplněná."],["Frame of the main movement","About 55 cm wide and 105 cm high. The front is from the drawing, the rear is added."],["Rahmen des Hauptwerks","Etwa 55 cm breit und 105 cm hoch. Die Vorderseite ist aus der Zeichnung, die hintere ergänzt."]],kolaII:["d",["Kola bicího stroje","Dvě kola o průměru asi 33 a 28 cm."],["Wheels of the striking movement","Two wheels about 33 and 28 cm across."],["Räder des Schlagwerks","Zwei Räder von etwa 33 und 28 cm Durchmesser."]],kruhII:["e",["Kruh nad bicím strojem","Může to být zvon i kotouč, výkres to nerozlišuje."],["Circle above the striking movement","It may be a bell or a disc; the drawing does not tell."],["Kreis über dem Schlagwerk","Er kann eine Glocke oder eine Scheibe sein, die Zeichnung lässt es offen."]],kladivo:["e",["Táhlo vzhůru","Vede do klenby, nejspíš ke kladivu u zvonu. Kde končilo, výkres neukazuje."],["Rod leading upwards","It goes into the vault, probably to the hammer of a bell. The drawing does not show where it ended."],["Zugstange nach oben","Sie führt ins Gewölbe, wahrscheinlich zum Hammer einer Glocke. Wo sie endete, zeigt die Zeichnung nicht."]],pakyII:["e",["Páky bicího stroje","Nejspíš vypouštěly a zastavovaly bití."],["Levers of the striking movement","They probably released and stopped the striking."],["Hebel des Schlagwerks","Sie lösten das Schlagen wahrscheinlich aus und hielten es an."]],ramII:["d",["Rám bicího stroje","Přední strana je z výkresu, zadní je doplněná."],["Frame of the striking movement","The front is from the drawing, the rear is added."],["Rahmen des Schlagwerks","Die Vorderseite ist aus der Zeichnung, die hintere ergänzt."]],cevnik:["j",["Cévový pastorek","Přenáší pohyb z vodorovného hřídele na kolotoč figur."],["Lantern pinion","It passes the motion from the horizontal arbor to the carousel of figures."],["Hohltrieb","Er überträgt die Bewegung von der waagerechten Welle auf das Figurenkarussell."]],hridelIII:["j",["Vodorovný hřídel","Spojuje oba kolotoče, aby se točily zároveň."],["Horizontal arbor","It links the two carousels so that they turn together."],["Waagerechte Welle","Sie verbindet beide Karusselle, damit sie sich gemeinsam drehen."]],kolotoc:["j",["Kolotoč figur","Podle Jurendeho tu jezdili Tři králové a zvířata. Figury na výkresu nejsou."],["Carousel of figures","According to Jurende the Three Kings and the animals rode here. The drawing shows no figures."],["Figurenkarussell","Nach Jurende fuhren hier die Heiligen Drei Könige und die Tiere. Figuren zeigt die Zeichnung nicht."]],hridelXI:["j",["Hřídel kolotoče","Nese dolní a horní kolo."],["Arbor of the carousel","It carries the lower and the upper wheel."],["Welle des Karussells","Sie trägt das untere und das obere Rad."]],cevnikXI:["j",["Pohon kolotoče","Kuželová kola a cévový pastorek berou pohyb od stroje zvonkohry."],["Drive of the carousel","Bevel wheels and a lantern pinion take the motion from the movement of the carillon."],["Antrieb des Karussells","Kegelräder und ein Hohltrieb nehmen die Bewegung vom Werk des Glockenspiels ab."]],vetrnik:["j",["Větrník","Brzdí stroj zvonkohry, aby hrál rovnoměrně."],["Fly","It slows the movement of the carillon so that it plays evenly."],["Windfang","Er bremst das Werk des Glockenspiels, damit es gleichmäßig spielt."]],bubenIIII:["j",["Buben a lano zvonkohry","Lano vede vzhůru. Závaží na výkresu není, proto chybí i v modelu."],["Drum and rope of the carillon","The rope leads upwards. The weight is not on the drawing, so it is missing from the model too."],["Trommel und Seil des Glockenspiels","Das Seil führt nach oben. Das Gewicht fehlt auf der Zeichnung und daher auch im Modell."]],pakaIIII:["j",["Vypouštěcí páka","Drží stroj zvonkohry, dokud ho hlavní stroj nevypustí."],["Release lever","It holds the movement of the carillon until the main movement releases it."],["Auslösehebel","Er hält das Werk des Glockenspiels, bis das Hauptwerk es auslöst."]],kolaIIII:["j",["Kola stroje zvonkohry","Otáčela válcem i kolotoči figur. Počty zubů neznáme."],["Wheels of the carillon movement","They turned the barrel and the carousels of figures. The numbers of teeth are unknown."],["Räder des Glockenspielwerks","Sie drehten die Walze und die Figurenkarusselle. Die Zähnezahlen sind unbekannt."]],spojka:["j",["Spojka","Spojuje stroj s válcem zvonkohry a s pohonem kolotočů."],["Coupling","It connects the movement with the barrel of the carillon and the drive of the carousels."],["Kupplung","Sie verbindet das Werk mit der Walze des Glockenspiels und dem Antrieb der Karusselle."]],ramIIII:["j",["Rám stroje zvonkohry","Přední strana je z výkresu, zadní je doplněná."],["Frame of the carillon movement","The front is from the drawing, the rear is added."],["Rahmen des Glockenspielwerks","Die Vorderseite ist aus der Zeichnung, die hintere ergänzt."]],vypousteni:["e",["Páky vypouštění","Nejspíš předávaly povel mezi stroji, například ke spuštění zvonkohry."],["Release levers","They probably passed a signal between the movements, for example to start the carillon."],["Hebel der Auslösung","Sie gaben wahrscheinlich ein Signal zwischen den Werken weiter, etwa zum Start des Glockenspiels."]],snury:["d",["Šňůry","Patří k vypouštění. Odkud vedou tři šňůry vlevo nahoře, výkres neukazuje."],["Cords","They belong to the release. The drawing does not show where the three cords at the top left come from."],["Schnüre","Sie gehören zur Auslösung. Woher die drei Schnüre links oben kommen, zeigt die Zeichnung nicht."]],kyvadlo:["d",["Kyvadlo","Na výkresu je dlouhé asi 1,8 m, sekundové by mělo zhruba jeden metr. Zda je nakreslené v měřítku, nevíme."],["Pendulum","On the drawing it is about 1.8 m long; a seconds pendulum would be about one metre. We do not know whether it is drawn to scale."],["Pendel","Auf der Zeichnung ist es etwa 1,8 m lang, ein Sekundenpendel hätte rund einen Meter. Ob es maßstäblich gezeichnet ist, wissen wir nicht."]],kolaV:["d",["Kola sekundového stroje","Tři kola, horní leží přesně za středem sekundového ciferníku."],["Wheels of the seconds movement","Three wheels; the upper one lies exactly behind the centre of the seconds dial."],["Räder des Sekundenwerks","Drei Räder, das obere liegt genau hinter der Mitte des Sekundenzifferblatts."]],kotvaV:["d",["Kotva sekundového stroje","Propouští horní kolo po zubech podle kyvadla."],["Anchor of the seconds movement","It lets the upper wheel pass tooth by tooth in time with the pendulum."],["Anker des Sekundenwerks","Er lässt das obere Rad im Takt des Pendels Zahn um Zahn weiter."]],pastorkyV:["q",["Pastorky sekundového stroje","Spojují kola mezi sebou."],["Pinions of the seconds movement","They connect the wheels with one another."],["Triebe des Sekundenwerks","Sie verbinden die Räder miteinander."]],bubenV:["q",["Buben sekundového stroje","Jeho velikost je odvozená z rozteče lan."],["Drum of the seconds movement","Its size is derived from the distance between the ropes."],["Trommel des Sekundenwerks","Ihre Größe ist aus dem Abstand der Seile abgeleitet."]],zavaziV:["d",["Závaží sekundového stroje","Visí na kladce. V modelu stojí."],["Weight of the seconds movement","It hangs from a pulley. In the model it stands still."],["Gewicht des Sekundenwerks","Es hängt an einer Rolle. Im Modell steht es still."]],ramV:["d",["Rám sekundového stroje","Přední strana je z výkresu, zadní je doplněná."],["Frame of the seconds movement","The front is from the drawing, the rear is added."],["Rahmen des Sekundenwerks","Die Vorderseite ist aus der Zeichnung, die hintere ergänzt."]],hodinyIX:["j",["Kolo hodinové ručky","Leží za malým ciferníkem hodin."],["Wheel of the hour hand","It lies behind the small dial of the hours."],["Rad des Stundenzeigers","Es liegt hinter dem kleinen Zifferblatt der Stunden."]],ctvrtiIX:["j",["Kolo čtvrťové ručky","Leží za malým ciferníkem čtvrtí."],["Wheel of the quarter hand","It lies behind the small dial of the quarters."],["Rad des Viertelzeigers","Es liegt hinter dem kleinen Zifferblatt der Viertel."]],prevodIX:["j",["Převod k malým ciferníkům","Šikmý a svislý hřídel s kuželovými koly přivádějí pohyb hlavního stroje."],["Drive to the small dials","An inclined and a vertical arbor with bevel wheels bring the motion of the main movement."],["Antrieb der kleinen Zifferblätter","Eine schräge und eine senkrechte Welle mit Kegelrädern bringen die Bewegung des Hauptwerks."]],tyden:["k",["Týdenní kotouč","Každý den se posune o jedno ze sedmi polí."],["Weekly disc","Every day it moves on by one of its seven fields."],["Wochenscheibe","Jeden Tag rückt sie um eines ihrer sieben Felder weiter."]],paprsek:["d",["Hranice polí","Dělí kotouč na sedm dní. Vládce dnů, které v polích nakreslil Leowille, model nemá."],["Edge of a field","The lines divide the disc into seven days. The model leaves out the rulers of the days that Leowille drew in the fields."],["Grenze der Felder","Die Linien teilen die Scheibe in sieben Tage. Die Tagesherrscher, die Leowille in die Felder zeichnete, fehlen im Modell."]],pero:["d",["Pero západky","Přitlačuje západku ke kotouči."],["Spring of the click","It presses the click against the disc."],["Feder der Sperrklinke","Sie drückt die Klinke an die Scheibe."]],pakaX:["k",["Páka týdenního kotouče","Jednou za den posune kotouč, západka ho pak drží na místě."],["Lever of the weekly disc","Once a day it moves the disc on, and the click then holds it in place."],["Hebel der Wochenscheibe","Einmal am Tag schiebt er die Scheibe weiter, die Klinke hält sie dann fest."]],terce:["j",["Terč Měsíce","Dva terče na kotouči znázorňují Měsíc."],["Roundel of the Moon","The two roundels on the disc represent the Moon."],["Mondfläche","Die beiden Kreisflächen auf der Scheibe stellen den Mond dar."]],kotouc:["j",["Kotouč Měsíce","Měl ukazovat proměny Měsíce. V modelu stojí."],["Moon disc","It was to show the changes of the Moon. In the model it stands still."],["Mondscheibe","Sie sollte den Wandel des Mondes zeigen. Im Modell steht sie still."]],prevodXII:["j",["Převod k Měsíci","Kuželová kola a vodorovný hřídel od hlavního stroje. Jak otáčely kotoučem, výkres neukazuje."],["Drive to the Moon","Bevel wheels and a horizontal arbor from the main movement. The drawing does not show how they turned the disc."],["Antrieb des Mondes","Kegelräder und eine waagerechte Welle vom Hauptwerk. Wie sie die Scheibe drehten, zeigt die Zeichnung nicht."]],podlaha:["d",["Podlaha","Stroj stál ve třech patrech nad sebou."],["Floor","The movement stood on three floors one above the other."],["Boden","Das Werk stand auf drei Böden übereinander."]],stojka:["h",["Stojka","Svislý trám na okraji výklenku."],["Post","A vertical beam at the edge of the niche."],["Pfosten","Ein senkrechter Balken am Rand der Nische."]],nosnik:["d",["Trám","Nese desku kalendáře nebo kotouč Měsíce."],["Beam","It carries the calendar plate or the Moon disc."],["Balken","Er trägt die Kalenderscheibe oder die Mondscheibe."]],podstavec:["d",["Podstavec","Nese jeden ze strojů."],["Base","It carries one of the movements."],["Sockel","Er trägt eines der Werke."]]}};var bv=nn(1955,5,9,12),Zc=()=>{let e=Object.fromEntries(new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Prague",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23"}).formatToParts(new Date).map((t)=>[t.type,+t.value]));return nn(e.year,e.month,e.day,e.hour+e.minute/60+e.second/3600)},mi={merkur:[87.969,252.251],venuse:[224.701,181.98],zeme:[365.257,100.466],mars:[686.96,355.433],jupiter:[4332.59,34.352],saturn:[10757.7,50.077]},xv=Object.fromEntries("merkur venuse zeme mars jupiter saturn".split(" ").map((e,t)=>[e,360*(0.08+t*0.171)])),Sv=(e,t)=>ut(270-mi[e][1]-360/mi[e][0]*(t-0.5),360),Qi=(e)=>{let t=(ut(e,1)-0.5)*1440;return t>=-0.000001&&t<6?Math.max(0,t):null},Ps=(e,t,n)=>Math.min(1,Math.max(0,(e-t)/(n-t))),el=(e)=>e===null?{l:0,p:0}:{l:0.5*Ps(e,2.5,3)+0.5*Ps(e,4,5),p:0.5*Ps(e,2,2.5)+Ps(e,3,4)+0.5*Ps(e,4,5)},wv=[["kováři odbíjejí poledne","the smiths strike noon","die Schmiede schlagen Mittag"],["varhanová pastorále","an organ pastorale","eine Orgelpastorale"],["Za Náměšťó na kopečko, krátce pravá točna, pak levá","the song Za Náměšťó na kopečko, first the right turntable, then the left","das Lied Za Náměšťó na kopečko, erst die rechte Drehscheibe, dann die linke"],["Daleká, šeroká je cesta po Holomóc, pravá točna","the song Daleká, šeroká je cesta po Holomóc, the right turntable","das Lied Daleká, šeroká je cesta po Holomóc, die rechte Drehscheibe"],["Vrbe se nám zelenajó, obě točny proti sobě","the song Vrbe se nám zelenajó, both turntables against each other","das Lied Vrbe se nám zelenajó, beide Drehscheiben gegeneinander"],["kohout zakokrhá","the cock crows","der Hahn kräht"]],qc=["Polední hra","The noon play","Das Mittagsspiel"],zs=(e)=>new Date(Date.UTC(2000,0,1)+Math.floor(e)*86400000).getUTCFullYear(),Mv={hands:["Délka a tvar ručky jsou domněnka, oběžná doba ne.","The length and shape of the hand are conjecture, its period is not.","Länge und Form des Zeigers sind eine Vermutung, die Umlaufzeit nicht."]},$i=(e,t,n)=>["r",e,t,n],Je={id:"1955",fov:20,speeds:[1,10,60,1440,86400],name:["Dnešní orloj, 1955","Today’s clock, 1955","Die heutige Uhr, 1955"],notice:["Mozaiku, figury a kresby na ciferníkách model záměrně nezobrazuje, protože dílo Karla Svolinského a Marie Svolinské je chráněné autorským právem. Místo nich jsou jen jednobarevné plochy a jednoduché tvary.","The model deliberately leaves out the mosaic, the figures and the drawings on the dials, because the work of Karel Svolinský and Marie Svolinská is protected by copyright. In their place there are only plain surfaces and simple shapes.","Mosaik, Figuren und Zeichnungen auf den Zifferblättern zeigt das Modell absichtlich nicht, weil das Werk von Karel Svolinský und Marie Svolinská urheberrechtlich geschützt ist. An ihrer Stelle stehen nur einfarbige Flächen und einfache Formen."],about:["Líc orloje, který stojí na olomoucké radnici a byl odhalen 9. května 1955. Navrhl ho Karel Svolinský, sochařské předlohy figur vytvořila Marie Svolinská, hodinářem byl Konrád Schuster. Míry stavby a ciferníků jsou odečtené z fotografií. Radnice je ze společného modelu pro všechny podoby orloje a má stav z let 1863 až 1881. Jednobarevná stěna a jednoduché tvary nejsou podoba orloje.","The front of the clock that stands on the Olomouc town hall and was unveiled on 9 May 1955. It was designed by Karel Svolinský, Marie Svolinská made the sculptor’s models for the figures, and the clockmaker was Konrád Schuster. The measurements of the building and the dials are read from photographs. The town hall comes from the model shared by all versions of the clock and shows its state between 1863 and 1881. The plain wall and the simple shapes are not what the clock looks like.","Die Schauseite der Uhr, die am Olmützer Rathaus steht und am 9. Mai 1955 enthüllt wurde. Entworfen hat sie Karel Svolinský, die bildhauerischen Modelle der Figuren schuf Marie Svolinská, Uhrmacher war Konrád Schuster. Die Maße des Baus und der Zifferblätter sind aus Fotografien abgelesen. Das Rathaus stammt aus dem gemeinsamen Modell für alle Fassungen der Uhr und zeigt den Zustand zwischen 1863 und 1881. Die einfarbige Wand und die einfachen Formen sind nicht das Aussehen der Uhr."],moves:["Hodinová a minutová ručka ukazují nastavený čas, letopočet se přepne o silvestrovské půlnoci. Ručky planet obíhají proti směru hodin skutečnými oběžnými dobami a rovnoměrně, jejich postavení je dnešní výpočet. Od polohy na obloze se proto mohou lišit, nejvíc Merkur, asi o 20°. V poledne se otáčejí točny s figurami: pořadí a směr odpovídají orloji, rychlost a stejná délka částí jsou zvolené.","The hour and minute hands show the time that is set; the year changes at midnight on New Year’s Eve. The hands of the planets run counterclockwise with the true orbital periods and at a uniform speed; their positions are computed today. They may therefore differ from the real places of the planets, Mercury the most, by about 20°. At noon the turntables with the figures revolve: the order and the direction are those of the clock, the speed and the equal length of the parts are chosen.","Stunden- und Minutenzeiger zeigen die eingestellte Zeit, die Jahreszahl springt in der Silvesternacht um. Die Planetenzeiger laufen gegen den Uhrzeigersinn mit den wahren Umlaufzeiten und gleichmäßig, ihre Stellung ist heute berechnet. Von den wirklichen Örtern können sie deshalb abweichen, am meisten Merkur, um etwa 20°. Mittags drehen sich die Scheiben mit den Figuren: Reihenfolge und Drehsinn entsprechen der Uhr, Geschwindigkeit und gleiche Länge der Teile sind gewählt."],stands:["Čtyřiadvacetihodinová ručka, hvězdná mapa, kalendář s malými ciferníky a měsíční koule stojí, protože nevíme, jaký převod nebo krok je pohání. Kováři, hudebníci a kohout stojí také, model jejich podobu nezobrazuje.","The twenty-four-hour hand, the star map, the calendar with its small dials and the Moon ball stand still, because we do not know what gearing or step drives them. The smiths, the musicians and the cock stand still too; the model does not show what they look like.","Der Vierundzwanzigstundenzeiger, die Sternkarte, der Kalender mit seinen kleinen Zifferblättern und die Mondkugel stehen still, weil wir nicht wissen, welche Übersetzung oder welcher Schritt sie antreibt. Auch Schmiede, Musiker und Hahn stehen still, ihr Aussehen zeigt das Modell nicht."],credits:["Autoři orloje: Karel Svolinský, Marie Svolinská, hodinář Konrád Schuster; stojí na olomoucké radnici. Model © 2026 David Knespl. Prameny: A. Drábek, Olomoucký orloj, 1957; P. Zatloukal, Olomoucký orloj Karla Svolinského, 2001; D. Knespl, Chyba planetního číselníku olomouckého orloje, 2021.","Authors of the clock: Karel Svolinský, Marie Svolinská, clockmaker Konrád Schuster; it stands on the Olomouc town hall. Model © 2026 David Knespl. Sources: A. Drábek, Olomoucký orloj, 1957; P. Zatloukal, Olomoucký orloj Karla Svolinského, 2001; D. Knespl, Chyba planetního číselníku olomouckého orloje, 2021.","Urheber der Uhr: Karel Svolinský, Marie Svolinská, Uhrmacher Konrád Schuster; sie steht am Olmützer Rathaus. Modell © 2026 David Knespl. Quellen: A. Drábek, Olomoucký orloj, 1957; P. Zatloukal, Olomoucký orloj Karla Svolinského, 2001; D. Knespl, Chyba planetního číselníku olomouckého orloje, 2021."],status:["Postavení planet je dnešní výpočet.","The positions of the planets are computed today.","Die Stellung der Planeten ist heute berechnet."],TX:{aNoon:["Pustit polední hru","Start the noon play","Mittagsspiel starten"],aYear:["Ukázat Nový rok","Show New Year","Neujahr zeigen"]},time:{low:nn(1955,5,9),high:nn(2101,1,1)-0.000001,own:bv,now:Zc,start:Zc,ownName:["Odhalení 9. 5. 1955","Unveiling, 9 May 1955","Enthüllung 9. 5. 1955"],explain:["Po otevření ukazuje orloj dnešní datum a středoevropský čas.","When opened, the clock shows today’s date and Central European time.","Beim Öffnen zeigt die Uhr das heutige Datum und die mitteleuropäische Zeit."]},acts:(e)=>({aNoon:()=>{e.go(Math.floor(e.D)+0.5),e.speeds(10),e.play(!0)},aYear:()=>{let t=zs(e.D);e.go(nn(t+1,1,1)-0.00003472222222222222),e.speeds(1),e.play(!0)}}),side:{1955:{turn:1.25,far:75,ground:0.3,box:[[-24,0.3,-2],[30,34,4]]}},pose(e){let t=ut(e,1)*1440,n=el(Qi(e)),i=String(zs(e)),s={minuty:t*6-297/Math.PI,hodiny:t/2-570.6/Math.PI,tocna_l:360*n.l,tocna_p:-360*n.p};for(let r in mi)s[r]=Sv(r,e)-xv[r];return{turn:s,hide:(r)=>r.startsWith("rok")&&r[4]!==i[r[3]]}},caption:(e)=>{let t=Qi(e);return t===null?null:[0,1,2].map((n)=>`${qc[n]} ${Math.floor(t)+1}/6: ${wv[Math.floor(t)][n]}`)},shows:(e,{say:t,hm:n,day:i})=>[[t(["Hodiny a minuty","Hours and minutes","Stunden und Minuten"]),n],[t(["Datum na ručce Země","Date on the Earth hand","Datum am Erdzeiger"]),i({day:"numeric",month:"long"})],[t(["Letopočet","Year","Jahreszahl"]),String(zs(e))],[t(qc),Qi(e)===null?t(["ve 12 hodin","at 12 o’clock","um 12 Uhr"]):`${Math.floor(Qi(e))+1}/6`]],stops:{celek:{b:["Čelně","Front","Vorn"],h:["Dnešní orloj","Today’s clock","Die heutige Uhr"],view:[[0,7.05,0],[6.8,14.9],[0,0,1]],act:"aNoon",t:["Orloj Karla Svolinského ukazuje čas, postavení planet, kalendář a hvězdnou oblohu. V poledne hraje šest minut a v otvorech se objevují postavy řemesel a povolání.","Karel Svolinský’s clock shows the time, the positions of the planets, a calendar and the starry sky. At noon it plays for six minutes, and figures of trades and professions appear in the openings.","Die Uhr von Karel Svolinský zeigt die Zeit, die Stellung der Planeten, einen Kalender und den Sternenhimmel. Mittags spielt sie sechs Minuten lang, und in den Öffnungen erscheinen Figuren von Handwerken und Berufen."]},portal:{b:["Portál","Portal","Portal"],h:["Portál na radnici","The portal on the town hall","Das Portal am Rathaus"],view:[[0,10.5,1],[8.8,21.4],[-0.05,-0.08,1]],t:["Starý portál se zbořil a na jeho místě vznikla po roce 1950 kopie, postavená hlavně podle fotografií. Od starého portálu se liší: pilíře jsou v celé výšce rovné, ovály na nich sedí výš a oblouk je asi o 20 centimetrů vyšší.","The old portal was pulled down, and after 1950 a copy was built in its place, mainly from photographs. It differs from the old portal: the piers are flat over their whole height, the ovals on them sit higher and the arch is about 20 centimetres taller.","Das alte Portal wurde abgetragen, an seiner Stelle entstand nach 1950 eine Kopie, gebaut vor allem nach Fotografien. Vom alten Portal weicht sie ab: Die Pfeiler sind über die ganze Höhe gerade, die Ovale sitzen höher, und der Bogen ist etwa 20 Zentimeter höher."]},radnice:{b:["Radnice","Town hall","Rathaus"],h:["Radnice bez pozdějších úprav","The town hall without its later changes","Das Rathaus ohne spätere Umbauten"],view:[[4,11.5,0],[50,27],[-0.22,-0.09,1]],t:["Radnice je v modelu společná pro všechny podoby orloje a ukazuje stav z let 1863 až 1881. Pozdější přestavby jí chybějí, třeba obloukové výklady vlevo a zděné přízemí s terasou vpravo od portálu.","The town hall is shared by all versions of the clock and shows its state between 1863 and 1881. Later alterations are missing, such as the arched shop windows on the left and the masonry ground floor with a terrace to the right of the portal.","Das Rathaus ist allen Fassungen der Uhr gemeinsam und zeigt den Zustand zwischen 1863 und 1881. Spätere Umbauten fehlen, etwa die Bogenschaufenster links und das gemauerte Erdgeschoss mit Terrasse rechts vom Portal."]},cas:{b:["Hodiny a minuty","Hours and minutes","Stunden und Minuten"],h:["Levé ciferníky","The left dials","Die linken Zifferblätter"],view:[[-1.87,5.05,0],[1.65,2.65],[0.1,-0.05,1]],act:"aHour",t:["Nahoře minuty, dole hodiny, každé na vlastním ciferníku. Tak to má olomoucký orloj už od baroka.","Minutes above, hours below, each on a dial of its own. The Olomouc clock has been arranged this way since the Baroque.","Oben die Minuten, unten die Stunden, jeweils auf einem eigenen Zifferblatt. So hält es die Olmützer Uhr seit dem Barock."]},vpravo:{b:["24 hodin a hvězdy","24 hours and stars","24 Stunden und Sterne"],h:["Pravé ciferníky","The right dials","Die rechten Zifferblätter"],view:[[1.87,5.05,0],[1.65,2.65],[-0.1,-0.05,1]],t:["Nahoře ciferník s 24 hodinami, dole otočná mapa hvězd s drátěným obzorem. Oba stojí: nevíme, jestli horní ukazuje občanský, nebo hvězdný čas ani jakým převodem se mapa otáčí.","Above, a dial with 24 hours; below, a revolving map of the stars with a wire horizon. Both stand still: we do not know whether the upper one shows civil or sidereal time, nor what gearing turns the map.","Oben ein Zifferblatt mit 24 Stunden, unten eine drehbare Sternkarte mit einem Horizont aus Draht. Beide stehen still: Wir wissen nicht, ob das obere bürgerliche Zeit oder Sternzeit zeigt und mit welcher Übersetzung sich die Karte dreht."]},planety:{b:["Planety","Planets","Planeten"],h:["Planetární ciferník","The planetary dial","Das Planetenzifferblatt"],view:[[0,5.05,0],[2.55,2.55],[0.08,-0.05,1]],act:"aMoon",t:["Ve středu je Slunce a kolem něj obíhá šest ruček od Merkuru po Saturn. Datum ukazuje protizávaží ručky Země. Na skutečné desce jsou znamení zvěrokruhu proti kalendáři posunutá o jedno pole.","The Sun is in the centre, and six hands from Mercury to Saturn move around it. The counterweight of the Earth hand shows the date. On the real plate the signs of the zodiac are one field out of step with the calendar.","In der Mitte steht die Sonne, um sie laufen sechs Zeiger von Merkur bis Saturn. Das Datum zeigt das Gegengewicht des Erdzeigers. Auf der wirklichen Tafel sind die Tierkreiszeichen gegenüber dem Kalender um ein Feld verschoben."]},kalendar:{b:["Kalendář","Calendar","Kalender"],h:["Kalendář a letopočet","Calendar and year","Kalender und Jahreszahl"],view:[[-0.02,2.3,0],[2.65,2.95],[-0.06,0.03,1]],act:"aYear",t:["Deska má 365 polí a den na ní ukazuje pevná šipka vlevo. Uvnitř je den v týdnu, měsíc, den v měsíci a měsíční koule. Pod kalendářem je letopočet, který se přepíná na Nový rok.","The plate has 365 fields, and a fixed arrow on the left points to the day. Inside are the day of the week, the month, the day of the month and the Moon ball. Below the calendar is the year, which changes on New Year’s Day.","Die Tafel hat 365 Felder, den Tag zeigt ein fester Pfeil links. Innen stehen Wochentag, Monat, Monatstag und die Mondkugel. Unter dem Kalender steht die Jahreszahl, die zu Neujahr umspringt."]},figury:{b:["Figury","Figures","Figuren"],h:["Figury a kohout","The figures and the cock","Die Figuren und der Hahn"],view:[[0,7.12,0],[5.45,2.55],[0,-0.06,1]],act:"aNoon",t:["Nahoře stojí dva kováři a dva hudebníci, dole se na dvou točnách střídá dvanáct postav, uprostřed je kohout. V modelu jsou místo nich jen jednoduché tvary.","Above stand two smiths and two musicians; below, twelve figures take turns on two turntables, with a cock in the middle. In the model there are only simple shapes in their place.","Oben stehen zwei Schmiede und zwei Musiker, unten wechseln sich auf zwei Drehscheiben zwölf Gestalten ab, in der Mitte ist der Hahn. Im Modell stehen an ihrer Stelle nur einfache Formen."]},mozaika:{b:["Mozaika","Mosaic","Mosaik"],h:["Stěna bez mozaiky","The wall without the mosaic","Die Wand ohne Mosaik"],view:[[-1.2,7.05,0.3],[5.75,14.75],[0.62,-0.02,1]],t:["Skutečnou stěnu pokrývá skleněná mozaika s hanáckými zvyky, na bocích jsou v medailonech měsíce roku. Model ukazuje jen jejich místa: dělicí čáry a obrysy medailonů.","The real wall is covered with a glass mosaic of folk customs of the Haná region; on the sides, medallions hold the months of the year. The model shows only their places: the dividing lines and the outlines of the medallions.","Die wirkliche Wand bedeckt ein Glasmosaik mit Volksbräuchen der Hanna, an den Seiten stehen in Medaillons die Monate des Jahres. Das Modell zeigt nur ihre Plätze: die Trennlinien und die Umrisse der Medaillons."]}},sure:{r:Mv.hands,o:["Míry odečtené z fotografií.","Measurements read from photographs.","Maße aus Fotografien abgelesen."],d:["Rozměr je doložený.","The size is documented.","Die Größe ist belegt."],h:["Tvar a poloha jsou domněnka.","Its shape and place are conjecture.","Form und Lage sind eine Vermutung."],n:["Dnešní doplněk.","A present-day addition.","Heutige Ergänzung."],m:["Podoba z let 1863 až 1881, pozdější úpravy model nemá.","As it was between 1863 and 1881; the model leaves out later changes.","Zustand zwischen 1863 und 1881, spätere Umbauten fehlen im Modell."],x:["Zástupný tvar, skutečnou podobu model záměrně nezobrazuje.","A placeholder; the model deliberately does not show the real look.","Ein Platzhalter; das wirkliche Aussehen zeigt das Modell absichtlich nicht."]},wide:new Set(["stena","boky","namesti","portal","stitu","radnice","vez","okno","strecha"]),keys:[[/^Rucka_minuty|^(Deska|Lem|Kruznice|Deleni|Cislice)_minuty/,"minuty"],[/^Rucka_hodiny|^(Deska|Lem|Kruznice|Deleni|Cislice)_hodiny/,"hodiny"],[/_24_O$|_24_D$/,"h24"],[/hvezd/,"hvezdy"],[/^Rucka_Merkur/,"merkur"],[/^Rucka_Venuse/,"venuse"],[/^Rucka_Zeme/,"zeme"],[/^Rucka_Mars/,"mars"],[/^Rucka_Jupiter/,"jupiter"],[/^Rucka_Saturn/,"saturn"],[/^Slunce/,"slunce"],[/^Dvanact/,"pole"],[/^Deska_planetaria/,"deska"],[/planetaria/,"ram"],[/den_v_tydnu/,"tyden"],[/mesic_v_roce/,"mesic"],[/den_v_mesici/,"den"],[/^Mesicni_koule/,"koule"],[/^Pevna_sipka/,"sipka"],[/^(Ram|Zaves)_kalendare/,"ram"],[/^(Deska_kalendare|Deleni_365|Vnitrni_kruh)/,"kalendar"],[/^Ukazatel_roku|^Cislice_letopoctu/,"rok"],[/^Kovar_|^Kovadlina/,"kovari"],[/^Klarinet|^Trubac|^Pult/,"hudebnici"],[/^Kolotoc_L_[A-Z]/,"tocna"],[/^Kolotoc_P_[A-Z]/,"tocna"],...["tkadlena","reznik","bednar","matka","urednik","diskar","rolnice","kovar","zahradnik","hazenkarka","kopac","zednik"].map((e)=>[new RegExp(`^Kolotoc_._\\d_${e}`),e]),[/^Komora_kohouta|^Mriz_kohouta/,"mrizkohouta"],[/^Kohout/,"kohout"],[/^Komora/,"komora"],[/^Mriz_bez/,"mriz"],[/^Zadni_stena/,"stena"],[/^Bocni_steny/,"boky"],[/^Delici/,"cary"],[/^Obrys_medailonu/,"medailon"],[/^Podlaha/,"podlaha"],[/^Portal_(oval_stitu|ram_ovalu)/,"ovalstit"],[/^Oval_na/,"oval"],[/^Pokracovani_rad/,"strecha"],[/^(Stit_za|Portal_(stit|svitek|fronton|jehlan|podstavec|vaza|krytina_f|lem_stitu|lista_stitu|pas_stitu|pata_stitu|rimsa_frontonu|telo_rimsy_stitu))/,"stitu"],[/^(Celni|Lem_oblouku|Pilir|Rimsa|Bok_portalu|Spara|Zaklop|Portal)/,"portal"],[/^rad_cifernik/,"veznihodiny"],[/^rad_(vezicka|zvonicka|helma|krajka|ochoz|okno_veze|chrlic)/,"vez"],[/^rad_(okno|okenka|sklo|vikyr)/,"okno"],[/^rad_(tasky|hreben|uzlabi|vetrak|bedneni|podbiti|zlab)/,"strecha"],[/^rad_zem|^zem_/,"namesti"],[/^rad_/,"radnice"]],help:{minuty:["d",["Minuty","Ručka oběhne ciferník jednou za hodinu, stupnice má po pěti minutách číslice 5 až 60."],["Minutes","The hand goes round once an hour; the scale is numbered every five minutes from 5 to 60."],["Minuten","Der Zeiger läuft einmal in der Stunde um, die Skala trägt alle fünf Minuten die Ziffern 5 bis 60."]],hodiny:["d",["Hodiny","Ručka oběhne dvanáct hodin dvakrát za den."],["Hours","The hand goes round the twelve hours twice a day."],["Stunden","Der Zeiger umläuft die zwölf Stunden zweimal am Tag."]],h24:["d",["Ciferník s 24 hodinami","Ručka tu stojí: nevíme, jestli ukazuje občanský, nebo hvězdný čas."],["Dial with 24 hours","The hand stands still here: we do not know whether it shows civil or sidereal time."],["Zifferblatt mit 24 Stunden","Der Zeiger steht hier still: Wir wissen nicht, ob er bürgerliche Zeit oder Sternzeit zeigt."]],hvezdy:["x",["Hvězdná mapa","Otočná deska s oblohou, zlacený drát vyznačuje obzor. Převod neznáme, proto stojí."],["Star map","A revolving plate with the sky; a gilt wire marks the horizon. We do not know its gearing, so it stands still."],["Sternkarte","Eine drehbare Tafel mit dem Himmel, ein vergoldeter Draht bezeichnet den Horizont. Die Übersetzung kennen wir nicht, daher steht sie still."]],merkur:$i(["Ručka Merkuru","Oběhne Slunce za 88 dní."],["Mercury hand","It goes round the Sun in 88 days."],["Merkurzeiger","Er umläuft die Sonne in 88 Tagen."]),venuse:$i(["Ručka Venuše","Oběhne Slunce za 225 dní."],["Venus hand","It goes round the Sun in 225 days."],["Venuszeiger","Er umläuft die Sonne in 225 Tagen."]),zeme:$i(["Ručka Země","Oběhne Slunce za rok. Na orloji nese glóbus s Měsícem a její protizávaží ukazuje datum."],["Earth hand","It goes round the Sun in a year. On the clock it carries a globe with the Moon, and its counterweight shows the date."],["Erdzeiger","Er umläuft die Sonne in einem Jahr. An der Uhr trägt er einen Globus mit dem Mond, sein Gegengewicht zeigt das Datum."]),mars:$i(["Ručka Marsu","Oběhne Slunce za 687 dní."],["Mars hand","It goes round the Sun in 687 days."],["Marszeiger","Er umläuft die Sonne in 687 Tagen."]),jupiter:$i(["Ručka Jupiteru","Oběhne Slunce za necelých dvanáct let."],["Jupiter hand","It goes round the Sun in just under twelve years."],["Jupiterzeiger","Er umläuft die Sonne in knapp zwölf Jahren."]),saturn:$i(["Ručka Saturnu","Oběhne Slunce za dvacet devět a půl roku."],["Saturn hand","It goes round the Sun in twenty-nine and a half years."],["Saturnzeiger","Er umläuft die Sonne in neunundzwanzigeinhalb Jahren."]),slunce:["h",["Slunce","Stojí ve středu planetárního ciferníku."],["The Sun","It stands in the centre of the planetary dial."],["Die Sonne","Sie steht in der Mitte des Planetenzifferblatts."]],pole:["x",["Dvanáct polí zvěrokruhu","Na orloji jsou v nich znamení. Proti kalendáři jsou posunutá o jedno pole."],["Twelve fields of the zodiac","On the clock they hold the signs, which are one field out of step with the calendar."],["Zwölf Felder des Tierkreises","An der Uhr stehen darin die Zeichen. Gegenüber dem Kalender sind sie um ein Feld verschoben."]],deska:["x",["Deska planetárního ciferníku","Na orloji ji pokrývá malba s ročními dobami a prstencem měsíců."],["Plate of the planetary dial","On the clock it carries a painting with the seasons and a ring of the months."],["Tafel des Planetenzifferblatts","An der Uhr trägt sie eine Malerei mit den Jahreszeiten und einen Ring der Monate."]],ram:["o",["Rám velkého ciferníku","Rám z tombaku se sklem je nahoře zavěšený na pantu."],["Frame of the large dial","The tombac frame with its glass hangs on a hinge at the top."],["Rahmen des großen Zifferblatts","Der Tombakrahmen mit dem Glas hängt oben an einem Scharnier."]],kalendar:["x",["Kalendářní deska","Má 365 polí, den ukazuje pevná šipka vlevo. Smysl otáčení neznáme, proto deska stojí."],["Calendar plate","It has 365 fields; the fixed arrow on the left points to the day. We do not know which way it turns, so it stands still."],["Kalendertafel","Sie hat 365 Felder, den Tag zeigt der feste Pfeil links. Den Drehsinn kennen wir nicht, daher steht sie still."]],sipka:["h",["Pevná šipka","Ukazuje na kalendářní desce dnešní den."],["Fixed arrow","It points to the current day on the calendar plate."],["Fester Pfeil","Er zeigt auf der Kalendertafel den heutigen Tag."]],tyden:["h",["Den v týdnu","Malý ciferník se sedmi poli. Stojí, protože uspořádání neznáme."],["Day of the week","A small dial with seven fields. It stands still because we do not know its arrangement."],["Wochentag","Ein kleines Zifferblatt mit sieben Feldern. Es steht still, weil wir die Anordnung nicht kennen."]],mesic:["h",["Měsíc v roce","Malý ciferník s dvanácti poli. Stojí, protože uspořádání neznáme."],["Month","A small dial with twelve fields. It stands still because we do not know its arrangement."],["Monat","Ein kleines Zifferblatt mit zwölf Feldern. Es steht still, weil wir die Anordnung nicht kennen."]],den:["h",["Den v měsíci","Malý ciferník s 31 poli. Stojí, protože uspořádání neznáme."],["Day of the month","A small dial with 31 fields. It stands still because we do not know its arrangement."],["Monatstag","Ein kleines Zifferblatt mit 31 Feldern. Es steht still, weil wir die Anordnung nicht kennen."]],koule:["o",["Měsíční koule","Otáčením ukazuje, jak Měsíc dorůstá a ubývá. V modelu stojí."],["Moon ball","By turning it shows how the Moon waxes and wanes. In the model it stands still."],["Mondkugel","Durch ihre Drehung zeigt sie, wie der Mond zu- und abnimmt. Im Modell steht sie still."]],rok:["o",["Letopočet","Čtyři prstence s číslicemi se přepnou o půlnoci na Nový rok."],["Year","Four rings with figures change at midnight on New Year’s Day."],["Jahreszahl","Vier Ringe mit Ziffern springen zu Neujahr um Mitternacht um."]],kovari:["x",["Kováři u kovadliny","Odbíjejí čtvrti a celé hodiny."],["Smiths at the anvil","They strike the quarters and the hours."],["Schmiede am Amboss","Sie schlagen die Viertel und die vollen Stunden."]],hudebnici:["x",["Klarinetista a trumpetista","V poledne zvednou nástroje, když hraje pastorále."],["Clarinettist and trumpeter","At noon they raise their instruments while the pastorale plays."],["Klarinettist und Trompeter","Mittags heben sie die Instrumente, während die Pastorale spielt."]],tocna:["h",["Točna","V poledne na ní před otvory projíždí šest postav, levá zleva doprava, pravá zprava doleva."],["Turntable","At noon it carries six figures past the openings, the left one from left to right, the right one from right to left."],["Drehscheibe","Mittags trägt sie sechs Gestalten an den Öffnungen vorbei, die linke von links nach rechts, die rechte von rechts nach links."]],kohout:["x",["Kohout","Polední hru ukončí zakokrháním a mávnutím křídel."],["The cock","It ends the noon play by crowing and flapping its wings."],["Der Hahn","Er beendet das Mittagsspiel mit Krähen und Flügelschlag."]],mrizkohouta:["o",["Kruhová mříž","Za mříží stojí kohout."],["Round grille","Behind the grille stands the cock."],["Rundes Gitter","Hinter dem Gitter steht der Hahn."]],komora:["h",["Otvor s figurami","Komora ve zdi, ve které stojí postavy."],["Opening with figures","A chamber in the wall where the figures stand."],["Öffnung mit Figuren","Eine Kammer in der Wand, in der die Figuren stehen."]],mriz:["o",["Mříž před orlojem","Nízká kovaná mříž s brankou uprostřed. Její ozdoby model nemá."],["Railing before the clock","A low wrought-iron railing with a gate in the middle. The model leaves out its ornaments."],["Gitter vor der Uhr","Ein niedriges Schmiedegitter mit einer Pforte in der Mitte. Seine Verzierungen lässt das Modell weg."]],stena:["x",["Zadní stěna","Na orloji ji celou pokrývá skleněná mozaika."],["Back wall","On the clock a glass mosaic covers all of it."],["Rückwand","An der Uhr bedeckt sie ganz ein Glasmosaik."]],boky:["x",["Boky a klenba výklenku","I tady je na orloji mozaika."],["Sides and vault of the niche","On the clock the mosaic continues here."],["Seiten und Gewölbe der Nische","Auch hier trägt die Uhr das Mosaik."]],cary:["o",["Dělicí čára mozaiky","Odděluje pásy obrazů nad sebou."],["Dividing line of the mosaic","It separates the bands of pictures."],["Trennlinie des Mosaiks","Sie trennt die übereinanderliegenden Bildstreifen."]],medailon:["x",["Obrys medailonu","V medailonech na bocích jsou na orloji měsíce roku."],["Outline of a medallion","On the clock the medallions on the sides hold the months of the year."],["Umriss eines Medaillons","In den Medaillons an den Seiten stehen an der Uhr die Monate des Jahres."]],ovalstit:["x",["Ovál ve štítu","Na radnici je v něm orlice."],["Oval in the gable","On the town hall it holds an eagle."],["Oval im Giebel","Am Rathaus steht darin ein Adler."]],oval:["o",["Ovál na pilíři","Kamenný rám na líci pilíře."],["Oval on the pier","A stone frame on the face of the pier."],["Oval am Pfeiler","Ein steinerner Rahmen an der Stirn des Pfeilers."]],portal:["o",["Portál","Kopie starého portálu, postavená po roce 1950 hlavně podle fotografií."],["Portal","A copy of the old portal, built after 1950, mainly from photographs."],["Portal","Eine nach 1950 vor allem nach Fotografien gebaute Kopie des alten Portals."]],podlaha:["o",["Podlaha výklenku","Nízký stupeň, na kterém stojí mříž."],["Floor of the niche","A low step on which the railing stands."],["Boden der Nische","Eine niedrige Stufe, auf der das Gitter steht."]],stitu:["o",["Štít portálu","Stojí nad hlavní římsou, na bocích má voluty a jehlany."],["Gable of the portal","It stands above the main cornice, with volutes and obelisks at its sides."],["Giebel des Portals","Er steht über dem Hauptgesims, an den Seiten hat er Voluten und Obelisken."]],vez:["m",["Radniční věž a zvonička","Věž stojí vlevo od výklenku, vížka na bloku za štítem."],["Town hall tower and bell turret","The tower stands to the left of the niche, the turret on the block behind the gable."],["Rathausturm und Glockentürmchen","Der Turm steht links von der Nische, das Türmchen auf dem Block hinter dem Giebel."]],veznihodiny:["m",["Věžní hodiny","Ciferník na radniční věži, k orloji nepatří."],["Tower clock","A dial on the town hall tower; it does not belong to the astronomical clock."],["Turmuhr","Ein Zifferblatt am Rathausturm, es gehört nicht zur Kunstuhr."]],okno:["m",["Okno radnice","Vpravo od portálu byla okna později přestavěná a dnes sedí výš."],["Window of the town hall","To the right of the portal the windows were later rebuilt and now sit higher."],["Fenster des Rathauses","Rechts vom Portal wurden die Fenster später umgebaut und sitzen heute höher."]],strecha:["m",["Střecha radnice","Za štítem portálu je nízká, výš začíná blok s vlastním štítem."],["Roof of the town hall","Behind the gable of the portal it is low; higher up begins a block with a gable of its own."],["Dach des Rathauses","Hinter dem Giebel des Portals ist es niedrig, darüber beginnt ein Block mit eigenem Giebel."]],radnice:["m",["Radnice","Severní průčelí do náměstí."],["Town hall","The north front facing the square."],["Rathaus","Die Nordfront zum Platz."]],namesti:["",["Náměstí","Jen kulisa pod modelem."],["The square","Only a backdrop under the model."],["Der Platz","Nur Kulisse unter dem Modell."]],...Object.fromEntries(Object.entries({tkadlena:["Tkadlena","Weaver","Weberin"],reznik:["Řezník","Butcher","Fleischer"],bednar:["Bednář","Cooper","Böttcher"],matka:["Matka s dítětem","Mother with a child","Mutter mit Kind"],urednik:["Úředník","Clerk","Beamter"],diskar:["Diskař","Discus thrower","Diskuswerfer"],rolnice:["Selka","Farmer’s wife","Bäuerin"],kovar:["Kovář","Smith","Schmied"],zahradnik:["Zahradník","Gardener","Gärtner"],hazenkarka:["Házenkářka","Handball player","Handballspielerin"],kopac:["Kopáč","Digger","Erdarbeiter"],zednik:["Zedník","Bricklayer","Maurer"]}).map(([e,t])=>[e,["x",[t[0],"V poledne projíždí na točně před otvory."],[t[1],"At noon the figure passes the openings on the turntable."],[t[2],"Mittags fährt die Gestalt auf der Drehscheibe an den Öffnungen vorbei."]]]))}};var Xr=nn(1866,6,10,12),jr=-0.671875,Qc=-jr*17/10,Kc=-Qc*16/11,ed={A:1,W:jr,EF:Qc,GM:Kc,T:-jr*247/331,S:-jr*256/344,M:-Kc*148/509},Ls=(e)=>2*ed[e],td=Xr-0.5,nd=ut(280.46+0.9856474*td,360),Tv=ut(218.316+13.176396*td,360),nl=(e,t)=>(n)=>ut(t+360*Ls(e)*(n-Xr),360),Yc=nl("S",0),Ev=nl("T",nd),Jc=nl("M",ut(nd-Tv,360)),tl={slunce:258,mesic:195,zverokruh:207.3},$c={hodiny:304,minuty:48},Av=["Rozměr i poloha jsou odhad.","Its size and place are an estimate.","Größe und Lage sind geschätzt."],kv="1866",Wr="1866-soukoli",Ds="1866-stroj",Rv=(e,t)=>t(e,4).replace(/0+$/,"").replace(/[.,]$/,""),id={id:"1866",fov:20,speeds:[1,60,600,3600,86400],name:["První Holubův projekt, 1866","Holub’s first project, 1866","Holubs erstes Projekt, 1866"],notice:["Tento orloj nikdy nestál. Barvy, hloubka výklenku i ciferník ve štítu jsou odhad a sokl je o 0,90 m vyšší, než je nakreslený. Sochy a baldachýny jsou jen naznačené.","This clock was never built. The colours, the depth of the niche and the dial in the gable are estimates, and the plinth is 0.90 m higher than drawn. The statues and canopies are only hinted at.","Diese Uhr wurde nie gebaut. Farben, Tiefe der Nische und das Zifferblatt im Giebel sind geschätzt, der Sockel ist 0,90 m höher als gezeichnet. Figuren und Baldachine sind nur angedeutet."],about:["Rekonstrukce neprovedeného návrhu na základě textových a obrazových pramenů. Stroj navrhl Jan Holub, astronomické soukolí spočítal Gustav Schmidt a líc nakreslil malíř Bedřich Wachsmann. Rozměry líce jsou odečtené z výkresu asi na 5 cm, soukolí má Schmidtovy počty zubů. Hlavní stroj, měsíční koule a převody kalendáře v modelu nejsou, protože se jejich popis nedochoval. Výšky líce a soukolí spolu nesouhlasí a prameny neříkají, kde měly stroje stát, proto jsou oba stroje zvlášť.","A reconstruction of an unrealised design, based on written and pictorial sources. Jan Holub designed the movement, Gustav Schmidt calculated the astronomical gearing and the painter Bedřich Wachsmann drew the front. The measurements of the front are read from the drawing to within about 5 cm; the gearing has Schmidt’s numbers of teeth. The main movement, the Moon ball and the gearing of the calendar are missing from the model, because no description of them survives. The heights of the front and the gearing do not agree, and the sources do not say where the movements were to stand, so both are shown separately.","Eine Rekonstruktion eines nicht ausgeführten Entwurfs auf der Grundlage schriftlicher und bildlicher Quellen. Das Uhrwerk entwarf Jan Holub, das astronomische Räderwerk berechnete Gustav Schmidt, die Schauseite zeichnete der Maler Bedřich Wachsmann. Die Maße der Schauseite sind auf etwa 5 cm genau aus der Zeichnung abgelesen, das Räderwerk hat Schmidts Zähnezahlen. Hauptwerk, Mondkugel und Kalendergetriebe fehlen im Modell, weil ihre Beschreibung nicht erhalten ist. Die Höhen von Schauseite und Räderwerk passen nicht zusammen, und die Quellen sagen nicht, wo die Werke stehen sollten; deshalb sind beide für sich gezeigt."],moves:["Hodiny ve štítu ukazují nastavený čas. Sluneční ručka astrolábu oběhne jednou za den, měsíční 0,9661krát a zvěrokruh 1,0027krát, přesně podle počtů zubů ve Schmidtově soukolí. Postavení ručky a zvěrokruhu na začátku je dnešní výpočet, uspořádání podle pražského vzoru je předpoklad. U normálního stroje se točí jen jicí soukolí: poměr otáček určují počty zubů, rychlost je zvolená.","The clock in the gable shows the time that is set. The Sun hand of the astrolabe goes round once a day, the Moon hand 0.9661 times and the zodiac 1.0027 times, exactly as the numbers of teeth in Schmidt’s gearing require. The starting position of the hands and the zodiac is computed today; the arrangement on the Prague model is an assumption. In the normal movement only the going train turns: the ratio of the turns follows from the numbers of teeth, the speed is chosen.","Die Uhr im Giebel zeigt die eingestellte Zeit. Der Sonnenzeiger des Astrolabiums läuft einmal am Tag um, der Mondzeiger 0,9661-mal und der Tierkreis 1,0027-mal, genau nach den Zähnezahlen in Schmidts Räderwerk. Die Ausgangsstellung von Zeigern und Tierkreis ist heute berechnet, die Anordnung nach Prager Vorbild ist eine Annahme. Im Normaluhrwerk dreht sich nur das Gehwerk: Das Verhältnis der Drehungen folgt aus den Zähnezahlen, die Geschwindigkeit ist gewählt."],stands:["Kalendář stojí, protože jeho popis se nedochoval. U normálního stroje stojí obě bicí soukolí, stavěcí kotouč, krok i kyvadlo: jak na sebe navazovaly, z popisu nevíme a model ověřuje jen záběr kol.","The calendar stands still because its description is lost. In the normal movement both striking trains, the setting disc, the escapement and the pendulum stand still: the description does not tell us how they worked together, and the model checks only that the wheels mesh.","Der Kalender steht still, weil seine Beschreibung verloren ist. Im Normaluhrwerk stehen beide Schlagwerke, die Stellscheibe, die Hemmung und das Pendel still: Wie sie zusammenwirkten, geht aus der Beschreibung nicht hervor, und das Modell prüft nur den Eingriff der Räder."],credits:["Model © 2026 David Knespl. Prameny: J. Holub, nabídka z 10. června 1866, a snímek Wachsmannova výkresu, oboje Archiv města Olomouce, inv. č. 675; G. Schmidt, Ueber astronomische Uhren, 1868.","Model © 2026 David Knespl. Sources: J. Holub, offer of 10 June 1866, and a photograph of Wachsmann’s drawing, both in the Olomouc city archives, inv. no. 675; G. Schmidt, Ueber astronomische Uhren, 1868.","Modell © 2026 David Knespl. Quellen: J. Holub, Angebot vom 10. Juni 1866, und eine Aufnahme von Wachsmanns Zeichnung, beide im Stadtarchiv Olmütz, Inv.-Nr. 675; G. Schmidt, Ueber astronomische Uhren, 1868."],status:["Neprovedený návrh, rekonstrukce.","An unrealised design, a reconstruction.","Nicht ausgeführter Entwurf, Rekonstruktion."],TX:{aWork:["Pustit jicí soukolí","Start the going train","Gehwerk starten"],aSky:["Pustit den za minutu","Run a day in a minute","Einen Tag pro Minute laufen lassen"]},acts:(e)=>({aWork:()=>{e.speeds(60),e.play(!0)},aSky:()=>{e.speeds(1440),e.play(!0)}}),time:{low:nn(1866,1,1),high:nn(2101,1,1)-0.000001,own:Xr,now:Je.time.now,start:Je.time.now,ownName:["Nabídka 10. 6. 1866","The offer, 10 June 1866","Angebot, 10. 6. 1866"],explain:["Po otevření ukazují hodiny dnešní datum a středoevropský čas.","When opened, the clock shows today’s date and Central European time.","Beim Öffnen zeigt die Uhr das heutige Datum und die mitteleuropäische Zeit."]},side:{[kv]:{turn:1.25,far:75,ground:0.3,box:[[-24,0.3,-2],[30,34,4]]},[Wr]:{far:14},[Ds]:{far:16}},pose(e,t,n=0){if(t===Wr)return{turn:Object.fromEntries(Object.keys(ed).map((s)=>[s,360*Ls(s)*(e-Xr)]))};if(t===Ds){let s=n*360/5760;return{turn:{J_a:-s,J_b:12*s,J_c:-144*s}}}let i=ut(e,1)*1440;return{turn:{hodiny:i/2-$c.hodiny,minuty:6*i-$c.minuty,slunce:Yc(e)-tl.slunce,mesic:Jc(e)-tl.mesic,zverokruh:Ev(e)-90-tl.zverokruh}}},shows:(e,{say:t,nr:n,hm:i,scene:s})=>s===Ds?[[t(["Hlavní kolo","Great wheel","Bodenrad"]),"1"],[t(["Střední kolo","Centre wheel","Mittelrad"]),"12"],[t(["Krokové kolo","Escape wheel","Steigrad"]),"144"]]:s===Wr?[["A",2],["S",Ls("S")],["T",Ls("T")],["M",Ls("M")]].map(([r,a])=>[t({A:["Hodinová ručka","Hour hand","Stundenzeiger"],S:["Slunce","Sun","Sonne"],T:["Zvěrokruh","Zodiac","Tierkreis"],M:["Měsíc","Moon","Mond"]}[r]),t(["{}× za den","{}× a day","{}× am Tag"]).replace("{}",Rv(a,n))]):[[t(["Hodiny ve štítu","Clock in the gable","Uhr im Giebel"]),i],[t(["Stáří Měsíce na astrolábu","Age of the Moon on the astrolabe","Mondalter am Astrolabium"]),t(["{} dne","{} days","{} Tage"]).replace("{}",n(ut(Yc(e)-Jc(e),360)/360*29.5306))]],stops:{celek:{b:["Čelně","Front","Vorn"],h:["První Holubův projekt","Holub’s first project","Holubs erstes Projekt"],view:[[0,9.6,0],[8.6,20.2],[0,0,1]],t:["Novogotická skříň měla v obnoveném výklenku nést jen astroláb a kalendář, podle vzoru pražského orloje. Provedení překazila válka s Pruskem v létě 1866.","A neo-Gothic case in the restored niche was to carry only an astrolabe and a calendar, on the model of the Prague clock. The war with Prussia in the summer of 1866 prevented its construction.","Ein neugotisches Gehäuse in der erneuerten Nische sollte nur Astrolabium und Kalender tragen, nach dem Vorbild der Prager Uhr. Der Krieg mit Preußen im Sommer 1866 verhinderte die Ausführung."]},skrin:{b:["Skříň","Case","Gehäuse"],h:["Wachsmannova skříň","Wachsmann’s case","Wachsmanns Gehäuse"],view:[[0,6,0],[6,10.6],[-0.42,0.02,1]],t:["Malíř Bedřich Wachsmann nakreslil dvě skříně nad sebou, po stranách fiály a křídla s lomenými okny. Vlevo je starec s holí, vpravo anděl. Místo soch jsou v modelu jen hrubé tvary.","The painter Bedřich Wachsmann drew two cases one above the other, with pinnacles and wings with pointed windows at the sides. On the left is an old man with a staff, on the right an angel. In the model there are only rough shapes in place of the statues.","Der Maler Bedřich Wachsmann zeichnete zwei Gehäuse übereinander, an den Seiten Fialen und Flügel mit Spitzbogenfenstern. Links steht ein Greis mit Stab, rechts ein Engel. An der Stelle der Figuren hat das Modell nur grobe Formen."]},astrolab:{b:["Astroláb","Astrolabe","Astrolabium"],h:["Astroláb","The astrolabe","Das Astrolabium"],view:[[0,7.63,0],[2.9,2.9],[0.12,-0.04,1]],act:"aSky",t:["Na kruhu se 24 dílky ukazují ručky Slunce a Měsíce, mezi nimi obíhá výstředný kruh zvěrokruhu. Tvar ruček je odhad, jejich otáčky vycházejí ze Schmidtova soukolí.","The hands of the Sun and the Moon point to a circle with 24 divisions, and the eccentric ring of the zodiac moves between them. The shape of the hands is an estimate; their turns follow from Schmidt’s gearing.","Die Zeiger von Sonne und Mond weisen auf einen Kreis mit 24 Teilen, dazwischen läuft der exzentrische Ring des Tierkreises um. Die Form der Zeiger ist geschätzt, ihre Drehungen folgen aus Schmidts Räderwerk."]},kalendar:{b:["Kalendář","Calendar","Kalender"],h:["Kalendář","The calendar","Der Kalender"],view:[[0,4.87,0],[3,3],[-0.12,0.03,1]],t:["Dolní deska měla být kalendář s medailony. Holub ho v nabídce chválil jako nový a původní, jeho popis se ale nedochoval. V modelu proto stojí a medailony jsou jen naznačené.","The lower plate was to be a calendar with medallions. In his offer Holub praised it as new and original, but its description is lost. In the model it therefore stands still, and the medallions are only hinted at.","Die untere Tafel sollte ein Kalender mit Medaillons sein. Holub lobte ihn in seinem Angebot als neu und originell, doch die Beschreibung ist verloren. Im Modell steht er deshalb still, die Medaillons sind nur angedeutet."]},stit:{b:["Hodiny ve štítu","Clock in the gable","Uhr im Giebel"],h:["Normální hodiny","The normal clock","Die Normaluhr"],view:[[0,16.9,1.4],[6.4,6.2],[0.1,-0.22,1]],act:"aHour",t:["Komise v červnu 1866 zapsala, že na štít přijdou normální hodiny pro město s průsvitným ciferníkem. Jejich přesné místo, velikost a římské číslice jsou odhad.","In June 1866 the commission recorded that a normal clock for the town, with a translucent dial, would be placed on the gable. Its exact position, its size and the Roman numerals are an estimate.","Im Juni 1866 hielt die Kommission fest, dass am Giebel eine Normaluhr für die Stadt mit transparentem Zifferblatt angebracht werde. Ihre genaue Lage, die Größe und die römischen Ziffern sind geschätzt."]},radnice:{b:["Radnice","Town hall","Rathaus"],h:["Radnice kolem roku 1866","The town hall around 1866","Das Rathaus um 1866"],view:[[4,11.5,0],[50,27],[-0.22,-0.09,1]],t:["Výklenek s portálem stál na severní straně radnice mezi krámky. Radnice a portál jsou postavené podle fotografií z šedesátých let 19. století, stejně jako u dalších podob orloje.","The niche with its portal stood on the north side of the town hall between the shops. The town hall and the portal are built from photographs of the 1860s, as in the other versions of the clock.","Die Nische mit ihrem Portal stand an der Nordseite des Rathauses zwischen den Läden. Rathaus und Portal sind nach Fotografien der 1860er Jahre gebaut, wie bei den anderen Fassungen der Uhr."]},soukoli:{scene:Wr,b:["Astronomické soukolí","Astronomical gearing","Astronomisches Räderwerk"],h:["Schmidtovo soukolí","Schmidt’s gearing","Schmidts Räderwerk"],view:[[0,0.5,0.25],[1.9,2.5],[-0.42,0.2,1]],act:"aSky",notice:["Soukolí je ukázané zvlášť: prameny neříkají, kde mělo za lícem stát. Počty zubů a poloměry velkých kol jsou z pramene, rám a hřídele jsou odhad.","The gearing is shown on its own: the sources do not say where behind the front it was to stand. The numbers of teeth and the radii of the large wheels come from the source; the frame and the arbors are an estimate.","Das Räderwerk ist für sich gezeigt: Die Quellen sagen nicht, wo es hinter der Schauseite stehen sollte. Zähnezahlen und Radien der großen Räder stammen aus der Quelle, Rahmen und Wellen sind geschätzt."],status:["Rychlost kol vychází z nastaveného času a počtů zubů.","The speed of the wheels follows from the time that is set and the numbers of teeth.","Die Geschwindigkeit der Räder folgt aus der eingestellten Zeit und den Zähnezahlen."],t:["Profesor Gustav Schmidt spočítal pro Slunce, Měsíc a zvěrokruh tři velká kola s 344, 509 a 331 zuby. Podle jeho výpočtu by se postavení Slunce muselo opravit až za 1 100 let a Měsíce za 18 000 let.","Professor Gustav Schmidt calculated three large wheels with 344, 509 and 331 teeth for the Sun, the Moon and the zodiac. By his reckoning the position of the Sun would need correcting only after 1,100 years, that of the Moon after 18,000 years.","Professor Gustav Schmidt berechnete für Sonne, Mond und Tierkreis drei große Räder mit 344, 509 und 331 Zähnen. Nach seiner Rechnung müsste die Stellung der Sonne erst nach 1100 Jahren berichtigt werden, die des Mondes nach 18 000 Jahren."]},stroj:{scene:Ds,b:["Normální stroj","Normal movement","Normaluhrwerk"],h:["Holubův normální stroj","Holub’s normal movement","Holubs Normaluhrwerk"],view:[[0,-0.55,0.1],[1.7,3],[-0.4,0.12,1]],act:"aWork",notice:["Pozor, všechny rozměry a polohy tohoto stroje jsou odhad. Holub v nabídce vyjmenoval díly a počty zubů, výkresy Tab. I a II se ale nedochovaly. Prameny neříkají ani to, kde měl stroj stát.","Please note: all sizes and positions in this movement are an estimate. In his offer Holub listed the parts and the numbers of teeth, but the drawings, plates I and II, are lost. Nor do the sources say where the movement was to stand.","Achtung: Alle Maße und Lagen dieses Werks sind geschätzt. Holub nannte in seinem Angebot die Teile und die Zähnezahlen, die Zeichnungen, Tafel I und II, sind aber verloren. Auch wo das Werk stehen sollte, sagen die Quellen nicht."],status:["Rozměry a polohy jsou odhad, rychlost kol je zvolená.","Sizes and positions are an estimate, the speed of the wheels is chosen.","Maße und Lagen sind geschätzt, die Geschwindigkeit der Räder ist gewählt."],t:["Stroj s kyvadlem měl pohánět hodiny pro město a nejspíš řídit i celý orloj. Vlevo jsou čtvrti, uprostřed jicí soukolí a vpravo hodinové bití. Točí se jen jicí soukolí: na jednu otáčku hlavního kola připadá 144 otáček krokového.","This movement with a pendulum was to drive the clock for the town and probably also to control the whole astronomical clock. On the left are the quarters, in the middle the going train, on the right the hour striking. Only the going train turns: the escape wheel makes 144 turns to one of the great wheel.","Dieses Werk mit Pendel sollte die Uhr für die Stadt antreiben und wahrscheinlich auch die ganze Kunstuhr steuern. Links ist das Viertelschlagwerk, in der Mitte das Gehwerk, rechts das Stundenschlagwerk. Es dreht sich nur das Gehwerk: Auf eine Umdrehung des Bodenrads kommen 144 des Steigrads."]},jici:{scene:Ds,b:["Jicí soukolí","Going train","Gehwerk"],h:["Jicí soukolí","The going train","Das Gehwerk"],view:[[0,-0.05,0.1],[0.62,0.8],[-0.3,0.16,1]],act:"aWork",notice:["Pozor, všechny rozměry a polohy tohoto stroje jsou odhad. Holub v nabídce vyjmenoval díly a počty zubů, výkresy Tab. I a II se ale nedochovaly.","Please note: all sizes and positions in this movement are an estimate. In his offer Holub listed the parts and the numbers of teeth, but the drawings, plates I and II, are lost.","Achtung: Alle Maße und Lagen dieses Werks sind geschätzt. Holub nannte in seinem Angebot die Teile und die Zähnezahlen, die Zeichnungen, Tafel I und II, sind aber verloren."],status:["Rozměry a polohy jsou odhad, rychlost kol je zvolená.","Sizes and positions are an estimate, the speed of the wheels is chosen.","Maße und Lagen sind geschätzt, die Geschwindigkeit der Räder ist gewählt."],t:["Dvě kola se 120 zuby zabírají do pastorků s deseti zuby, krokové kolo má zubů dvacet. Holub krok popsal jako svůj vynález, volný kotvový krok poháněný závažím. Jeho tvar neznáme, proto kotva stojí.","Two wheels with 120 teeth drive pinions of ten; the escape wheel has twenty. Holub described the escapement as his own invention, a free anchor escapement driven by a weight. We do not know its shape, so the anchor stands still.","Zwei Räder mit 120 Zähnen greifen in Triebe mit zehn Zähnen, das Steigrad hat zwanzig. Holub beschrieb die Hemmung als seine Erfindung, eine freie Ankerhemmung mit Gewichtsantrieb. Ihre Form kennen wir nicht, daher steht der Anker still."]}},sure:{d:["Rozměr je odečtený z výkresu.","The size is read from the drawing.","Die Größe ist aus der Zeichnung abgelesen."],o:Av,v:["Počet zubů uvádí pramen.","The number of teeth is given in the source.","Die Zähnezahl steht in der Quelle."],j:["Díl jmenuje Holub, rozměr a poloha jsou odhad.","Holub names this part; its size and place are an estimate.","Holub nennt dieses Teil, Größe und Lage sind geschätzt."],z:["Počet zubů uvádí Holub, rozměr a poloha jsou odhad.","Holub gives the number of teeth; the size and place are an estimate.","Holub nennt die Zähnezahl, Größe und Lage sind geschätzt."],x:["Jen naznačený tvar.","Only a hint of the shape.","Nur angedeutete Form."],q:["Tvar je doplněný, pramen ho nepopisuje.","The shape is added; the source does not describe it.","Die Form ist ergänzt, die Quelle beschreibt sie nicht."],f:["Podle fotografií z 19. století.","After photographs of the 19th century.","Nach Fotografien des 19. Jahrhunderts."]},wide:new Set(["stena","boky","radnice","namesti","strecha","kram","okno","vez","portal","stitu","podlaha"]),keys:[[/^normalni_hodiny_rucka/,"ruckahodin"],[/^normalni_hodiny/,"hodiny"],[/^w_astrolab_rucka_slunce/,"slunce"],[/^w_astrolab_rucka_mesice/,"mesic"],[/^w_astrolab_ekliptika/,"zverokruh"],[/^w_astrolab_(hodinovy|znacky)/,"kruh24"],[/^w_astrolab_obratniky/,"obratniky"],[/^w_astrolab_(deska|ram)/,"deska"],[/^w_kalendar_medailon_/,"rohy"],[/^w_kalendar_(medailony|kotouc)/,"medailony"],[/^w_kalendar_mesice/,"mesice"],[/^w_kalendar_ukazatel/,"ukazatel"],[/^w_kalendar_(deska|venec)/,"kalendar"],[/^w_(astrolab|kalendar)_skrin|^w_rimsa_mezi/,"skrin"],[/^w_(osli|vrchol)/,"osli"],[/^w_galerie/,"galerie"],[/^w_fiala/,"fiala"],[/^w_socha_starec/,"starec"],[/^w_socha_andel/,"andel"],[/^w_(konzola|baldachyn)/,"baldachyn"],[/^w_erb/,"erb"],[/^w_kridlo/,"kridlo"],[/^w_sokl/,"sokl"],[/^w_podstavec/,"podstavec"],[/^w_oblouk/,"vlys"],[/^w_vyklenek/,"pas"],[/^zadni_stena/,"stena"],[/^(bok_v|klenba)/,"boky"],[/^(zidka|deska_zidky|dno)/,"podlaha"],[/^rad_(cifernik)/,"veznihodiny"],[/^rad_(vezicka|zvonicka|helma|krajka|ochoz|okno_veze|chrlic)/,"vez"],[/^rad_(kram|napis|pilir|bok_kramu|okenice|poprsen|terasa|orel)/,"kram"],[/^rad_(okno|okenka|sklo|vikyr)/,"okno"],[/^rad_(tasky|hreben|uzlabi|vetrak|bedneni|podbiti|zlab)/,"strecha"],[/^rad_zem|^zem_/,"namesti"],[/^rad_/,"radnice"],[/^(stit|svitek|fronton|jehlan|podstavec_|koule_|vaza|krytina_f|lem_stitu|lista_stitu|pas_stitu|pata_stitu|rimsa_frontonu|telo_rimsy_stitu)/,"stitu"],[/^(bedneni|hlava|kapka|kartus|krakorec|lista|nos|odstupek|oval|pas_pilire|patni|pilir|ram_|rimsa|stena_nad|tasky|telo)/,"portal"],[/^A_/,"A"],[/^B_/,"B"],[/^C_kolo_64/,"C"],[/^W_/,"W"],[/^T_pastorek/,"Tp"],[/^S_pastorek/,"Sp"],[/^M_pastorek|^GM_/,"Mp"],[/^[DEFG]F?_/,"D"],[/^T_kolo/,"Tk"],[/^S_kolo/,"Sk"],[/^M_kolo/,"Mk"],[/^(T_hridel|S_trubka|M_trubka)/,"trubky"],[/^(deska_zadni|deska_predni|sloupek_[lp]|podstavec$|lozisko)/,"ram"],[/^(deska_a|sloupek_\d)/,"ramA"],[/^kamenny/,"nosnik"],[/^zavesny/,"zaves"],[/^kyvadlo/,"kyvadlo"],[/^[CJH]_(valec|sroubovy|rohatka|hridel_a)/,"valec"],[/^[CJH]_(drat_zavazi|kladka|zavazi)/,"zavazi"],[/^J_kolo_a/,"Ja"],[/^J_(kolo_b|pastorek_b|hridel_b)/,"Jb"],[/^J_(krokove|pastorek_10|hridel_c)/,"Jc"],[/^J_vetrnik/,"Jv"],[/^J_(kotva|hridel_kotvy|vidlice)/,"kotva"],[/^J_(remont|cep)/,"remontoar"],[/^f_/,"f"],[/^tyc_/,"tyc"],[/^C_(kolo|pastorek|hridel_b|hridel_vetrnik|vetrnik|zdvihaci)/,"ctvrti"],[/^H_(pastorek_d|zapadaci|cep)/,"pocitadlo"],[/^H_(kolo|pastorek|hridel_b|hridel_vetrnik|vetrnik|zdvihaci)/,"hodinybici"],[/_(zdvih_kladiva|hridel_kladiva|drat_ke)/,"kladivo"],[/^[CH]_/,"paky"]],help:{ruckahodin:["o",["Ručky normálních hodin","Ukazují nastavený čas."],["Hands of the normal clock","They show the time that is set."],["Zeiger der Normaluhr","Sie zeigen die eingestellte Zeit."]],hodiny:["o",["Normální hodiny ve štítu","Průsvitný ciferník na štítu dokládá zpráva komise z června 1866, jeho vzhled ne."],["Normal clock in the gable","The commission’s report of June 1866 records a translucent dial on the gable, but not what it looked like."],["Normaluhr im Giebel","Ein transparentes Zifferblatt am Giebel belegt der Kommissionsbericht vom Juni 1866, sein Aussehen nicht."]],slunce:["o",["Sluneční ručka","Oběhne jednou za den. Slunce je v modelu na ručce pevně."],["Sun hand","It goes round once a day. In the model the Sun is fixed on the hand."],["Sonnenzeiger","Er läuft einmal am Tag um. Im Modell sitzt die Sonne fest auf dem Zeiger."]],mesic:["o",["Měsíční ručka","Oběhne za 24 hodin a 50 minut. Koule na ní měla ukazovat i fázi, v modelu se neotáčí."],["Moon hand","It goes round in 24 hours and 50 minutes. Its ball was also to show the phase; in the model it does not turn."],["Mondzeiger","Er läuft in 24 Stunden und 50 Minuten um. Die Kugel sollte auch die Phase zeigen, im Modell dreht sie sich nicht."]],zverokruh:["d",["Zvěrokruh","Výstředný kruh oběhne za 23 hodin a 56 minut. Znamení na něm model nemá."],["Zodiac","The eccentric ring goes round in 23 hours and 56 minutes. The model leaves out its signs."],["Tierkreis","Der exzentrische Ring läuft in 23 Stunden und 56 Minuten um. Seine Zeichen fehlen im Modell."]],kruh24:["d",["Hodinový kruh","Má 24 dílků, poledne je nahoře. Číslice model nemá."],["Hour circle","It has 24 divisions, with noon at the top. The model has no numerals."],["Stundenkreis","Er hat 24 Teile, Mittag ist oben. Ziffern hat das Modell nicht."]],obratniky:["d",["Kruhy na desce astrolábu","Na astrolábu značí rovník a oba obratníky."],["Circles on the plate of the astrolabe","On an astrolabe they mark the equator and the two tropics."],["Kreise auf der Tafel des Astrolabiums","Auf einem Astrolabium bezeichnen sie den Äquator und die beiden Wendekreise."]],deska:["d",["Deska a rám astrolábu","Průměr vnějšího věnce je 2,36 m."],["Plate and frame of the astrolabe","The outer ring is 2.36 m across."],["Tafel und Rahmen des Astrolabiums","Der äußere Ring misst 2,36 m im Durchmesser."]],rohy:["x",["Medailon v rohu","Čtyři kruhové medailony lemují kalendář."],["Medallion in the corner","Four round medallions surround the calendar."],["Medaillon in der Ecke","Vier runde Medaillons umgeben den Kalender."]],medailony:["x",["Kalendářní kotouč s medailony","Co na nich mělo být, z výkresu nepoznáme."],["Calendar disc with medallions","The drawing does not reveal what they were to show."],["Kalenderscheibe mit Medaillons","Was sie zeigen sollten, lässt die Zeichnung nicht erkennen."]],mesice:["d",["Prstenec kalendáře","Obklopuje tmavý kotouč. Stupnici model nemá, protože ji žádný pramen nepopisuje."],["Ring of the calendar","It surrounds the dark disc. The model has no scale, because no source describes one."],["Ring des Kalenders","Er umgibt die dunkle Scheibe. Eine Skala hat das Modell nicht, weil keine Quelle sie beschreibt."]],ukazatel:["o",["Ukazatel kalendáře","Stojí, pohon kalendáře neznáme."],["Pointer of the calendar","It stands still; we do not know what drove the calendar."],["Zeiger des Kalenders","Er steht still, den Antrieb des Kalenders kennen wir nicht."]],kalendar:["d",["Deska a věnec kalendáře","Průměr věnce je 2,49 m."],["Plate and rim of the calendar","The rim is 2.49 m across."],["Tafel und Kranz des Kalenders","Der Kranz misst 2,49 m im Durchmesser."]],skrin:["d",["Skříň","Dvě skříně nad sebou jsou široké 2,70 m, nahoře je astroláb a dole kalendář."],["Case","The two cases, one above the other, are 2.70 m wide: the astrolabe above, the calendar below."],["Gehäuse","Die beiden Gehäuse übereinander sind 2,70 m breit, oben das Astrolabium, unten der Kalender."]],osli:["d",["Oslí oblouk s křížkem","Prohnutý oblouk nad astrolábem končí kamenným křížkem."],["Ogee arch with a cross","The curved arch above the astrolabe ends in a stone cross."],["Eselsrücken mit Kreuz","Der geschweifte Bogen über dem Astrolabium endet in einem steinernen Kreuz."]],galerie:["d",["Galerie","Řada sedmi lomených oblouků nad skříní."],["Gallery","A row of seven pointed arches above the case."],["Galerie","Eine Reihe von sieben Spitzbogen über dem Gehäuse."]],fiala:["d",["Fiála","Štíhlá gotická věžička s kraby."],["Pinnacle","A slender Gothic turret with crockets."],["Fiale","Ein schlankes gotisches Türmchen mit Krabben."]],starec:["x",["Stařec s holí","Koho představuje, z výkresu nevíme."],["Old man with a staff","The drawing does not tell us whom he represents."],["Greis mit Stab","Wen er darstellt, geht aus der Zeichnung nicht hervor."]],andel:["x",["Anděl","Protějšek starce na levé straně."],["Angel","The counterpart of the old man on the left."],["Engel","Das Gegenstück zum Greis auf der linken Seite."]],baldachyn:["x",["Konzola a baldachýn","Nesou a kryjí sochu."],["Console and canopy","They support and shelter the statue."],["Konsole und Baldachin","Sie tragen und bedecken die Figur."]],erb:["d",["Erb","Štít na zadní stěně výklenku, znamení na něm model nemá."],["Coat of arms","A shield on the back wall of the niche; the model leaves out its charge."],["Wappen","Ein Schild an der Rückwand der Nische, sein Bild fehlt im Modell."]],kridlo:["d",["Boční křídlo","Dvě lomená okna s mříží vyplňují místo mezi skříní a stěnou."],["Side wing","Two pointed windows with lattices fill the space between the case and the wall."],["Seitenflügel","Zwei Spitzbogenfenster mit Gitter füllen den Raum zwischen Gehäuse und Wand."]],podstavec:["d",["Podstavec skříně","Hladký podstavec s římsou."],["Base of the case","A plain base with a cornice."],["Unterbau des Gehäuses","Ein glatter Unterbau mit Gesims."]],sokl:["",["Zvýšený sokl","Tuto část Wachsmann nekreslí. Výkres počítá s nižším výklenkem, model proto stojí o 0,90 m výš."],["Raised plinth","Wachsmann does not draw this part. The drawing assumes a lower niche, so the model stands 0.90 m higher."],["Erhöhter Sockel","Diesen Teil zeichnet Wachsmann nicht. Die Zeichnung rechnet mit einer niedrigeren Nische, daher steht das Modell 0,90 m höher."]],vlys:["d",["Vlys pod obloukem","Zdobí hranu výklenku. Jeho drobné tvary jsou jen naznačené."],["Frieze under the arch","It decorates the edge of the niche. Its small forms are only hinted at."],["Fries unter dem Bogen","Er schmückt die Kante der Nische. Seine kleinen Formen sind nur angedeutet."]],pas:["d",["Římsa na zadní stěně","Vodorovný pás po obou stranách skříně."],["Cornice on the back wall","A horizontal band on both sides of the case."],["Gesims an der Rückwand","Ein waagerechtes Band zu beiden Seiten des Gehäuses."]],stena:["f",["Zadní stěna výklenku","Hladká stěna za skříní."],["Back wall of the niche","The plain wall behind the case."],["Rückwand der Nische","Die glatte Wand hinter dem Gehäuse."]],boky:["f",["Boky a klenba výklenku","Šířka výklenku je 5,78 m, hloubka je odhad."],["Sides and vault of the niche","The niche is 5.78 m wide; its depth is an estimate."],["Seiten und Gewölbe der Nische","Die Nische ist 5,78 m breit, ihre Tiefe ist geschätzt."]],podlaha:["f",["Zídka a podlaha výklenku","Zídka uzavírá výklenek nad dlažbou."],["Low wall and floor of the niche","The low wall closes the niche above the paving."],["Brüstung und Boden der Nische","Die niedrige Mauer schließt die Nische über dem Pflaster ab."]],portal:["f",["Portál výklenku","Pilíře, oblouk a římsa kolem výklenku, tak jak stály v šedesátých letech 19. století."],["Portal of the niche","The piers, arch and cornice around the niche as they stood in the 1860s."],["Portal der Nische","Pfeiler, Bogen und Gesims um die Nische, wie sie in den 1860er Jahren standen."]],stitu:["f",["Štít portálu","Nese hodiny pro město. Ovál, který v něm byl, model nahrazuje ciferníkem."],["Gable of the portal","It carries the clock for the town. In the model the dial replaces the oval that was there."],["Giebel des Portals","Er trägt die Uhr für die Stadt. Das Oval, das dort war, ersetzt im Modell das Zifferblatt."]],vez:["f",["Radniční věž a zvonička","Věž stojí vlevo od výklenku, vížka na bloku za štítem."],["Town hall tower and bell turret","The tower stands to the left of the niche, the turret on the block behind the gable."],["Rathausturm und Glockentürmchen","Der Turm steht links von der Nische, das Türmchen auf dem Block hinter dem Giebel."]],veznihodiny:["f",["Věžní hodiny","Ciferník na radniční věži, k orloji nepatří."],["Tower clock","A dial on the town hall tower; it does not belong to the astronomical clock."],["Turmuhr","Ein Zifferblatt am Rathausturm, es gehört nicht zur Kunstuhr."]],kram:["f",["Krámky","Řada obchodů s terasou před přízemím radnice. Vývěsky a zboží jsou jen kulisa."],["Shops","A row of shops with a terrace in front of the ground floor of the town hall. Signs and goods are only a backdrop."],["Läden","Eine Reihe von Läden mit Terrasse vor dem Erdgeschoss des Rathauses. Schilder und Waren sind nur Kulisse."]],okno:["f",["Okno radnice","Nad krámky jsou dvě řady oken."],["Window of the town hall","Above the shops are two rows of windows."],["Fenster des Rathauses","Über den Läden liegen zwei Fensterreihen."]],strecha:["f",["Střecha radnice","Za štítem portálu je nízká, výš začíná blok s vlastním štítem."],["Roof of the town hall","Behind the gable of the portal it is low; higher up begins a block with a gable of its own."],["Dach des Rathauses","Hinter dem Giebel des Portals ist es niedrig, darüber beginnt ein Block mit eigenem Giebel."]],radnice:["f",["Radnice","Severní průčelí do náměstí."],["Town hall","The north front facing the square."],["Rathaus","Die Nordfront zum Platz."]],namesti:["",["Náměstí","Jen kulisa pod modelem."],["The square","Only a backdrop under the model."],["Der Platz","Nur Kulisse unter dem Modell."]],A:["o",["Hřídel hodinové ručky A","Dvě otáčky za den, odtud se pohání celý astroláb. Co ho točí, se nedochovalo."],["Arbor A of the hour hand","Two turns a day; it drives the whole astrolabe. What turned it is not recorded."],["Welle A des Stundenzeigers","Zwei Umdrehungen am Tag, von hier wird das ganze Astrolabium angetrieben. Was sie dreht, ist nicht überliefert."]],B:["v",["Kolo B, 43 zubů","Předává pohyb kolu se 64 zuby."],["Wheel B, 43 teeth","It passes the motion to the wheel with 64 teeth."],["Rad B, 43 Zähne","Es gibt die Bewegung an das Rad mit 64 Zähnen weiter."]],C:["v",["Kolo C, 64 zubů","Točí hřídelí W, která nese pastorky všech tří velkých kol."],["Wheel C, 64 teeth","It turns the arbor W, which carries the pinions of all three large wheels."],["Rad C, 64 Zähne","Es dreht die Welle W, die die Triebe aller drei großen Räder trägt."]],W:["o",["Hřídel W","Udělá 43 otáček za 32 dní."],["Arbor W","It makes 43 turns in 32 days."],["Welle W","Sie macht 43 Umdrehungen in 32 Tagen."]],Tp:["v",["Pastorek T, 247 zubů","Pohání kolo zvěrokruhu."],["Pinion T, 247 teeth","It drives the wheel of the zodiac."],["Trieb T, 247 Zähne","Er treibt das Rad des Tierkreises."]],Sp:["v",["Pastorek S, 256 zubů","Pohání sluneční kolo."],["Pinion S, 256 teeth","It drives the Sun wheel."],["Trieb S, 256 Zähne","Er treibt das Sonnenrad."]],Mp:["v",["Pastorek M, 148 zubů","Pohání měsíční kolo a sám se točí přes předlohu."],["Pinion M, 148 teeth","It drives the Moon wheel and is itself driven through the intermediate gearing."],["Trieb M, 148 Zähne","Er treibt das Mondrad und wird selbst über das Vorgelege gedreht."]],D:["v",["Předloha 17 : 10 a 16 : 11","Čtyři malá kola D, E, F a G upravují rychlost Měsíce."],["Intermediate gearing 17 : 10 and 16 : 11","The four small wheels D, E, F and G adjust the speed of the Moon."],["Vorgelege 17 : 10 und 16 : 11","Die vier kleinen Räder D, E, F und G stellen die Geschwindigkeit des Mondes ein."]],Tk:["v",["Kolo zvěrokruhu, 331 zubů","Jedna otáčka za hvězdný den."],["Zodiac wheel, 331 teeth","One turn in a sidereal day."],["Tierkreisrad, 331 Zähne","Eine Umdrehung in einem Sterntag."]],Sk:["v",["Sluneční kolo, 344 zubů","Jedna otáčka za den."],["Sun wheel, 344 teeth","One turn a day."],["Sonnenrad, 344 Zähne","Eine Umdrehung am Tag."]],Mk:["v",["Měsíční kolo, 509 zubů","Průměr má 1,35 m. V Praze mělo 379 zubů."],["Moon wheel, 509 teeth","It is 1.35 m across. In Prague it had 379 teeth."],["Mondrad, 509 Zähne","Es misst 1,35 m im Durchmesser. In Prag hatte es 379 Zähne."]],trubky:["o",["Trubky k ručkám","Do sebe zasunuté trubky a hřídel vedou k ciferníku: uvnitř zvěrokruh, pak Slunce, vně Měsíc."],["Tubes to the hands","Nested tubes and an arbor lead to the dial: the zodiac inside, then the Sun, the Moon outermost."],["Rohre zu den Zeigern","Ineinandersteckende Rohre und eine Welle führen zum Zifferblatt: innen der Tierkreis, dann die Sonne, außen der Mond."]],ram:["o",["Rám soukolí","Dvě desky se sloupky na podstavci. Jejich vzdálenost je ze Schmidtova náčrtu."],["Frame of the gearing","Two plates with pillars on a base. The distance between them comes from Schmidt’s sketch."],["Rahmen des Räderwerks","Zwei Platinen mit Pfeilern auf einem Sockel. Ihr Abstand stammt aus Schmidts Skizze."]],ramA:["j",["Rám stroje","Dvě litinové desky spojené sloupky."],["Frame of the movement","Two cast-iron plates joined by pillars."],["Rahmen des Werks","Zwei gusseiserne Platinen, durch Pfeiler verbunden."]],nosnik:["j",["Kamenný nosník","Dva nosníky zazděné ve stěně nesou celý stroj."],["Stone corbel","Two corbels built into the wall carry the whole movement."],["Steinerner Träger","Zwei in die Mauer eingelassene Träger tragen das ganze Werk."]],zaves:["j",["Kloben pro závěs kyvadla","Je na zadní desce rámu."],["Cock for the pendulum suspension","It is on the rear plate of the frame."],["Kloben für die Pendelaufhängung","Er sitzt an der hinteren Platine."]],kyvadlo:["o",["Kyvadlo","Sekundová délka je zvolená, Holub ji neuvádí. Protože krok neznáme, kyvadlo stojí."],["Pendulum","The seconds length is chosen; Holub does not state it. As the escapement is unknown, the pendulum stands still."],["Pendel","Die Sekundenlänge ist gewählt, Holub nennt sie nicht. Weil die Hemmung unbekannt ist, steht das Pendel still."]],valec:["j",["Válec na šňůru","Tři stejné válce mají šroubový chod, do kterého se ukládá drátěná šňůra."],["Cord barrel","The three equal barrels have a screw groove in which the wire cord lies."],["Schnurwalze","Die drei gleichen Walzen haben einen Schraubengang, in den sich die Drahtschnur legt."]],zavazi:["j",["Závaží na kladce","Každé soukolí má vlastní litinové závaží. V modelu visí stále stejně vysoko."],["Weight on a pulley","Each train has its own cast-iron weight. In the model it always hangs at the same height."],["Gewicht an der Rolle","Jedes Werk hat ein eigenes gusseisernes Gewicht. Im Modell hängt es immer gleich hoch."]],Ja:["z",["Hlavní kolo, 120 zubů","Sedí na válci, který točí závaží."],["Great wheel, 120 teeth","It sits on the barrel turned by the weight."],["Bodenrad, 120 Zähne","Es sitzt auf der Walze, die das Gewicht dreht."]],Jb:["z",["Střední kolo, 120 zubů","S pastorkem o deseti zubech se točí dvanáctkrát rychleji než hlavní kolo."],["Centre wheel, 120 teeth","With its pinion of ten it turns twelve times as fast as the great wheel."],["Mittelrad, 120 Zähne","Mit seinem Trieb von zehn Zähnen dreht es sich zwölfmal so schnell wie das Bodenrad."]],Jc:["z",["Krokové kolo, 20 zubů","Udělá 144 otáček za jednu otáčku hlavního kola. V modelu se točí plynule."],["Escape wheel, 20 teeth","It makes 144 turns for one turn of the great wheel. In the model it turns smoothly."],["Steigrad, 20 Zähne","Es macht 144 Umdrehungen auf eine des Bodenrads. Im Modell dreht es sich gleichmäßig."]],Jv:["j",["Větrník jicího soukolí","Je na hřídeli krokového kola. Nejspíš brzdil soukolí při zvedání malého závaží kroku."],["Fly of the going train","It is on the arbor of the escape wheel. It probably slowed the train while the small weight of the escapement was being lifted."],["Windfang des Gehwerks","Er sitzt auf der Welle des Steigrads. Wahrscheinlich bremste er das Werk, während das kleine Gewicht der Hemmung gehoben wurde."]],kotva:["q",["Kotva","Holub ji jen jmenuje. Protože tvar kroku neznáme, stojí."],["Anchor","Holub only names it. As we do not know the shape of the escapement, it stands still."],["Anker","Holub nennt ihn nur. Weil wir die Form der Hemmung nicht kennen, steht er still."]],remontoar:["q",["Remontoár","Malé závaží, které mělo pohánět krok a které soukolí pravidelně zvedalo. Holub jmenuje závaží, páka je doplněná."],["Remontoire","A small weight that was to drive the escapement and was regularly lifted by the train. Holub names the weight; the lever is added."],["Remontoir","Ein kleines Gewicht, das die Hemmung antreiben sollte und vom Werk regelmäßig gehoben wurde. Holub nennt das Gewicht, der Hebel ist ergänzt."]],f:["z",["Stavěcí kotouč, 120 zářezů","Sloužil k nastavení ruček a jeho osm kolíků vypouštělo bití. Jak se točil, popis neříká, proto stojí."],["Setting disc, 120 notches","It served to set the hands, and its eight pins released the striking. The description does not say how it was turned, so it stands still."],["Zeigerstellscheibe, 120 Kerben","Sie diente zum Stellen der Zeiger, ihre acht Stifte lösten das Schlagwerk aus. Wie sie gedreht wurde, sagt die Beschreibung nicht, daher steht sie still."]],tyc:["j",["Svislá tyč k ručkám","Měla přenášet pohyb k ciferníku, nejspíš do štítu."],["Vertical rod to the hands","It was to carry the motion to the dial, probably in the gable."],["Senkrechte Stange zu den Zeigern","Sie sollte die Bewegung zum Zifferblatt übertragen, wahrscheinlich in den Giebel."]],ctvrti:["z",["Čtvrťové bití","Dvacet kolíků na hlavním kole zvedá kladiva. V modelu stojí."],["Quarter striking","Twenty pins on the great wheel lift the hammers. In the model it stands still."],["Viertelschlagwerk","Zwanzig Stifte am Bodenrad heben die Hämmer. Im Modell steht es still."]],hodinybici:["z",["Hodinové bití","Dvanáct kolíků na hlavním kole zvedá kladivo. V modelu stojí."],["Hour striking","Twelve pins on the great wheel lift the hammer. In the model it stands still."],["Stundenschlagwerk","Zwölf Stifte am Bodenrad heben den Hammer. Im Modell steht es still."]],pocitadlo:["z",["Počítací kolo, 78 zubů","Jeho zářezy určují počet úderů: od jedné do dvanácti je jich dohromady 78."],["Count wheel, 78 teeth","Its notches determine the number of strokes: from one to twelve they add up to 78."],["Schlossrad, 78 Zähne","Seine Einschnitte bestimmen die Zahl der Schläge: Von eins bis zwölf sind es zusammen 78."]],kladivo:["q",["Zdvih kladiva","Páka na hřídeli táhne drátem za kladivo u zvonu."],["Hammer lift","A lever on the arbor pulls the hammer at the bell by a wire."],["Hammerzug","Ein Hebel auf der Welle zieht mit einem Draht am Hammer der Glocke."]],paky:["q",["Páky a kotouče bití","Vypouštějí a zastavují bicí soukolí."],["Levers and discs of the striking","They release and stop the striking trains."],["Hebel und Scheiben des Schlagwerks","Sie lösen das Schlagwerk aus und halten es an."]]}};var il={minuty:168,hodiny:104.01,zeme:10,saturn:55,merkur:63,jupiter:165,mars:205,venuse:261},rd=(e,t)=>mi[e][1]+360/mi[e][0]*(t-0.5),Cv=(e,t)=>ut(300-rd(e,t),360),Iv=[["Beran","Aries","Widder"],["Býk","Taurus","Stier"],["Blíženci","Gemini","Zwillinge"],["Rak","Cancer","Krebs"],["Lev","Leo","Löwe"],["Panna","Virgo","Jungfrau"],["Váhy","Libra","Waage"],["Štír","Scorpio","Skorpion"],["Střelec","Sagittarius","Schütze"],["Kozoroh","Capricorn","Steinbock"],["Vodnář","Aquarius","Wassermann"],["Ryby","Pisces","Fische"]],Pv=(e)=>Iv[Math.floor(ut(rd("zeme",e)+180,360)/30)],Zr=["Karel Svolinský (mozaika a výzdoba), Marie Svolinská (předlohy figur): olomoucký orloj, 1955, Horní náměstí, Olomouc.","Karel Svolinský (mosaic and decoration), Marie Svolinská (sculptor’s models for the figures): the Olomouc clock, 1955, Horní náměstí, Olomouc.","Karel Svolinský (Mosaik und Ausschmückung), Marie Svolinská (bildhauerische Modelle der Figuren): die Olmützer Kunstuhr, 1955, Horní náměstí, Olomouc."],{x:Xb,...zv}=Je.sure,{medailon:Zb,...Dv}=Je.help,ad=(e,t,n,i)=>[Je.help[e][0],...[t,n,i].map((s,r)=>[Je.help[e][r+1][0],Je.help[e][r+1][1]+" "+s])],sl=(e)=>ad(e,"Poznali jsme ji podle postavení na fotografiích z let 2011 až 2017.","We identified it by its position in photographs of 2011 to 2017.","Erkannt haben wir ihn an seiner Stellung auf Fotografien von 2011 bis 2017."),sd=(e)=>ad(e,"Že patří právě této planetě, soudíme jen z délky.","That it belongs to this planet is only inferred from its length.","Dass er zu diesem Planeten gehört, schließen wir nur aus der Länge."),Lv={f:["Snímek ukazuje figuru zepředu.","The photograph shows the figure from the front.","Das Foto zeigt die Figur von vorn."],s:["Snímek ukazuje figuru ze strany.","The photograph shows the figure from the side.","Das Foto zeigt die Figur von der Seite."],b:["Snímek ukazuje figuru jen zezadu, obličej a předek jsou domyšlené.","The photograph shows the figure only from behind; the face and the front are invented.","Das Foto zeigt die Figur nur von hinten, Gesicht und Vorderseite sind ergänzt."],u:["Snímek ukazuje figuru jen zespodu, tvar je nejistý.","The photograph shows the figure only from below, so its shape is uncertain.","Das Foto zeigt die Figur nur von unten, die Form ist unsicher."]},Uv=["V poledne projíždí na točně před otvory.","At noon the figure passes the openings on the turntable.","Mittags fährt die Gestalt auf der Drehscheibe an den Öffnungen vorbei."],Pt=(e,t,n=Uv)=>["g",...[0,1,2].map((i)=>[e[i],`${n[i]} ${Lv[t][i]}`])],Nv=({namesti:e,...t})=>Object.fromEntries(Object.entries(t).flatMap((n)=>n[0]==="radnice"?[n,["namesti",e]]:[n])),rl={...Je,notice:["Tvar figur vytvořil generativní model, každé podle jediné fotografie. Doložená je jen strana, kterou snímek ukazuje, ostatní je domyšlené.","The shape of the figures was made by a generative model, each from a single photograph. Only the side seen in the photograph is documented; the rest is invented.","Die Form der Figuren hat ein generatives Modell erzeugt, jede nach einer einzigen Fotografie. Belegt ist nur die Seite, die das Foto zeigt, der Rest ist ergänzt."],status:Zr,about:["Líc orloje, který stojí na olomoucké radnici a byl odhalen 9. května 1955. Navrhl ho Karel Svolinský, sochařské předlohy figur vytvořila Marie Svolinská. Za lícem dál pracuje stroj firmy Korfhage z roku 1898, který Konrád Schuster v letech 1946 až 1955 opravil a doplnil; v modelu není. Mozaika a desky ciferníků jsou složené z fotografií z let 2006 až 2021, místa zakrytá ručkami, mříží a figurami jsou doplněná. Tvar figur vytvořil z fotografií generativní model TRELLIS.2. Míry stavby jsou odečtené z fotografií. Orloj má barvy z dnešních fotografií. Portál, radnice a náměstí ukazují všední den kolem let 1955 až 1958 podle černobílých snímků, jejich barvy z té doby neznáme. Lidé, auta, kašna a sloup Nejsvětější Trojice v modelu nejsou.","The front of the clock that stands on the Olomouc town hall and was unveiled on 9 May 1955. It was designed by Karel Svolinský, and Marie Svolinská made the sculptor’s models for the figures. Behind the front the movement by the Korfhage firm of 1898 is still at work; Konrád Schuster repaired and extended it between 1946 and 1955. It is not in the model. The mosaic and the plates of the dials are put together from photographs of 2006 to 2021; places hidden by the hands, the railing and the figures are filled in. The shape of the figures was made from photographs by the generative model TRELLIS.2. The measurements of the building are read from photographs. The clock has the colours of present-day photographs. The portal, the town hall and the square show an ordinary day around 1955 to 1958 after black-and-white photographs; their colours at that time are not known. People, cars, the fountain and the Holy Trinity Column are not in the model.","Die Schauseite der Uhr, die am Olmützer Rathaus steht und am 9. Mai 1955 enthüllt wurde. Entworfen hat sie Karel Svolinský, die bildhauerischen Modelle der Figuren schuf Marie Svolinská. Hinter der Schauseite arbeitet weiterhin das Werk der Firma Korfhage von 1898, das Konrád Schuster zwischen 1946 und 1955 instand setzte und ergänzte; im Modell fehlt es. Das Mosaik und die Tafeln der Zifferblätter sind aus Fotografien von 2006 bis 2021 zusammengesetzt, von Zeigern, Gitter und Figuren verdeckte Stellen sind ergänzt. Die Form der Figuren hat das generative Modell TRELLIS.2 aus Fotografien erzeugt. Die Maße des Baus sind aus Fotografien abgelesen. Die Uhr hat die Farben heutiger Fotografien. Portal, Rathaus und Platz zeigen einen Alltag um 1955 bis 1958 nach Schwarzweißaufnahmen, ihre damaligen Farben kennen wir nicht. Menschen, Autos, der Brunnen und die Dreifaltigkeitssäule fehlen im Modell."],moves:["Hodinová a minutová ručka ukazují nastavený čas, letopočet se přepne o silvestrovské půlnoci. Ručky planet obíhají proti směru hodin skutečnými oběžnými dobami a rovnoměrně, jejich postavení je dnešní výpočet. Od polohy na obloze se proto mohou lišit, nejvíc Merkur, asi o 20°. Seřízené jsou podle znamení, jak je ukazují fotografie z let 2011 až 2017. V poledne se otáčejí točny s figurami: pořadí a směr odpovídají orloji, rychlost a stejná délka částí jsou zvolené.","The hour and minute hands show the time that is set; the year changes at midnight on New Year’s Eve. The hands of the planets run counterclockwise with the true orbital periods and at a uniform speed; their positions are computed today. They may therefore differ from the real places of the planets, Mercury the most, by about 20°. They are set by the signs, as photographs of 2011 to 2017 show them. At noon the turntables with the figures revolve: the order and the direction are those of the clock, the speed and the equal length of the parts are chosen.","Stunden- und Minutenzeiger zeigen die eingestellte Zeit, die Jahreszahl springt in der Silvesternacht um. Die Planetenzeiger laufen gegen den Uhrzeigersinn mit den wahren Umlaufzeiten und gleichmäßig, ihre Stellung ist heute berechnet. Von den wirklichen Örtern können sie deshalb abweichen, am meisten Merkur, um etwa 20°. Eingestellt sind sie nach den Zeichen, wie Fotografien von 2011 bis 2017 sie zeigen. Mittags drehen sich die Scheiben mit den Figuren: Reihenfolge und Drehsinn entsprechen der Uhr, Geschwindigkeit und gleiche Länge der Teile sind gewählt."],stands:["Čtyřiadvacetihodinová ručka, hvězdná mapa, kalendář s malými ciferníky a měsíční koule stojí, protože nevíme, jaký převod nebo krok je pohání. Ukazují stav z fotografií. Kováři, hudebníci a kohout stojí také: na orloji hýbou jen pažemi, nástroji a křídly, a ty model samostatné nemá.","The twenty-four-hour hand, the star map, the calendar with its small dials and the Moon ball stand still, because we do not know what gearing or step drives them. They show the state of the photographs. The smiths, the musicians and the cock stand still too: on the clock they move only their arms, instruments and wings, which are not separate parts in the model.","Der Vierundzwanzigstundenzeiger, die Sternkarte, der Kalender mit seinen kleinen Zifferblättern und die Mondkugel stehen still, weil wir nicht wissen, welche Übersetzung oder welcher Schritt sie antreibt. Sie zeigen den Zustand der Fotografien. Auch Schmiede, Musiker und Hahn stehen still: An der Uhr bewegen sie nur Arme, Instrumente und Flügel, und die sind im Modell keine eigenen Teile."],credits:["Dílo: "+Zr[0]+" Hodinář Konrád Schuster. Model © 2026 David Knespl. Prameny: A. Drábek, Olomoucký orloj, 1957; P. Zatloukal, Olomoucký orloj Karla Svolinského, 2001; D. Knespl, Chyba planetního číselníku olomouckého orloje, 2021.","The work: "+Zr[1]+" Clockmaker Konrád Schuster. Model © 2026 David Knespl. Sources: A. Drábek, Olomoucký orloj, 1957; P. Zatloukal, Olomoucký orloj Karla Svolinského, 2001; D. Knespl, Chyba planetního číselníku olomouckého orloje, 2021.","Das Werk: "+Zr[2]+" Uhrmacher Konrád Schuster. Modell © 2026 David Knespl. Quellen: A. Drábek, Olomoucký orloj, 1957; P. Zatloukal, Olomoucký orloj Karla Svolinského, 2001; D. Knespl, Chyba planetního číselníku olomouckého orloje, 2021."],photos:{head:["Fotografie, ze kterých jsou obrazy","Photographs behind the pictures","Fotografien, aus denen die Bilder sind"],note:["Snímky jsou narovnané, složené a upravené. Obrazy mozaiky, desek, figur a omítky věže se smějí šířit jen pod licencí CC BY-SA 4.0 a se jmény všech těchto autorů. Licence se týká fotografií, ne díla Karla a Marie Svolinských.","The photographs have been straightened, combined and retouched. The pictures of the mosaic, the plates, the figures and the plaster of the tower may be passed on only under CC BY-SA 4.0 and with the names of all these authors. The licence concerns the photographs, not the work of Karel and Marie Svolinský.","Die Aufnahmen sind entzerrt, zusammengesetzt und bearbeitet. Die Bilder des Mosaiks, der Tafeln, der Figuren und des Turmputzes dürfen nur unter CC BY-SA 4.0 und mit den Namen aller dieser Urheber weitergegeben werden. Die Lizenz betrifft die Fotografien, nicht das Werk von Karel und Marie Svolinský."],list:[["Donald Judge","8.8.17 2 Olomouc 091 (36494634785).jpg","by/2.0"],["ŠJů","Olomouc, orloj, figury.jpg","by/4.0"],["ŠJů","Olomouc, orloj.jpg","by/4.0"],["Scotch Mist","Olomouc 07.jpg","by-sa/4.0"],["Scotch Mist","Olomouc 08 - Astrological Clock.jpg","by-sa/4.0"],["Scotch Mist","Olomouc 09.jpg","by-sa/4.0"],["Jan Jeništa","Olomoucky orloj 2021.jpg","by-sa/4.0"],["Michal Maňas","Orloj in Olomouc detail.jpg","by/4.0"],["Gyöngyi (Fortepan)","Olomouc 1958, Orloj. Fortepan 7764.jpg","by-sa/3.0"],["Mister No","Magistrát města Olomouce - panoramio (1).jpg","by/3.0"],["David Knespl",["vlastní snímek","own photograph","eigene Aufnahme"],""]]},pose(e){let t=ut(e,1)*1440,n=el(Qi(e)),i=String(zs(e)),s={minuty:t*6-il.minuty,hodiny:t/2-il.hodiny,tocna_l:360*n.l,tocna_p:-360*n.p};for(let r in mi)s[r]=Cv(r,e)-il[r];return{turn:s,hide:(r)=>r.startsWith("rok")&&r[4]!==i[r[3]]}},caption:(e)=>{let t=Je.caption(e);return t&&t.map((n,i)=>n+[". Dílo: Karel Svolinský, Marie Svolinská, 1955.",". The work: Karel Svolinský, Marie Svolinská, 1955.",". Das Werk: Karel Svolinský, Marie Svolinská, 1955."][i])},shows:(e,t)=>{let n=Je.shows(e,t);return n[1]=[t.say(["Protizávaží Země","Counterweight of the Earth","Gegengewicht der Erde"]),t.say(Pv(e))],n},side:{1955:{...Je.side[1955],box:[[-42,0.3,-8],[34,34,14]]}},stops:Nv({...Je.stops,portal:{...Je.stops.portal,t:Je.stops.portal.t.map((e,t)=>e+[" Povrch má jako na snímcích z let 1955 až 1958, jednotný světlý kámen se spárami kvádrů. Odstín z černobílých fotografií neznáme."," Its surface is that of photographs of 1955 to 1958, one light stone with the joints of the blocks. Black-and-white photographs do not tell the shade."," Die Oberfläche folgt Aufnahmen von 1955 bis 1958: einheitlich heller Stein mit den Fugen der Quader. Den Farbton verraten die Schwarzweißfotos nicht."][t])},radnice:{...Je.stops.radnice,h:["Radnice v roce 1955","The town hall in 1955","Das Rathaus im Jahr 1955"],t:["Severní průčelí s velkými okny a štítem s balkonem je z přestavby z počátku 20. století, podloubí s terasou nahradilo krámky až roku 1947. Model odpovídá snímkům z let 1955 až 1958, barvy omítky z té doby neznáme.","The north front with its large windows and the gable with a balcony dates from a rebuilding at the start of the 20th century; the arcade with a terrace replaced the shops only in 1947. The model follows photographs of 1955 to 1958; the colours of the plaster at that time are not known.","Die Nordfront mit den großen Fenstern und dem Giebel mit Balkon stammt von einem Umbau zu Beginn des 20. Jahrhunderts, die Lauben mit der Terrasse ersetzten die Läden erst 1947. Das Modell folgt Aufnahmen von 1955 bis 1958, die damaligen Putzfarben kennen wir nicht."]},vpravo:{...Je.stops.vpravo,t:["Nahoře ciferník s 24 hodinami, dole mapa hvězd na modré desce s drátěným obzorem. Oba stojí: nevíme, jestli horní ukazuje občanský, nebo hvězdný čas ani jakým převodem se mapa otáčí.","Above, a dial with 24 hours; below, a map of the stars on a blue plate with a wire horizon. Both stand still: we do not know whether the upper one shows civil or sidereal time, nor what gearing turns the map.","Oben ein Zifferblatt mit 24 Stunden, unten eine Sternkarte auf blauer Tafel mit einem Horizont aus Draht. Beide stehen still: Wir wissen nicht, ob das obere bürgerliche Zeit oder Sternzeit zeigt und mit welcher Übersetzung sich die Karte dreht."]},planety:{...Je.stops.planety,t:["Ve středu je Slunce a kolem něj obíhá šest ruček od Merkuru po Saturn, Země je modrá koule. Znamení jsou na desce proti kalendáři posunutá o jedno pole. Na fotografiích z let 2011 až 2017 jsou ručky seřízené podle znamení, datum na protizávaží Země tak vychází asi o měsíc pozadu.","The Sun is in the centre, and six hands from Mercury to Saturn move around it; the Earth is the blue ball. On the plate the signs are one field out of step with the calendar. In photographs of 2011 to 2017 the hands are set by the signs, so the date at the counterweight of the Earth comes out about a month late.","In der Mitte steht die Sonne, um sie laufen sechs Zeiger von Merkur bis Saturn, die Erde ist die blaue Kugel. Auf der Tafel sind die Zeichen gegenüber dem Kalender um ein Feld verschoben. Auf Fotografien von 2011 bis 2017 sind die Zeiger nach den Zeichen eingestellt, das Datum am Gegengewicht der Erde hinkt daher etwa einen Monat nach."]},kalendar:{...Je.stops.kalendar,t:["Deska má 365 polí a den na ní ukazuje pevná šipka vlevo. Uvnitř je den v týdnu, měsíc, den v měsíci a měsíční koule. Deska stojí tak, jak ji zachytily fotografie. Letopočet pod ní se přepíná na Nový rok, podobu jeho číslic ale snímky neukazují.","The plate has 365 fields, and a fixed arrow on the left points to the day. Inside are the day of the week, the month, the day of the month and the Moon ball. The plate stands as the photographs caught it. The year below it changes on New Year’s Day, but no photograph shows the shape of its figures.","Die Tafel hat 365 Felder, den Tag zeigt ein fester Pfeil links. Innen stehen Wochentag, Monat, Monatstag und die Mondkugel. Die Tafel steht so, wie die Fotografien sie festhielten. Die Jahreszahl darunter springt zu Neujahr um, die Form ihrer Ziffern zeigt aber keine Aufnahme."]},figury:{...Je.stops.figury,t:["Nahoře vlevo kovají dva kováři, vpravo hrají klarinetista a trumpetista. Dole se na dvou točnách střídá dvanáct postav řemesel a povolání, uprostřed za kruhovou mříží stojí zlacený kohout.","At the top left two smiths are forging, on the right play a clarinettist and a trumpeter. Below, twelve figures of trades and professions take turns on two turntables; in the middle, behind a round grille, stands a gilt cock.","Oben links schmieden zwei Schmiede, rechts spielen ein Klarinettist und ein Trompeter. Unten wechseln sich auf zwei Drehscheiben zwölf Gestalten von Handwerken und Berufen ab, in der Mitte steht hinter einem runden Gitter der vergoldete Hahn."]},mozaika:{...Je.stops.mozaika,h:["Skleněná mozaika","The glass mosaic","Das Glasmosaik"],t:["Nahoře je hanácké honění krále, pod ním průvod královniček, dole po stranách kalendáře dělník a výzkumník. Na bocích a v klenbě je v medailonech dvanáct měsíců s pracemi roku. Obraz je složený z fotografií, dolní konce za mříží jsou doplněné.","At the top is the chase of the king, a Haná custom on horseback, below it a procession of girls called královničky, and at the bottom, on either side of the calendar, a worker and a researcher. Medallions on the sides and in the vault hold the twelve months with the work of the year. The picture is put together from photographs; the lower ends behind the railing are filled in.","Oben die Königsjagd zu Pferde, ein Brauch der Hanna, darunter ein Umzug der Mädchen, královničky genannt, unten zu beiden Seiten des Kalenders ein Arbeiter und ein Forscher. Medaillons an den Seiten und im Gewölbe zeigen die zwölf Monate mit den Arbeiten des Jahres. Das Bild ist aus Fotografien zusammengesetzt, die unteren Enden hinter dem Gitter sind ergänzt."]},namesti:{b:["Náměstí","Square","Platz"],h:["Náměstí v padesátých letech","The square in the fifties","Der Platz in den fünfziger Jahren"],view:[[4,7.5,0],[31,19],[0.24,-0.02,1]],t:["Všední den kolem let 1955 až 1958: lampa se dvěma rameny, na terase podloubí stožáry a vlajka, na jeho rohu tlampače, po východní straně tramvajové koleje. Každou z těch věcí ukazuje některý dobový snímek, barvy jsou většinou zvolené. Lidé, auta, kašna ani sloup v modelu nejsou.","An ordinary day around 1955 to 1958: a lamp with two arms, flag poles and a flag on the terrace of the arcade, loudspeakers on its corner, tram tracks along the east side. Each of these things is seen on a period photograph; most of the colours are chosen. People, cars, the fountain and the column are not in the model.","Ein Alltag um 1955 bis 1958: eine Lampe mit zwei Armen, auf der Terrasse der Lauben Masten und eine Fahne, an ihrer Ecke Lautsprecher, an der Ostseite Straßenbahngleise. Jedes dieser Dinge zeigt eine zeitgenössische Aufnahme, die Farben sind meist gewählt. Menschen, Autos, Brunnen und Säule fehlen im Modell."]}}),sure:{...zv,f:["Obraz je složený z fotografií, zakrytá místa jsou doplněná.","The picture is put together from photographs; hidden places are filled in.","Das Bild ist aus Fotografien zusammengesetzt, verdeckte Stellen sind ergänzt."],g:["Tvar vytvořil generativní model z jediné fotografie.","A generative model made the shape from a single photograph.","Die Form erzeugte ein generatives Modell aus einer einzigen Fotografie."],m:["Z modelu radnice v letech 1863 až 1881, pro rok 1955 neověřené.","From the model of the town hall between 1863 and 1881, not verified for 1955.","Aus dem Modell des Rathauses zwischen 1863 und 1881, für 1955 nicht überprüft."],v:["Tvar podle fotografií z let 1955 až 1958 a pozdějších.","Shape after photographs of 1955 to 1958 and later.","Form nach Fotografien von 1955 bis 1958 und späteren."]},wide:new Set([...Je.wide,"pruceli","vychod","podloubi","kridlo","strecha55","chodnik","dlazba","omitkavez","koleje","draty"]),keys:[[/^Vez_severni_zed/,"omitkavez"],[/^Lampa/,"lampa"],[/^Draty/,"draty"],[/^Koleje/,"koleje"],[/^Stozary/,"stozary"],[/^Vlajka/,"vlajka"],[/^Tlampace/,"tlampace"],[/^(Truhlik|Kvetiny)/,"kvetiny"],[/^(Tabulka|Cedule|Papiry)/,"cedule"],[/^Tabule/,"tabule"],[/^Znacka/,"znacka"],[/^Kos_/,"kos"],[/^Zeme_O|^Rucka_zeme/,"zeme"],[/_planety_1_/,"saturn"],[/_planety_2_/,"merkur"],[/_planety_3_/,"jupiter"],[/_planety_4_/,"mars"],[/_planety_5_/,"venuse"],[/^(Slunce|Paprsky_slunce)/,"slunce"],[/^(Deska|Lem|Rucka)_24/,"h24"],[/^Rucka_dne_v_tydnu/,"tyden"],[/^Rucka_dne_v_mesici/,"den"],[/^Rucka_mesice/,"mesic"],[/^(Pole|Otvor)_ukazatele_roku/,"rok"],[/^Kovar_levy/,"kovarlevy"],[/^Kovar_pravy|^Kleste|^Topurko/,"kovarpravy"],[/^(Kovadlina|Spalek)/,"kovadlina"],[/^Klarinetista/,"klarinetista"],[/^Trubac/,"trubac"],[/pultu|^Noty/,"pult"],[/^Kolotoc_(naboj|ramena)|^Podstavec_(reznik|rolnice)/,"tocna"],...["tkadlena","reznik","bednar","matka","urednik","diskar","rolnice","kovar","zahradnik","hazenkarka","kopac","zednik"].map((e)=>[new RegExp(`^${e[0].toUpperCase()}${e.slice(1)}_D`),e]),[/^(Drevena_stena|Komora_(dolni|horni))/,"komora"],[/^(Komora_kohouta|Tma_za|Mriz_kohouta)/,"mrizkohouta"],[/^(Kohout|Drzak_kohouta)/,"kohout"],[/^Orlice_v_mrizi|^Mriz_zlaceny/,"orlice"],[/^(Mriz_|Zamek)/,"mriz"],[/^(Kamenny_sokl|Rimsa_soklu)/,"sokl"],[/^(Znak_Moravy|Ram_znaku)/,"ovalstit"],[/^(Hladky_pruh|Pole_pod|Deska_na_piliri)/,"portal"],[/^Podloubi/,"podloubi"],[/^(Chodnik|Obrubnik)/,"chodnik"],[/^(Dlazba|Namesti)/,"dlazba"],[/^Kridlo/,"kridlo"],[/^Vez_|^Rimsa_veze/,"dvirka"],[/^(Strecha|Sanktusnik|Zlab_ost)/,"strecha55"],[/^(Vychod|Vikyr_vychod)/,"vychod"],[/^(Pruceli|Celni_zed_O|Stit_O|Stit_vyklenek|Arkyr|Kordon|Hlavni_rimsa|Svody|Za_okny)/,"pruceli"],...Je.keys],help:{...Object.fromEntries(Object.entries(Dv).filter(([e])=>!["kovari","hudebnici","cary","pole","okno"].includes(e))),zeme:["o",["Ručka Země","Oběhne Slunce za rok, Země je modrá koule."],["Earth hand","It goes round the Sun in a year; the Earth is the blue ball."],["Erdzeiger","Er umläuft die Sonne in einem Jahr, die Erde ist die blaue Kugel."]],mars:sl("mars"),jupiter:sl("jupiter"),saturn:sl("saturn"),merkur:sd("merkur"),venuse:sd("venuse"),slunce:["o",...Je.help.slunce.slice(1)],hvezdy:["f",["Hvězdná mapa","Otočná deska s oblohou, zlacený drát vyznačuje obzor. Převod neznáme, proto stojí."],...Je.help.hvezdy.slice(2)],deska:["f",["Deska planetárního ciferníku","Uprostřed čtyři roční doby, na kraji dvanáct znamení zvěrokruhu. Proti kalendáři jsou posunutá o jedno pole."],["Plate of the planetary dial","The four seasons in the middle, the twelve signs of the zodiac at the rim. The signs are one field out of step with the calendar."],["Tafel des Planetenzifferblatts","In der Mitte die vier Jahreszeiten, am Rand die zwölf Tierkreiszeichen. Gegenüber dem Kalender sind sie um ein Feld verschoben."]],kalendar:["f",...Je.help.kalendar.slice(1)],sipka:["o",...Je.help.sipka.slice(1)],tyden:["f",...Je.help.tyden.slice(1)],mesic:["f",...Je.help.mesic.slice(1)],den:["f",...Je.help.den.slice(1)],rok:["h",["Letopočet","Číslice se přepnou o půlnoci na Nový rok. Jejich podobu žádná fotografie neukazuje."],["Year","The figures change at midnight on New Year’s Day. No photograph shows what they look like."],["Jahreszahl","Die Ziffern springen zu Neujahr um Mitternacht um. Ihre Form zeigt keine Aufnahme."]],kovarlevy:Pt(["Kovář s velkým kladivem","Smith with a large hammer","Schmied mit großem Hammer"],"s",["Odbíjí čtvrti i celé hodiny.","He strikes the quarters and the hours.","Er schlägt die Viertel und die vollen Stunden."]),kovarpravy:Pt(["Kovář s kleštěmi","Smith with tongs","Schmied mit Zange"],"s",["Bije jen čtvrti. Kleště a kladívko jsou domodelované.","He strikes only the quarters. The tongs and the small hammer are modelled by hand.","Er schlägt nur die Viertel. Zange und kleiner Hammer sind von Hand modelliert."]),kovadlina:["o",["Kovadlina","Stojí na špalku mezi oběma kováři."],["Anvil","It stands on a block between the two smiths."],["Amboss","Er steht auf einem Klotz zwischen den beiden Schmieden."]],klarinetista:Pt(["Klarinetista","Clarinettist","Klarinettist"],"f",["V poledne zvedne nástroj, když hraje pastorále.","At noon he raises his instrument while the pastorale plays.","Mittags hebt er das Instrument, während die Pastorale spielt."]),trubac:Pt(["Trumpetista","Trumpeter","Trompeter"],"f",["V poledne zvedne nástroj, když hraje pastorále.","At noon he raises his instrument while the pastorale plays.","Mittags hebt er das Instrument, während die Pastorale spielt."]),pult:["o",["Notový pult","Stojí mezi klarinetistou a trumpetistou."],["Music stand","It stands between the clarinettist and the trumpeter."],["Notenpult","Es steht zwischen Klarinettist und Trompeter."]],tocna:Je.help.tocna,reznik:Pt(["Řezník","Butcher","Fleischer"],"f"),tkadlena:Pt(["Tkadlena","Weaver","Weberin"],"s"),diskar:Pt(["Diskař","Discus thrower","Diskuswerfer"],"f"),urednik:Pt(["Úředník","Clerk","Beamter"],"f"),matka:Pt(["Matka s dítětem","Mother with a child","Mutter mit Kind"],"s"),bednar:Pt(["Bednář","Cooper","Böttcher"],"b"),zahradnik:Pt(["Zahradník","Gardener","Gärtner"],"f"),hazenkarka:Pt(["Házenkářka","Handball player","Handballspielerin"],"s"),kopac:Pt(["Kopáč","Digger","Erdarbeiter"],"f"),zednik:Pt(["Zedník","Bricklayer","Maurer"],"u"),rolnice:Pt(["Selka","Farmer’s wife","Bäuerin"],"b"),kovar:Pt(["Kovář","Smith","Schmied"],"s"),kohout:["g",["Kohout","Polední hru ukončí zakokrháním a mávnutím křídel. Hřeben a ocas jsou domodelované."],["The cock","It ends the noon play by crowing and flapping its wings. The comb and the tail are modelled by hand."],["Der Hahn","Er beendet das Mittagsspiel mit Krähen und Flügelschlag. Kamm und Schwanz sind von Hand modelliert."]],mriz:["o",["Mříž před orlojem","Nízká kovaná mříž s brankou uprostřed."],["Railing before the clock","A low wrought-iron railing with a gate in the middle."],["Gitter vor der Uhr","Ein niedriges Schmiedegitter mit einer Pforte in der Mitte."]],orlice:["o",["Orlice v brance","Zlacená orlice v kruhu uprostřed mříže."],["Eagle in the gate","A gilt eagle in a circle in the middle of the railing."],["Adler in der Pforte","Ein vergoldeter Adler in einem Kreis in der Mitte des Gitters."]],stena:["f",["Mozaika na stěně","Nahoře honění krále, pod ním průvod královniček, dole dělník a výzkumník."],["Mosaic on the wall","At the top the chase of the king, below it the procession of the královničky, at the bottom a worker and a researcher."],["Mosaik an der Wand","Oben die Königsjagd, darunter der Umzug der královničky, unten ein Arbeiter und ein Forscher."]],boky:["f",["Mozaika na bocích a v klenbě","Dvanáct medailonů s měsíci roku a jejich pracemi."],["Mosaic on the sides and in the vault","Twelve medallions with the months of the year and their work."],["Mosaik an den Seiten und im Gewölbe","Zwölf Medaillons mit den Monaten und ihren Arbeiten."]],ovalstit:["f",["Moravská orlice","Znak v oválu štítu podle snímku z roku 2021."],["The Moravian eagle","The arms in the oval of the gable, after a photograph of 2021."],["Der mährische Adler","Das Wappen im Oval des Giebels nach einer Aufnahme von 2021."]],sokl:["o",["Kamenný sokl","Pás pod mozaikou."],["Stone foot","A strip below the mosaic."],["Steinsockel","Ein Streifen unter dem Mosaik."]],podloubi:["v",["Podloubí","Šest oblouků s terasou, otevřené roku 1947 na místě krámků. Výkladce za oblouky jsou domněnka."],["Arcade","Six arches with a terrace, opened in 1947 in place of the shops. The shop windows behind the arches are conjecture."],["Lauben","Sechs Bögen mit Terrasse, 1947 anstelle der Läden geöffnet. Die Schaufenster hinter den Bögen sind eine Vermutung."]],pruceli:["v",["Severní průčelí","Okna, štít s balkonem a pásy s vížkami jsou z přestavby z počátku 20. století."],["North front","The windows, the gable with its balcony and the strips with turrets date from a rebuilding at the start of the 20th century."],["Nordfront","Fenster, Giebel mit Balkon und die Streifen mit Türmchen stammen von einem Umbau zu Beginn des 20. Jahrhunderts."]],vychod:["v",["Východní strana radnice","Okna a vikýř u nároží jsou podle snímku z roku 1958, dál od nároží je jejich podoba domněnka."],["East side of the town hall","The windows and the dormer near the corner follow a photograph of 1958; farther from the corner their shape is conjecture."],["Ostseite des Rathauses","Fenster und Gaube nahe der Ecke folgen einer Aufnahme von 1958, weiter weg von der Ecke ist ihre Form eine Vermutung."]],kridlo:["v",["Levé křídlo radnice","V přízemí má dva obloukové výklady."],["Left wing of the town hall","It has two arched shop windows on the ground floor."],["Linker Rathausflügel","Im Erdgeschoss hat er zwei Bogenschaufenster."]],dvirka:["v",["Pata radniční věže","Nízká dvířka s kamenným ostěním a okénko s mříží."],["Foot of the town hall tower","A low door with a stone frame and a small barred window."],["Fuß des Rathausturms","Eine niedrige Tür mit Steinrahmen und ein vergittertes Fensterchen."]],strecha55:["v",["Střecha radnice","Nad středem průčelí je vyšší než po stranách."],["Roof of the town hall","It is higher over the middle of the front than at the sides."],["Dach des Rathauses","Über der Mitte der Front ist es höher als an den Seiten."]],chodnik:["v",["Chodník","Podlouhlé kamenné desky s nízkým obrubníkem, který neběží rovnoběžně s průčelím."],["Pavement","Long stone slabs with a low kerb that does not run parallel to the front."],["Gehweg","Längliche Steinplatten mit einem niedrigen Bordstein, der nicht parallel zur Front läuft."]],omitkavez:["v",["Omítka radniční věže","Skvrny a oprýskaná místa jsou přenesené z fotografie z roku 1958."],["Plaster of the town hall tower","The stains and the flaked patches are taken over from a photograph of 1958."],["Putz des Rathausturms","Flecken und abgeplatzte Stellen sind aus einer Fotografie von 1958 übernommen."]],lampa:["v",["Pouliční lampa","Sloup se dvěma rameny a zvonovými svítidly. Barva sloupu je zvolená."],["Street lamp","A post with two arms and bell-shaped lamps. The colour of the post is chosen."],["Straßenlampe","Ein Mast mit zwei Armen und glockenförmigen Leuchten. Die Farbe des Mastes ist gewählt."]],draty:["v",["Dráty mezi sloupy","Snímek ukazuje nejméně tři. Kde končily, nevíme."],["Wires between the posts","The photograph shows at least three. We do not know where they ended."],["Drähte zwischen den Masten","Die Aufnahme zeigt mindestens drei. Wo sie endeten, wissen wir nicht."]],koleje:["v",["Tramvajová trať","Dvě koleje po východní straně radnice podle snímku z roku 1958. Dál na náměstí je jejich průběh domněnka."],["Tram track","Two tracks along the east side of the town hall, after a photograph of 1958. Farther out on the square their course is conjecture."],["Straßenbahngleise","Zwei Gleise an der Ostseite des Rathauses nach einer Aufnahme von 1958. Weiter draußen auf dem Platz ist ihr Verlauf eine Vermutung."]],stozary:["v",["Stožár na vlajku","Na terase podloubí jich v den odhalení orloje stálo šest."],["Flag pole","Six of them stood on the terrace of the arcade on the day the clock was unveiled."],["Fahnenmast","Am Tag der Enthüllung der Uhr standen sechs davon auf der Terrasse der Lauben."]],vlajka:["v",["Vlajka","Československá vlajka na prvním stožáru je na snímku z roku 1958. Její záhyby jsou domodelované."],["Flag","The Czechoslovak flag on the first pole is on a photograph of 1958. Its folds are modelled freely."],["Fahne","Die tschechoslowakische Fahne am ersten Mast zeigt eine Aufnahme von 1958. Ihre Falten sind frei modelliert."]],tlampace:["v",["Tlampače","Dva na rohu podloubí, podle snímku z roku 1958."],["Loudspeakers","Two on the corner of the arcade, after a photograph of 1958."],["Lautsprecher","Zwei an der Ecke der Lauben, nach einer Aufnahme von 1958."]],kvetiny:["v",["Květiny v okně","Na snímku z roku 1958 jsou ve dvou oknech. Druh ani barvu neznáme."],["Flowers in the window","A photograph of 1958 shows them in two windows. Neither the kind nor the colour is known."],["Blumen im Fenster","Eine Aufnahme von 1958 zeigt sie in zwei Fenstern. Art und Farbe kennen wir nicht."]],cedule:["v",["Cedule na levém křídle","Text na dobovém snímku nejde přečíst, proto je prázdná."],["Sign on the left wing","Its text cannot be read on the period photograph, so it is left blank."],["Schild am linken Flügel","Der Text ist auf der zeitgenössischen Aufnahme nicht lesbar, deshalb bleibt es leer."]],tabule:["v",["Vývěsní tabule","Text na dobovém snímku nejde přečíst, poloha je přibližná."],["Notice board","Its text cannot be read on the period photograph; its place is approximate."],["Anschlagtafel","Der Text ist auf der zeitgenössischen Aufnahme nicht lesbar, der Standort ist ungefähr."]],znacka:["v",["Kulatá značka","Je na snímku z roku 1958, její význam neznáme."],["Round sign","It is on a photograph of 1958; its meaning is not known."],["Rundes Schild","Es ist auf einer Aufnahme von 1958 zu sehen, seine Bedeutung kennen wir nicht."]],kos:["v",["Odpadkový koš","Je na snímku z roku 1958."],["Litter bin","It is on a photograph of 1958."],["Abfallkorb","Er ist auf einer Aufnahme von 1958 zu sehen."]],dlazba:["v",["Dlažba náměstí","Velké kamenné kostky v řadách kolmých k obrubníku. Dál od radnice je vzor domněnka."],["Paving of the square","Large stone setts in rows at right angles to the kerb. Farther from the town hall the pattern is conjecture."],["Pflaster des Platzes","Große Steinwürfel in Reihen senkrecht zum Bordstein. Weiter weg vom Rathaus ist das Muster eine Vermutung."]]}};var{base:pd,version:Fv,pictures:Ov}=window.MODEL,Se=(e)=>document.querySelector(e),Yt=(e)=>[...document.querySelectorAll(e)],hl=(e,t,n)=>Math.min(n,Math.max(t,e)),xe={1832:Xc,1866:id,1955:rl}[document.documentElement.dataset.model],md={cs:0,en:1,de:2},ol={cs:"cs-CZ",en:"en-GB",de:"de-DE"},gd=Math.min(screen.width,screen.height)<700,Ot="cs",cl=(e)=>Ot==="cs"?e.replace(/(^|[\s(„])([kosuvzaiKOSUVZAI]) /g,"$1$2 "):e,wt=(e)=>cl(e[md[Ot]]),Un=(e,...t)=>wt(xe.TX&&xe.TX[e]||Lc[e]).replace(/\{(\d)\}/g,(n,i)=>t[i]),od=(e,t=1)=>e.toFixed(t).replace(".",Ot==="en"?".":","),Sn=new jo({antialias:!0,alpha:!0});Sn.setPixelRatio(Math.min(devicePixelRatio,gd?1.75:2));Sn.toneMapping=cn;Se("#scena").prepend(Sn.domElement);var Us=new Tr,vt=new Ut(xe.fov||22,1,0.1,200),mt=new qo(vt,Sn.domElement);mt.enableDamping=!0;mt.dampingFactor=0.12;mt.minDistance=0.3;mt.maxPolarAngle=2.7;var Bv=new Cs(Sn);Us.add(new Ir(16777215,Math.PI));var dl=xe.time.low,Ns=xe.time.high,zt=xe.time.start?xe.time.start():xe.time.own,gi=!matchMedia("(prefers-reduced-motion: reduce)").matches,ll=1,vd=0,Et=!0,Fs=!1,sn={},Zn=Object.keys(xe.stops),fn=Zn[0],Kn=xe.stops[fn].scene||xe.id,Hv=(e)=>(xe.keys.find(([n])=>n.test(e))||[])[1]||e,Yn=zc({ren:Sn,cam:vt,orb:mt,roots:[],tip:Se("#nazev"),wide:(e)=>xe.wide.has(e),redraw:()=>Et=!0,text:(e)=>{let t=xe.help[e];return t&&[...t[1+md[Ot]],t[0]&&wt(xe.sure[t[0]])].filter(Boolean).map(cl)}});Yt(".ikona, #predchozi, #dalsi, #jazyk button, #pozor button").forEach(Yn.button);var ld=new st,hd=(e,{at:t,axis:n},i)=>e.makeTranslation(t).multiply(ld.makeRotationAxis(n,i*Jo)).multiply(ld.makeTranslation(-t.x,-t.y,-t.z)),Gv=new st;function ul(){let e=sn[Kn];if(!e)return;let{turn:t={},hide:n}=xe.pose(zt,Kn,vd);for(let i in e.turn){let s=e.turn[i],r=ut(t[i]||0,360),a=xe.carried?.[i],o=a?ut(t[a],360):0,l=!n?.(i);if(s.visible!==l)s.visible=l,Et=!0;if(s.userData.w===r&&s.userData.wb===o)continue;if(s.userData.w=r,s.userData.wb=o,hd(s.matrix,s.userData,r),a)s.matrix.premultiply(hd(Gv,e.turn[a].userData,o));s.matrixWorldNeedsUpdate=!0,Et=!0}}var Vv=Hc({base:pd+"obr/",mark:Ov,small:gd,redraw:()=>Et=!0}),al=0;async function _d(e){Kn=e;let t=++al,n=Se("#nacitam");Yn.hide();for(let i in sn)sn[i].root.visible=!1;if(Et=!0,!sn[e]){n.hidden=!1,n.textContent=Un("loading");let i;try{i=await Gc(`${pd}${e}.bin?v=${Fv[e]}`,Hv,Vv)}catch(s){if(console.error(s),t===al)n.textContent=Un("failed");return}i.root.visible=!1,Us.add(i.root),i.light=Bv.fromEquirectangular(i.mirror).texture,i.mirror.dispose(),i.colours(Fs),sn[e]=i}if(t!==al)return;n.hidden=!0,Us.environment=sn[e].light,sn[e].root.visible=!0,Yn.roots([sn[e].root]),ul(),Et=!0}var Gt=null,fl=!0,yd=(e)=>e.width<800?0:Math.min(Se("#nahore").getBoundingClientRect().right-e.left,0.45*e.width);function bd(e,t){let n=xe.stops[e],[i,[s,r],a]=n.view,o=Se("#scena").getBoundingClientRect(),l=Math.tan(vt.fov/2*Jo),h=(o.width-yd(o))/o.height,c=new L(...i),d=new L(...a).normalize(),u=o.width<800?0.2:0,m=Math.max(r/(1-u),s/h)/(2*l)*1.05,y=xe.side?.[n.scene||xe.id]||{};c.y+=m*l*u;let _=c.clone().addScaledVector(d,m);mt.minAzimuthAngle=-(y.turn||1/0),mt.maxAzimuthAngle=y.turn||1/0,mt.maxDistance=y.far||40;let f=t||matchMedia("(prefers-reduced-motion: reduce)").matches;if(Gt=f?null:{a:vt.position.clone(),b:_,ta:mt.target.clone(),tb:c,u:0},f)vt.position.copy(_),mt.target.copy(c),mt.update();Et=!0}var xd=!1;function pl(){let e=xe.stops[fn],t=Zn.indexOf(fn),n=Se("#zast-akce"),i=Se("#zastavky"),s=Se(`#zastavky [data-view=${fn}]`),r=Se("#pozor");if(Se("#zast-poradi").textContent=Un("nth",t+1,Zn.length),Se("#zast-nazev").textContent=wt(e.h),Se("#zast-text").textContent=wt(e.t),n.hidden=!e.act,e.act)n.textContent=Un(e.act);r.hidden=xd===(e.notice||xe.notice),r.querySelector("p").textContent=wt(e.notice||xe.notice);for(let a of Yt("#zastavky button"))a.setAttribute("aria-pressed",a.dataset.view===fn),a.textContent=wt(xe.stops[a.dataset.view].b);Se("#predchozi").disabled=!t,Se("#dalsi").disabled=t===Zn.length-1,i.scrollTo({left:s.offsetLeft-(i.clientWidth-s.offsetWidth)/2})}function ml(e,t){Yn.hide(),fn=e;let n=xe.stops[e].scene||xe.id,i=n!==Kn;if(i)_d(n);pl(),bd(e,t||i),Yr(!0)}var Kr=(e)=>ml(Zn[hl(Zn.indexOf(fn)+e,0,Zn.length-1)]);for(let e of Zn){let t=document.createElement("button");t.dataset.view=e,t.onclick=()=>ml(e),Se("#zastavky").append(t)}Se("#predchozi").onclick=()=>Kr(-1);Se("#dalsi").onclick=()=>Kr(1);Se("#pozor button").onclick=()=>{xd=xe.stops[fn].notice||xe.notice,pl()};var un=(e)=>{gi=e,Se("#hrat").textContent=Un(gi?"pause":"start")},Ln=(e)=>{ll=e;for(let t of Yt("[data-speed]"))t.setAttribute("aria-pressed",+t.dataset.speed===e)};for(let e of xe.speeds){let t=document.createElement("button");t.dataset.speed=e,t.onclick=()=>{Ln(e),un(!0)},Se("#rychlost").append(t)}var qn=(e)=>{zt=hl(e,dl,Ns),ul(),Yr(!0)},Sd={aNow:()=>{qn(xe.time.now()),Ln(1),un(!0)},aHour:()=>{Ln(60),un(!0)},aDay:()=>{Ln(1440),un(!0)},aMoon:()=>{Ln(86400),un(!0)},aMonth:()=>qn(zt+30),...xe.acts?.({go:qn,speeds:Ln,play:un,get D(){return zt}})};Se("#zast-akce").onclick=()=>Sd[xe.stops[fn].act]?.();Se("#hrat").onclick=()=>un(!gi);Se("#dnes").onclick=Sd.aNow;Se("#puvodni").onclick=()=>{qn(xe.time.own),Ln(1)};Yt("[data-add]").forEach((e)=>e.onclick=()=>qn(zt+ +e.dataset.add));Se("#kdy").hidden=!!xe.time.plain;Se("#datum").min=Gr(dl).toISOString().slice(0,10);Se("#datum").max=Gr(Ns-1).toISOString().slice(0,10);Se("#datum").oninput=(e)=>{let[t,n,i]=e.target.value.split("-").map(Number),s=n&&i?nn(t,n,i):NaN;if(s>=Math.floor(dl)&&s<Ns)qn(s+ut(zt,1))};Se("#hodiny").oninput=(e)=>{let[t,n]=e.target.value.split(":").map(Number);if(n>=0)qn(Math.floor(zt)+(t*60+n)/1440)};var cd=0;function Yr(e){let t=performance.now();if(!e&&t-cd<120)return;cd=t;let n=Gr(zt),i=Math.floor(ut(zt,1)*86400+0.001),s=(c)=>String(c).padStart(2,"0"),r=(c,d)=>{if(c.textContent!==d)c.textContent=d},a=(c)=>n.toLocaleDateString(ol[Ot],{...c,timeZone:"UTC"}),o=`${Math.floor(i/3600)}:${s(Math.floor(i/60)%60)}`;if(xe.time.plain)r(Se("#cas"),xe.time.plain(zt,{nr:od,say:wt}));else{if(r(Se("#h-datum"),a({weekday:"long",day:"numeric",month:"long",year:"numeric"})),r(Se("#cas"),`${o}:${s(i%60)}`),document.activeElement!==Se("#datum"))Se("#datum").value=n.toISOString().slice(0,10);if(document.activeElement!==Se("#hodiny"))Se("#hodiny").value=`${s(Math.floor(i/3600))}:${s(Math.floor(i/60)%60)}`}let l=xe.shows(zt,{say:wt,nr:od,hm:o,day:a,scene:Kn}),h=Se("#udaje");if(h.children.length!==2*l.length)h.replaceChildren(...l.flatMap(()=>[document.createElement("dt"),document.createElement("dd")]));l.forEach(([c,d],u)=>{r(h.children[2*u],cl(c)),r(h.children[2*u+1],d)}),r(Se("#stav"),wt(xe.caption?.(zt)||xe.stops[fn].status||xe.status))}function Jr(){document.documentElement.lang=Ot,document.title=wt(xe.name)+" – "+Un("over"),Se("#jmeno").textContent=wt(xe.name);for(let e of Yt("[data-t]"))e.textContent=Un(e.dataset.t);for(let e of Yt("[data-l]"))e.setAttribute("aria-label",Un(e.dataset.l));for(let e of Yt("[data-speed]"))e.textContent=+e.dataset.speed===86400?Un("perday"):e.dataset.speed+"×";for(let[e,t]of[["zverejneni",xe.about],["hyba",xe.moves],["stoji",xe.stands],["autor",xe.credits],["puvodni",xe.time.ownName],["vysvetleni",xe.time.explain]])if(t)Se("#"+e).textContent=wt(t);if(xe.photos){let e=Se("#fotky"),t=(n,i)=>{let s=document.createElement("a");return s.href=i,s.textContent=n,s.target="_blank",s.rel="noopener",s};e.hidden=!1,e.querySelector("b").textContent=wt(xe.photos.head),e.querySelector("p").textContent=wt(xe.photos.note),e.querySelector("ul").replaceChildren(...xe.photos.list.map(([n,i,s])=>{let r=document.createElement("li");if(s)r.append(n+", ",t(i,"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(i.replace(/ /g,"_"))),", ",t("CC "+s.replace("/"," ").toUpperCase(),`https://creativecommons.org/licenses/${s}/`));else r.textContent=n+", "+wt(i);return r}))}if(xe.colours)Se("#podle").hidden=!1,Se("#barvy-nadpis").textContent=wt(xe.colours.h),Yt("#barvy button").forEach((e,t)=>{e.textContent=wt(xe.colours.b[t]),e.setAttribute("aria-pressed",!!t===Fs)}),Se("#legenda").hidden=!Fs,Se("#legenda").replaceChildren(...xe.colours.list.map(([e,t])=>{let n=document.createElement("li"),i=document.createElement("i");return i.style.background=e,n.append(i,wt(t)),n}));Se("#zpet").href="../"+(Ot==="cs"?"":Ot+"/")+"#v"+xe.id;for(let e of Yt("#jazyk button"))e.setAttribute("aria-pressed",e.lang===Ot);un(gi),pl(),Yr(!0)}Yt("#barvy button").forEach((e,t)=>e.onclick=()=>{Fs=!!t;for(let n in sn)sn[n].colours(Fs);Et=!0,Jr()});var es=Se("#panel-btn"),dd=Yt("[data-tab]"),wd=matchMedia("(max-width: 800px)"),Md=()=>{if(wd.matches)Se("#prohlidka").prepend(Se("#pozor"));else Se("#nahore").append(Se("#pozor"))};Md();wd.addEventListener("change",Md);es.onclick=()=>{let e=document.body.classList.toggle("bez-panelu");es.setAttribute("aria-expanded",!e)};Se("#lab-zavrit").onclick=()=>{es.click(),es.focus()};dd.forEach((e)=>e.onclick=()=>{for(let t of dd)t.setAttribute("aria-selected",t===e);for(let t of Yt("[data-panel]"))t.hidden=t.dataset.panel!==e.dataset.tab});Se("#vzhled").onclick=()=>{let e=document.documentElement.dataset.vzhled==="tmavy"?"svetly":"tmavy";document.documentElement.dataset.vzhled=e;try{localStorage.vzhled=e}catch{}};Se("#cela").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();Se("#napoveda-btn").onclick=()=>Se("#napoveda").showModal();addEventListener("keydown",(e)=>{if(e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)||Se("#napoveda").open)return;let t=e.key.toLowerCase();if(e.code==="Space"&&document.activeElement.tagName!=="BUTTON")un(!gi);else if(e.key==="ArrowRight")Kr(1);else if(e.key==="ArrowLeft")Kr(-1);else if(t==="o")es.click();else if(t==="f")Se("#cela").click();else return;e.preventDefault()});var Td=()=>{let e=location.hash.slice(1);try{if(!ol[e])e=localStorage.jazyk}catch{}return ol[e]?e:"cs"};Yt("#jazyk button").forEach((e)=>e.onclick=()=>{Yn.hide(),Ot=e.lang,Jr(),history.replaceState(null,"",Ot==="cs"?location.pathname+location.search:"#"+Ot);try{localStorage.jazyk=Ot}catch{}});addEventListener("hashchange",()=>{Yn.hide(),Ot=Td(),Jr()});function Ed(){let e=Se("#scena").getBoundingClientRect();if(!e.width||!e.height)return;Sn.setSize(e.width,e.height),vt.aspect=e.width/e.height;let t=yd(e);if(t)vt.setViewOffset(e.width,e.height,-t/2,0,e.width,e.height);else vt.clearViewOffset();if(vt.updateProjectionMatrix(),fl)bd(fn,!0);Et=!0}if(innerWidth<1100)es.click();Ot=Td();Ln(xe.speed||1);Jr();new ResizeObserver(Ed).observe(Se("#scena"));Ed();mt.addEventListener("start",()=>{fl=!1,Gt=null});_d(Kn);var ud=performance.now(),qr=new Pn,fd=new L;Sn.setAnimationLoop((e)=>{let t=Math.min(1,(e-ud)/1000),n=xe.side?.[Kn]||{};if(ud=e,gi){if(zt+=t*ll/86400,vd+=t*(ll>1?6:1),zt>Ns)zt=Ns,un(!1);ul()}if(Gt){fl=!1,Yn.hide(),Gt.u=Math.min(1,Gt.u+t/0.7);let i=Gt.u*Gt.u*(3-2*Gt.u);if(vt.position.lerpVectors(Gt.a,Gt.b,i),mt.target.lerpVectors(Gt.ta,Gt.tb,i),Gt.u===1)Gt=null;Et=!0}else if(n.box){if(qr.min.set(...n.box[0]),qr.max.set(...n.box[1]),!qr.containsPoint(mt.target))fd.copy(mt.target),qr.clampPoint(mt.target,mt.target),vt.position.add(mt.target).sub(fd),Et=!0}if(mt.update())Et=!0;if(n.ground!==void 0&&vt.position.y<n.ground)vt.position.y=n.ground,Et=!0;{let i=hl(vt.position.distanceTo(mt.target)*0.05,0.03,1);if(Math.abs(i-vt.near)>0.1*vt.near)vt.near=i,vt.updateProjectionMatrix(),Et=!0}if(Et&&sn[Kn])Sn.render(Us,vt),Et=!1;if(gi)Yr()});window.__model={C:xe,help:Yn,M:sn,ren:Sn,cam:vt,orb:mt,sc:Us,view:ml,go:qn,play:un,speeds:Ln,get D(){return zt},draw:()=>{Et=!0}};
