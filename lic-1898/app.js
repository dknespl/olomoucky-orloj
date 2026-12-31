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
var Vl="180",Hn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Gn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},jl=0,Ea=1,Xl=2;var Aa=1,Zl=2,fn=3,Wn=0,Vt=1,Nt=2,Vn=0,ls=1,Ra=2,ka=3,Ca=4,tr=5,Li=100,ql=101,Yl=102,Kl=103,Jl=104,$l=200,nr=201,Ql=202,eh=203,th=204,ir=205,nh=206,ih=207,sh=208,rh=209,ah=210,oh=211,lh=212,hh=213,ch=214,sr=0,rr=1,ar=2,hs=3,or=4,lr=5,hr=6,cr=7,dh=0,uh=1,fh=2,ln=0,ph=1,mh=2,gh=3,vh=4,_h=5,yh=6,xh=7;var Ui=301,ti=302,Ni=303,dr=304,cs=306,ds=1000,bh=1001,Mh=1002,Fi=1003,Sh=1004;var us=1005;var pn=1006,ur=1007;var Oi=1008;var jn=1009,wh=1010,Th=1011,fs=1012,Pa=1013,Bi=1014,mn=1015,ps=1016,Ia=1017,Da=1018,Hi=1020,Eh=35902,Ah=35899,Rh=1021,kh=1022,jt=1023,fr=1026,ms=1027,Ch=1028,za=1029,Ph=1030,La=1031;var Ua=1033,pr=33776,mr=33777,gr=33778,vr=33779,Na=35840,Fa=35841,Oa=35842,Ba=35843,Ha=36196,Ga=37492,Wa=37496,Va=37808,ja=37809,Xa=37810,Za=37811,qa=37812,Ya=37813,Ka=37814,Ja=37815,$a=37816,Qa=37817,eo=37818,to=37819,no=37820,io=37821,so=36492,ro=36494,ao=36495,oo=36283,lo=36284,ho=36285,co=36286;var Ih=3201;var Dh=0,zh=1,ni="",_r="srgb",gs="srgb-linear",uo="linear",it="srgb";var Lh=512,Uh=513,Nh=514,fo=515,Fh=516,Oh=517,Bh=518,Hh=519;var po="300 es",mo=2000;class An{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Tt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wl=1234567,as=Math.PI/180,Ii=180/Math.PI;function Gi(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Tt[e&255]+Tt[e>>8&255]+Tt[e>>16&255]+Tt[e>>24&255]+"-"+Tt[t&255]+Tt[t>>8&255]+"-"+Tt[t>>16&15|64]+Tt[t>>24&255]+"-"+Tt[n&63|128]+Tt[n>>8&255]+"-"+Tt[n>>16&255]+Tt[n>>24&255]+Tt[i&255]+Tt[i>>8&255]+Tt[i>>16&255]+Tt[i>>24&255]).toLowerCase()}function je(e,t,n){return Math.max(t,Math.min(n,e))}function go(e,t){return(e%t+t)%t}function Md(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function Sd(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function os(e,t,n){return(1-n)*e+n*t}function wd(e,t,n,i){return os(e,t,1-Math.exp(-n*i))}function Td(e,t=1){return t-Math.abs(go(e,t*2)-t)}function Ed(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function Ad(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function Rd(e,t){return e+Math.floor(Math.random()*(t-e+1))}function kd(e,t){return e+Math.random()*(t-e)}function Cd(e){return e*(0.5-Math.random())}function Pd(e){if(e!==void 0)wl=e;let t=wl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Id(e){return e*as}function Dd(e){return e*Ii}function zd(e){return(e&e-1)===0&&e!==0}function Ld(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function Ud(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Nd(e,t,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),l=a(n/2),h=r((t+i)/2),c=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),m=r((i-t)/2),y=a((i-t)/2);switch(s){case"XYX":e.set(o*c,l*d,l*u,o*h);break;case"YZY":e.set(l*u,o*c,l*d,o*h);break;case"ZXZ":e.set(l*d,l*u,o*c,o*h);break;case"XZX":e.set(o*c,l*y,l*m,o*h);break;case"YXY":e.set(l*m,o*c,l*y,o*h);break;case"ZYZ":e.set(l*y,l*m,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ci(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error("Invalid component type.")}}function Ct(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error("Invalid component type.")}}var vo={DEG2RAD:as,RAD2DEG:Ii,generateUUID:Gi,clamp:je,euclideanModulo:go,mapLinear:Md,inverseLerp:Sd,lerp:os,damp:wd,pingpong:Td,smoothstep:Ed,smootherstep:Ad,randInt:Rd,randFloat:kd,randFloatSpread:Cd,seededRandom:Pd,degToRad:Id,radToDeg:Dd,isPowerOfTwo:zd,ceilPowerOfTwo:Ld,floorPowerOfTwo:Ud,setQuaternionFromProperEuler:Nd,normalize:Ct,denormalize:Ci};class Be{constructor(e=0,t=0){Be.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class hn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],h=n[i+2],c=n[i+3],d=s[r+0],u=s[r+1],m=s[r+2],y=s[r+3];if(a===0){e[t+0]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c;return}if(a===1){e[t+0]=d,e[t+1]=u,e[t+2]=m,e[t+3]=y;return}if(c!==y||o!==d||l!==u||h!==m){let _=1-a,f=o*d+l*u+h*m+c*y,p=f>=0?1:-1,A=1-f*f;if(A>Number.EPSILON){let T=Math.sqrt(A),L=Math.atan2(T,f*p);_=Math.sin(_*L)/T,a=Math.sin(a*L)/T}let b=a*p;if(o=o*_+d*b,l=l*_+u*b,h=h*_+m*b,c=c*_+y*b,_===1-a){let T=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=T,l*=T,h*=T,c*=T}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],h=n[i+3],c=s[r],d=s[r+1],u=s[r+2],m=s[r+3];return e[t]=a*m+h*c+o*u-l*d,e[t+1]=o*m+h*d+l*c-a*u,e[t+2]=l*m+h*u+a*d-o*c,e[t+3]=h*m-a*c-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),h=a(i/2),c=a(s/2),d=o(n/2),u=o(i/2),m=o(s/2);switch(r){case"XYZ":this._x=d*h*c+l*u*m,this._y=l*u*c-d*h*m,this._z=l*h*m+d*u*c,this._w=l*h*c-d*u*m;break;case"YXZ":this._x=d*h*c+l*u*m,this._y=l*u*c-d*h*m,this._z=l*h*m-d*u*c,this._w=l*h*c+d*u*m;break;case"ZXY":this._x=d*h*c-l*u*m,this._y=l*u*c+d*h*m,this._z=l*h*m+d*u*c,this._w=l*h*c-d*u*m;break;case"ZYX":this._x=d*h*c-l*u*m,this._y=l*u*c+d*h*m,this._z=l*h*m-d*u*c,this._w=l*h*c+d*u*m;break;case"YZX":this._x=d*h*c+l*u*m,this._y=l*u*c+d*h*m,this._z=l*h*m-d*u*c,this._w=l*h*c-d*u*m;break;case"XZY":this._x=d*h*c-l*u*m,this._y=l*u*c-d*h*m,this._z=l*h*m+d*u*c,this._w=l*h*c+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],c=t[10],d=n+a+c;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(h-o)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>a&&n>c){let u=2*Math.sqrt(1+n-a-c);this._w=(h-o)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(a>c){let u=2*Math.sqrt(1+a-n-c);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(o+h)/u}else{let u=2*Math.sqrt(1+c-n-a);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(o+h)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:h}=t;return this._x=n*h+r*a+i*l-s*o,this._y=i*h+r*o+s*a-n*l,this._z=s*h+r*l+n*o-i*a,this._w=r*h-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,r=this._w,a=r*e._w+n*e._x+i*e._y+s*e._z;if(a<0)this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a;else this.copy(e);if(a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let o=1-a*a;if(o<=Number.EPSILON){let u=1-t;return this._w=u*r+t*this._w,this._x=u*n+t*this._x,this._y=u*i+t*this._y,this._z=u*s+t*this._z,this.normalize(),this}let l=Math.sqrt(o),h=Math.atan2(l,a),c=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=r*c+this._w*d,this._x=n*c+this._x*d,this._y=i*c+this._y*d,this._z=s*c+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(e=0,t=0,n=0){z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),h=2*(a*t-s*i),c=2*(s*n-r*t);return this.x=t+o*l+r*c-a*h,this.y=n+o*h+a*l-s*c,this.z=i+o*c+s*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sa.copy(this).projectOnVector(e),this.sub(sa)}reflect(e){return this.sub(sa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var sa=new z,Tl=new hn;class He{constructor(e,t,n,i,s,r,a,o,l){if(He.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=o,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],h=n[4],c=n[7],d=n[2],u=n[5],m=n[8],y=i[0],_=i[3],f=i[6],p=i[1],A=i[4],b=i[7],T=i[2],L=i[5],E=i[8];return s[0]=r*y+a*p+o*T,s[3]=r*_+a*A+o*L,s[6]=r*f+a*b+o*E,s[1]=l*y+h*p+c*T,s[4]=l*_+h*A+c*L,s[7]=l*f+h*b+c*E,s[2]=d*y+u*p+m*T,s[5]=d*_+u*A+m*L,s[8]=d*f+u*b+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],h=e[8];return t*r*h-t*a*l-n*s*h+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],h=e[8],c=h*r-a*l,d=a*o-h*s,u=l*s-r*o,m=t*c+n*d+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=c*y,e[1]=(i*l-h*n)*y,e[2]=(a*n-i*r)*y,e[3]=d*y,e[4]=(h*t-i*o)*y,e[5]=(i*s-a*t)*y,e[6]=u*y,e[7]=(n*o-l*t)*y,e[8]=(r*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ra.makeScale(e,t)),this}rotate(e){return this.premultiply(ra.makeRotation(-e)),this}translate(e,t){return this.premultiply(ra.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var ra=new He;function _o(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Di(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Gh(){let e=Di("canvas");return e.style.display="block",e}var El={};function zi(e){if(e in El)return;El[e]=!0,console.warn(e)}function Wh(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Al=new He().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Rl=new He().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Fd(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=Tn(s.r),s.g=Tn(s.g),s.b=Tn(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return zi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return zi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,r)}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:Al,fromXYZ:Rl,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:Al,fromXYZ:Rl,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var qe=Fd();function Tn(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Pi(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var vi;class yo{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(vi===void 0)vi=Di("canvas");vi.width=e.width,vi.height=e.height;let i=vi.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=vi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Di("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Tn(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Tn(t[n]/255)*255);else t[n]=Tn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Od=0;class vs{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Gi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(t instanceof VideoFrame)e.set(t.displayHeight,t.displayWidth,0);else if(t!==null)e.set(t.width,t.height,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(aa(i[r].image));else s.push(aa(i[r]))}else s=aa(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function aa(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return yo.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var Bd=0,oa=new z;class wt extends An{constructor(e=wt.DEFAULT_IMAGE,t=wt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=wt.DEFAULT_ANISOTROPY,h=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Gi(),this.name="",this.source=new vs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(oa).x}get height(){return this.source.getSize(oa).y}get depth(){return this.source.getSize(oa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}wt.DEFAULT_IMAGE=null;wt.DEFAULT_MAPPING=300;wt.DEFAULT_ANISOTROPY=1;class ht{constructor(e=0,t=0,n=0,i=1){ht.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);if(t<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/t,this.y=e.y/t,this.z=e.z/t;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],h=o[4],c=o[8],d=o[1],u=o[5],m=o[9],y=o[2],_=o[6],f=o[10];if(Math.abs(h-d)<0.01&&Math.abs(c-y)<0.01&&Math.abs(m-_)<0.01){if(Math.abs(h+d)<0.1&&Math.abs(c+y)<0.1&&Math.abs(m+_)<0.1&&Math.abs(l+u+f-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(l+1)/2,b=(u+1)/2,T=(f+1)/2,L=(h+d)/4,E=(c+y)/4,P=(m+_)/4;if(A>b&&A>T)if(A<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(A),i=L/n,s=E/n;else if(b>T)if(b<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(b),n=L/i,s=P/i;else if(T<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(T),n=E/s,i=P/s;return this.set(n,i,s,t),this}let p=Math.sqrt((_-m)*(_-m)+(c-y)*(c-y)+(d-h)*(d-h));if(Math.abs(p)<0.001)p=1;return this.x=(_-m)/p,this.y=(c-y)/p,this.z=(d-h)/p,this.w=Math.acos((l+u+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class xo extends An{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new wt(i);this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(e!==null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new vs(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null)this.depthTexture=e.depthTexture.clone();return this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rn extends xo{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class yr extends wt{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class _s extends wt{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kn{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=nn.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,nn);else nn.fromBufferAttribute(s,r);nn.applyMatrix4(e.matrixWorld),this.expandByPoint(nn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Us.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Us.copy(n.boundingBox)}Us.applyMatrix4(e.matrixWorld),this.union(Us)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,nn),nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ns),Ns.subVectors(this.max,ns),_i.subVectors(e.a,ns),yi.subVectors(e.b,ns),xi.subVectors(e.c,ns),Ln.subVectors(yi,_i),Un.subVectors(xi,yi),Jn.subVectors(_i,xi);let t=[0,-Ln.z,Ln.y,0,-Un.z,Un.y,0,-Jn.z,Jn.y,Ln.z,0,-Ln.x,Un.z,0,-Un.x,Jn.z,0,-Jn.x,-Ln.y,Ln.x,0,-Un.y,Un.x,0,-Jn.y,Jn.x,0];if(!la(t,_i,yi,xi,Ns))return!1;if(t=[1,0,0,0,1,0,0,0,1],!la(t,_i,yi,xi,Ns))return!1;return Fs.crossVectors(Ln,Un),t=[Fs.x,Fs.y,Fs.z],la(t,_i,yi,xi,Ns)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,nn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(nn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yn),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var yn=[new z,new z,new z,new z,new z,new z,new z,new z],nn=new z,Us=new kn,_i=new z,yi=new z,xi=new z,Ln=new z,Un=new z,Jn=new z,ns=new z,Ns=new z,Fs=new z,$n=new z;function la(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){$n.fromArray(e,r);let o=s.x*Math.abs($n.x)+s.y*Math.abs($n.y)+s.z*Math.abs($n.z),l=t.dot($n),h=n.dot($n),c=i.dot($n);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Hd=new kn,is=new z,ha=new z;class ys{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Hd.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;is.subVectors(e,this.center);let t=is.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(is,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else ha.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(is.copy(e.center).add(ha)),this.expandByPoint(is.copy(e.center).sub(ha));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var xn=new z,ca=new z,Os=new z,Nn=new z,da=new z,Bs=new z,ua=new z;class Wi{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xn.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return xn.copy(this.origin).addScaledVector(this.direction,t),xn.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){ca.copy(e).add(t).multiplyScalar(0.5),Os.copy(t).sub(e).normalize(),Nn.copy(this.origin).sub(ca);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(Os),a=Nn.dot(this.direction),o=-Nn.dot(Os),l=Nn.lengthSq(),h=Math.abs(1-r*r),c,d,u,m;if(h>0)if(c=r*o-a,d=r*a-o,m=s*h,c>=0)if(d>=-m)if(d<=m){let y=1/h;c*=y,d*=y,u=c*(c+r*d+2*a)+d*(r*c+d+2*o)+l}else d=s,c=Math.max(0,-(r*d+a)),u=-c*c+d*(d+2*o)+l;else d=-s,c=Math.max(0,-(r*d+a)),u=-c*c+d*(d+2*o)+l;else if(d<=-m)c=Math.max(0,-(-r*s+a)),d=c>0?-s:Math.min(Math.max(-s,-o),s),u=-c*c+d*(d+2*o)+l;else if(d<=m)c=0,d=Math.min(Math.max(-s,-o),s),u=d*(d+2*o)+l;else c=Math.max(0,-(r*s+a)),d=c>0?s:Math.min(Math.max(-s,-o),s),u=-c*c+d*(d+2*o)+l;else d=r>0?-s:s,c=Math.max(0,-(r*d+a)),u=-c*c+d*(d+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,c);if(i)i.copy(ca).addScaledVector(Os,d);return u}intersectSphere(e,t){xn.subVectors(e.center,this.origin);let n=xn.dot(this.direction),i=xn.dot(xn)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,d=this.origin;if(l>=0)n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l;else n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l;if(h>=0)s=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h;else s=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(c>=0)a=(e.min.z-d.z)*c,o=(e.max.z-d.z)*c;else a=(e.max.z-d.z)*c,o=(e.min.z-d.z)*c;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,xn)!==null}intersectTriangle(e,t,n,i,s){da.subVectors(t,e),Bs.subVectors(n,e),ua.crossVectors(da,Bs);let r=this.direction.dot(ua),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Nn.subVectors(this.origin,e);let o=a*this.direction.dot(Bs.crossVectors(Nn,Bs));if(o<0)return null;let l=a*this.direction.dot(da.cross(Nn));if(l<0)return null;if(o+l>r)return null;let h=-a*Nn.dot(ua);if(h<0)return null;return this.at(h/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rt{constructor(e,t,n,i,s,r,a,o,l,h,c,d,u,m,y,_){if(rt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,h,c,d,u,m,y,_)}set(e,t,n,i,s,r,a,o,l,h,c,d,u,m,y,_){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=s,f[5]=r,f[9]=a,f[13]=o,f[2]=l,f[6]=h,f[10]=c,f[14]=d,f[3]=u,f[7]=m,f[11]=y,f[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rt().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/bi.setFromMatrixColumn(e,0).length(),s=1/bi.setFromMatrixColumn(e,1).length(),r=1/bi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),h=Math.cos(s),c=Math.sin(s);if(e.order==="XYZ"){let d=r*h,u=r*c,m=a*h,y=a*c;t[0]=o*h,t[4]=-o*c,t[8]=l,t[1]=u+m*l,t[5]=d-y*l,t[9]=-a*o,t[2]=y-d*l,t[6]=m+u*l,t[10]=r*o}else if(e.order==="YXZ"){let d=o*h,u=o*c,m=l*h,y=l*c;t[0]=d+y*a,t[4]=m*a-u,t[8]=r*l,t[1]=r*c,t[5]=r*h,t[9]=-a,t[2]=u*a-m,t[6]=y+d*a,t[10]=r*o}else if(e.order==="ZXY"){let d=o*h,u=o*c,m=l*h,y=l*c;t[0]=d-y*a,t[4]=-r*c,t[8]=m+u*a,t[1]=u+m*a,t[5]=r*h,t[9]=y-d*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let d=r*h,u=r*c,m=a*h,y=a*c;t[0]=o*h,t[4]=m*l-u,t[8]=d*l+y,t[1]=o*c,t[5]=y*l+d,t[9]=u*l-m,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let d=r*o,u=r*l,m=a*o,y=a*l;t[0]=o*h,t[4]=y-d*c,t[8]=m*c+u,t[1]=c,t[5]=r*h,t[9]=-a*h,t[2]=-l*h,t[6]=u*c+m,t[10]=d-y*c}else if(e.order==="XZY"){let d=r*o,u=r*l,m=a*o,y=a*l;t[0]=o*h,t[4]=-c,t[8]=l*h,t[1]=d*c+y,t[5]=r*h,t[9]=u*c-m,t[2]=m*c-u,t[6]=a*h,t[10]=y*c+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gd,e,Wd)}lookAt(e,t,n){let i=this.elements;if(Gt.subVectors(e,t),Gt.lengthSq()===0)Gt.z=1;if(Gt.normalize(),Fn.crossVectors(n,Gt),Fn.lengthSq()===0){if(Math.abs(n.z)===1)Gt.x+=0.0001;else Gt.z+=0.0001;Gt.normalize(),Fn.crossVectors(n,Gt)}return Fn.normalize(),Hs.crossVectors(Gt,Fn),i[0]=Fn.x,i[4]=Hs.x,i[8]=Gt.x,i[1]=Fn.y,i[5]=Hs.y,i[9]=Gt.y,i[2]=Fn.z,i[6]=Hs.z,i[10]=Gt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],h=n[1],c=n[5],d=n[9],u=n[13],m=n[2],y=n[6],_=n[10],f=n[14],p=n[3],A=n[7],b=n[11],T=n[15],L=i[0],E=i[4],P=i[8],H=i[12],M=i[1],x=i[5],C=i[9],G=i[13],j=i[2],O=i[6],K=i[10],W=i[14],Q=i[3],R=i[7],Z=i[11],X=i[15];return s[0]=r*L+a*M+o*j+l*Q,s[4]=r*E+a*x+o*O+l*R,s[8]=r*P+a*C+o*K+l*Z,s[12]=r*H+a*G+o*W+l*X,s[1]=h*L+c*M+d*j+u*Q,s[5]=h*E+c*x+d*O+u*R,s[9]=h*P+c*C+d*K+u*Z,s[13]=h*H+c*G+d*W+u*X,s[2]=m*L+y*M+_*j+f*Q,s[6]=m*E+y*x+_*O+f*R,s[10]=m*P+y*C+_*K+f*Z,s[14]=m*H+y*G+_*W+f*X,s[3]=p*L+A*M+b*j+T*Q,s[7]=p*E+A*x+b*O+T*R,s[11]=p*P+A*C+b*K+T*Z,s[15]=p*H+A*G+b*W+T*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],h=e[2],c=e[6],d=e[10],u=e[14],m=e[3],y=e[7],_=e[11],f=e[15];return m*(+s*o*c-i*l*c-s*a*d+n*l*d+i*a*u-n*o*u)+y*(+t*o*u-t*l*d+s*r*d-i*r*u+i*l*h-s*o*h)+_*(+t*l*c-t*a*u-s*r*c+n*r*u+s*a*h-n*l*h)+f*(-i*a*h-t*o*c+t*a*d+i*r*c-n*r*d+n*o*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],h=e[8],c=e[9],d=e[10],u=e[11],m=e[12],y=e[13],_=e[14],f=e[15],p=c*_*l-y*d*l+y*o*u-a*_*u-c*o*f+a*d*f,A=m*d*l-h*_*l-m*o*u+r*_*u+h*o*f-r*d*f,b=h*y*l-m*c*l+m*a*u-r*y*u-h*a*f+r*c*f,T=m*c*o-h*y*o-m*a*d+r*y*d+h*a*_-r*c*_,L=t*p+n*A+i*b+s*T;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/L;return e[0]=p*E,e[1]=(y*d*s-c*_*s-y*i*u+n*_*u+c*i*f-n*d*f)*E,e[2]=(a*_*s-y*o*s+y*i*l-n*_*l-a*i*f+n*o*f)*E,e[3]=(c*o*s-a*d*s-c*i*l+n*d*l+a*i*u-n*o*u)*E,e[4]=A*E,e[5]=(h*_*s-m*d*s+m*i*u-t*_*u-h*i*f+t*d*f)*E,e[6]=(m*o*s-r*_*s-m*i*l+t*_*l+r*i*f-t*o*f)*E,e[7]=(r*d*s-h*o*s+h*i*l-t*d*l-r*i*u+t*o*u)*E,e[8]=b*E,e[9]=(m*c*s-h*y*s-m*n*u+t*y*u+h*n*f-t*c*f)*E,e[10]=(r*y*s-m*a*s+m*n*l-t*y*l-r*n*f+t*a*f)*E,e[11]=(h*a*s-r*c*s-h*n*l+t*c*l+r*n*u-t*a*u)*E,e[12]=T*E,e[13]=(h*y*i-m*c*i+m*n*d-t*y*d-h*n*_+t*c*_)*E,e[14]=(m*a*i-r*y*i-m*n*o+t*y*o+r*n*_-t*a*_)*E,e[15]=(r*c*i-h*a*i+h*n*o-t*c*o-r*n*d+t*a*d)*E,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,h=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,h*a+n,h*o-i*r,0,l*o-i*a,h*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,h=r+r,c=a+a,d=s*l,u=s*h,m=s*c,y=r*h,_=r*c,f=a*c,p=o*l,A=o*h,b=o*c,{x:T,y:L,z:E}=n;return i[0]=(1-(y+f))*T,i[1]=(u+b)*T,i[2]=(m-A)*T,i[3]=0,i[4]=(u-b)*L,i[5]=(1-(d+f))*L,i[6]=(_+p)*L,i[7]=0,i[8]=(m+A)*E,i[9]=(_-p)*E,i[10]=(1-(d+y))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=bi.set(i[0],i[1],i[2]).length(),r=bi.set(i[4],i[5],i[6]).length(),a=bi.set(i[8],i[9],i[10]).length();if(this.determinant()<0)s=-s;e.x=i[12],e.y=i[13],e.z=i[14],sn.copy(this);let l=1/s,h=1/r,c=1/a;return sn.elements[0]*=l,sn.elements[1]*=l,sn.elements[2]*=l,sn.elements[4]*=h,sn.elements[5]*=h,sn.elements[6]*=h,sn.elements[8]*=c,sn.elements[9]*=c,sn.elements[10]*=c,t.setFromRotationMatrix(sn),n.x=s,n.y=r,n.z=a,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,h=2*s/(t-e),c=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),m,y;if(o)m=s/(r-s),y=r*s/(r-s);else if(a===2000)m=-(r+s)/(r-s),y=-2*r*s/(r-s);else if(a===2001)m=-r/(r-s),y=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,h=2/(t-e),c=2/(n-i),d=-(t+e)/(t-e),u=-(n+i)/(n-i),m,y;if(o)m=1/(r-s),y=r/(r-s);else if(a===2000)m=-2/(r-s),y=-(r+s)/(r-s);else if(a===2001)m=-1/(r-s),y=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=c,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var bi=new z,sn=new rt,Gd=new z(0,0,0),Wd=new z(1,1,1),Fn=new z,Hs=new z,Gt=new z,kl=new rt,Cl=new hn;class on{constructor(e=0,t=0,n=0,i=on.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],h=i[9],c=i[2],d=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(je(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<0.9999999)this._y=Math.atan2(a,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-c,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(je(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-c,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-je(c,-1,1)),Math.abs(c)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(je(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-h,l),this._y=Math.atan2(-c,s);else this._x=0,this._y=Math.atan2(a,u);break;case"XZY":if(this._z=Math.asin(-je(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-h,u),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return kl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cl.setFromEuler(this),this.setFromQuaternion(Cl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}on.DEFAULT_ORDER="XYZ";class xs{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Vd=0,Pl=new z,Mi=new hn,bn=new rt,Gs=new z,ss=new z,jd=new z,Xd=new hn,Il=new z(1,0,0),Dl=new z(0,1,0),zl=new z(0,0,1),Ll={type:"added"},Zd={type:"removed"},Si={type:"childadded",child:null},fa={type:"childremoved",child:null};class It extends An{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=It.DEFAULT_UP.clone();let e=new z,t=new on,n=new hn,i=new z(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new rt},normalMatrix:{value:new He}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=It.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mi.setFromAxisAngle(e,t),this.quaternion.multiply(Mi),this}rotateOnWorldAxis(e,t){return Mi.setFromAxisAngle(e,t),this.quaternion.premultiply(Mi),this}rotateX(e){return this.rotateOnAxis(Il,e)}rotateY(e){return this.rotateOnAxis(Dl,e)}rotateZ(e){return this.rotateOnAxis(zl,e)}translateOnAxis(e,t){return Pl.copy(e).applyQuaternion(this.quaternion),this.position.add(Pl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Il,e)}translateY(e){return this.translateOnAxis(Dl,e)}translateZ(e){return this.translateOnAxis(zl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)Gs.copy(e);else Gs.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)bn.lookAt(ss,Gs,this.up);else bn.lookAt(Gs,ss,this.up);if(this.quaternion.setFromRotationMatrix(bn),i)bn.extractRotation(i.matrixWorld),Mi.setFromRotationMatrix(bn),this.quaternion.premultiply(Mi.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ll),Si.child=e,this.dispatchEvent(Si),Si.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zd),fa.child=e,this.dispatchEvent(fa),fa.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),bn.multiply(e.parent.matrixWorld);return e.applyMatrix4(bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ll),Si.child=e,this.dispatchEvent(Si),Si.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,e,jd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,Xd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null)n.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(t===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,this.name!=="")i.name=this.name;if(this.castShadow===!0)i.castShadow=!0;if(this.receiveShadow===!0)i.receiveShadow=!0;if(this.visible===!1)i.visible=!1;if(this.frustumCulled===!1)i.frustumCulled=!1;if(this.renderOrder!==0)i.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1)i.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,h=o.length;l<h;l++){let c=o[l];s(e.shapes,c)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),h=r(e.images),c=r(e.shapes),d=r(e.skeletons),u=r(e.animations),m=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(h.length>0)n.images=h;if(c.length>0)n.shapes=c;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(m.length>0)n.nodes=m}return n.object=i,n;function r(a){let o=[];for(let l in a){let h=a[l];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}}It.DEFAULT_UP=new z(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var rn=new z,Mn=new z,pa=new z,Sn=new z,wi=new z,Ti=new z,Ul=new z,ma=new z,ga=new z,va=new z,_a=new ht,ya=new ht,xa=new ht;class $t{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),rn.subVectors(e,t),i.cross(rn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){rn.subVectors(i,t),Mn.subVectors(n,t),pa.subVectors(e,t);let r=rn.dot(rn),a=rn.dot(Mn),o=rn.dot(pa),l=Mn.dot(Mn),h=Mn.dot(pa),c=r*l-a*a;if(c===0)return s.set(0,0,0),null;let d=1/c,u=(l*o-a*h)*d,m=(r*h-a*o)*d;return s.set(1-u-m,m,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Sn)===null)return!1;return Sn.x>=0&&Sn.y>=0&&Sn.x+Sn.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,Sn)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Sn.x),o.addScaledVector(r,Sn.y),o.addScaledVector(a,Sn.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return _a.setScalar(0),ya.setScalar(0),xa.setScalar(0),_a.fromBufferAttribute(e,t),ya.fromBufferAttribute(e,n),xa.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(_a,s.x),r.addScaledVector(ya,s.y),r.addScaledVector(xa,s.z),r}static isFrontFacing(e,t,n,i){return rn.subVectors(n,t),Mn.subVectors(e,t),rn.cross(Mn).dot(i)<0?!0:!1}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return rn.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),rn.cross(Mn).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return $t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return $t.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return $t.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return $t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return $t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;wi.subVectors(i,n),Ti.subVectors(s,n),ma.subVectors(e,n);let o=wi.dot(ma),l=Ti.dot(ma);if(o<=0&&l<=0)return t.copy(n);ga.subVectors(e,i);let h=wi.dot(ga),c=Ti.dot(ga);if(h>=0&&c<=h)return t.copy(i);let d=o*c-h*l;if(d<=0&&o>=0&&h<=0)return r=o/(o-h),t.copy(n).addScaledVector(wi,r);va.subVectors(e,s);let u=wi.dot(va),m=Ti.dot(va);if(m>=0&&u<=m)return t.copy(s);let y=u*l-o*m;if(y<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Ti,a);let _=h*m-u*c;if(_<=0&&c-h>=0&&u-m>=0)return Ul.subVectors(s,i),a=(c-h)/(c-h+(u-m)),t.copy(i).addScaledVector(Ul,a);let f=1/(_+y+d);return r=y*f,a=d*f,t.copy(n).addScaledVector(wi,r).addScaledVector(Ti,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}var Vh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},Ws={h:0,s:0,l:0};function ba(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class Ze{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=qe.workingColorSpace){if(e=go(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=ba(r,s,e+0.3333333333333333),this.g=ba(r,s,e),this.b=ba(r,s,e-0.3333333333333333)}return qe.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Vh[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else console.warn("THREE.Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tn(e.r),this.g=Tn(e.g),this.b=Tn(e.b),this}copyLinearToSRGB(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return qe.workingToColorSpace(Et.copy(this),e),Math.round(je(Et.r*255,0,255))*65536+Math.round(je(Et.g*255,0,255))*256+Math.round(je(Et.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(Et.copy(this),t);let{r:n,g:i,b:s}=Et,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,h=(a+r)/2;if(a===r)o=0,l=0;else{let c=r-a;switch(l=h<=0.5?c/(r+a):c/(2-r-a),r){case n:o=(i-s)/c+(i<s?6:0);break;case i:o=(s-n)/c+2;break;case s:o=(n-i)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(Et.copy(this),t),e.r=Et.r,e.g=Et.g,e.b=Et.b,e}getStyle(e="srgb"){qe.workingToColorSpace(Et.copy(this),e);let{r:t,g:n,b:i}=Et;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(On),this.setHSL(On.h+e,On.s+t,On.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(On),e.getHSL(Ws);let n=os(On.h,Ws.h,t),i=os(On.s,Ws.s,t),s=os(On.l,Ws.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Et=new Ze;Ze.NAMES=Vh;var qd=0;class ii extends An{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!=="")n.name=this.name;if(this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)n.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.shadowSide!==null)n.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)n.blending=this.blending;if(this.side!==0)n.side=this.side;if(this.vertexColors===!0)n.vertexColors=!0;if(this.opacity<1)n.opacity=this.opacity;if(this.transparent===!0)n.transparent=!0;if(this.blendSrc!==204)n.blendSrc=this.blendSrc;if(this.blendDst!==205)n.blendDst=this.blendDst;if(this.blendEquation!==100)n.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)n.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)n.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)n.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)n.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)n.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)n.depthFunc=this.depthFunc;if(this.depthTest===!1)n.depthTest=this.depthTest;if(this.depthWrite===!1)n.depthWrite=this.depthWrite;if(this.colorWrite===!1)n.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)n.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)n.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)n.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)n.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)n.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)n.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)n.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)n.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)n.rotation=this.rotation;if(this.polygonOffset===!0)n.polygonOffset=!0;if(this.polygonOffsetFactor!==0)n.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)n.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)n.linewidth=this.linewidth;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.dithering===!0)n.dithering=!0;if(this.alphaTest>0)n.alphaTest=this.alphaTest;if(this.alphaHash===!0)n.alphaHash=!0;if(this.alphaToCoverage===!0)n.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)n.premultipliedAlpha=!0;if(this.forceSinglePass===!0)n.forceSinglePass=!0;if(this.wireframe===!0)n.wireframe=!0;if(this.wireframeLinewidth>1)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)n.flatShading=!0;if(this.visible===!1)n.visible=!1;if(this.toneMapped===!1)n.toneMapped=!1;if(this.fog===!1)n.fog=!1;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}class Vi extends ii{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var ft=new z,Vs=new Be,Yd=0;class mt{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vs.fromBufferAttribute(this,t),Vs.applyMatrix3(e),this.setXY(t,Vs.x,Vs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix3(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix4(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyNormalMatrix(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.transformDirection(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=Ci(n,this.array);return n}setComponent(e,t,n){if(this.normalized)n=Ct(n,this.array);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=Ci(t,this.array);return t}setX(e,t){if(this.normalized)t=Ct(t,this.array);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=Ci(t,this.array);return t}setY(e,t){if(this.normalized)t=Ct(t,this.array);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=Ci(t,this.array);return t}setZ(e,t){if(this.normalized)t=Ct(t,this.array);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=Ci(t,this.array);return t}setW(e,t){if(this.normalized)t=Ct(t,this.array);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=Ct(t,this.array),n=Ct(n,this.array);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=Ct(t,this.array),n=Ct(n,this.array),i=Ct(i,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=Ct(t,this.array),n=Ct(n,this.array),i=Ct(i,this.array),s=Ct(s,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")e.name=this.name;if(this.usage!==35044)e.usage=this.usage;return e}}class xr extends mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class br extends mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class En extends mt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Kd=0,Jt=new rt,Ma=new It,Ei=new z,Wt=new kn,rs=new kn,xt=new z;class Qt extends An{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((_o(e))?br:xr)(e,1);else this.index=e;return this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new He().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(e){return Jt.makeRotationFromQuaternion(e),this.applyMatrix4(Jt),this}rotateX(e){return Jt.makeRotationX(e),this.applyMatrix4(Jt),this}rotateY(e){return Jt.makeRotationY(e),this.applyMatrix4(Jt),this}rotateZ(e){return Jt.makeRotationZ(e),this.applyMatrix4(Jt),this}translate(e,t,n){return Jt.makeTranslation(e,t,n),this.applyMatrix4(Jt),this}scale(e,t,n){return Jt.makeScale(e,t,n),this.applyMatrix4(Jt),this}lookAt(e){return Ma.lookAt(e),Ma.updateMatrix(),this.applyMatrix4(Ma.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ei).negate(),this.translate(Ei.x,Ei.y,Ei.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new En(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new kn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(Wt.setFromBufferAttribute(s),this.morphTargetsRelative)xt.addVectors(this.boundingBox.min,Wt.min),this.boundingBox.expandByPoint(xt),xt.addVectors(this.boundingBox.max,Wt.max),this.boundingBox.expandByPoint(xt);else this.boundingBox.expandByPoint(Wt.min),this.boundingBox.expandByPoint(Wt.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new ys;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Wt.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(rs.setFromBufferAttribute(a),this.morphTargetsRelative)xt.addVectors(Wt.min,rs.min),Wt.expandByPoint(xt),xt.addVectors(Wt.max,rs.max),Wt.expandByPoint(xt);else Wt.expandByPoint(rs.min),Wt.expandByPoint(rs.max)}Wt.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)xt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(xt));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++){if(xt.fromBufferAttribute(a,l),o)Ei.fromBufferAttribute(e,l),xt.add(Ei);i=Math.max(i,n.distanceToSquared(xt))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new mt(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],o=[];for(let P=0;P<n.count;P++)a[P]=new z,o[P]=new z;let l=new z,h=new z,c=new z,d=new Be,u=new Be,m=new Be,y=new z,_=new z;function f(P,H,M){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,H),c.fromBufferAttribute(n,M),d.fromBufferAttribute(s,P),u.fromBufferAttribute(s,H),m.fromBufferAttribute(s,M),h.sub(l),c.sub(l),u.sub(d),m.sub(d);let x=1/(u.x*m.y-m.x*u.y);if(!isFinite(x))return;y.copy(h).multiplyScalar(m.y).addScaledVector(c,-u.y).multiplyScalar(x),_.copy(c).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(x),a[P].add(y),a[H].add(y),a[M].add(y),o[P].add(_),o[H].add(_),o[M].add(_)}let p=this.groups;if(p.length===0)p=[{start:0,count:e.count}];for(let P=0,H=p.length;P<H;++P){let M=p[P],{start:x,count:C}=M;for(let G=x,j=x+C;G<j;G+=3)f(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let A=new z,b=new z,T=new z,L=new z;function E(P){T.fromBufferAttribute(i,P),L.copy(T);let H=a[P];A.copy(H),A.sub(T.multiplyScalar(T.dot(H))).normalize(),b.crossVectors(L,H);let x=b.dot(o[P])<0?-1:1;r.setXYZW(P,A.x,A.y,A.z,x)}for(let P=0,H=p.length;P<H;++P){let M=p[P],{start:x,count:C}=M;for(let G=x,j=x+C;G<j;G+=3)E(e.getX(G+0)),E(e.getX(G+1)),E(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new z,s=new z,r=new z,a=new z,o=new z,l=new z,h=new z,c=new z;if(e)for(let d=0,u=e.count;d<u;d+=3){let m=e.getX(d+0),y=e.getX(d+1),_=e.getX(d+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,_),h.subVectors(r,s),c.subVectors(i,s),h.cross(c),a.fromBufferAttribute(n,m),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,_),a.add(h),o.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,s),c.subVectors(i,s),h.cross(c),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xt.fromBufferAttribute(e,t),xt.normalize(),e.setXYZ(t,xt.x,xt.y,xt.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:h,normalized:c}=a,d=new l.constructor(o.length*h),u=0,m=0;for(let y=0,_=o.length;y<_;y++){if(a.isInterleavedBufferAttribute)u=o[y]*a.data.stride+a.offset;else u=o[y]*h;for(let f=0;f<h;f++)d[m++]=l[u++]}return new mt(d,h,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Qt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let h=0,c=l.length;h<c;h++){let d=l[h],u=e(d,n);o.push(u)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!=="")e.name=this.name;if(Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],h=[];for(let c=0,d=l.length;c<d;c++){let u=l[c];h.push(u.toJSON(e.data))}if(h.length>0)i[o]=h,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],c=s[l];for(let d=0,u=c.length;d<u;d++)h.push(c[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,h=r.length;l<h;l++){let c=r[l];this.addGroup(c.start,c.count,c.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Nl=new rt,Qn=new Wi,js=new ys,Fl=new z,Xs=new z,Zs=new z,qs=new z,Sa=new z,Ys=new z,Ol=new z,Ks=new z;class Dt extends It{constructor(e=new Qt,t=new Vi){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){Ys.set(0,0,0);for(let o=0,l=s.length;o<l;o++){let h=a[o],c=s[o];if(h===0)continue;if(Sa.fromBufferAttribute(c,e),r)Ys.addScaledVector(Sa,h);else Ys.addScaledVector(Sa.sub(t),h)}t.add(Ys)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(js.copy(n.boundingSphere),js.applyMatrix4(s),Qn.copy(e.ray).recast(e.near),js.containsPoint(Qn.origin)===!1){if(Qn.intersectSphere(js,Fl)===null)return;if(Qn.origin.distanceToSquared(Fl)>(e.far-e.near)**2)return}if(Nl.copy(s).invert(),Qn.copy(e.ray).applyMatrix4(Nl),n.boundingBox!==null){if(Qn.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,Qn)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,c=s.attributes.normal,{groups:d,drawRange:u}=s;if(a!==null)if(Array.isArray(r))for(let m=0,y=d.length;m<y;m++){let _=d[m],f=r[_.materialIndex],p=Math.max(_.start,u.start),A=Math.min(a.count,Math.min(_.start+_.count,u.start+u.count));for(let b=p,T=A;b<T;b+=3){let L=a.getX(b),E=a.getX(b+1),P=a.getX(b+2);if(i=Js(this,f,e,n,l,h,c,L,E,P),i)i.faceIndex=Math.floor(b/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let m=Math.max(0,u.start),y=Math.min(a.count,u.start+u.count);for(let _=m,f=y;_<f;_+=3){let p=a.getX(_),A=a.getX(_+1),b=a.getX(_+2);if(i=Js(this,r,e,n,l,h,c,p,A,b),i)i.faceIndex=Math.floor(_/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let m=0,y=d.length;m<y;m++){let _=d[m],f=r[_.materialIndex],p=Math.max(_.start,u.start),A=Math.min(o.count,Math.min(_.start+_.count,u.start+u.count));for(let b=p,T=A;b<T;b+=3){let L=b,E=b+1,P=b+2;if(i=Js(this,f,e,n,l,h,c,L,E,P),i)i.faceIndex=Math.floor(b/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let m=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);for(let _=m,f=y;_<f;_+=3){let p=_,A=_+1,b=_+2;if(i=Js(this,r,e,n,l,h,c,p,A,b),i)i.faceIndex=Math.floor(_/3),t.push(i)}}}}function Jd(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;Ks.copy(o),Ks.applyMatrix4(e.matrixWorld);let h=n.ray.origin.distanceTo(Ks);if(h<n.near||h>n.far)return null;return{distance:h,point:Ks.clone(),object:e}}function Js(e,t,n,i,s,r,a,o,l,h){e.getVertexPosition(o,Xs),e.getVertexPosition(l,Zs),e.getVertexPosition(h,qs);let c=Jd(e,t,n,i,Xs,Zs,qs,Ol);if(c){let d=new z;if($t.getBarycoord(Ol,Xs,Zs,qs,d),s)c.uv=$t.getInterpolatedAttribute(s,o,l,h,d,new Be);if(r)c.uv1=$t.getInterpolatedAttribute(r,o,l,h,d,new Be);if(a){if(c.normal=$t.getInterpolatedAttribute(a,o,l,h,d,new z),c.normal.dot(i.direction)>0)c.normal.multiplyScalar(-1)}let u={a:o,b:l,c:h,normal:new z,materialIndex:0};$t.getNormal(Xs,Zs,qs,u.normal),c.face=u,c.barycoord=d}return c}class ji extends Qt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],h=[],c=[],d=0,u=0;m("z","y","x",-1,-1,n,t,e,r,s,0),m("z","y","x",1,-1,n,t,-e,r,s,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new En(l,3)),this.setAttribute("normal",new En(h,3)),this.setAttribute("uv",new En(c,2));function m(y,_,f,p,A,b,T,L,E,P,H){let M=b/E,x=T/P,C=b/2,G=T/2,j=L/2,O=E+1,K=P+1,W=0,Q=0,R=new z;for(let Z=0;Z<K;Z++){let X=Z*x-G;for(let re=0;re<O;re++){let he=re*M-C;R[y]=he*p,R[_]=X*A,R[f]=j,l.push(R.x,R.y,R.z),R[y]=0,R[_]=0,R[f]=L>0?1:-1,h.push(R.x,R.y,R.z),c.push(re/E),c.push(1-Z/P),W+=1}}for(let Z=0;Z<P;Z++)for(let X=0;X<E;X++){let re=d+X+O*Z,he=d+X+O*(Z+1),Ge=d+(X+1)+O*(Z+1),ve=d+(X+1)+O*Z;o.push(re,he,ve),o.push(he,Ge,ve),Q+=6}a.addGroup(u,Q,H),u+=Q,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ji(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function si(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion))if(s.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))t[n][i]=s.slice();else t[n][i]=s}}return t}function At(e){let t={};for(let n=0;n<e.length;n++){let i=si(e[n]);for(let s in i)t[s]=i[s]}return t}function $d(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function bo(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return qe.workingColorSpace}var jh={clone:si,merge:At},Qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gn extends ii{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qd,this.fragmentShader=eu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=si(e.uniforms),this.uniformsGroups=$d(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}}class Mr extends It{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var Bn=new z,Bl=new Be,Hl=new Be;class Pt extends Mr{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=Ii*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(as*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return Ii*2*Math.atan(Math.tan(as*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bn.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bn.x,Bn.y).multiplyScalar(-e/Bn.z),Bn.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bn.x,Bn.y).multiplyScalar(-e/Bn.z)}getViewSize(e,t){return this.getViewBounds(e,Bl,Hl),t.subVectors(Hl,Bl)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(as*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}var Ai=-90,Ri=1;class Mo extends It{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Pt(Ai,Ri,e,t);i.layers=this.layers,this.add(i);let s=new Pt(Ai,Ri,e,t);s.layers=this.layers,this.add(s);let r=new Pt(Ai,Ri,e,t);r.layers=this.layers,this.add(r);let a=new Pt(Ai,Ri,e,t);a.layers=this.layers,this.add(a);let o=new Pt(Ai,Ri,e,t);o.layers=this.layers,this.add(o);let l=new Pt(Ai,Ri,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,h]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,o),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(c,d,u),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Sr extends wt{constructor(e=[],t=301,n,i,s,r,a,o,l,h){super(e,t,n,i,s,r,a,o,l,h);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class So extends Rn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Sr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ji(5,5,5),s=new gn({name:"CubemapFromEquirect",uniforms:si(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let r=new Dt(i,s),a=t.minFilter;if(t.minFilter===1008)t.minFilter=1006;return new Mo(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class wn extends It{constructor(){super();this.isGroup=!0,this.type="Group"}}var tu={type:"move"};class bs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let y of e.hand.values()){let _=t.getJointPose(y,n),f=this._getHandJoint(l,y);if(_!==null)f.matrix.fromArray(_.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=_.radius;f.visible=_!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],d=h.position.distanceTo(c.position),u=0.02,m=0.005;if(l.inputState.pinching&&d>u+m)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&d<=u-m)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(tu)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class wr extends It{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){if(super.copy(e,t),e.background!==null)this.background=e.background.clone();if(e.environment!==null)this.environment=e.environment.clone();if(e.fog!==null)this.fog=e.fog.clone();if(this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null)this.overrideMaterial=e.overrideMaterial.clone();return this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)t.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)t.object.backgroundIntensity=this.backgroundIntensity;if(t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)t.object.environmentIntensity=this.environmentIntensity;return t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Tr extends wt{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,h=1003,c,d){super(null,r,a,o,l,h,i,s,c,d);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var wa=new z,nu=new z,iu=new He;class an{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=wa.subVectors(n,t).cross(nu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(wa),i=this.normal.dot(n);if(i===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let s=-(e.start.dot(this.normal)+this.constant)/i;if(s<0||s>1)return null;return t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||iu.getNormalMatrix(e),i=this.coplanarPoint(wa).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}var ei=new ys,su=new Be(0.5,0.5),$s=new z;class Er{constructor(e=new an,t=new an,n=new an,i=new an,s=new an,r=new an){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],c=s[5],d=s[6],u=s[7],m=s[8],y=s[9],_=s[10],f=s[11],p=s[12],A=s[13],b=s[14],T=s[15];if(i[0].setComponents(l-r,u-h,f-m,T-p).normalize(),i[1].setComponents(l+r,u+h,f+m,T+p).normalize(),i[2].setComponents(l+a,u+c,f+y,T+A).normalize(),i[3].setComponents(l-a,u-c,f-y,T-A).normalize(),n)i[4].setComponents(o,d,_,b).normalize(),i[5].setComponents(l-o,u-d,f-_,T-b).normalize();else if(i[4].setComponents(l-o,u-d,f-_,T-b).normalize(),t===2000)i[5].setComponents(l+o,u+d,f+_,T+b).normalize();else if(t===2001)i[5].setComponents(o,d,_,b).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(e){ei.center.set(0,0,0);let t=su.distanceTo(e.center);return ei.radius=0.7071067811865476+t,ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if($s.x=i.normal.x>0?e.max.x:e.min.x,$s.y=i.normal.y>0?e.max.y:e.min.y,$s.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint($s)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ar extends wt{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,h=1026,c=1){if(h!==1026&&h!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:c};super(d,i,s,r,a,o,h,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);if(this.compareFunction!==null)t.compareFunction=this.compareFunction;return t}}class Rr extends wt{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ms extends Qt{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,h=o+1,c=e/a,d=t/o,u=[],m=[],y=[],_=[];for(let f=0;f<h;f++){let p=f*d-r;for(let A=0;A<l;A++){let b=A*c-s;m.push(b,-p,0),y.push(0,0,1),_.push(A/a),_.push(1-f/o)}}for(let f=0;f<o;f++)for(let p=0;p<a;p++){let A=p+l*f,b=p+l*(f+1),T=p+1+l*(f+1),L=p+1+l*f;u.push(A,b,L),u.push(b,T,L)}this.setIndex(u),this.setAttribute("position",new En(m,3)),this.setAttribute("normal",new En(y,3)),this.setAttribute("uv",new En(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ms(e.width,e.height,e.widthSegments,e.heightSegments)}}class kr extends ii{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class wo extends ii{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class To extends ii{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Qs(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function ru(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}class Xi{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class Eo extends Xi{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,h=this._offsetPrev,c=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-t)/(i-t),y=m*m,_=y*m,f=-d*_+2*d*y-d*m,p=(1+d)*_+(-1.5-2*d)*y+(-0.5+d)*m+1,A=(-1-u)*_+(1.5+u)*y+0.5*m,b=u*_-u*y;for(let T=0;T!==a;++T)s[T]=f*r[h+T]+p*r[l+T]+A*r[o+T]+b*r[c+T];return s}}class Ao extends Xi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,h=(n-t)/(i-t),c=1-h;for(let d=0;d!==a;++d)s[d]=r[l+d]*c+r[o+d]*h;return s}}class Ro extends Xi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class en{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qs(t,this.TimeBufferType),this.values=Qs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qs(e.times,Array),values:Qs(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Eo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(ru(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(!i){let c=a*n,d=c-n,u=c+n;for(let m=0;m!==n;++m){let y=t[c+m];if(y!==t[d+m]||y!==t[u+m]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let c=a*n,d=r*n;for(let u=0;u!==n;++u)t[d+u]=t[c+u]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}en.prototype.ValueTypeName="";en.prototype.TimeBufferType=Float32Array;en.prototype.ValueBufferType=Float32Array;en.prototype.DefaultInterpolation=2301;class ri extends en{constructor(e,t,n){super(e,t,n)}}ri.prototype.ValueTypeName="bool";ri.prototype.ValueBufferType=Array;ri.prototype.DefaultInterpolation=2300;ri.prototype.InterpolantFactoryMethodLinear=void 0;ri.prototype.InterpolantFactoryMethodSmooth=void 0;class ko extends en{constructor(e,t,n,i){super(e,t,n,i)}}ko.prototype.ValueTypeName="color";class Co extends en{constructor(e,t,n,i){super(e,t,n,i)}}Co.prototype.ValueTypeName="number";class Po extends Xi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)hn.slerpFlat(s,0,r,l-a,r,l,o);return s}}class Cr extends en{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Po(this.times,this.values,this.getValueSize(),e)}}Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;class ai extends en{constructor(e,t,n){super(e,t,n)}}ai.prototype.ValueTypeName="string";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=2300;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;class Io extends en{constructor(e,t,n,i){super(e,t,n,i)}}Io.prototype.ValueTypeName="vector";var er={enabled:!1,files:{},add:function(e,t){if(this.enabled===!1)return;this.files[e]=t},get:function(e){if(this.enabled===!1)return;return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};class Do{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(h,r,a)}s=!0},this.itemEnd=function(h){if(r++,i.onProgress!==void 0)i.onProgress(h,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(h){if(i.onError!==void 0)i.onError(h)},this.resolveURL=function(h){if(o)return o(h);return h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);if(c!==-1)l.splice(c,2);return this},this.getHandler=function(h){for(let c=0,d=l.length;c<d;c+=2){let u=l[c],m=l[c+1];if(u.global)u.lastIndex=0;if(u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var Xh=new Do;class Ss{constructor(e){this.manager=e!==void 0?e:Xh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Ss.DEFAULT_MATERIAL_NAME="__DEFAULT";var ki=new WeakMap;class zo extends Ss{constructor(e){super(e)}load(e,t,n,i){if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=this,r=er.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){if(t)t(r);s.manager.itemEnd(e)},0);else{let c=ki.get(r);if(c===void 0)c=[],ki.set(r,c);c.push({onLoad:t,onError:i})}return r}let a=Di("img");function o(){if(h(),t)t(this);let c=ki.get(this)||[];for(let d=0;d<c.length;d++){let u=c[d];if(u.onLoad)u.onLoad(this)}ki.delete(this),s.manager.itemEnd(e)}function l(c){if(h(),i)i(c);er.remove(`image:${e}`);let d=ki.get(this)||[];for(let u=0;u<d.length;u++){let m=d[u];if(m.onError)m.onError(c)}ki.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",o,!1),a.removeEventListener("error",l,!1)}if(a.addEventListener("load",o,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)a.crossOrigin=this.crossOrigin}return er.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}}class Pr extends Ss{constructor(e){super(e)}load(e,t,n,i){let s=new wt,r=new zo(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){if(s.image=a,s.needsUpdate=!0,t!==void 0)t(s)},n,i),s}}class Lo extends It{constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);if(t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0)t.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)t.object.distance=this.distance;if(this.angle!==void 0)t.object.angle=this.angle;if(this.decay!==void 0)t.object.decay=this.decay;if(this.penumbra!==void 0)t.object.penumbra=this.penumbra;if(this.shadow!==void 0)t.object.shadow=this.shadow.toJSON();if(this.target!==void 0)t.object.target=this.target.uuid;return t}}class Uo extends Mr{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=h*this.view.offsetY,o=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Ir extends Lo{constructor(e,t){super(e,t);this.isAmbientLight=!0,this.type="AmbientLight"}}class No extends Pt{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}var Fo="\\[\\]\\.:\\/",au=new RegExp("["+Fo+"]","g"),Oo="[^"+Fo+"]",ou="[^"+Fo.replace("\\.","")+"]",lu=/((?:WC+[\/:])*)/.source.replace("WC",Oo),hu=/(WCOD+)?/.source.replace("WCOD",ou),cu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oo),du=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oo),uu=new RegExp("^"+lu+hu+cu+du+"$"),fu=["material","materials","bones","map"];class Zh{constructor(e,t,n){let i=n||Ke.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Ke{constructor(e,t,n){this.path=t,this.parsedPath=n||Ke.parseTrackName(t),this.node=Ke.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new Ke(e,t,n);else return new Ke.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(au,"")}static parseTrackName(e){let t=uu.exec(e);if(t===null)throw Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(fu.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=Ke.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ke.Composite=Zh;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kv=new Float32Array(1);var Gl=new rt;class Dr{constructor(e,t,n=0,i=1/0){this.ray=new Wi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new xs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Gl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gl),this}intersectObject(e,t=!0,n=[]){return Ta(e,this,n,t),n.sort(Wl),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Ta(e[i],this,n,t);return n.sort(Wl),n}}function Wl(e,t){return e.distance-t.distance}function Ta(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let a=0,o=r.length;a<o;a++)Ta(r[a],t,n,!0)}}class ws{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=je(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){if(this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(e,n),this.phi=Math.acos(je(t/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class zr extends An{constructor(e,t=null){super();this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}if(this.domElement!==null)this.disconnect();this.domElement=e}disconnect(){}dispose(){}update(){}}function Bo(e,t,n,i){let s=pu(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function pu(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="180";function vc(){let e=null,t=!1,n=null,i=null;function s(r,a){n(r,a),i=e.requestAnimationFrame(s)}return{start:function(){if(t===!0)return;if(n===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function mu(e){let t=new WeakMap;function n(o,l){let{array:h,usage:c}=o,d=h.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,h,c),o.onUploadCallback();let m;if(h instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=e.HALF_FLOAT;else if(h instanceof Uint16Array)if(o.isFloat16BufferAttribute)m=e.HALF_FLOAT;else m=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=e.SHORT;else if(h instanceof Uint32Array)m=e.UNSIGNED_INT;else if(h instanceof Int32Array)m=e.INT;else if(h instanceof Int8Array)m=e.BYTE;else if(h instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,h){let{array:c,updateRanges:d}=l;if(e.bindBuffer(h,o),d.length===0)e.bufferSubData(h,0,c);else{d.sort((m,y)=>m.start-y.start);let u=0;for(let m=1;m<d.length;m++){let y=d[u],_=d[m];if(_.start<=y.start+y.count+1)y.count=Math.max(y.count,_.start+_.count-y.start);else++u,d[u]=_}d.length=u+1;for(let m=0,y=d.length;m<y;m++){let _=d[m];e.bufferSubData(h,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){if(o.isInterleavedBufferAttribute)o=o.data;return t.get(o)}function r(o){if(o.isInterleavedBufferAttribute)o=o.data;let l=t.get(o);if(l)e.deleteBuffer(l.buffer),t.delete(o)}function a(o,l){if(o.isInterleavedBufferAttribute)o=o.data;if(o.isGLBufferAttribute){let c=t.get(o);if(!c||c.version<o.version)t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,n(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var gu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vu=`#ifdef USE_ALPHAHASH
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
#endif`,_u=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mu=`#ifdef USE_AOMAP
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
#endif`,Su=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wu=`#ifdef USE_BATCHING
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
#endif`,Tu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Eu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Au=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ru=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ku=`#ifdef USE_IRIDESCENCE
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
#endif`,Cu=`#ifdef USE_BUMPMAP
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
#endif`,Pu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Iu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Du=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Uu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ou=`#define PI 3.141592653589793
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
} // validated`,Bu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hu=`vec3 transformedNormal = objectNormal;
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
#endif`,Gu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ju=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qu=`#ifdef USE_ENVMAP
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
#endif`,Yu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ku=`#ifdef USE_ENVMAP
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
#endif`,Ju=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$u=`#ifdef USE_ENVMAP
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
#endif`,Qu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ef=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sf=`#ifdef USE_GRADIENTMAP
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
}`,rf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,af=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lf=`uniform bool receiveShadow;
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
#endif`,hf=`#ifdef USE_ENVMAP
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
#endif`,cf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,df=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pf=`PhysicalMaterial material;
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
#endif`,mf=`struct PhysicalMaterial {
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
}`,gf=`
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
#endif`,vf=`#if defined( RE_IndirectDiffuse )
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
#endif`,_f=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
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
#endif`,Ef=`#if defined( USE_POINTS_UV )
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
#endif`,Af=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,If=`#ifdef USE_MORPHTARGETS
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
#endif`,Df=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Uf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ff=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Of=`#ifdef USE_NORMALMAP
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
#endif`,Bf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hf=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,Wf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$f=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ep=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tp=`float getShadowMask() {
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
}`,np=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ip=`#ifdef USE_SKINNING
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
#endif`,hp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cp=`#ifdef USE_TRANSMISSION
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
#endif`,dp=`#ifdef USE_TRANSMISSION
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
#endif`,up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
}`,_p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mp=`#include <common>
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
}`,Ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ap=`uniform sampler2D tEquirect;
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
}`,kp=`uniform vec3 diffuse;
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
}`,Cp=`#include <common>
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
}`,Pp=`uniform vec3 diffuse;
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
}`,Ip=`#define LAMBERT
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
}`;var Dp=`#define LAMBERT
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
}`,zp=`#define MATCAP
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
}`,Lp=`#define MATCAP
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
}`,Np=`#define NORMAL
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
}`,Fp=`#define PHONG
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
}`,Op=`#define PHONG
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
}`,Bp=`#define STANDARD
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
}`,Hp=`#define STANDARD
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
}`,Wp=`#define TOON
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
}`,Vp=`uniform float size;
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
}`,jp=`uniform vec3 diffuse;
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
}`,Zp=`uniform vec3 color;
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
}`,qp=`uniform float rotation;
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
}`,Yp=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:gu,alphahash_pars_fragment:vu,alphamap_fragment:_u,alphamap_pars_fragment:yu,alphatest_fragment:xu,alphatest_pars_fragment:bu,aomap_fragment:Mu,aomap_pars_fragment:Su,batching_pars_vertex:wu,batching_vertex:Tu,begin_vertex:Eu,beginnormal_vertex:Au,bsdfs:Ru,iridescence_fragment:ku,bumpmap_pars_fragment:Cu,clipping_planes_fragment:Pu,clipping_planes_pars_fragment:Iu,clipping_planes_pars_vertex:Du,clipping_planes_vertex:zu,color_fragment:Lu,color_pars_fragment:Uu,color_pars_vertex:Nu,color_vertex:Fu,common:Ou,cube_uv_reflection_fragment:Bu,defaultnormal_vertex:Hu,displacementmap_pars_vertex:Gu,displacementmap_vertex:Wu,emissivemap_fragment:Vu,emissivemap_pars_fragment:ju,colorspace_fragment:Xu,colorspace_pars_fragment:Zu,envmap_fragment:qu,envmap_common_pars_fragment:Yu,envmap_pars_fragment:Ku,envmap_pars_vertex:Ju,envmap_physical_pars_fragment:hf,envmap_vertex:$u,fog_vertex:Qu,fog_pars_vertex:ef,fog_fragment:tf,fog_pars_fragment:nf,gradientmap_pars_fragment:sf,lightmap_pars_fragment:rf,lights_lambert_fragment:af,lights_lambert_pars_fragment:of,lights_pars_begin:lf,lights_toon_fragment:cf,lights_toon_pars_fragment:df,lights_phong_fragment:uf,lights_phong_pars_fragment:ff,lights_physical_fragment:pf,lights_physical_pars_fragment:mf,lights_fragment_begin:gf,lights_fragment_maps:vf,lights_fragment_end:_f,logdepthbuf_fragment:yf,logdepthbuf_pars_fragment:xf,logdepthbuf_pars_vertex:bf,logdepthbuf_vertex:Mf,map_fragment:Sf,map_pars_fragment:wf,map_particle_fragment:Tf,map_particle_pars_fragment:Ef,metalnessmap_fragment:Af,metalnessmap_pars_fragment:Rf,morphinstance_vertex:kf,morphcolor_vertex:Cf,morphnormal_vertex:Pf,morphtarget_pars_vertex:If,morphtarget_vertex:Df,normal_fragment_begin:zf,normal_fragment_maps:Lf,normal_pars_fragment:Uf,normal_pars_vertex:Nf,normal_vertex:Ff,normalmap_pars_fragment:Of,clearcoat_normal_fragment_begin:Bf,clearcoat_normal_fragment_maps:Hf,clearcoat_pars_fragment:Gf,iridescence_pars_fragment:Wf,opaque_fragment:Vf,packing:jf,premultiplied_alpha_fragment:Xf,project_vertex:Zf,dithering_fragment:qf,dithering_pars_fragment:Yf,roughnessmap_fragment:Kf,roughnessmap_pars_fragment:Jf,shadowmap_pars_fragment:$f,shadowmap_pars_vertex:Qf,shadowmap_vertex:ep,shadowmask_pars_fragment:tp,skinbase_vertex:np,skinning_pars_vertex:ip,skinning_vertex:sp,skinnormal_vertex:rp,specularmap_fragment:ap,specularmap_pars_fragment:op,tonemapping_fragment:lp,tonemapping_pars_fragment:hp,transmission_fragment:cp,transmission_pars_fragment:dp,uv_pars_fragment:up,uv_pars_vertex:fp,uv_vertex:pp,worldpos_vertex:mp,background_vert:gp,background_frag:vp,backgroundCube_vert:_p,backgroundCube_frag:yp,cube_vert:xp,cube_frag:bp,depth_vert:Mp,depth_frag:Sp,distanceRGBA_vert:wp,distanceRGBA_frag:Tp,equirect_vert:Ep,equirect_frag:Ap,linedashed_vert:Rp,linedashed_frag:kp,meshbasic_vert:Cp,meshbasic_frag:Pp,meshlambert_vert:Ip,meshlambert_frag:Dp,meshmatcap_vert:zp,meshmatcap_frag:Lp,meshnormal_vert:Up,meshnormal_frag:Np,meshphong_vert:Fp,meshphong_frag:Op,meshphysical_vert:Bp,meshphysical_frag:Hp,meshtoon_vert:Gp,meshtoon_frag:Wp,points_vert:Vp,points_frag:jp,shadow_vert:Xp,shadow_frag:Zp,sprite_vert:qp,sprite_frag:Yp},ce={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Be(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},vn={basic:{uniforms:At([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:At([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ze(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:At([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:At([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:At([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Ze(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:At([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:At([ce.points,ce.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:At([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:At([ce.common,ce.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:At([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:At([ce.sprite,ce.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:At([ce.common,ce.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:At([ce.lights,ce.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};vn.physical={uniforms:At([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var Lr={r:0,b:0,g:0},oi=new on,Kp=new rt;function Jp(e,t,n,i,s,r,a){let o=new Ze(0),l=r===!0?0:1,h,c,d=null,u=0,m=null;function y(b){let T=b.isScene===!0?b.background:null;if(T&&T.isTexture)T=(b.backgroundBlurriness>0?n:t).get(T);return T}function _(b){let T=!1,L=y(b);if(L===null)p(o,l);else if(L&&L.isColor)p(L,1),T=!0;let E=e.xr.getEnvironmentBlendMode();if(E==="additive")i.buffers.color.setClear(0,0,0,1,a);else if(E==="alpha-blend")i.buffers.color.setClear(0,0,0,0,a);if(e.autoClear||T)i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function f(b,T){let L=y(T);if(L&&(L.isCubeTexture||L.mapping===cs)){if(c===void 0)c=new Dt(new ji(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:si(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,P,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c);if(oi.copy(T.backgroundRotation),oi.x*=-1,oi.y*=-1,oi.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1)oi.y*=-1,oi.z*=-1;if(c.material.uniforms.envMap.value=L,c.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Kp.makeRotationFromEuler(oi)),c.material.toneMapped=qe.getTransfer(L.colorSpace)!==it,d!==L||u!==L.version||m!==e.toneMapping)c.material.needsUpdate=!0,d=L,u=L.version,m=e.toneMapping;c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)}else if(L&&L.isTexture){if(h===void 0)h=new Dt(new Ms(2,2),new gn({name:"BackgroundMaterial",uniforms:si(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h);if(h.material.uniforms.t2D.value=L,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.toneMapped=qe.getTransfer(L.colorSpace)!==it,L.matrixAutoUpdate===!0)L.updateMatrix();if(h.material.uniforms.uvTransform.value.copy(L.matrix),d!==L||u!==L.version||m!==e.toneMapping)h.material.needsUpdate=!0,d=L,u=L.version,m=e.toneMapping;h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)}}function p(b,T){b.getRGB(Lr,bo(e)),i.buffers.color.setClear(Lr.r,Lr.g,Lr.b,T,a)}function A(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(h!==void 0)h.geometry.dispose(),h.material.dispose(),h=void 0}return{getClearColor:function(){return o},setClearColor:function(b,T=1){o.set(b),l=T,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:_,addToRenderList:f,dispose:A}}function $p(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(x,C,G,j,O){let K=!1,W=d(j,G,C);if(r!==W)r=W,h(r.object);if(K=m(x,j,G,O),K)y(x,j,G,O);if(O!==null)t.update(O,e.ELEMENT_ARRAY_BUFFER);if(K||a){if(a=!1,T(x,C,G,j),O!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(O).buffer)}}function l(){return e.createVertexArray()}function h(x){return e.bindVertexArray(x)}function c(x){return e.deleteVertexArray(x)}function d(x,C,G){let j=G.wireframe===!0,O=i[x.id];if(O===void 0)O={},i[x.id]=O;let K=O[C.id];if(K===void 0)K={},O[C.id]=K;let W=K[j];if(W===void 0)W=u(l()),K[j]=W;return W}function u(x){let C=[],G=[],j=[];for(let O=0;O<n;O++)C[O]=0,G[O]=0,j[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:G,attributeDivisors:j,object:x,attributes:{},index:null}}function m(x,C,G,j){let O=r.attributes,K=C.attributes,W=0,Q=G.getAttributes();for(let R in Q)if(Q[R].location>=0){let X=O[R],re=K[R];if(re===void 0){if(R==="instanceMatrix"&&x.instanceMatrix)re=x.instanceMatrix;if(R==="instanceColor"&&x.instanceColor)re=x.instanceColor}if(X===void 0)return!0;if(X.attribute!==re)return!0;if(re&&X.data!==re.data)return!0;W++}if(r.attributesNum!==W)return!0;if(r.index!==j)return!0;return!1}function y(x,C,G,j){let O={},K=C.attributes,W=0,Q=G.getAttributes();for(let R in Q)if(Q[R].location>=0){let X=K[R];if(X===void 0){if(R==="instanceMatrix"&&x.instanceMatrix)X=x.instanceMatrix;if(R==="instanceColor"&&x.instanceColor)X=x.instanceColor}let re={};if(re.attribute=X,X&&X.data)re.data=X.data;O[R]=re,W++}r.attributes=O,r.attributesNum=W,r.index=j}function _(){let x=r.newAttributes;for(let C=0,G=x.length;C<G;C++)x[C]=0}function f(x){p(x,0)}function p(x,C){let G=r.newAttributes,j=r.enabledAttributes,O=r.attributeDivisors;if(G[x]=1,j[x]===0)e.enableVertexAttribArray(x),j[x]=1;if(O[x]!==C)e.vertexAttribDivisor(x,C),O[x]=C}function A(){let x=r.newAttributes,C=r.enabledAttributes;for(let G=0,j=C.length;G<j;G++)if(C[G]!==x[G])e.disableVertexAttribArray(G),C[G]=0}function b(x,C,G,j,O,K,W){if(W===!0)e.vertexAttribIPointer(x,C,G,O,K);else e.vertexAttribPointer(x,C,G,j,O,K)}function T(x,C,G,j){_();let O=j.attributes,K=G.getAttributes(),W=C.defaultAttributeValues;for(let Q in K){let R=K[Q];if(R.location>=0){let Z=O[Q];if(Z===void 0){if(Q==="instanceMatrix"&&x.instanceMatrix)Z=x.instanceMatrix;if(Q==="instanceColor"&&x.instanceColor)Z=x.instanceColor}if(Z!==void 0){let X=Z.normalized,re=Z.itemSize,he=t.get(Z);if(he===void 0)continue;let{buffer:Ge,type:ve,bytesPerElement:N}=he,ee=ve===e.INT||ve===e.UNSIGNED_INT||Z.gpuType===Pa;if(Z.isInterleavedBufferAttribute){let Y=Z.data,de=Y.stride,Ae=Z.offset;if(Y.isInstancedInterleavedBuffer){for(let Ce=0;Ce<R.locationSize;Ce++)p(R.location+Ce,Y.meshPerAttribute);if(x.isInstancedMesh!==!0&&j._maxInstanceCount===void 0)j._maxInstanceCount=Y.meshPerAttribute*Y.count}else for(let Ce=0;Ce<R.locationSize;Ce++)f(R.location+Ce);e.bindBuffer(e.ARRAY_BUFFER,Ge);for(let Ce=0;Ce<R.locationSize;Ce++)b(R.location+Ce,re/R.locationSize,ve,X,de*N,(Ae+re/R.locationSize*Ce)*N,ee)}else{if(Z.isInstancedBufferAttribute){for(let Y=0;Y<R.locationSize;Y++)p(R.location+Y,Z.meshPerAttribute);if(x.isInstancedMesh!==!0&&j._maxInstanceCount===void 0)j._maxInstanceCount=Z.meshPerAttribute*Z.count}else for(let Y=0;Y<R.locationSize;Y++)f(R.location+Y);e.bindBuffer(e.ARRAY_BUFFER,Ge);for(let Y=0;Y<R.locationSize;Y++)b(R.location+Y,re/R.locationSize,ve,X,re*N,re/R.locationSize*Y*N,ee)}}else if(W!==void 0){let X=W[Q];if(X!==void 0)switch(X.length){case 2:e.vertexAttrib2fv(R.location,X);break;case 3:e.vertexAttrib3fv(R.location,X);break;case 4:e.vertexAttrib4fv(R.location,X);break;default:e.vertexAttrib1fv(R.location,X)}}}}A()}function L(){H();for(let x in i){let C=i[x];for(let G in C){let j=C[G];for(let O in j)c(j[O].object),delete j[O];delete C[G]}delete i[x]}}function E(x){if(i[x.id]===void 0)return;let C=i[x.id];for(let G in C){let j=C[G];for(let O in j)c(j[O].object),delete j[O];delete C[G]}delete i[x.id]}function P(x){for(let C in i){let G=i[C];if(G[x.id]===void 0)continue;let j=G[x.id];for(let O in j)c(j[O].object),delete j[O];delete G[x.id]}}function H(){if(M(),a=!0,r===s)return;r=s,h(r.object)}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:H,resetDefaultState:M,dispose:L,releaseStatesOfGeometry:E,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:f,disableUnusedAttributes:A}}function Qp(e,t,n){let i;function s(h){i=h}function r(h,c){e.drawArrays(i,h,c),n.update(c,i,1)}function a(h,c,d){if(d===0)return;e.drawArraysInstanced(i,h,c,d),n.update(c,i,d)}function o(h,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,d);let m=0;for(let y=0;y<d;y++)m+=c[y];n.update(m,i,1)}function l(h,c,d,u){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let y=0;y<h.length;y++)a(h[y],c[y],u[y]);else{m.multiDrawArraysInstancedWEBGL(i,h,0,c,0,u,0,d);let y=0;for(let _=0;_<d;_++)y+=c[_]*u[_];n.update(y,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function em(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){if(P!==jt&&i.convert(P)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(P){let H=P===ps&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(P!==jn&&i.convert(P)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==mn&&!H)return!1;return!0}function l(P){if(P==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";P="mediump"}if(P==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let h=n.precision!==void 0?n.precision:"highp",c=l(h);if(c!==h)console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c;let d=n.logarithmicDepthBuffer===!0,u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),A=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),T=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),L=y>0,E=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:y,maxTextureSize:_,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:A,maxVaryings:b,maxFragmentUniforms:T,vertexTextures:L,maxSamples:E}}function tm(e){let t=this,n=null,i=0,s=!1,r=!1,a=new an,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||i!==0||s;return s=u,i=d.length,m},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=c(d,u,0)},this.setState=function(d,u,m){let{clippingPlanes:y,clipIntersection:_,clipShadows:f}=d,p=e.get(d);if(!s||y===null||y.length===0||r&&!f)if(r)c(null);else h();else{let A=r?0:i,b=A*4,T=p.clippingState||null;l.value=T,T=c(y,u,b,m);for(let L=0;L!==b;++L)T[L]=n[L];p.clippingState=T,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=A}};function h(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function c(d,u,m,y){let _=d!==null?d.length:0,f=null;if(_!==0){if(f=l.value,y!==!0||f===null){let p=m+_*4,A=u.matrixWorldInverse;if(o.getNormalMatrix(A),f===null||f.length<p)f=new Float32Array(p);for(let b=0,T=m;b!==_;++b,T+=4)a.copy(d[b]).applyMatrix4(A,o),a.normal.toArray(f,T),f[T+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}function nm(e){let t=new WeakMap;function n(a,o){if(o===Ni)a.mapping=Ui;else if(o===dr)a.mapping=ti;return a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ni||o===dr)if(t.has(a)){let l=t.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new So(l.height);return h.fromEquirectangularTexture(e,a),t.set(a,h),a.addEventListener("dispose",s),n(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);if(l!==void 0)t.delete(o),l.dispose()}function r(){t=new WeakMap}return{get:i,dispose:r}}var qi=4,qh=[0.125,0.215,0.35,0.446,0.526,0.582],ci=20,Ho=new Uo,Yh=new Ze,Go=null,Wo=0,Vo=0,jo=!1,hi=(1+Math.sqrt(5))/2,Zi=1/hi,Kh=[new z(-hi,Zi,0),new z(hi,Zi,0),new z(-Zi,0,hi),new z(Zi,0,hi),new z(0,hi,-Zi),new z(0,hi,Zi),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],im=new z;class As{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=im}=s;Go=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Vo=this._renderer.getActiveMipmapLevel(),jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let o=this._allocateTargets();if(o.depthBuffer=!0,this._sceneToCubeUV(e,n,i,o,a),t>0)this._blur(o,0,0,t);return this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Qh(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=$h(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Go,Wo,Vo),this._renderer.xr.enabled=jo,e.scissorTest=!1,Ur(e,0,0,e.width,e.height)}_fromTexture(e,t){if(e.mapping===Ui||e.mapping===ti)this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);Go=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Vo=this._renderer.getActiveMipmapLevel(),jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:ps,format:jt,colorSpace:gs,depthBuffer:!1},i=Jh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=Jh(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sm(s)),this._blurMaterial=rm(s,e,t)}return i}_compileMaterial(e){let t=new Dt(this._lodPlanes[0],e);this._renderer.compile(t,Ho)}_sceneToCubeUV(e,t,n,i,s){let o=new Pt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,{autoClear:d,toneMapping:u}=c;if(c.getClearColor(Yh),c.toneMapping=ln,c.autoClear=!1,c.state.buffers.depth.getReversed())c.setRenderTarget(i),c.clearDepth(),c.setRenderTarget(null);let y=new Vi({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1}),_=new Dt(new ji,y),f=!1,p=e.background;if(p){if(p.isColor)y.color.copy(p),e.background=null,f=!0}else y.color.copy(Yh),f=!0;for(let A=0;A<6;A++){let b=A%3;if(b===0)o.up.set(0,l[A],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x+h[A],s.y,s.z);else if(b===1)o.up.set(0,0,l[A]),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y+h[A],s.z);else o.up.set(0,l[A],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y,s.z+h[A]);let T=this._cubeSize;if(Ur(i,b*T,A>2?T:0,T,T),c.setRenderTarget(i),f)c.render(_,o);c.render(e,o)}_.geometry.dispose(),_.material.dispose(),c.toneMapping=u,c.autoClear=d,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ui||e.mapping===ti;if(i){if(this._cubemapMaterial===null)this._cubemapMaterial=Qh();this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=$h();let s=i?this._cubemapMaterial:this._equirectMaterial,r=new Dt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let o=this._cubeSize;Ur(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(r,Ho)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Kh[(i-s-1)%Kh.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,r,a){let o=this._renderer,l=this._blurMaterial;if(r!=="latitudinal"&&r!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let h=3,c=new Dt(this._lodPlanes[i],l),d=l.uniforms,u=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*ci-1),y=s/m,_=isFinite(s)?1+Math.floor(h*y):ci;if(_>ci)console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${ci}`);let f=[],p=0;for(let E=0;E<ci;++E){let P=E/y,H=Math.exp(-P*P/2);if(f.push(H),E===0)p+=H;else if(E<_)p+=2*H}for(let E=0;E<f.length;E++)f[E]=f[E]/p;if(d.envMap.value=e.texture,d.samples.value=_,d.weights.value=f,d.latitudinal.value=r==="latitudinal",a)d.poleAxis.value=a;let{_lodMax:A}=this;d.dTheta.value=m,d.mipInt.value=A-n;let b=this._sizeLods[i],T=3*b*(i>A-qi?i-A+qi:0),L=4*(this._cubeSize-b);Ur(t,T,L,3*b,2*b),o.setRenderTarget(t),o.render(c,Ho)}}function sm(e){let t=[],n=[],i=[],s=e,r=e-qi+1+qh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);n.push(o);let l=1/o;if(a>e-qi)l=qh[a-e+qi-1];else if(a===0)l=0;i.push(l);let h=1/(o-2),c=-h,d=1+h,u=[c,c,d,c,d,d,c,c,d,d,c,d],m=6,y=6,_=3,f=2,p=1,A=new Float32Array(_*y*m),b=new Float32Array(f*y*m),T=new Float32Array(p*y*m);for(let E=0;E<m;E++){let P=E%3*2/3-1,H=E>2?0:-1,M=[P,H,0,P+0.6666666666666666,H,0,P+0.6666666666666666,H+1,0,P,H,0,P+0.6666666666666666,H+1,0,P,H+1,0];A.set(M,_*y*E),b.set(u,f*y*E);let x=[E,E,E,E,E,E];T.set(x,p*y*E)}let L=new Qt;if(L.setAttribute("position",new mt(A,_)),L.setAttribute("uv",new mt(b,f)),L.setAttribute("faceIndex",new mt(T,p)),t.push(L),s>qi)s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Jh(e,t,n){let i=new Rn(e,t,n);return i.texture.mapping=cs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ur(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function rm(e,t,n){let i=new Float32Array(ci),s=new z(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qo(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function $h(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qo(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Qh(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function qo(){return`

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
	`}function am(e){let t=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,h=l===Ni||l===dr,c=l===Ui||l===ti;if(h||c){let d=t.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u){if(n===null)n=new As(e);return d=h?n.fromEquirectangular(o,d):n.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture}else if(d!==void 0)return d.texture;else{let m=o.image;if(h&&m&&m.height>0||c&&m&&s(m)){if(n===null)n=new As(e);return d=h?n.fromEquirectangular(o):n.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let l=0,h=6;for(let c=0;c<h;c++)if(o[c]!==void 0)l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=t.get(l);if(h!==void 0)t.delete(l),h.dispose()}function a(){if(t=new WeakMap,n!==null)n.dispose(),n=null}return{get:i,dispose:a}}function om(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)zi("THREE.WebGLRenderer: "+i+" extension not supported.");return s}}}function lm(e,t,n,i){let s={},r=new WeakMap;function a(d){let u=d.target;if(u.index!==null)t.remove(u.index);for(let y in u.attributes)t.remove(u.attributes[y]);u.removeEventListener("dispose",a),delete s[u.id];let m=r.get(u);if(m)t.remove(m),r.delete(u);if(i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0)delete u._maxInstanceCount;n.memory.geometries--}function o(d,u){if(s[u.id]===!0)return u;return u.addEventListener("dispose",a),s[u.id]=!0,n.memory.geometries++,u}function l(d){let u=d.attributes;for(let m in u)t.update(u[m],e.ARRAY_BUFFER)}function h(d){let u=[],m=d.index,y=d.attributes.position,_=0;if(m!==null){let A=m.array;_=m.version;for(let b=0,T=A.length;b<T;b+=3){let L=A[b+0],E=A[b+1],P=A[b+2];u.push(L,E,E,P,P,L)}}else if(y!==void 0){let A=y.array;_=y.version;for(let b=0,T=A.length/3-1;b<T;b+=3){let L=b+0,E=b+1,P=b+2;u.push(L,E,E,P,P,L)}}else return;let f=new((_o(u))?br:xr)(u,1);f.version=_;let p=r.get(d);if(p)t.remove(p);r.set(d,f)}function c(d){let u=r.get(d);if(u){let m=d.index;if(m!==null){if(u.version<m.version)h(d)}}else h(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:c}}function hm(e,t,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,m){e.drawElements(i,m,r,u*a),n.update(m,i,1)}function h(u,m,y){if(y===0)return;e.drawElementsInstanced(i,m,r,u*a,y),n.update(m,i,y)}function c(u,m,y){if(y===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,u,0,y);let f=0;for(let p=0;p<y;p++)f+=m[p];n.update(f,i,1)}function d(u,m,y,_){if(y===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<u.length;p++)h(u[p]/a,m[p],_[p]);else{f.multiDrawElementsInstancedWEBGL(i,m,0,r,u,0,_,0,y);let p=0;for(let A=0;A<y;A++)p+=m[A]*_[A];n.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function cm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function dm(e,t,n){let i=new WeakMap,s=new ht;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,u=i.get(o);if(u===void 0||u.count!==d){let M=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",M)};if(u!==void 0)u.texture.dispose();let m=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],b=0;if(m===!0)b=1;if(y===!0)b=2;if(_===!0)b=3;let T=o.attributes.position.count*b,L=1;if(T>t.maxTextureSize)L=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize;let E=new Float32Array(T*L*4*d),P=new yr(E,T,L,d);P.type=mn,P.needsUpdate=!0;let H=b*4;for(let x=0;x<d;x++){let C=f[x],G=p[x],j=A[x],O=T*L*4*x;for(let K=0;K<C.count;K++){let W=K*H;if(m===!0)s.fromBufferAttribute(C,K),E[O+W+0]=s.x,E[O+W+1]=s.y,E[O+W+2]=s.z,E[O+W+3]=0;if(y===!0)s.fromBufferAttribute(G,K),E[O+W+4]=s.x,E[O+W+5]=s.y,E[O+W+6]=s.z,E[O+W+7]=0;if(_===!0)s.fromBufferAttribute(j,K),E[O+W+8]=s.x,E[O+W+9]=s.y,E[O+W+10]=s.z,E[O+W+11]=j.itemSize===4?s.w:1}}u={count:d,texture:P,size:new Be(T,L)},i.set(o,u),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let m=0;for(let _=0;_<h.length;_++)m+=h[_];let y=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",y),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function um(e,t,n,i){let s=new WeakMap;function r(l){let h=i.render.frame,c=l.geometry,d=t.get(l,c);if(s.get(d)!==h)t.update(d),s.set(d,h);if(l.isInstancedMesh){if(l.hasEventListener("dispose",o)===!1)l.addEventListener("dispose",o);if(s.get(l)!==h){if(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null)n.update(l.instanceColor,e.ARRAY_BUFFER);s.set(l,h)}}if(l.isSkinnedMesh){let u=l.skeleton;if(s.get(u)!==h)u.update(),s.set(u,h)}return d}function a(){s=new WeakMap}function o(l){let h=l.target;if(h.removeEventListener("dispose",o),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:r,dispose:a}}var _c=new wt,ec=new Ar(1,1),yc=new yr,xc=new _s,bc=new Sr,tc=[],nc=[],ic=new Float32Array(16),sc=new Float32Array(9),rc=new Float32Array(4);function Yi(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=tc[s];if(r===void 0)r=new Float32Array(s),tc[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function gt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function vt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Fr(e,t){let n=nc[t];if(n===void 0)n=new Int32Array(t),nc[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function fm(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function pm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(gt(n,t))return;e.uniform2fv(this.addr,t),vt(n,t)}}function mm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(gt(n,t))return;e.uniform3fv(this.addr,t),vt(n,t)}}function gm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(gt(n,t))return;e.uniform4fv(this.addr,t),vt(n,t)}}function vm(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(gt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),vt(n,t)}else{if(gt(n,i))return;rc.set(i),e.uniformMatrix2fv(this.addr,!1,rc),vt(n,i)}}function _m(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(gt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),vt(n,t)}else{if(gt(n,i))return;sc.set(i),e.uniformMatrix3fv(this.addr,!1,sc),vt(n,i)}}function ym(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(gt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),vt(n,t)}else{if(gt(n,i))return;ic.set(i),e.uniformMatrix4fv(this.addr,!1,ic),vt(n,i)}}function xm(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function bm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(gt(n,t))return;e.uniform2iv(this.addr,t),vt(n,t)}}function Mm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(gt(n,t))return;e.uniform3iv(this.addr,t),vt(n,t)}}function Sm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(gt(n,t))return;e.uniform4iv(this.addr,t),vt(n,t)}}function wm(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function Tm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(gt(n,t))return;e.uniform2uiv(this.addr,t),vt(n,t)}}function Em(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(gt(n,t))return;e.uniform3uiv(this.addr,t),vt(n,t)}}function Am(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(gt(n,t))return;e.uniform4uiv(this.addr,t),vt(n,t)}}function Rm(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)ec.compareFunction=fo,r=ec;else r=_c;n.setTexture2D(t||r,s)}function km(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||xc,s)}function Cm(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTextureCube(t||bc,s)}function Pm(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||yc,s)}function Im(e){switch(e){case 5126:return fm;case 35664:return pm;case 35665:return mm;case 35666:return gm;case 35674:return vm;case 35675:return _m;case 35676:return ym;case 5124:case 35670:return xm;case 35667:case 35671:return bm;case 35668:case 35672:return Mm;case 35669:case 35673:return Sm;case 5125:return wm;case 36294:return Tm;case 36295:return Em;case 36296:return Am;case 35678:case 36198:case 36298:case 36306:case 35682:return Rm;case 35679:case 36299:case 36307:return km;case 35680:case 36300:case 36308:case 36293:return Cm;case 36289:case 36303:case 36311:case 36292:return Pm}}function Dm(e,t){e.uniform1fv(this.addr,t)}function zm(e,t){let n=Yi(t,this.size,2);e.uniform2fv(this.addr,n)}function Lm(e,t){let n=Yi(t,this.size,3);e.uniform3fv(this.addr,n)}function Um(e,t){let n=Yi(t,this.size,4);e.uniform4fv(this.addr,n)}function Nm(e,t){let n=Yi(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Fm(e,t){let n=Yi(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Om(e,t){let n=Yi(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Bm(e,t){e.uniform1iv(this.addr,t)}function Hm(e,t){e.uniform2iv(this.addr,t)}function Gm(e,t){e.uniform3iv(this.addr,t)}function Wm(e,t){e.uniform4iv(this.addr,t)}function Vm(e,t){e.uniform1uiv(this.addr,t)}function jm(e,t){e.uniform2uiv(this.addr,t)}function Xm(e,t){e.uniform3uiv(this.addr,t)}function Zm(e,t){e.uniform4uiv(this.addr,t)}function qm(e,t,n){let i=this.cache,s=t.length,r=Fr(n,s);if(!gt(i,r))e.uniform1iv(this.addr,r),vt(i,r);for(let a=0;a!==s;++a)n.setTexture2D(t[a]||_c,r[a])}function Ym(e,t,n){let i=this.cache,s=t.length,r=Fr(n,s);if(!gt(i,r))e.uniform1iv(this.addr,r),vt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||xc,r[a])}function Km(e,t,n){let i=this.cache,s=t.length,r=Fr(n,s);if(!gt(i,r))e.uniform1iv(this.addr,r),vt(i,r);for(let a=0;a!==s;++a)n.setTextureCube(t[a]||bc,r[a])}function Jm(e,t,n){let i=this.cache,s=t.length,r=Fr(n,s);if(!gt(i,r))e.uniform1iv(this.addr,r),vt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||yc,r[a])}function $m(e){switch(e){case 5126:return Dm;case 35664:return zm;case 35665:return Lm;case 35666:return Um;case 35674:return Nm;case 35675:return Fm;case 35676:return Om;case 5124:case 35670:return Bm;case 35667:case 35671:return Hm;case 35668:case 35672:return Gm;case 35669:case 35673:return Wm;case 5125:return Vm;case 36294:return jm;case 36295:return Xm;case 36296:return Zm;case 35678:case 36198:case 36298:case 36306:case 35682:return qm;case 35679:case 36299:case 36307:return Ym;case 35680:case 36300:case 36308:case 36293:return Km;case 36289:case 36303:case 36311:case 36292:return Jm}}class Mc{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Im(t.type)}}class Sc{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$m(t.type)}}class wc{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var Xo=/(\w+)(\])?(\[|\.)?/g;function ac(e,t){e.seq.push(t),e.map[t.id]=t}function Qm(e,t,n){let i=e.name,s=i.length;Xo.lastIndex=0;while(!0){let r=Xo.exec(i),a=Xo.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l)o=o|0;if(h===void 0||h==="["&&a+2===s){ac(n,h===void 0?new Mc(o,e,t):new Sc(o,e,t));break}else{let d=n.map[o];if(d===void 0)d=new wc(o),ac(n,d);n=d}}}class Es{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);Qm(s,r,this)}}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function oc(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var eg=37297,tg=0;function ng(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var lc=new He;function ig(e){qe._getMatrix(lc,qe.workingColorSpace,e);let t=`mat3( ${lc.elements.map((n)=>n.toFixed(4))} )`;switch(qe.getTransfer(e)){case uo:return[t,"LinearTransferOETF"];case it:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function hc(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+ng(e.getShaderSource(t),o)}else return r}function sg(e,t){let n=ig(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function rg(e,t){let n;switch(t){case ph:n="Linear";break;case mh:n="Reinhard";break;case gh:n="Cineon";break;case vh:n="ACESFilmic";break;case yh:n="AgX";break;case xh:n="Neutral";break;case _h:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Nr=new z;function ag(){qe.getLuminanceCoefficients(Nr);let e=Nr.x.toFixed(4),t=Nr.y.toFixed(4),n=Nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function og(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ts).join(`
`)}function lg(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function hg(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ts(e){return e!==""}function cc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zo(e){return e.replace(cg,ug)}var dg=new Map;function ug(e,t){let n=We[t];if(n===void 0){let i=dg.get(t);if(i!==void 0)n=We[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw Error("Can not resolve #include <"+t+">")}return Zo(n)}var fg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uc(e){return e.replace(fg,pg)}function pg(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fc(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}function mg(e){let t="SHADOWMAP_TYPE_BASIC";if(e.shadowMapType===Aa)t="SHADOWMAP_TYPE_PCF";else if(e.shadowMapType===Zl)t="SHADOWMAP_TYPE_PCF_SOFT";else if(e.shadowMapType===fn)t="SHADOWMAP_TYPE_VSM";return t}function gg(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Ui:case ti:t="ENVMAP_TYPE_CUBE";break;case cs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function vg(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case ti:t="ENVMAP_MODE_REFRACTION";break}return t}function _g(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case dh:t="ENVMAP_BLENDING_MULTIPLY";break;case uh:t="ENVMAP_BLENDING_MIX";break;case fh:t="ENVMAP_BLENDING_ADD";break}return t}function yg(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function xg(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=mg(n),h=gg(n),c=vg(n),d=_g(n),u=yg(n),m=og(n),y=lg(r),_=s.createProgram(),f,p,A=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(Ts).join(`
`),f.length>0)f+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(Ts).join(`
`),p.length>0)p+=`
`}else f=[fc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Ts).join(`
`),p=[fc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ln?"#define TONE_MAPPING":"",n.toneMapping!==ln?We.tonemapping_pars_fragment:"",n.toneMapping!==ln?rg("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,sg("linearToOutputTexel",n.outputColorSpace),ag(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ts).join(`
`);if(a=Zo(a),a=cc(a,n),a=dc(a,n),o=Zo(o),o=cc(o,n),o=dc(o,n),a=uc(a),o=uc(o),n.isRawShaderMaterial!==!0)A=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,p=["#define varying in",n.glslVersion===po?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===po?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let b=A+f+a,T=A+p+o,L=oc(s,s.VERTEX_SHADER,b),E=oc(s,s.FRAGMENT_SHADER,T);if(s.attachShader(_,L),s.attachShader(_,E),n.index0AttributeName!==void 0)s.bindAttribLocation(_,0,n.index0AttributeName);else if(n.morphTargets===!0)s.bindAttribLocation(_,0,"position");s.linkProgram(_);function P(C){if(e.debug.checkShaderErrors){let G=s.getProgramInfoLog(_)||"",j=s.getShaderInfoLog(L)||"",O=s.getShaderInfoLog(E)||"",K=G.trim(),W=j.trim(),Q=O.trim(),R=!0,Z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(R=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,_,L,E);else{let X=hc(s,L,"vertex"),re=hc(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+K+`
`+X+`
`+re)}else if(K!=="")console.warn("THREE.WebGLProgram: Program Info Log:",K);else if(W===""||Q==="")Z=!1;if(Z)C.diagnostics={runnable:R,programLog:K,vertexShader:{log:W,prefix:f},fragmentShader:{log:Q,prefix:p}}}s.deleteShader(L),s.deleteShader(E),H=new Es(s,_),M=hg(s,_)}let H;this.getUniforms=function(){if(H===void 0)P(this);return H};let M;this.getAttributes=function(){if(M===void 0)P(this);return M};let x=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(x===!1)x=s.getProgramParameter(_,eg);return x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=tg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=E,this}var bg=0;class Tc{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let{vertexShader:t,fragmentShader:n}=e,i=this._getShaderStage(t),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);if(r.has(i)===!1)r.add(i),i.usedTimes++;if(r.has(s)===!1)r.add(s),s.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Ec(e),t.set(e,n);return n}}class Ec{constructor(e){this.id=bg++,this.code=e,this.usedTimes=0}}function Mg(e,t,n,i,s,r,a){let o=new xs,l=new Tc,h=new Set,c=[],{logarithmicDepthBuffer:d,vertexTextures:u,precision:m}=s,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){if(h.add(M),M===0)return"uv";return`uv${M}`}function f(M,x,C,G,j){let O=G.fog,K=j.geometry,W=M.isMeshStandardMaterial?G.environment:null,Q=(M.isMeshStandardMaterial?n:t).get(M.envMap||W),R=!!Q&&Q.mapping===cs?Q.image.height:null,Z=y[M.type];if(M.precision!==null){if(m=s.getMaxPrecision(M.precision),m!==M.precision)console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead.")}let X=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,re=X!==void 0?X.length:0,he=0;if(K.morphAttributes.position!==void 0)he=1;if(K.morphAttributes.normal!==void 0)he=2;if(K.morphAttributes.color!==void 0)he=3;let Ge,ve,N,ee;if(Z){let Je=vn[Z];Ge=Je.vertexShader,ve=Je.fragmentShader}else Ge=M.vertexShader,ve=M.fragmentShader,l.update(M),N=l.getVertexShaderID(M),ee=l.getFragmentShaderID(M);let Y=e.getRenderTarget(),de=e.state.buffers.depth.getReversed(),Ae=j.isInstancedMesh===!0,Ce=j.isBatchedMesh===!0,oe=!!M.map,w=!!M.matcap,be=!!Q,De=!!M.aoMap,ze=!!M.lightMap,me=!!M.bumpMap,et=!!M.normalMap,Re=!!M.displacementMap,Le=!!M.emissiveMap,St=!!M.metalnessMap,yt=!!M.roughnessMap,ut=M.anisotropy>0,S=M.clearcoat>0,g=M.dispersion>0,U=M.iridescence>0,q=M.sheen>0,te=M.transmission>0,V=ut&&!!M.anisotropyMap,ye=S&&!!M.clearcoatMap,ae=S&&!!M.clearcoatNormalMap,we=S&&!!M.clearcoatRoughnessMap,Ne=U&&!!M.iridescenceMap,se=U&&!!M.iridescenceThicknessMap,pe=q&&!!M.sheenColorMap,Te=q&&!!M.sheenRoughnessMap,Ee=!!M.specularMap,ge=!!M.specularColorMap,Ve=!!M.specularIntensityMap,k=te&&!!M.transmissionMap,ue=te&&!!M.thicknessMap,le=!!M.gradientMap,xe=!!M.alphaMap,ne=M.alphaTest>0,J=!!M.alphaHash,Se=!!M.extensions,Oe=ln;if(M.toneMapped){if(Y===null||Y.isXRRenderTarget===!0)Oe=e.toneMapping}let tt={shaderID:Z,shaderType:M.type,shaderName:M.name,vertexShader:Ge,fragmentShader:ve,defines:M.defines,customVertexShaderID:N,customFragmentShaderID:ee,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:Ce,batchingColor:Ce&&j._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&j.instanceColor!==null,instancingMorph:Ae&&j.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Y===null?e.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:gs,alphaToCoverage:!!M.alphaToCoverage,map:oe,matcap:w,envMap:be,envMapMode:be&&Q.mapping,envMapCubeUVHeight:R,aoMap:De,lightMap:ze,bumpMap:me,normalMap:et,displacementMap:u&&Re,emissiveMap:Le,normalMapObjectSpace:et&&M.normalMapType===zh,normalMapTangentSpace:et&&M.normalMapType===Dh,metalnessMap:St,roughnessMap:yt,anisotropy:ut,anisotropyMap:V,clearcoat:S,clearcoatMap:ye,clearcoatNormalMap:ae,clearcoatRoughnessMap:we,dispersion:g,iridescence:U,iridescenceMap:Ne,iridescenceThicknessMap:se,sheen:q,sheenColorMap:pe,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:ge,specularIntensityMap:Ve,transmission:te,transmissionMap:k,thicknessMap:ue,gradientMap:le,opaque:M.transparent===!1&&M.blending===ls&&M.alphaToCoverage===!1,alphaMap:xe,alphaTest:ne,alphaHash:J,combine:M.combine,mapUv:oe&&_(M.map.channel),aoMapUv:De&&_(M.aoMap.channel),lightMapUv:ze&&_(M.lightMap.channel),bumpMapUv:me&&_(M.bumpMap.channel),normalMapUv:et&&_(M.normalMap.channel),displacementMapUv:Re&&_(M.displacementMap.channel),emissiveMapUv:Le&&_(M.emissiveMap.channel),metalnessMapUv:St&&_(M.metalnessMap.channel),roughnessMapUv:yt&&_(M.roughnessMap.channel),anisotropyMapUv:V&&_(M.anisotropyMap.channel),clearcoatMapUv:ye&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:ae&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:se&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Te&&_(M.sheenRoughnessMap.channel),specularMapUv:Ee&&_(M.specularMap.channel),specularColorMapUv:ge&&_(M.specularColorMap.channel),specularIntensityMapUv:Ve&&_(M.specularIntensityMap.channel),transmissionMapUv:k&&_(M.transmissionMap.channel),thicknessMapUv:ue&&_(M.thicknessMap.channel),alphaMapUv:xe&&_(M.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(et||ut),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!K.attributes.uv&&(oe||xe),fog:!!O,useFog:M.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:de,skinning:j.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:he,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:Oe,decodeVideoTexture:oe&&M.map.isVideoTexture===!0&&qe.getTransfer(M.map.colorSpace)===it,decodeVideoTextureEmissive:Le&&M.emissiveMap.isVideoTexture===!0&&qe.getTransfer(M.emissiveMap.colorSpace)===it,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Nt,flipSided:M.side===Vt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Se&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&M.extensions.multiDraw===!0||Ce)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return tt.vertexUv1s=h.has(1),tt.vertexUv2s=h.has(2),tt.vertexUv3s=h.has(3),h.clear(),tt}function p(M){let x=[];if(M.shaderID)x.push(M.shaderID);else x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID);if(M.defines!==void 0)for(let C in M.defines)x.push(C),x.push(M.defines[C]);if(M.isRawShaderMaterial===!1)A(x,M),b(x,M),x.push(e.outputColorSpace);return x.push(M.customProgramCacheKey),x.join()}function A(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function b(M,x){if(o.disableAll(),x.supportsVertexTextures)o.enable(0);if(x.instancing)o.enable(1);if(x.instancingColor)o.enable(2);if(x.instancingMorph)o.enable(3);if(x.matcap)o.enable(4);if(x.envMap)o.enable(5);if(x.normalMapObjectSpace)o.enable(6);if(x.normalMapTangentSpace)o.enable(7);if(x.clearcoat)o.enable(8);if(x.iridescence)o.enable(9);if(x.alphaTest)o.enable(10);if(x.vertexColors)o.enable(11);if(x.vertexAlphas)o.enable(12);if(x.vertexUv1s)o.enable(13);if(x.vertexUv2s)o.enable(14);if(x.vertexUv3s)o.enable(15);if(x.vertexTangents)o.enable(16);if(x.anisotropy)o.enable(17);if(x.alphaHash)o.enable(18);if(x.batching)o.enable(19);if(x.dispersion)o.enable(20);if(x.batchingColor)o.enable(21);if(x.gradientMap)o.enable(22);if(M.push(o.mask),o.disableAll(),x.fog)o.enable(0);if(x.useFog)o.enable(1);if(x.flatShading)o.enable(2);if(x.logarithmicDepthBuffer)o.enable(3);if(x.reversedDepthBuffer)o.enable(4);if(x.skinning)o.enable(5);if(x.morphTargets)o.enable(6);if(x.morphNormals)o.enable(7);if(x.morphColors)o.enable(8);if(x.premultipliedAlpha)o.enable(9);if(x.shadowMapEnabled)o.enable(10);if(x.doubleSided)o.enable(11);if(x.flipSided)o.enable(12);if(x.useDepthPacking)o.enable(13);if(x.dithering)o.enable(14);if(x.transmission)o.enable(15);if(x.sheen)o.enable(16);if(x.opaque)o.enable(17);if(x.pointsUvs)o.enable(18);if(x.decodeVideoTexture)o.enable(19);if(x.decodeVideoTextureEmissive)o.enable(20);if(x.alphaToCoverage)o.enable(21);M.push(o.mask)}function T(M){let x=y[M.type],C;if(x){let G=vn[x];C=jh.clone(G.uniforms)}else C=M.uniforms;return C}function L(M,x){let C;for(let G=0,j=c.length;G<j;G++){let O=c[G];if(O.cacheKey===x){C=O,++C.usedTimes;break}}if(C===void 0)C=new xg(e,x,M,r),c.push(C);return C}function E(M){if(--M.usedTimes===0){let x=c.indexOf(M);c[x]=c[c.length-1],c.pop(),M.destroy()}}function P(M){l.remove(M)}function H(){l.dispose()}return{getParameters:f,getProgramCacheKey:p,getUniforms:T,acquireProgram:L,releaseProgram:E,releaseShaderCache:P,programs:c,dispose:H}}function Sg(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function wg(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function pc(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function mc(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(d,u,m,y,_,f){let p=e[t];if(p===void 0)p={id:d.id,object:d,geometry:u,material:m,groupOrder:y,renderOrder:d.renderOrder,z:_,group:f},e[t]=p;else p.id=d.id,p.object=d,p.geometry=u,p.material=m,p.groupOrder=y,p.renderOrder=d.renderOrder,p.z=_,p.group=f;return t++,p}function o(d,u,m,y,_,f){let p=a(d,u,m,y,_,f);if(m.transmission>0)i.push(p);else if(m.transparent===!0)s.push(p);else n.push(p)}function l(d,u,m,y,_,f){let p=a(d,u,m,y,_,f);if(m.transmission>0)i.unshift(p);else if(m.transparent===!0)s.unshift(p);else n.unshift(p)}function h(d,u){if(n.length>1)n.sort(d||wg);if(i.length>1)i.sort(u||pc);if(s.length>1)s.sort(u||pc)}function c(){for(let d=t,u=e.length;d<u;d++){let m=e[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:c,sort:h}}function Tg(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new mc,e.set(i,[a]);else if(s>=r.length)a=new mc,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function Eg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new z,color:new Ze};break;case"SpotLight":n={position:new z,direction:new z,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new z,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":n={direction:new z,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":n={color:new Ze,position:new z,halfWidth:new z,halfHeight:new z};break}return e[t.id]=n,n}}}function Ag(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var Rg=0;function kg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Cg(e){let t=new Eg,n=Ag(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new z);let s=new z,r=new rt,a=new rt;function o(h){let c=0,d=0,u=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let m=0,y=0,_=0,f=0,p=0,A=0,b=0,T=0,L=0,E=0,P=0;h.sort(kg);for(let M=0,x=h.length;M<x;M++){let C=h[M],{color:G,intensity:j,distance:O}=C,K=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)c+=G.r*j,d+=G.g*j,u+=G.b*j;else if(C.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(C.sh.coefficients[W],j);P++}else if(C.isDirectionalLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Q=C.shadow,R=n.get(C);R.shadowIntensity=Q.intensity,R.shadowBias=Q.bias,R.shadowNormalBias=Q.normalBias,R.shadowRadius=Q.radius,R.shadowMapSize=Q.mapSize,i.directionalShadow[m]=R,i.directionalShadowMap[m]=K,i.directionalShadowMatrix[m]=C.shadow.matrix,A++}i.directional[m]=W,m++}else if(C.isSpotLight){let W=t.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(G).multiplyScalar(j),W.distance=O,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,i.spot[_]=W;let Q=C.shadow;if(C.map){if(i.spotLightMap[L]=C.map,L++,Q.updateMatrices(C),C.castShadow)E++}if(i.spotLightMatrix[_]=Q.matrix,C.castShadow){let R=n.get(C);R.shadowIntensity=Q.intensity,R.shadowBias=Q.bias,R.shadowNormalBias=Q.normalBias,R.shadowRadius=Q.radius,R.shadowMapSize=Q.mapSize,i.spotShadow[_]=R,i.spotShadowMap[_]=K,T++}_++}else if(C.isRectAreaLight){let W=t.get(C);W.color.copy(G).multiplyScalar(j),W.halfWidth.set(C.width*0.5,0,0),W.halfHeight.set(0,C.height*0.5,0),i.rectArea[f]=W,f++}else if(C.isPointLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){let Q=C.shadow,R=n.get(C);R.shadowIntensity=Q.intensity,R.shadowBias=Q.bias,R.shadowNormalBias=Q.normalBias,R.shadowRadius=Q.radius,R.shadowMapSize=Q.mapSize,R.shadowCameraNear=Q.camera.near,R.shadowCameraFar=Q.camera.far,i.pointShadow[y]=R,i.pointShadowMap[y]=K,i.pointShadowMatrix[y]=C.shadow.matrix,b++}i.point[y]=W,y++}else if(C.isHemisphereLight){let W=t.get(C);W.skyColor.copy(C.color).multiplyScalar(j),W.groundColor.copy(C.groundColor).multiplyScalar(j),i.hemi[p]=W,p++}}if(f>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2;else i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2;i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=u;let H=i.hash;if(H.directionalLength!==m||H.pointLength!==y||H.spotLength!==_||H.rectAreaLength!==f||H.hemiLength!==p||H.numDirectionalShadows!==A||H.numPointShadows!==b||H.numSpotShadows!==T||H.numSpotMaps!==L||H.numLightProbes!==P)i.directional.length=m,i.spot.length=_,i.rectArea.length=f,i.point.length=y,i.hemi.length=p,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=T+L-E,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=P,H.directionalLength=m,H.pointLength=y,H.spotLength=_,H.rectAreaLength=f,H.hemiLength=p,H.numDirectionalShadows=A,H.numPointShadows=b,H.numSpotShadows=T,H.numSpotMaps=L,H.numLightProbes=P,i.version=Rg++}function l(h,c){let d=0,u=0,m=0,y=0,_=0,f=c.matrixWorldInverse;for(let p=0,A=h.length;p<A;p++){let b=h[p];if(b.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),d++}else if(b.isSpotLight){let T=i.spot[m];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),m++}else if(b.isRectAreaLight){let T=i.rectArea[y];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(f),a.identity(),r.copy(b.matrixWorld),r.premultiply(f),a.extractRotation(r),T.halfWidth.set(b.width*0.5,0,0),T.halfHeight.set(0,b.height*0.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let T=i.point[u];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(f),u++}else if(b.isHemisphereLight){let T=i.hemi[_];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(f),_++}}}return{setup:o,setupView:l,state:i}}function gc(e){let t=new Cg(e),n=[],i=[];function s(c){h.camera=c,n.length=0,i.length=0}function r(c){n.push(c)}function a(c){i.push(c)}function o(){t.setup(n)}function l(c){t.setupView(n,c)}let h={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Pg(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new gc(e),t.set(s,[o]);else if(r>=a.length)o=new gc(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var Ig=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dg=`uniform sampler2D shadow_pass;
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
}`;function zg(e,t,n){let i=new Er,s=new Be,r=new Be,a=new ht,o=new wo({depthPacking:Ih}),l=new To,h={},c=n.maxTextureSize,d={[Wn]:Vt,[Vt]:Wn,[Nt]:Nt},u=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:Ig,fragmentShader:Dg}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let y=new Qt;y.setAttribute("position",new mt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let _=new Dt(y,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Aa;let p=this.type;this.render=function(E,P,H){if(f.enabled===!1)return;if(f.autoUpdate===!1&&f.needsUpdate===!1)return;if(E.length===0)return;let M=e.getRenderTarget(),x=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),G=e.state;if(G.setBlending(Vn),G.buffers.depth.getReversed()===!0)G.buffers.color.setClear(0,0,0,0);else G.buffers.color.setClear(1,1,1,1);G.buffers.depth.setTest(!0),G.setScissorTest(!1);let j=p!==fn&&this.type===fn,O=p===fn&&this.type!==fn;for(let K=0,W=E.length;K<W;K++){let Q=E[K],R=Q.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let Z=R.getFrameExtents();if(s.multiply(Z),r.copy(R.mapSize),s.x>c||s.y>c){if(s.x>c)r.x=Math.floor(c/Z.x),s.x=r.x*Z.x,R.mapSize.x=r.x;if(s.y>c)r.y=Math.floor(c/Z.y),s.y=r.y*Z.y,R.mapSize.y=r.y}if(R.map===null||j===!0||O===!0){let re=this.type!==fn?{minFilter:Fi,magFilter:Fi}:{};if(R.map!==null)R.map.dispose();R.map=new Rn(s.x,s.y,re),R.map.texture.name=Q.name+".shadowMap",R.camera.updateProjectionMatrix()}e.setRenderTarget(R.map),e.clear();let X=R.getViewportCount();for(let re=0;re<X;re++){let he=R.getViewport(re);a.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),G.viewport(a),R.updateMatrices(Q,re),i=R.getFrustum(),T(P,H,R.camera,Q,this.type)}if(R.isPointLightShadow!==!0&&this.type===fn)A(R,H);R.needsUpdate=!1}p=this.type,f.needsUpdate=!1,e.setRenderTarget(M,x,C)};function A(E,P){let H=t.update(_);if(u.defines.VSM_SAMPLES!==E.blurSamples)u.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0;if(E.mapPass===null)E.mapPass=new Rn(s.x,s.y);u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(P,null,H,u,_,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(P,null,H,m,_,null)}function b(E,P,H,M){let x=null,C=H.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)x=C;else if(x=H.isPointLight===!0?l:o,e.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let G=x.uuid,j=P.uuid,O=h[G];if(O===void 0)O={},h[G]=O;let K=O[j];if(K===void 0)K=x.clone(),O[j]=K,P.addEventListener("dispose",L);x=K}if(x.visible=P.visible,x.wireframe=P.wireframe,M===fn)x.side=P.shadowSide!==null?P.shadowSide:P.side;else x.side=P.shadowSide!==null?P.shadowSide:d[P.side];if(x.alphaMap=P.alphaMap,x.alphaTest=P.alphaToCoverage===!0?0.5:P.alphaTest,x.map=P.map,x.clipShadows=P.clipShadows,x.clippingPlanes=P.clippingPlanes,x.clipIntersection=P.clipIntersection,x.displacementMap=P.displacementMap,x.displacementScale=P.displacementScale,x.displacementBias=P.displacementBias,x.wireframeLinewidth=P.wireframeLinewidth,x.linewidth=P.linewidth,H.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let G=e.properties.get(x);G.light=H}return x}function T(E,P,H,M,x){if(E.visible===!1)return;if(E.layers.test(P.layers)&&(E.isMesh||E.isLine||E.isPoints)){if((E.castShadow||E.receiveShadow&&x===fn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld);let j=t.update(E),O=E.material;if(Array.isArray(O)){let K=j.groups;for(let W=0,Q=K.length;W<Q;W++){let R=K[W],Z=O[R.materialIndex];if(Z&&Z.visible){let X=b(E,Z,M,x);E.onBeforeShadow(e,E,P,H,j,X,R),e.renderBufferDirect(H,null,j,X,E,R),E.onAfterShadow(e,E,P,H,j,X,R)}}}else if(O.visible){let K=b(E,O,M,x);E.onBeforeShadow(e,E,P,H,j,K,null),e.renderBufferDirect(H,null,j,K,E,null),E.onAfterShadow(e,E,P,H,j,K,null)}}}let G=E.children;for(let j=0,O=G.length;j<O;j++)T(G[j],P,H,M,x)}function L(E){E.target.removeEventListener("dispose",L);for(let H in h){let M=h[H],x=E.target.uuid;if(x in M)M[x].dispose(),delete M[x]}}}var Lg={[sr]:rr,[ar]:hr,[or]:cr,[hs]:lr,[rr]:sr,[hr]:ar,[cr]:or,[lr]:hs};function Ug(e,t){function n(){let k=!1,ue=new ht,le=null,xe=new ht(0,0,0,0);return{setMask:function(ne){if(le!==ne&&!k)e.colorMask(ne,ne,ne,ne),le=ne},setLocked:function(ne){k=ne},setClear:function(ne,J,Se,Oe,tt){if(tt===!0)ne*=Oe,J*=Oe,Se*=Oe;if(ue.set(ne,J,Se,Oe),xe.equals(ue)===!1)e.clearColor(ne,J,Se,Oe),xe.copy(ue)},reset:function(){k=!1,le=null,xe.set(-1,0,0,0)}}}function i(){let k=!1,ue=!1,le=null,xe=null,ne=null;return{setReversed:function(J){if(ue!==J){let Se=t.get("EXT_clip_control");if(J)Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT);else Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT);ue=J;let Oe=ne;ne=null,this.setClear(Oe)}},getReversed:function(){return ue},setTest:function(J){if(J)Y(e.DEPTH_TEST);else de(e.DEPTH_TEST)},setMask:function(J){if(le!==J&&!k)e.depthMask(J),le=J},setFunc:function(J){if(ue)J=Lg[J];if(xe!==J){switch(J){case sr:e.depthFunc(e.NEVER);break;case rr:e.depthFunc(e.ALWAYS);break;case ar:e.depthFunc(e.LESS);break;case hs:e.depthFunc(e.LEQUAL);break;case or:e.depthFunc(e.EQUAL);break;case lr:e.depthFunc(e.GEQUAL);break;case hr:e.depthFunc(e.GREATER);break;case cr:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}xe=J}},setLocked:function(J){k=J},setClear:function(J){if(ne!==J){if(ue)J=1-J;e.clearDepth(J),ne=J}},reset:function(){k=!1,le=null,xe=null,ne=null,ue=!1}}}function s(){let k=!1,ue=null,le=null,xe=null,ne=null,J=null,Se=null,Oe=null,tt=null;return{setTest:function(Je){if(!k)if(Je)Y(e.STENCIL_TEST);else de(e.STENCIL_TEST)},setMask:function(Je){if(ue!==Je&&!k)e.stencilMask(Je),ue=Je},setFunc:function(Je,dn,un){if(le!==Je||xe!==dn||ne!==un)e.stencilFunc(Je,dn,un),le=Je,xe=dn,ne=un},setOp:function(Je,dn,un){if(J!==Je||Se!==dn||Oe!==un)e.stencilOp(Je,dn,un),J=Je,Se=dn,Oe=un},setLocked:function(Je){k=Je},setClear:function(Je){if(tt!==Je)e.clearStencil(Je),tt=Je},reset:function(){k=!1,ue=null,le=null,xe=null,ne=null,J=null,Se=null,Oe=null,tt=null}}}let r=new n,a=new i,o=new s,l=new WeakMap,h=new WeakMap,c={},d={},u=new WeakMap,m=[],y=null,_=!1,f=null,p=null,A=null,b=null,T=null,L=null,E=null,P=new Ze(0,0,0),H=0,M=!1,x=null,C=null,G=null,j=null,O=null,K=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,Q=0,R=e.getParameter(e.VERSION);if(R.indexOf("WebGL")!==-1)Q=parseFloat(/^WebGL (\d)/.exec(R)[1]),W=Q>=1;else if(R.indexOf("OpenGL ES")!==-1)Q=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),W=Q>=2;let Z=null,X={},re=e.getParameter(e.SCISSOR_BOX),he=e.getParameter(e.VIEWPORT),Ge=new ht().fromArray(re),ve=new ht().fromArray(he);function N(k,ue,le,xe){let ne=new Uint8Array(4),J=e.createTexture();e.bindTexture(k,J),e.texParameteri(k,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(k,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Se=0;Se<le;Se++)if(k===e.TEXTURE_3D||k===e.TEXTURE_2D_ARRAY)e.texImage3D(ue,0,e.RGBA,1,1,xe,0,e.RGBA,e.UNSIGNED_BYTE,ne);else e.texImage2D(ue+Se,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ne);return J}let ee={};ee[e.TEXTURE_2D]=N(e.TEXTURE_2D,e.TEXTURE_2D,1),ee[e.TEXTURE_CUBE_MAP]=N(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[e.TEXTURE_2D_ARRAY]=N(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ee[e.TEXTURE_3D]=N(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Y(e.DEPTH_TEST),a.setFunc(hs),me(!1),et(Ea),Y(e.CULL_FACE),De(Vn);function Y(k){if(c[k]!==!0)e.enable(k),c[k]=!0}function de(k){if(c[k]!==!1)e.disable(k),c[k]=!1}function Ae(k,ue){if(d[k]!==ue){if(e.bindFramebuffer(k,ue),d[k]=ue,k===e.DRAW_FRAMEBUFFER)d[e.FRAMEBUFFER]=ue;if(k===e.FRAMEBUFFER)d[e.DRAW_FRAMEBUFFER]=ue;return!0}return!1}function Ce(k,ue){let le=m,xe=!1;if(k){if(le=u.get(ue),le===void 0)le=[],u.set(ue,le);let ne=k.textures;if(le.length!==ne.length||le[0]!==e.COLOR_ATTACHMENT0){for(let J=0,Se=ne.length;J<Se;J++)le[J]=e.COLOR_ATTACHMENT0+J;le.length=ne.length,xe=!0}}else if(le[0]!==e.BACK)le[0]=e.BACK,xe=!0;if(xe)e.drawBuffers(le)}function oe(k){if(y!==k)return e.useProgram(k),y=k,!0;return!1}let w={[Li]:e.FUNC_ADD,[ql]:e.FUNC_SUBTRACT,[Yl]:e.FUNC_REVERSE_SUBTRACT};w[Kl]=e.MIN,w[Jl]=e.MAX;let be={[$l]:e.ZERO,[nr]:e.ONE,[Ql]:e.SRC_COLOR,[th]:e.SRC_ALPHA,[ah]:e.SRC_ALPHA_SATURATE,[sh]:e.DST_COLOR,[nh]:e.DST_ALPHA,[eh]:e.ONE_MINUS_SRC_COLOR,[ir]:e.ONE_MINUS_SRC_ALPHA,[rh]:e.ONE_MINUS_DST_COLOR,[ih]:e.ONE_MINUS_DST_ALPHA,[oh]:e.CONSTANT_COLOR,[lh]:e.ONE_MINUS_CONSTANT_COLOR,[hh]:e.CONSTANT_ALPHA,[ch]:e.ONE_MINUS_CONSTANT_ALPHA};function De(k,ue,le,xe,ne,J,Se,Oe,tt,Je){if(k===Vn){if(_===!0)de(e.BLEND),_=!1;return}if(_===!1)Y(e.BLEND),_=!0;if(k!==tr){if(k!==f||Je!==M){if(p!==Li||T!==Li)e.blendEquation(e.FUNC_ADD),p=Li,T=Li;if(Je)switch(k){case ls:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ra:e.blendFunc(e.ONE,e.ONE);break;case ka:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ca:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ls:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ra:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case ka:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ca:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}A=null,b=null,L=null,E=null,P.set(0,0,0),H=0,f=k,M=Je}return}if(ne=ne||ue,J=J||le,Se=Se||xe,ue!==p||ne!==T)e.blendEquationSeparate(w[ue],w[ne]),p=ue,T=ne;if(le!==A||xe!==b||J!==L||Se!==E)e.blendFuncSeparate(be[le],be[xe],be[J],be[Se]),A=le,b=xe,L=J,E=Se;if(Oe.equals(P)===!1||tt!==H)e.blendColor(Oe.r,Oe.g,Oe.b,tt),P.copy(Oe),H=tt;f=k,M=!1}function ze(k,ue){k.side===Nt?de(e.CULL_FACE):Y(e.CULL_FACE);let le=k.side===Vt;if(ue)le=!le;me(le),k.blending===ls&&k.transparent===!1?De(Vn):De(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let xe=k.stencilWrite;if(o.setTest(xe),xe)o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass);Le(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Y(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function me(k){if(x!==k){if(k)e.frontFace(e.CW);else e.frontFace(e.CCW);x=k}}function et(k){if(k!==jl){if(Y(e.CULL_FACE),k!==C)if(k===Ea)e.cullFace(e.BACK);else if(k===Xl)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else de(e.CULL_FACE);C=k}function Re(k){if(k!==G){if(W)e.lineWidth(k);G=k}}function Le(k,ue,le){if(k){if(Y(e.POLYGON_OFFSET_FILL),j!==ue||O!==le)e.polygonOffset(ue,le),j=ue,O=le}else de(e.POLYGON_OFFSET_FILL)}function St(k){if(k)Y(e.SCISSOR_TEST);else de(e.SCISSOR_TEST)}function yt(k){if(k===void 0)k=e.TEXTURE0+K-1;if(Z!==k)e.activeTexture(k),Z=k}function ut(k,ue,le){if(le===void 0)if(Z===null)le=e.TEXTURE0+K-1;else le=Z;let xe=X[le];if(xe===void 0)xe={type:void 0,texture:void 0},X[le]=xe;if(xe.type!==k||xe.texture!==ue){if(Z!==le)e.activeTexture(le),Z=le;e.bindTexture(k,ue||ee[k]),xe.type=k,xe.texture=ue}}function S(){let k=X[Z];if(k!==void 0&&k.type!==void 0)e.bindTexture(k.type,null),k.type=void 0,k.texture=void 0}function g(){try{e.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function U(){try{e.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function q(){try{e.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function te(){try{e.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function V(){try{e.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ye(){try{e.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ae(){try{e.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function we(){try{e.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ne(){try{e.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function se(){try{e.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pe(k){if(Ge.equals(k)===!1)e.scissor(k.x,k.y,k.z,k.w),Ge.copy(k)}function Te(k){if(ve.equals(k)===!1)e.viewport(k.x,k.y,k.z,k.w),ve.copy(k)}function Ee(k,ue){let le=h.get(ue);if(le===void 0)le=new WeakMap,h.set(ue,le);let xe=le.get(k);if(xe===void 0)xe=e.getUniformBlockIndex(ue,k.name),le.set(k,xe)}function ge(k,ue){let xe=h.get(ue).get(k);if(l.get(ue)!==xe)e.uniformBlockBinding(ue,xe,k.__bindingPointIndex),l.set(ue,xe)}function Ve(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),c={},Z=null,X={},d={},u=new WeakMap,m=[],y=null,_=!1,f=null,p=null,A=null,b=null,T=null,L=null,E=null,P=new Ze(0,0,0),H=0,M=!1,x=null,C=null,G=null,j=null,O=null,Ge.set(0,0,e.canvas.width,e.canvas.height),ve.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Y,disable:de,bindFramebuffer:Ae,drawBuffers:Ce,useProgram:oe,setBlending:De,setMaterial:ze,setFlipSided:me,setCullFace:et,setLineWidth:Re,setPolygonOffset:Le,setScissorTest:St,activeTexture:yt,bindTexture:ut,unbindTexture:S,compressedTexImage2D:g,compressedTexImage3D:U,texImage2D:Ne,texImage3D:se,updateUBOMapping:Ee,uniformBlockBinding:ge,texStorage2D:ae,texStorage3D:we,texSubImage2D:q,texSubImage3D:te,compressedTexSubImage2D:V,compressedTexSubImage3D:ye,scissor:pe,viewport:Te,reset:Ve}}function Ng(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Be,c=new WeakMap,d,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(S){}function y(S,g){return m?new OffscreenCanvas(S,g):Di("canvas")}function _(S,g,U){let q=1,te=ut(S);if(te.width>U||te.height>U)q=U/Math.max(te.width,te.height);if(q<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let V=Math.floor(q*te.width),ye=Math.floor(q*te.height);if(d===void 0)d=y(V,ye);let ae=g?y(V,ye):d;return ae.width=V,ae.height=ye,ae.getContext("2d").drawImage(S,0,0,V,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+V+"x"+ye+")."),ae}else{if("data"in S)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+").");return S}return S}function f(S){return S.generateMipmaps}function p(S){e.generateMipmap(S)}function A(S){if(S.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(S.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function b(S,g,U,q,te=!1){if(S!==null){if(e[S]!==void 0)return e[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let V=g;if(g===e.RED){if(U===e.FLOAT)V=e.R32F;if(U===e.HALF_FLOAT)V=e.R16F;if(U===e.UNSIGNED_BYTE)V=e.R8}if(g===e.RED_INTEGER){if(U===e.UNSIGNED_BYTE)V=e.R8UI;if(U===e.UNSIGNED_SHORT)V=e.R16UI;if(U===e.UNSIGNED_INT)V=e.R32UI;if(U===e.BYTE)V=e.R8I;if(U===e.SHORT)V=e.R16I;if(U===e.INT)V=e.R32I}if(g===e.RG){if(U===e.FLOAT)V=e.RG32F;if(U===e.HALF_FLOAT)V=e.RG16F;if(U===e.UNSIGNED_BYTE)V=e.RG8}if(g===e.RG_INTEGER){if(U===e.UNSIGNED_BYTE)V=e.RG8UI;if(U===e.UNSIGNED_SHORT)V=e.RG16UI;if(U===e.UNSIGNED_INT)V=e.RG32UI;if(U===e.BYTE)V=e.RG8I;if(U===e.SHORT)V=e.RG16I;if(U===e.INT)V=e.RG32I}if(g===e.RGB_INTEGER){if(U===e.UNSIGNED_BYTE)V=e.RGB8UI;if(U===e.UNSIGNED_SHORT)V=e.RGB16UI;if(U===e.UNSIGNED_INT)V=e.RGB32UI;if(U===e.BYTE)V=e.RGB8I;if(U===e.SHORT)V=e.RGB16I;if(U===e.INT)V=e.RGB32I}if(g===e.RGBA_INTEGER){if(U===e.UNSIGNED_BYTE)V=e.RGBA8UI;if(U===e.UNSIGNED_SHORT)V=e.RGBA16UI;if(U===e.UNSIGNED_INT)V=e.RGBA32UI;if(U===e.BYTE)V=e.RGBA8I;if(U===e.SHORT)V=e.RGBA16I;if(U===e.INT)V=e.RGBA32I}if(g===e.RGB){if(U===e.UNSIGNED_INT_5_9_9_9_REV)V=e.RGB9_E5;if(U===e.UNSIGNED_INT_10F_11F_11F_REV)V=e.R11F_G11F_B10F}if(g===e.RGBA){let ye=te?uo:qe.getTransfer(q);if(U===e.FLOAT)V=e.RGBA32F;if(U===e.HALF_FLOAT)V=e.RGBA16F;if(U===e.UNSIGNED_BYTE)V=ye===it?e.SRGB8_ALPHA8:e.RGBA8;if(U===e.UNSIGNED_SHORT_4_4_4_4)V=e.RGBA4;if(U===e.UNSIGNED_SHORT_5_5_5_1)V=e.RGB5_A1}if(V===e.R16F||V===e.R32F||V===e.RG16F||V===e.RG32F||V===e.RGBA16F||V===e.RGBA32F)t.get("EXT_color_buffer_float");return V}function T(S,g){let U;if(S){if(g===null||g===Bi||g===Hi)U=e.DEPTH24_STENCIL8;else if(g===mn)U=e.DEPTH32F_STENCIL8;else if(g===fs)U=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(g===null||g===Bi||g===Hi)U=e.DEPTH_COMPONENT24;else if(g===mn)U=e.DEPTH_COMPONENT32F;else if(g===fs)U=e.DEPTH_COMPONENT16;return U}function L(S,g){if(f(S)===!0||S.isFramebufferTexture&&S.minFilter!==Fi&&S.minFilter!==pn)return Math.log2(Math.max(g.width,g.height))+1;else if(S.mipmaps!==void 0&&S.mipmaps.length>0)return S.mipmaps.length;else if(S.isCompressedTexture&&Array.isArray(S.image))return g.mipmaps.length;else return 1}function E(S){let g=S.target;if(g.removeEventListener("dispose",E),H(g),g.isVideoTexture)c.delete(g)}function P(S){let g=S.target;g.removeEventListener("dispose",P),x(g)}function H(S){let g=i.get(S);if(g.__webglInit===void 0)return;let U=S.source,q=u.get(U);if(q){let te=q[g.__cacheKey];if(te.usedTimes--,te.usedTimes===0)M(S);if(Object.keys(q).length===0)u.delete(U)}i.remove(S)}function M(S){let g=i.get(S);e.deleteTexture(g.__webglTexture);let U=S.source,q=u.get(U);delete q[g.__cacheKey],a.memory.textures--}function x(S){let g=i.get(S);if(S.depthTexture)S.depthTexture.dispose(),i.remove(S.depthTexture);if(S.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(g.__webglFramebuffer[q]))for(let te=0;te<g.__webglFramebuffer[q].length;te++)e.deleteFramebuffer(g.__webglFramebuffer[q][te]);else e.deleteFramebuffer(g.__webglFramebuffer[q]);if(g.__webglDepthbuffer)e.deleteRenderbuffer(g.__webglDepthbuffer[q])}else{if(Array.isArray(g.__webglFramebuffer))for(let q=0;q<g.__webglFramebuffer.length;q++)e.deleteFramebuffer(g.__webglFramebuffer[q]);else e.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer)e.deleteRenderbuffer(g.__webglDepthbuffer);if(g.__webglMultisampledFramebuffer)e.deleteFramebuffer(g.__webglMultisampledFramebuffer);if(g.__webglColorRenderbuffer){for(let q=0;q<g.__webglColorRenderbuffer.length;q++)if(g.__webglColorRenderbuffer[q])e.deleteRenderbuffer(g.__webglColorRenderbuffer[q])}if(g.__webglDepthRenderbuffer)e.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let U=S.textures;for(let q=0,te=U.length;q<te;q++){let V=i.get(U[q]);if(V.__webglTexture)e.deleteTexture(V.__webglTexture),a.memory.textures--;i.remove(U[q])}i.remove(S)}let C=0;function G(){C=0}function j(){let S=C;if(S>=s.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures);return C+=1,S}function O(S){let g=[];return g.push(S.wrapS),g.push(S.wrapT),g.push(S.wrapR||0),g.push(S.magFilter),g.push(S.minFilter),g.push(S.anisotropy),g.push(S.internalFormat),g.push(S.format),g.push(S.type),g.push(S.generateMipmaps),g.push(S.premultiplyAlpha),g.push(S.flipY),g.push(S.unpackAlignment),g.push(S.colorSpace),g.join()}function K(S,g){let U=i.get(S);if(S.isVideoTexture)St(S);if(S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&U.__version!==S.version){let q=S.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(U,S,g);return}}else if(S.isExternalTexture)U.__webglTexture=S.sourceTexture?S.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,U.__webglTexture,e.TEXTURE0+g)}function W(S,g){let U=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&U.__version!==S.version){ee(U,S,g);return}n.bindTexture(e.TEXTURE_2D_ARRAY,U.__webglTexture,e.TEXTURE0+g)}function Q(S,g){let U=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&U.__version!==S.version){ee(U,S,g);return}n.bindTexture(e.TEXTURE_3D,U.__webglTexture,e.TEXTURE0+g)}function R(S,g){let U=i.get(S);if(S.version>0&&U.__version!==S.version){Y(U,S,g);return}n.bindTexture(e.TEXTURE_CUBE_MAP,U.__webglTexture,e.TEXTURE0+g)}let Z={[ds]:e.REPEAT,[bh]:e.CLAMP_TO_EDGE,[Mh]:e.MIRRORED_REPEAT},X={[Fi]:e.NEAREST,[Sh]:e.NEAREST_MIPMAP_NEAREST,[us]:e.NEAREST_MIPMAP_LINEAR,[pn]:e.LINEAR,[ur]:e.LINEAR_MIPMAP_NEAREST,[Oi]:e.LINEAR_MIPMAP_LINEAR},re={[Lh]:e.NEVER,[Hh]:e.ALWAYS,[Uh]:e.LESS,[fo]:e.LEQUAL,[Nh]:e.EQUAL,[Bh]:e.GEQUAL,[Fh]:e.GREATER,[Oh]:e.NOTEQUAL};function he(S,g){if(g.type===mn&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===pn||g.magFilter===ur||g.magFilter===us||g.magFilter===Oi||g.minFilter===pn||g.minFilter===ur||g.minFilter===us||g.minFilter===Oi))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(S,e.TEXTURE_WRAP_S,Z[g.wrapS]),e.texParameteri(S,e.TEXTURE_WRAP_T,Z[g.wrapT]),S===e.TEXTURE_3D||S===e.TEXTURE_2D_ARRAY)e.texParameteri(S,e.TEXTURE_WRAP_R,Z[g.wrapR]);if(e.texParameteri(S,e.TEXTURE_MAG_FILTER,X[g.magFilter]),e.texParameteri(S,e.TEXTURE_MIN_FILTER,X[g.minFilter]),g.compareFunction)e.texParameteri(S,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(S,e.TEXTURE_COMPARE_FUNC,re[g.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Fi)return;if(g.minFilter!==us&&g.minFilter!==Oi)return;if(g.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||i.get(g).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");e.texParameterf(S,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),i.get(g).__currentAnisotropy=g.anisotropy}}}function Ge(S,g){let U=!1;if(S.__webglInit===void 0)S.__webglInit=!0,g.addEventListener("dispose",E);let q=g.source,te=u.get(q);if(te===void 0)te={},u.set(q,te);let V=O(g);if(V!==S.__cacheKey){if(te[V]===void 0)te[V]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,U=!0;te[V].usedTimes++;let ye=te[S.__cacheKey];if(ye!==void 0){if(te[S.__cacheKey].usedTimes--,ye.usedTimes===0)M(g)}S.__cacheKey=V,S.__webglTexture=te[V].texture}return U}function ve(S,g,U){return Math.floor(Math.floor(S/U)/g)}function N(S,g,U,q){let V=S.updateRanges;if(V.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,g.width,g.height,U,q,g.data);else{V.sort((se,pe)=>se.start-pe.start);let ye=0;for(let se=1;se<V.length;se++){let pe=V[ye],Te=V[se],Ee=pe.start+pe.count,ge=ve(Te.start,g.width,4),Ve=ve(pe.start,g.width,4);if(Te.start<=Ee+1&&ge===Ve&&ve(Te.start+Te.count-1,g.width,4)===ge)pe.count=Math.max(pe.count,Te.start+Te.count-pe.start);else++ye,V[ye]=Te}V.length=ye+1;let ae=e.getParameter(e.UNPACK_ROW_LENGTH),we=e.getParameter(e.UNPACK_SKIP_PIXELS),Ne=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,g.width);for(let se=0,pe=V.length;se<pe;se++){let Te=V[se],Ee=Math.floor(Te.start/4),ge=Math.ceil(Te.count/4),Ve=Ee%g.width,k=Math.floor(Ee/g.width),ue=ge,le=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ve),e.pixelStorei(e.UNPACK_SKIP_ROWS,k),n.texSubImage2D(e.TEXTURE_2D,0,Ve,k,ue,1,U,q,g.data)}S.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ae),e.pixelStorei(e.UNPACK_SKIP_PIXELS,we),e.pixelStorei(e.UNPACK_SKIP_ROWS,Ne)}}function ee(S,g,U){let q=e.TEXTURE_2D;if(g.isDataArrayTexture||g.isCompressedArrayTexture)q=e.TEXTURE_2D_ARRAY;if(g.isData3DTexture)q=e.TEXTURE_3D;let te=Ge(S,g),V=g.source;n.bindTexture(q,S.__webglTexture,e.TEXTURE0+U);let ye=i.get(V);if(V.version!==ye.__version||te===!0){n.activeTexture(e.TEXTURE0+U);let ae=qe.getPrimaries(qe.workingColorSpace),we=g.colorSpace===ni?null:qe.getPrimaries(g.colorSpace),Ne=g.colorSpace===ni||ae===we?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let se=_(g.image,!1,s.maxTextureSize);se=yt(g,se);let pe=r.convert(g.format,g.colorSpace),Te=r.convert(g.type),Ee=b(g.internalFormat,pe,Te,g.colorSpace,g.isVideoTexture);he(q,g);let ge,Ve=g.mipmaps,k=g.isVideoTexture!==!0,ue=ye.__version===void 0||te===!0,le=V.dataReady,xe=L(g,se);if(g.isDepthTexture){if(Ee=T(g.format===ms,g.type),ue)if(k)n.texStorage2D(e.TEXTURE_2D,1,Ee,se.width,se.height);else n.texImage2D(e.TEXTURE_2D,0,Ee,se.width,se.height,0,pe,Te,null)}else if(g.isDataTexture)if(Ve.length>0){if(k&&ue)n.texStorage2D(e.TEXTURE_2D,xe,Ee,Ve[0].width,Ve[0].height);for(let ne=0,J=Ve.length;ne<J;ne++)if(ge=Ve[ne],k){if(le)n.texSubImage2D(e.TEXTURE_2D,ne,0,0,ge.width,ge.height,pe,Te,ge.data)}else n.texImage2D(e.TEXTURE_2D,ne,Ee,ge.width,ge.height,0,pe,Te,ge.data);g.generateMipmaps=!1}else if(k){if(ue)n.texStorage2D(e.TEXTURE_2D,xe,Ee,se.width,se.height);if(le)N(g,se,pe,Te)}else n.texImage2D(e.TEXTURE_2D,0,Ee,se.width,se.height,0,pe,Te,se.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){if(k&&ue)n.texStorage3D(e.TEXTURE_2D_ARRAY,xe,Ee,Ve[0].width,Ve[0].height,se.depth);for(let ne=0,J=Ve.length;ne<J;ne++)if(ge=Ve[ne],g.format!==jt)if(pe!==null)if(k){if(le)if(g.layerUpdates.size>0){let Se=Bo(ge.width,ge.height,g.format,g.type);for(let Oe of g.layerUpdates){let tt=ge.data.subarray(Oe*Se/ge.data.BYTES_PER_ELEMENT,(Oe+1)*Se/ge.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,Oe,ge.width,ge.height,1,pe,tt)}g.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,0,ge.width,ge.height,se.depth,pe,ge.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ne,Ee,ge.width,ge.height,se.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(k){if(le)n.texSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,0,ge.width,ge.height,se.depth,pe,Te,ge.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,ne,Ee,ge.width,ge.height,se.depth,0,pe,Te,ge.data)}else{if(k&&ue)n.texStorage2D(e.TEXTURE_2D,xe,Ee,Ve[0].width,Ve[0].height);for(let ne=0,J=Ve.length;ne<J;ne++)if(ge=Ve[ne],g.format!==jt)if(pe!==null)if(k){if(le)n.compressedTexSubImage2D(e.TEXTURE_2D,ne,0,0,ge.width,ge.height,pe,ge.data)}else n.compressedTexImage2D(e.TEXTURE_2D,ne,Ee,ge.width,ge.height,0,ge.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(k){if(le)n.texSubImage2D(e.TEXTURE_2D,ne,0,0,ge.width,ge.height,pe,Te,ge.data)}else n.texImage2D(e.TEXTURE_2D,ne,Ee,ge.width,ge.height,0,pe,Te,ge.data)}else if(g.isDataArrayTexture)if(k){if(ue)n.texStorage3D(e.TEXTURE_2D_ARRAY,xe,Ee,se.width,se.height,se.depth);if(le)if(g.layerUpdates.size>0){let ne=Bo(se.width,se.height,g.format,g.type);for(let J of g.layerUpdates){let Se=se.data.subarray(J*ne/se.data.BYTES_PER_ELEMENT,(J+1)*ne/se.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,J,se.width,se.height,1,pe,Te,Se)}g.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,pe,Te,se.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Ee,se.width,se.height,se.depth,0,pe,Te,se.data);else if(g.isData3DTexture)if(k){if(ue)n.texStorage3D(e.TEXTURE_3D,xe,Ee,se.width,se.height,se.depth);if(le)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,pe,Te,se.data)}else n.texImage3D(e.TEXTURE_3D,0,Ee,se.width,se.height,se.depth,0,pe,Te,se.data);else if(g.isFramebufferTexture){if(ue)if(k)n.texStorage2D(e.TEXTURE_2D,xe,Ee,se.width,se.height);else{let ne=se.width,J=se.height;for(let Se=0;Se<xe;Se++)n.texImage2D(e.TEXTURE_2D,Se,Ee,ne,J,0,pe,Te,null),ne>>=1,J>>=1}}else if(Ve.length>0){if(k&&ue){let ne=ut(Ve[0]);n.texStorage2D(e.TEXTURE_2D,xe,Ee,ne.width,ne.height)}for(let ne=0,J=Ve.length;ne<J;ne++)if(ge=Ve[ne],k){if(le)n.texSubImage2D(e.TEXTURE_2D,ne,0,0,pe,Te,ge)}else n.texImage2D(e.TEXTURE_2D,ne,Ee,pe,Te,ge);g.generateMipmaps=!1}else if(k){if(ue){let ne=ut(se);n.texStorage2D(e.TEXTURE_2D,xe,Ee,ne.width,ne.height)}if(le)n.texSubImage2D(e.TEXTURE_2D,0,0,0,pe,Te,se)}else n.texImage2D(e.TEXTURE_2D,0,Ee,pe,Te,se);if(f(g))p(q);if(ye.__version=V.version,g.onUpdate)g.onUpdate(g)}S.__version=g.version}function Y(S,g,U){if(g.image.length!==6)return;let q=Ge(S,g),te=g.source;n.bindTexture(e.TEXTURE_CUBE_MAP,S.__webglTexture,e.TEXTURE0+U);let V=i.get(te);if(te.version!==V.__version||q===!0){n.activeTexture(e.TEXTURE0+U);let ye=qe.getPrimaries(qe.workingColorSpace),ae=g.colorSpace===ni?null:qe.getPrimaries(g.colorSpace),we=g.colorSpace===ni||ye===ae?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Ne=g.isCompressedTexture||g.image[0].isCompressedTexture,se=g.image[0]&&g.image[0].isDataTexture,pe=[];for(let J=0;J<6;J++){if(!Ne&&!se)pe[J]=_(g.image[J],!0,s.maxCubemapSize);else pe[J]=se?g.image[J].image:g.image[J];pe[J]=yt(g,pe[J])}let Te=pe[0],Ee=r.convert(g.format,g.colorSpace),ge=r.convert(g.type),Ve=b(g.internalFormat,Ee,ge,g.colorSpace),k=g.isVideoTexture!==!0,ue=V.__version===void 0||q===!0,le=te.dataReady,xe=L(g,Te);he(e.TEXTURE_CUBE_MAP,g);let ne;if(Ne){if(k&&ue)n.texStorage2D(e.TEXTURE_CUBE_MAP,xe,Ve,Te.width,Te.height);for(let J=0;J<6;J++){ne=pe[J].mipmaps;for(let Se=0;Se<ne.length;Se++){let Oe=ne[Se];if(g.format!==jt)if(Ee!==null)if(k){if(le)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se,0,0,Oe.width,Oe.height,Ee,Oe.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se,Ve,Oe.width,Oe.height,0,Oe.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(k){if(le)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se,0,0,Oe.width,Oe.height,Ee,ge,Oe.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se,Ve,Oe.width,Oe.height,0,Ee,ge,Oe.data)}}}else{if(ne=g.mipmaps,k&&ue){if(ne.length>0)xe++;let J=ut(pe[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,xe,Ve,J.width,J.height)}for(let J=0;J<6;J++)if(se){if(k){if(le)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,pe[J].width,pe[J].height,Ee,ge,pe[J].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ve,pe[J].width,pe[J].height,0,Ee,ge,pe[J].data);for(let Se=0;Se<ne.length;Se++){let tt=ne[Se].image[J].image;if(k){if(le)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se+1,0,0,tt.width,tt.height,Ee,ge,tt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se+1,Ve,tt.width,tt.height,0,Ee,ge,tt.data)}}else{if(k){if(le)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ee,ge,pe[J])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ve,Ee,ge,pe[J]);for(let Se=0;Se<ne.length;Se++){let Oe=ne[Se];if(k){if(le)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se+1,0,0,Ee,ge,Oe.image[J])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se+1,Ve,Ee,ge,Oe.image[J])}}}if(f(g))p(e.TEXTURE_CUBE_MAP);if(V.__version=te.version,g.onUpdate)g.onUpdate(g)}S.__version=g.version}function de(S,g,U,q,te,V){let ye=r.convert(U.format,U.colorSpace),ae=r.convert(U.type),we=b(U.internalFormat,ye,ae,U.colorSpace),Ne=i.get(g),se=i.get(U);if(se.__renderTarget=g,!Ne.__hasExternalTextures){let pe=Math.max(1,g.width>>V),Te=Math.max(1,g.height>>V);if(te===e.TEXTURE_3D||te===e.TEXTURE_2D_ARRAY)n.texImage3D(te,V,we,pe,Te,g.depth,0,ye,ae,null);else n.texImage2D(te,V,we,pe,Te,0,ye,ae,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,S),Le(g))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,q,te,se.__webglTexture,0,Re(g));else if(te===e.TEXTURE_2D||te>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,q,te,se.__webglTexture,V);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ae(S,g,U){if(e.bindRenderbuffer(e.RENDERBUFFER,S),g.depthBuffer){let q=g.depthTexture,te=q&&q.isDepthTexture?q.type:null,V=T(g.stencilBuffer,te),ye=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ae=Re(g);if(Le(g))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ae,V,g.width,g.height);else if(U)e.renderbufferStorageMultisample(e.RENDERBUFFER,ae,V,g.width,g.height);else e.renderbufferStorage(e.RENDERBUFFER,V,g.width,g.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,ye,e.RENDERBUFFER,S)}else{let q=g.textures;for(let te=0;te<q.length;te++){let V=q[te],ye=r.convert(V.format,V.colorSpace),ae=r.convert(V.type),we=b(V.internalFormat,ye,ae,V.colorSpace),Ne=Re(g);if(U&&Le(g)===!1)e.renderbufferStorageMultisample(e.RENDERBUFFER,Ne,we,g.width,g.height);else if(Le(g))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ne,we,g.width,g.height);else e.renderbufferStorage(e.RENDERBUFFER,we,g.width,g.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ce(S,g){if(g&&g.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,S),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=i.get(g.depthTexture);if(q.__renderTarget=g,!q.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0;K(g.depthTexture,0);let te=q.__webglTexture,V=Re(g);if(g.depthTexture.format===fr)if(Le(g))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,te,0,V);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,te,0);else if(g.depthTexture.format===ms)if(Le(g))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,te,0,V);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,te,0);else throw Error("Unknown depthTexture format")}function oe(S){let g=i.get(S),U=S.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==S.depthTexture){let q=S.depthTexture;if(g.__depthDisposeCallback)g.__depthDisposeCallback();if(q){let te=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,q.removeEventListener("dispose",te)};q.addEventListener("dispose",te),g.__depthDisposeCallback=te}g.__boundDepthTexture=q}if(S.depthTexture&&!g.__autoAllocateDepthBuffer){if(U)throw Error("target.depthTexture not supported in Cube render targets");let q=S.texture.mipmaps;if(q&&q.length>0)Ce(g.__webglFramebuffer[0],S);else Ce(g.__webglFramebuffer,S)}else if(U){g.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[q]),g.__webglDepthbuffer[q]===void 0)g.__webglDepthbuffer[q]=e.createRenderbuffer(),Ae(g.__webglDepthbuffer[q],S,!1);else{let te=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,V=g.__webglDepthbuffer[q];e.bindRenderbuffer(e.RENDERBUFFER,V),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,V)}}else{let q=S.texture.mipmaps;if(q&&q.length>0)n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer);if(g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=e.createRenderbuffer(),Ae(g.__webglDepthbuffer,S,!1);else{let te=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,V=g.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,V),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,V)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function w(S,g,U){let q=i.get(S);if(g!==void 0)de(q.__webglFramebuffer,S,S.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(U!==void 0)oe(S)}function be(S){let g=S.texture,U=i.get(S),q=i.get(g);S.addEventListener("dispose",P);let te=S.textures,V=S.isWebGLCubeRenderTarget===!0,ye=te.length>1;if(!ye){if(q.__webglTexture===void 0)q.__webglTexture=e.createTexture();q.__version=g.version,a.memory.textures++}if(V){U.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer[ae]=[];for(let we=0;we<g.mipmaps.length;we++)U.__webglFramebuffer[ae][we]=e.createFramebuffer()}else U.__webglFramebuffer[ae]=e.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer=[];for(let ae=0;ae<g.mipmaps.length;ae++)U.__webglFramebuffer[ae]=e.createFramebuffer()}else U.__webglFramebuffer=e.createFramebuffer();if(ye)for(let ae=0,we=te.length;ae<we;ae++){let Ne=i.get(te[ae]);if(Ne.__webglTexture===void 0)Ne.__webglTexture=e.createTexture(),a.memory.textures++}if(S.samples>0&&Le(S)===!1){U.__webglMultisampledFramebuffer=e.createFramebuffer(),U.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let ae=0;ae<te.length;ae++){let we=te[ae];U.__webglColorRenderbuffer[ae]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,U.__webglColorRenderbuffer[ae]);let Ne=r.convert(we.format,we.colorSpace),se=r.convert(we.type),pe=b(we.internalFormat,Ne,se,we.colorSpace,S.isXRRenderTarget===!0),Te=Re(S);e.renderbufferStorageMultisample(e.RENDERBUFFER,Te,pe,S.width,S.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.RENDERBUFFER,U.__webglColorRenderbuffer[ae])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),S.depthBuffer)U.__webglDepthRenderbuffer=e.createRenderbuffer(),Ae(U.__webglDepthRenderbuffer,S,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(V){n.bindTexture(e.TEXTURE_CUBE_MAP,q.__webglTexture),he(e.TEXTURE_CUBE_MAP,g);for(let ae=0;ae<6;ae++)if(g.mipmaps&&g.mipmaps.length>0)for(let we=0;we<g.mipmaps.length;we++)de(U.__webglFramebuffer[ae][we],S,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,we);else de(U.__webglFramebuffer[ae],S,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);if(f(g))p(e.TEXTURE_CUBE_MAP);n.unbindTexture()}else if(ye){for(let ae=0,we=te.length;ae<we;ae++){let Ne=te[ae],se=i.get(Ne),pe=e.TEXTURE_2D;if(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)pe=S.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(pe,se.__webglTexture),he(pe,Ne),de(U.__webglFramebuffer,S,Ne,e.COLOR_ATTACHMENT0+ae,pe,0),f(Ne))p(pe)}n.unbindTexture()}else{let ae=e.TEXTURE_2D;if(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)ae=S.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(ae,q.__webglTexture),he(ae,g),g.mipmaps&&g.mipmaps.length>0)for(let we=0;we<g.mipmaps.length;we++)de(U.__webglFramebuffer[we],S,g,e.COLOR_ATTACHMENT0,ae,we);else de(U.__webglFramebuffer,S,g,e.COLOR_ATTACHMENT0,ae,0);if(f(g))p(ae);n.unbindTexture()}if(S.depthBuffer)oe(S)}function De(S){let g=S.textures;for(let U=0,q=g.length;U<q;U++){let te=g[U];if(f(te)){let V=A(S),ye=i.get(te).__webglTexture;n.bindTexture(V,ye),p(V),n.unbindTexture()}}}let ze=[],me=[];function et(S){if(S.samples>0){if(Le(S)===!1){let{textures:g,width:U,height:q}=S,te=e.COLOR_BUFFER_BIT,V=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ye=i.get(S),ae=g.length>1;if(ae)for(let Ne=0;Ne<g.length;Ne++)n.bindFramebuffer(e.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ne,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ye.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ne,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer);let we=S.texture.mipmaps;if(we&&we.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Ne=0;Ne<g.length;Ne++){if(S.resolveDepthBuffer){if(S.depthBuffer)te|=e.DEPTH_BUFFER_BIT;if(S.stencilBuffer&&S.resolveStencilBuffer)te|=e.STENCIL_BUFFER_BIT}if(ae){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ye.__webglColorRenderbuffer[Ne]);let se=i.get(g[Ne]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,se,0)}if(e.blitFramebuffer(0,0,U,q,0,0,U,q,te,e.NEAREST),l===!0){if(ze.length=0,me.length=0,ze.push(e.COLOR_ATTACHMENT0+Ne),S.depthBuffer&&S.resolveDepthBuffer===!1)ze.push(V),me.push(V),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,me);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ze)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ae)for(let Ne=0;Ne<g.length;Ne++){n.bindFramebuffer(e.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ne,e.RENDERBUFFER,ye.__webglColorRenderbuffer[Ne]);let se=i.get(g[Ne]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ye.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ne,e.TEXTURE_2D,se,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){let g=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[g])}}}function Re(S){return Math.min(s.maxSamples,S.samples)}function Le(S){let g=i.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function St(S){let g=a.render.frame;if(c.get(S)!==g)c.set(S,g),S.update()}function yt(S,g){let{colorSpace:U,format:q,type:te}=S;if(S.isCompressedTexture===!0||S.isVideoTexture===!0)return g;if(U!==gs&&U!==ni)if(qe.getTransfer(U)===it){if(q!==jt||te!==jn)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",U);return g}function ut(S){if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement)h.width=S.naturalWidth||S.width,h.height=S.naturalHeight||S.height;else if(typeof VideoFrame<"u"&&S instanceof VideoFrame)h.width=S.displayWidth,h.height=S.displayHeight;else h.width=S.width,h.height=S.height;return h}this.allocateTextureUnit=j,this.resetTextureUnits=G,this.setTexture2D=K,this.setTexture2DArray=W,this.setTexture3D=Q,this.setTextureCube=R,this.rebindTextures=w,this.setupRenderTarget=be,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=de,this.useMultisampledRTT=Le}function Fg(e,t){function n(i,s=ni){let r,a=qe.getTransfer(s);if(i===jn)return e.UNSIGNED_BYTE;if(i===Ia)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Da)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Eh)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Ah)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===wh)return e.BYTE;if(i===Th)return e.SHORT;if(i===fs)return e.UNSIGNED_SHORT;if(i===Pa)return e.INT;if(i===Bi)return e.UNSIGNED_INT;if(i===mn)return e.FLOAT;if(i===ps)return e.HALF_FLOAT;if(i===Rh)return e.ALPHA;if(i===kh)return e.RGB;if(i===jt)return e.RGBA;if(i===fr)return e.DEPTH_COMPONENT;if(i===ms)return e.DEPTH_STENCIL;if(i===Ch)return e.RED;if(i===za)return e.RED_INTEGER;if(i===Ph)return e.RG;if(i===La)return e.RG_INTEGER;if(i===Ua)return e.RGBA_INTEGER;if(i===pr||i===mr||i===gr||i===vr)if(a===it)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Na||i===Fa||i===Oa||i===Ba)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Na)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Oa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ba)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ha||i===Ga||i===Wa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ha||i===Ga)return a===it?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Wa)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Va||i===ja||i===Xa||i===Za||i===qa||i===Ya||i===Ka||i===Ja||i===$a||i===Qa||i===eo||i===to||i===no||i===io)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Va)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ja)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xa)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Za)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qa)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ya)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ka)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ja)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$a)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qa)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===eo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===to)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===no)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===io)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===so||i===ro||i===ao)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===so)return a===it?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ro)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ao)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===oo||i===lo||i===ho||i===co)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===oo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===co)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Hi)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var Og=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bg=`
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

}`;class Ac{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Rr(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new gn({vertexShader:Og,fragmentShader:Bg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new Ms(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Rc extends An{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,h=null,c=null,d=null,u=null,m=null,y=typeof XRWebGLBinding<"u",_=new Ac,f={},p=t.getContextAttributes(),A=null,b=null,T=[],L=[],E=new Be,P=null,H=new Pt;H.viewport=new ht;let M=new Pt;M.viewport=new ht;let x=[H,M],C=new No,G=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let ee=T[N];if(ee===void 0)ee=new bs,T[N]=ee;return ee.getTargetRaySpace()},this.getControllerGrip=function(N){let ee=T[N];if(ee===void 0)ee=new bs,T[N]=ee;return ee.getGripSpace()},this.getHand=function(N){let ee=T[N];if(ee===void 0)ee=new bs,T[N]=ee;return ee.getHandSpace()};function O(N){let ee=L.indexOf(N.inputSource);if(ee===-1)return;let Y=T[ee];if(Y!==void 0)Y.update(N.inputSource,N.frame,l||r),Y.dispatchEvent({type:N.type,data:N.inputSource})}function K(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",K),i.removeEventListener("inputsourceschange",W);for(let N=0;N<T.length;N++){let ee=L[N];if(ee===null)continue;L[N]=null,T[N].disconnect(ee)}G=null,j=null,_.reset();for(let N in f)delete f[N];e.setRenderTarget(A),u=null,d=null,c=null,i=null,b=null,ve.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){if(s=N,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){if(a=N,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(N){l=N},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(c===null&&y)c=new XRWebGLBinding(i,t);return c},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(N){if(i=N,i!==null){if(A=e.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",K),i.addEventListener("inputsourceschange",W),p.xrCompatible!==!0)await t.makeXRCompatible();if(P=e.getPixelRatio(),e.getSize(E),!(y&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Y={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,Y),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new Rn(u.framebufferWidth,u.framebufferHeight,{format:jt,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let Y=null,de=null,Ae=null;if(p.depth)Ae=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=p.stencil?ms:fr,de=p.stencil?Hi:Bi;let Ce={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:s};c=this.getBinding(),d=c.createProjectionLayer(Ce),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Rn(d.textureWidth,d.textureHeight,{format:jt,type:jn,depthTexture:new Ar(d.textureWidth,d.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),ve.setContext(i),ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(N){for(let ee=0;ee<N.removed.length;ee++){let Y=N.removed[ee],de=L.indexOf(Y);if(de>=0)L[de]=null,T[de].disconnect(Y)}for(let ee=0;ee<N.added.length;ee++){let Y=N.added[ee],de=L.indexOf(Y);if(de===-1){for(let Ce=0;Ce<T.length;Ce++)if(Ce>=L.length){L.push(Y),de=Ce;break}else if(L[Ce]===null){L[Ce]=Y,de=Ce;break}if(de===-1)break}let Ae=T[de];if(Ae)Ae.connect(Y)}}let Q=new z,R=new z;function Z(N,ee,Y){Q.setFromMatrixPosition(ee.matrixWorld),R.setFromMatrixPosition(Y.matrixWorld);let de=Q.distanceTo(R),Ae=ee.projectionMatrix.elements,Ce=Y.projectionMatrix.elements,oe=Ae[14]/(Ae[10]-1),w=Ae[14]/(Ae[10]+1),be=(Ae[9]+1)/Ae[5],De=(Ae[9]-1)/Ae[5],ze=(Ae[8]-1)/Ae[0],me=(Ce[8]+1)/Ce[0],et=oe*ze,Re=oe*me,Le=de/(-ze+me),St=Le*-ze;if(ee.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(St),N.translateZ(Le),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),Ae[10]===-1)N.projectionMatrix.copy(ee.projectionMatrix),N.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let yt=oe+Le,ut=w+Le,S=et-St,g=Re+(de-St),U=be*w/ut*yt,q=De*w/ut*yt;N.projectionMatrix.makePerspective(S,g,U,q,yt,ut),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function X(N,ee){if(ee===null)N.matrixWorld.copy(N.matrix);else N.matrixWorld.multiplyMatrices(ee.matrixWorld,N.matrix);N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(i===null)return;let{near:ee,far:Y}=N;if(_.texture!==null){if(_.depthNear>0)ee=_.depthNear;if(_.depthFar>0)Y=_.depthFar}if(C.near=M.near=H.near=ee,C.far=M.far=H.far=Y,G!==C.near||j!==C.far)i.updateRenderState({depthNear:C.near,depthFar:C.far}),G=C.near,j=C.far;C.layers.mask=N.layers.mask|6,H.layers.mask=C.layers.mask&3,M.layers.mask=C.layers.mask&5;let de=N.parent,Ae=C.cameras;X(C,de);for(let Ce=0;Ce<Ae.length;Ce++)X(Ae[Ce],de);if(Ae.length===2)Z(C,H,M);else C.projectionMatrix.copy(H.projectionMatrix);re(N,C,de)};function re(N,ee,Y){if(Y===null)N.matrix.copy(ee.matrixWorld);else N.matrix.copy(Y.matrixWorld),N.matrix.invert(),N.matrix.multiply(ee.matrixWorld);if(N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(ee.projectionMatrix),N.projectionMatrixInverse.copy(ee.projectionMatrixInverse),N.isPerspectiveCamera)N.fov=Ii*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1}this.getCamera=function(){return C},this.getFoveation=function(){if(d===null&&u===null)return;return o},this.setFoveation=function(N){if(o=N,d!==null)d.fixedFoveation=N;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=N},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(C)},this.getCameraTexture=function(N){return f[N]};let he=null;function Ge(N,ee){if(h=ee.getViewerPose(l||r),m=ee,h!==null){let Y=h.views;if(u!==null)e.setRenderTargetFramebuffer(b,u.framebuffer),e.setRenderTarget(b);let de=!1;if(Y.length!==C.cameras.length)C.cameras.length=0,de=!0;for(let w=0;w<Y.length;w++){let be=Y[w],De=null;if(u!==null)De=u.getViewport(be);else{let me=c.getViewSubImage(d,be);if(De=me.viewport,w===0)e.setRenderTargetTextures(b,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(b)}let ze=x[w];if(ze===void 0)ze=new Pt,ze.layers.enable(w),ze.viewport=new ht,x[w]=ze;if(ze.matrix.fromArray(be.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(be.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(De.x,De.y,De.width,De.height),w===0)C.matrix.copy(ze.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale);if(de===!0)C.cameras.push(ze)}let Ae=i.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){c=n.getBinding();let w=c.getDepthInformation(Y[0]);if(w&&w.isValid&&w.texture)_.init(w,i.renderState)}if(Ae&&Ae.includes("camera-access")&&y){e.state.unbindTexture(),c=n.getBinding();for(let w=0;w<Y.length;w++){let be=Y[w].camera;if(be){let De=f[be];if(!De)De=new Rr,f[be]=De;let ze=c.getCameraImage(be);De.sourceTexture=ze}}}}for(let Y=0;Y<T.length;Y++){let de=L[Y],Ae=T[Y];if(de!==null&&Ae!==void 0)Ae.update(de,ee,l||r)}if(he)he(N,ee);if(ee.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:ee});m=null}let ve=new vc;ve.setAnimationLoop(Ge),this.setAnimationLoop=function(N){he=N},this.dispose=function(){}}}var li=new on,Hg=new rt;function Gg(e,t){function n(f,p){if(f.matrixAutoUpdate===!0)f.updateMatrix();p.value.copy(f.matrix)}function i(f,p){if(p.color.getRGB(f.fogColor.value,bo(e)),p.isFog)f.fogNear.value=p.near,f.fogFar.value=p.far;else if(p.isFogExp2)f.fogDensity.value=p.density}function s(f,p,A,b,T){if(p.isMeshBasicMaterial)r(f,p);else if(p.isMeshLambertMaterial)r(f,p);else if(p.isMeshToonMaterial)r(f,p),d(f,p);else if(p.isMeshPhongMaterial)r(f,p),c(f,p);else if(p.isMeshStandardMaterial){if(r(f,p),u(f,p),p.isMeshPhysicalMaterial)m(f,p,T)}else if(p.isMeshMatcapMaterial)r(f,p),y(f,p);else if(p.isMeshDepthMaterial)r(f,p);else if(p.isMeshDistanceMaterial)r(f,p),_(f,p);else if(p.isMeshNormalMaterial)r(f,p);else if(p.isLineBasicMaterial){if(a(f,p),p.isLineDashedMaterial)o(f,p)}else if(p.isPointsMaterial)l(f,p,A,b);else if(p.isSpriteMaterial)h(f,p);else if(p.isShadowMaterial)f.color.value.copy(p.color),f.opacity.value=p.opacity;else if(p.isShaderMaterial)p.uniformsNeedUpdate=!1}function r(f,p){if(f.opacity.value=p.opacity,p.color)f.diffuse.value.copy(p.color);if(p.emissive)f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity);if(p.map)f.map.value=p.map,n(p.map,f.mapTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.bumpMap){if(f.bumpMap.value=p.bumpMap,n(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===Vt)f.bumpScale.value*=-1}if(p.normalMap){if(f.normalMap.value=p.normalMap,n(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===Vt)f.normalScale.value.negate()}if(p.displacementMap)f.displacementMap.value=p.displacementMap,n(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias;if(p.emissiveMap)f.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,f.emissiveMapTransform);if(p.specularMap)f.specularMap.value=p.specularMap,n(p.specularMap,f.specularMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest;let A=t.get(p),{envMap:b,envMapRotation:T}=A;if(b){if(f.envMap.value=b,li.copy(T),li.x*=-1,li.y*=-1,li.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1)li.y*=-1,li.z*=-1;f.envMapRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(li)),f.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio}if(p.lightMap)f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,f.lightMapTransform);if(p.aoMap)f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,f.aoMapTransform)}function a(f,p){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map)f.map.value=p.map,n(p.map,f.mapTransform)}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,A,b){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*A,f.scale.value=b*0.5,p.map)f.map.value=p.map,n(p.map,f.uvTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest}function h(f,p){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map)f.map.value=p.map,n(p.map,f.mapTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest}function c(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,0.0001)}function d(f,p){if(p.gradientMap)f.gradientMap.value=p.gradientMap}function u(f,p){if(f.metalness.value=p.metalness,p.metalnessMap)f.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,f.metalnessMapTransform);if(f.roughness.value=p.roughness,p.roughnessMap)f.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,f.roughnessMapTransform);if(p.envMap)f.envMapIntensity.value=p.envMapIntensity}function m(f,p,A){if(f.ior.value=p.ior,p.sheen>0){if(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap)f.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,f.sheenColorMapTransform);if(p.sheenRoughnessMap)f.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,f.sheenRoughnessMapTransform)}if(p.clearcoat>0){if(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap)f.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,f.clearcoatMapTransform);if(p.clearcoatRoughnessMap)f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform);if(p.clearcoatNormalMap){if(f.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Vt)f.clearcoatNormalScale.value.negate()}}if(p.dispersion>0)f.dispersion.value=p.dispersion;if(p.iridescence>0){if(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap)f.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,f.iridescenceMapTransform);if(p.iridescenceThicknessMap)f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform)}if(p.transmission>0){if(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=A.texture,f.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap)f.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,f.transmissionMapTransform);if(f.thickness.value=p.thickness,p.thicknessMap)f.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,f.thicknessMapTransform);f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)}if(p.anisotropy>0){if(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap)f.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,f.anisotropyMapTransform)}if(f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap)f.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,f.specularColorMapTransform);if(p.specularIntensityMap)f.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,f.specularIntensityMapTransform)}function y(f,p){if(p.matcap)f.matcap.value=p.matcap}function _(f,p){let A=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(A.matrixWorld),f.nearDistance.value=A.shadow.camera.near,f.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Wg(e,t,n,i){let s={},r={},a=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,b){let T=b.program;i.uniformBlockBinding(A,T)}function h(A,b){let T=s[A.id];if(T===void 0)y(A),T=c(A),s[A.id]=T,A.addEventListener("dispose",f);let L=b.program;i.updateUBOMapping(A,L);let E=t.render.frame;if(r[A.id]!==E)u(A),r[A.id]=E}function c(A){let b=d();A.__bindingPointIndex=b;let T=e.createBuffer(),{__size:L,usage:E}=A;return e.bindBuffer(e.UNIFORM_BUFFER,T),e.bufferData(e.UNIFORM_BUFFER,L,E),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,b,T),T}function d(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(A){let b=s[A.id],{uniforms:T,__cache:L}=A;e.bindBuffer(e.UNIFORM_BUFFER,b);for(let E=0,P=T.length;E<P;E++){let H=Array.isArray(T[E])?T[E]:[T[E]];for(let M=0,x=H.length;M<x;M++){let C=H[M];if(m(C,E,M,L)===!0){let G=C.__offset,j=Array.isArray(C.value)?C.value:[C.value],O=0;for(let K=0;K<j.length;K++){let W=j[K],Q=_(W);if(typeof W==="number"||typeof W==="boolean")C.__data[0]=W,e.bufferSubData(e.UNIFORM_BUFFER,G+O,C.__data);else if(W.isMatrix3)C.__data[0]=W.elements[0],C.__data[1]=W.elements[1],C.__data[2]=W.elements[2],C.__data[3]=0,C.__data[4]=W.elements[3],C.__data[5]=W.elements[4],C.__data[6]=W.elements[5],C.__data[7]=0,C.__data[8]=W.elements[6],C.__data[9]=W.elements[7],C.__data[10]=W.elements[8],C.__data[11]=0;else W.toArray(C.__data,O),O+=Q.storage/Float32Array.BYTES_PER_ELEMENT}e.bufferSubData(e.UNIFORM_BUFFER,G,C.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(A,b,T,L){let E=A.value,P=b+"_"+T;if(L[P]===void 0){if(typeof E==="number"||typeof E==="boolean")L[P]=E;else L[P]=E.clone();return!0}else{let H=L[P];if(typeof E==="number"||typeof E==="boolean"){if(H!==E)return L[P]=E,!0}else if(H.equals(E)===!1)return H.copy(E),!0}return!1}function y(A){let b=A.uniforms,T=0,L=16;for(let P=0,H=b.length;P<H;P++){let M=Array.isArray(b[P])?b[P]:[b[P]];for(let x=0,C=M.length;x<C;x++){let G=M[x],j=Array.isArray(G.value)?G.value:[G.value];for(let O=0,K=j.length;O<K;O++){let W=j[O],Q=_(W),R=T%L,Z=R%Q.boundary,X=R+Z;if(T+=Z,X!==0&&L-X<Q.storage)T+=L-X;G.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=T,T+=Q.storage}}}let E=T%L;if(E>0)T+=L-E;return A.__size=T,A.__cache={},this}function _(A){let b={boundary:0,storage:0};if(typeof A==="number"||typeof A==="boolean")b.boundary=4,b.storage=4;else if(A.isVector2)b.boundary=8,b.storage=8;else if(A.isVector3||A.isColor)b.boundary=16,b.storage=12;else if(A.isVector4)b.boundary=16,b.storage=16;else if(A.isMatrix3)b.boundary=48,b.storage=48;else if(A.isMatrix4)b.boundary=64,b.storage=64;else if(A.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A);return b}function f(A){let b=A.target;b.removeEventListener("dispose",f);let T=a.indexOf(b.__bindingPointIndex);a.splice(T,1),e.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let A in s)e.deleteBuffer(s[A]);a=[],s={},r={}}return{bind:l,update:h,dispose:p}}class Yo{constructor(e={}){let{canvas:t=Gh(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;let m=new Uint32Array(4),y=new Int32Array(4),_=null,f=null,p=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,T=!1;this._outputColorSpace=_r;let L=0,E=0,P=null,H=-1,M=null,x=new ht,C=new ht,G=null,j=new Ze(0),O=0,{width:K,height:W}=t,Q=1,R=null,Z=null,X=new ht(0,0,K,W),re=new ht(0,0,K,W),he=!1,Ge=new Er,ve=!1,N=!1,ee=new rt,Y=new z,de=new ht,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function oe(){return P===null?Q:1}let w=n;function be(v,I){return t.getContext(v,I)}try{let v={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Vl}`);if(t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",le,!1),t.addEventListener("webglcontextcreationerror",xe,!1),w===null){if(w=be("webgl2",v),w===null)if(be("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let De,ze,me,et,Re,Le,St,yt,ut,S,g,U,q,te,V,ye,ae,we,Ne,se,pe,Te,Ee,ge;function Ve(){if(De=new om(w),De.init(),Te=new Fg(w,De),ze=new em(w,De,e,Te),me=new Ug(w,De),ze.reversedDepthBuffer&&d)me.buffers.depth.setReversed(!0);et=new cm(w),Re=new Sg,Le=new Ng(w,De,me,Re,ze,Te,et),St=new nm(b),yt=new am(b),ut=new mu(w),Ee=new $p(w,ut),S=new lm(w,ut,et,Ee),g=new um(w,S,ut,et),Ne=new dm(w,ze,Le),ye=new tm(Re),U=new Mg(b,St,yt,De,ze,Ee,ye),q=new Gg(b,Re),te=new Tg,V=new Pg(De),we=new Jp(b,St,yt,me,g,u,o),ae=new zg(b,g,ze),ge=new Wg(w,et,ze,me),se=new Qp(w,De,et),pe=new hm(w,De,et),et.programs=U.programs,b.capabilities=ze,b.extensions=De,b.properties=Re,b.renderLists=te,b.shadowMap=ae,b.state=me,b.info=et}Ve();let k=new Rc(b,w);this.xr=k,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let v=De.get("WEBGL_lose_context");if(v)v.loseContext()},this.forceContextRestore=function(){let v=De.get("WEBGL_lose_context");if(v)v.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(v){if(v===void 0)return;Q=v,this.setSize(K,W,!1)},this.getSize=function(v){return v.set(K,W)},this.setSize=function(v,I,F=!0){if(k.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(K=v,W=I,t.width=Math.floor(v*Q),t.height=Math.floor(I*Q),F===!0)t.style.width=v+"px",t.style.height=I+"px";this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(K*Q,W*Q).floor()},this.setDrawingBufferSize=function(v,I,F){K=v,W=I,Q=F,t.width=Math.floor(v*F),t.height=Math.floor(I*F),this.setViewport(0,0,v,I)},this.getCurrentViewport=function(v){return v.copy(x)},this.getViewport=function(v){return v.copy(X)},this.setViewport=function(v,I,F,B){if(v.isVector4)X.set(v.x,v.y,v.z,v.w);else X.set(v,I,F,B);me.viewport(x.copy(X).multiplyScalar(Q).round())},this.getScissor=function(v){return v.copy(re)},this.setScissor=function(v,I,F,B){if(v.isVector4)re.set(v.x,v.y,v.z,v.w);else re.set(v,I,F,B);me.scissor(C.copy(re).multiplyScalar(Q).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(v){me.setScissorTest(he=v)},this.setOpaqueSort=function(v){R=v},this.setTransparentSort=function(v){Z=v},this.getClearColor=function(v){return v.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,F=!0){let B=0;if(v){let D=!1;if(P!==null){let ie=P.texture.format;D=ie===Ua||ie===La||ie===za}if(D){let ie=P.texture.type,fe=ie===jn||ie===Bi||ie===fs||ie===Hi||ie===Ia||ie===Da,Me=we.getClearColor(),_e=we.getClearAlpha(),{r:Ue,g:Fe,b:ke}=Me;if(fe)m[0]=Ue,m[1]=Fe,m[2]=ke,m[3]=_e,w.clearBufferuiv(w.COLOR,0,m);else y[0]=Ue,y[1]=Fe,y[2]=ke,y[3]=_e,w.clearBufferiv(w.COLOR,0,y)}else B|=w.COLOR_BUFFER_BIT}if(I)B|=w.DEPTH_BUFFER_BIT;if(F)B|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);w.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",le,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),we.dispose(),te.dispose(),V.dispose(),Re.dispose(),St.dispose(),yt.dispose(),g.dispose(),Ee.dispose(),ge.dispose(),U.dispose(),k.dispose(),k.removeEventListener("sessionstart",dn),k.removeEventListener("sessionend",un),Yn.stop()};function ue(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function le(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let v=et.autoReset,I=ae.enabled,F=ae.autoUpdate,B=ae.needsUpdate,D=ae.type;Ve(),et.autoReset=v,ae.enabled=I,ae.autoUpdate=F,ae.needsUpdate=B,ae.type=D}function xe(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function ne(v){let I=v.target;I.removeEventListener("dispose",ne),J(I)}function J(v){Se(v),Re.remove(v)}function Se(v){let I=Re.get(v).programs;if(I!==void 0){if(I.forEach(function(F){U.releaseProgram(F)}),v.isShaderMaterial)U.releaseShaderCache(v)}}this.renderBufferDirect=function(v,I,F,B,D,ie){if(I===null)I=Ae;let fe=D.isMesh&&D.matrixWorld.determinant()<0,Me=gd(v,I,F,B,D);me.setMaterial(B,fe);let _e=F.index,Ue=1;if(B.wireframe===!0){if(_e=S.getWireframeAttribute(F),_e===void 0)return;Ue=2}let Fe=F.drawRange,ke=F.attributes.position,Xe=Fe.start*Ue,$e=(Fe.start+Fe.count)*Ue;if(ie!==null)Xe=Math.max(Xe,ie.start*Ue),$e=Math.min($e,(ie.start+ie.count)*Ue);if(_e!==null)Xe=Math.max(Xe,0),$e=Math.min($e,_e.count);else if(ke!==void 0&&ke!==null)Xe=Math.max(Xe,0),$e=Math.min($e,ke.count);let lt=$e-Xe;if(lt<0||lt===1/0)return;Ee.setup(D,B,Me,F,_e);let st,nt=se;if(_e!==null)st=ut.get(_e),nt=pe,nt.setIndex(st);if(D.isMesh)if(B.wireframe===!0)me.setLineWidth(B.wireframeLinewidth*oe()),nt.setMode(w.LINES);else nt.setMode(w.TRIANGLES);else if(D.isLine){let Pe=B.linewidth;if(Pe===void 0)Pe=1;if(me.setLineWidth(Pe*oe()),D.isLineSegments)nt.setMode(w.LINES);else if(D.isLineLoop)nt.setMode(w.LINE_LOOP);else nt.setMode(w.LINE_STRIP)}else if(D.isPoints)nt.setMode(w.POINTS);else if(D.isSprite)nt.setMode(w.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)zi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),nt.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(!De.get("WEBGL_multi_draw")){let{_multiDrawStarts:Pe,_multiDrawCounts:at,_multiDrawCount:Ye}=D,Bt=_e?ut.get(_e).bytesPerElement:1,gi=Re.get(B).currentProgram.getUniforms();for(let Ht=0;Ht<Ye;Ht++)gi.setValue(w,"_gl_DrawID",Ht),nt.render(Pe[Ht]/Bt,at[Ht])}else nt.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else if(D.isInstancedMesh)nt.renderInstances(Xe,lt,D.count);else if(F.isInstancedBufferGeometry){let Pe=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,at=Math.min(F.instanceCount,Pe);nt.renderInstances(Xe,lt,at)}else nt.render(Xe,lt)};function Oe(v,I,F){if(v.transparent===!0&&v.side===Nt&&v.forceSinglePass===!1)v.side=Vt,v.needsUpdate=!0,Ls(v,I,F),v.side=Wn,v.needsUpdate=!0,Ls(v,I,F),v.side=Nt;else Ls(v,I,F)}this.compile=function(v,I,F=null){if(F===null)F=v;if(f=V.get(F),f.init(I),A.push(f),F.traverseVisible(function(D){if(D.isLight&&D.layers.test(I.layers)){if(f.pushLight(D),D.castShadow)f.pushShadow(D)}}),v!==F)v.traverseVisible(function(D){if(D.isLight&&D.layers.test(I.layers)){if(f.pushLight(D),D.castShadow)f.pushShadow(D)}});f.setupLights();let B=new Set;return v.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let ie=D.material;if(ie)if(Array.isArray(ie))for(let fe=0;fe<ie.length;fe++){let Me=ie[fe];Oe(Me,F,D),B.add(Me)}else Oe(ie,F,D),B.add(ie)}),f=A.pop(),B},this.compileAsync=function(v,I,F=null){let B=this.compile(v,I,F);return new Promise((D)=>{function ie(){if(B.forEach(function(fe){if(Re.get(fe).currentProgram.isReady())B.delete(fe)}),B.size===0){D(v);return}setTimeout(ie,10)}if(De.get("KHR_parallel_shader_compile")!==null)ie();else setTimeout(ie,10)})};let tt=null;function Je(v){if(tt)tt(v)}function dn(){Yn.stop()}function un(){Yn.start()}let Yn=new vc;if(Yn.setAnimationLoop(Je),typeof self<"u")Yn.setContext(self);this.setAnimationLoop=function(v){tt=v,k.setAnimationLoop(v),v===null?Yn.stop():Yn.start()},k.addEventListener("sessionstart",dn),k.addEventListener("sessionend",un),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(v.matrixWorldAutoUpdate===!0)v.updateMatrixWorld();if(I.parent===null&&I.matrixWorldAutoUpdate===!0)I.updateMatrixWorld();if(k.enabled===!0&&k.isPresenting===!0){if(k.cameraAutoUpdate===!0)k.updateCamera(I);I=k.getCamera()}if(v.isScene===!0)v.onBeforeRender(b,v,I,P);if(f=V.get(v,A.length),f.init(I),A.push(f),ee.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),Ge.setFromProjectionMatrix(ee,mo,I.reversedDepth),N=this.localClippingEnabled,ve=ye.init(this.clippingPlanes,N),_=te.get(v,p.length),_.init(),p.push(_),k.enabled===!0&&k.isPresenting===!0){let ie=b.xr.getDepthSensingMesh();if(ie!==null)na(ie,I,-1/0,b.sortObjects)}if(na(v,I,0,b.sortObjects),_.finish(),b.sortObjects===!0)_.sort(R,Z);if(Ce=k.enabled===!1||k.isPresenting===!1||k.hasDepthSensing()===!1,Ce)we.addToRenderList(_,v);if(this.info.render.frame++,ve===!0)ye.beginShadows();let F=f.state.shadowsArray;if(ae.render(F,v,I),ve===!0)ye.endShadows();if(this.info.autoReset===!0)this.info.reset();let B=_.opaque,D=_.transmissive;if(f.setupLights(),I.isArrayCamera){let ie=I.cameras;if(D.length>0)for(let fe=0,Me=ie.length;fe<Me;fe++){let _e=ie[fe];xl(B,D,v,_e)}if(Ce)we.render(v);for(let fe=0,Me=ie.length;fe<Me;fe++){let _e=ie[fe];yl(_,v,_e,_e.viewport)}}else{if(D.length>0)xl(B,D,v,I);if(Ce)we.render(v);yl(_,v,I)}if(P!==null&&E===0)Le.updateMultisampleRenderTarget(P),Le.updateRenderTargetMipmap(P);if(v.isScene===!0)v.onAfterRender(b,v,I);if(Ee.resetDefaultState(),H=-1,M=null,A.pop(),A.length>0){if(f=A[A.length-1],ve===!0)ye.setGlobalState(b.clippingPlanes,f.state.camera)}else f=null;if(p.pop(),p.length>0)_=p[p.length-1];else _=null};function na(v,I,F,B){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)F=v.renderOrder;else if(v.isLOD){if(v.autoUpdate===!0)v.update(I)}else if(v.isLight){if(f.pushLight(v),v.castShadow)f.pushShadow(v)}else if(v.isSprite){if(!v.frustumCulled||Ge.intersectsSprite(v)){if(B)de.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ee);let fe=g.update(v),Me=v.material;if(Me.visible)_.push(v,fe,Me,F,de.z,null)}}else if(v.isMesh||v.isLine||v.isPoints){if(!v.frustumCulled||Ge.intersectsObject(v)){let fe=g.update(v),Me=v.material;if(B){if(v.boundingSphere!==void 0){if(v.boundingSphere===null)v.computeBoundingSphere();de.copy(v.boundingSphere.center)}else{if(fe.boundingSphere===null)fe.computeBoundingSphere();de.copy(fe.boundingSphere.center)}de.applyMatrix4(v.matrixWorld).applyMatrix4(ee)}if(Array.isArray(Me)){let _e=fe.groups;for(let Ue=0,Fe=_e.length;Ue<Fe;Ue++){let ke=_e[Ue],Xe=Me[ke.materialIndex];if(Xe&&Xe.visible)_.push(v,fe,Xe,F,de.z,ke)}}else if(Me.visible)_.push(v,fe,Me,F,de.z,null)}}}let ie=v.children;for(let fe=0,Me=ie.length;fe<Me;fe++)na(ie[fe],I,F,B)}function yl(v,I,F,B){let{opaque:D,transmissive:ie,transparent:fe}=v;if(f.setupLightsView(F),ve===!0)ye.setGlobalState(b.clippingPlanes,F);if(B)me.viewport(x.copy(B));if(D.length>0)zs(D,I,F);if(ie.length>0)zs(ie,I,F);if(fe.length>0)zs(fe,I,F);me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function xl(v,I,F,B){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;if(f.state.transmissionRenderTarget[B.id]===void 0)f.state.transmissionRenderTarget[B.id]=new Rn(1,1,{generateMipmaps:!0,type:De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float")?ps:jn,minFilter:Oi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace});let ie=f.state.transmissionRenderTarget[B.id],fe=B.viewport||x;ie.setSize(fe.z*b.transmissionResolutionScale,fe.w*b.transmissionResolutionScale);let Me=b.getRenderTarget(),_e=b.getActiveCubeFace(),Ue=b.getActiveMipmapLevel();if(b.setRenderTarget(ie),b.getClearColor(j),O=b.getClearAlpha(),O<1)b.setClearColor(16777215,0.5);if(b.clear(),Ce)we.render(F);let Fe=b.toneMapping;b.toneMapping=ln;let ke=B.viewport;if(B.viewport!==void 0)B.viewport=void 0;if(f.setupLightsView(B),ve===!0)ye.setGlobalState(b.clippingPlanes,B);if(zs(v,F,B),Le.updateMultisampleRenderTarget(ie),Le.updateRenderTargetMipmap(ie),De.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let $e=0,lt=I.length;$e<lt;$e++){let st=I[$e],{object:nt,geometry:Pe,material:at,group:Ye}=st;if(at.side===Nt&&nt.layers.test(B.layers)){let Bt=at.side;at.side=Vt,at.needsUpdate=!0,bl(nt,F,B,Pe,at,Ye),at.side=Bt,at.needsUpdate=!0,Xe=!0}}if(Xe===!0)Le.updateMultisampleRenderTarget(ie),Le.updateRenderTargetMipmap(ie)}if(b.setRenderTarget(Me,_e,Ue),b.setClearColor(j,O),ke!==void 0)B.viewport=ke;b.toneMapping=Fe}function zs(v,I,F){let B=I.isScene===!0?I.overrideMaterial:null;for(let D=0,ie=v.length;D<ie;D++){let fe=v[D],{object:Me,geometry:_e,group:Ue,material:Fe}=fe;if(Fe.allowOverride===!0&&B!==null)Fe=B;if(Me.layers.test(F.layers))bl(Me,I,F,_e,Fe,Ue)}}function bl(v,I,F,B,D,ie){if(v.onBeforeRender(b,I,F,B,D,ie),v.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),D.onBeforeRender(b,I,F,B,v,ie),D.transparent===!0&&D.side===Nt&&D.forceSinglePass===!1)D.side=Vt,D.needsUpdate=!0,b.renderBufferDirect(F,I,B,D,v,ie),D.side=Wn,D.needsUpdate=!0,b.renderBufferDirect(F,I,B,D,v,ie),D.side=Nt;else b.renderBufferDirect(F,I,B,D,v,ie);v.onAfterRender(b,I,F,B,D,ie)}function Ls(v,I,F){if(I.isScene!==!0)I=Ae;let B=Re.get(v),D=f.state.lights,ie=f.state.shadowsArray,fe=D.state.version,Me=U.getParameters(v,D.state,ie,I,F),_e=U.getProgramCacheKey(Me),Ue=B.programs;if(B.environment=v.isMeshStandardMaterial?I.environment:null,B.fog=I.fog,B.envMap=(v.isMeshStandardMaterial?yt:St).get(v.envMap||B.environment),B.envMapRotation=B.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,Ue===void 0)v.addEventListener("dispose",ne),Ue=new Map,B.programs=Ue;let Fe=Ue.get(_e);if(Fe!==void 0){if(B.currentProgram===Fe&&B.lightsStateVersion===fe)return Sl(v,Me),Fe}else Me.uniforms=U.getUniforms(v),v.onBeforeCompile(Me,b),Fe=U.acquireProgram(Me,_e),Ue.set(_e,Fe),B.uniforms=Me.uniforms;let ke=B.uniforms;if(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)ke.clippingPlanes=ye.uniform;if(Sl(v,Me),B.needsLights=_d(v),B.lightsStateVersion=fe,B.needsLights)ke.ambientLightColor.value=D.state.ambient,ke.lightProbe.value=D.state.probe,ke.directionalLights.value=D.state.directional,ke.directionalLightShadows.value=D.state.directionalShadow,ke.spotLights.value=D.state.spot,ke.spotLightShadows.value=D.state.spotShadow,ke.rectAreaLights.value=D.state.rectArea,ke.ltc_1.value=D.state.rectAreaLTC1,ke.ltc_2.value=D.state.rectAreaLTC2,ke.pointLights.value=D.state.point,ke.pointLightShadows.value=D.state.pointShadow,ke.hemisphereLights.value=D.state.hemi,ke.directionalShadowMap.value=D.state.directionalShadowMap,ke.directionalShadowMatrix.value=D.state.directionalShadowMatrix,ke.spotShadowMap.value=D.state.spotShadowMap,ke.spotLightMatrix.value=D.state.spotLightMatrix,ke.spotLightMap.value=D.state.spotLightMap,ke.pointShadowMap.value=D.state.pointShadowMap,ke.pointShadowMatrix.value=D.state.pointShadowMatrix;return B.currentProgram=Fe,B.uniformsList=null,Fe}function Ml(v){if(v.uniformsList===null){let I=v.currentProgram.getUniforms();v.uniformsList=Es.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function Sl(v,I){let F=Re.get(v);F.outputColorSpace=I.outputColorSpace,F.batching=I.batching,F.batchingColor=I.batchingColor,F.instancing=I.instancing,F.instancingColor=I.instancingColor,F.instancingMorph=I.instancingMorph,F.skinning=I.skinning,F.morphTargets=I.morphTargets,F.morphNormals=I.morphNormals,F.morphColors=I.morphColors,F.morphTargetsCount=I.morphTargetsCount,F.numClippingPlanes=I.numClippingPlanes,F.numIntersection=I.numClipIntersection,F.vertexAlphas=I.vertexAlphas,F.vertexTangents=I.vertexTangents,F.toneMapping=I.toneMapping}function gd(v,I,F,B,D){if(I.isScene!==!0)I=Ae;Le.resetTextureUnits();let ie=I.fog,fe=B.isMeshStandardMaterial?I.environment:null,Me=P===null?b.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:gs,_e=(B.isMeshStandardMaterial?yt:St).get(B.envMap||fe),Ue=B.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Fe=!!F.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),ke=!!F.morphAttributes.position,Xe=!!F.morphAttributes.normal,$e=!!F.morphAttributes.color,lt=ln;if(B.toneMapped){if(P===null||P.isXRRenderTarget===!0)lt=b.toneMapping}let st=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,nt=st!==void 0?st.length:0,Pe=Re.get(B),at=f.state.lights;if(ve===!0){if(N===!0||v!==M){let kt=v===M&&B.id===H;ye.setState(B,v,kt)}}let Ye=!1;if(B.version===Pe.__version){if(Pe.needsLights&&Pe.lightsStateVersion!==at.state.version)Ye=!0;else if(Pe.outputColorSpace!==Me)Ye=!0;else if(D.isBatchedMesh&&Pe.batching===!1)Ye=!0;else if(!D.isBatchedMesh&&Pe.batching===!0)Ye=!0;else if(D.isBatchedMesh&&Pe.batchingColor===!0&&D.colorTexture===null)Ye=!0;else if(D.isBatchedMesh&&Pe.batchingColor===!1&&D.colorTexture!==null)Ye=!0;else if(D.isInstancedMesh&&Pe.instancing===!1)Ye=!0;else if(!D.isInstancedMesh&&Pe.instancing===!0)Ye=!0;else if(D.isSkinnedMesh&&Pe.skinning===!1)Ye=!0;else if(!D.isSkinnedMesh&&Pe.skinning===!0)Ye=!0;else if(D.isInstancedMesh&&Pe.instancingColor===!0&&D.instanceColor===null)Ye=!0;else if(D.isInstancedMesh&&Pe.instancingColor===!1&&D.instanceColor!==null)Ye=!0;else if(D.isInstancedMesh&&Pe.instancingMorph===!0&&D.morphTexture===null)Ye=!0;else if(D.isInstancedMesh&&Pe.instancingMorph===!1&&D.morphTexture!==null)Ye=!0;else if(Pe.envMap!==_e)Ye=!0;else if(B.fog===!0&&Pe.fog!==ie)Ye=!0;else if(Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ye.numPlanes||Pe.numIntersection!==ye.numIntersection))Ye=!0;else if(Pe.vertexAlphas!==Ue)Ye=!0;else if(Pe.vertexTangents!==Fe)Ye=!0;else if(Pe.morphTargets!==ke)Ye=!0;else if(Pe.morphNormals!==Xe)Ye=!0;else if(Pe.morphColors!==$e)Ye=!0;else if(Pe.toneMapping!==lt)Ye=!0;else if(Pe.morphTargetsCount!==nt)Ye=!0}else Ye=!0,Pe.__version=B.version;let Bt=Pe.currentProgram;if(Ye===!0)Bt=Ls(B,I,D);let gi=!1,Ht=!1,ts=!1,ot=Bt.getUniforms(),Yt=Pe.uniforms;if(me.useProgram(Bt.program))gi=!0,Ht=!0,ts=!0;if(B.id!==H)H=B.id,Ht=!0;if(gi||M!==v){if(me.buffers.depth.getReversed()&&v.reversedDepth!==!0)v._reversedDepth=!0,v.updateProjectionMatrix();ot.setValue(w,"projectionMatrix",v.projectionMatrix),ot.setValue(w,"viewMatrix",v.matrixWorldInverse);let Ut=ot.map.cameraPosition;if(Ut!==void 0)Ut.setValue(w,Y.setFromMatrixPosition(v.matrixWorld));if(ze.logarithmicDepthBuffer)ot.setValue(w,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2));if(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)ot.setValue(w,"isOrthographic",v.isOrthographicCamera===!0);if(M!==v)M=v,Ht=!0,ts=!0}if(D.isSkinnedMesh){ot.setOptional(w,D,"bindMatrix"),ot.setOptional(w,D,"bindMatrixInverse");let kt=D.skeleton;if(kt){if(kt.boneTexture===null)kt.computeBoneTexture();ot.setValue(w,"boneTexture",kt.boneTexture,Le)}}if(D.isBatchedMesh){if(ot.setOptional(w,D,"batchingTexture"),ot.setValue(w,"batchingTexture",D._matricesTexture,Le),ot.setOptional(w,D,"batchingIdTexture"),ot.setValue(w,"batchingIdTexture",D._indirectTexture,Le),ot.setOptional(w,D,"batchingColorTexture"),D._colorsTexture!==null)ot.setValue(w,"batchingColorTexture",D._colorsTexture,Le)}let Kt=F.morphAttributes;if(Kt.position!==void 0||Kt.normal!==void 0||Kt.color!==void 0)Ne.update(D,F,Bt);if(Ht||Pe.receiveShadow!==D.receiveShadow)Pe.receiveShadow=D.receiveShadow,ot.setValue(w,"receiveShadow",D.receiveShadow);if(B.isMeshGouraudMaterial&&B.envMap!==null)Yt.envMap.value=_e,Yt.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1;if(B.isMeshStandardMaterial&&B.envMap===null&&I.environment!==null)Yt.envMapIntensity.value=I.environmentIntensity;if(Ht){if(ot.setValue(w,"toneMappingExposure",b.toneMappingExposure),Pe.needsLights)vd(Yt,ts);if(ie&&B.fog===!0)q.refreshFogUniforms(Yt,ie);q.refreshMaterialUniforms(Yt,B,Q,W,f.state.transmissionRenderTarget[v.id]),Es.upload(w,Ml(Pe),Yt,Le)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0)Es.upload(w,Ml(Pe),Yt,Le),B.uniformsNeedUpdate=!1;if(B.isSpriteMaterial)ot.setValue(w,"center",D.center);if(ot.setValue(w,"modelViewMatrix",D.modelViewMatrix),ot.setValue(w,"normalMatrix",D.normalMatrix),ot.setValue(w,"modelMatrix",D.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let kt=B.uniformsGroups;for(let Ut=0,ia=kt.length;Ut<ia;Ut++){let Kn=kt[Ut];ge.update(Kn,Bt),ge.bind(Kn,Bt)}}return Bt}function vd(v,I){v.ambientLightColor.needsUpdate=I,v.lightProbe.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function _d(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(v,I,F){let B=Re.get(v);if(B.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1)B.__useRenderToTexture=!1;Re.get(v.texture).__webglTexture=I,Re.get(v.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:F,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){let F=Re.get(v);F.__webglFramebuffer=I,F.__useDefaultFramebuffer=I===void 0};let yd=w.createFramebuffer();this.setRenderTarget=function(v,I=0,F=0){P=v,L=I,E=F;let B=!0,D=null,ie=!1,fe=!1;if(v){let _e=Re.get(v);if(_e.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(w.FRAMEBUFFER,null),B=!1;else if(_e.__webglFramebuffer===void 0)Le.setupRenderTarget(v);else if(_e.__hasExternalTextures)Le.rebindTextures(v,Re.get(v.texture).__webglTexture,Re.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let ke=v.depthTexture;if(_e.__boundDepthTexture!==ke){if(ke!==null&&Re.has(ke)&&(v.width!==ke.image.width||v.height!==ke.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(v)}}let Ue=v.texture;if(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)fe=!0;let Fe=Re.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget){if(Array.isArray(Fe[I]))D=Fe[I][F];else D=Fe[I];ie=!0}else if(v.samples>0&&Le.useMultisampledRTT(v)===!1)D=Re.get(v).__webglMultisampledFramebuffer;else if(Array.isArray(Fe))D=Fe[F];else D=Fe;x.copy(v.viewport),C.copy(v.scissor),G=v.scissorTest}else x.copy(X).multiplyScalar(Q).floor(),C.copy(re).multiplyScalar(Q).floor(),G=he;if(F!==0)D=yd;if(me.bindFramebuffer(w.FRAMEBUFFER,D)&&B)me.drawBuffers(v,D);if(me.viewport(x),me.scissor(C),me.setScissorTest(G),ie){let _e=Re.get(v.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+I,_e.__webglTexture,F)}else if(fe){let _e=I;for(let Ue=0;Ue<v.textures.length;Ue++){let Fe=Re.get(v.textures[Ue]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+Ue,Fe.__webglTexture,F,_e)}}else if(v!==null&&F!==0){let _e=Re.get(v.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,_e.__webglTexture,F)}H=-1},this.readRenderTargetPixels=function(v,I,F,B,D,ie,fe,Me=0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Re.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&fe!==void 0)_e=_e[fe];if(_e){me.bindFramebuffer(w.FRAMEBUFFER,_e);try{let Ue=v.textures[Me],{format:Fe,type:ke}=Ue;if(!ze.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ze.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(I>=0&&I<=v.width-B&&(F>=0&&F<=v.height-D)){if(v.textures.length>1)w.readBuffer(w.COLOR_ATTACHMENT0+Me);w.readPixels(I,F,B,D,Te.convert(Fe),Te.convert(ke),ie)}}finally{let Ue=P!==null?Re.get(P).__webglFramebuffer:null;me.bindFramebuffer(w.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(v,I,F,B,D,ie,fe,Me=0){if(!(v&&v.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Re.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&fe!==void 0)_e=_e[fe];if(_e)if(I>=0&&I<=v.width-B&&(F>=0&&F<=v.height-D)){me.bindFramebuffer(w.FRAMEBUFFER,_e);let Ue=v.textures[Me],{format:Fe,type:ke}=Ue;if(!ze.textureFormatReadable(Fe))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ze.textureTypeReadable(ke))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=w.createBuffer();if(w.bindBuffer(w.PIXEL_PACK_BUFFER,Xe),w.bufferData(w.PIXEL_PACK_BUFFER,ie.byteLength,w.STREAM_READ),v.textures.length>1)w.readBuffer(w.COLOR_ATTACHMENT0+Me);w.readPixels(I,F,B,D,Te.convert(Fe),Te.convert(ke),0);let $e=P!==null?Re.get(P).__webglFramebuffer:null;me.bindFramebuffer(w.FRAMEBUFFER,$e);let lt=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await Wh(w,lt,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Xe),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,ie),w.deleteBuffer(Xe),w.deleteSync(lt),ie}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,F=0){let B=Math.pow(2,-F),D=Math.floor(v.image.width*B),ie=Math.floor(v.image.height*B),fe=I!==null?I.x:0,Me=I!==null?I.y:0;Le.setTexture2D(v,0),w.copyTexSubImage2D(w.TEXTURE_2D,F,0,0,fe,Me,D,ie),me.unbindTexture()};let xd=w.createFramebuffer(),bd=w.createFramebuffer();if(this.copyTextureToTexture=function(v,I,F=null,B=null,D=0,ie=null){if(ie===null)if(D!==0)zi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=D,D=0;else ie=0;let fe,Me,_e,Ue,Fe,ke,Xe,$e,lt,st=v.isCompressedTexture?v.mipmaps[ie]:v.image;if(F!==null)fe=F.max.x-F.min.x,Me=F.max.y-F.min.y,_e=F.isBox3?F.max.z-F.min.z:1,Ue=F.min.x,Fe=F.min.y,ke=F.isBox3?F.min.z:0;else{let Kt=Math.pow(2,-D);if(fe=Math.floor(st.width*Kt),Me=Math.floor(st.height*Kt),v.isDataArrayTexture)_e=st.depth;else if(v.isData3DTexture)_e=Math.floor(st.depth*Kt);else _e=1;Ue=0,Fe=0,ke=0}if(B!==null)Xe=B.x,$e=B.y,lt=B.z;else Xe=0,$e=0,lt=0;let nt=Te.convert(I.format),Pe=Te.convert(I.type),at;if(I.isData3DTexture)Le.setTexture3D(I,0),at=w.TEXTURE_3D;else if(I.isDataArrayTexture||I.isCompressedArrayTexture)Le.setTexture2DArray(I,0),at=w.TEXTURE_2D_ARRAY;else Le.setTexture2D(I,0),at=w.TEXTURE_2D;w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,I.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,I.unpackAlignment);let Ye=w.getParameter(w.UNPACK_ROW_LENGTH),Bt=w.getParameter(w.UNPACK_IMAGE_HEIGHT),gi=w.getParameter(w.UNPACK_SKIP_PIXELS),Ht=w.getParameter(w.UNPACK_SKIP_ROWS),ts=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,st.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,st.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Ue),w.pixelStorei(w.UNPACK_SKIP_ROWS,Fe),w.pixelStorei(w.UNPACK_SKIP_IMAGES,ke);let ot=v.isDataArrayTexture||v.isData3DTexture,Yt=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){let Kt=Re.get(v),kt=Re.get(I),Ut=Re.get(Kt.__renderTarget),ia=Re.get(kt.__renderTarget);me.bindFramebuffer(w.READ_FRAMEBUFFER,Ut.__webglFramebuffer),me.bindFramebuffer(w.DRAW_FRAMEBUFFER,ia.__webglFramebuffer);for(let Kn=0;Kn<_e;Kn++){if(ot)w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Re.get(v).__webglTexture,D,ke+Kn),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Re.get(I).__webglTexture,ie,lt+Kn);w.blitFramebuffer(Ue,Fe,fe,Me,Xe,$e,fe,Me,w.DEPTH_BUFFER_BIT,w.NEAREST)}me.bindFramebuffer(w.READ_FRAMEBUFFER,null),me.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(D!==0||v.isRenderTargetTexture||Re.has(v)){let Kt=Re.get(v),kt=Re.get(I);me.bindFramebuffer(w.READ_FRAMEBUFFER,xd),me.bindFramebuffer(w.DRAW_FRAMEBUFFER,bd);for(let Ut=0;Ut<_e;Ut++){if(ot)w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Kt.__webglTexture,D,ke+Ut);else w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Kt.__webglTexture,D);if(Yt)w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,kt.__webglTexture,ie,lt+Ut);else w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,kt.__webglTexture,ie);if(D!==0)w.blitFramebuffer(Ue,Fe,fe,Me,Xe,$e,fe,Me,w.COLOR_BUFFER_BIT,w.NEAREST);else if(Yt)w.copyTexSubImage3D(at,ie,Xe,$e,lt+Ut,Ue,Fe,fe,Me);else w.copyTexSubImage2D(at,ie,Xe,$e,Ue,Fe,fe,Me)}me.bindFramebuffer(w.READ_FRAMEBUFFER,null),me.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(Yt)if(v.isDataTexture||v.isData3DTexture)w.texSubImage3D(at,ie,Xe,$e,lt,fe,Me,_e,nt,Pe,st.data);else if(I.isCompressedArrayTexture)w.compressedTexSubImage3D(at,ie,Xe,$e,lt,fe,Me,_e,nt,st.data);else w.texSubImage3D(at,ie,Xe,$e,lt,fe,Me,_e,nt,Pe,st);else if(v.isDataTexture)w.texSubImage2D(w.TEXTURE_2D,ie,Xe,$e,fe,Me,nt,Pe,st.data);else if(v.isCompressedTexture)w.compressedTexSubImage2D(w.TEXTURE_2D,ie,Xe,$e,st.width,st.height,nt,st.data);else w.texSubImage2D(w.TEXTURE_2D,ie,Xe,$e,fe,Me,nt,Pe,st);if(w.pixelStorei(w.UNPACK_ROW_LENGTH,Ye),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Bt),w.pixelStorei(w.UNPACK_SKIP_PIXELS,gi),w.pixelStorei(w.UNPACK_SKIP_ROWS,Ht),w.pixelStorei(w.UNPACK_SKIP_IMAGES,ts),ie===0&&I.generateMipmaps)w.generateMipmap(at);me.unbindTexture()},this.initRenderTarget=function(v){if(Re.get(v).__webglFramebuffer===void 0)Le.setupRenderTarget(v)},this.initTexture=function(v){if(v.isCubeTexture)Le.setTextureCube(v,0);else if(v.isData3DTexture)Le.setTexture3D(v,0);else if(v.isDataArrayTexture||v.isCompressedArrayTexture)Le.setTexture2DArray(v,0);else Le.setTexture2D(v,0);me.unbindTexture()},this.resetState=function(){L=0,E=0,P=null,me.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mo}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}}var kc={type:"change"},$o={type:"start"},Pc={type:"end"},Or=new Wi,Cc=new an,Vg=Math.cos(70*vo.DEG2RAD),_t=new z,Ft=2*Math.PI,Qe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Jo=0.000001;class Qo extends zr{constructor(e,t=null){super(e,t);if(this.state=Qe.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Hn.ROTATE,MIDDLE:Hn.DOLLY,RIGHT:Hn.PAN},this.touches={ONE:Gn.ROTATE,TWO:Gn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new hn,this._lastTargetPosition=new z,this._quat=new hn().setFromUnitVectors(e.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ws,this._sphericalDelta=new ws,this._scale=1,this._panOffset=new z,this._rotateStart=new Be,this._rotateEnd=new Be,this._rotateDelta=new Be,this._panStart=new Be,this._panEnd=new Be,this._panDelta=new Be,this._dollyStart=new Be,this._dollyEnd=new Be,this._dollyDelta=new Be,this._dollyDirection=new z,this._mouse=new Be,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Xg.bind(this),this._onPointerDown=jg.bind(this),this._onPointerUp=Zg.bind(this),this._onContextMenu=ev.bind(this),this._onMouseWheel=Kg.bind(this),this._onKeyDown=Jg.bind(this),this._onTouchStart=$g.bind(this),this._onTouchMove=Qg.bind(this),this._onMouseDown=qg.bind(this),this._onMouseMove=Yg.bind(this),this._interceptControlDown=tv.bind(this),this._interceptControlUp=nv.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(kc),this.update(),this.state=Qe.NONE}update(e=null){let t=this.object.position;if(_t.copy(t).sub(this.target),_t.applyQuaternion(this._quat),this._spherical.setFromVector3(_t),this.autoRotate&&this.state===Qe.NONE)this._rotateLeft(this._getAutoRotationAngle(e));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;if(isFinite(n)&&isFinite(i)){if(n<-Math.PI)n+=Ft;else if(n>Math.PI)n-=Ft;if(i<-Math.PI)i+=Ft;else if(i>Math.PI)i-=Ft;if(n<=i)this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(_t.setFromSpherical(this._spherical),_t.applyQuaternion(this._quatInverse),t.copy(this.target).add(_t),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let a=_t.length();r=this._clampDistance(a*this._scale);let o=a-r;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),s=!!o}else if(this.object.isOrthographicCamera){let a=new z(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=o!==this.object.zoom;let l=new z(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),r=_t.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(r!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position);else if(Or.origin.copy(this.object.position),Or.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Or.direction))<Vg)this.object.lookAt(this.target);else Cc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Or.intersectPlane(Cc,this.target)}else if(this.object.isOrthographicCamera){let r=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom)this.object.updateProjectionMatrix(),s=!0}if(this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Jo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Jo||this._lastTargetPosition.distanceToSquared(this.target)>Jo)return this.dispatchEvent(kc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(e){if(e!==null)return Ft/60*this.autoRotateSpeed*e;else return Ft/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*0.01);return Math.pow(0.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){_t.setFromMatrixColumn(t,0),_t.multiplyScalar(-e),this._panOffset.add(_t)}_panUp(e,t){if(this.screenSpacePanning===!0)_t.setFromMatrixColumn(t,1);else _t.setFromMatrixColumn(t,0),_t.crossVectors(this.object.up,_t);_t.multiplyScalar(e),this._panOffset.add(_t)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;_t.copy(i).sub(this.target);let s=_t.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,s=t-n.top,{width:r,height:a}=n;this._mouse.x=i/r*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ft*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ft*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){if(this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){if(this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0)this._dollyIn(this._getZoomScale(e.deltaY));else if(e.deltaY>0)this._dollyOut(this._getZoomScale(e.deltaY));this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(Ft*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);t=!0;break;case this.keys.BOTTOM:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(-Ft*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);t=!0;break;case this.keys.LEFT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(Ft*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);t=!0;break;case this.keys.RIGHT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(-Ft*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);t=!0;break}if(t)e.preventDefault(),this.update()}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enablePan)this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enableRotate)this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=0.5*(e.pageX+n.x),s=0.5*(e.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ft*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ft*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*0.5,a=(e.pageY+t.y)*0.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enablePan)this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enableRotate)this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];if(t===void 0)t=new Be,this._pointerPositions[e.pointerId]=t;t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}if(e.ctrlKey&&!this._controlActive)n.deltaY*=10;return n}}function jg(e){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(e))return;if(this._addPointer(e),e.pointerType==="touch")this._onTouchStart(e);else this._onMouseDown(e)}function Xg(e){if(this.enabled===!1)return;if(e.pointerType==="touch")this._onTouchMove(e);else this._onMouseMove(e)}function Zg(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Pc),this.state=Qe.NONE;break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function qg(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Hn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=Qe.DOLLY;break;case Hn.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Qe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Qe.ROTATE}break;case Hn.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Qe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Qe.PAN}break;default:this.state=Qe.NONE}if(this.state!==Qe.NONE)this.dispatchEvent($o)}function Yg(e){switch(this.state){case Qe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case Qe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case Qe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function Kg(e){if(this.enabled===!1||this.enableZoom===!1||this.state!==Qe.NONE)return;e.preventDefault(),this.dispatchEvent($o),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Pc)}function Jg(e){if(this.enabled===!1)return;this._handleKeyDown(e)}function $g(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case Gn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=Qe.TOUCH_ROTATE;break;case Gn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=Qe.TOUCH_PAN;break;default:this.state=Qe.NONE}break;case 2:switch(this.touches.TWO){case Gn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=Qe.TOUCH_DOLLY_PAN;break;case Gn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=Qe.TOUCH_DOLLY_ROTATE;break;default:this.state=Qe.NONE}break;default:this.state=Qe.NONE}if(this.state!==Qe.NONE)this.dispatchEvent($o)}function Qg(e){switch(this._trackPointer(e),this.state){case Qe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case Qe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case Qe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case Qe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=Qe.NONE}}function ev(e){if(this.enabled===!1)return;e.preventDefault()}function tv(e){if(e.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function nv(e){if(e.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function Dc(e,t,n){let i=e.length,s=new Uint32Array(2*i),r=new Float32Array(6*i),a=[];return e.forEach(([o,l,h],c)=>{let d=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let u=o;u<o+l;u++)for(let m=0,y=3*(n?n[u]:u);m<3;m++){let _=t[y+m];if(_<d[m])d[m]=_;if(_>d[m+3])d[m+3]=_}s[2*c]=o,s[2*c+1]=l,r.set(d,6*c),a.push(h)}),{n:i,at:s,box:r,id:a}}var el=new rt,Ic=new Be,di=new Dr,Cn=new z,Rt=new z,Br=new z;function iv(e,t,n){let i=0,s=n;for(let r=0;r<3;r++){let a=r?r===1?Cn.y:Cn.z:Cn.x,o=r?r===1?Rt.y:Rt.z:Rt.x,l=e[6*t+r]-0.000001,h=e[6*t+r+3]+0.000001;if(Math.abs(o)<0.000000000001){if(a<l||a>h)return 1/0;continue}let c=(l-a)/o,d=(h-a)/o;if(c<d){if(c>i)i=c;if(d<s)s=d}else{if(d>i)i=d;if(c<s)s=c}if(i>s)return 1/0}return i}function Hr(e,t,n,i,s){let r=e[t],a=e[t+1],o=e[t+2],l=e[n]-r,h=e[n+1]-a,c=e[n+2]-o,d=e[i]-r,u=e[i+1]-a,m=e[i+2]-o,y=Rt.y*m-Rt.z*u,_=Rt.z*d-Rt.x*m,f=Rt.x*u-Rt.y*d,p=l*y+h*_+c*f;if(s?Math.abs(p)<0.00000000000000000001:p<0.00000000000000000001)return 1/0;let A=Cn.x-r,b=Cn.y-a,T=Cn.z-o,L=(A*y+b*_+T*f)/p;if(L<0||L>1)return 1/0;let E=b*c-T*h,P=T*l-A*c,H=A*h-b*l,M=(Rt.x*E+Rt.y*P+Rt.z*H)/p;if(M<0||L+M>1)return 1/0;return(d*E+u*P+m*H)/p}function zc({ren:e,cam:t,orb:n,roots:i,seen:s=()=>!0,front:r=()=>null,text:a,wide:o=()=>!1,redraw:l,tip:h}){let c=e.domElement,d=new Map,u=new Map,m=new Map,y=null,_=0,f=0,p=0,A=0,b=null,T=!1,L=null,E=(R)=>{for(let Z=R;Z;Z=Z.parent)if(!Z.visible)return!1;return!0},P=()=>L||=i.flatMap((R)=>{let Z=[];return R.traverse((X)=>{if(X.isMesh&&!X.userData.over&&!X.userData.mute)Z.push(X)}),Z});function H(R,Z){t.updateMatrixWorld();for(let N of i)N.updateMatrixWorld();let X=c.getBoundingClientRect();Ic.set((R-X.left)/X.width*2-1,1-(Z-X.top)/X.height*2),di.setFromCamera(Ic,t);let re=1/0,he=null;for(let N of P()){if(N.material.transparent||!E(N))continue;let ee=N.geometry,Y=ee.attributes.position.array,de=N.userData.parts,Ae=N.material.side===Nt;el.copy(N.matrixWorld).invert(),Cn.copy(di.ray.origin).applyMatrix4(el);{let oe=el.elements,w=di.ray.direction;Rt.set(oe[0]*w.x+oe[4]*w.y+oe[8]*w.z,oe[1]*w.x+oe[5]*w.y+oe[9]*w.z,oe[2]*w.x+oe[6]*w.y+oe[10]*w.z)}let Ce=(oe,w)=>{if(oe>t.near&&oe<re&&s(N,Br.copy(di.ray.direction).multiplyScalar(oe).add(di.ray.origin)))re=oe,he={m:N,who:w}};if(de){let oe=ee.index?.array;for(let w=0;w<de.n;w++)if(iv(de.box,w,re)<re)for(let be=de.at[2*w],De=be+de.at[2*w+1];be<De;be+=3)Ce(oe?Hr(Y,3*oe[be],3*oe[be+1],3*oe[be+2],Ae):Hr(Y,3*be,3*be+3,3*be+6,Ae),de.id[w])}else{if(!ee.boundingSphere)ee.computeBoundingSphere();let oe=ee.boundingSphere,w=Br.copy(oe.center).sub(Cn).dot(Rt)/Rt.lengthSq();if(Br.copy(Rt).multiplyScalar(w).add(Cn).distanceToSquared(oe.center)>oe.radius**2)continue;let be=ee.index?.array,De=ee.drawRange,ze=Math.min(be?be.length:Y.length/3,De.start+De.count);for(let me=De.start;me+2<ze;me+=3)Ce(be?Hr(Y,3*be[me],3*be[me+1],3*be[me+2],Ae):Hr(Y,3*me,3*me+3,3*me+6,Ae),null)}}if(!he)return null;let Ge=he.who??M(he.m),ve=r(Ge,Br.copy(di.ray.direction).multiplyScalar(re).add(di.ray.origin),t.position);return ve?{m:he.m,who:ve,id:ve}:{...he,id:Ge}}let M=(R)=>R.userData.help||R.userData.layer;function x(R,Z){let X=new Qt;for(let N in R.geometry.attributes)if(N==="position")X.setAttribute(N,R.geometry.attributes[N]);if(X.setIndex(R.geometry.index),!Z)X.setDrawRange(R.geometry.drawRange.start,R.geometry.drawRange.count);X.boundingSphere=R.geometry.boundingSphere||(R.geometry.computeBoundingSphere(),R.geometry.boundingSphere);let re=R.material.clippingPlanes||null,he=R.material.side,Ge=he+"|"+(re?re.length:0);if(!d.has(Ge))d.set(Ge,new Vi({color:16757575,transparent:!0,opacity:0.3,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4,clippingPlanes:re,side:he,toneMapped:!1}));for(let[N,ee]of Z||[])X.addGroup(N,ee,0);let ve=new Dt(X,Z?[d.get(Ge)]:d.get(Ge));if(ve.userData.over=!0,ve.renderOrder=5,ve.visible=!1,ve.frustumCulled=R.frustumCulled,R.parent.add(ve),!R.matrixAutoUpdate)ve.matrixAutoUpdate=!1,ve.matrix.copy(R.matrix);else ve.position.copy(R.position),ve.quaternion.copy(R.quaternion),ve.scale.copy(R.scale);return ve}function C(R){if(o(R.id))return[];let Z=R.who===null?R.m.uuid:R.id;if(m.has(Z))return m.get(Z);let X=[];if(R.who===null)X.push(x(R.m,null));else for(let re of P()){let he=re.userData.parts,Ge=[];if(!he)continue;for(let ve=0;ve<he.n;ve++)if(he.id[ve]===R.id){let N=he.at[2*ve],ee=he.at[2*ve+1],Y=Ge.at(-1);if(Y&&Y[0]+Y[1]===N)Y[1]+=ee;else Ge.push([N,ee])}if(Ge.length)X.push(x(re,Ge))}return m.set(Z,X),X}function G(R,Z,X){let{offsetWidth:re,offsetHeight:he}=h,ve=c.getBoundingClientRect(),N=Math.min(innerWidth,Math.max(ve.right,re+16))-8,ee=innerHeight-8,Y=X?R-re/2:R+16,de=X?Z-he-22:Z+20;if(Y+re>N&&!X)Y=R-re-12;if(Y=Math.max(8,Math.min(Y,N-re)),de+he>ee)de=Z-he-14;if(de<8)de=Math.min(Z+22,ee-he);h.style.transform=`translate(${Math.round(Y)}px,${Math.round(de)}px)`}function j(R){h.replaceChildren();let Z=document.createElement("b");Z.textContent=R[0],h.append(Z);for(let[X,re]of[[1,"veta"],[2,"jistota"]])if(R[X]){let he=document.createElement("span");he.className=re,he.textContent=R[X],h.append(he)}h.hidden=!1}function O(){if(clearTimeout(_),h.dataset.kind)delete h.dataset.kind,h.hidden=!0;if(y){for(let R of y.l)R.visible=!1;y=null,l()}}function K(R,Z,X){let re=performance.now(),he=H(R,Z),Ge=he&&a(he.id);if(A=performance.now(),Q.ms=A-re,!Ge)return O();let ve=he.who===null?he.m.uuid:he.id;if(y?.own!==ve){O();let N=C(he);for(let ee of N)ee.visible=!0;y={own:ve,l:N,id:he.id},j(Ge),h.dataset.kind="cast",l()}G(R,Z,X)}c.addEventListener("pointermove",(R)=>{if(R.pointerType==="touch"||T||R.buttons)return;f=R.clientX,p=R.clientY,clearTimeout(_),_=setTimeout(K,y?Math.max(0,50-(performance.now()-A)):160,f,p)}),c.addEventListener("pointerleave",O),c.addEventListener("wheel",O,{passive:!0}),c.addEventListener("pointerdown",(R)=>{b=[R.clientX,R.clientY,R.pointerType],clearTimeout(_)}),n.addEventListener("start",()=>T=!0),n.addEventListener("end",()=>T=!1),n.addEventListener("change",()=>{if(T)O()}),c.addEventListener("click",(R)=>{if(!b||Math.hypot(R.clientX-b[0],R.clientY-b[1])>6)return;let Z=b[2]!=="mouse";if(K(R.clientX,R.clientY,Z),Z&&y)_=setTimeout(O,9000)}),addEventListener("keydown",(R)=>{if(R.key==="Escape")O()}),addEventListener("blur",O),addEventListener("pointerdown",(R)=>{if(R.target!==c)O()},!0);function W(R){let Z=()=>{O(),j([R.getAttribute("aria-label")]),h.dataset.kind="tlacitko";let X=R.getBoundingClientRect(),{offsetWidth:re,offsetHeight:he}=h;h.style.transform=`translate(${Math.round(Math.min(Math.max(8,X.left+X.width/2-re/2),innerWidth-re-8))}px,${Math.round(X.bottom+he+14>innerHeight?X.top-he-8:X.bottom+8)}px)`};R.addEventListener("pointerenter",(X)=>{if(X.pointerType==="mouse"&&!R.disabled)clearTimeout(_),_=setTimeout(Z,350)}),R.addEventListener("focus",()=>{if(R.matches(":focus-visible"))Z()});for(let X of["pointerleave","blur","click"])R.addEventListener(X,O)}let Q={pick:H,show:K,hide:O,button:W,ms:0,roots(R){if(O(),i=R,L=null,!u.has(R[0]))u.set(R[0],new Map);m=u.get(R[0])},get id(){return y?.id??null},get count(){return P().length}};return Q}var Lc={title:["Barokní orloj v olomoucké radnici","The Baroque clock of the Olomouc town hall","Die barocke Uhr am Olmützer Rathaus"],back:["Všechny podoby orloje","All versions of the clock","Alle Fassungen der Uhr"],name1747:["Tereziánský orloj, 1747","The clock under Maria Theresa, 1747","Die Uhr unter Maria Theresia, 1747"],name1811:["Briegelův orloj, 1811","Briegel’s clock, 1811","Briegels Uhr, 1811"],over:["Orloj v olomoucké radnici","The clock of the Olomouc town hall","Die Uhr am Olmützer Rathaus"],states:["Podoba orloje","State of the clock","Zustand der Uhr"],loading:["Načítám model…","Loading the model…","Modell wird geladen…"],failed:["Model se nepodařilo načíst. Zkuste stránku obnovit.","The model could not be loaded. Please reload the page.","Das Modell konnte nicht geladen werden. Bitte die Seite neu laden."],ruler:["Vládce dne","Ruler of the day","Tagesregent"],sunin:["Slunce ve znamení","Sun in the sign of","Sonne im Zeichen"],age:["Stáří Měsíce","Age of the Moon","Mondalter"],controls:["Ovládání","Controls","Steuerung"],close:["Zavřít ovládání","Close the controls","Steuerung schließen"],parts:["Části ovládání","Parts of the controls","Teile der Steuerung"],theme:["Světlý nebo tmavý vzhled","Light or dark appearance","Helles oder dunkles Aussehen"],full:["Celá obrazovka","Full screen","Vollbild"],help:["Nápověda","Help","Hilfe"],tour:["Prohlídka","Tour","Rundgang"],stops:["Zastávky prohlídky","Stops of the tour","Stationen des Rundgangs"],prev:["Předchozí zastávka","Previous stop","Vorige Station"],next:["Další zastávka","Next stop","Nächste Station"],nth:["Zastávka {0} z {1}","Stop {0} of {1}","Station {0} von {1}"],pause:["Pozastavit","Pause","Anhalten"],start:["Spustit","Start","Starten"],speed:["Rychlost času","Speed of time","Geschwindigkeit der Zeit"],perday:["den/s","day/s","Tag/s"],note:["Polohy ručiček jsou dnešní výpočet, ne doklad o chodu původního stroje.","The positions of the hands are computed today; they are no evidence of how the original movement ran.","Die Stellungen der Zeiger sind heute berechnet und kein Beleg für den Gang des ursprünglichen Werks."],tabTime:["Čas","Time","Zeit"],tabModel:["O modelu","About the model","Zum Modell"],when:["Datum a hodina","Date and hour","Datum und Stunde"],date:["Datum","Date","Datum"],hour:["Sluneční čas","Solar time","Sonnenzeit"],m30:["−30 dnů","−30 days","−30 Tage"],m1:["−1 den","−1 day","−1 Tag"],p1:["+1 den","+1 day","+1 Tag"],p30:["+30 dnů","+30 days","+30 Tage"],today:["Dnešní den a hodina","Today and now","Heute und jetzt"],own1747:["26. srpen 1747","26 August 1747","26. August 1747"],own1811:["30. červenec 1811","30 July 1811","30. Juli 1811"],solar:["Hodiny ukazují pravý sluneční čas v Olomouci: ve dvanáct je Slunce nejvýš. Od dnešních hodinek se liší až o půl hodiny, v létě o další hodinu.","The dials show the true solar time of Olomouc: at twelve the Sun is highest. It differs from the watch by up to half an hour, in summer by one hour more.","Die Zifferblätter zeigen die wahre Sonnenzeit von Olmütz: Um zwölf steht die Sonne am höchsten. Sie weicht von der heutigen Uhr um bis zu einer halben Stunde ab, im Sommer um eine weitere Stunde."],shows:["Co orloj právě ukazuje","What the clock shows now","Was die Uhr gerade zeigt"],rHour:["Hodina na astrolábu","Hour on the astrolabe","Stunde am Astrolabium"],rThird1747:["Naposledy odbilo","Last struck","Zuletzt geschlagen"],rThird1811:["Sekundy","Seconds","Sekunden"],rDay:["Den v kalendáři","Day in the calendar","Tag im Kalender"],rMoon:["Fáze Měsíce","Phase of the Moon","Mondphase"],whatis:["Co model ukazuje","What the model shows","Was das Modell zeigt"],moves:["Co se hýbe a co ne","What moves and what does not","Was sich bewegt und was nicht"],moves1:["Ručky, měsíční koule, síť hvězd, kalendář, kotouč vládců dnů a Měsíc v okně se otáčejí tak, jak to popisují prameny nebo jak plyne z dochovaných kusů. Kde se smysl nebo krok nezachoval, je zvolený dnes: kotouč vládců dnů například přeskakuje o půlnoci.","The hands, the Moon ball, the net of stars, the calendar, the disc of the rulers of the days and the Moon in the window turn as the sources describe or as follows from the surviving pieces. Where the sense or the step is not recorded it is a present-day choice: the disc of the rulers, for example, jumps at midnight.","Zeiger, Mondkugel, Sternennetz, Kalender, Scheibe der Tagesregenten und der Mond im Fenster drehen sich so, wie es die Quellen beschreiben oder wie es aus den erhaltenen Stücken folgt. Wo Drehsinn oder Schritt nicht überliefert sind, ist es eine heutige Wahl: Die Scheibe der Regenten springt zum Beispiel um Mitternacht."],moves2:["Figury, andělé a zvonky stojí. Prameny píšou, že se hýbaly, ale ne jak.","The figures, the angels and the bells stand still. The sources say that they moved, but not how.","Figuren, Engel und Glocken stehen still. Die Quellen schreiben, dass sie sich bewegten, aber nicht wie."],later:["Stav v roce 1863","The state in 1863","Der Zustand 1863"],credits:["Autor a použitá díla","Author and works used","Urheber und verwendete Werke"],author:["© 2026 David Knespl. Prameny: Vlastivědné muzeum v Olomouci (dochované kusy a fotografie orloje z roku 1863), popisy z let 1746 a 1813, akvarel J. V. Fischera z roku 1805.","© 2026 David Knespl. Sources: Regional Museum in Olomouc (surviving pieces and the photograph of the clock from 1863), descriptions of 1746 and 1813, a watercolour by J. V. Fischer of 1805.","© 2026 David Knespl. Quellen: Heimatkundliches Museum in Olmütz (erhaltene Stücke und die Fotografie der Uhr von 1863), Beschreibungen von 1746 und 1813, ein Aquarell von J. V. Fischer von 1805."],lib:["Prostor vykresluje knihovna three.js (licence MIT). Písmo na ciferníku vládců dnů je Yfrak od Yannise Haralambouse (licence SIL OFL 1.1).","The scene is drawn by the three.js library (MIT licence). The lettering on the dial of the rulers of the days is Yfrak by Yannis Haralambous (SIL OFL 1.1 licence).","Den Raum zeichnet die Bibliothek three.js (MIT-Lizenz). Die Schrift auf dem Zifferblatt der Tagesregenten ist Yfrak von Yannis Haralambous (Lizenz SIL OFL 1.1)."],hDrag:["Tažení","Dragging","Ziehen"],hDragT:["otáčí pohledem, dvěma prsty nebo pravým tlačítkem ho posunete","turns the view; two fingers or the right button move it","dreht die Ansicht, mit zwei Fingern oder der rechten Taste verschieben Sie sie"],hWheel:["Kolečko","Wheel","Mausrad"],hWheelT:["přiblíží a oddálí","zooms in and out","vergrößert und verkleinert"],hOver:["Najetí myší","Pointing","Zeigen"],hOverT:["po chvilce řekne, co část ukazuje nebo koho představuje, na telefonu klepněte","after a moment tells what a part shows or whom it represents; on a phone, tap","sagt nach einem Augenblick, was ein Teil zeigt oder wen er darstellt, auf dem Telefon tippen"],hSpace:["Mezerník","Space","Leertaste"],hSpaceT:["zastaví a pustí čas","stops and starts time","hält die Zeit an und startet sie"],hArrows:["předchozí a další zastávka","previous and next stop","vorige und nächste Station"],hO:["ovládání","controls","Steuerung"],hF:["celá obrazovka","full screen","Vollbild"],hP:["přepne podobu 1747 a 1811","switches between 1747 and 1811","wechselt zwischen 1747 und 1811"],done:["Zavřít","Close","Schließen"],aHour:["Hodina za minutu","An hour a minute","Eine Stunde pro Minute"],aStrike:["Na celou hodinu","To the full hour","Zur vollen Stunde"],aMidnight:["Ukázat půlnoc","Show midnight","Mitternacht zeigen"],aDay:["Den za minutu","A day a minute","Ein Tag pro Minute"],aMonth:["O 30 dnů dál","30 days on","30 Tage weiter"],aMoon:["Den za sekundu","A day a second","Ein Tag pro Sekunde"],aWall:["Protější stěna","Opposite wall","Gegenüberliegende Wand"],aNow:["Dnešní den a hodina","Today and now","Heute und jetzt"]};var Uc=[["Beran","Aries","Widder"],["Býk","Taurus","Stier"],["Blíženci","Gemini","Zwillinge"],["Rak","Cancer","Krebs"],["Lev","Leo","Löwe"],["Panna","Virgo","Jungfrau"],["Váhy","Libra","Waage"],["Štír","Scorpio","Skorpion"],["Střelec","Sagittarius","Schütze"],["Kozoroh","Capricorn","Steinbock"],["Vodnář","Aquarius","Wassermann"],["Ryby","Pisces","Fische"]];var tl=Math.PI/180,Nc=17.25;var nl=86400000,Xn=(e,t)=>(e%t+t)%t;var ui=(e,t,n,i=0)=>(Date.UTC(2000,t-1,n)+(Date.UTC(e,t-1,n)-Date.UTC(2000,t-1,n))-Date.UTC(2000,0,1))/86400000+i/24,Gr=(e)=>new Date(Date.UTC(2000,0,1)+Math.floor(e)*86400000);var Rs={d:["Tvar podle dochovaného kusu v muzeu.","Shape after the surviving piece in the museum.","Form nach dem erhaltenen Stück im Museum."],k:["Dochovaný kus, model podle fotografie muzea. Boky a záda doplnil generativní model.","A surviving piece, modelled after the museum’s photograph. A generative model added the sides and the back.","Erhaltenes Stück, nach der Fotografie des Museums modelliert. Seiten und Rücken ergänzte ein generatives Modell."],o:["Tvar odečtený z fotografie z roku 1863.","Shape read from the photograph of 1863.","Form nach der Fotografie von 1863."],a:["Tvar odečtený ze starých vyobrazení.","Shape read from old pictures.","Form nach alten Abbildungen."],h:["Podoba je domněnka.","Its look is conjecture.","Das Aussehen ist eine Vermutung."],s:["Kdo tu stál, je doložené. Podobu vytvořil generativní model.","Who stood here is documented. The look was created by a generative model.","Wer hier stand, ist belegt. Das Aussehen schuf ein generatives Modell."],p:["Postavu dokládají vyobrazení. Podobu vytvořil generativní model.","The figure is known from pictures. The look was created by a generative model.","Die Figur ist durch Abbildungen belegt. Das Aussehen schuf ein generatives Modell."],m:["Námět je doložený. Provedení vytvořil generativní model.","The subject is documented. The execution is by a generative model.","Das Thema ist belegt. Die Ausführung schuf ein generatives Modell."],n:["Dnešní doplněk, bez opory v pramenech.","A present-day addition without support in the sources.","Heutige Ergänzung ohne Grundlage in den Quellen."],t:["Stav z 60. let 19. století podle fotografií. Jak tato část vypadala v době tohoto orloje, není ověřené.","The state of the 1860s after photographs. How this part looked in the time of this clock is not certain.","Zustand der 1860er Jahre nach Fotografien. Wie dieser Teil zur Zeit dieser Uhr aussah, ist nicht gesichert."]};var il=[[/^sd_dno/,"podlaha"],[/^sd_rad_cifernik/,"veznihodiny"],[/^sd_rad_(vezicka|zvonicka|helma|krajka|ochoz|okno_veze|chrlic)/,"vez"],[/^sd_rad_(kram|napis|pilir|bok_kramu|okenice|poprsen|terasa|orel)/,"kram"],[/^sd_rad_(okno|okenka|sklo|vikyr)/,"okno"],[/^sd_rad_(tasky|hreben|uzlabi|vetrak|bedneni|podbiti|zlab)/,"strecha"],[/^sd_rad_/,"radnice"],[/^sd_(stit|svitek|fronton|jehlan|podstavec_|koule_|vaza|krytina_f|lem_stitu|lista_stitu|pas_stitu|pata_stitu|oval_stitu|rimsa_frontonu|telo_rimsy_stitu)/,"stitu"],[/^sd_/,"portal"]],mx=[...il,[/^ciselnik_ctvrti/,"ctvrti"],[/^ciselnik_hodiny/,"hodiny"],[/^ciselnik_(udery|vteriny)/,"treti"],[/^rucka_hodin/,"r_hodin"],[/^rucka_ctvrti/,"r_ctvrti"],[/^rucka_(uderu|vterin)|^rucka_naboj_1/,"r_treti"],[/^regenti/,"regenti"],[/^kotouc_dne/,"den"],[/^prsten_/,"prsten"],[/^deska_s_mapou/,"mapa"],[/^pole_stred/,"pole"],[/^rete_(kostra|zaplata|pasek|podlozky|nyty_zezadu)/,"kostra"],[/^rete/,"rete"],[/^rucka_slunecni|^slunce_/,"r_slunce"],[/^mesic_koule/,"mkoule"],[/^rucka_mesicni_(kolo|hridel|pouzdro|deska|kryt_kola)/,"prevod"],[/^rucka_mesicni/,"r_mesic"],[/^naboj_rucek/,"naboj"],[/^kalendar_kruh|^kalendar_ruzice/,"kalendar"],[/^kalendar_/,"kalram"],[/^ukazatel/,"ukazatel"],[/^napis_na_soklu|^ram_napisu/,"napis"],[/^sokl/,"sokl"],[/^andel_/,"andel"],[/^kladivko/,"kladivko"],[/^zvonek/,"zvonek"],[/^oblacek/,"oblacek"],[/^portret/,"portret"],[/^rok_/,"rok"],[/^mesic_kryt/,"kryt"],[/^mesic_(kotouc|tvar|hvezdy|kolo|naboj|osa|otvor)/,"luna"],[/^mesic_/,"mesram"],[/^busta_Augustus/,"augustus"],[/^busta_Caesar/,"caesar"],[/^busta_podstavec/,"baldachyn"],[/^malba_stena_L/,"stena_L"],[/^malba_stena_P/,"stena_P"],[/^malba_zaklenku_L/,"zaklenek_L"],[/^malba_zaklenku_P/,"zaklenek_P"],[/^malba_vrchol/,"vrchol"],[/^malba_luneta/,"luneta"],[/^malba_dole_L/,"dole_L"],[/^malba_dole_P/,"dole_P"],[/^malba_panel|^ram_panelu/,"panel"],[/^malba_pilire|^medailon_pilire/,"pilire"],[/^tabule_verse/,"verse"],[/^napis_inventores/,"inventores"],[/^svaty_vaclav/,"vaclav"],[/^svaty_jiri|^drak/,"jiri"],[/^dva_kralove|^kral_\d/,"kralove"],[/^utek|^josef/,"utek"],[/^madona/,"madona"],[/^muz_s_ruzencem/,"ruzenec"],[/^muz_s_kladivem/,"kladivo"],[/^trubac/,"trubac"],[/^muz_s_provazem|^provaz/,"provaz"],[/^cimbal/,"cimbal"],[/^adam|^eva/,"adam"],[/^strom_s_hadem/,"strom"],[/^stromek_stredni/,"stromek"],[/^zvire_/,"zvirata"],[/^kral_[abc]|^velbloud|^pohunek/,"kralove"],[/^hvezda/,"hvezda"],[/^mestan_strelec/,"strelec"],[/^lancknecht_L|^palice_L/,"lancknecht"],[/^lancknecht_P|^palice_P/,"lancknecht2"],[/^baldachyn|^trasen_baldachyn/,"baldachyn"],[/^sloupek_(toceny|pata|hlavice)/,"toceny"],[/^sloupek_s_koulemi/,"koule"],[/^konzola_[LP]|^rimsa_konzoly/,"konzola"],[/dvirka|dvere/,"dvirka"],[/^(ram_|lista_[LPs]|linka|pole_|spara|koliky|zaves|vypln_vedle)/,"ram"],[/^(galerie|balustrada|kuzelka|hreben|trasen|krajka|spary|police|lista_pod|oblouky_pod|rimsa_pod|tmavy)/,"galerie"],[/^zvonkohra_pozadi|^stredni_vlys/,"zvonkohra"],[/^(patro_|nahore_|vyklenek_|horni_stena|atika|rimsa_horni)/,"patro"],[/^(osteni|rimsa_osteni|lizena)/,"vyklenek"],[/^zadni_stena/,"zadni"],[/^podlaha/,"podlaha"],[/^namesti/,"namesti"]],Pn={ctvrti:["o",["Ciferník čtvrtí","Ručka ho oběhne jednou za hodinu, ukazuje tedy čtvrti a minuty."],["Dial of the quarters","Its hand goes round once an hour and so shows the quarters and minutes."],["Zifferblatt der Viertelstunden","Der Zeiger umläuft es einmal in der Stunde und zeigt so Viertel und Minuten."]],r_ctvrti:["d",["Ručka čtvrtí","Oběhne ciferník za hodinu. Který z dochovaných kusů patřil na který ciferník, je domněnka."],["Quarter hand","It goes round in an hour. Which surviving hand belonged to which dial is conjecture."],["Viertelstundenzeiger","Er umläuft das Zifferblatt in einer Stunde. Welcher erhaltene Zeiger zu welchem Zifferblatt gehörte, ist eine Vermutung."]],hodiny:["o",["Hodinový ciferník","Dělí se na dvanáct hodin, ručka ho oběhne dvakrát za den."],["Hour dial","It is divided into twelve hours; the hand goes round twice a day."],["Stundenzifferblatt","Es ist in zwölf Stunden geteilt, der Zeiger umläuft es zweimal am Tag."]],r_hodin:["d",["Hodinová ručka","Oběhne ciferník za dvanáct hodin. Který z dochovaných kusů patřil na který ciferník, je domněnka."],["Hour hand","It goes round in twelve hours. Which surviving hand belonged to which dial is conjecture."],["Stundenzeiger","Er umläuft das Zifferblatt in zwölf Stunden. Welcher erhaltene Zeiger zu welchem Zifferblatt gehörte, ist eine Vermutung."]],treti1747:["a",["Ciferník počtu úderů","Ukazoval, kolik hodin naposledy odbilo. Číslice jsou rozestavěné nerovnoměrně jako zářezy na počítacím kole."],["Dial of the strokes","It showed how many hours had last been struck. The numerals are spaced unevenly, like the notches of a count wheel."],["Zifferblatt der Schläge","Es zeigte, wie viele Stunden zuletzt geschlagen wurden. Die Ziffern stehen ungleich weit voneinander, wie die Einschnitte einer Schlossscheibe."]],r_treti1747:["h",["Ručka počtu úderů","Hodinu stojí na číslici a s dalším bitím bleskově přeskočí na následující. Skok popisuje text z roku 1746."],["Hand of the strokes","It stands on a numeral for an hour and jumps to the next one in a flash when the clock strikes. The jump is described in a text of 1746."],["Zeiger der Schläge","Er steht eine Stunde auf einer Ziffer und springt beim nächsten Schlagen blitzschnell weiter. Den Sprung beschreibt ein Text von 1746."]],treti1811:["o",["Sekundový ciferník","Zavedl ho Briegel při opravě roku 1810 až 1811 místo ciferníku počtu úderů."],["Seconds dial","Briegel introduced it during the repair of 1810–1811 in place of the dial of the strokes."],["Sekundenzifferblatt","Briegel führte es bei der Reparatur von 1810–1811 anstelle des Zifferblatts der Schläge ein."]],r_treti1811:["o",["Sekundová ručka","Oběhne ciferník za minutu. Nedochovala se, model má jehlu z fotografie."],["Seconds hand","It goes round in a minute. It has not survived; the model has the needle seen on the photograph."],["Sekundenzeiger","Er umläuft das Zifferblatt in einer Minute. Er ist nicht erhalten, das Modell zeigt die Nadel der Fotografie."]],regenti1747:["a",["Vládci dnů a planetních hodin","V okénku stál vládce dne, půlkruh udával, která planeta vládne které hodině. Znamení jsou podle akvarelu z roku 1805, jejich pořadí je domněnka. Ručka doložená není, proto se půlkruh nehýbe."],["Rulers of the days and planetary hours","The window showed the ruler of the day, the half circle which planet ruled which hour. The signs follow a watercolour of 1805, their order is conjecture. No hand is documented, so the half circle does not move."],["Regenten der Tage und Planetenstunden","Im Fenster stand der Tagesregent, der Halbkreis gab an, welcher Planet welche Stunde regiert. Die Zeichen folgen einem Aquarell von 1805, ihre Reihenfolge ist eine Vermutung. Ein Zeiger ist nicht belegt, daher bewegt sich der Halbkreis nicht."]],regenti1811:["o",["Vládci dnů","Zjednodušený ciferník po Briegelově opravě: devět polí se znameními sedmi planet. Jak se na něm četlo, prameny nepíšou, proto stojí. Písmo nápisu je kreslené nově."],["Rulers of the days","The simplified dial after Briegel’s repair: nine fields with the signs of the seven planets. The sources do not say how it was read, so it stands still. The lettering is newly drawn."],["Tagesregenten","Das vereinfachte Zifferblatt nach Briegels Reparatur: neun Felder mit den Zeichen der sieben Planeten. Wie man es las, sagen die Quellen nicht, daher steht es still. Die Schrift ist neu gezeichnet."]],den:["m",["Vládce dne","Kotouč se sedmi obrazy se každý den pootočí o sedminu: v neděli Slunce, pak Měsíc, Mars, Merkur, Jupiter, Venuše a v sobotu Saturn."],["Ruler of the day","The disc with seven pictures turns by one seventh every day: the Sun on Sunday, then the Moon, Mars, Mercury, Jupiter, Venus, and Saturn on Saturday."],["Tagesregent","Die Scheibe mit sieben Bildern dreht sich täglich um ein Siebentel: am Sonntag die Sonne, dann Mond, Mars, Merkur, Jupiter, Venus und am Samstag Saturn."]],prsten:["o",["Prstenec 24 hodin","Konec sluneční ručky na něm ukazuje hodinu dne i noci."],["Ring of 24 hours","The end of the Sun hand shows the hour of day and night on it."],["Ring der 24 Stunden","Das Ende des Sonnenzeigers zeigt darauf die Stunde von Tag und Nacht."]],mapa:["h",["Deska astrolábu s mapou Země","Nehybná deska pod sítí s mapou Země a čarami pro šířku Olomouce. Kotouče astrolábu navrhl roku 1574 Paul Fabricius."],["Plate of the astrolabe with a map of the Earth","The fixed plate under the net, with a map of the Earth and lines for the latitude of Olomouc. The discs of the astrolabe were designed by Paul Fabricius in 1574."],["Astrolabscheibe mit Erdkarte","Die feste Scheibe unter dem Netz mit einer Erdkarte und Linien für die Breite von Olmütz. Die Scheiben des Astrolabiums entwarf Paul Fabricius 1574."]],rete:["d",["Rete, síť hvězd","Ukazuje polohu zvěrokruhu a jasných hvězd nad Olomoucí, otočí se jednou za hvězdný den. Měděná síť z roku 1574 se dochovala."],["Rete, the net of stars","It shows the position of the zodiac and the bright stars over Olomouc and turns once in a sidereal day. The copper net of 1574 has survived."],["Rete, das Sternennetz","Es zeigt die Stellung von Tierkreis und hellen Sternen über Olmütz und dreht sich einmal am Sterntag. Das kupferne Netz von 1574 ist erhalten."]],r_slunce:["d",["Sluneční ručka","Oběhne za den, ukazuje hodinu a polohu Slunce ve zvěrokruhu. Tvář slunce v modelu je náhrada, ne kopie dochovaného kusu."],["Sun hand","It goes round in a day and shows the hour and the place of the Sun in the zodiac. The face of the Sun in the model is a substitute, not a copy of the surviving piece."],["Sonnenzeiger","Er läuft an einem Tag um und zeigt die Stunde und den Ort der Sonne im Tierkreis. Das Sonnengesicht des Modells ist ein Ersatz, keine Kopie des erhaltenen Stücks."]],r_mesic:["d",["Měsíční ručka","Ukazuje polohu Měsíce, za Sluncem se denně opozdí asi o 50 minut. Zlacená je v modelu celá, původní povrch ramene neznáme."],["Moon hand","It shows the place of the Moon and falls behind the Sun by some 50 minutes a day. In the model all of it is gilded; the original surface of the arm is not known."],["Mondzeiger","Er zeigt den Ort des Mondes und bleibt täglich etwa 50 Minuten hinter der Sonne zurück. Im Modell ist er ganz vergoldet, die ursprüngliche Oberfläche des Arms kennen wir nicht."]],mkoule:["d",["Měsíční koule","Ukazuje fázi: o úplňku je vpředu zlacená polovina s tváří, o novu černá s hvězdami. Otáčí se kolem ručky, jednou od novu k novu. Počet hvězd je domněnka."],["Moon ball","It shows the phase: at full Moon the gilded half with the face is in front, at new Moon the black one with stars. It turns about the hand once from new Moon to new Moon. The number of stars is conjecture."],["Mondkugel","Sie zeigt die Phase: Bei Vollmond steht die vergoldete Hälfte mit dem Gesicht vorn, bei Neumond die schwarze mit Sternen. Sie dreht sich um den Zeiger, einmal von Neumond zu Neumond. Die Zahl der Sterne ist eine Vermutung."]],prevod:["d",["Převod měsíční koule","V pouzdře je kolo se 30 zuby. Odvaluje se po 30 kolíčcích sluneční ručky a hřídelí otáčí koulí. Hloubky dílů jsou domněnka."],["Gear of the Moon ball","In the case is a wheel of 30 teeth. It rolls on the 30 pins of the Sun hand and turns the ball by a shaft. The depths of the parts are conjecture."],["Getriebe der Mondkugel","Im Gehäuse sitzt ein Rad mit 30 Zähnen. Es rollt auf den 30 Stiften des Sonnenzeigers ab und dreht über eine Welle die Kugel. Die Tiefen der Teile sind eine Vermutung."]],kostra:["d",["Kostra rete","Železná obruč s rameny drží čtyři díly sítě pohromadě. Zepředu prosvítá jen u středu a ve dvou okénkách zvířetníku."],["Frame of the rete","An iron hoop with arms holds the four parts of the net together. From the front it shows only near the centre and in two openings of the zodiac."],["Gerüst der Rete","Ein Eisenreif mit Armen hält die vier Teile des Netzes zusammen. Von vorn sieht man ihn nur nahe der Mitte und in zwei Öffnungen des Tierkreises."]],naboj:["h",["Osa ručiček","Na trubce sedí síť hvězd, na ose uvnitř se otáčejí ručky Slunce a Měsíce."],["Axis of the hands","The net of stars sits on a tube; the hands of the Sun and the Moon turn on the axis inside."],["Achse der Zeiger","Auf einem Rohr sitzt das Sternennetz, auf der Achse darin drehen sich Sonnen- und Mondzeiger."]],pole1747:["a",["Střední pole","Malovaná deska kolem astrolábu."],["Central field","The painted board around the astrolabe."],["Mittelfeld","Die bemalte Tafel um das Astrolabium."]],pole1811:["a",["Střední pole s větry","Malovaná deska kolem astrolábu, v rozích čtyři větry. Jejich hlavy vytvořil generativní model podle dobových map."],["Central field with the winds","The painted board around the astrolabe with four winds in the corners. Their heads were made by a generative model after maps of the period."],["Mittelfeld mit den Winden","Die bemalte Tafel um das Astrolabium mit vier Winden in den Ecken. Ihre Köpfe schuf ein generatives Modell nach Karten der Zeit."]],kalendar:["d",["Kalendářní kotouč","Dřevěný kotouč se dny, svátky a stoletou tabulkou od roku 1746 se otočí jednou za rok. Den ukazuje okřídlená postava vlevo."],["Calendar disc","The wooden disc with days, feasts and a hundred-year table from 1746 turns once a year. The winged figure on the left points to the day."],["Kalenderscheibe","Die Holzscheibe mit Tagen, Festen und einer hundertjährigen Tafel ab 1746 dreht sich einmal im Jahr. Den Tag zeigt die geflügelte Figur links."]],kalram:["o",["Rám kalendáře","Pevná deska a obruč kolem otočného kotouče."],["Frame of the calendar","The fixed board and hoop around the turning disc."],["Rahmen des Kalenders","Feste Tafel und Reif um die drehbare Scheibe."]],ukazatel:["p",["Ukazatel kalendáře","Okřídlená postava ukazuje na kotouči dnešní den. Popis z roku 1746 ji nazývá andělem, kresba z roku 1832 má dvě tváře jako Janus."],["Calendar pointer","The winged figure points to the day on the disc. The description of 1746 calls it an angel; a drawing of 1832 gives it two faces, like Janus."],["Kalenderweiser","Die geflügelte Figur zeigt auf der Scheibe den Tag. Die Beschreibung von 1746 nennt sie einen Engel, eine Zeichnung von 1832 gibt ihr zwei Gesichter wie Janus."]],napis:["h",["Nápis na soklu","Znění je z pramenů, písmo a rozvržení jsou kreslené nově."],["Inscription on the plinth","The wording comes from the sources; the lettering and layout are newly drawn."],["Inschrift am Sockel","Der Wortlaut stammt aus den Quellen, Schrift und Aufteilung sind neu gezeichnet."]],sokl:["o",["Sokl","Nese kalendář a celou dřevěnou stěnu orloje."],["Plinth","It carries the calendar and the whole wooden front of the clock."],["Sockel","Er trägt den Kalender und die ganze hölzerne Schauwand."]],andel:["k",["Anděl zvonkohry","Jeden ze šestnácti řezaných andělů. Když hrála zvonkohra, zvedali kladívka a zdálo se, že hrají oni. Táhlo k paži je v modelu, pohyb ne. Místo na líci je u většiny andělů domněnka."],["Angel of the carillon","One of sixteen carved angels. While the carillon played they moved their mallets and seemed to be the players. The model has the pull of the arm but not the movement. For most angels the place on the front is conjecture."],["Engel des Glockenspiels","Einer von sechzehn geschnitzten Engeln. Spielte das Glockenspiel, bewegten sie ihre Hämmer und schienen selbst zu spielen. Der Zug am Arm ist im Modell, die Bewegung nicht. Bei den meisten Engeln ist der Platz eine Vermutung."]],kladivko:["k",["Kladívko anděla","Železné kladívko, kterým anděl naoko bil na zvonek."],["The angel’s mallet","The iron mallet with which the angel made as if to strike the bell."],["Hammer des Engels","Der eiserne Hammer, mit dem der Engel zum Schein auf die Glocke schlug."]],zvonek1747:["o",["Zvonek u anděla","Podle popisů jen dřevěná miska. Melodii hrálo šestnáct skutečných zvonků, které byly schované za stěnou."],["Bell beside an angel","According to the descriptions only a wooden bowl. The melody was played by sixteen real bells hidden behind the wall."],["Glocke beim Engel","Nach den Beschreibungen nur eine hölzerne Schale. Die Melodie spielten sechzehn echte Glocken, die hinter der Wand verborgen waren."]],zvonek1811:["o",["Zvonek u anděla","Podle popisů jen dřevěná miska. Melodii hrály skutečné zvonky schované za stěnou, při Briegelově opravě jich přibylo jedenáct nových."],["Bell beside an angel","According to the descriptions only a wooden bowl. The melody was played by real bells hidden behind the wall; eleven new ones came with Briegel’s repair."],["Glocke beim Engel","Nach den Beschreibungen nur eine hölzerne Schale. Die Melodie spielten echte Glocken hinter der Wand, bei Briegels Reparatur kamen elf neue hinzu."]],oblacek:["k",["Obláček","Řezaný oblak, který patřil k andělům zvonkohry. Jeho místo na líci je domněnka."],["Small cloud","A carved cloud belonging to the angels of the carillon. Its place on the front is conjecture."],["Wölkchen","Eine geschnitzte Wolke, die zu den Engeln des Glockenspiels gehörte. Ihr Platz ist eine Vermutung."]],zvonkohra:["o",["Pole zvonkohry","Stěna, před kterou visí andělé se zvonky."],["Field of the carillon","The wall before which the angels and their bells hang."],["Feld des Glockenspiels","Die Wand, vor der die Engel mit ihren Glocken hängen."]],vaclav:["s",["Svatý Václav","Podle popisu z roku 1746 otáčel hlavou s každým kyvem kyvadla. Převod popsaný není, proto v modelu stojí."],["Saint Wenceslas","According to the description of 1746 he turned his head with every swing of the pendulum. The linkage is not described, so he stands still in the model."],["Heiliger Wenzel","Nach der Beschreibung von 1746 drehte er den Kopf mit jedem Schwung des Pendels. Die Übertragung ist nicht beschrieben, daher steht er im Modell still."]],jiri:["s",["Svatý Jiří s drakem","Zápas svatého Jiří s drakem stál nad svatým Václavem. Z barokního kusu známe jen námět a barvy, tvar je volně převzatý z řezby Bernharda Hoetgera z roku 1898."],["Saint George and the dragon","The fight of Saint George with the dragon stood above Saint Wenceslas. Of the Baroque piece only the subject and the colours are known; the shape is freely adapted from a carving by Bernhard Hoetger of 1898."],["Heiliger Georg mit dem Drachen","Der Kampf des heiligen Georg mit dem Drachen stand über dem heiligen Wenzel. Vom barocken Stück kennen wir nur Thema und Farben, die Form ist frei nach einer Schnitzerei von Bernhard Hoetger aus dem Jahr 1898."]],kralove1747:["s",["Tři králové","Skupina vyjížděla, když hrály varhany. Jak byla poháněná, prameny nepíšou, proto v modelu stojí."],["The Three Kings","The group came out while the organ played. The sources do not say how it was driven, so it stands still in the model."],["Die Heiligen Drei Könige","Die Gruppe erschien, während die Orgel spielte. Wie sie angetrieben wurde, sagen die Quellen nicht, daher steht sie im Modell still."]],utek:["s",["Útěk do Egypta","Marie na oslu a Josef, skupina nad Třemi králi. Vyjížděla, když hrály varhany."],["Flight into Egypt","Mary on the donkey and Joseph, the group above the Three Kings. It came out while the organ played."],["Flucht nach Ägypten","Maria auf dem Esel und Josef, die Gruppe über den Drei Königen. Sie erschien, während die Orgel spielte."]],madona1747:["p",["Trůnící Madona","Je jen na akvarelu z roku 1805, popis z roku 1746 ji nejmenuje."],["Enthroned Madonna","She appears only on the watercolour of 1805; the description of 1746 does not name her."],["Thronende Madonna","Sie ist nur auf dem Aquarell von 1805 zu sehen, die Beschreibung von 1746 nennt sie nicht."]],ruzenec:["s",["Muž s růžencem","Na dvanácti zrnech odpočítával hodiny a zvedal ukazovák."],["Man with a rosary","He counted the hours on twelve beads and raised his forefinger."],["Mann mit dem Rosenkranz","Er zählte die Stunden an zwölf Perlen und hob den Zeigefinger."]],kladivo:["s",["Muž s kladivem","Odbíjel hodiny."],["Man with a hammer","He struck the hours."],["Mann mit dem Hammer","Er schlug die Stunden."]],provaz:["s",["Muž s provazem","Zvonil na hodinový zvonek."],["Man with a rope","He rang the hour bell."],["Mann mit dem Seil","Er läutete die Stundenglocke."]],trubac:["s",["Trubač","Podle popisu troubil melodii."],["Trumpeter","According to the description he blew a tune."],["Trompeter","Nach der Beschreibung blies er eine Melodie."]],cimbal:["o",["Cimbál","Zvonek, na který bily horní figury."],["Bell","The bell struck by the upper figures."],["Glocke","Die Glocke, die von den oberen Figuren angeschlagen wurde."]],adam:["s",["Adam a Eva","Nové figury z roku 1811, stály pod rajským stromem. Oděv z listí je volba modelu."],["Adam and Eve","New figures of 1811 standing under the tree of Paradise. The clothing of leaves is a choice of the model."],["Adam und Eva","Neue Figuren von 1811 unter dem Paradiesbaum. Die Kleidung aus Laub ist eine Wahl des Modells."]],strom:["o",["Rajský strom s hadem","Podle zprávy z roku 1813 se had na stromě ovíjel s každou sekundou. Jak to stroj dělal, nevíme, proto se v modelu nehýbe."],["Tree of Paradise with the snake","According to a report of 1813 the snake wound round the tree with every second. We do not know how the movement did it, so it stays still in the model."],["Paradiesbaum mit der Schlange","Nach einem Bericht von 1813 wand sich die Schlange mit jeder Sekunde um den Baum. Wie das Werk das tat, wissen wir nicht, daher ruht sie im Modell."]],stromek:["o",["Stromek","Zeleň v prostřední nice, je vidět na fotografii."],["Small tree","Greenery in the middle niche, seen on the photograph."],["Bäumchen","Grün in der mittleren Nische, auf der Fotografie zu sehen."]],zvirata:["s",["Zvířata v ráji","Zpráva z roku 1813 jmenuje mimo jiné slona, lva, jelena a jednorožce."],["Animals in Paradise","The report of 1813 names an elephant, a lion, a stag and a unicorn, among others."],["Tiere im Paradies","Der Bericht von 1813 nennt unter anderem Elefant, Löwe, Hirsch und Einhorn."]],kralove1811:["s",["Tři králové s průvodem","Přicházeli se poklonit dítěti. Kolik postav průvod měl a kudy šel, prameny nepíšou, proto v modelu stojí."],["The Three Kings and their train","They came to worship the Child. The sources do not say how many figures there were or where they passed, so they stand still in the model."],["Die Heiligen Drei Könige mit Gefolge","Sie kamen, um das Kind anzubeten. Wie viele Figuren es waren und wo sie gingen, sagen die Quellen nicht, daher stehen sie im Modell still."]],madona1811:["p",["Madona s dítětem","Sedící žena s dítětem je na fotografii z roku 1863. Že jde o Madonu, je výklad."],["Madonna and Child","A seated woman with a child is on the photograph of 1863. That she is the Madonna is an interpretation."],["Madonna mit Kind","Eine sitzende Frau mit Kind ist auf der Fotografie von 1863 zu sehen. Dass es die Madonna ist, ist eine Deutung."]],hvezda:["h",["Hvězda","Hvězda nad průvodem Tří králů."],["Star","The star above the train of the Three Kings."],["Stern","Der Stern über dem Zug der Heiligen Drei Könige."]],strelec:["s",["Olomoucký měšťan","Podle zprávy z roku 1813 pochodovali nahoře ozbrojení měšťané. Místo i pohyb jsou domněnka, proto v modelu stojí."],["A burgher of Olomouc","According to the report of 1813 armed burghers marched at the top. The place and the movement are conjecture, so he stands still in the model."],["Olmützer Bürger","Nach dem Bericht von 1813 marschierten oben bewaffnete Bürger. Platz und Bewegung sind eine Vermutung, daher steht er im Modell still."]],lancknecht:["k",["Lancknecht","Figurka, která odbíjela čas na cimbál nad sebou. Kladivo v ruce je domněnka."],["Lansquenet","A figure that struck the time on the bell above. The hammer in his hand is conjecture."],["Landsknecht","Eine Figur, die die Zeit an der Glocke darüber schlug. Der Hammer in der Hand ist eine Vermutung."]],lancknecht2:["h",["Druhý lancknecht","Na fotografii z roku 1863 stojí dva, dochoval se jeden. Tento je jeho zrcadlová kopie."],["Second lansquenet","There are two on the photograph of 1863, one has survived. This is its mirror copy."],["Zweiter Landsknecht","Auf der Fotografie von 1863 stehen zwei, erhalten ist einer. Dieser ist seine gespiegelte Kopie."]],portret1747:["m",["Marie Terezie","Portrét panovnice, za které se orloj roku 1746 přestavěl."],["Maria Theresa","Portrait of the sovereign under whom the clock was rebuilt in 1746."],["Maria Theresia","Bildnis der Herrscherin, unter der die Uhr 1746 umgebaut wurde."]],portret1811:["m",["Císař František I.","Portrét nahradil roku 1811 Marii Terezii."],["Emperor Francis I","In 1811 this portrait replaced that of Maria Theresa."],["Kaiser Franz I.","Das Bildnis ersetzte 1811 jenes Maria Theresias."]],rok:["d",["Letopočet 1746","Rok tereziánské přestavby."],["The year 1746","The year of the rebuilding under Maria Theresa."],["Jahreszahl 1746","Das Jahr des Umbaus unter Maria Theresia."]],luna:["d",["Měsíční okno","Za krytem se otáčí kotouč se dvěma tvářemi Měsíce a ukazuje jeho fázi. Celou otočku udělá za dvě lunace. Kotouč i jeho kolo o 235 zubech se dochovaly."],["Moon window","Behind the cover a disc with two faces of the Moon turns and shows its phase. A full turn takes two lunations. The disc and its wheel of 235 teeth have survived."],["Mondfenster","Hinter der Blende dreht sich eine Scheibe mit zwei Mondgesichtern und zeigt die Phase. Eine volle Umdrehung dauert zwei Mondumläufe. Die Scheibe und ihr Rad mit 235 Zähnen sind erhalten."]],kryt:["m",["Kryt měsíčního okna s Lunou","Oblouky krytu zakrývají přibývající a ubývající Měsíc. Kryt se nedochoval, tvar je podle akvarelu z roku 1805, kresby z roku 1832 a fotografie z roku 1863. Luna je proti předlohám oblečená."],["Cover of the Moon window with Luna","The curves of the cover hide the waxing and waning Moon. The cover has not survived; its shape follows a watercolour of 1805, a drawing of 1832 and a photograph of 1863. Unlike in the originals, Luna is clothed."],["Blende des Mondfensters mit Luna","Die Bögen der Blende verdecken den zu- und abnehmenden Mond. Die Blende ist nicht erhalten, ihre Form folgt einem Aquarell von 1805, einer Zeichnung von 1832 und einer Fotografie von 1863. Anders als in den Vorlagen ist Luna bekleidet."]],mesram:["o",["Rám měsíčního okna","Oblouk s ostěním kolem kotouče Měsíce."],["Frame of the Moon window","The arch and reveal around the disc of the Moon."],["Rahmen des Mondfensters","Bogen und Laibung um die Mondscheibe."]],augustus:["k",["Císař Augustus","Busta na levém baldachýnu. Špička nosu je v modelu doplněná, dnes je uražená."],["Emperor Augustus","The bust on the left canopy. The tip of the nose, now broken off, is restored in the model."],["Kaiser Augustus","Die Büste auf dem linken Baldachin. Die heute abgeschlagene Nasenspitze ist im Modell ergänzt."]],caesar:["k",["Julius Caesar","Busta na pravém baldachýnu."],["Julius Caesar","The bust on the right canopy."],["Julius Caesar","Die Büste auf dem rechten Baldachin."]],stena_L:["m",["Levá stěna: Svobodná umění","Shora Gramatika, Aritmetika, Mechanika a Astronomie. Malby Jana Kryštofa Handkeho z roku 1746 se nedochovaly."],["Left wall: the Liberal Arts","From the top Grammar, Arithmetic, Mechanics and Astronomy. Jan Kryštof Handke’s paintings of 1746 have not survived."],["Linke Wand: die Freien Künste","Von oben Grammatik, Arithmetik, Mechanik und Astronomie. Jan Kryštof Handkes Malereien von 1746 sind nicht erhalten."]],stena_P:["m",["Pravá stěna: Svobodná umění","Shora Dialektika, Hudba, Geometrie a Píle. Malby Jana Kryštofa Handkeho z roku 1746 se nedochovaly."],["Right wall: the Liberal Arts","From the top Dialectic, Music, Geometry and Diligence. Jan Kryštof Handke’s paintings of 1746 have not survived."],["Rechte Wand: die Freien Künste","Von oben Dialektik, Musik, Geometrie und Fleiß. Jan Kryštof Handkes Malereien von 1746 sind nicht erhalten."]],zaklenek_L:["h",["Astronom","Malba v náběhu klenby. Námět i místo jsou domněnka."],["Astronomer","Painting at the springing of the vault. The subject and place are conjecture."],["Astronom","Malerei am Gewölbeansatz. Thema und Platz sind eine Vermutung."]],zaklenek_P:["h",["Matematik","Malba v náběhu klenby. Námět i místo jsou domněnka."],["Mathematician","Painting at the springing of the vault. The subject and place are conjecture."],["Mathematiker","Malerei am Gewölbeansatz. Thema und Platz sind eine Vermutung."]],vrchol:["m",["Vrchol klenby","Apollo, Múza a Pegas."],["Crown of the vault","Apollo, a Muse and Pegasus."],["Gewölbescheitel","Apollo, eine Muse und Pegasus."]],luneta:["m",["Lunetová malba","Hvězdáři nad měsíčním oknem."],["Painting in the lunette","Astronomers above the Moon window."],["Lünettenbild","Sternkundige über dem Mondfenster."]],dole_L1747:["m",["Malíř","Postava vlevo dole vedle kalendáře."],["Painter","The figure at the lower left beside the calendar."],["Maler","Die Figur links unten neben dem Kalender."]],dole_L1811:["m",["Johann Martin Briegel","Hodinář, který orloj v letech 1810 až 1811 opravil. Skutečnou tvář neznáme."],["Johann Martin Briegel","The clockmaker who repaired the clock in 1810–1811. His real face is unknown."],["Johann Martin Briegel","Der Uhrmacher, der die Uhr 1810–1811 reparierte. Sein wirkliches Gesicht kennen wir nicht."]],dole_P:["m",["Hodinář Hans Pohl","V 70. letech 16. století postavil nový stroj orloje. Skutečnou tvář neznáme."],["The clockmaker Hans Pohl","He built a new movement for the clock in the 1570s. His real face is unknown."],["Der Uhrmacher Hans Pohl","Er baute in den 1570er Jahren ein neues Uhrwerk. Sein wirkliches Gesicht kennen wir nicht."]],panel:["m",["Malba za balustrádou","Polopostavy v panelu za kuželkami."],["Painting behind the balustrade","Half-length figures in the panel behind the balusters."],["Malerei hinter der Balustrade","Halbfiguren im Feld hinter den Balustern."]],pilire:["a",["Malba na pilíři","Malované pilíře a medailony po stranách výklenku."],["Painting on the pillar","Painted pillars and medallions at the sides of the niche."],["Malerei am Pfeiler","Bemalte Pfeiler und Medaillons an den Seiten der Nische."]],verse:["a",["Tabule s verši","Nápisová tabule ze stavu po Briegelově opravě. Písmo je kreslené nově."],["Board with verses","An inscription board from the time after Briegel’s repair. The lettering is newly drawn."],["Tafel mit Versen","Eine Schrifttafel aus der Zeit nach Briegels Reparatur. Die Schrift ist neu gezeichnet."]],inventores:["a",["Strabo a Ptolemaios","Latinský nápis je uvádí jako vynálezce astronomie."],["Strabo and Ptolemy","The Latin inscription calls them the inventors of astronomy."],["Strabo und Ptolemäus","Die lateinische Inschrift nennt sie die Erfinder der Astronomie."]],baldachyn:["o",["Baldachýn","Mušlový baldachýn nad horními figurami, nahoře stojí busta."],["Canopy","The shell canopy above the upper figures, with a bust on top."],["Baldachin","Muschelbaldachin über den oberen Figuren, darauf eine Büste."]],toceny:["o",["Točený sloupek","Po stranách ciferníkového patra."],["Twisted column","At the sides of the dial storey."],["Gedrehte Säule","An den Seiten des Zifferblattgeschosses."]],koule:["o",["Sloupek s koulemi","Pilířek mezi poli s řadami bílých koulí."],["Post with balls","A small post between the fields with rows of white balls."],["Pfosten mit Kugeln","Kleiner Pfeiler zwischen den Feldern mit Reihen weißer Kugeln."]],konzola:["o",["Konzola","Řezaná konzola vedle kalendáře nese ciferníkové patro."],["Bracket","The carved bracket beside the calendar carries the dial storey."],["Konsole","Die geschnitzte Konsole neben dem Kalender trägt das Zifferblattgeschoss."]],dvirka:["o",["Dvířka v galerii","Jak se otevírala a co se za nimi dělo, prameny nepíšou, proto jsou v modelu zavřená."],["Doors in the gallery","The sources do not say how they opened or what happened behind them, so they stay closed in the model."],["Türchen in der Galerie","Wie sie sich öffneten und was dahinter geschah, sagen die Quellen nicht, daher bleiben sie im Modell geschlossen."]],ram:["o",["Rám ciferníkového patra","Pevný střed a dvě křídla na závěsech, za kterými byl přístup ke stroji."],["Frame of the dial storey","A fixed centre and two hinged wings that gave access to the movement."],["Rahmen des Zifferblattgeschosses","Feste Mitte und zwei Flügel an Scharnieren, die den Zugang zum Uhrwerk öffneten."]],galerie:["o",["Galerie","Vyklenutý balkon s vyřezávaným lemem, na kterém stály figury."],["Gallery","A curved balcony with a carved edge on which the figures stood."],["Galerie","Geschwungener Balkon mit geschnitztem Rand, auf dem die Figuren standen."]],patro:["o",["Stěna figurálního patra","Dřevěná stěna s nikami pro figury."],["Wall of the figure storey","The wooden wall with niches for the figures."],["Wand des Figurengeschosses","Die hölzerne Wand mit Nischen für die Figuren."]],portal:["t",["Portál výklenku","Pilíře, oblouk a římsa kolem výklenku."],["Portal of the niche","The piers, arch and cornice around the niche."],["Portal der Nische","Pfeiler, Bogen und Gesims um die Nische."]],stitu:["t",["Štít portálu","Zděný štít s oválem nad výklenkem."],["Gable of the portal","The masonry gable with an oval above the niche."],["Giebel des Portals","Der gemauerte Giebel mit einem Oval über der Nische."]],vez:["t",["Radniční věž a zvonička","Věž stojí vlevo od výklenku, vížka na bloku za štítem."],["Town hall tower and bell turret","The tower stands to the left of the niche, the turret on the block behind the gable."],["Rathausturm und Glockentürmchen","Der Turm steht links von der Nische, das Türmchen auf dem Block hinter dem Giebel."]],veznihodiny:["t",["Věžní hodiny","Ciferník na radniční věži, k orloji nepatří."],["Tower clock","A dial on the town hall tower; it does not belong to the astronomical clock."],["Turmuhr","Ein Zifferblatt am Rathausturm, es gehört nicht zur Kunstuhr."]],kram:["t",["Krámky","Řada obchodů s terasou před přízemím radnice. Vývěsky a zboží jsou jen kulisa."],["Shops","A row of shops with a terrace in front of the ground floor of the town hall. Signs and goods are only a backdrop."],["Läden","Eine Reihe von Läden mit Terrasse vor dem Erdgeschoss des Rathauses. Schilder und Waren sind nur Kulisse."]],okno:["t",["Okno radnice","Nad krámky jsou dvě řady oken."],["Window of the town hall","Above the shops are two rows of windows."],["Fenster des Rathauses","Über den Läden liegen zwei Fensterreihen."]],strecha:["t",["Střecha radnice","Za štítem portálu je nízká, výš začíná blok s vlastním štítem."],["Roof of the town hall","Behind the gable of the portal it is low; higher up begins a block with a gable of its own."],["Dach des Rathauses","Hinter dem Giebel des Portals ist es niedrig, darüber beginnt ein Block mit eigenem Giebel."]],vyklenek:["o",["Výklenek orloje","Výklenek ve zdi radnice pochází nejpozději z poloviny 15. století. Stály v něm všechny podoby orloje."],["The niche of the clock","The niche in the town hall wall dates from the middle of the 15th century at the latest. Every version of the clock stood in it."],["Die Nische der Uhr","Die Nische in der Rathausmauer stammt spätestens aus der Mitte des 15. Jahrhunderts. In ihr standen alle Fassungen der Uhr."]],zadni:["h",["Zadní stěna výklenku","Zeď, za kterou stály stroje."],["Back wall of the niche","The wall behind which the movements stood."],["Rückwand der Nische","Die Wand, hinter der die Uhrwerke standen."]],podlaha:["o",["Podlaha výklenku","Dlažba a stupeň před soklem."],["Floor of the niche","The paving and the step before the plinth."],["Boden der Nische","Pflaster und Stufe vor dem Sockel."]],radnice:["t",["Radnice","Severní průčelí do náměstí."],["Town hall","The north front facing the square."],["Rathaus","Die Nordfront zum Platz."]],namesti:["n",["Náměstí","Dlažba před radnicí je jen kulisa."],["The square","The paving in front of the town hall is only a backdrop."],["Der Platz","Das Pflaster vor dem Rathaus ist nur Kulisse."]]};var sl={k:Rs.k,o:["Tvar odečtený z dobových fotografií, barva je domněnka.","Shape read from period photographs; the colour is conjecture.","Form nach zeitgenössischen Fotografien, die Farbe ist eine Vermutung."],d:["Popsali ho současníci, tvar je podle fotografií.","Described by contemporaries; the shape follows photographs.","Von Zeitgenossen beschrieben, die Form folgt Fotografien."],g:["Postoj a oděv jsou podle fotografie. Prostorovou podobu, barvy, boky a záda vytvořil generativní model.","Posture and dress follow a photograph. The three-dimensional shape, the colours, the sides and the back were made by a generative model.","Haltung und Kleidung folgen einer Fotografie. Die räumliche Gestalt, Farben, Seiten und Rücken schuf ein generatives Modell."],m:["Rozvržení je podle fotografie. Obraz vytvořil generativní model, barvy a tváře jsou domněnka.","The composition follows a photograph. The picture was made by a generative model; colours and faces are conjecture.","Die Komposition folgt einer Fotografie. Das Bild schuf ein generatives Modell, Farben und Gesichter sind Vermutung."],n:["Námět je doložený, podobu žádný snímek neukazuje. Obraz vytvořil generativní model.","The subject is documented; no photograph shows what it looked like. The picture was made by a generative model.","Das Thema ist belegt, das Aussehen zeigt keine Fotografie. Das Bild schuf ein generatives Modell."],e:["Podle dochované desky v muzeu. Obraz překreslil generativní model.","After the surviving panel in the museum. The picture was redrawn by a generative model.","Nach der erhaltenen Tafel im Museum. Das Bild zeichnete ein generatives Modell nach."],h:Rs.h,t:Rs.t,v:["Tvar podle fotografií z 60. let 19. století. Snímek z roku 1899 ukazuje totéž.","Shape after photographs of the 1860s. A photograph of 1899 shows the same.","Form nach Fotografien der 1860er Jahre. Eine Aufnahme von 1899 zeigt dasselbe."],p:["Tvar podle fotografií z doby po roce 1926. Barvy a hloubky jsou domněnka.","Shape after photographs taken after 1926. Colours and depths are conjecture.","Form nach Fotografien aus der Zeit nach 1926. Farben und Tiefen sind Vermutung."],x:Rs.n,q:["Podle fotografie a tisku z roku 1900. Jaro a Léto vytvořil generativní model, barvy jsou domněnka.","After a photograph and a print of 1900. Spring and Summer were made by a generative model; the colours are conjecture.","Nach einer Fotografie und einem Druck von 1900. Frühling und Sommer schuf ein generatives Modell, die Farben sind Vermutung."],r:["Trojlístky a barvy jsou podle dochované desky, postavy dětí jsou domněnka.","The trefoils and the colours follow the surviving plate; the figures of the children are conjecture.","Dreipässe und Farben folgen der erhaltenen Tafel, die Kinderfiguren sind Vermutung."],s:["Tvar trojlístků je podle fotografií, barvy a postavy dětí jsou domněnka.","The shape of the trefoils follows photographs; the colours and the figures of the children are conjecture.","Die Form der Dreipässe folgt Fotografien, Farben und Kinderfiguren sind Vermutung."]},rl=new Set(["zadni","radnice","namesti","podlaha","portal","stitu","vez","kram","okno","strecha","stenacis","stenapole","chodnik","prestavba","mriz"]),sv=[...il,[/^(minuty|hodiny|hvezdny|slunecni)_kruzba/,"kruzbacis"],[/^minuty_rucka/,"r_minuty"],[/^minuty_/,"minuty"],[/^hodiny_rucka/,"r_hodiny"],[/^hodiny_/,"hodiny"],[/^hvezdny_rucka/,"r_hvezdny"],[/^hvezdny_kotouc/,"obloha"],[/^hvezdny_/,"hvezdny"],[/^slunecni_rucka/,"r_slunecni"],[/^slunecni_/,"slunecni"],[/^planeta_1/,"merkur"],[/^planeta_2/,"venuse"],[/^planeta_3_mesic/,"mesicek"],[/^planeta_3/,"zeme"],[/^planeta_4/,"mars"],[/^planeta_5/,"jupiter"],[/^planeta_6/,"saturn"],[/^planetarium_slunce/,"slunce"],[/^planetarium_deska/,"planetarium"],[/^planetarium_podklad/,"rohyplan"],[/^planetarium_lemy/,"lemyplan"],[/^ram_ciselniku_0/,"skloplan"],[/^planetarium_osteni/,"osteni"],[/^planetarium_|^ram_ciselniku/,"ramcis"],[/^ciselnikova_stena/,"stenacis"],[/^tordovany|^sloupek_(hlavice|pata)/,"toceny"],[/^kalendar_prstenec/,"prstenec"],[/^kalendar_deska/,"kalendar"],[/^kalendar_rucka_1/,"tyden"],[/^kalendar_rucka_2/,"datum"],[/^kalendar_rucka_3/,"mesicroku"],[/^kalendar_lista_skla/,"sklokal"],[/^kalendar_podklad/,"rohykal"],[/^kalendar_lemy/,"lemykal"],[/^kalendar_/,"kalram"],[/^andel_ukazatel/,"ukazatel"],[/^deska_s_napisem/,"deska"],[/^deska_bocni/,"deskab"],[/^konzola/,"konzola"],[/^malba_dole_L/,"dole_L"],[/^malba_dole_P/,"dole_P"],[/^malba_dole_ram|^stena_(dole|trojuhelnik)/,"stenadole"],[/^sokl/,"sokl"],[/^rimsa_ciselniku/,"ramcis"],[/^andel_[ow]/,"andel"],[/^zvonek/,"zvonek"],[/^fiala/,"fiala"],[/^police_andelu/,"police"],[/^portret_ram|^stred_pozadi/,"stred"],[/^portret/,"portret"],[/^balkon|^police/,"balkon"],[/^dvere/,"dvere"],[/^kraby|^krizova|^kruzb|^osli|^oblouk|^slepa/,"kruzba"],[/^nika_pozadi/,"nika"],[/^stena_pole/,"stenapole"],[/^figura_adam/,"adam"],[/^figura_knez/,"knez"],[/^figura_kohout/,"kohout"],[/^figura_kovar/,"kovar"],[/^figura_kral/,"kralove"],[/^figura_madona/,"madona"],[/^figura_mnich/,"mnich"],[/^figura_pastyrek/,"pastyrek"],[/^figura_rudolf/,"rudolf"],[/^figura_sv_jiri/,"jiri"],[/^figura_tovarys/,"tovarys"],[/^figura_utek/,"utek"],[/^kohout_podstavec/,"kohout"],[/^sloupek_se_zvony|^zvon_/,"zvony"],[/^letopocty|^letopocet/,"letopocty"],[/^malba_horni_L/,"horni_L"],[/^malba_horni_P/,"horni_P"],[/^mesic_(kotouc|obloha)/,"luna"],[/^mesicni_deska/,"mesdeska"],[/^hlavni_tram|^horni_ram|^stitek_ramu|^sloupek_mesice/,"hornir"],[/^malba_bok_L/,"bok_L"],[/^malba_bok_P/,"bok_P"],[/^malba_klenby/,"klenba"],[/^malba_luneta/,"luneta"],[/^prodlouzeni|^zadni_stena/,"zadni"],[/^mriz/,"mriz"],[/^podezdivka/,"podezdivka"],[/^spary_portalu/,"portal"],[/^znak_ve_stitu/,"znak"],[/^chodnik/,"chodnik"],[/^(narozni_kvadry|okno|okna|pruceli|svod)/,"prestavba"],[/^vezicka/,"vezicka"],[/^lucerna/,"lucerna"],[/^markyza/,"markyza"],[/^vez_/,"vlevo"],[/^vyveska/,"vyveska"],[/^namesti/,"namesti"]],Fc={minuty:["d",["Ciferník minut","Dělí se na šedesát minut a má jedinou ručku."],["Minute dial","It is divided into sixty minutes and has a single hand."],["Minutenzifferblatt","Es ist in sechzig Minuten geteilt und hat nur einen Zeiger."]],r_minuty:["o",["Minutová ručka","Oběhne ciferník jednou za hodinu."],["Minute hand","It goes round once an hour."],["Minutenzeiger","Er umläuft das Zifferblatt einmal in der Stunde."]],hodiny:["d",["Ciferník hodin","Hodiny I až XII. Který čas orloj ukazoval, prameny nepíšou, model počítá se středoevropským."],["Hour dial","Hours I to XII. The sources do not say which time the clock kept; the model uses Central European Time."],["Stundenzifferblatt","Stunden I bis XII. Welche Zeit die Uhr zeigte, sagen die Quellen nicht, das Modell rechnet mit mitteleuropäischer Zeit."]],r_hodiny:["o",["Hodinová ručka","Oběhne ciferník jednou za dvanáct hodin."],["Hour hand","It goes round once in twelve hours."],["Stundenzeiger","Er umläuft das Zifferblatt einmal in zwölf Stunden."]],hvezdny:["d",["Hvězdný čas","Ciferník s 24 hodinami hvězdného dne, který je asi o čtyři minuty kratší než sluneční."],["Sidereal time","A dial with the 24 hours of the sidereal day, which is some four minutes shorter than the solar day."],["Sternzeit","Ein Zifferblatt mit den 24 Stunden des Sterntags, der rund vier Minuten kürzer ist als der Sonnentag."]],r_hvezdny:["o",["Ručka hvězdného času","Oběhne ciferník jednou za hvězdný den. V modelu ukazuje místní hvězdný čas Olomouce."],["Hand of sidereal time","It goes round once in a sidereal day. In the model it shows the local sidereal time of Olomouc."],["Zeiger der Sternzeit","Er läuft einmal am Sterntag um. Im Modell zeigt er die örtliche Sternzeit von Olmütz."]],obloha:["d",["Severní obloha","Modrý kotouč se severními hvězdami se otočí jednou za den. Kresba hvězd je náhradní a smysl otáčení je zvolený podle skutečné oblohy."],["The northern sky","The blue disc with the northern stars turns once a day. The drawing of the stars is a substitute, and the sense of rotation is chosen after the real sky."],["Der Nordhimmel","Die blaue Scheibe mit den Sternen des Nordens dreht sich einmal am Tag. Die Zeichnung der Sterne ist ein Ersatz, der Drehsinn ist nach dem wirklichen Himmel gewählt."]],slunecni:["d",["Sluneční čas","Ciferník s 24 hodinami dne, půlnoc je nahoře."],["Solar time","A dial with the 24 hours of the day; midnight is at the top."],["Sonnenzeit","Ein Zifferblatt mit den 24 Stunden des Tages, Mitternacht steht oben."]],r_slunecni:["o",["Ručka slunečního času","Oběhne ciferník jednou za den. Poháněl ji stejný stroj jako hodiny, v modelu proto ukazuje tentýž čas."],["Hand of solar time","It goes round once a day. The same movement drove it as the hours, so in the model it shows the same time."],["Zeiger der Sonnenzeit","Er läuft einmal am Tag um. Ihn trieb dasselbe Werk wie die Stunden, im Modell zeigt er daher dieselbe Zeit."]],planetarium1898:["q",["Planetárium","Čtyři roční doby oddělené tenkými čarami, německé názvy měsíců a zvěrokruh. Znamení jsou proti měsícům otočená o půl roku, protože deska ukazuje Zemi viděnou od Slunce. Jaro a Léto jsou na předloze polonahé, v modelu mají šaty."],["Planetarium","Four seasons divided by thin lines, the German names of the months and the zodiac. The signs are turned by half a year against the months, because the plate shows the Earth as seen from the Sun. Spring and Summer are half naked in the original; in the model they are clothed."],["Planetarium","Vier Jahreszeiten, durch dünne Linien getrennt, die deutschen Monatsnamen und der Tierkreis. Die Zeichen sind gegen die Monate um ein halbes Jahr gedreht, denn die Scheibe zeigt die Erde von der Sonne aus gesehen. Frühling und Sommer sind auf der Vorlage halb nackt, im Modell tragen sie Kleider."]],planetarium1926:["q",["Planetárium","Deska z roku 1898 zůstala, Jaro a Léto mají v modelu proti předloze šaty. Německé názvy měsíců jsou domněnka: na snímcích po roce 1926 jim odpovídá délka slov, písmena se přečíst nedají. Dochovaná deska má názvy české, podle popisu v olomouckém archivu od opravy v roce 1926."],["Planetarium","The plate of 1898 stayed; in the model, unlike the original, Spring and Summer are clothed. The German names of the months are conjecture: on photographs taken after 1926 the lengths of the words agree with them, but the letters cannot be read. The surviving plate has Czech names, according to the Olomouc archives since the repair of 1926."],["Planetarium","Die Scheibe von 1898 blieb, Frühling und Sommer sind im Modell abweichend von der Vorlage bekleidet. Die deutschen Monatsnamen sind eine Vermutung: Auf Aufnahmen nach 1926 passt die Länge der Wörter dazu, die Buchstaben sind nicht lesbar. Die erhaltene Scheibe trägt tschechische Namen, laut Olmützer Archiv seit der Reparatur von 1926."]],slunce:["d",["Slunce","Zlacený kotouč s 36 paprsky na konci osy, asi 22 cm před malovanou deskou. Kolem něj obíhá šest planet. Na desce pod ním je tmavá hvězdice."],["The Sun","A gilded disc with 36 rays at the end of the axle, some 22 cm in front of the painted plate. Six planets revolve around it. On the plate behind it is a dark star."],["Die Sonne","Eine vergoldete Scheibe mit 36 Strahlen am Ende der Achse, rund 22 cm vor der bemalten Tafel. Um sie kreisen sechs Planeten. Auf der Tafel dahinter liegt ein dunkler Stern."]],slunce1926:["d",["Slunce","Zlacený kotouč na konci osy, asi 22 cm před malovanou deskou. Že měl i po roce 1926 stejných 36 paprsků, je domněnka, na snímcích se spočítat nedají."],["The Sun","A gilded disc at the end of the axle, some 22 cm in front of the painted plate. That it kept its 36 rays after 1926 is conjecture; they cannot be counted on the photographs."],["Die Sonne","Eine vergoldete Scheibe am Ende der Achse, rund 22 cm vor der bemalten Tafel. Dass sie auch nach 1926 dieselben 36 Strahlen hatte, ist eine Vermutung, zählen lassen sie sich auf den Aufnahmen nicht."]],merkur:["d",["Merkur","Přední a nejkratší ručka, oběhne Slunce za 88 dní. V květnu 1899 se lišila od skutečné polohy o 22 stupňů."],["Mercury","The foremost and shortest hand; it revolves around the Sun in 88 days. In May 1899 it was 22 degrees away from the true place."],["Merkur","Der vorderste und kürzeste Zeiger, er umläuft die Sonne in 88 Tagen. Im Mai 1899 wich er um 22 Grad vom wahren Ort ab."]],venuse:["d",["Venuše","Druhá ručka zpředu, oběhne Slunce za 225 dní. Místo znamení na ručce je domněnka."],["Venus","The second hand from the front; it revolves around the Sun in 225 days. The place of the sign on the hand is conjecture."],["Venus","Der zweite Zeiger von vorn, er umläuft die Sonne in 225 Tagen. Wo das Zeichen auf dem Zeiger saß, ist eine Vermutung."]],zeme:["d",["Země","Hnědočervená koule oběhne za rok a ukazuje měsíc a znamení. Na druhém konci ručky ji vyvažuje závaží."],["The Earth","The red-brown ball goes round in a year and shows the month and the sign. A weight on the other end of the hand balances it."],["Die Erde","Die rotbraune Kugel läuft in einem Jahr um und zeigt Monat und Zeichen. Ein Gewicht am anderen Ende des Zeigers gleicht sie aus."]],mesicek:["h",["Měsíc u Země","Že kolem Země obíhala malá zlacená koule Měsíce, píšou současníci. V modelu ji oběhne za 27 dní jako skutečný Měsíc."],["The Moon at the Earth","Contemporaries write that a small gilded ball for the Moon revolved around the Earth. In the model it takes 27 days, like the real Moon."],["Der Mond bei der Erde","Dass eine kleine vergoldete Mondkugel um die Erde kreiste, schreiben Zeitgenossen. Im Modell braucht sie 27 Tage wie der wirkliche Mond."]],mars:["d",["Mars","Oběhne Slunce za necelé dva roky. Konec ručky žádný snímek zblízka neukazuje, její délka je domněnka."],["Mars","It revolves around the Sun in a little less than two years. No close photograph shows the end of the hand; its length is conjecture."],["Mars","Er umläuft die Sonne in knapp zwei Jahren. Das Ende des Zeigers zeigt keine Nahaufnahme, seine Länge ist eine Vermutung."]],jupiter:["d",["Jupiter","Oběhne Slunce za necelých dvanáct let. Která ze dvou zadních ruček patřila Jupiteru a která Saturnu, je domněnka, stejně jako jejich délka."],["Jupiter","It revolves around the Sun in a little less than twelve years. Which of the two rear hands was Jupiter and which Saturn is conjecture, and so is their length."],["Jupiter","Er umläuft die Sonne in knapp zwölf Jahren. Welcher der beiden hinteren Zeiger zu Jupiter gehörte und welcher zu Saturn, ist eine Vermutung, ebenso ihre Länge."]],saturn:["d",["Saturn","Oběhne Slunce asi za 29 a půl roku. Která ze dvou zadních ruček patřila Saturnu a která Jupiteru, je domněnka, stejně jako jejich délka. Uran a Neptun na orloji nebyly."],["Saturn","It revolves around the Sun in about 29 and a half years. Which of the two rear hands was Saturn and which Jupiter is conjecture, and so is their length. Uranus and Neptune were not on the clock."],["Saturn","Er umläuft die Sonne in etwa 29 und einem halben Jahr. Welcher der beiden hinteren Zeiger zu Saturn gehörte und welcher zu Jupiter, ist eine Vermutung, ebenso ihre Länge. Uranus und Neptun fehlten auf der Uhr."]],rohyplan:["r",["Malované rohy","V každém rohu je v malovaném trojlístku okřídlené dítě v oblacích. V modelu jsou děti namalované podle dochovaných andělů ze zvonkohry."],["Painted corners","In each corner a winged child in clouds is painted in a trefoil. In the model the children follow the surviving angels of the carillon."],["Gemalte Ecken","In jeder Ecke sitzt in einem gemalten Dreipass ein geflügeltes Kind in Wolken. Im Modell sind die Kinder nach den erhaltenen Engeln des Glockenspiels gemalt."]],lemyplan:["o",["Obruby planetária","Vystouplé lišty kolem měsíců a kolem zvěrokruhu. Jejich výška je domněnka."],["Rims of the planetarium","Raised mouldings around the months and around the zodiac. Their height is conjecture."],["Ränder des Planetariums","Erhabene Leisten um die Monate und um den Tierkreis. Ihre Höhe ist eine Vermutung."]],kruzbacis:["o",["Kružba v rohu ciferníku","Tenká zlacená řezba mezi ciferníkem a rámem. Její síla je domněnka."],["Tracery in the corner of the dial","Thin gilded carving between the dial and its frame. Its thickness is conjecture."],["Maßwerk in der Ecke des Zifferblatts","Dünne vergoldete Schnitzerei zwischen Zifferblatt und Rahmen. Ihre Stärke ist eine Vermutung."]],skloplan:["d",["Sklo planetária","Zlacený rám drží tabuli skla přes celé pole. V modelu zrcadlí jen slabě, aby deska zůstala čitelná. Že bylo těsně před Sluncem, je domněnka."],["Glass of the planetarium","The gilded frame holds a pane of glass over the whole field. In the model it reflects only faintly, so that the plate stays legible. That it was just in front of the Sun is conjecture."],["Glas des Planetariums","Der vergoldete Rahmen hält eine Glasscheibe über dem ganzen Feld. Im Modell spiegelt sie nur schwach, damit die Tafel lesbar bleibt. Dass sie dicht vor der Sonne lag, ist eine Vermutung."]],osteni:["o",["Zapuštěné pole","Malovaná deska leží asi 16 cm za lícem stěny. Vychází to ze čtyř fotografií, s přesností na 2 cm. Bednění kolem pole je domněnka."],["The recessed field","The painted plate lies some 16 cm behind the face of the wall. This follows from four photographs, to within 2 cm. The boarding round the field is conjecture."],["Das vertiefte Feld","Die bemalte Tafel liegt rund 16 cm hinter der Wandfläche. Das ergibt sich aus vier Fotografien, auf 2 cm genau. Die Verschalung um das Feld ist eine Vermutung."]],ramcis:["o",["Rámy ciferníků","Lišty a římsy ciferníkového patra."],["Frames of the dials","The mouldings and cornices of the dial storey."],["Rahmen der Zifferblätter","Leisten und Gesimse des Zifferblattgeschosses."]],stenacis:["o",["Stěna ciferníkového patra","Dřevěná stěna, za planetáriem stál hlavní stroj."],["Wall of the dial storey","The wooden wall; the main movement stood behind the planetarium."],["Wand des Zifferblattgeschosses","Die hölzerne Wand, hinter dem Planetarium stand das Hauptwerk."]],toceny:["o",["Točený sloupek","Na krajích ciferníkového patra."],["Twisted column","At the edges of the dial storey."],["Gedrehte Säule","An den Rändern des Zifferblattgeschosses."]],prstenec1898:["d",["Prstenec dnů","Má 365 polí a každou půlnoc se posune o jedno po směru hodin. Devětadvacátého února stojí. Jména svatých, která u čísel stála, v modelu chybějí."],["Ring of the days","It has 365 fields and moves on by one, clockwise, every midnight. On 29 February it stands still. The names of the saints beside the numbers are missing in the model."],["Ring der Tage","Er hat 365 Felder und rückt jede Mitternacht um eines im Uhrzeigersinn weiter. Am 29. Februar steht er. Die Heiligennamen neben den Zahlen fehlen im Modell."]],prstenec1926:["d",["Prstenec dnů","Má 365 polí a každou půlnoc se posune o jedno po směru hodin. Devětadvacátého února stojí. Jména svatých chybějí, na snímcích po roce 1926 se text nedá přečíst."],["Ring of the days","It has 365 fields and moves on by one, clockwise, every midnight. On 29 February it stands still. The names of the saints are missing; the text cannot be read on photographs taken after 1926."],["Ring der Tage","Er hat 365 Felder und rückt jede Mitternacht um eines im Uhrzeigersinn weiter. Am 29. Februar steht er. Die Heiligennamen fehlen, auf Aufnahmen nach 1926 ist der Text nicht lesbar."]],kalendar1898:["d",["Pevný střed kalendáře","Čtyři malé kruhy: vlevo den v týdnu, vpravo datum, dole měsíc a nahoře fáze Měsíce. Jak se fáze měnila, prameny nepíšou, proto je tu jen nakreslená."],["Fixed centre of the calendar","Four small circles: on the left the day of the week, on the right the date, below the month and above the phase of the Moon. The sources do not say how the phase changed, so here it is only drawn."],["Feste Mitte des Kalenders","Vier kleine Kreise: links der Wochentag, rechts das Datum, unten der Monat und oben die Mondphase. Wie sich die Phase änderte, sagen die Quellen nicht, hier ist sie nur gezeichnet."]],kalendar1926:["d",["Pevný střed kalendáře","Den v týdnu, datum, měsíc a fáze Měsíce. Německé popisy jsou po roce 1926 domněnka, české jsou doložené až na kalendáři z roku 1955."],["Fixed centre of the calendar","Day of the week, date, month and phase of the Moon. German lettering after 1926 is conjecture; Czech is documented only on the calendar of 1955."],["Feste Mitte des Kalenders","Wochentag, Datum, Monat und Mondphase. Deutsche Beschriftung nach 1926 ist eine Vermutung, tschechische ist erst am Kalender von 1955 belegt."]],tyden:["o",["Den v týdnu","Ručka přeskočí o půlnoci na další den, neděle je nahoře."],["Day of the week","The hand moves to the next day at midnight; Sunday is at the top."],["Wochentag","Der Zeiger rückt um Mitternacht auf den nächsten Tag, Sonntag steht oben."]],datum:["o",["Datum","Dny 1 až 31. Kotouč se zářezy, který se otočil jednou za čtyři roky, posouval ručku správně i na konci kratších měsíců."],["Date","Days 1 to 31. A notched disc that turned once in four years moved the hand correctly even at the end of the shorter months."],["Datum","Tage 1 bis 31. Eine Scheibe mit Einschnitten, die sich einmal in vier Jahren drehte, führte den Zeiger auch am Ende kürzerer Monate richtig."]],mesicroku:["o",["Měsíc v roce","Ručka postoupí s prvním dnem měsíce, prosinec je nahoře."],["Month","The hand moves on the first day of the month; December is at the top."],["Monat","Der Zeiger rückt am ersten Tag des Monats weiter, Dezember steht oben."]],rohykal:["s",["Malované rohy kalendáře","Trojlístky s okřídlenými dětmi v oblacích, dole jsou obrácené. Podobu dětí má model od dochovaných andělů ze zvonkohry."],["Painted corners of the calendar","Trefoils with winged children in clouds; the lower ones are turned upside down. In the model the children follow the surviving angels of the carillon."],["Gemalte Ecken des Kalenders","Dreipässe mit geflügelten Kindern in Wolken, unten stehen sie auf dem Kopf. Im Modell folgen die Kinder den erhaltenen Engeln des Glockenspiels."]],lemykal:["o",["Obruby kalendáře","Vystouplé lišty kolem čtyř malých kruhů a kolem prstence dnů. Jejich výška je domněnka."],["Rims of the calendar","Raised mouldings around the four small circles and around the ring of the days. Their height is conjecture."],["Ränder des Kalenders","Erhabene Leisten um die vier kleinen Kreise und um den Ring der Tage. Ihre Höhe ist eine Vermutung."]],kalram:["o",["Rám kalendáře","Pevná deska a obruč kolem otočného prstence."],["Frame of the calendar","The fixed board and hoop around the turning ring."],["Rahmen des Kalenders","Feste Tafel und Reif um den drehbaren Ring."]],sklokal:["p",["Sklo kalendáře","Na snímku se přes celé čtvercové pole odráží náměstí, kalendář tedy byl zasklený. Pro rok 1898 to žádný pramen neříká."],["Glass of the calendar","On the photograph the square is reflected across the whole field, so the calendar was under glass. No source says so for 1898."],["Glas des Kalenders","Auf der Aufnahme spiegelt sich der Platz über das ganze Feld, der Kalender war also verglast. Für 1898 sagt das keine Quelle."]],ukazatel:["g",["Anděl s tyčkou","Zlacenou tyčkou ukazuje dnešní den. Podle popisů měl dvě tváře jako Janus, v modelu má jednu."],["Angel with a rod","The gilded rod points to the day. According to the descriptions the angel had two faces like Janus; in the model it has one."],["Engel mit dem Stab","Sein vergoldeter Stab zeigt den Tag. Nach den Beschreibungen hatte er zwei Gesichter wie Janus, im Modell hat er eines."]],deska:["d",["Deska s nápisem","Mramorová deska s Goethovým veršem „Was du ererbt von deinen Vätern hast, erwirb es, um es zu besitzen“ a poděkováním za obnovu. Písmo je kreslené nově."],["Inscribed tablet","A marble tablet with Goethe’s verse “Was du ererbt von deinen Vätern hast, erwirb es, um es zu besitzen” and thanks for the renewal. The lettering is newly drawn."],["Inschrifttafel","Eine Marmortafel mit Goethes Vers „Was du ererbt von deinen Vätern hast, erwirb es, um es zu besitzen“ und dem Dank für die Erneuerung. Die Schrift ist neu gezeichnet."]],deskab:["p",["Tmavá deska","Na snímku jsou na ní světlé řádky, které se nedají přečíst. V modelu proto zůstala prázdná."],["Dark tablet","The photograph shows light lines on it that cannot be read, so it stays blank in the model."],["Dunkle Tafel","Die Aufnahme zeigt darauf helle Zeilen, die sich nicht lesen lassen. Im Modell blieb sie daher leer."]],konzola:["o",["Konzola s volutou","Má stejný obrys jako konzoly barokního orloje, nejspíš tedy zůstala z něj."],["Bracket with a volute","It has the same outline as the brackets of the Baroque clock and was probably kept from it."],["Konsole mit Volute","Sie hat denselben Umriss wie die Konsolen der barocken Uhr und stammt wohl von ihr."]],sokl:["o",["Sokl","Nese kalendář a celou dřevěnou stěnu orloje."],["Plinth","It carries the calendar and the whole wooden front of the clock."],["Sockel","Er trägt den Kalender und die ganze hölzerne Schauwand."]],stenadole1898:["o",["Dolní stěna","Stěna vedle kalendáře, na které visí obrazy k pověsti o mistrovi."],["Lower wall","The wall beside the calendar with the pictures of the legend of the master."],["Untere Wand","Die Wand neben dem Kalender mit den Bildern zur Sage vom Meister."]],stenadole1926:["o",["Dolní stěna","Stěna vedle kalendáře. Obrazy dostaly po roce 1926 světlé rámy."],["Lower wall","The wall beside the calendar. After 1926 the pictures had light frames."],["Untere Wand","Die Wand neben dem Kalender. Nach 1926 hatten die Bilder helle Rahmen."]],dole_L1898:["m",["Mistr Pohl v dílně","Podle pověsti postavil první orloj kolem roku 1420 Anton Pohl. Bitterlich mu dal tvář starosty Josefa Engela. Prameny takového hodináře neznají."],["Master Pohl in his workshop","According to legend Anton Pohl built the first clock around 1420. Bitterlich gave him the face of mayor Josef Engel. The sources know no such clockmaker."],["Meister Pohl in der Werkstatt","Der Sage nach baute Anton Pohl um 1420 die erste Uhr. Bitterlich gab ihm das Gesicht des Bürgermeisters Josef Engel. Die Quellen kennen keinen solchen Uhrmacher."]],dole_P1898:["m",["Oslepený mistr","Podle pověsti dala rada mistra oslepit, aby jinde nepostavil druhý takový orloj, a on svůj stroj zničil. Mladík před ním představuje Závist."],["The blinded master","According to legend the council had the master blinded so that he could not build another such clock elsewhere, and he destroyed his work. The youth before him stands for Envy."],["Der geblendete Meister","Der Sage nach ließ der Rat den Meister blenden, damit er anderswo keine zweite solche Uhr baue, und er zerstörte sein Werk. Der Jüngling vor ihm stellt den Neid dar."]],dole_L1926:["n",["Mistr Hanuš, práce tvořivá","Köhler namaloval pověst o staviteli orloje znovu. Na snímku je obraz za mříží skoro nečitelný."],["Master Hanuš, creative work","Köhler painted the legend of the builder of the clock anew. On the photograph the picture behind the grille can hardly be made out."],["Meister Hanuš, schaffende Arbeit","Köhler malte die Sage vom Erbauer der Uhr neu. Auf der Aufnahme ist das Bild hinter dem Gitter kaum zu erkennen."]],dole_P1926:["n",["Mistr Hanuš, práce ničivá","Protějšek levého obrazu: mistr své dílo ničí."],["Master Hanuš, destructive work","The counterpart of the picture on the left: the master destroys his work."],["Meister Hanuš, zerstörende Arbeit","Das Gegenstück zum linken Bild: Der Meister zerstört sein Werk."]],andel:["k",["Anděl zvonkohry","Jeden ze šestnácti andělů, většina pochází ze starého orloje. Hru jen předstírali. Kteří seděli na kterém místě, je u prostředních řad domněnka."],["Angel of the carillon","One of sixteen angels, most of them taken over from the old clock. They only pretended to play. Which of them sat where is conjecture in the middle rows."],["Engel des Glockenspiels","Einer von sechzehn Engeln, die meisten stammen von der alten Uhr. Sie spielten nur zum Schein. Wer in den mittleren Reihen wo saß, ist eine Vermutung."]],zvonek:["o",["Zvonek u anděla","Podle popisu je dřevěný. Melodii hrálo šestnáct skutečných zvonů za stěnou, do každého bila dvě kladiva."],["Bell beside an angel","According to a description it is made of wood. The melody was played by sixteen real bells behind the wall, each struck by two hammers."],["Glocke beim Engel","Nach einer Beschreibung ist sie aus Holz. Die Melodie spielten sechzehn echte Glocken hinter der Wand, jede mit zwei Hämmern."]],police:["o",["Police andělů","Tři patra s řezanou krajkou."],["Shelves of the angels","Three tiers with carved lace."],["Borde der Engel","Drei Stockwerke mit geschnitzter Spitze."]],stred:["o",["Střední pole","Stěna za anděly a portrétem."],["Central field","The wall behind the angels and the portrait."],["Mittelfeld","Die Wand hinter den Engeln und dem Bildnis."]],fiala:["o",["Fiála","Štíhlá gotická věžička s kraby a křížovou kyticí. Na líci jsou čtyři."],["Pinnacle","A slender Gothic turret with crockets and a finial. There are four on the front."],["Fiale","Ein schlankes gotisches Türmchen mit Krabben und Kreuzblume. An der Schauseite stehen vier."]],portret1898:["m",["Marie Terezie","Portrét v životní velikosti na místě, kde panovnice visela už před rokem 1811."],["Maria Theresa","A life-size portrait in the place where her picture had hung before 1811."],["Maria Theresia","Ein lebensgroßes Bildnis an der Stelle, an der ihr Bild schon vor 1811 hing."]],portret1926:["e",["Alegorie Moravy","Köhlerův obraz nahradil Marii Terezii. Žena v knížecí koruně drží štít s šachovanou orlicí. Deska se dochovala i se stopami střel z května 1945."],["Allegory of Moravia","Köhler’s picture replaced Maria Theresa. A woman in a princely crown holds a shield with the chequered eagle. The panel survives, with bullet marks from May 1945."],["Allegorie Mährens","Köhlers Bild ersetzte Maria Theresia. Eine Frau mit Fürstenkrone hält einen Schild mit dem geschachten Adler. Die Tafel ist erhalten, mit Einschüssen vom Mai 1945."]],jiri:["g",["Svatý Jiří s drakem","Stál uprostřed levé strany a nehýbal se."],["Saint George and the dragon","He stood in the middle of the left side and did not move."],["Heiliger Georg mit dem Drachen","Er stand in der Mitte der linken Seite und bewegte sich nicht."]],rudolf:["g",["Rudolf Habsburský s koněm","Podle pověsti přenechal koně knězi, který nesl svátost nemocnému. Při první polední skladbě skupina obcházela, v modelu stojí."],["Rudolf of Habsburg with his horse","According to legend he gave his horse to a priest who was carrying the sacrament to a sick man. The group moved round during the first tune at noon; in the model it stands still."],["Rudolf von Habsburg mit dem Pferd","Der Sage nach überließ er sein Pferd einem Priester, der einem Kranken das Sakrament brachte. Beim ersten Stück am Mittag zog die Gruppe um, im Modell steht sie still."]],knez:["g",["Kněz s ministrantem","Druhá část skupiny s Rudolfem Habsburským."],["Priest with a server","The second part of the group with Rudolf of Habsburg."],["Priester mit Ministrant","Der zweite Teil der Gruppe mit Rudolf von Habsburg."]],adam:["h",["Adam a Eva","Že tu byli, je doložené. Snímek zblízka se nenašel, proto je tu jen jednoduchý náhradní tvar."],["Adam and Eve","That they were here is documented. No close photograph has been found, so there is only a simple substitute shape."],["Adam und Eva","Dass sie hier standen, ist belegt. Eine Nahaufnahme fand sich nicht, daher steht hier nur eine einfache Ersatzform."]],tovarys:["h",["Tovaryš","Oběma kladívky bil čtvrti. Podle popisu měl podobu malíře Bitterlicha, rekonstrukce ji nenapodobuje. Oděv a tvář vytvořil generativní model."],["Journeyman","He struck the quarters with two hammers. According to a description he had the features of the painter Bitterlich; the reconstruction does not imitate them. Dress and face were made by a generative model."],["Geselle","Er schlug mit zwei Hämmern die Viertel. Nach einer Beschreibung trug er die Züge des Malers Bitterlich, die Rekonstruktion ahmt sie nicht nach. Kleidung und Gesicht schuf ein generatives Modell."]],kovar:["g",["Kovář","Kladivem odbíjel hodiny. Podle popisu měl podobu starosty Josefa Engela."],["Smith","He struck the hours with his hammer. According to a description he had the features of mayor Josef Engel."],["Schmied","Er schlug mit dem Hammer die Stunden. Nach einer Beschreibung trug er die Züge des Bürgermeisters Josef Engel."]],zvony:["o",["Zvony na sloupku","Na malé zvony vlevo nahoře bili tovaryš a kovář."],["Bells on a post","The small bells at the top left were struck by the journeyman and the smith."],["Glocken am Pfosten","Auf die kleinen Glocken links oben schlugen Geselle und Schmied."]],madona:["g",["Trůnící Madona","Seděla uprostřed pravé strany a nehýbala se."],["Enthroned Madonna","She sat in the middle of the right side and did not move."],["Thronende Madonna","Sie saß in der Mitte der rechten Seite und bewegte sich nicht."]],kralove:["g",["Tři králové","Při druhé polední skladbě obcházeli trůn Madony. V modelu stojí, který z nich je zrovna v okně, je domněnka."],["The Three Kings","They walked round the Madonna’s throne during the second tune at noon. In the model they stand still; which of them is just at the window is conjecture."],["Die Heiligen Drei Könige","Beim zweiten Stück am Mittag umschritten sie den Thron der Madonna. Im Modell stehen sie still, wer gerade am Fenster steht, ist eine Vermutung."]],utek:["k",["Útěk do Egypta","Skupina nad Madonou, vyjížděla při druhé polední skladbě."],["Flight into Egypt","The group above the Madonna; it came out during the second tune at noon."],["Flucht nach Ägypten","Die Gruppe über der Madonna, sie erschien beim zweiten Stück am Mittag."]],pastyrek:["g",["Pastýřek","Po odbití poledne zahrál na šalmaj. Šest krátkých skladeb pro něj složil Wladimir Labler."],["Shepherd boy","After noon had struck he played his shawm. Wladimir Labler wrote six short pieces for him."],["Hirtenknabe","Nach dem Mittagsschlag spielte er auf der Schalmei. Sechs kurze Stücke schrieb Wladimir Labler für ihn."]],mnich:["g",["Mnich","Stařec odpočítával na růženci hodiny, které kovář odbíjel."],["Monk","The old man counted on his rosary the hours struck by the smith."],["Mönch","Der Greis zählte am Rosenkranz die Stunden, die der Schmied schlug."]],kohout:["g",["Kohout","Polední hru zakončil trojím zakokrháním. Měl vlastní stroj."],["Cock","It ended the noon performance by crowing three times. It had a movement of its own."],["Hahn","Er beschloss das Mittagsspiel mit dreimaligem Krähen. Er hatte ein eigenes Werk."]],balkon:["o",["Balkon","Římsa s řezanou krajkou, na které stojí figury."],["Balcony","A cornice with carved lace on which the figures stand."],["Balkon","Ein Gesims mit geschnitzter Spitze, auf dem die Figuren stehen."]],dvere:["o",["Okno pro figury","Oblouk s vimperkem, ve kterém se objevovaly pohyblivé figury."],["Window for the figures","A gabled arch in which the moving figures appeared."],["Fenster für die Figuren","Ein Bogen mit Wimperg, in dem die beweglichen Figuren erschienen."]],kruzba:["o",["Kružby a oslí oblouk","Novogotická řezba, kterou podle Dammerova návrhu vyřezal Franz Celler."],["Tracery and ogee arch","Neo-Gothic carving by Franz Celler after a design by Robert Dammer."],["Maßwerk und Kielbogen","Neugotische Schnitzerei von Franz Celler nach einem Entwurf Robert Dammers."]],nika:["h",["Tmavé pozadí","Prostor za figurami. Dráhy, po kterých jezdily, v modelu nejsou."],["Dark background","The space behind the figures. The tracks on which they moved are not in the model."],["Dunkler Hintergrund","Der Raum hinter den Figuren. Die Bahnen, auf denen sie fuhren, sind nicht im Modell."]],stenapole:["o",["Stěna figurálního patra","Dřevěná stěna s okny pro figury."],["Wall of the figure storey","The wooden wall with windows for the figures."],["Wand des Figurengeschosses","Die hölzerne Wand mit Fenstern für die Figuren."]],letopocty1898:["d",["Letopočty 1420–1898","Rok, do kterého pověst klade první orloj, a rok nového. Po stranách dva malé štítky, jejich barvy jsou domněnka."],["The years 1420–1898","The year in which legend places the first clock and the year of the new one. The colours of the two small shields are conjecture."],["Jahreszahlen 1420–1898","Das Jahr, in das die Sage die erste Uhr setzt, und das Jahr der neuen. Die Farben der beiden kleinen Schilde sind eine Vermutung."]],letopocty1926:["d",["Letopočty 1420–1898 a 1926","Pod starší letopočty přibyly zlacené číslice roku, kdy orloj přemaloval Jano Köhler."],["The years 1420–1898 and 1926","Below the older years, gilded figures were added for the year in which Jano Köhler repainted the clock."],["Jahreszahlen 1420–1898 und 1926","Unter die älteren Jahreszahlen kamen vergoldete Ziffern für das Jahr, in dem Jano Köhler die Uhr neu ausmalte."]],mesdeska1898:["m",["Deska s Lunou","Krycí deska z roku 1898 se dochovala. Lunu od Bitterlicha na ní roku 1926 překryl nový nátěr, její podoba je proto podle fotografie a barvy přibližně podle malovaného terče z roku 1898. Hruď na předlohách odhalenou zakrývá v modelu látka."],["Board with Luna","The cover board of 1898 has survived. In 1926 Bitterlich’s Luna was painted over, so her look follows a photograph and her colours roughly a painted shooting target of 1898. Her chest, bare in both, is draped in the model."],["Tafel mit Luna","Die Deckplatte von 1898 ist erhalten. Bitterlichs Luna wurde 1926 übermalt, ihr Aussehen folgt daher einer Fotografie, die Farben ungefähr einer gemalten Schützenscheibe von 1898. Die auf beiden entblößte Brust ist im Modell verhüllt."]],mesdeska1926:["d",["Krycí deska měsíčního okna","Köhler dal desce z roku 1898 modrý, šedý a nakonec černý nátěr. Deska se dochovala v olomouckém muzeu."],["Cover board of the Moon window","Köhler gave the board of 1898 a blue, a grey and finally a black coat. It survives in the Olomouc museum."],["Deckplatte des Mondfensters","Köhler gab der Tafel von 1898 einen blauen, einen grauen und zuletzt einen schwarzen Anstrich. Sie ist im Olmützer Museum erhalten."]],luna1898:["o",["Měsíc","Měsíc s malovanou tváří za hrby desky. Co viditelné není, je domyšlené. Jak se otáčel, prameny nepíšou, proto stojí."],["The Moon","The Moon with a painted face behind the humps of the board. What cannot be seen is made up. The sources do not say how it turned, so it stands still."],["Der Mond","Der Mond mit gemaltem Gesicht hinter den Höckern der Tafel. Was nicht zu sehen ist, ist ergänzt. Wie er sich drehte, sagen die Quellen nicht, daher steht er still."]],luna1926:["o",["Měsíc","Srpek je podle jednoho ze snímků po roce 1926. Jak se kotouč otáčel, prameny nepíšou, proto stojí."],["The Moon","The crescent follows one of the photographs taken after 1926. The sources do not say how the disc turned, so it stands still."],["Der Mond","Die Sichel folgt einer der Aufnahmen nach 1926. Wie sich die Scheibe drehte, sagen die Quellen nicht, daher steht sie still."]],hornir:["o",["Rámy horních obrazů","Dřevěné rámy kolem horních obrazů a měsíčního okna."],["Frames of the upper pictures","Wooden frames around the upper pictures and the Moon window."],["Rahmen der oberen Bilder","Holzrahmen um die oberen Bilder und das Mondfenster."]],horni_L1898:["m",["Skupina u balustrády","Bitterlichovy postavy ve starých krojích se opírají o gotické zábradlí."],["Group at the balustrade","Bitterlich’s figures in old costume lean on a Gothic parapet."],["Gruppe an der Balustrade","Bitterlichs Figuren in alter Tracht lehnen an einer gotischen Brüstung."]],horni_P1898:["m",["Skupina u balustrády","Protějšek levého obrazu, tři muži v rozhovoru."],["Group at the balustrade","The counterpart of the picture on the left, three men in conversation."],["Gruppe an der Balustrade","Das Gegenstück zum linken Bild, drei Männer im Gespräch."]],horni_L1926:["m",["Olomoučtí měšťané","Köhlerovy postavy v krojích ze 14. až 19. století, za nimi věž svatého Mořice."],["Townspeople of Olomouc","Köhler’s figures in costumes of the 14th to 19th centuries, behind them the tower of Saint Maurice."],["Olmützer Bürger","Köhlers Figuren in Trachten des 14. bis 19. Jahrhunderts, hinter ihnen der Turm von Sankt Mauritz."]],horni_P1926:["e",["Olomoučtí měšťané","Köhlerovy postavy v krojích ze 14. až 19. století, za nimi sloup Nejsvětější Trojice."],["Townspeople of Olomouc","Köhler’s figures in costumes of the 14th to 19th centuries, behind them the Holy Trinity Column."],["Olmützer Bürger","Köhlers Figuren in Trachten des 14. bis 19. Jahrhunderts, hinter ihnen die Dreifaltigkeitssäule."]],luneta1898:["n",["Strabón a Ptolemaios","Dva antičtí zeměpisci u glóbu."],["Strabo and Ptolemy","The two ancient geographers at a globe."],["Strabo und Ptolemäus","Die beiden antiken Geographen an einem Globus."]],luneta1926:["n",["Strabón a Ptolemaios","Pod obrazem stojí STRABO : PTOLOMEUS. Nápis a členění stěny ukazuje fotografie, malba sama je na ní tmavá."],["Strabo and Ptolemy","Below the picture stands STRABO : PTOLOMEUS. The photograph shows the inscription and the division of the wall; the painting itself is dark."],["Strabo und Ptolemäus","Unter dem Bild steht STRABO : PTOLOMEUS. Die Aufnahme zeigt Inschrift und Gliederung der Wand, die Malerei selbst ist darauf dunkel."]],klenba1898:["n",["Apollo s Múzou a Pegasem","Bitterlichova malba na klenbě převzala námět barokní výzdoby."],["Apollo with a Muse and Pegasus","Bitterlich’s painting on the vault took up the subject of the Baroque decoration."],["Apollo mit Muse und Pegasus","Bitterlichs Gemälde im Gewölbe übernahm das Thema der barocken Ausmalung."]],klenba1926:["o",["Klenba s kružbou","Tmavá plocha se světlou malovanou kružbou, překreslená z fotografie."],["Vault with tracery","A dark surface with light painted tracery, redrawn from a photograph."],["Gewölbe mit Maßwerk","Eine dunkle Fläche mit hell gemaltem Maßwerk, nach einer Fotografie gezeichnet."]],bok_L1898:["n",["Umění a vědy vlevo","Shora Aritmetika, Astronomie, Architektura s Mechanikou a Hudba. Už roku 1899 byly boční malby zase poškozené."],["Arts and sciences on the left","From the top Arithmetic, Astronomy, Architecture with Mechanics, and Music. By 1899 the side paintings were damaged again."],["Künste und Wissenschaften links","Von oben Arithmetik, Astronomie, Architektur mit Mechanik und Musik. Schon 1899 waren die seitlichen Malereien wieder beschädigt."]],bok_P1898:["n",["Umění a vědy vpravo","Shora Rétorika, Geografie s Geometrií, Gramatika a Píle."],["Arts and sciences on the right","From the top Rhetoric, Geography with Geometry, Grammar, and Diligence."],["Künste und Wissenschaften rechts","Von oben Rhetorik, Geographie mit Geometrie, Grammatik und Fleiß."]],bok_L1926:["n",["Umění a vědy vlevo","Köhler obrazy zmenšil, zarámoval a opatřil nápisy. Pořadí polí je domněnka a portrét starosty Engela, který tu byl také, v modelu chybí."],["Arts and sciences on the left","Köhler made the pictures smaller, framed them and gave them captions. Their order is conjecture, and the portrait of mayor Engel, which was here too, is missing in the model."],["Künste und Wissenschaften links","Köhler verkleinerte die Bilder, rahmte sie und versah sie mit Inschriften. Ihre Reihenfolge ist eine Vermutung, das Bildnis des Bürgermeisters Engel, das auch hier war, fehlt im Modell."]],bok_P1926:["n",["Umění a vědy vpravo","Köhler obrazy zmenšil, zarámoval a opatřil nápisy. Pořadí polí je domněnka a portrét starosty Fischera, který tu byl také, v modelu chybí."],["Arts and sciences on the right","Köhler made the pictures smaller, framed them and gave them captions. Their order is conjecture, and the portrait of mayor Fischer, which was here too, is missing in the model."],["Künste und Wissenschaften rechts","Köhler verkleinerte die Bilder, rahmte sie und versah sie mit Inschriften. Ihre Reihenfolge ist eine Vermutung, das Bildnis des Bürgermeisters Fischer, das auch hier war, fehlt im Modell."]],zadni:["h",["Zadní stěna výklenku","Zeď, za kterou stály stroje."],["Back wall of the niche","The wall behind which the movements stood."],["Rückwand der Nische","Die Wand, hinter der die Uhrwerke standen."]],podlaha:["v",["Podlaha výklenku","Dlažba za mříží."],["Floor of the niche","The paving behind the grille."],["Boden der Nische","Das Pflaster hinter dem Gitter."]],mriz:["d",["Mříž","Kovaná gotická mříž od Johanna Lefendy podle Dammerova výkresu. Podrobnosti dolního pásu jsou domněnka."],["Grille","A wrought Gothic grille by Johann Lefenda after a drawing by Robert Dammer. The details of the lower band are conjecture."],["Gitter","Ein geschmiedetes gotisches Gitter von Johann Lefenda nach einer Zeichnung Robert Dammers. Einzelheiten des unteren Bandes sind Vermutung."]],podezdivka:["o",["Podezdívka mříže","Kamenná zídka s patkami pod sloupky mříže."],["Base of the grille","A low stone wall with footings under the posts of the grille."],["Sockel des Gitters","Eine niedrige Steinmauer mit Füßen unter den Pfosten des Gitters."]],znak1898:["h",["Městský znak ve štítu","Šachovaná orlice s písmeny F. M. T. je doložená, kresba je převzatá z orlice z doby po roce 1926."],["Town arms in the gable","The chequered eagle with the letters F. M. T. is documented; the drawing is taken from the eagle of the time after 1926."],["Stadtwappen im Giebel","Der geschachte Adler mit den Buchstaben F. M. T. ist belegt, die Zeichnung ist vom Adler aus der Zeit nach 1926 übernommen."]],znak1926:["p",["Městský znak ve štítu","Šachovaná orlice s písmeny S P Q O. Horní část je na snímku uříznutá, hlavy a horní křídla jsou proto domněnka."],["Town arms in the gable","The chequered eagle with the letters S P Q O. The photograph cuts off the upper part, so the head and the upper wings are conjecture."],["Stadtwappen im Giebel","Der geschachte Adler mit den Buchstaben S P Q O. Der obere Teil ist auf der Aufnahme abgeschnitten, Kopf und obere Flügel sind daher Vermutung."]],portal:["v",...Pn.portal.slice(1)],stitu:["v",...Pn.stitu.slice(1)],vez:Pn.vez,veznihodiny:Pn.veznihodiny,okno:Pn.okno,strecha:Pn.strecha,radnice:Pn.radnice,namesti:["x",...Pn.namesti.slice(1)],kram1898:["v",["Krámky","Řada obchodů s terasou před přízemím radnice. Vývěsky a zboží jsou jen kulisa."],["Shops","A row of shops with a terrace in front of the ground floor of the town hall. Signs and goods are only a backdrop."],["Läden","Eine Reihe von Läden mit Terrasse vor dem Erdgeschoss des Rathauses. Schilder und Waren sind nur Kulisse."]],kram1926:["t",["Krámky vpravo","Krámek se zábradlím vpravo od portálu zůstal, krámky vlevo zmizely."],["Shops on the right","The shop with the railing to the right of the portal stayed; those on the left were gone."],["Läden rechts","Der Laden mit dem Geländer rechts vom Portal blieb, die Läden links waren verschwunden."]],chodnik:["p",["Chodník","Deskový chodník s obrubníkem, dlažba náměstí je o 14 cm výš než v 19. století."],["Pavement","A slab pavement with a kerb; the paving of the square lies 14 cm higher than in the 19th century."],["Gehsteig","Ein Plattenweg mit Bordstein, das Pflaster des Platzes liegt 14 cm höher als im 19. Jahrhundert."]],prestavba:["p",["Přestavěné průčelí","Obě okna, nárožní kvádry a svod vedle portálu jsou z přestavby radnice v letech 1902 až 1904."],["Rebuilt front","Both windows, the quoins and the drainpipe beside the portal date from the rebuilding of the town hall in 1902–1904."],["Umgebaute Fassade","Beide Fenster, die Eckquader und das Fallrohr neben dem Portal stammen vom Umbau des Rathauses 1902 bis 1904."]],vezicka:["p",["Věžička nad svodem","Její špička leží nad okrajem obou fotografií, je proto domyšlená."],["Turret above the drainpipe","Its top lies above the edge of both photographs and is made up."],["Türmchen über dem Fallrohr","Die Spitze liegt über dem Rand beider Aufnahmen und ist ergänzt."]],lucerna:["p",["Lucerna","Místo na kraji chodníku je odečtené ze dvou fotografií."],["Street lamp","Its place at the edge of the pavement was read from two photographs."],["Laterne","Ihr Platz am Rand des Gehsteigs ist aus zwei Aufnahmen abgelesen."]],markyza:["p",["Markýza krámku","Stínila vchod do krámku vpravo od portálu."],["Awning of the shop","It shaded the door of the shop to the right of the portal."],["Markise des Ladens","Sie beschattete die Tür des Ladens rechts vom Portal."]],vlevo:["p",["Zeď vlevo od portálu","Místo krámků tu byla zeď s vodorovnými pásy a dveřmi."],["Wall to the left of the portal","In place of the shops there was a wall with horizontal bands and a door."],["Wand links vom Portal","Anstelle der Läden stand hier eine Wand mit waagrechten Bändern und einer Tür."]],vyveska:["p",["Vývěska krámku","Jméno majitelky je čtené z fotografie, písmo je náhradní."],["Shop sign","The owner’s name was read from the photograph; the lettering is a substitute."],["Ladenschild","Der Name der Besitzerin ist von der Aufnahme abgelesen, die Schrift ist ein Ersatz."]]},Oc=(e)=>(sv.find(([t])=>t.test(e))||[])[1],al=(e,t)=>Fc[e+t]||Fc[e];var ks={...Lc,title:["Novogotický orloj v olomoucké radnici","The neo-Gothic clock of the Olomouc town hall","Die neugotische Uhr am Olmützer Rathaus"],name1898:["Novogotický orloj, 1898","The neo-Gothic clock, 1898","Die neugotische Uhr, 1898"],name1926:["Orloj první republiky, 1926","The clock of the First Republic, 1926","Die Uhr der Ersten Republik, 1926"],rStar:["Hvězdný čas","Sidereal time","Sternzeit"],rRing:["Den v roce","Day of the year","Tag im Jahr"],rEarth:["Země ve znamení","Earth in the sign of","Erde im Zeichen"],rTime:["Hodiny a minuty","Hours and minutes","Stunden und Minuten"],rSun:["Sluneční ciferník","Solar dial","Sonnenzifferblatt"],rWeek:["Den v týdnu","Day of the week","Wochentag"],rDate:["Datum a měsíc","Date and month","Datum und Monat"],hour:["Středoevropský čas","Central European Time","Mitteleuropäische Zeit"],own1898:["22. květen 1898","22 May 1898","22. Mai 1898"],own1926:["1. červenec 1926","1 July 1926","1. Juli 1926"],solar:["Který čas orloj ukazoval, prameny nepíšou. Model počítá se středoevropským časem bez letního posunu, v létě je proto o hodinu pozadu za dnešními hodinkami.","The sources do not say which time the clock kept. The model uses Central European Time without summer time, so in summer it is an hour behind today’s watches.","Welche Zeit die Uhr zeigte, sagen die Quellen nicht. Das Modell rechnet mit mitteleuropäischer Zeit ohne Sommerzeit, im Sommer geht es daher eine Stunde hinter heutigen Uhren."],moves1:["Ručky, planety, hvězdný kotouč a kalendář se otáčejí tak, jak to popisují prameny z let 1898 až 1928. Planety i Měsíc u Země jdou rovnoměrně svými skutečnými oběžnými dobami, od polohy na obloze se proto trochu liší. Smysl otáčení hvězdného kotouče je dnešní volba.","The hands, the planets, the star disc and the calendar turn as the sources of 1898 to 1928 describe. The planets and the Moon at the Earth move uniformly with their true orbital periods and so differ a little from their places in the sky. The sense in which the star disc turns is a present-day choice.","Zeiger, Planeten, Sternscheibe und Kalender drehen sich so, wie es die Quellen von 1898 bis 1928 beschreiben. Die Planeten und der Mond bei der Erde laufen gleichmäßig mit ihren wahren Umlaufzeiten und weichen daher etwas von ihrem Ort am Himmel ab. Der Drehsinn der Sternscheibe ist eine heutige Wahl."],moves2:["Figury, andělé a Měsíc v horním okně stojí. Prameny píšou, co se v poledne dělo, ale dráhy figur ani převod k Měsíci nepopisují.","The figures, the angels and the Moon in the upper window stand still. The sources tell what happened at noon, but describe neither the paths of the figures nor the gearing of the Moon.","Figuren, Engel und der Mond im oberen Fenster stehen still. Die Quellen berichten, was am Mittag geschah, beschreiben aber weder die Bahnen der Figuren noch das Getriebe des Mondes."],author:["© 2026 David Knespl. Autoři orloje z roku 1898: návrh Holitzky a Robert Dammer, malby Richard Bitterlich, figury Bernhard Hoetger, řezby Franz Celler, stroje Ed. Korfhage & Söhne; malby z let 1925–1927 Jano Köhler. Prameny: Deutsche Uhrmacher-Zeitung 1899, Borrée 1898, Parsch 1900, Nešpor 1928, Drábek 1957, Janus Hlavičková a kol. (doi 10.35686/1934202019).","© 2026 David Knespl. Makers of the clock of 1898: design by Holitzky and Robert Dammer, paintings by Richard Bitterlich, figures by Bernhard Hoetger, carving by Franz Celler, movements by Ed. Korfhage & Söhne; paintings of 1925–1927 by Jano Köhler. Sources: Deutsche Uhrmacher-Zeitung 1899, Borrée 1898, Parsch 1900, Nešpor 1928, Drábek 1957, Janus Hlavičková et al. (doi 10.35686/1934202019).","© 2026 David Knespl. Urheber der Uhr von 1898: Entwurf Holitzky und Robert Dammer, Malereien Richard Bitterlich, Figuren Bernhard Hoetger, Schnitzereien Franz Celler, Werke Ed. Korfhage & Söhne; Malereien von 1925–1927 Jano Köhler. Quellen: Deutsche Uhrmacher-Zeitung 1899, Borrée 1898, Parsch 1900, Nešpor 1928, Drábek 1957, Janus Hlavičková u. a. (doi 10.35686/1934202019)."],lib:["Prostor vykresluje knihovna three.js (licence MIT).","The scene is drawn by the three.js library (MIT licence).","Den Raum zeichnet die Bibliothek three.js (MIT-Lizenz)."],hP:["přepne podobu 1898 a 1926","switches between 1898 and 1926","wechselt zwischen 1898 und 1926"],aPlanets:["Měsíc za sekundu","A month a second","Ein Monat pro Sekunde"],display:["Zobrazení","Display","Anzeige"],aGlass:["Odstranit sklo","Remove the glass","Glas entfernen"],aGlassBack:["Vrátit sklo","Put the glass back","Glas wieder einsetzen"],aGrille:["Odstranit mříž","Remove the grille","Gitter entfernen"],aGrilleBack:["Vrátit mříž","Put the grille back","Gitter zurücksetzen"]},Ki={celek:{b:["Celek","Whole","Ganzes"],h1898:["Líc orloje v roce 1898","The front in 1898","Die Schauseite 1898"],h1926:["Líc orloje v roce 1926","The front in 1926","Die Schauseite 1926"],t1898:["Nový orloj odhalili 22. května 1898. Dole je kalendář, nad ním planetárium se čtyřmi malými ciferníky, výš zvonkohra s anděly, figury a nahoře okno s Měsícem. Stroje dodala firma Korfhage z vestfálského Bueru.","The new clock was unveiled on 22 May 1898. At the bottom is the calendar, above it the planetarium with four small dials, higher up the carillon with its angels, the figures, and at the top the window with the Moon. The movements came from the Korfhage firm of Buer in Westphalia.","Die neue Uhr wurde am 22. Mai 1898 enthüllt. Unten ist der Kalender, darüber das Planetarium mit vier kleinen Zifferblättern, weiter oben das Glockenspiel mit den Engeln, die Figuren und ganz oben das Fenster mit dem Mond. Die Werke lieferte die Firma Korfhage aus Buer in Westfalen."],t1926:["Stroje, řezby i figury z roku 1898 zůstaly. Jano Köhler nahradil starší malby vlastními, na místo Marie Terezie přišla Alegorie Moravy a v poledne zněly české a slovenské písně. Hnědý odstín dřeva je domněnka.","The movements, carvings and figures of 1898 stayed. Jano Köhler replaced the older paintings with his own, the Allegory of Moravia took the place of Maria Theresa, and Czech and Slovak songs were played at noon. The brown shade of the wood is conjecture.","Werke, Schnitzereien und Figuren von 1898 blieben. Jano Köhler ersetzte die älteren Malereien durch eigene, an die Stelle Maria Theresias trat die Allegorie Mährens, und am Mittag erklangen tschechische und slowakische Lieder. Der braune Ton des Holzes ist eine Vermutung."],act:"aNow"},hodiny:{b:["Hodiny a minuty","Hours and minutes","Stunden und Minuten"],h:["Levé ciferníky","The left dials","Die linken Zifferblätter"],t:["Dole hodiny, nahoře minuty, každé na vlastním ciferníku a s jedinou ručkou. Poháněl je jicí stroj stejně jako oba ciferníky vpravo.","Hours below, minutes above, each on a dial of its own with a single hand. They were driven by the going train, like the two dials on the right.","Unten die Stunden, oben die Minuten, jeweils auf einem eigenen Zifferblatt mit nur einem Zeiger. Sie trieb das Gehwerk an, ebenso wie die beiden Zifferblätter rechts."],act:"aHour"},hvezdy:{b:["Hvězdný čas","Sidereal time","Sternzeit"],h:["Pravé ciferníky","The right dials","Die rechten Zifferblätter"],t:["Nahoře hvězdný čas: ručka oběhne 24 hodin asi o čtyři minuty rychleji než Slunce a uprostřed se otáčí modrý kotouč se severní oblohou. Dole je 24 hodin slunečního dne, půlnoc nahoře.","Above, sidereal time: the hand runs through 24 hours some four minutes faster than the Sun, and a blue disc with the northern sky turns in the middle. Below are the 24 hours of the solar day, midnight at the top.","Oben die Sternzeit: Der Zeiger durchläuft 24 Stunden rund vier Minuten schneller als die Sonne, und in der Mitte dreht sich eine blaue Scheibe mit dem Nordhimmel. Unten sind die 24 Stunden des Sonnentags, Mitternacht oben."],act:"aDay"},planety:{b:["Planetárium","Planetarium","Planetarium"],h:["Planetárium","The planetarium","Das Planetarium"],t1898:["Šest planet obíhá Slunce proti směru hodin, Merkur za 88 dní, Saturn asi za 29 a půl roku, a kolem Země krouží malý Měsíc. Země ukazuje měsíc a znamení. Postavení planet je dnešní výpočet, jak byly nastavené v roce 1898, nevíme.","Six planets revolve around the Sun counterclockwise, Mercury in 88 days, Saturn in about 29 and a half years, and a small Moon circles the Earth. The Earth shows the month and the sign. The positions are computed today; how they were set in 1898 is not known.","Sechs Planeten umlaufen die Sonne gegen den Uhrzeigersinn, Merkur in 88 Tagen, Saturn in etwa 29 und einem halben Jahr, und ein kleiner Mond kreist um die Erde. Die Erde zeigt Monat und Zeichen. Die Stellungen sind heute berechnet, wie sie 1898 eingestellt waren, wissen wir nicht."],t1926:["Šest planet obíhá Slunce proti směru hodin, Merkur za 88 dní, Saturn asi za 29 a půl roku, a kolem Země krouží malý Měsíc. Země ukazuje měsíc a znamení. Postavení planet je dnešní výpočet. Na jednom dobovém snímku odpovídají čtyři ručky srpnu 1929.","Six planets revolve around the Sun counterclockwise, Mercury in 88 days, Saturn in about 29 and a half years, and a small Moon circles the Earth. The Earth shows the month and the sign. The positions are computed today. On one period photograph four of the hands agree with August 1929.","Sechs Planeten umlaufen die Sonne gegen den Uhrzeigersinn, Merkur in 88 Tagen, Saturn in etwa 29 und einem halben Jahr, und ein kleiner Mond kreist um die Erde. Die Erde zeigt Monat und Zeichen. Die Stellungen sind heute berechnet. Auf einer alten Aufnahme passen vier Zeiger zum August 1929."],act:"aPlanets"},kalendar:{b:["Kalendář","Calendar","Kalender"],h:["Kalendář","The calendar","Der Kalender"],t:["Prstenec s 365 dny se každou půlnoc posune o jeden den, 29. února stojí. Dnešní den ukazuje tyčkou anděl vlevo. Malé ručky uprostřed ukazují den v týdnu, datum a měsíc.","The ring with 365 days moves on by one day every midnight and stands still on 29 February. The angel on the left points to the day with a rod. The small hands in the centre show the day of the week, the date and the month.","Der Ring mit 365 Tagen rückt jede Mitternacht um einen Tag weiter, am 29. Februar steht er. Den Tag zeigt links ein Engel mit seinem Stab. Die kleinen Zeiger in der Mitte zeigen Wochentag, Datum und Monat."],act:"aMidnight"},andele:{b:["Zvonkohra","Carillon","Glockenspiel"],h:["Andělé se zvonky","The angels and their bells","Die Engel mit den Glocken"],t1898:["Šestnáct andělů hru jen předstíralo. Za stěnou hrál válec s více než jedenácti tisíci kolíčků na šestnáct zvonů, mimo jiné rakouskou hymnu Zachovej nám, Hospodine, Tichou noc, O sanctissima a píseň o princi Evženovi.","The sixteen angels only pretended to play. Behind the wall a cylinder with more than eleven thousand pins played sixteen bells: among other tunes the Austrian anthem, Silent Night, O sanctissima and the song of Prince Eugene.","Die sechzehn Engel spielten nur zum Schein. Hinter der Wand spielte eine Walze mit mehr als elftausend Stiften auf sechzehn Glocken, unter anderem die österreichische Hymne, Stille Nacht, O sanctissima und das Lied vom Prinzen Eugen."],t1926:["Andělé, zvony i hrací válec zůstaly, od roku 1918 ale zvonkohra hrála jen v poledne: Kde domov můj, Nad Tatrou sa blýska, Moravo, Moravo a O sanctissima.","The angels, the bells and the cylinder stayed, but from 1918 the carillon played only at noon: Kde domov můj, Nad Tatrou sa blýska, Moravo, Moravo and O sanctissima.","Engel, Glocken und Walze blieben, doch ab 1918 spielte das Glockenspiel nur noch am Mittag: Kde domov můj, Nad Tatrou sa blýska, Moravo, Moravo und O sanctissima."]},levo:{b:["Figury vlevo","Figures on the left","Figuren links"],h:["Svatý Jiří a Rudolf Habsburský","Saint George and Rudolf of Habsburg","Heiliger Georg und Rudolf von Habsburg"],t:["Uprostřed stál svatý Jiří s drakem, kolem něj obcházel Rudolf s koněm a kněz s ministrantem. Nad nimi se ukazovali Adam a Eva, zatím jen jako náhradní tvar. Nahoře tovaryš tloukl čtvrti a kovář hodiny.","In the middle stood Saint George with the dragon; Rudolf with his horse and a priest with a server moved round him. Above them Adam and Eve appeared, here only as a substitute shape. At the top the journeyman struck the quarters and the smith the hours.","In der Mitte stand der heilige Georg mit dem Drachen, um ihn zogen Rudolf mit dem Pferd und ein Priester mit Ministrant. Darüber erschienen Adam und Eva, hier vorerst nur als Ersatzform. Oben schlug der Geselle die Viertel und der Schmied die Stunden."]},figvpravo:{b:["Figury vpravo","Figures on the right","Figuren rechts"],h:["Madona a Tři králové","The Madonna and the Three Kings","Madonna und die Heiligen Drei Könige"],t:["Uprostřed trůnila Madona, kolem ní obcházeli Tři králové a nad ní vyjížděl Útěk do Egypta. Nahoře stojí pastýřek s šalmají, kohout a mnich, který na růženci odpočítával hodiny.","In the middle sat the Madonna; the Three Kings walked round her, and above her came the Flight into Egypt. At the top stand the shepherd boy with his shawm, the cock, and the monk who counted the hours on his rosary.","In der Mitte thronte die Madonna, um sie zogen die Heiligen Drei Könige, und über ihr erschien die Flucht nach Ägypten. Oben stehen der Hirtenknabe mit der Schalmei, der Hahn und der Mönch, der am Rosenkranz die Stunden zählte."]},poledne:{b:["Polední hra","Noon performance","Mittagsspiel"],h:["Co se dělo v poledne","What happened at noon","Was am Mittag geschah"],t:["Tovaryš odbil čtvrti, kovář hodiny, pastýřek zahrál a zvonkohra spustila tři skladby: při první obcházely figury vlevo, při druhé vpravo, při třetí všechny. Nakonec třikrát zakokrhal kohout. V modelu figury stojí, jejich dráhy prameny nepopisují.","The journeyman struck the quarters, the smith the hours, the shepherd played, and the carillon began three tunes: during the first the figures on the left moved, during the second those on the right, during the third all of them. At the end the cock crowed three times. In the model the figures stand still; the sources do not describe their paths.","Der Geselle schlug die Viertel, der Schmied die Stunden, der Hirte spielte, und das Glockenspiel begann drei Stücke: Beim ersten bewegten sich die Figuren links, beim zweiten die rechts, beim dritten alle. Zuletzt krähte der Hahn dreimal. Im Modell stehen die Figuren still, ihre Bahnen beschreiben die Quellen nicht."]},horni:{b:["Horní obrazy","Upper pictures","Obere Bilder"],h1898:["Marie Terezie a Bitterlichovy obrazy","Maria Theresa and Bitterlich’s pictures","Maria Theresia und Bitterlichs Bilder"],h1926:["Alegorie Moravy a olomoučtí měšťané","The Allegory of Moravia and the townspeople","Allegorie Mährens und Olmützer Bürger"],t1898:["Dole Marie Terezie v životní velikosti, po stranách lidé ve starých krojích u gotického zábradlí. Na klenbě Apollo s Múzou a Pegasem, pod ní Strabón a Ptolemaios. Podobu klenby a lunety žádný snímek neukazuje.","Below, Maria Theresa life-size; at the sides, people in old costume at a Gothic parapet. In the vault Apollo with a Muse and Pegasus, below it Strabo and Ptolemy. No photograph shows what the vault and the lunette looked like.","Unten Maria Theresia in Lebensgröße, seitlich Menschen in alter Tracht an einer gotischen Brüstung. Im Gewölbe Apollo mit Muse und Pegasus, darunter Strabo und Ptolemäus. Wie Gewölbe und Lünette aussahen, zeigt keine Fotografie."],t1926:["Dole Morava jako žena v knížecí koruně se šachovanou orlicí na štítě. Po stranách měšťané v krojích 14. až 19. století s věží svatého Mořice a sloupem Nejsvětější Trojice. Alegorie i pravý obraz jsou v muzeu.","Below, Moravia as a woman in a princely crown with the chequered eagle on her shield. At the sides, townspeople in costumes of the 14th to 19th centuries with the tower of Saint Maurice and the Holy Trinity Column. The Allegory and the picture on the right are in the museum.","Unten Mähren als Frau mit Fürstenkrone und dem geschachten Adler im Schild. Seitlich Bürger in Trachten des 14. bis 19. Jahrhunderts mit dem Turm von Sankt Mauritz und der Dreifaltigkeitssäule. Die Allegorie und das rechte Bild sind im Museum."]},mesic:{b:["Měsíc","Moon","Mond"],h:["Okno s Měsícem","The Moon window","Das Mondfenster"],t1898:["Měsíc s malovanou tváří vystupuje zpoza hrbů krycí desky, na kterou Bitterlich namaloval Lunu. Deska se dochovala, roku 1926 ji ale Köhler přemaloval. Barvy Luny jsou jen přibližné, podle malovaného terče z roku 1898.","The Moon with its painted face rises behind the humps of the cover board on which Bitterlich painted Luna. The board has survived, but Köhler painted it over in 1926. Luna’s colours are only approximate, after a painted shooting target of 1898.","Der Mond mit gemaltem Gesicht steigt hinter den Höckern der Deckplatte auf, auf die Bitterlich Luna malte. Die Platte ist erhalten, wurde aber 1926 von Köhler übermalt. Die Farben der Luna sind nur ungefähr, nach einer gemalten Schützenscheibe von 1898."],t1926:["Desku s Bitterlichovou Lunou přemaloval Köhler modře, šedě a nakonec černě a přibyl na ni zlacený letopočet 1926. Deska se dochovala. Jak se Měsíc za ní otáčel, prameny nepíšou, proto stojí.","Köhler painted the board with Bitterlich’s Luna over in blue, grey and finally black, and the gilded year 1926 was added. The board has survived. The sources do not say how the Moon behind it turned, so it stands still.","Die Tafel mit Bitterlichs Luna übermalte Köhler blau, grau und zuletzt schwarz, dazu kam die vergoldete Jahreszahl 1926. Die Tafel ist erhalten. Wie sich der Mond dahinter drehte, sagen die Quellen nicht, daher steht er still."]},malby:{b:["Boční stěny","Side walls","Seitenwände"],h:["Umění a vědy","Arts and sciences","Künste und Wissenschaften"],t1898:["Richard Bitterlich namaloval po stranách výklenku umění a vědy, náměty převzal ze starší výzdoby. Už roku 1899 byly malby zase poškozené a žádný snímek je zřetelně neukazuje, provedení je proto domněnka.","Richard Bitterlich painted the arts and sciences on the sides of the niche, taking the subjects from the older decoration. By 1899 the paintings were damaged again, and no photograph shows them clearly, so the execution is conjecture.","Richard Bitterlich malte an die Seiten der Nische die Künste und Wissenschaften, die Themen übernahm er aus der älteren Ausmalung. Schon 1899 waren die Malereien wieder beschädigt, und keine Fotografie zeigt sie deutlich, die Ausführung ist daher eine Vermutung."],t1926:["Jano Köhler obrazy umění a věd zmenšil, dal je do rámů a připsal názvy. Byly tu i portréty starostů Engela a Fischera a dva učenci. Jejich místo ani podobu neznáme, v modelu proto chybějí.","Jano Köhler made the pictures of the arts and sciences smaller, set them in frames and added their names. There were also portraits of mayors Engel and Fischer and of two scholars. Neither their place nor their look is known, so they are missing in the model.","Jano Köhler verkleinerte die Bilder der Künste und Wissenschaften, setzte sie in Rahmen und schrieb ihre Namen dazu. Hier waren auch Bildnisse der Bürgermeister Engel und Fischer und zweier Gelehrter. Weder Ort noch Aussehen sind bekannt, im Modell fehlen sie daher."],act:"aWall"},dole:{b:["Dolní obrazy","Lower pictures","Untere Bilder"],h1898:["Pověst o mistru Pohlovi","The legend of Master Pohl","Die Sage vom Meister Pohl"],h1926:["Pověst o mistru Hanušovi","The legend of Master Hanuš","Die Sage vom Meister Hanuš"],t1898:["Vlevo mistr v dílně, vpravo oslepený u svého rozbitého díla. Pověst klade stavbu orloje do let kolem 1420, prameny takového hodináře neznají. Uprostřed je deska s Goethovým veršem. Kovaná mříž je nová, nahradila prostou z 19. století.","On the left the master in his workshop, on the right blinded beside his broken work. The legend places the building of the clock around 1420; the sources know no such clockmaker. In the middle is a tablet with a verse by Goethe. The wrought grille is new and replaced a plain one of the 19th century.","Links der Meister in der Werkstatt, rechts geblendet neben seinem zerbrochenen Werk. Die Sage setzt den Bau der Uhr um 1420 an, die Quellen kennen keinen solchen Uhrmacher. In der Mitte ist eine Tafel mit einem Vers Goethes. Das geschmiedete Gitter ist neu und ersetzte ein schlichtes aus dem 19. Jahrhundert."],t1926:["Köhler namaloval pověst znovu jako práci tvořivou a ničivou. Na jediném snímku jsou obrazy za mříží skoro nečitelné, provedení je proto domněnka. Tmavé desky pod nimi nesly text, který se nedá přečíst.","Köhler painted the legend anew as creative and destructive work. On the only photograph the pictures behind the grille can hardly be made out, so the execution is conjecture. The dark tablets below them carried a text that cannot be read.","Köhler malte die Sage neu als schaffende und zerstörende Arbeit. Auf der einzigen Aufnahme sind die Bilder hinter dem Gitter kaum zu erkennen, die Ausführung ist daher eine Vermutung. Die dunklen Tafeln darunter trugen einen Text, der sich nicht lesen lässt."],act:"aGrille"},radnice:{b:["Radnice","Town hall","Rathaus"],h:["Radnice kolem výklenku","The town hall around the niche","Das Rathaus um die Nische"],t1898:["Radnice je v modelu společná pro všechny podoby orloje a ukazuje stav z 60. let 19. století. Portál výklenku se od té doby nezměnil, jen omítka má na snímku z roku 1899 spáry a ve štítu je městská orlice.","The town hall is the same in all versions of the clock and shows the state of the 1860s. The portal of the niche had not changed since then; only the plaster has joints on the photograph of 1899 and the town eagle stands in the gable.","Das Rathaus ist im Modell für alle Fassungen der Uhr dasselbe und zeigt den Zustand der 1860er Jahre. Das Portal der Nische hatte sich seither nicht verändert, nur hat der Putz auf der Aufnahme von 1899 Fugen und im Giebel steht der Stadtadler."],t1926:["Vedle portálu je průčelí po přestavbě z let 1902 až 1904: dvě okna, věžička nad svodem, nárožní kvádry a chodník s lucernou, krámky vlevo zmizely. Jak se změnil zbytek radnice, nevíme, ukazuje proto stav z 60. let 19. století.","Beside the portal is the front after the rebuilding of 1902–1904: two windows, a turret above the drainpipe, quoins and a pavement with a street lamp; the shops on the left are gone. How the rest of the town hall changed is not known to us, so it shows the state of the 1860s.","Neben dem Portal ist die Fassade nach dem Umbau von 1902 bis 1904: zwei Fenster, ein Türmchen über dem Fallrohr, Eckquader und ein Gehsteig mit Laterne, die Läden links sind verschwunden. Wie sich das übrige Rathaus veränderte, wissen wir nicht, es zeigt daher den Zustand der 1860er Jahre."]}};var fi=[1898,2100],Gc=null,Zn=[-0.125,5.03],Wr={1898:{merkur:34,venuse:277,zeme:150,mars:106,jupiter:112,saturn:189},1926:{merkur:44,venuse:229,zeme:154,mars:24,jupiter:243,saturn:90}},rv=216/Math.PI,Bc=(e)=>[Zn[0]+0.67*Math.cos(Wr[e].zeme*Math.PI/180),Zn[1]+0.67*Math.sin(Wr[e].zeme*Math.PI/180),"zeme"],Wc={1898:{mesicek:Bc(1898)},1926:{mesicek:Bc(1926)},minuta:[-1.99,5.64],hodina:[-1.99,4.5],hvezdna:[1.74,5.64],obloha:[1.74,5.64],slunecni:[1.74,4.5],kalendar:[-0.125,2.68],tyden:[-0.525,2.68],datum:[0.275,2.68],mesic:[-0.125,2.28],merkur:Zn,venuse:Zn,zeme:Zn,mars:Zn,jupiter:Zn,saturn:Zn,mriz:[0,0],sklo:[0,0]},ol={merkur:[87.969,252.251],venuse:[224.701,181.98],zeme:[365.257,100.466],mars:[686.96,355.433],jupiter:[4332.59,34.352],saturn:[10757.7,50.077]},Vc=0.041666666666666664,jc=(e)=>(e-Date.UTC(2000,0,1))/nl+Vc;function Vr(e,t){let n=Math.floor(t),i=(t-n)*24,s=t-Vc-0.5,r=Xn(18.697374558+24.06570982441908*s+Nc/15,24),a=Gr(t),o=a.getUTCFullYear(),l=a.getUTCMonth(),h=a.getUTCDate(),c=a.getUTCDay(),d=o%4===0&&(o%100!==0||o%400===0),u=Math.round((Date.UTC(o,l,h)-Date.UTC(o,0,1))/nl)+1-(d&&(l>1||l===1&&h===29)?1:0),m={minuta:90-360*Xn(i,1),hodina:90-30*i,slunecni:90-15*i,hvezdna:90-15*r,obloha:15*r,kalendar:-u*360/365,tyden:90-c*360/7,datum:90-h%31*360/31,mesic:90-(l+1)%12*30,mriz:0,sklo:0},y={};for(let _ in ol)y[_]=Xn(ol[_][1]+360/ol[_][0]*s,360),m[_]=y[_]-180;return m.mesicek=Xn(218.316+13.176396*s,360)-y.zeme,{s:{t:i,star:r,day:u,week:c,L:y},a:m}}var jr={1898:ui(1898,5,22,10.25),1926:ui(1926,7,1,10.25)},Hc={minuta:78,hodina:120,hvezdna:-10,obloha:0,slunecni:-100,kalendar:0,tyden:90,datum:90,mesic:90,mesicek:rv,mriz:0,sklo:0},Xc={1898:{...Hc,...Wr[1898]},1926:{...Hc,...Wr[1926]}},av=new Set(["andel","zvonek","kralove","radnice"]),ov=new Set(["balkon","dvere","kruzba","konzola","toceny","hornir","stenadole","ramcis","deskab"]),Zc=(e)=>{let t=Oc(e);return!t?e:av.has(t)?t+"|"+e:ov.has(t)?t+"|"+(e.match(/_([LP])(_|$)/)?.[1]??""):t==="kruzbacis"?t+"|"+e.split("_")[0]:t==="fiala"?t+"|"+e.split("_")[0]+e.match(/_(\d)(_|$)/)?.[1]:t},qc={celek:[[-0.125,7.1,0],[6.4,14.6],[-0.1,-0.02,1]],hodiny:[[-1.99,5.08,0],[1.5,2.5],[0.16,-0.05,1]],hvezdy:[[1.74,5.06,0],[1.6,2.6],[-0.16,-0.05,1]],planety:[[-0.125,5.03,0],[2.4,2.4],[0.1,-0.06,1]],kalendar:[[-0.125,2.68,0],[2.7,2.3],[-0.1,0.48,1]],andele:[[-0.125,7.12,0],[2,1.95],[0.12,-0.18,1]],levo:[[-1.77,7.6,0],[2,3.2],[0.14,-0.14,1]],figvpravo:[[1.52,7.6,0],[2,3.2],[-0.14,-0.14,1]],poledne:[[-0.125,7.95,0],[5.7,3.9],[0.05,-0.16,1]],mesic:[[-0.125,10.72,0],[2,2.3],[0.05,-0.24,1]],horni:[[-0.125,10.4,0],[5.8,5],[-0.05,-0.26,1]],malby:[[-2.97,5.6,0.9],[3.2,8.6],[0.82,-0.1,0.74]],dole:[[-0.125,1.72,0],[5.9,2.7],[0.02,0.1,1]],radnice:[[3.8,11.3,0],[49,26.6],[-0.22,-0.09,1]]},Yc=[-2.97,2.71],lv=(e)=>String(e).padStart(2,"0"),hv=(e)=>{let t=Math.floor(e*60+0.001);return`${Math.floor(t/60)%24}:${lv(t%60)}`},Kc=["rStar",(e)=>hv(e.s.star)],Jc=["rRing",(e)=>String(e.s.day)],$c=["rEarth",(e)=>e.say(Uc[Math.floor(e.s.L.zeme/30)%12])],ll=[Kc,Jc,$c],hl=[["rTime",(e)=>e.hm],["rSun",(e)=>e.hm],Kc,Jc,["rWeek",(e)=>e.day({weekday:"long"})],["rDate",(e)=>e.day({day:"numeric",month:"long"})],$c];var cv=async(e)=>new Uint8Array(await new Response(e.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer());async function Qc(e){let t=await fetch(e);if(!t.ok)throw Error(e+" "+t.status);let n=await cv(t),i=new DataView(n.buffer).getUint32(0,!0);return[JSON.parse(new TextDecoder().decode(n.subarray(4,4+i))),n.subarray(4+i)]}function ed(e,t,n){let i=0;for(let s of e){let r=3*s.t,a=s.v,o=new Uint32Array(r),l=new Float32Array(3*a),h=new Int8Array(4*a),c=(u,m=0)=>{let y=0;for(let _=0;_<a;_++)y=y+(t[i+_]|t[i+a+_]<<8)&65535,u(_,y+m);i+=2*a};for(let u=0,m=0;u<r;u++){let y=t[i+u]|t[i+r+u]<<8|t[i+2*r+u]<<16;if(o[u]=m-y,!y)m++}i+=3*r,c((u,m)=>l[3*u]=s.lo[0]+m*s.st),c((u,m)=>l[3*u+2]=-(s.lo[1]+m*s.st)),c((u,m)=>l[3*u+1]=s.lo[2]+m*s.st);for(let u=0,m=0,y=0;u<a;u++){m=m+t[i+u]&255,y=y+t[i+a+u]&255;let _=m/127-1,f=y/127-1,p=1-Math.abs(_)-Math.abs(f);if(p<0){let b=_;_=(1-Math.abs(f))*(b<0?-1:1),f=(1-Math.abs(b))*(f<0?-1:1)}let A=127/Math.hypot(_,f,p);h[4*u]=Math.round(_*A),h[4*u+1]=Math.round(p*A),h[4*u+2]=Math.round(-f*A)}i+=2*a;let d=null;if(s.uv)d=new Float32Array(2*a),c((u,m)=>d[2*u]=(m+s.uv[0])/8192),c((u,m)=>d[2*u+1]=(m+s.uv[1])/8192);n.push({I:o,P:l,N:h,U:d,v:a})}return i}var dv={1747:0.25,1811:0.4,1898:0.05,1926:0.1},uv={1747:!0,1811:!0},Xr=(e)=>{let t=new Ze(e);return`vec3(${[t.r,t.g,t.b].map((n)=>n.toFixed(4))})`},In={nater:(e)=>({tone:[-0.1,0.08],mid:0.035,flow:0.09+0.14*e,fc:"#4b4236",dust:0.22+0.3*e,dc:"#948a78",bare:[0.885-0.115*e,0.8],bc:"#a28b6d",dirt:0.34+0.3*e,rough:[0.4,0.56,0.25]}),malba:(e)=>({tone:[-0.1,0.08],mid:0.035,flow:0.08+0.12*e,fc:"#4b4236",dust:0.22+0.3*e,dc:"#948a78",bare:[0.91-0.115*e,0.14],bc:"#a28b6d",dirt:0.34+0.3*e,rough:[0.62,0.78,0.25]}),freska:(e)=>({tone:[-0.1,0.07],mid:0.05,flow:0.07+0.12*e,fc:"#6f6452",dust:0.1,dc:"#d9d3c3",bare:[0.88-0.11*e,0.2],bc:"#cfc6b1",dirt:0.45,rough:[0.88,0.94,0]}),omitka:(e)=>({tone:[-0.13,0.08],mid:0.05,flow:0.09+0.12*e,fc:"#7d7260",dust:0.45,dc:"#7d7668",bare:[0.84-0.05*e,0.5],bc:"#a99a80",dirt:0.45,rough:[0.87,0.93,0]}),zlato:(e)=>({tone:[-0.12,0.1],mid:0.02,flow:0,fc:"#000000",dust:0.2,dc:"#857a66",bare:[0.86-0.08*e,0.55],bc:"#7a3b22",dirt:0.55,rough:[0.24,0.42,0.2]}),zelezo:(e)=>({tone:[-0.12,0.1],mid:0.05,flow:0,fc:"#000000",dust:0.2,dc:"#857a66",bare:[0.74-0.03*e,0.6],bc:"#6d4630",dirt:0.55,rough:[0.55,0.74,0.1]}),socha:(e)=>({tone:[-0.03,0.03],mid:0.05,flow:0,fc:"#000000",dust:0.1+0.22*e,dc:"#948a78",bare:[0.9-0.08*e,0.5],bc:"#b0a188",dirt:0.4+0.25*e,rough:null}),tma:()=>({tone:[0,0],mid:0,flow:0,fc:"#000000",dust:0,dc:"#000000",bare:[2,0],bc:"#000000",dirt:0,rough:[0.95,0.95,0]}),sklo:()=>({tone:[0,0],mid:0,flow:0,fc:"#000000",dust:0,dc:"#000000",bare:[2,0],bc:"#000000",dirt:0,rough:[0.08,0.08,0]})};In.tabule=()=>({...In.sklo(),rough:[0.02,0.02,0]});var cl=0.08,fv=0.22;In.dlazba=In.omitka;In.zed=(e)=>({...In.omitka(e),tone:[-0.07,0.05],mid:0.03,dust:0.14});In.taska=(e)=>({...In.omitka(e),tone:[-0.22,0.16],dust:0.08});var bt=(e)=>Number(e).toFixed(4),pv=`{
#define VIEW(x) texture(prevod, clamp((log2(max(x, 1e-5)) + 8.) / 14., 0., 1.) * RANGE + HALF).rgb
vec3 m = ${bt(cl*fv)} * gl_FragColor.rgb, a = VIEW(vec3(.02)), b = VIEW(vec3(.3)), c = VIEW(m + ${bt(1-cl)} * .02), d = VIEW(m + ${bt(1-cl)} * .3); float k = clamp(dot((d - c) / (b - a), vec3(1. / 3.)), 0., 1.); gl_FragColor = vec4(max(c - k * a, 0.), 1. - k); }`;function mv(e,t,n,i,s){let r=In[t](dv[n]),a=uv[n]&&r.bare[1]>0;return e.onBeforeCompile=(o)=>{Object.assign(o.uniforms,i),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 svetlo; uniform float jas; uniform vec3 modra; varying vec3 vSky, vAt, vUp;`).replace("#include <color_vertex>",`#include <color_vertex>
#ifdef USE_COLOR_ALPHA
vColor.rgb *= vColor.rgb;
#endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ float l = svetlo.x * svetlo.x * jas, r = .5 + svetlo.y * 255. / 31., b = clamp((modra.x * r + modra.y) * r + modra.z, .2, 2.4); vSky = l * vec3(r, (1. - .2126 * r - .0722 * b) / .7152, b); } vAt = position; vUp = normal;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D sum; uniform highp sampler3D prevod; varying vec3 vSky, vAt, vUp; float dust = 0., grain = .5, bare = 0.;`).replace("#include <color_fragment>",`#include <color_fragment>
{ vec3 n = abs(vUp), dx = dFdx(vAt), dy = dFdy(vAt); vec2 p, a, b; if (n.z >= n.x && n.z >= n.y) { p = vAt.xy; a = dx.xy; b = dy.xy; } else if (n.x >= n.y) { p = vAt.zy + 3.7; a = dx.zy; b = dy.zy; } else { p = vAt.xz + 7.1; a = dx.xz; b = dy.xz; }
#define AT(k) textureGrad(sum, p * (k), a * (k), b * (k))
vec3 big = AT(vec2(.21)).rgb; grain = AT(vec2(1.12)).g; vec3 c = diffuseColor.rgb; float t = mix(${bt(r.tone[0])}, ${bt(r.tone[1])}, smoothstep(.30, .72, big.r));
c *= 1. + t + ${bt(r.mid)} * (2. * smoothstep(.3, .7, grain) - 1.); c = max(mix(vec3(dot(c, vec3(.2126, .7152, .0722))), c, 1. + .6 * t), 0.);
${a?`bare = ${bt(r.bare[1])} * smoothstep(0., .022, AT(vec2(5.75)).b * .62 + AT(vec2(.39)).b * .55 - ${bt(r.bare[0])}); c = mix(c, ${Xr(r.bc)}, bare);`:""}
${r.flow?`if (n.y < .6) { float r = AT(vec2(.875, .069)).g; c *= mix(vec3(1.), ${Xr(r.fc)}, ${bt(r.flow)} * smoothstep(.52, .78, r)); }`:""}
c *= mix(vec3(1.), ${Xr("#2f281f")}, ${bt(r.dirt)} * .8 * (1. - smoothstep(.0, .12, vSky.g)));
dust = smoothstep(.45, .95, vUp.y); c = mix(c, ${Xr(r.dc)}, dust * ${bt(r.dust)}); diffuseColor.rgb = c; }`).replace("#include <roughnessmap_fragment>",r.rough?`float roughnessFactor = min(1., mix(${bt(r.rough[0])}, ${bt(r.rough[1])}, smoothstep(.3, .7, grain)) + ${bt(r.rough[2])} * dust + .3 * bare);`:`#include <roughnessmap_fragment>
roughnessFactor = min(1., roughnessFactor + .15 * dust);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor *= 1. - bare;`+(s?`
#ifdef USE_MAP
metalnessFactor *= clamp((dot(texture2D(map, vMapUv).rgb, vec3(.2126, .7152, .0722)) - .05) / .2, 0., 1.);
#endif`:"")).replace("#include <lights_fragment_maps>",`#if defined(USE_ENVMAP) && defined(RE_IndirectSpecular)
radiance += getIBLRadiance(geometryViewDir, geometryNormal, material.roughness);
#endif`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= vSky; reflectedLight.indirectSpecular *= mix(.06, 1., clamp(vSky.g * 2.6, 0., 1.));").replace("#include <tonemapping_fragment>",t==="tabule"?pv.replaceAll("RANGE",bt((i.prevod.value.image.width-1)/i.prevod.value.image.width)).replaceAll("HALF",bt(0.5/i.prevod.value.image.width)):"gl_FragColor.rgb = texture(prevod, clamp((log2(max(gl_FragColor.rgb, 1e-5)) + 8.) / 14., 0., 1.) * RANGE + HALF).rgb;".replace("RANGE",bt((i.prevod.value.image.width-1)/i.prevod.value.image.width)).replace("HALF",bt(0.5/i.prevod.value.image.width))).replace("#include <colorspace_fragment>","")},e.customProgramCacheKey=()=>t+n+(s?"r":"")+(e.map?"m":""),e}function gv(e,t,n){let i=e**3,s=new Uint8Array(4*i).fill(255);for(let a=0;a<3;a++,n+=i)for(let o=0,l=0;o<i;o++)s[4*o+a]=l=l+t[n+o]&255;let r=new _s(s,e,e,e);return r.format=jt,r.minFilter=r.magFilter=pn,r.unpackAlignment=1,r.needsUpdate=!0,r}function vv(e){let t=new Float32Array(32768);for(let i=0;i<64;i++)for(let s=0;s<128;s++)t.set([...e[128*i+(s+32)%128],1],4*(128*i+s));let n=new Tr(t,128,64,jt,mn);return n.mapping=Ni,n.magFilter=n.minFilter=pn,n.needsUpdate=!0,n}function _v(e,t,n,i){let s=new Map,r=new Pr;return(a,o=!0)=>{if(!s.has(a))s.set(a,new Promise((l)=>r.load(`${e}${a}.webp?v=${t}`,(h)=>{if(n&&!/^(kalendar|hlavni|sum|orloj)/.test(a)&&h.image.width>600){let d=document.createElement("canvas");d.width=h.image.width>>1,d.height=h.image.height>>1,d.getContext("2d").drawImage(h.image,0,0,d.width,d.height),h.image=d}if(o)h.colorSpace=_r;h.anisotropy=8,i(),l(h)},null,()=>l(null))));return s.get(a)}}function td({base:e,version:t,pictures:n,small:i,redraw:s,axes:r,who:a=(o)=>o}){let o=(d)=>`${e}${d}?v=${t}`,l=_v(e+"obr/",n,i,s),h=null,c=null;return async(d)=>{let u=l("sum",!1).then((M)=>(M.wrapS=M.wrapT=ds,M.needsUpdate=!0,M)),[[m,y],[_,f],p]=await Promise.all([h||=Qc(o("spolecne.bin")),Qc(o(d+".bin")),u]),A=[],b=ed(m.g,y,A),T=ed(_.g,f,A),L={sum:{value:p},prevod:{value:c||=gv(m.cube,y,b)},jas:{value:_.light},modra:{value:new z(..._.warm)}},E=new wn,P={},H=new Map;for(let[M,x,C,G,j,O,K]of _.rows){let W=A[M],Q=new Uint8Array(2*W.v);for(let Z=0;Z<2;Z++,T+=W.v)for(let X=0,re=0;X<W.v;X++)Q[2*X+Z]=re=re+f[T+X]&255;let R=[K,C,G,O].join("|");if(!H.has(R))H.set(R,[]);H.get(R).push({s:W,L:Q,col:j,name:_.names[x]})}for(let[M,x]of H){let[C,G,j,O]=M.split("|"),K=x.reduce((oe,w)=>oe+w.s.v,0),W=x.reduce((oe,w)=>oe+w.s.I.length,0),Q=new Float32Array(3*K),R=new Int8Array(4*K),Z=new Uint8Array(4*K),X=new Uint8Array(2*K),re=j||G==="dlazba"?new Float32Array(2*K):null,he=new Uint32Array(W),Ge=[],ve=0,N=0;for(let oe of x){if(Q.set(oe.s.P,3*ve),R.set(oe.s.N,4*ve),X.set(oe.L,2*ve),re)if(oe.s.U)re.set(oe.s.U,2*ve);else for(let be=0;be<oe.s.v;be++)re[2*(ve+be)]=oe.s.P[3*be]/2,re[2*(ve+be)+1]=oe.s.P[3*be+2]/2;let w=[...oe.col.map((be)=>Math.round(255*Math.sqrt(be))),255];for(let be=0;be<oe.s.v;be++)Z.set(w,4*(ve+be));for(let be=0;be<oe.s.I.length;be++)he[N+be]=oe.s.I[be]+ve;Ge.push([N,oe.s.I.length,a(oe.name)]),ve+=oe.s.v,N+=oe.s.I.length}let ee=new Qt;if(ee.setAttribute("position",new mt(Q,3)),ee.setAttribute("normal",new mt(R,4,!0)),ee.setAttribute("svetlo",new mt(X,2,!0)),re)ee.setAttribute("uv",new mt(re,2));ee.setIndex(new mt(he,1));let Y=mv(new kr({metalness:+O,roughness:1,side:G==="socha"?Wn:Nt}),G,d,L,j==="rete"),de=G==="dlazba"?"dlazba_namesti":j;if(G==="tabule")Object.assign(Y,{transparent:!0,depthWrite:!1,blending:tr,blendSrc:nr,blendDst:ir});if(de){if(Y.color.setRGB(...x[0].col),l(de).then((oe)=>{if(!oe)return;if(G==="dlazba")oe.wrapS=oe.wrapT=ds;Y.map=oe,Y.color.set(16777215),Y.needsUpdate=!0,s()}),G==="socha")Y.roughness=0.55,l(de+"_kov",!1).then((oe)=>{if(!oe)return;Y.metalnessMap=Y.roughnessMap=oe,Y.metalness=Y.roughness=1,Y.needsUpdate=!0,s()})}else ee.setAttribute("color",new mt(Z,4,!0)),Y.vertexColors=!0;let Ae=new Dt(ee,Y);Ae.userData.parts=Dc(Ge,Q,he);let Ce=(oe)=>{if(!oe)return E;if(!P[oe]){let w=P[oe]=new wn,[be,De,ze,me=0,et]=r[d]?.[oe]||r[oe];w.matrixAutoUpdate=!1,w.userData={x:be,y:De,z:me,axis:et&&new z(...et)},Ce(ze).add(w)}return P[oe]};Ce(C).add(Ae)}return{root:E,turn:P,mirror:vv(_.okoli),tri:A.reduce((M,x)=>M+x.I.length/3,0)}}}var{states:Ps,base:yv,version:xv,pictures:bv,about:Mv,later:Sv}=window.LIC,Ie=(e)=>document.querySelector(e),tn=(e)=>[...document.querySelectorAll(e)],fl=(e,t,n)=>Math.min(n,Math.max(t,e)),hd={cs:0,en:1,de:2},dl={cs:"cs-CZ",en:"en-GB",de:"de-DE"},cd=Math.min(screen.width,screen.height)<700,Mt="cs",dt=document.documentElement.dataset.state,Yr=(e)=>Mt==="cs"?e.replace(/(^|[\s(„])([kosuvzaiKOSUVZAI]) /g,"$1$2 "):e,Ji=(e)=>Yr(e[hd[Mt]]),qt=(e,...t)=>Ji(ks[e+dt]||ks[e]).replace(/\{(\d)\}/g,(n,i)=>t[i]),wv=(e,t=1)=>e.toFixed(t).replace(".",Mt==="en"?".":","),_n=new Yo({antialias:!0,alpha:!0});_n.setPixelRatio(Math.min(devicePixelRatio,cd?1.75:2));_n.toneMapping=ln;Ie("#scena").prepend(_n.domElement);var $i=new wr,pt=new Pt(30,1,0.1,260),ct=new Qo(pt,_n.domElement);ct.enableDamping=!0;ct.dampingFactor=0.12;ct.minDistance=0.35;ct.maxDistance=90;ct.minAzimuthAngle=-1.2;ct.maxAzimuthAngle=1.2;ct.minPolarAngle=0.5;ct.maxPolarAngle=2.7;var Tv=new As(_n);$i.add(new Ir(16777215,Math.PI));var Lt=jr[dt],pl=!0,mi=!matchMedia("(prefers-reduced-motion: reduce)").matches,dd=1,zt=!0,Is=Vr(dt,Lt),Ev=td({base:yv,version:xv,pictures:bv,small:cd,axes:Wc,redraw:()=>zt=!0,who:Zc}),Xt={},zn=zc({ren:_n,cam:pt,orb:ct,roots:[],tip:Ie("#nazev"),wide:(e)=>rl.has(e.split("|")[0]),redraw:()=>zt=!0,text:(e)=>{let t=al(e.split("|")[0],dt);return t&&[...t[1+hd[Mt]],Ji(sl[t[0]])].map(Yr)}});tn(".ikona, #predchozi, #dalsi, #jazyk button").forEach(zn.button);var Av=new z(0,0,1),nd=new rt;function ml(){Is=Vr(dt,Lt);let e=Xt[dt];if(!e)return;for(let t in e.turn){let n=e.turn[t],i=Xn(Is.a[t]-Xc[dt][t],360);if(n.userData.w===i)continue;n.userData.w=i;let{x:s,y:r,z:a,axis:o}=n.userData;n.matrix.makeTranslation(s,r,a).multiply(nd.makeRotationAxis(o||Av,i*tl)).multiply(nd.makeTranslation(-s,-r,-a)),n.matrixWorldNeedsUpdate=!0,zt=!0}}var Zr=0;async function Jr(e){if(e!==dt&&pl)Lt=jr[e];dt=e,Zr++;let t=Zr;if(zn.hide(),document.documentElement.dataset.state=e,history.replaceState(null,"",`../${e}/${location.search}${location.hash}`),ta(),!Xt[e]){let n=Ie("#nacitam");n.hidden=!1,n.textContent=qt("loading");try{Xt[e]=await Ev(e)}catch(i){if(console.error(i),t===Zr)n.textContent=qt("failed");return}if(Xt[e].root.visible=!1,$i.add(Xt[e].root),!$i.environment)$i.environment=Tv.fromEquirectangular(Xt[e].mirror).texture;Xt[e].mirror.dispose()}if(t!==Zr)return;Ie("#nacitam").hidden=!0;for(let n in Xt)Xt[n].root.visible=n===e;$r(),zn.roots([Xt[e].root]),ml(),zt=!0,ea(!0)}var pi=Object.keys(Ki),qn="celek",Ot=null,Ds=-1,Qi=!1,qr=!0,$r=()=>{let{mriz:e,sklo:t}=Xt[dt]?.turn||{};if(e)e.visible=!Qi;if(t)t.visible=qr;zt=!0},ud=(e)=>e.width<800?0:Math.min(Ie("#nahore").getBoundingClientRect().right-e.left,0.45*e.width);function Qr(e,t){let[n,[i,s],r]=qc[e],a=Ie("#scena").getBoundingClientRect(),o=Math.tan(pt.fov/2*tl),l=(a.width-ud(a))/a.height,h=a.width<800,c=new z(...n),d=new z(...r).normalize(),u=h?0.25:0;if(e==="malby")c.x=Yc[Ds<0?0:1],d.x*=-Ds;let m=Math.max(s/(1-u),i/l)/(2*o)*1.05;c.y+=m*o*u;let y=c.clone().addScaledVector(d,m),_=t||matchMedia("(prefers-reduced-motion: reduce)").matches;if(Ot=_?null:{a:pt.position.clone(),b:y,ta:ct.target.clone(),tb:c,u:0},_)pt.position.copy(y),ct.target.copy(c),ct.update();zt=!0}var Cs=(e,t)=>e[t+dt]||e[t];function gl(){let e=Ki[qn],t=pi.indexOf(qn),n=Ie("#zast-akce"),i=Cs(e,"act");if(Ie("#zast-poradi").textContent=qt("nth",t+1,pi.length),Ie("#zast-nazev").textContent=Ji(Cs(e,"h")),Ie("#zast-text").textContent=Ji(Cs(e,"t")),n.hidden=!i,i)n.textContent=qt(Qi?i+"Back":i);for(let a of tn("#zastavky button"))a.setAttribute("aria-pressed",a.dataset.view===qn),a.textContent=Ji(Cs(Ki[a.dataset.view],"b"));Ie("#predchozi").disabled=!t,Ie("#dalsi").disabled=t===pi.length-1;let s=Ie(`#zastavky [data-view=${qn}]`),r=Ie("#zastavky");r.scrollTo({left:s.offsetLeft-(r.clientWidth-s.offsetWidth)/2})}var vl=(e,t)=>{if(zn.hide(),qn=e,Ds=-1,Qi)Qi=!1,$r();Qr(e,t),gl()},Kr=(e)=>vl(pi[fl(pi.indexOf(qn)+e,0,pi.length-1)]);for(let e of pi){let t=document.createElement("button");t.dataset.view=e,t.onclick=()=>vl(e),Ie("#zastavky").append(t)}Ie("#predchozi").onclick=()=>Kr(-1);Ie("#dalsi").onclick=()=>Kr(1);var Rv=ui(fi[0],1,1),ul=ui(fi[1]+1,1,1)-0.000001,Zt=(e)=>{mi=e,Ie("#hrat").textContent=qt(mi?"pause":"start")},cn=(e)=>{dd=e;for(let t of tn("[data-speed]"))t.setAttribute("aria-pressed",+t.dataset.speed===e)},Dn=(e)=>{Lt=fl(e,Rv,ul),pl=!1,ml(),ea(!0)},fd={aNow:()=>{Dn(jc(Date.now())),cn(1),Zt(!0)},aHour:()=>{cn(60),Zt(!0)},aDay:()=>{cn(1440),Zt(!0)},aMoon:()=>{cn(86400),Zt(!0)},aStrike:()=>{Dn((Math.floor(Lt*24+0.0011111111111111111)+1)/24-0.00003472222222222222),cn(1),Zt(!0)},aMidnight:()=>{Dn(Math.floor(Lt+0.000046296296296296294)+1-0.00003472222222222222),cn(1),Zt(!0)},aMonth:()=>Dn(Lt+30),aWall:()=>{Ds=-Ds,Qr("malby")},aPlanets:()=>{cn(2592000),Zt(!0)},aGrille:()=>{Qi=!Qi,zn.hide(),$r(),gl()}};Ie("#zast-akce").onclick=()=>fd[Cs(Ki[qn],"act")]?.();Ie("#dnes").onclick=fd.aNow;Ie("#puvodni").onclick=()=>{Dn(jr[dt]),pl=!0,cn(1)};if(!ks.aGlass)Ie("#pohled").remove();else Ie("#sklo").onclick=(e)=>{qr=!qr,$r(),e.target.textContent=qt(e.target.dataset.t=qr?"aGlass":"aGlassBack")};Ie("#hrat").onclick=()=>Zt(!mi);tn("[data-speed]").forEach((e)=>e.onclick=()=>{cn(+e.dataset.speed),Zt(!0)});tn("[data-add]").forEach((e)=>e.onclick=()=>Dn(Lt+ +e.dataset.add));Ie("#datum").oninput=(e)=>{let[t,n,i]=e.target.value.split("-").map(Number);if(t>=fi[0]&&t<=fi[1]&&n&&i)Dn(ui(t,n,i)+Xn(Lt,1))};Ie("#hodiny").oninput=(e)=>{let[t,n]=e.target.value.split(":").map(Number);if(n>=0)Dn(Math.floor(Lt)+(t*60+n)/1440)};var id=0;function ea(e){let t=performance.now();if(!e&&t-id<120)return;id=t;let n=Is.s,i=Gr(Lt),s=Math.floor(n.t*3600+0.001),r=(c)=>String(c).padStart(2,"0"),a=(c,d)=>{let u=Ie(c);if(u.textContent!==d)u.textContent=d},o=(c)=>i.toLocaleDateString(dl[Mt],{...c,timeZone:"UTC"}),l=`${Math.floor(s/3600)}:${r(Math.floor(s/60)%60)}`;if(a("#h-datum",o({weekday:"long",day:"numeric",month:"long",year:"numeric"})),a("#cas",`${l}:${r(s%60)}`),document.activeElement!==Ie("#datum"))Ie("#datum").value=i.toISOString().slice(0,10);if(document.activeElement!==Ie("#hodiny"))Ie("#hodiny").value=`${r(Math.floor(s/3600))}:${r(Math.floor(s/60)%60)}`;let h={now:Is,s:n,state:dt,lang:Mt,say:Ji,nr:wv,day:o,hm:l};for(let[c,d]of[[ll,"h"],[hl,"r"]])c.forEach(([,u],m)=>a(`#${d}-${m}`,u(h)))}var sd=(e,t)=>{let n=document.createElement("dt"),i=document.createElement("dd");return n.textContent=qt(e),i.id=t,[n,i]};for(let e of Ps){let t=document.createElement("button");t.dataset.state=t.textContent=e,t.onclick=()=>e!==dt&&Jr(e),Ie("#stavy").append(t)}Ie("#stavy").hidden=Ps.length<2;Ie("#datum").min=fi[0]+"-01-01";Ie("#datum").max=fi[1]+"-12-31";function ta(){document.documentElement.lang=Mt,document.title=qt("name")+" – "+qt("over"),Ie("#jmeno").textContent=qt("name"),Ie("#zverejneni").textContent=Yr(Mv[dt][Mt]);for(let n of tn("[data-t]"))n.textContent=qt(n.dataset.t);for(let n of tn("[data-l]"))n.setAttribute("aria-label",qt(n.dataset.l));Ie("#zpet").href="../"+(Mt==="cs"?"":Mt+"/")+"#v"+dt;for(let n of tn("#jazyk button"))n.setAttribute("aria-pressed",n.lang===Mt);for(let n of tn("#stavy button"))n.setAttribute("aria-pressed",n.dataset.state===dt);Ie("#hud").replaceChildren(...ll.map(([n],i)=>{let s=document.createElement("div");return s.append(...sd(n,"h-"+i)),s})),Ie("#cisla").replaceChildren(...hl.flatMap(([n],i)=>sd(n,"r-"+i)));let e=Ie("#pozdeji"),t=e.querySelector("img");if(e.hidden=dt!==Gc,!e.hidden){if(t.alt=qt("later"),e.querySelector("figcaption").textContent=Yr(Sv[Mt]),!t.src)t.src=t.dataset.src}Zt(mi),gl(),ea(!0)}var es=Ie("#panel-btn"),rd=tn("[data-tab]");es.onclick=()=>{let e=document.body.classList.toggle("bez-panelu");es.setAttribute("aria-expanded",!e)};Ie("#lab-zavrit").onclick=()=>{es.click(),es.focus()};rd.forEach((e)=>e.onclick=()=>{for(let t of rd)t.setAttribute("aria-selected",t===e);for(let t of tn("[data-panel]"))t.hidden=t.dataset.panel!==e.dataset.tab});Ie("#vzhled").onclick=()=>{let e=document.documentElement.dataset.vzhled==="tmavy"?"svetly":"tmavy";document.documentElement.dataset.vzhled=e;try{localStorage.vzhled=e}catch{}};Ie("#cela").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();Ie("#napoveda-btn").onclick=()=>Ie("#napoveda").showModal();addEventListener("keydown",(e)=>{if(e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)||Ie("#napoveda").open)return;let t=e.key.toLowerCase();if(e.code==="Space"&&document.activeElement.tagName!=="BUTTON")Zt(!mi);else if(e.key==="ArrowRight")Kr(1);else if(e.key==="ArrowLeft")Kr(-1);else if(t==="o")es.click();else if(t==="f")Ie("#cela").click();else if(t==="p")Jr(Ps[(Ps.indexOf(dt)+1)%Ps.length]);else return;e.preventDefault()});var pd=()=>{let e=location.hash.slice(1);try{if(!dl[e])e=localStorage.jazyk}catch{}return dl[e]?e:"cs"};tn("#jazyk button").forEach((e)=>e.onclick=()=>{zn.hide(),Mt=e.lang,ta(),history.replaceState(null,"",Mt==="cs"?location.pathname+location.search:"#"+Mt);try{localStorage.jazyk=Mt}catch{}});addEventListener("hashchange",()=>{zn.hide(),Mt=pd(),ta()});var _l=!0;function md(){let e=Ie("#scena").getBoundingClientRect();if(!e.width||!e.height)return;_n.setSize(e.width,e.height),pt.aspect=e.width/e.height;let t=ud(e);if(t)pt.setViewOffset(e.width,e.height,-t/2,0,e.width,e.height);else pt.clearViewOffset();if(pt.updateProjectionMatrix(),_l)Qr(qn,!0);zt=!0}if(innerWidth<1100)es.click();Mt=pd();cn(1);ta();new ResizeObserver(md).observe(Ie("#scena"));md();ct.addEventListener("start",()=>{_l=!1,Ot=null});Jr(dt);var ad=performance.now(),od=new kn(new z(-14,0.3,-1),new z(24,26,4)),ld=new z;_n.setAnimationLoop((e)=>{let t=Math.min(1,(e-ad)/1000);if(ad=e,mi){if(Lt+=t*dd/86400,Lt>ul)Lt=ul,Zt(!1);ml()}if(Ot){_l=!1,zn.hide(),Ot.u=Math.min(1,Ot.u+t/0.7);let n=Ot.u*Ot.u*(3-2*Ot.u);if(pt.position.lerpVectors(Ot.a,Ot.b,n),ct.target.lerpVectors(Ot.ta,Ot.tb,n),Ot.u===1)Ot=null;zt=!0}else if(!od.containsPoint(ct.target))ld.copy(ct.target),od.clampPoint(ct.target,ct.target),pt.position.add(ct.target).sub(ld),zt=!0;if(ct.update())zt=!0;if(pt.position.y<0.25)pt.position.y=0.25,zt=!0;{let n=fl(pt.position.distanceTo(ct.target)*0.05,0.03,1);if(Math.abs(n-pt.near)>0.1*pt.near)pt.near=n,pt.updateProjectionMatrix(),zt=!0}if(zt&&Xt[dt])_n.render($i,pt),zt=!1;if(mi)ea()});window.__lic={help:zn,M:Xt,ren:_n,cam:pt,orb:ct,sc:$i,view:vl,look:Qr,go:Dn,play:Zt,speeds:cn,change:Jr,angles:Vr,get D(){return Lt},get state(){return dt},get now(){return Is},draw:()=>{zt=!0}};
