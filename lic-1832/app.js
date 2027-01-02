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
var Rh="180",$n={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Qn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ch=0,ja=1,Ih=2;var Xa=1,Ph=2,kn=3,ei=0,rn=1,Dt=2,ti=0,Ms=1,Za=2,qa=3,Ya=4,Sr=5,Zi=100,zh=101,Dh=102,Lh=103,Uh=104,Nh=200,wr=201,Fh=202,Oh=203,Bh=204,Mr=205,Hh=206,Gh=207,Vh=208,Wh=209,jh=210,Xh=211,Zh=212,qh=213,Yh=214,Tr=0,Er=1,Ar=2,Ts=3,kr=4,Rr=5,qi=6,Cr=7,Kh=0,Jh=1,$h=2,xn=0,Qh=1,ec=2,tc=3,nc=4,ic=5,sc=6,rc=7;var Yi=301,fi=302,Ki=303,Ir=304,Es=306,Ji=1000,ac=1001,oc=1002,$i=1003,lc=1004;var As=1005;var Rn=1006,Pr=1007;var Qi=1008;var ni=1009,hc=1010,cc=1011,ks=1012,Ka=1013,es=1014,Cn=1015,Rs=1016,Ja=1017,$a=1018,ts=1020,dc=35902,uc=35899,fc=1021,pc=1022,an=1023,zr=1026,Cs=1027,mc=1028,Qa=1029,gc=1030,eo=1031;var to=1033,Dr=33776,Lr=33777,Ur=33778,Nr=33779,no=35840,io=35841,so=35842,ro=35843,ao=36196,oo=37492,lo=37496,ho=37808,co=37809,uo=37810,fo=37811,po=37812,mo=37813,go=37814,vo=37815,_o=37816,yo=37817,bo=37818,xo=37819,So=37820,wo=37821,Mo=36492,To=36494,Eo=36495,Ao=36283,ko=36284,Ro=36285,Co=36286;var vc=3201;var _c=0,yc=1,pi="",Is="srgb",Ps="srgb-linear",Io="linear",ft="srgb";var bc=512,xc=513,Sc=514,Po=515,wc=516,Mc=517,Tc=518,Ec=519;var zo="300 es",Do=2000;class Hn{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hh=1234567,Ss=Math.PI/180,Wi=180/Math.PI;function ns(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pt[e&255]+Pt[e>>8&255]+Pt[e>>16&255]+Pt[e>>24&255]+"-"+Pt[t&255]+Pt[t>>8&255]+"-"+Pt[t>>16&15|64]+Pt[t>>24&255]+"-"+Pt[n&63|128]+Pt[n>>8&255]+"-"+Pt[n>>16&255]+Pt[n>>24&255]+Pt[i&255]+Pt[i>>8&255]+Pt[i>>16&255]+Pt[i>>24&255]).toLowerCase()}function qe(e,t,n){return Math.max(t,Math.min(n,e))}function Lo(e,t){return(e%t+t)%t}function bu(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function xu(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function ws(e,t,n){return(1-n)*e+n*t}function Su(e,t,n,i){return ws(e,t,1-Math.exp(-n*i))}function wu(e,t=1){return t-Math.abs(Lo(e,t*2)-t)}function Mu(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function Tu(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function Eu(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Au(e,t){return e+Math.random()*(t-e)}function ku(e){return e*(0.5-Math.random())}function Ru(e){if(e!==void 0)hh=e;let t=hh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Cu(e){return e*Ss}function Iu(e){return e*Wi}function Pu(e){return(e&e-1)===0&&e!==0}function zu(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function Du(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Lu(e,t,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),l=a(n/2),h=r((t+i)/2),c=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),m=r((i-t)/2),v=a((i-t)/2);switch(s){case"XYX":e.set(o*c,l*d,l*u,o*h);break;case"YZY":e.set(l*u,o*c,l*d,o*h);break;case"ZXZ":e.set(l*d,l*u,o*c,o*h);break;case"XZX":e.set(o*c,l*v,l*m,o*h);break;case"YXY":e.set(l*m,o*c,l*v,o*h);break;case"ZYZ":e.set(l*v,l*m,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gi(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error("Invalid component type.")}}function Bt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error("Invalid component type.")}}var Uo={DEG2RAD:Ss,RAD2DEG:Wi,generateUUID:ns,clamp:qe,euclideanModulo:Lo,mapLinear:bu,inverseLerp:xu,lerp:ws,damp:Su,pingpong:wu,smoothstep:Mu,smootherstep:Tu,randInt:Eu,randFloat:Au,randFloatSpread:ku,seededRandom:Ru,degToRad:Cu,radToDeg:Iu,isPowerOfTwo:Pu,ceilPowerOfTwo:zu,floorPowerOfTwo:Du,setQuaternionFromProperEuler:Lu,normalize:Bt,denormalize:Gi};class Ge{constructor(e=0,t=0){Ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Sn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],h=n[i+2],c=n[i+3],d=s[r+0],u=s[r+1],m=s[r+2],v=s[r+3];if(a===0){e[t+0]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c;return}if(a===1){e[t+0]=d,e[t+1]=u,e[t+2]=m,e[t+3]=v;return}if(c!==v||o!==d||l!==u||h!==m){let _=1-a,f=o*d+l*u+h*m+c*v,p=f>=0?1:-1,E=1-f*f;if(E>Number.EPSILON){let w=Math.sqrt(E),I=Math.atan2(w,f*p);_=Math.sin(_*I)/w,a=Math.sin(a*I)/w}let x=a*p;if(o=o*_+d*x,l=l*_+u*x,h=h*_+m*x,c=c*_+v*x,_===1-a){let w=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=w,l*=w,h*=w,c*=w}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],h=n[i+3],c=s[r],d=s[r+1],u=s[r+2],m=s[r+3];return e[t]=a*m+h*c+o*u-l*d,e[t+1]=o*m+h*d+l*c-a*u,e[t+2]=l*m+h*u+a*d-o*c,e[t+3]=h*m-a*c-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),h=a(i/2),c=a(s/2),d=o(n/2),u=o(i/2),m=o(s/2);switch(r){case"XYZ":this._x=d*h*c+l*u*m,this._y=l*u*c-d*h*m,this._z=l*h*m+d*u*c,this._w=l*h*c-d*u*m;break;case"YXZ":this._x=d*h*c+l*u*m,this._y=l*u*c-d*h*m,this._z=l*h*m-d*u*c,this._w=l*h*c+d*u*m;break;case"ZXY":this._x=d*h*c-l*u*m,this._y=l*u*c+d*h*m,this._z=l*h*m+d*u*c,this._w=l*h*c-d*u*m;break;case"ZYX":this._x=d*h*c-l*u*m,this._y=l*u*c+d*h*m,this._z=l*h*m-d*u*c,this._w=l*h*c+d*u*m;break;case"YZX":this._x=d*h*c+l*u*m,this._y=l*u*c+d*h*m,this._z=l*h*m-d*u*c,this._w=l*h*c-d*u*m;break;case"XZY":this._x=d*h*c-l*u*m,this._y=l*u*c-d*h*m,this._z=l*h*m+d*u*c,this._w=l*h*c+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],c=t[10],d=n+a+c;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(h-o)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>a&&n>c){let u=2*Math.sqrt(1+n-a-c);this._w=(h-o)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(a>c){let u=2*Math.sqrt(1+a-n-c);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(o+h)/u}else{let u=2*Math.sqrt(1+c-n-a);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(o+h)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:h}=t;return this._x=n*h+r*a+i*l-s*o,this._y=i*h+r*o+s*a-n*l,this._z=s*h+r*l+n*o-i*a,this._w=r*h-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,r=this._w,a=r*e._w+n*e._x+i*e._y+s*e._z;if(a<0)this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a;else this.copy(e);if(a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let o=1-a*a;if(o<=Number.EPSILON){let u=1-t;return this._w=u*r+t*this._w,this._x=u*n+t*this._x,this._y=u*i+t*this._y,this._z=u*s+t*this._z,this.normalize(),this}let l=Math.sqrt(o),h=Math.atan2(l,a),c=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=r*c+this._w*d,this._x=n*c+this._x*d,this._y=i*c+this._y*d,this._z=s*c+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,n=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ch.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ch.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),h=2*(a*t-s*i),c=2*(s*n-r*t);return this.x=t+o*l+r*c-a*h,this.y=n+o*h+a*l-s*c,this.z=i+o*c+s*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wa.copy(this).projectOnVector(e),this.sub(wa)}reflect(e){return this.sub(wa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var wa=new P,ch=new Sn;class Ve{constructor(e,t,n,i,s,r,a,o,l){if(Ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=o,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],h=n[4],c=n[7],d=n[2],u=n[5],m=n[8],v=i[0],_=i[3],f=i[6],p=i[1],E=i[4],x=i[7],w=i[2],I=i[5],k=i[8];return s[0]=r*v+a*p+o*w,s[3]=r*_+a*E+o*I,s[6]=r*f+a*x+o*k,s[1]=l*v+h*p+c*w,s[4]=l*_+h*E+c*I,s[7]=l*f+h*x+c*k,s[2]=d*v+u*p+m*w,s[5]=d*_+u*E+m*I,s[8]=d*f+u*x+m*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],h=e[8];return t*r*h-t*a*l-n*s*h+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],h=e[8],c=h*r-a*l,d=a*o-h*s,u=l*s-r*o,m=t*c+n*d+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=c*v,e[1]=(i*l-h*n)*v,e[2]=(a*n-i*r)*v,e[3]=d*v,e[4]=(h*t-i*o)*v,e[5]=(i*s-a*t)*v,e[6]=u*v,e[7]=(n*o-l*t)*v,e[8]=(r*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ma.makeScale(e,t)),this}rotate(e){return this.premultiply(Ma.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ma.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Ma=new Ve;function No(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ji(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Ac(){let e=ji("canvas");return e.style.display="block",e}var dh={};function Xi(e){if(e in dh)return;dh[e]=!0,console.warn(e)}function kc(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var uh=new Ve().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),fh=new Ve().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Uu(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=On(s.r),s.g=On(s.g),s.b=On(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Xi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Xi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,r)}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:uh,fromXYZ:fh,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:uh,fromXYZ:fh,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var $e=Uu();function On(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Vi(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Ri;class Fo{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Ri===void 0)Ri=ji("canvas");Ri.width=e.width,Ri.height=e.height;let i=Ri.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Ri}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ji("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=On(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(On(t[n]/255)*255);else t[n]=On(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Nu=0;class zs{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(t instanceof VideoFrame)e.set(t.displayHeight,t.displayWidth,0);else if(t!==null)e.set(t.width,t.height,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Ta(i[r].image));else s.push(Ta(i[r]))}else s=Ta(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Ta(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return Fo.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var Fu=0,Ea=new P;class Rt extends Hn{constructor(e=Rt.DEFAULT_IMAGE,t=Rt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Rt.DEFAULT_ANISOTROPY,h=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=ns(),this.name="",this.source=new zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(Ea).x}get height(){return this.source.getSize(Ea).y}get depth(){return this.source.getSize(Ea).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Rt.DEFAULT_IMAGE=null;Rt.DEFAULT_MAPPING=300;Rt.DEFAULT_ANISOTROPY=1;class bt{constructor(e=0,t=0,n=0,i=1){bt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);if(t<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/t,this.y=e.y/t,this.z=e.z/t;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],h=o[4],c=o[8],d=o[1],u=o[5],m=o[9],v=o[2],_=o[6],f=o[10];if(Math.abs(h-d)<0.01&&Math.abs(c-v)<0.01&&Math.abs(m-_)<0.01){if(Math.abs(h+d)<0.1&&Math.abs(c+v)<0.1&&Math.abs(m+_)<0.1&&Math.abs(l+u+f-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,x=(u+1)/2,w=(f+1)/2,I=(h+d)/4,k=(c+v)/4,C=(m+_)/4;if(E>x&&E>w)if(E<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(E),i=I/n,s=k/n;else if(x>w)if(x<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(x),n=I/i,s=C/i;else if(w<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(w),n=k/s,i=C/s;return this.set(n,i,s,t),this}let p=Math.sqrt((_-m)*(_-m)+(c-v)*(c-v)+(d-h)*(d-h));if(Math.abs(p)<0.001)p=1;return this.x=(_-m)/p,this.y=(c-v)/p,this.z=(d-h)/p,this.w=Math.acos((l+u+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Oo extends Hn{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new Rt(i);this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(e!==null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new zs(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null)this.depthTexture=e.depthTexture.clone();return this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gn extends Oo{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class Fr extends Rt{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ds extends Rt{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class In{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gn.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,gn);else gn.fromBufferAttribute(s,r);gn.applyMatrix4(e.matrixWorld),this.expandByPoint(gn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();ir.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();ir.copy(n.boundingBox)}ir.applyMatrix4(e.matrixWorld),this.union(ir)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gn),gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_s),sr.subVectors(this.max,_s),Ci.subVectors(e.a,_s),Ii.subVectors(e.b,_s),Pi.subVectors(e.c,_s),Xn.subVectors(Ii,Ci),Zn.subVectors(Pi,Ii),hi.subVectors(Ci,Pi);let t=[0,-Xn.z,Xn.y,0,-Zn.z,Zn.y,0,-hi.z,hi.y,Xn.z,0,-Xn.x,Zn.z,0,-Zn.x,hi.z,0,-hi.x,-Xn.y,Xn.x,0,-Zn.y,Zn.x,0,-hi.y,hi.x,0];if(!Aa(t,Ci,Ii,Pi,sr))return!1;if(t=[1,0,0,0,1,0,0,0,1],!Aa(t,Ci,Ii,Pi,sr))return!1;return rr.crossVectors(Xn,Zn),t=[rr.x,rr.y,rr.z],Aa(t,Ci,Ii,Pi,sr)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(gn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Dn),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Dn=[new P,new P,new P,new P,new P,new P,new P,new P],gn=new P,ir=new In,Ci=new P,Ii=new P,Pi=new P,Xn=new P,Zn=new P,hi=new P,_s=new P,sr=new P,rr=new P,ci=new P;function Aa(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){ci.fromArray(e,r);let o=s.x*Math.abs(ci.x)+s.y*Math.abs(ci.y)+s.z*Math.abs(ci.z),l=t.dot(ci),h=n.dot(ci),c=i.dot(ci);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Ou=new In,ys=new P,ka=new P;class Ls{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Ou.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ys.subVectors(e,this.center);let t=ys.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(ys,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else ka.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ys.copy(e.center).add(ka)),this.expandByPoint(ys.copy(e.center).sub(ka));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Ln=new P,Ra=new P,ar=new P,qn=new P,Ca=new P,or=new P,Ia=new P;class is{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ln)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ln.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Ln.copy(this.origin).addScaledVector(this.direction,t),Ln.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Ra.copy(e).add(t).multiplyScalar(0.5),ar.copy(t).sub(e).normalize(),qn.copy(this.origin).sub(Ra);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(ar),a=qn.dot(this.direction),o=-qn.dot(ar),l=qn.lengthSq(),h=Math.abs(1-r*r),c,d,u,m;if(h>0)if(c=r*o-a,d=r*a-o,m=s*h,c>=0)if(d>=-m)if(d<=m){let v=1/h;c*=v,d*=v,u=c*(c+r*d+2*a)+d*(r*c+d+2*o)+l}else d=s,c=Math.max(0,-(r*d+a)),u=-c*c+d*(d+2*o)+l;else d=-s,c=Math.max(0,-(r*d+a)),u=-c*c+d*(d+2*o)+l;else if(d<=-m)c=Math.max(0,-(-r*s+a)),d=c>0?-s:Math.min(Math.max(-s,-o),s),u=-c*c+d*(d+2*o)+l;else if(d<=m)c=0,d=Math.min(Math.max(-s,-o),s),u=d*(d+2*o)+l;else c=Math.max(0,-(r*s+a)),d=c>0?s:Math.min(Math.max(-s,-o),s),u=-c*c+d*(d+2*o)+l;else d=r>0?-s:s,c=Math.max(0,-(r*d+a)),u=-c*c+d*(d+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,c);if(i)i.copy(Ra).addScaledVector(ar,d);return u}intersectSphere(e,t){Ln.subVectors(e.center,this.origin);let n=Ln.dot(this.direction),i=Ln.dot(Ln)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,d=this.origin;if(l>=0)n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l;else n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l;if(h>=0)s=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h;else s=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(c>=0)a=(e.min.z-d.z)*c,o=(e.max.z-d.z)*c;else a=(e.max.z-d.z)*c,o=(e.min.z-d.z)*c;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ln)!==null}intersectTriangle(e,t,n,i,s){Ca.subVectors(t,e),or.subVectors(n,e),Ia.crossVectors(Ca,or);let r=this.direction.dot(Ia),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;qn.subVectors(this.origin,e);let o=a*this.direction.dot(or.crossVectors(qn,or));if(o<0)return null;let l=a*this.direction.dot(Ca.cross(qn));if(l<0)return null;if(o+l>r)return null;let h=-a*qn.dot(Ia);if(h<0)return null;return this.at(h/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ot{constructor(e,t,n,i,s,r,a,o,l,h,c,d,u,m,v,_){if(ot.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,h,c,d,u,m,v,_)}set(e,t,n,i,s,r,a,o,l,h,c,d,u,m,v,_){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=s,f[5]=r,f[9]=a,f[13]=o,f[2]=l,f[6]=h,f[10]=c,f[14]=d,f[3]=u,f[7]=m,f[11]=v,f[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ot().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/zi.setFromMatrixColumn(e,0).length(),s=1/zi.setFromMatrixColumn(e,1).length(),r=1/zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),h=Math.cos(s),c=Math.sin(s);if(e.order==="XYZ"){let d=r*h,u=r*c,m=a*h,v=a*c;t[0]=o*h,t[4]=-o*c,t[8]=l,t[1]=u+m*l,t[5]=d-v*l,t[9]=-a*o,t[2]=v-d*l,t[6]=m+u*l,t[10]=r*o}else if(e.order==="YXZ"){let d=o*h,u=o*c,m=l*h,v=l*c;t[0]=d+v*a,t[4]=m*a-u,t[8]=r*l,t[1]=r*c,t[5]=r*h,t[9]=-a,t[2]=u*a-m,t[6]=v+d*a,t[10]=r*o}else if(e.order==="ZXY"){let d=o*h,u=o*c,m=l*h,v=l*c;t[0]=d-v*a,t[4]=-r*c,t[8]=m+u*a,t[1]=u+m*a,t[5]=r*h,t[9]=v-d*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let d=r*h,u=r*c,m=a*h,v=a*c;t[0]=o*h,t[4]=m*l-u,t[8]=d*l+v,t[1]=o*c,t[5]=v*l+d,t[9]=u*l-m,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let d=r*o,u=r*l,m=a*o,v=a*l;t[0]=o*h,t[4]=v-d*c,t[8]=m*c+u,t[1]=c,t[5]=r*h,t[9]=-a*h,t[2]=-l*h,t[6]=u*c+m,t[10]=d-v*c}else if(e.order==="XZY"){let d=r*o,u=r*l,m=a*o,v=a*l;t[0]=o*h,t[4]=-c,t[8]=l*h,t[1]=d*c+v,t[5]=r*h,t[9]=u*c-m,t[2]=m*c-u,t[6]=a*h,t[10]=v*c+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bu,e,Hu)}lookAt(e,t,n){let i=this.elements;if(nn.subVectors(e,t),nn.lengthSq()===0)nn.z=1;if(nn.normalize(),Yn.crossVectors(n,nn),Yn.lengthSq()===0){if(Math.abs(n.z)===1)nn.x+=0.0001;else nn.z+=0.0001;nn.normalize(),Yn.crossVectors(n,nn)}return Yn.normalize(),lr.crossVectors(nn,Yn),i[0]=Yn.x,i[4]=lr.x,i[8]=nn.x,i[1]=Yn.y,i[5]=lr.y,i[9]=nn.y,i[2]=Yn.z,i[6]=lr.z,i[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],h=n[1],c=n[5],d=n[9],u=n[13],m=n[2],v=n[6],_=n[10],f=n[14],p=n[3],E=n[7],x=n[11],w=n[15],I=i[0],k=i[4],C=i[8],O=i[12],S=i[1],b=i[5],A=i[9],F=i[13],V=i[2],B=i[6],Z=i[10],W=i[14],Q=i[3],H=i[7],z=i[11],Y=i[15];return s[0]=r*I+a*S+o*V+l*Q,s[4]=r*k+a*b+o*B+l*H,s[8]=r*C+a*A+o*Z+l*z,s[12]=r*O+a*F+o*W+l*Y,s[1]=h*I+c*S+d*V+u*Q,s[5]=h*k+c*b+d*B+u*H,s[9]=h*C+c*A+d*Z+u*z,s[13]=h*O+c*F+d*W+u*Y,s[2]=m*I+v*S+_*V+f*Q,s[6]=m*k+v*b+_*B+f*H,s[10]=m*C+v*A+_*Z+f*z,s[14]=m*O+v*F+_*W+f*Y,s[3]=p*I+E*S+x*V+w*Q,s[7]=p*k+E*b+x*B+w*H,s[11]=p*C+E*A+x*Z+w*z,s[15]=p*O+E*F+x*W+w*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],h=e[2],c=e[6],d=e[10],u=e[14],m=e[3],v=e[7],_=e[11],f=e[15];return m*(+s*o*c-i*l*c-s*a*d+n*l*d+i*a*u-n*o*u)+v*(+t*o*u-t*l*d+s*r*d-i*r*u+i*l*h-s*o*h)+_*(+t*l*c-t*a*u-s*r*c+n*r*u+s*a*h-n*l*h)+f*(-i*a*h-t*o*c+t*a*d+i*r*c-n*r*d+n*o*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],h=e[8],c=e[9],d=e[10],u=e[11],m=e[12],v=e[13],_=e[14],f=e[15],p=c*_*l-v*d*l+v*o*u-a*_*u-c*o*f+a*d*f,E=m*d*l-h*_*l-m*o*u+r*_*u+h*o*f-r*d*f,x=h*v*l-m*c*l+m*a*u-r*v*u-h*a*f+r*c*f,w=m*c*o-h*v*o-m*a*d+r*v*d+h*a*_-r*c*_,I=t*p+n*E+i*x+s*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/I;return e[0]=p*k,e[1]=(v*d*s-c*_*s-v*i*u+n*_*u+c*i*f-n*d*f)*k,e[2]=(a*_*s-v*o*s+v*i*l-n*_*l-a*i*f+n*o*f)*k,e[3]=(c*o*s-a*d*s-c*i*l+n*d*l+a*i*u-n*o*u)*k,e[4]=E*k,e[5]=(h*_*s-m*d*s+m*i*u-t*_*u-h*i*f+t*d*f)*k,e[6]=(m*o*s-r*_*s-m*i*l+t*_*l+r*i*f-t*o*f)*k,e[7]=(r*d*s-h*o*s+h*i*l-t*d*l-r*i*u+t*o*u)*k,e[8]=x*k,e[9]=(m*c*s-h*v*s-m*n*u+t*v*u+h*n*f-t*c*f)*k,e[10]=(r*v*s-m*a*s+m*n*l-t*v*l-r*n*f+t*a*f)*k,e[11]=(h*a*s-r*c*s-h*n*l+t*c*l+r*n*u-t*a*u)*k,e[12]=w*k,e[13]=(h*v*i-m*c*i+m*n*d-t*v*d-h*n*_+t*c*_)*k,e[14]=(m*a*i-r*v*i-m*n*o+t*v*o+r*n*_-t*a*_)*k,e[15]=(r*c*i-h*a*i+h*n*o-t*c*o-r*n*d+t*a*d)*k,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,h=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,h*a+n,h*o-i*r,0,l*o-i*a,h*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,h=r+r,c=a+a,d=s*l,u=s*h,m=s*c,v=r*h,_=r*c,f=a*c,p=o*l,E=o*h,x=o*c,{x:w,y:I,z:k}=n;return i[0]=(1-(v+f))*w,i[1]=(u+x)*w,i[2]=(m-E)*w,i[3]=0,i[4]=(u-x)*I,i[5]=(1-(d+f))*I,i[6]=(_+p)*I,i[7]=0,i[8]=(m+E)*k,i[9]=(_-p)*k,i[10]=(1-(d+v))*k,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=zi.set(i[0],i[1],i[2]).length(),r=zi.set(i[4],i[5],i[6]).length(),a=zi.set(i[8],i[9],i[10]).length();if(this.determinant()<0)s=-s;e.x=i[12],e.y=i[13],e.z=i[14],vn.copy(this);let l=1/s,h=1/r,c=1/a;return vn.elements[0]*=l,vn.elements[1]*=l,vn.elements[2]*=l,vn.elements[4]*=h,vn.elements[5]*=h,vn.elements[6]*=h,vn.elements[8]*=c,vn.elements[9]*=c,vn.elements[10]*=c,t.setFromRotationMatrix(vn),n.x=s,n.y=r,n.z=a,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,h=2*s/(t-e),c=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),m,v;if(o)m=s/(r-s),v=r*s/(r-s);else if(a===2000)m=-(r+s)/(r-s),v=-2*r*s/(r-s);else if(a===2001)m=-r/(r-s),v=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,h=2/(t-e),c=2/(n-i),d=-(t+e)/(t-e),u=-(n+i)/(n-i),m,v;if(o)m=1/(r-s),v=r/(r-s);else if(a===2000)m=-2/(r-s),v=-(r+s)/(r-s);else if(a===2001)m=-1/(r-s),v=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=c,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var zi=new P,vn=new ot,Bu=new P(0,0,0),Hu=new P(1,1,1),Yn=new P,lr=new P,nn=new P,ph=new ot,mh=new Sn;class bn{constructor(e=0,t=0,n=0,i=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],h=i[9],c=i[2],d=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(qe(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<0.9999999)this._y=Math.atan2(a,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-c,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(qe(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-c,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-qe(c,-1,1)),Math.abs(c)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(qe(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-h,l),this._y=Math.atan2(-c,s);else this._x=0,this._y=Math.atan2(a,u);break;case"XZY":if(this._z=Math.asin(-qe(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-h,u),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return ph.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ph,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mh.setFromEuler(this),this.setFromQuaternion(mh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class Us{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Gu=0,gh=new P,Di=new Sn,Un=new ot,hr=new P,bs=new P,Vu=new P,Wu=new Sn,vh=new P(1,0,0),_h=new P(0,1,0),yh=new P(0,0,1),bh={type:"added"},ju={type:"removed"},Li={type:"childadded",child:null},Pa={type:"childremoved",child:null};class Gt extends Hn{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Gt.DEFAULT_UP.clone();let e=new P,t=new bn,n=new Sn,i=new P(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ot},normalMatrix:{value:new Ve}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=Gt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Us,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.multiply(Di),this}rotateOnWorldAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.premultiply(Di),this}rotateX(e){return this.rotateOnAxis(vh,e)}rotateY(e){return this.rotateOnAxis(_h,e)}rotateZ(e){return this.rotateOnAxis(yh,e)}translateOnAxis(e,t){return gh.copy(e).applyQuaternion(this.quaternion),this.position.add(gh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vh,e)}translateY(e){return this.translateOnAxis(_h,e)}translateZ(e){return this.translateOnAxis(yh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)hr.copy(e);else hr.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Un.lookAt(bs,hr,this.up);else Un.lookAt(hr,bs,this.up);if(this.quaternion.setFromRotationMatrix(Un),i)Un.extractRotation(i.matrixWorld),Di.setFromRotationMatrix(Un),this.quaternion.premultiply(Di.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bh),Li.child=e,this.dispatchEvent(Li),Li.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(ju),Pa.child=e,this.dispatchEvent(Pa),Pa.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Un.multiply(e.parent.matrixWorld);return e.applyMatrix4(Un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bh),Li.child=e,this.dispatchEvent(Li),Li.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,e,Vu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,Wu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null)n.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(t===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,this.name!=="")i.name=this.name;if(this.castShadow===!0)i.castShadow=!0;if(this.receiveShadow===!0)i.receiveShadow=!0;if(this.visible===!1)i.visible=!1;if(this.frustumCulled===!1)i.frustumCulled=!1;if(this.renderOrder!==0)i.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1)i.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,h=o.length;l<h;l++){let c=o[l];s(e.shapes,c)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),h=r(e.images),c=r(e.shapes),d=r(e.skeletons),u=r(e.animations),m=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(h.length>0)n.images=h;if(c.length>0)n.shapes=c;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(m.length>0)n.nodes=m}return n.object=i,n;function r(a){let o=[];for(let l in a){let h=a[l];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}}Gt.DEFAULT_UP=new P(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=new P,Nn=new P,za=new P,Fn=new P,Ui=new P,Ni=new P,xh=new P,Da=new P,La=new P,Ua=new P,Na=new bt,Fa=new bt,Oa=new bt;class cn{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),_n.subVectors(e,t),i.cross(_n);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){_n.subVectors(i,t),Nn.subVectors(n,t),za.subVectors(e,t);let r=_n.dot(_n),a=_n.dot(Nn),o=_n.dot(za),l=Nn.dot(Nn),h=Nn.dot(za),c=r*l-a*a;if(c===0)return s.set(0,0,0),null;let d=1/c,u=(l*o-a*h)*d,m=(r*h-a*o)*d;return s.set(1-u-m,m,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Fn)===null)return!1;return Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,Fn)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Fn.x),o.addScaledVector(r,Fn.y),o.addScaledVector(a,Fn.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return Na.setScalar(0),Fa.setScalar(0),Oa.setScalar(0),Na.fromBufferAttribute(e,t),Fa.fromBufferAttribute(e,n),Oa.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Na,s.x),r.addScaledVector(Fa,s.y),r.addScaledVector(Oa,s.z),r}static isFrontFacing(e,t,n,i){return _n.subVectors(n,t),Nn.subVectors(e,t),_n.cross(Nn).dot(i)<0?!0:!1}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),_n.cross(Nn).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return cn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return cn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return cn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return cn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return cn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;Ui.subVectors(i,n),Ni.subVectors(s,n),Da.subVectors(e,n);let o=Ui.dot(Da),l=Ni.dot(Da);if(o<=0&&l<=0)return t.copy(n);La.subVectors(e,i);let h=Ui.dot(La),c=Ni.dot(La);if(h>=0&&c<=h)return t.copy(i);let d=o*c-h*l;if(d<=0&&o>=0&&h<=0)return r=o/(o-h),t.copy(n).addScaledVector(Ui,r);Ua.subVectors(e,s);let u=Ui.dot(Ua),m=Ni.dot(Ua);if(m>=0&&u<=m)return t.copy(s);let v=u*l-o*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Ni,a);let _=h*m-u*c;if(_<=0&&c-h>=0&&u-m>=0)return xh.subVectors(s,i),a=(c-h)/(c-h+(u-m)),t.copy(i).addScaledVector(xh,a);let f=1/(_+v+d);return r=v*f,a=d*f,t.copy(n).addScaledVector(Ui,r).addScaledVector(Ni,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}var Rc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},cr={h:0,s:0,l:0};function Ba(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class Ye{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=$e.workingColorSpace){if(e=Lo(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Ba(r,s,e+0.3333333333333333),this.g=Ba(r,s,e),this.b=Ba(r,s,e-0.3333333333333333)}return $e.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Rc[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else console.warn("THREE.Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=On(e.r),this.g=On(e.g),this.b=On(e.b),this}copyLinearToSRGB(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return $e.workingToColorSpace(zt.copy(this),e),Math.round(qe(zt.r*255,0,255))*65536+Math.round(qe(zt.g*255,0,255))*256+Math.round(qe(zt.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(zt.copy(this),t);let{r:n,g:i,b:s}=zt,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,h=(a+r)/2;if(a===r)o=0,l=0;else{let c=r-a;switch(l=h<=0.5?c/(r+a):c/(2-r-a),r){case n:o=(i-s)/c+(i<s?6:0);break;case i:o=(s-n)/c+2;break;case s:o=(n-i)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e="srgb"){$e.workingToColorSpace(zt.copy(this),e);let{r:t,g:n,b:i}=zt;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Kn),this.setHSL(Kn.h+e,Kn.s+t,Kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Kn),e.getHSL(cr);let n=ws(Kn.h,cr.h,t),i=ws(Kn.s,cr.s,t),s=ws(Kn.l,cr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var zt=new Ye;Ye.NAMES=Rc;var Xu=0;class mi extends Hn{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!=="")n.name=this.name;if(this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)n.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.shadowSide!==null)n.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)n.blending=this.blending;if(this.side!==0)n.side=this.side;if(this.vertexColors===!0)n.vertexColors=!0;if(this.opacity<1)n.opacity=this.opacity;if(this.transparent===!0)n.transparent=!0;if(this.blendSrc!==204)n.blendSrc=this.blendSrc;if(this.blendDst!==205)n.blendDst=this.blendDst;if(this.blendEquation!==100)n.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)n.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)n.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)n.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)n.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)n.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)n.depthFunc=this.depthFunc;if(this.depthTest===!1)n.depthTest=this.depthTest;if(this.depthWrite===!1)n.depthWrite=this.depthWrite;if(this.colorWrite===!1)n.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)n.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)n.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)n.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)n.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)n.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)n.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)n.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)n.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)n.rotation=this.rotation;if(this.polygonOffset===!0)n.polygonOffset=!0;if(this.polygonOffsetFactor!==0)n.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)n.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)n.linewidth=this.linewidth;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.dithering===!0)n.dithering=!0;if(this.alphaTest>0)n.alphaTest=this.alphaTest;if(this.alphaHash===!0)n.alphaHash=!0;if(this.alphaToCoverage===!0)n.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)n.premultipliedAlpha=!0;if(this.forceSinglePass===!0)n.forceSinglePass=!0;if(this.wireframe===!0)n.wireframe=!0;if(this.wireframeLinewidth>1)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)n.flatShading=!0;if(this.visible===!1)n.visible=!1;if(this.toneMapped===!1)n.toneMapped=!1;if(this.fog===!1)n.fog=!1;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}class ss extends mi{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var xt=new P,dr=new Ge,Zu=0;class st{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyMatrix3(e),this.setXY(t,dr.x,dr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=Gi(n,this.array);return n}setComponent(e,t,n){if(this.normalized)n=Bt(n,this.array);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=Gi(t,this.array);return t}setX(e,t){if(this.normalized)t=Bt(t,this.array);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=Gi(t,this.array);return t}setY(e,t){if(this.normalized)t=Bt(t,this.array);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=Gi(t,this.array);return t}setZ(e,t){if(this.normalized)t=Bt(t,this.array);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=Gi(t,this.array);return t}setW(e,t){if(this.normalized)t=Bt(t,this.array);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=Bt(t,this.array),n=Bt(n,this.array);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=Bt(t,this.array),n=Bt(n,this.array),i=Bt(i,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=Bt(t,this.array),n=Bt(n,this.array),i=Bt(i,this.array),s=Bt(s,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")e.name=this.name;if(this.usage!==35044)e.usage=this.usage;return e}}class Or extends st{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Br extends st{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Bn extends st{constructor(e,t,n){super(new Float32Array(e),t,n)}}var qu=0,hn=new ot,Ha=new Gt,Fi=new P,sn=new In,xs=new In,Et=new P;class Yt extends Hn{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((No(e))?Br:Or)(e,1);else this.index=e;return this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Ve().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,t,n){return hn.makeTranslation(e,t,n),this.applyMatrix4(hn),this}scale(e,t,n){return hn.makeScale(e,t,n),this.applyMatrix4(hn),this}lookAt(e){return Ha.lookAt(e),Ha.updateMatrix(),this.applyMatrix4(Ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fi).negate(),this.translate(Fi.x,Fi.y,Fi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Bn(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new In;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(sn.setFromBufferAttribute(s),this.morphTargetsRelative)Et.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Et);else this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Ls;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(xs.setFromBufferAttribute(a),this.morphTargetsRelative)Et.addVectors(sn.min,xs.min),sn.expandByPoint(Et),Et.addVectors(sn.max,xs.max),sn.expandByPoint(Et);else sn.expandByPoint(xs.min),sn.expandByPoint(xs.max)}sn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Et.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Et));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++){if(Et.fromBufferAttribute(a,l),o)Fi.fromBufferAttribute(e,l),Et.add(Fi);i=Math.max(i,n.distanceToSquared(Et))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new st(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],o=[];for(let C=0;C<n.count;C++)a[C]=new P,o[C]=new P;let l=new P,h=new P,c=new P,d=new Ge,u=new Ge,m=new Ge,v=new P,_=new P;function f(C,O,S){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,O),c.fromBufferAttribute(n,S),d.fromBufferAttribute(s,C),u.fromBufferAttribute(s,O),m.fromBufferAttribute(s,S),h.sub(l),c.sub(l),u.sub(d),m.sub(d);let b=1/(u.x*m.y-m.x*u.y);if(!isFinite(b))return;v.copy(h).multiplyScalar(m.y).addScaledVector(c,-u.y).multiplyScalar(b),_.copy(c).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(b),a[C].add(v),a[O].add(v),a[S].add(v),o[C].add(_),o[O].add(_),o[S].add(_)}let p=this.groups;if(p.length===0)p=[{start:0,count:e.count}];for(let C=0,O=p.length;C<O;++C){let S=p[C],{start:b,count:A}=S;for(let F=b,V=b+A;F<V;F+=3)f(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let E=new P,x=new P,w=new P,I=new P;function k(C){w.fromBufferAttribute(i,C),I.copy(w);let O=a[C];E.copy(O),E.sub(w.multiplyScalar(w.dot(O))).normalize(),x.crossVectors(I,O);let b=x.dot(o[C])<0?-1:1;r.setXYZW(C,E.x,E.y,E.z,b)}for(let C=0,O=p.length;C<O;++C){let S=p[C],{start:b,count:A}=S;for(let F=b,V=b+A;F<V;F+=3)k(e.getX(F+0)),k(e.getX(F+1)),k(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new st(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new P,s=new P,r=new P,a=new P,o=new P,l=new P,h=new P,c=new P;if(e)for(let d=0,u=e.count;d<u;d+=3){let m=e.getX(d+0),v=e.getX(d+1),_=e.getX(d+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,_),h.subVectors(r,s),c.subVectors(i,s),h.cross(c),a.fromBufferAttribute(n,m),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,_),a.add(h),o.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,s),c.subVectors(i,s),h.cross(c),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:h,normalized:c}=a,d=new l.constructor(o.length*h),u=0,m=0;for(let v=0,_=o.length;v<_;v++){if(a.isInterleavedBufferAttribute)u=o[v]*a.data.stride+a.offset;else u=o[v]*h;for(let f=0;f<h;f++)d[m++]=l[u++]}return new st(d,h,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Yt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let h=0,c=l.length;h<c;h++){let d=l[h],u=e(d,n);o.push(u)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!=="")e.name=this.name;if(Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],h=[];for(let c=0,d=l.length;c<d;c++){let u=l[c];h.push(u.toJSON(e.data))}if(h.length>0)i[o]=h,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],c=s[l];for(let d=0,u=c.length;d<u;d++)h.push(c[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,h=r.length;l<h;l++){let c=r[l];this.addGroup(c.start,c.count,c.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Sh=new ot,di=new is,ur=new Ls,wh=new P,fr=new P,pr=new P,mr=new P,Ga=new P,gr=new P,Mh=new P,vr=new P;class St extends Gt{constructor(e=new Yt,t=new ss){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){gr.set(0,0,0);for(let o=0,l=s.length;o<l;o++){let h=a[o],c=s[o];if(h===0)continue;if(Ga.fromBufferAttribute(c,e),r)gr.addScaledVector(Ga,h);else gr.addScaledVector(Ga.sub(t),h)}t.add(gr)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(ur.copy(n.boundingSphere),ur.applyMatrix4(s),di.copy(e.ray).recast(e.near),ur.containsPoint(di.origin)===!1){if(di.intersectSphere(ur,wh)===null)return;if(di.origin.distanceToSquared(wh)>(e.far-e.near)**2)return}if(Sh.copy(s).invert(),di.copy(e.ray).applyMatrix4(Sh),n.boundingBox!==null){if(di.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,di)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,c=s.attributes.normal,{groups:d,drawRange:u}=s;if(a!==null)if(Array.isArray(r))for(let m=0,v=d.length;m<v;m++){let _=d[m],f=r[_.materialIndex],p=Math.max(_.start,u.start),E=Math.min(a.count,Math.min(_.start+_.count,u.start+u.count));for(let x=p,w=E;x<w;x+=3){let I=a.getX(x),k=a.getX(x+1),C=a.getX(x+2);if(i=_r(this,f,e,n,l,h,c,I,k,C),i)i.faceIndex=Math.floor(x/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let m=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let _=m,f=v;_<f;_+=3){let p=a.getX(_),E=a.getX(_+1),x=a.getX(_+2);if(i=_r(this,r,e,n,l,h,c,p,E,x),i)i.faceIndex=Math.floor(_/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let m=0,v=d.length;m<v;m++){let _=d[m],f=r[_.materialIndex],p=Math.max(_.start,u.start),E=Math.min(o.count,Math.min(_.start+_.count,u.start+u.count));for(let x=p,w=E;x<w;x+=3){let I=x,k=x+1,C=x+2;if(i=_r(this,f,e,n,l,h,c,I,k,C),i)i.faceIndex=Math.floor(x/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let m=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let _=m,f=v;_<f;_+=3){let p=_,E=_+1,x=_+2;if(i=_r(this,r,e,n,l,h,c,p,E,x),i)i.faceIndex=Math.floor(_/3),t.push(i)}}}}function Yu(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;vr.copy(o),vr.applyMatrix4(e.matrixWorld);let h=n.ray.origin.distanceTo(vr);if(h<n.near||h>n.far)return null;return{distance:h,point:vr.clone(),object:e}}function _r(e,t,n,i,s,r,a,o,l,h){e.getVertexPosition(o,fr),e.getVertexPosition(l,pr),e.getVertexPosition(h,mr);let c=Yu(e,t,n,i,fr,pr,mr,Mh);if(c){let d=new P;if(cn.getBarycoord(Mh,fr,pr,mr,d),s)c.uv=cn.getInterpolatedAttribute(s,o,l,h,d,new Ge);if(r)c.uv1=cn.getInterpolatedAttribute(r,o,l,h,d,new Ge);if(a){if(c.normal=cn.getInterpolatedAttribute(a,o,l,h,d,new P),c.normal.dot(i.direction)>0)c.normal.multiplyScalar(-1)}let u={a:o,b:l,c:h,normal:new P,materialIndex:0};cn.getNormal(fr,pr,mr,u.normal),c.face=u,c.barycoord=d}return c}class rs extends Yt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],h=[],c=[],d=0,u=0;m("z","y","x",-1,-1,n,t,e,r,s,0),m("z","y","x",1,-1,n,t,-e,r,s,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new Bn(l,3)),this.setAttribute("normal",new Bn(h,3)),this.setAttribute("uv",new Bn(c,2));function m(v,_,f,p,E,x,w,I,k,C,O){let S=x/k,b=w/C,A=x/2,F=w/2,V=I/2,B=k+1,Z=C+1,W=0,Q=0,H=new P;for(let z=0;z<Z;z++){let Y=z*b-F;for(let ee=0;ee<B;ee++){let re=ee*S-A;H[v]=re*p,H[_]=Y*E,H[f]=V,l.push(H.x,H.y,H.z),H[v]=0,H[_]=0,H[f]=I>0?1:-1,h.push(H.x,H.y,H.z),c.push(ee/k),c.push(1-z/C),W+=1}}for(let z=0;z<C;z++)for(let Y=0;Y<k;Y++){let ee=d+Y+B*z,re=d+Y+B*(z+1),ue=d+(Y+1)+B*(z+1),xe=d+(Y+1)+B*z;o.push(ee,re,xe),o.push(re,ue,xe),Q+=6}a.addGroup(u,Q,O),u+=Q,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function gi(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion))if(s.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))t[n][i]=s.slice();else t[n][i]=s}}return t}function Lt(e){let t={};for(let n=0;n<e.length;n++){let i=gi(e[n]);for(let s in i)t[s]=i[s]}return t}function Ku(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Bo(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return $e.workingColorSpace}var Cc={clone:gi,merge:Lt},Ju=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$u=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class un extends mi{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ju,this.fragmentShader=$u,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gi(e.uniforms),this.uniformsGroups=Ku(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}}class Hr extends Gt{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var Jn=new P,Th=new Ge,Eh=new Ge;class Ht extends Hr{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=Wi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ss*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return Wi*2*Math.atan(Math.tan(Ss*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Jn.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z),Jn.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z)}getViewSize(e,t){return this.getViewBounds(e,Th,Eh),t.subVectors(Eh,Th)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ss*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}var Oi=-90,Bi=1;class Ho extends Gt{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ht(Oi,Bi,e,t);i.layers=this.layers,this.add(i);let s=new Ht(Oi,Bi,e,t);s.layers=this.layers,this.add(s);let r=new Ht(Oi,Bi,e,t);r.layers=this.layers,this.add(r);let a=new Ht(Oi,Bi,e,t);a.layers=this.layers,this.add(a);let o=new Ht(Oi,Bi,e,t);o.layers=this.layers,this.add(o);let l=new Ht(Oi,Bi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,h]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,o),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(c,d,u),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Gr extends Rt{constructor(e=[],t=301,n,i,s,r,a,o,l,h){super(e,t,n,i,s,r,a,o,l,h);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Go extends Gn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Gr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new rs(5,5,5),s=new un({name:"CubemapFromEquirect",uniforms:gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let r=new St(i,s),a=t.minFilter;if(t.minFilter===1008)t.minFilter=1006;return new Ho(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class dn extends Gt{constructor(){super();this.isGroup=!0,this.type="Group"}}var Qu={type:"move"};class Ns{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let v of e.hand.values()){let _=t.getJointPose(v,n),f=this._getHandJoint(l,v);if(_!==null)f.matrix.fromArray(_.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=_.radius;f.visible=_!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],d=h.position.distanceTo(c.position),u=0.02,m=0.005;if(l.inputState.pinching&&d>u+m)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&d<=u-m)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(Qu)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Fs extends Gt{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){if(super.copy(e,t),e.background!==null)this.background=e.background.clone();if(e.environment!==null)this.environment=e.environment.clone();if(e.fog!==null)this.fog=e.fog.clone();if(this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null)this.overrideMaterial=e.overrideMaterial.clone();return this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)t.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)t.object.backgroundIntensity=this.backgroundIntensity;if(t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)t.object.environmentIntensity=this.environmentIntensity;return t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Vr extends Rt{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,h=1003,c,d){super(null,r,a,o,l,h,i,s,c,d);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var Va=new P,ef=new P,tf=new Ve;class yn{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Va.subVectors(n,t).cross(ef.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Va),i=this.normal.dot(n);if(i===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let s=-(e.start.dot(this.normal)+this.constant)/i;if(s<0||s>1)return null;return t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||tf.getNormalMatrix(e),i=this.coplanarPoint(Va).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}var ui=new Ls,nf=new Ge(0.5,0.5),yr=new P;class Wr{constructor(e=new yn,t=new yn,n=new yn,i=new yn,s=new yn,r=new yn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],c=s[5],d=s[6],u=s[7],m=s[8],v=s[9],_=s[10],f=s[11],p=s[12],E=s[13],x=s[14],w=s[15];if(i[0].setComponents(l-r,u-h,f-m,w-p).normalize(),i[1].setComponents(l+r,u+h,f+m,w+p).normalize(),i[2].setComponents(l+a,u+c,f+v,w+E).normalize(),i[3].setComponents(l-a,u-c,f-v,w-E).normalize(),n)i[4].setComponents(o,d,_,x).normalize(),i[5].setComponents(l-o,u-d,f-_,w-x).normalize();else if(i[4].setComponents(l-o,u-d,f-_,w-x).normalize(),t===2000)i[5].setComponents(l+o,u+d,f+_,w+x).normalize();else if(t===2001)i[5].setComponents(o,d,_,x).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(e){ui.center.set(0,0,0);let t=nf.distanceTo(e.center);return ui.radius=0.7071067811865476+t,ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(yr.x=i.normal.x>0?e.max.x:e.min.x,yr.y=i.normal.y>0?e.max.y:e.min.y,yr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(yr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class jr extends Rt{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,h=1026,c=1){if(h!==1026&&h!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:c};super(d,i,s,r,a,o,h,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);if(this.compareFunction!==null)t.compareFunction=this.compareFunction;return t}}class Xr extends Rt{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class vi extends Yt{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,h=o+1,c=e/a,d=t/o,u=[],m=[],v=[],_=[];for(let f=0;f<h;f++){let p=f*d-r;for(let E=0;E<l;E++){let x=E*c-s;m.push(x,-p,0),v.push(0,0,1),_.push(E/a),_.push(1-f/o)}}for(let f=0;f<o;f++)for(let p=0;p<a;p++){let E=p+l*f,x=p+l*(f+1),w=p+1+l*(f+1),I=p+1+l*f;u.push(E,x,I),u.push(x,w,I)}this.setIndex(u),this.setAttribute("position",new Bn(m,3)),this.setAttribute("normal",new Bn(v,3)),this.setAttribute("uv",new Bn(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vi(e.width,e.height,e.widthSegments,e.heightSegments)}}class as extends mi{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Vo extends mi{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Wo extends mi{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function br(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function sf(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}class os{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class jo extends os{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,h=this._offsetPrev,c=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-t)/(i-t),v=m*m,_=v*m,f=-d*_+2*d*v-d*m,p=(1+d)*_+(-1.5-2*d)*v+(-0.5+d)*m+1,E=(-1-u)*_+(1.5+u)*v+0.5*m,x=u*_-u*v;for(let w=0;w!==a;++w)s[w]=f*r[h+w]+p*r[l+w]+E*r[o+w]+x*r[c+w];return s}}class Xo extends os{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,h=(n-t)/(i-t),c=1-h;for(let d=0;d!==a;++d)s[d]=r[l+d]*c+r[o+d]*h;return s}}class Zo extends os{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class fn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=br(t,this.TimeBufferType),this.values=br(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:br(e.times,Array),values:br(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(sf(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(!i){let c=a*n,d=c-n,u=c+n;for(let m=0;m!==n;++m){let v=t[c+m];if(v!==t[d+m]||v!==t[u+m]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let c=a*n,d=r*n;for(let u=0;u!==n;++u)t[d+u]=t[c+u]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=2301;class _i extends fn{constructor(e,t,n){super(e,t,n)}}_i.prototype.ValueTypeName="bool";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=2300;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;class qo extends fn{constructor(e,t,n,i){super(e,t,n,i)}}qo.prototype.ValueTypeName="color";class Yo extends fn{constructor(e,t,n,i){super(e,t,n,i)}}Yo.prototype.ValueTypeName="number";class Ko extends os{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)Sn.slerpFlat(s,0,r,l-a,r,l,o);return s}}class Zr extends fn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ko(this.times,this.values,this.getValueSize(),e)}}Zr.prototype.ValueTypeName="quaternion";Zr.prototype.InterpolantFactoryMethodSmooth=void 0;class yi extends fn{constructor(e,t,n){super(e,t,n)}}yi.prototype.ValueTypeName="string";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=2300;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;class Jo extends fn{constructor(e,t,n,i){super(e,t,n,i)}}Jo.prototype.ValueTypeName="vector";var xr={enabled:!1,files:{},add:function(e,t){if(this.enabled===!1)return;this.files[e]=t},get:function(e){if(this.enabled===!1)return;return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};class $o{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(h,r,a)}s=!0},this.itemEnd=function(h){if(r++,i.onProgress!==void 0)i.onProgress(h,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(h){if(i.onError!==void 0)i.onError(h)},this.resolveURL=function(h){if(o)return o(h);return h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);if(c!==-1)l.splice(c,2);return this},this.getHandler=function(h){for(let c=0,d=l.length;c<d;c+=2){let u=l[c],m=l[c+1];if(u.global)u.lastIndex=0;if(u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var Ic=new $o;class Os{constructor(e){this.manager=e!==void 0?e:Ic,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Os.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hi=new WeakMap;class Qo extends Os{constructor(e){super(e)}load(e,t,n,i){if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=this,r=xr.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){if(t)t(r);s.manager.itemEnd(e)},0);else{let c=Hi.get(r);if(c===void 0)c=[],Hi.set(r,c);c.push({onLoad:t,onError:i})}return r}let a=ji("img");function o(){if(h(),t)t(this);let c=Hi.get(this)||[];for(let d=0;d<c.length;d++){let u=c[d];if(u.onLoad)u.onLoad(this)}Hi.delete(this),s.manager.itemEnd(e)}function l(c){if(h(),i)i(c);xr.remove(`image:${e}`);let d=Hi.get(this)||[];for(let u=0;u<d.length;u++){let m=d[u];if(m.onError)m.onError(c)}Hi.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",o,!1),a.removeEventListener("error",l,!1)}if(a.addEventListener("load",o,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)a.crossOrigin=this.crossOrigin}return xr.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}}class Bs extends Os{constructor(e){super(e)}load(e,t,n,i){let s=new Rt,r=new Qo(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){if(s.image=a,s.needsUpdate=!0,t!==void 0)t(s)},n,i),s}}class el extends Gt{constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);if(t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0)t.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)t.object.distance=this.distance;if(this.angle!==void 0)t.object.angle=this.angle;if(this.decay!==void 0)t.object.decay=this.decay;if(this.penumbra!==void 0)t.object.penumbra=this.penumbra;if(this.shadow!==void 0)t.object.shadow=this.shadow.toJSON();if(this.target!==void 0)t.object.target=this.target.uuid;return t}}class tl extends Hr{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=h*this.view.offsetY,o=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class qr extends el{constructor(e,t){super(e,t);this.isAmbientLight=!0,this.type="AmbientLight"}}class nl extends Ht{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}var il="\\[\\]\\.:\\/",rf=new RegExp("["+il+"]","g"),sl="[^"+il+"]",af="[^"+il.replace("\\.","")+"]",of=/((?:WC+[\/:])*)/.source.replace("WC",sl),lf=/(WCOD+)?/.source.replace("WCOD",af),hf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sl),cf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sl),df=new RegExp("^"+of+lf+hf+cf+"$"),uf=["material","materials","bones","map"];class Pc{constructor(e,t,n){let i=n||it.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class it{constructor(e,t,n){this.path=t,this.parsedPath=n||it.parseTrackName(t),this.node=it.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new it(e,t,n);else return new it.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(rf,"")}static parseTrackName(e){let t=df.exec(e);if(t===null)throw Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(uf.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=it.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}it.Composite=Pc;it.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};it.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};it.prototype.GetterByBindingType=[it.prototype._getValue_direct,it.prototype._getValue_array,it.prototype._getValue_arrayElement,it.prototype._getValue_toArray];it.prototype.SetterByBindingTypeAndVersioning=[[it.prototype._setValue_direct,it.prototype._setValue_direct_setNeedsUpdate,it.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[it.prototype._setValue_array,it.prototype._setValue_array_setNeedsUpdate,it.prototype._setValue_array_setMatrixWorldNeedsUpdate],[it.prototype._setValue_arrayElement,it.prototype._setValue_arrayElement_setNeedsUpdate,it.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[it.prototype._setValue_fromArray,it.prototype._setValue_fromArray_setNeedsUpdate,it.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var q_=new Float32Array(1);var Ah=new ot;class Yr{constructor(e,t,n=0,i=1/0){this.ray=new is(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Us,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ah.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ah),this}intersectObject(e,t=!0,n=[]){return Wa(e,this,n,t),n.sort(kh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Wa(e[i],this,n,t);return n.sort(kh),n}}function kh(e,t){return e.distance-t.distance}function Wa(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let a=0,o=r.length;a<o;a++)Wa(r[a],t,n,!0)}}class Hs{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=qe(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){if(this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(e,n),this.phi=Math.acos(qe(t/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class Kr extends Hn{constructor(e,t=null){super();this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}if(this.domElement!==null)this.disconnect();this.domElement=e}disconnect(){}dispose(){}update(){}}function rl(e,t,n,i){let s=ff(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function ff(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="180";function nd(){let e=null,t=!1,n=null,i=null;function s(r,a){n(r,a),i=e.requestAnimationFrame(s)}return{start:function(){if(t===!0)return;if(n===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function pf(e){let t=new WeakMap;function n(o,l){let{array:h,usage:c}=o,d=h.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,h,c),o.onUploadCallback();let m;if(h instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=e.HALF_FLOAT;else if(h instanceof Uint16Array)if(o.isFloat16BufferAttribute)m=e.HALF_FLOAT;else m=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=e.SHORT;else if(h instanceof Uint32Array)m=e.UNSIGNED_INT;else if(h instanceof Int32Array)m=e.INT;else if(h instanceof Int8Array)m=e.BYTE;else if(h instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,h){let{array:c,updateRanges:d}=l;if(e.bindBuffer(h,o),d.length===0)e.bufferSubData(h,0,c);else{d.sort((m,v)=>m.start-v.start);let u=0;for(let m=1;m<d.length;m++){let v=d[u],_=d[m];if(_.start<=v.start+v.count+1)v.count=Math.max(v.count,_.start+_.count-v.start);else++u,d[u]=_}d.length=u+1;for(let m=0,v=d.length;m<v;m++){let _=d[m];e.bufferSubData(h,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){if(o.isInterleavedBufferAttribute)o=o.data;return t.get(o)}function r(o){if(o.isInterleavedBufferAttribute)o=o.data;let l=t.get(o);if(l)e.deleteBuffer(l.buffer),t.delete(o)}function a(o,l){if(o.isInterleavedBufferAttribute)o=o.data;if(o.isGLBufferAttribute){let c=t.get(o);if(!c||c.version<o.version)t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,n(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var mf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gf=`#ifdef USE_ALPHAHASH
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
#endif`,vf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_f=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xf=`#ifdef USE_AOMAP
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
#endif`,Sf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wf=`#ifdef USE_BATCHING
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
#endif`,Mf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ef=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Af=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kf=`#ifdef USE_IRIDESCENCE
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
#endif`,Rf=`#ifdef USE_BUMPMAP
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
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nf=`#if defined( USE_COLOR_ALPHA )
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
} // validated`,Of=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bf=`vec3 transformedNormal = objectNormal;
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
#endif`,Hf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zf=`#ifdef USE_ENVMAP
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
#endif`,qf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ep=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,np=`#ifdef USE_GRADIENTMAP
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
}`,ip=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ap=`uniform bool receiveShadow;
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
#endif`,op=`#ifdef USE_ENVMAP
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
#endif`,lp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,up=`PhysicalMaterial material;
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
#endif`,fp=`struct PhysicalMaterial {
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
}`,pp=`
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
#endif`,mp=`#if defined( RE_IndirectDiffuse )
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
#endif`,gp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_p=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mp=`#if defined( USE_POINTS_UV )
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
#endif`,Tp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ep=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ap=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`#ifdef USE_MORPHTARGETS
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
#endif`,Ip=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Up=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Np=`#ifdef USE_NORMALMAP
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
#endif`,Op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
gl_Position = projectionMatrix * mvPosition;`,Xp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$p=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qp=`float getShadowMask() {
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
}`,em=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,nm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,im=`#ifdef USE_SKINNING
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
#endif`,sm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,om=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lm=`#ifdef USE_TRANSMISSION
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
#endif`,hm=`#ifdef USE_TRANSMISSION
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mm=`uniform sampler2D t2D;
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_m=`varying vec3 vWorldDirection;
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
}`,bm=`#include <common>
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
}`,xm=`#if DEPTH_PACKING == 3200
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
}`,Sm=`#define DISTANCE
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
}`,wm=`#define DISTANCE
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Em=`uniform float scale;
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
}`,Am=`uniform vec3 diffuse;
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
}`,km=`#include <common>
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
}`,Rm=`uniform vec3 diffuse;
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
}`,Cm=`#define LAMBERT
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
}`;var Im=`#define LAMBERT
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
}`,Pm=`#define MATCAP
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
}`,zm=`#define MATCAP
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
}`,Lm=`#define NORMAL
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
}`,Um=`#define PHONG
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
}`,Nm=`#define PHONG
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
}`,Om=`#define STANDARD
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
}`,Bm=`#define TOON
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
}`,Hm=`#define TOON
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
}`,Gm=`uniform float size;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Xm=`uniform float rotation;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:mf,alphahash_pars_fragment:gf,alphamap_fragment:vf,alphamap_pars_fragment:_f,alphatest_fragment:yf,alphatest_pars_fragment:bf,aomap_fragment:xf,aomap_pars_fragment:Sf,batching_pars_vertex:wf,batching_vertex:Mf,begin_vertex:Tf,beginnormal_vertex:Ef,bsdfs:Af,iridescence_fragment:kf,bumpmap_pars_fragment:Rf,clipping_planes_fragment:Cf,clipping_planes_pars_fragment:If,clipping_planes_pars_vertex:Pf,clipping_planes_vertex:zf,color_fragment:Df,color_pars_fragment:Lf,color_pars_vertex:Uf,color_vertex:Nf,common:Ff,cube_uv_reflection_fragment:Of,defaultnormal_vertex:Bf,displacementmap_pars_vertex:Hf,displacementmap_vertex:Gf,emissivemap_fragment:Vf,emissivemap_pars_fragment:Wf,colorspace_fragment:jf,colorspace_pars_fragment:Xf,envmap_fragment:Zf,envmap_common_pars_fragment:qf,envmap_pars_fragment:Yf,envmap_pars_vertex:Kf,envmap_physical_pars_fragment:op,envmap_vertex:Jf,fog_vertex:$f,fog_pars_vertex:Qf,fog_fragment:ep,fog_pars_fragment:tp,gradientmap_pars_fragment:np,lightmap_pars_fragment:ip,lights_lambert_fragment:sp,lights_lambert_pars_fragment:rp,lights_pars_begin:ap,lights_toon_fragment:lp,lights_toon_pars_fragment:hp,lights_phong_fragment:cp,lights_phong_pars_fragment:dp,lights_physical_fragment:up,lights_physical_pars_fragment:fp,lights_fragment_begin:pp,lights_fragment_maps:mp,lights_fragment_end:gp,logdepthbuf_fragment:vp,logdepthbuf_pars_fragment:_p,logdepthbuf_pars_vertex:yp,logdepthbuf_vertex:bp,map_fragment:xp,map_pars_fragment:Sp,map_particle_fragment:wp,map_particle_pars_fragment:Mp,metalnessmap_fragment:Tp,metalnessmap_pars_fragment:Ep,morphinstance_vertex:Ap,morphcolor_vertex:kp,morphnormal_vertex:Rp,morphtarget_pars_vertex:Cp,morphtarget_vertex:Ip,normal_fragment_begin:Pp,normal_fragment_maps:zp,normal_pars_fragment:Dp,normal_pars_vertex:Lp,normal_vertex:Up,normalmap_pars_fragment:Np,clearcoat_normal_fragment_begin:Fp,clearcoat_normal_fragment_maps:Op,clearcoat_pars_fragment:Bp,iridescence_pars_fragment:Hp,opaque_fragment:Gp,packing:Vp,premultiplied_alpha_fragment:Wp,project_vertex:jp,dithering_fragment:Xp,dithering_pars_fragment:Zp,roughnessmap_fragment:qp,roughnessmap_pars_fragment:Yp,shadowmap_pars_fragment:Kp,shadowmap_pars_vertex:Jp,shadowmap_vertex:$p,shadowmask_pars_fragment:Qp,skinbase_vertex:em,skinning_pars_vertex:tm,skinning_vertex:nm,skinnormal_vertex:im,specularmap_fragment:sm,specularmap_pars_fragment:rm,tonemapping_fragment:am,tonemapping_pars_fragment:om,transmission_fragment:lm,transmission_pars_fragment:hm,uv_pars_fragment:cm,uv_pars_vertex:dm,uv_vertex:um,worldpos_vertex:fm,background_vert:pm,background_frag:mm,backgroundCube_vert:gm,backgroundCube_frag:vm,cube_vert:_m,cube_frag:ym,depth_vert:bm,depth_frag:xm,distanceRGBA_vert:Sm,distanceRGBA_frag:wm,equirect_vert:Mm,equirect_frag:Tm,linedashed_vert:Em,linedashed_frag:Am,meshbasic_vert:km,meshbasic_frag:Rm,meshlambert_vert:Cm,meshlambert_frag:Im,meshmatcap_vert:Pm,meshmatcap_frag:zm,meshnormal_vert:Dm,meshnormal_frag:Lm,meshphong_vert:Um,meshphong_frag:Nm,meshphysical_vert:Fm,meshphysical_frag:Om,meshtoon_vert:Bm,meshtoon_frag:Hm,points_vert:Gm,points_frag:Vm,shadow_vert:Wm,shadow_frag:jm,sprite_vert:Xm,sprite_frag:Zm},fe={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Ge(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Pn={basic:{uniforms:Lt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Lt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ye(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Lt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Lt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Lt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Ye(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Lt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Lt([fe.points,fe.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Lt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Lt([fe.common,fe.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Lt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Lt([fe.sprite,fe.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Lt([fe.common,fe.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Lt([fe.lights,fe.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Pn.physical={uniforms:Lt([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Jr={r:0,b:0,g:0},bi=new bn,qm=new ot;function Ym(e,t,n,i,s,r,a){let o=new Ye(0),l=r===!0?0:1,h,c,d=null,u=0,m=null;function v(x){let w=x.isScene===!0?x.background:null;if(w&&w.isTexture)w=(x.backgroundBlurriness>0?n:t).get(w);return w}function _(x){let w=!1,I=v(x);if(I===null)p(o,l);else if(I&&I.isColor)p(I,1),w=!0;let k=e.xr.getEnvironmentBlendMode();if(k==="additive")i.buffers.color.setClear(0,0,0,1,a);else if(k==="alpha-blend")i.buffers.color.setClear(0,0,0,0,a);if(e.autoClear||w)i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function f(x,w){let I=v(w);if(I&&(I.isCubeTexture||I.mapping===Es)){if(c===void 0)c=new St(new rs(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:gi(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(k,C,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c);if(bi.copy(w.backgroundRotation),bi.x*=-1,bi.y*=-1,bi.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1)bi.y*=-1,bi.z*=-1;if(c.material.uniforms.envMap.value=I,c.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qm.makeRotationFromEuler(bi)),c.material.toneMapped=$e.getTransfer(I.colorSpace)!==ft,d!==I||u!==I.version||m!==e.toneMapping)c.material.needsUpdate=!0,d=I,u=I.version,m=e.toneMapping;c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)}else if(I&&I.isTexture){if(h===void 0)h=new St(new vi(2,2),new un({name:"BackgroundMaterial",uniforms:gi(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h);if(h.material.uniforms.t2D.value=I,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.toneMapped=$e.getTransfer(I.colorSpace)!==ft,I.matrixAutoUpdate===!0)I.updateMatrix();if(h.material.uniforms.uvTransform.value.copy(I.matrix),d!==I||u!==I.version||m!==e.toneMapping)h.material.needsUpdate=!0,d=I,u=I.version,m=e.toneMapping;h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)}}function p(x,w){x.getRGB(Jr,Bo(e)),i.buffers.color.setClear(Jr.r,Jr.g,Jr.b,w,a)}function E(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(h!==void 0)h.geometry.dispose(),h.material.dispose(),h=void 0}return{getClearColor:function(){return o},setClearColor:function(x,w=1){o.set(x),l=w,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:_,addToRenderList:f,dispose:E}}function Km(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(b,A,F,V,B){let Z=!1,W=d(V,F,A);if(r!==W)r=W,h(r.object);if(Z=m(b,V,F,B),Z)v(b,V,F,B);if(B!==null)t.update(B,e.ELEMENT_ARRAY_BUFFER);if(Z||a){if(a=!1,w(b,A,F,V),B!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(B).buffer)}}function l(){return e.createVertexArray()}function h(b){return e.bindVertexArray(b)}function c(b){return e.deleteVertexArray(b)}function d(b,A,F){let V=F.wireframe===!0,B=i[b.id];if(B===void 0)B={},i[b.id]=B;let Z=B[A.id];if(Z===void 0)Z={},B[A.id]=Z;let W=Z[V];if(W===void 0)W=u(l()),Z[V]=W;return W}function u(b){let A=[],F=[],V=[];for(let B=0;B<n;B++)A[B]=0,F[B]=0,V[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:F,attributeDivisors:V,object:b,attributes:{},index:null}}function m(b,A,F,V){let B=r.attributes,Z=A.attributes,W=0,Q=F.getAttributes();for(let H in Q)if(Q[H].location>=0){let Y=B[H],ee=Z[H];if(ee===void 0){if(H==="instanceMatrix"&&b.instanceMatrix)ee=b.instanceMatrix;if(H==="instanceColor"&&b.instanceColor)ee=b.instanceColor}if(Y===void 0)return!0;if(Y.attribute!==ee)return!0;if(ee&&Y.data!==ee.data)return!0;W++}if(r.attributesNum!==W)return!0;if(r.index!==V)return!0;return!1}function v(b,A,F,V){let B={},Z=A.attributes,W=0,Q=F.getAttributes();for(let H in Q)if(Q[H].location>=0){let Y=Z[H];if(Y===void 0){if(H==="instanceMatrix"&&b.instanceMatrix)Y=b.instanceMatrix;if(H==="instanceColor"&&b.instanceColor)Y=b.instanceColor}let ee={};if(ee.attribute=Y,Y&&Y.data)ee.data=Y.data;B[H]=ee,W++}r.attributes=B,r.attributesNum=W,r.index=V}function _(){let b=r.newAttributes;for(let A=0,F=b.length;A<F;A++)b[A]=0}function f(b){p(b,0)}function p(b,A){let F=r.newAttributes,V=r.enabledAttributes,B=r.attributeDivisors;if(F[b]=1,V[b]===0)e.enableVertexAttribArray(b),V[b]=1;if(B[b]!==A)e.vertexAttribDivisor(b,A),B[b]=A}function E(){let b=r.newAttributes,A=r.enabledAttributes;for(let F=0,V=A.length;F<V;F++)if(A[F]!==b[F])e.disableVertexAttribArray(F),A[F]=0}function x(b,A,F,V,B,Z,W){if(W===!0)e.vertexAttribIPointer(b,A,F,B,Z);else e.vertexAttribPointer(b,A,F,V,B,Z)}function w(b,A,F,V){_();let B=V.attributes,Z=F.getAttributes(),W=A.defaultAttributeValues;for(let Q in Z){let H=Z[Q];if(H.location>=0){let z=B[Q];if(z===void 0){if(Q==="instanceMatrix"&&b.instanceMatrix)z=b.instanceMatrix;if(Q==="instanceColor"&&b.instanceColor)z=b.instanceColor}if(z!==void 0){let Y=z.normalized,ee=z.itemSize,re=t.get(z);if(re===void 0)continue;let{buffer:ue,type:xe,bytesPerElement:G}=re,U=xe===e.INT||xe===e.UNSIGNED_INT||z.gpuType===Ka;if(z.isInterleavedBufferAttribute){let K=z.data,ae=K.stride,ve=z.offset;if(K.isInstancedInterleavedBuffer){for(let Se=0;Se<H.locationSize;Se++)p(H.location+Se,K.meshPerAttribute);if(b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0)V._maxInstanceCount=K.meshPerAttribute*K.count}else for(let Se=0;Se<H.locationSize;Se++)f(H.location+Se);e.bindBuffer(e.ARRAY_BUFFER,ue);for(let Se=0;Se<H.locationSize;Se++)x(H.location+Se,ee/H.locationSize,xe,Y,ae*G,(ve+ee/H.locationSize*Se)*G,U)}else{if(z.isInstancedBufferAttribute){for(let K=0;K<H.locationSize;K++)p(H.location+K,z.meshPerAttribute);if(b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0)V._maxInstanceCount=z.meshPerAttribute*z.count}else for(let K=0;K<H.locationSize;K++)f(H.location+K);e.bindBuffer(e.ARRAY_BUFFER,ue);for(let K=0;K<H.locationSize;K++)x(H.location+K,ee/H.locationSize,xe,Y,ee*G,ee/H.locationSize*K*G,U)}}else if(W!==void 0){let Y=W[Q];if(Y!==void 0)switch(Y.length){case 2:e.vertexAttrib2fv(H.location,Y);break;case 3:e.vertexAttrib3fv(H.location,Y);break;case 4:e.vertexAttrib4fv(H.location,Y);break;default:e.vertexAttrib1fv(H.location,Y)}}}}E()}function I(){O();for(let b in i){let A=i[b];for(let F in A){let V=A[F];for(let B in V)c(V[B].object),delete V[B];delete A[F]}delete i[b]}}function k(b){if(i[b.id]===void 0)return;let A=i[b.id];for(let F in A){let V=A[F];for(let B in V)c(V[B].object),delete V[B];delete A[F]}delete i[b.id]}function C(b){for(let A in i){let F=i[A];if(F[b.id]===void 0)continue;let V=F[b.id];for(let B in V)c(V[B].object),delete V[B];delete F[b.id]}}function O(){if(S(),a=!0,r===s)return;r=s,h(r.object)}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:S,dispose:I,releaseStatesOfGeometry:k,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:f,disableUnusedAttributes:E}}function Jm(e,t,n){let i;function s(h){i=h}function r(h,c){e.drawArrays(i,h,c),n.update(c,i,1)}function a(h,c,d){if(d===0)return;e.drawArraysInstanced(i,h,c,d),n.update(c,i,d)}function o(h,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,d);let m=0;for(let v=0;v<d;v++)m+=c[v];n.update(m,i,1)}function l(h,c,d,u){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<h.length;v++)a(h[v],c[v],u[v]);else{m.multiDrawArraysInstancedWEBGL(i,h,0,c,0,u,0,d);let v=0;for(let _=0;_<d;_++)v+=c[_]*u[_];n.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function $m(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){if(C!==an&&i.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(C){let O=C===Rs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(C!==ni&&i.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Cn&&!O)return!1;return!0}function l(C){if(C==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";C="mediump"}if(C==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let h=n.precision!==void 0?n.precision:"highp",c=l(h);if(c!==h)console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c;let d=n.logarithmicDepthBuffer===!0,u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),E=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),x=e.getParameter(e.MAX_VARYING_VECTORS),w=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),I=v>0,k=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:E,maxVaryings:x,maxFragmentUniforms:w,vertexTextures:I,maxSamples:k}}function Qm(e){let t=this,n=null,i=0,s=!1,r=!1,a=new yn,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||i!==0||s;return s=u,i=d.length,m},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=c(d,u,0)},this.setState=function(d,u,m){let{clippingPlanes:v,clipIntersection:_,clipShadows:f}=d,p=e.get(d);if(!s||v===null||v.length===0||r&&!f)if(r)c(null);else h();else{let E=r?0:i,x=E*4,w=p.clippingState||null;l.value=w,w=c(v,u,x,m);for(let I=0;I!==x;++I)w[I]=n[I];p.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function h(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function c(d,u,m,v){let _=d!==null?d.length:0,f=null;if(_!==0){if(f=l.value,v!==!0||f===null){let p=m+_*4,E=u.matrixWorldInverse;if(o.getNormalMatrix(E),f===null||f.length<p)f=new Float32Array(p);for(let x=0,w=m;x!==_;++x,w+=4)a.copy(d[x]).applyMatrix4(E,o),a.normal.toArray(f,w),f[w+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}function eg(e){let t=new WeakMap;function n(a,o){if(o===Ki)a.mapping=Yi;else if(o===Ir)a.mapping=fi;return a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ki||o===Ir)if(t.has(a)){let l=t.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new Go(l.height);return h.fromEquirectangularTexture(e,a),t.set(a,h),a.addEventListener("dispose",s),n(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);if(l!==void 0)t.delete(o),l.dispose()}function r(){t=new WeakMap}return{get:i,dispose:r}}var hs=4,zc=[0.125,0.215,0.35,0.446,0.526,0.582],wi=20,al=new tl,Dc=new Ye,ol=null,ll=0,hl=0,cl=!1,Si=(1+Math.sqrt(5))/2,ls=1/Si,Lc=[new P(-Si,ls,0),new P(Si,ls,0),new P(-ls,0,Si),new P(ls,0,Si),new P(0,Si,-ls),new P(0,Si,ls),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],tg=new P;class Ws{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=tg}=s;ol=this._renderer.getRenderTarget(),ll=this._renderer.getActiveCubeFace(),hl=this._renderer.getActiveMipmapLevel(),cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let o=this._allocateTargets();if(o.depthBuffer=!0,this._sceneToCubeUV(e,n,i,o,a),t>0)this._blur(o,0,0,t);return this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Fc(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Nc(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ol,ll,hl),this._renderer.xr.enabled=cl,e.scissorTest=!1,$r(e,0,0,e.width,e.height)}_fromTexture(e,t){if(e.mapping===Yi||e.mapping===fi)this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);ol=this._renderer.getRenderTarget(),ll=this._renderer.getActiveCubeFace(),hl=this._renderer.getActiveMipmapLevel(),cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Rn,minFilter:Rn,generateMipmaps:!1,type:Rs,format:an,colorSpace:Ps,depthBuffer:!1},i=Uc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=Uc(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ng(s)),this._blurMaterial=ig(s,e,t)}return i}_compileMaterial(e){let t=new St(this._lodPlanes[0],e);this._renderer.compile(t,al)}_sceneToCubeUV(e,t,n,i,s){let o=new Ht(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,{autoClear:d,toneMapping:u}=c;if(c.getClearColor(Dc),c.toneMapping=xn,c.autoClear=!1,c.state.buffers.depth.getReversed())c.setRenderTarget(i),c.clearDepth(),c.setRenderTarget(null);let v=new ss({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),_=new St(new rs,v),f=!1,p=e.background;if(p){if(p.isColor)v.color.copy(p),e.background=null,f=!0}else v.color.copy(Dc),f=!0;for(let E=0;E<6;E++){let x=E%3;if(x===0)o.up.set(0,l[E],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x+h[E],s.y,s.z);else if(x===1)o.up.set(0,0,l[E]),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y+h[E],s.z);else o.up.set(0,l[E],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y,s.z+h[E]);let w=this._cubeSize;if($r(i,x*w,E>2?w:0,w,w),c.setRenderTarget(i),f)c.render(_,o);c.render(e,o)}_.geometry.dispose(),_.material.dispose(),c.toneMapping=u,c.autoClear=d,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Yi||e.mapping===fi;if(i){if(this._cubemapMaterial===null)this._cubemapMaterial=Fc();this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=Nc();let s=i?this._cubemapMaterial:this._equirectMaterial,r=new St(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let o=this._cubeSize;$r(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(r,al)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Lc[(i-s-1)%Lc.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,r,a){let o=this._renderer,l=this._blurMaterial;if(r!=="latitudinal"&&r!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let h=3,c=new St(this._lodPlanes[i],l),d=l.uniforms,u=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*wi-1),v=s/m,_=isFinite(s)?1+Math.floor(h*v):wi;if(_>wi)console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${wi}`);let f=[],p=0;for(let k=0;k<wi;++k){let C=k/v,O=Math.exp(-C*C/2);if(f.push(O),k===0)p+=O;else if(k<_)p+=2*O}for(let k=0;k<f.length;k++)f[k]=f[k]/p;if(d.envMap.value=e.texture,d.samples.value=_,d.weights.value=f,d.latitudinal.value=r==="latitudinal",a)d.poleAxis.value=a;let{_lodMax:E}=this;d.dTheta.value=m,d.mipInt.value=E-n;let x=this._sizeLods[i],w=3*x*(i>E-hs?i-E+hs:0),I=4*(this._cubeSize-x);$r(t,w,I,3*x,2*x),o.setRenderTarget(t),o.render(c,al)}}function ng(e){let t=[],n=[],i=[],s=e,r=e-hs+1+zc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);n.push(o);let l=1/o;if(a>e-hs)l=zc[a-e+hs-1];else if(a===0)l=0;i.push(l);let h=1/(o-2),c=-h,d=1+h,u=[c,c,d,c,d,d,c,c,d,d,c,d],m=6,v=6,_=3,f=2,p=1,E=new Float32Array(_*v*m),x=new Float32Array(f*v*m),w=new Float32Array(p*v*m);for(let k=0;k<m;k++){let C=k%3*2/3-1,O=k>2?0:-1,S=[C,O,0,C+0.6666666666666666,O,0,C+0.6666666666666666,O+1,0,C,O,0,C+0.6666666666666666,O+1,0,C,O+1,0];E.set(S,_*v*k),x.set(u,f*v*k);let b=[k,k,k,k,k,k];w.set(b,p*v*k)}let I=new Yt;if(I.setAttribute("position",new st(E,_)),I.setAttribute("uv",new st(x,f)),I.setAttribute("faceIndex",new st(w,p)),t.push(I),s>hs)s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Uc(e,t,n){let i=new Gn(e,t,n);return i.texture.mapping=Es,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $r(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function ig(e,t,n){let i=new Float32Array(wi),s=new P(0,1,0);return new un({name:"SphericalGaussianBlur",defines:{n:wi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:fl(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Nc(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fl(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Fc(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function fl(){return`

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
	`}function sg(e){let t=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,h=l===Ki||l===Ir,c=l===Yi||l===fi;if(h||c){let d=t.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u){if(n===null)n=new Ws(e);return d=h?n.fromEquirectangular(o,d):n.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture}else if(d!==void 0)return d.texture;else{let m=o.image;if(h&&m&&m.height>0||c&&m&&s(m)){if(n===null)n=new Ws(e);return d=h?n.fromEquirectangular(o):n.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let l=0,h=6;for(let c=0;c<h;c++)if(o[c]!==void 0)l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=t.get(l);if(h!==void 0)t.delete(l),h.dispose()}function a(){if(t=new WeakMap,n!==null)n.dispose(),n=null}return{get:i,dispose:a}}function rg(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Xi("THREE.WebGLRenderer: "+i+" extension not supported.");return s}}}function ag(e,t,n,i){let s={},r=new WeakMap;function a(d){let u=d.target;if(u.index!==null)t.remove(u.index);for(let v in u.attributes)t.remove(u.attributes[v]);u.removeEventListener("dispose",a),delete s[u.id];let m=r.get(u);if(m)t.remove(m),r.delete(u);if(i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0)delete u._maxInstanceCount;n.memory.geometries--}function o(d,u){if(s[u.id]===!0)return u;return u.addEventListener("dispose",a),s[u.id]=!0,n.memory.geometries++,u}function l(d){let u=d.attributes;for(let m in u)t.update(u[m],e.ARRAY_BUFFER)}function h(d){let u=[],m=d.index,v=d.attributes.position,_=0;if(m!==null){let E=m.array;_=m.version;for(let x=0,w=E.length;x<w;x+=3){let I=E[x+0],k=E[x+1],C=E[x+2];u.push(I,k,k,C,C,I)}}else if(v!==void 0){let E=v.array;_=v.version;for(let x=0,w=E.length/3-1;x<w;x+=3){let I=x+0,k=x+1,C=x+2;u.push(I,k,k,C,C,I)}}else return;let f=new((No(u))?Br:Or)(u,1);f.version=_;let p=r.get(d);if(p)t.remove(p);r.set(d,f)}function c(d){let u=r.get(d);if(u){let m=d.index;if(m!==null){if(u.version<m.version)h(d)}}else h(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:c}}function og(e,t,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,m){e.drawElements(i,m,r,u*a),n.update(m,i,1)}function h(u,m,v){if(v===0)return;e.drawElementsInstanced(i,m,r,u*a,v),n.update(m,i,v)}function c(u,m,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,u,0,v);let f=0;for(let p=0;p<v;p++)f+=m[p];n.update(f,i,1)}function d(u,m,v,_){if(v===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<u.length;p++)h(u[p]/a,m[p],_[p]);else{f.multiDrawElementsInstancedWEBGL(i,m,0,r,u,0,_,0,v);let p=0;for(let E=0;E<v;E++)p+=m[E]*_[E];n.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function lg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function hg(e,t,n){let i=new WeakMap,s=new bt;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,u=i.get(o);if(u===void 0||u.count!==d){let S=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",S)};if(u!==void 0)u.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],x=0;if(m===!0)x=1;if(v===!0)x=2;if(_===!0)x=3;let w=o.attributes.position.count*x,I=1;if(w>t.maxTextureSize)I=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize;let k=new Float32Array(w*I*4*d),C=new Fr(k,w,I,d);C.type=Cn,C.needsUpdate=!0;let O=x*4;for(let b=0;b<d;b++){let A=f[b],F=p[b],V=E[b],B=w*I*4*b;for(let Z=0;Z<A.count;Z++){let W=Z*O;if(m===!0)s.fromBufferAttribute(A,Z),k[B+W+0]=s.x,k[B+W+1]=s.y,k[B+W+2]=s.z,k[B+W+3]=0;if(v===!0)s.fromBufferAttribute(F,Z),k[B+W+4]=s.x,k[B+W+5]=s.y,k[B+W+6]=s.z,k[B+W+7]=0;if(_===!0)s.fromBufferAttribute(V,Z),k[B+W+8]=s.x,k[B+W+9]=s.y,k[B+W+10]=s.z,k[B+W+11]=V.itemSize===4?s.w:1}}u={count:d,texture:C,size:new Ge(w,I)},i.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let m=0;for(let _=0;_<h.length;_++)m+=h[_];let v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function cg(e,t,n,i){let s=new WeakMap;function r(l){let h=i.render.frame,c=l.geometry,d=t.get(l,c);if(s.get(d)!==h)t.update(d),s.set(d,h);if(l.isInstancedMesh){if(l.hasEventListener("dispose",o)===!1)l.addEventListener("dispose",o);if(s.get(l)!==h){if(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null)n.update(l.instanceColor,e.ARRAY_BUFFER);s.set(l,h)}}if(l.isSkinnedMesh){let u=l.skeleton;if(s.get(u)!==h)u.update(),s.set(u,h)}return d}function a(){s=new WeakMap}function o(l){let h=l.target;if(h.removeEventListener("dispose",o),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:r,dispose:a}}var id=new Rt,Oc=new jr(1,1),sd=new Fr,rd=new Ds,ad=new Gr,Bc=[],Hc=[],Gc=new Float32Array(16),Vc=new Float32Array(9),Wc=new Float32Array(4);function cs(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Bc[s];if(r===void 0)r=new Float32Array(s),Bc[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function wt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Mt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function ea(e,t){let n=Hc[t];if(n===void 0)n=new Int32Array(t),Hc[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function dg(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function ug(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(wt(n,t))return;e.uniform2fv(this.addr,t),Mt(n,t)}}function fg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(wt(n,t))return;e.uniform3fv(this.addr,t),Mt(n,t)}}function pg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(wt(n,t))return;e.uniform4fv(this.addr,t),Mt(n,t)}}function mg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(wt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Mt(n,t)}else{if(wt(n,i))return;Wc.set(i),e.uniformMatrix2fv(this.addr,!1,Wc),Mt(n,i)}}function gg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(wt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Mt(n,t)}else{if(wt(n,i))return;Vc.set(i),e.uniformMatrix3fv(this.addr,!1,Vc),Mt(n,i)}}function vg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(wt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Mt(n,t)}else{if(wt(n,i))return;Gc.set(i),e.uniformMatrix4fv(this.addr,!1,Gc),Mt(n,i)}}function _g(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function yg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(wt(n,t))return;e.uniform2iv(this.addr,t),Mt(n,t)}}function bg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(wt(n,t))return;e.uniform3iv(this.addr,t),Mt(n,t)}}function xg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(wt(n,t))return;e.uniform4iv(this.addr,t),Mt(n,t)}}function Sg(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function wg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(wt(n,t))return;e.uniform2uiv(this.addr,t),Mt(n,t)}}function Mg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(wt(n,t))return;e.uniform3uiv(this.addr,t),Mt(n,t)}}function Tg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(wt(n,t))return;e.uniform4uiv(this.addr,t),Mt(n,t)}}function Eg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)Oc.compareFunction=Po,r=Oc;else r=id;n.setTexture2D(t||r,s)}function Ag(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||rd,s)}function kg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTextureCube(t||ad,s)}function Rg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||sd,s)}function Cg(e){switch(e){case 5126:return dg;case 35664:return ug;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return vg;case 5124:case 35670:return _g;case 35667:case 35671:return yg;case 35668:case 35672:return bg;case 35669:case 35673:return xg;case 5125:return Sg;case 36294:return wg;case 36295:return Mg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return kg;case 36289:case 36303:case 36311:case 36292:return Rg}}function Ig(e,t){e.uniform1fv(this.addr,t)}function Pg(e,t){let n=cs(t,this.size,2);e.uniform2fv(this.addr,n)}function zg(e,t){let n=cs(t,this.size,3);e.uniform3fv(this.addr,n)}function Dg(e,t){let n=cs(t,this.size,4);e.uniform4fv(this.addr,n)}function Lg(e,t){let n=cs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ug(e,t){let n=cs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ng(e,t){let n=cs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Fg(e,t){e.uniform1iv(this.addr,t)}function Og(e,t){e.uniform2iv(this.addr,t)}function Bg(e,t){e.uniform3iv(this.addr,t)}function Hg(e,t){e.uniform4iv(this.addr,t)}function Gg(e,t){e.uniform1uiv(this.addr,t)}function Vg(e,t){e.uniform2uiv(this.addr,t)}function Wg(e,t){e.uniform3uiv(this.addr,t)}function jg(e,t){e.uniform4uiv(this.addr,t)}function Xg(e,t,n){let i=this.cache,s=t.length,r=ea(n,s);if(!wt(i,r))e.uniform1iv(this.addr,r),Mt(i,r);for(let a=0;a!==s;++a)n.setTexture2D(t[a]||id,r[a])}function Zg(e,t,n){let i=this.cache,s=t.length,r=ea(n,s);if(!wt(i,r))e.uniform1iv(this.addr,r),Mt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||rd,r[a])}function qg(e,t,n){let i=this.cache,s=t.length,r=ea(n,s);if(!wt(i,r))e.uniform1iv(this.addr,r),Mt(i,r);for(let a=0;a!==s;++a)n.setTextureCube(t[a]||ad,r[a])}function Yg(e,t,n){let i=this.cache,s=t.length,r=ea(n,s);if(!wt(i,r))e.uniform1iv(this.addr,r),Mt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||sd,r[a])}function Kg(e){switch(e){case 5126:return Ig;case 35664:return Pg;case 35665:return zg;case 35666:return Dg;case 35674:return Lg;case 35675:return Ug;case 35676:return Ng;case 5124:case 35670:return Fg;case 35667:case 35671:return Og;case 35668:case 35672:return Bg;case 35669:case 35673:return Hg;case 5125:return Gg;case 36294:return Vg;case 36295:return Wg;case 36296:return jg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Yg}}class od{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cg(t.type)}}class ld{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kg(t.type)}}class hd{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var dl=/(\w+)(\])?(\[|\.)?/g;function jc(e,t){e.seq.push(t),e.map[t.id]=t}function Jg(e,t,n){let i=e.name,s=i.length;dl.lastIndex=0;while(!0){let r=dl.exec(i),a=dl.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l)o=o|0;if(h===void 0||h==="["&&a+2===s){jc(n,h===void 0?new od(o,e,t):new ld(o,e,t));break}else{let d=n.map[o];if(d===void 0)d=new hd(o),jc(n,d);n=d}}}class Vs{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);Jg(s,r,this)}}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Xc(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var $g=37297,Qg=0;function ev(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var Zc=new Ve;function tv(e){$e._getMatrix(Zc,$e.workingColorSpace,e);let t=`mat3( ${Zc.elements.map((n)=>n.toFixed(4))} )`;switch($e.getTransfer(e)){case Io:return[t,"LinearTransferOETF"];case ft:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function qc(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+ev(e.getShaderSource(t),o)}else return r}function nv(e,t){let n=tv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function iv(e,t){let n;switch(t){case Qh:n="Linear";break;case ec:n="Reinhard";break;case tc:n="Cineon";break;case nc:n="ACESFilmic";break;case sc:n="AgX";break;case rc:n="Neutral";break;case ic:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Qr=new P;function sv(){$e.getLuminanceCoefficients(Qr);let e=Qr.x.toFixed(4),t=Qr.y.toFixed(4),n=Qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function rv(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function av(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function ov(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Gs(e){return e!==""}function Yc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Kc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ul(e){return e.replace(lv,cv)}var hv=new Map;function cv(e,t){let n=je[t];if(n===void 0){let i=hv.get(t);if(i!==void 0)n=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw Error("Can not resolve #include <"+t+">")}return ul(n)}var dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jc(e){return e.replace(dv,uv)}function uv(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $c(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}function fv(e){let t="SHADOWMAP_TYPE_BASIC";if(e.shadowMapType===Xa)t="SHADOWMAP_TYPE_PCF";else if(e.shadowMapType===Ph)t="SHADOWMAP_TYPE_PCF_SOFT";else if(e.shadowMapType===kn)t="SHADOWMAP_TYPE_VSM";return t}function pv(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Yi:case fi:t="ENVMAP_TYPE_CUBE";break;case Es:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mv(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case fi:t="ENVMAP_MODE_REFRACTION";break}return t}function gv(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Kh:t="ENVMAP_BLENDING_MULTIPLY";break;case Jh:t="ENVMAP_BLENDING_MIX";break;case $h:t="ENVMAP_BLENDING_ADD";break}return t}function vv(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function _v(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=fv(n),h=pv(n),c=mv(n),d=gv(n),u=vv(n),m=rv(n),v=av(r),_=s.createProgram(),f,p,E=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Gs).join(`
`),f.length>0)f+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Gs).join(`
`),p.length>0)p+=`
`}else f=[$c(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),p=[$c(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==xn?"#define TONE_MAPPING":"",n.toneMapping!==xn?je.tonemapping_pars_fragment:"",n.toneMapping!==xn?iv("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,nv("linearToOutputTexel",n.outputColorSpace),sv(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Gs).join(`
`);if(a=ul(a),a=Yc(a,n),a=Kc(a,n),o=ul(o),o=Yc(o,n),o=Kc(o,n),a=Jc(a),o=Jc(o),n.isRawShaderMaterial!==!0)E=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,p=["#define varying in",n.glslVersion===zo?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===zo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let x=E+f+a,w=E+p+o,I=Xc(s,s.VERTEX_SHADER,x),k=Xc(s,s.FRAGMENT_SHADER,w);if(s.attachShader(_,I),s.attachShader(_,k),n.index0AttributeName!==void 0)s.bindAttribLocation(_,0,n.index0AttributeName);else if(n.morphTargets===!0)s.bindAttribLocation(_,0,"position");s.linkProgram(_);function C(A){if(e.debug.checkShaderErrors){let F=s.getProgramInfoLog(_)||"",V=s.getShaderInfoLog(I)||"",B=s.getShaderInfoLog(k)||"",Z=F.trim(),W=V.trim(),Q=B.trim(),H=!0,z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,_,I,k);else{let Y=qc(s,I,"vertex"),ee=qc(s,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+Z+`
`+Y+`
`+ee)}else if(Z!=="")console.warn("THREE.WebGLProgram: Program Info Log:",Z);else if(W===""||Q==="")z=!1;if(z)A.diagnostics={runnable:H,programLog:Z,vertexShader:{log:W,prefix:f},fragmentShader:{log:Q,prefix:p}}}s.deleteShader(I),s.deleteShader(k),O=new Vs(s,_),S=ov(s,_)}let O;this.getUniforms=function(){if(O===void 0)C(this);return O};let S;this.getAttributes=function(){if(S===void 0)C(this);return S};let b=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(b===!1)b=s.getProgramParameter(_,$g);return b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Qg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=I,this.fragmentShader=k,this}var yv=0;class cd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let{vertexShader:t,fragmentShader:n}=e,i=this._getShaderStage(t),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);if(r.has(i)===!1)r.add(i),i.usedTimes++;if(r.has(s)===!1)r.add(s),s.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new dd(e),t.set(e,n);return n}}class dd{constructor(e){this.id=yv++,this.code=e,this.usedTimes=0}}function bv(e,t,n,i,s,r,a){let o=new Us,l=new cd,h=new Set,c=[],{logarithmicDepthBuffer:d,vertexTextures:u,precision:m}=s,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){if(h.add(S),S===0)return"uv";return`uv${S}`}function f(S,b,A,F,V){let B=F.fog,Z=V.geometry,W=S.isMeshStandardMaterial?F.environment:null,Q=(S.isMeshStandardMaterial?n:t).get(S.envMap||W),H=!!Q&&Q.mapping===Es?Q.image.height:null,z=v[S.type];if(S.precision!==null){if(m=s.getMaxPrecision(S.precision),m!==S.precision)console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead.")}let Y=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ee=Y!==void 0?Y.length:0,re=0;if(Z.morphAttributes.position!==void 0)re=1;if(Z.morphAttributes.normal!==void 0)re=2;if(Z.morphAttributes.color!==void 0)re=3;let ue,xe,G,U;if(z){let rt=Pn[z];ue=rt.vertexShader,xe=rt.fragmentShader}else ue=S.vertexShader,xe=S.fragmentShader,l.update(S),G=l.getVertexShaderID(S),U=l.getFragmentShaderID(S);let K=e.getRenderTarget(),ae=e.state.buffers.depth.getReversed(),ve=V.isInstancedMesh===!0,Se=V.isBatchedMesh===!0,ye=!!S.map,M=!!S.matcap,pe=!!Q,Me=!!S.aoMap,Ce=!!S.lightMap,we=!!S.bumpMap,We=!!S.normalMap,q=!!S.displacementMap,ne=!!S.emissiveMap,Ue=!!S.metalnessMap,Xe=!!S.roughnessMap,tt=S.anisotropy>0,T=S.clearcoat>0,g=S.dispersion>0,N=S.iridescence>0,te=S.sheen>0,se=S.transmission>0,J=tt&&!!S.anisotropyMap,Te=T&&!!S.clearcoatMap,ce=T&&!!S.clearcoatNormalMap,Ie=T&&!!S.clearcoatRoughnessMap,Oe=N&&!!S.iridescenceMap,he=N&&!!S.iridescenceThicknessMap,_e=te&&!!S.sheenColorMap,Pe=te&&!!S.sheenRoughnessMap,ze=!!S.specularMap,be=!!S.specularColorMap,Ze=!!S.specularIntensityMap,R=se&&!!S.transmissionMap,me=se&&!!S.thicknessMap,de=!!S.gradientMap,Ae=!!S.alphaMap,oe=S.alphaTest>0,ie=!!S.alphaHash,Re=!!S.extensions,He=xn;if(S.toneMapped){if(K===null||K.isXRRenderTarget===!0)He=e.toneMapping}let dt={shaderID:z,shaderType:S.type,shaderName:S.name,vertexShader:ue,fragmentShader:xe,defines:S.defines,customVertexShaderID:G,customFragmentShaderID:U,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:Se,batchingColor:Se&&V._colorsTexture!==null,instancing:ve,instancingColor:ve&&V.instanceColor!==null,instancingMorph:ve&&V.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:K===null?e.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ps,alphaToCoverage:!!S.alphaToCoverage,map:ye,matcap:M,envMap:pe,envMapMode:pe&&Q.mapping,envMapCubeUVHeight:H,aoMap:Me,lightMap:Ce,bumpMap:we,normalMap:We,displacementMap:u&&q,emissiveMap:ne,normalMapObjectSpace:We&&S.normalMapType===yc,normalMapTangentSpace:We&&S.normalMapType===_c,metalnessMap:Ue,roughnessMap:Xe,anisotropy:tt,anisotropyMap:J,clearcoat:T,clearcoatMap:Te,clearcoatNormalMap:ce,clearcoatRoughnessMap:Ie,dispersion:g,iridescence:N,iridescenceMap:Oe,iridescenceThicknessMap:he,sheen:te,sheenColorMap:_e,sheenRoughnessMap:Pe,specularMap:ze,specularColorMap:be,specularIntensityMap:Ze,transmission:se,transmissionMap:R,thicknessMap:me,gradientMap:de,opaque:S.transparent===!1&&S.blending===Ms&&S.alphaToCoverage===!1,alphaMap:Ae,alphaTest:oe,alphaHash:ie,combine:S.combine,mapUv:ye&&_(S.map.channel),aoMapUv:Me&&_(S.aoMap.channel),lightMapUv:Ce&&_(S.lightMap.channel),bumpMapUv:we&&_(S.bumpMap.channel),normalMapUv:We&&_(S.normalMap.channel),displacementMapUv:q&&_(S.displacementMap.channel),emissiveMapUv:ne&&_(S.emissiveMap.channel),metalnessMapUv:Ue&&_(S.metalnessMap.channel),roughnessMapUv:Xe&&_(S.roughnessMap.channel),anisotropyMapUv:J&&_(S.anisotropyMap.channel),clearcoatMapUv:Te&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:ce&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:he&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&_(S.sheenRoughnessMap.channel),specularMapUv:ze&&_(S.specularMap.channel),specularColorMapUv:be&&_(S.specularColorMap.channel),specularIntensityMapUv:Ze&&_(S.specularIntensityMap.channel),transmissionMapUv:R&&_(S.transmissionMap.channel),thicknessMapUv:me&&_(S.thicknessMap.channel),alphaMapUv:Ae&&_(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(We||tt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!Z.attributes.uv&&(ye||Ae),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ae,skinning:V.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:re,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:e.shadowMap.enabled&&A.length>0,shadowMapType:e.shadowMap.type,toneMapping:He,decodeVideoTexture:ye&&S.map.isVideoTexture===!0&&$e.getTransfer(S.map.colorSpace)===ft,decodeVideoTextureEmissive:ne&&S.emissiveMap.isVideoTexture===!0&&$e.getTransfer(S.emissiveMap.colorSpace)===ft,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Dt,flipSided:S.side===rn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Re&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&S.extensions.multiDraw===!0||Se)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return dt.vertexUv1s=h.has(1),dt.vertexUv2s=h.has(2),dt.vertexUv3s=h.has(3),h.clear(),dt}function p(S){let b=[];if(S.shaderID)b.push(S.shaderID);else b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID);if(S.defines!==void 0)for(let A in S.defines)b.push(A),b.push(S.defines[A]);if(S.isRawShaderMaterial===!1)E(b,S),x(b,S),b.push(e.outputColorSpace);return b.push(S.customProgramCacheKey),b.join()}function E(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function x(S,b){if(o.disableAll(),b.supportsVertexTextures)o.enable(0);if(b.instancing)o.enable(1);if(b.instancingColor)o.enable(2);if(b.instancingMorph)o.enable(3);if(b.matcap)o.enable(4);if(b.envMap)o.enable(5);if(b.normalMapObjectSpace)o.enable(6);if(b.normalMapTangentSpace)o.enable(7);if(b.clearcoat)o.enable(8);if(b.iridescence)o.enable(9);if(b.alphaTest)o.enable(10);if(b.vertexColors)o.enable(11);if(b.vertexAlphas)o.enable(12);if(b.vertexUv1s)o.enable(13);if(b.vertexUv2s)o.enable(14);if(b.vertexUv3s)o.enable(15);if(b.vertexTangents)o.enable(16);if(b.anisotropy)o.enable(17);if(b.alphaHash)o.enable(18);if(b.batching)o.enable(19);if(b.dispersion)o.enable(20);if(b.batchingColor)o.enable(21);if(b.gradientMap)o.enable(22);if(S.push(o.mask),o.disableAll(),b.fog)o.enable(0);if(b.useFog)o.enable(1);if(b.flatShading)o.enable(2);if(b.logarithmicDepthBuffer)o.enable(3);if(b.reversedDepthBuffer)o.enable(4);if(b.skinning)o.enable(5);if(b.morphTargets)o.enable(6);if(b.morphNormals)o.enable(7);if(b.morphColors)o.enable(8);if(b.premultipliedAlpha)o.enable(9);if(b.shadowMapEnabled)o.enable(10);if(b.doubleSided)o.enable(11);if(b.flipSided)o.enable(12);if(b.useDepthPacking)o.enable(13);if(b.dithering)o.enable(14);if(b.transmission)o.enable(15);if(b.sheen)o.enable(16);if(b.opaque)o.enable(17);if(b.pointsUvs)o.enable(18);if(b.decodeVideoTexture)o.enable(19);if(b.decodeVideoTextureEmissive)o.enable(20);if(b.alphaToCoverage)o.enable(21);S.push(o.mask)}function w(S){let b=v[S.type],A;if(b){let F=Pn[b];A=Cc.clone(F.uniforms)}else A=S.uniforms;return A}function I(S,b){let A;for(let F=0,V=c.length;F<V;F++){let B=c[F];if(B.cacheKey===b){A=B,++A.usedTimes;break}}if(A===void 0)A=new _v(e,b,S,r),c.push(A);return A}function k(S){if(--S.usedTimes===0){let b=c.indexOf(S);c[b]=c[c.length-1],c.pop(),S.destroy()}}function C(S){l.remove(S)}function O(){l.dispose()}return{getParameters:f,getProgramCacheKey:p,getUniforms:w,acquireProgram:I,releaseProgram:k,releaseShaderCache:C,programs:c,dispose:O}}function xv(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Sv(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Qc(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function ed(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(d,u,m,v,_,f){let p=e[t];if(p===void 0)p={id:d.id,object:d,geometry:u,material:m,groupOrder:v,renderOrder:d.renderOrder,z:_,group:f},e[t]=p;else p.id=d.id,p.object=d,p.geometry=u,p.material=m,p.groupOrder=v,p.renderOrder=d.renderOrder,p.z=_,p.group=f;return t++,p}function o(d,u,m,v,_,f){let p=a(d,u,m,v,_,f);if(m.transmission>0)i.push(p);else if(m.transparent===!0)s.push(p);else n.push(p)}function l(d,u,m,v,_,f){let p=a(d,u,m,v,_,f);if(m.transmission>0)i.unshift(p);else if(m.transparent===!0)s.unshift(p);else n.unshift(p)}function h(d,u){if(n.length>1)n.sort(d||Sv);if(i.length>1)i.sort(u||Qc);if(s.length>1)s.sort(u||Qc)}function c(){for(let d=t,u=e.length;d<u;d++){let m=e[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:c,sort:h}}function wv(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new ed,e.set(i,[a]);else if(s>=r.length)a=new ed,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function Mv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new P,color:new Ye};break;case"SpotLight":n={position:new P,direction:new P,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new P,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":n={direction:new P,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":n={color:new Ye,position:new P,halfWidth:new P,halfHeight:new P};break}return e[t.id]=n,n}}}function Tv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var Ev=0;function Av(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function kv(e){let t=new Mv,n=Tv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new P);let s=new P,r=new ot,a=new ot;function o(h){let c=0,d=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let m=0,v=0,_=0,f=0,p=0,E=0,x=0,w=0,I=0,k=0,C=0;h.sort(Av);for(let S=0,b=h.length;S<b;S++){let A=h[S],{color:F,intensity:V,distance:B}=A,Z=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)c+=F.r*V,d+=F.g*V,u+=F.b*V;else if(A.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(A.sh.coefficients[W],V);C++}else if(A.isDirectionalLight){let W=t.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let Q=A.shadow,H=n.get(A);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,i.directionalShadow[m]=H,i.directionalShadowMap[m]=Z,i.directionalShadowMatrix[m]=A.shadow.matrix,E++}i.directional[m]=W,m++}else if(A.isSpotLight){let W=t.get(A);W.position.setFromMatrixPosition(A.matrixWorld),W.color.copy(F).multiplyScalar(V),W.distance=B,W.coneCos=Math.cos(A.angle),W.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),W.decay=A.decay,i.spot[_]=W;let Q=A.shadow;if(A.map){if(i.spotLightMap[I]=A.map,I++,Q.updateMatrices(A),A.castShadow)k++}if(i.spotLightMatrix[_]=Q.matrix,A.castShadow){let H=n.get(A);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,i.spotShadow[_]=H,i.spotShadowMap[_]=Z,w++}_++}else if(A.isRectAreaLight){let W=t.get(A);W.color.copy(F).multiplyScalar(V),W.halfWidth.set(A.width*0.5,0,0),W.halfHeight.set(0,A.height*0.5,0),i.rectArea[f]=W,f++}else if(A.isPointLight){let W=t.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),W.distance=A.distance,W.decay=A.decay,A.castShadow){let Q=A.shadow,H=n.get(A);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,H.shadowCameraNear=Q.camera.near,H.shadowCameraFar=Q.camera.far,i.pointShadow[v]=H,i.pointShadowMap[v]=Z,i.pointShadowMatrix[v]=A.shadow.matrix,x++}i.point[v]=W,v++}else if(A.isHemisphereLight){let W=t.get(A);W.skyColor.copy(A.color).multiplyScalar(V),W.groundColor.copy(A.groundColor).multiplyScalar(V),i.hemi[p]=W,p++}}if(f>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2;else i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2;i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=u;let O=i.hash;if(O.directionalLength!==m||O.pointLength!==v||O.spotLength!==_||O.rectAreaLength!==f||O.hemiLength!==p||O.numDirectionalShadows!==E||O.numPointShadows!==x||O.numSpotShadows!==w||O.numSpotMaps!==I||O.numLightProbes!==C)i.directional.length=m,i.spot.length=_,i.rectArea.length=f,i.point.length=v,i.hemi.length=p,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=w+I-k,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=k,i.numLightProbes=C,O.directionalLength=m,O.pointLength=v,O.spotLength=_,O.rectAreaLength=f,O.hemiLength=p,O.numDirectionalShadows=E,O.numPointShadows=x,O.numSpotShadows=w,O.numSpotMaps=I,O.numLightProbes=C,i.version=Ev++}function l(h,c){let d=0,u=0,m=0,v=0,_=0,f=c.matrixWorldInverse;for(let p=0,E=h.length;p<E;p++){let x=h[p];if(x.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),d++}else if(x.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),m++}else if(x.isRectAreaLight){let w=i.rectArea[v];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(f),a.identity(),r.copy(x.matrixWorld),r.premultiply(f),a.extractRotation(r),w.halfWidth.set(x.width*0.5,0,0),w.halfHeight.set(0,x.height*0.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(x.isPointLight){let w=i.point[u];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(f),u++}else if(x.isHemisphereLight){let w=i.hemi[_];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(f),_++}}}return{setup:o,setupView:l,state:i}}function td(e){let t=new kv(e),n=[],i=[];function s(c){h.camera=c,n.length=0,i.length=0}function r(c){n.push(c)}function a(c){i.push(c)}function o(){t.setup(n)}function l(c){t.setupView(n,c)}let h={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Rv(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new td(e),t.set(s,[o]);else if(r>=a.length)o=new td(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var Cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iv=`uniform sampler2D shadow_pass;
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
}`;function Pv(e,t,n){let i=new Wr,s=new Ge,r=new Ge,a=new bt,o=new Vo({depthPacking:vc}),l=new Wo,h={},c=n.maxTextureSize,d={[ei]:rn,[rn]:ei,[Dt]:Dt},u=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:Cv,fragmentShader:Iv}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let v=new Yt;v.setAttribute("position",new st(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let _=new St(v,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xa;let p=this.type;this.render=function(k,C,O){if(f.enabled===!1)return;if(f.autoUpdate===!1&&f.needsUpdate===!1)return;if(k.length===0)return;let S=e.getRenderTarget(),b=e.getActiveCubeFace(),A=e.getActiveMipmapLevel(),F=e.state;if(F.setBlending(ti),F.buffers.depth.getReversed()===!0)F.buffers.color.setClear(0,0,0,0);else F.buffers.color.setClear(1,1,1,1);F.buffers.depth.setTest(!0),F.setScissorTest(!1);let V=p!==kn&&this.type===kn,B=p===kn&&this.type!==kn;for(let Z=0,W=k.length;Z<W;Z++){let Q=k[Z],H=Q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let z=H.getFrameExtents();if(s.multiply(z),r.copy(H.mapSize),s.x>c||s.y>c){if(s.x>c)r.x=Math.floor(c/z.x),s.x=r.x*z.x,H.mapSize.x=r.x;if(s.y>c)r.y=Math.floor(c/z.y),s.y=r.y*z.y,H.mapSize.y=r.y}if(H.map===null||V===!0||B===!0){let ee=this.type!==kn?{minFilter:$i,magFilter:$i}:{};if(H.map!==null)H.map.dispose();H.map=new Gn(s.x,s.y,ee),H.map.texture.name=Q.name+".shadowMap",H.camera.updateProjectionMatrix()}e.setRenderTarget(H.map),e.clear();let Y=H.getViewportCount();for(let ee=0;ee<Y;ee++){let re=H.getViewport(ee);a.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),F.viewport(a),H.updateMatrices(Q,ee),i=H.getFrustum(),w(C,O,H.camera,Q,this.type)}if(H.isPointLightShadow!==!0&&this.type===kn)E(H,O);H.needsUpdate=!1}p=this.type,f.needsUpdate=!1,e.setRenderTarget(S,b,A)};function E(k,C){let O=t.update(_);if(u.defines.VSM_SAMPLES!==k.blurSamples)u.defines.VSM_SAMPLES=k.blurSamples,m.defines.VSM_SAMPLES=k.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0;if(k.mapPass===null)k.mapPass=new Gn(s.x,s.y);u.uniforms.shadow_pass.value=k.map.texture,u.uniforms.resolution.value=k.mapSize,u.uniforms.radius.value=k.radius,e.setRenderTarget(k.mapPass),e.clear(),e.renderBufferDirect(C,null,O,u,_,null),m.uniforms.shadow_pass.value=k.mapPass.texture,m.uniforms.resolution.value=k.mapSize,m.uniforms.radius.value=k.radius,e.setRenderTarget(k.map),e.clear(),e.renderBufferDirect(C,null,O,m,_,null)}function x(k,C,O,S){let b=null,A=O.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(A!==void 0)b=A;else if(b=O.isPointLight===!0?l:o,e.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let F=b.uuid,V=C.uuid,B=h[F];if(B===void 0)B={},h[F]=B;let Z=B[V];if(Z===void 0)Z=b.clone(),B[V]=Z,C.addEventListener("dispose",I);b=Z}if(b.visible=C.visible,b.wireframe=C.wireframe,S===kn)b.side=C.shadowSide!==null?C.shadowSide:C.side;else b.side=C.shadowSide!==null?C.shadowSide:d[C.side];if(b.alphaMap=C.alphaMap,b.alphaTest=C.alphaToCoverage===!0?0.5:C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,O.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let F=e.properties.get(b);F.light=O}return b}function w(k,C,O,S,b){if(k.visible===!1)return;if(k.layers.test(C.layers)&&(k.isMesh||k.isLine||k.isPoints)){if((k.castShadow||k.receiveShadow&&b===kn)&&(!k.frustumCulled||i.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,k.matrixWorld);let V=t.update(k),B=k.material;if(Array.isArray(B)){let Z=V.groups;for(let W=0,Q=Z.length;W<Q;W++){let H=Z[W],z=B[H.materialIndex];if(z&&z.visible){let Y=x(k,z,S,b);k.onBeforeShadow(e,k,C,O,V,Y,H),e.renderBufferDirect(O,null,V,Y,k,H),k.onAfterShadow(e,k,C,O,V,Y,H)}}}else if(B.visible){let Z=x(k,B,S,b);k.onBeforeShadow(e,k,C,O,V,Z,null),e.renderBufferDirect(O,null,V,Z,k,null),k.onAfterShadow(e,k,C,O,V,Z,null)}}}let F=k.children;for(let V=0,B=F.length;V<B;V++)w(F[V],C,O,S,b)}function I(k){k.target.removeEventListener("dispose",I);for(let O in h){let S=h[O],b=k.target.uuid;if(b in S)S[b].dispose(),delete S[b]}}}var zv={[Tr]:Er,[Ar]:qi,[kr]:Cr,[Ts]:Rr,[Er]:Tr,[qi]:Ar,[Cr]:kr,[Rr]:Ts};function Dv(e,t){function n(){let R=!1,me=new bt,de=null,Ae=new bt(0,0,0,0);return{setMask:function(oe){if(de!==oe&&!R)e.colorMask(oe,oe,oe,oe),de=oe},setLocked:function(oe){R=oe},setClear:function(oe,ie,Re,He,dt){if(dt===!0)oe*=He,ie*=He,Re*=He;if(me.set(oe,ie,Re,He),Ae.equals(me)===!1)e.clearColor(oe,ie,Re,He),Ae.copy(me)},reset:function(){R=!1,de=null,Ae.set(-1,0,0,0)}}}function i(){let R=!1,me=!1,de=null,Ae=null,oe=null;return{setReversed:function(ie){if(me!==ie){let Re=t.get("EXT_clip_control");if(ie)Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT);else Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT);me=ie;let He=oe;oe=null,this.setClear(He)}},getReversed:function(){return me},setTest:function(ie){if(ie)K(e.DEPTH_TEST);else ae(e.DEPTH_TEST)},setMask:function(ie){if(de!==ie&&!R)e.depthMask(ie),de=ie},setFunc:function(ie){if(me)ie=zv[ie];if(Ae!==ie){switch(ie){case Tr:e.depthFunc(e.NEVER);break;case Er:e.depthFunc(e.ALWAYS);break;case Ar:e.depthFunc(e.LESS);break;case Ts:e.depthFunc(e.LEQUAL);break;case kr:e.depthFunc(e.EQUAL);break;case Rr:e.depthFunc(e.GEQUAL);break;case qi:e.depthFunc(e.GREATER);break;case Cr:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Ae=ie}},setLocked:function(ie){R=ie},setClear:function(ie){if(oe!==ie){if(me)ie=1-ie;e.clearDepth(ie),oe=ie}},reset:function(){R=!1,de=null,Ae=null,oe=null,me=!1}}}function s(){let R=!1,me=null,de=null,Ae=null,oe=null,ie=null,Re=null,He=null,dt=null;return{setTest:function(rt){if(!R)if(rt)K(e.STENCIL_TEST);else ae(e.STENCIL_TEST)},setMask:function(rt){if(me!==rt&&!R)e.stencilMask(rt),me=rt},setFunc:function(rt,En,An){if(de!==rt||Ae!==En||oe!==An)e.stencilFunc(rt,En,An),de=rt,Ae=En,oe=An},setOp:function(rt,En,An){if(ie!==rt||Re!==En||He!==An)e.stencilOp(rt,En,An),ie=rt,Re=En,He=An},setLocked:function(rt){R=rt},setClear:function(rt){if(dt!==rt)e.clearStencil(rt),dt=rt},reset:function(){R=!1,me=null,de=null,Ae=null,oe=null,ie=null,Re=null,He=null,dt=null}}}let r=new n,a=new i,o=new s,l=new WeakMap,h=new WeakMap,c={},d={},u=new WeakMap,m=[],v=null,_=!1,f=null,p=null,E=null,x=null,w=null,I=null,k=null,C=new Ye(0,0,0),O=0,S=!1,b=null,A=null,F=null,V=null,B=null,Z=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,Q=0,H=e.getParameter(e.VERSION);if(H.indexOf("WebGL")!==-1)Q=parseFloat(/^WebGL (\d)/.exec(H)[1]),W=Q>=1;else if(H.indexOf("OpenGL ES")!==-1)Q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),W=Q>=2;let z=null,Y={},ee=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ue=new bt().fromArray(ee),xe=new bt().fromArray(re);function G(R,me,de,Ae){let oe=new Uint8Array(4),ie=e.createTexture();e.bindTexture(R,ie),e.texParameteri(R,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(R,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Re=0;Re<de;Re++)if(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)e.texImage3D(me,0,e.RGBA,1,1,Ae,0,e.RGBA,e.UNSIGNED_BYTE,oe);else e.texImage2D(me+Re,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,oe);return ie}let U={};U[e.TEXTURE_2D]=G(e.TEXTURE_2D,e.TEXTURE_2D,1),U[e.TEXTURE_CUBE_MAP]=G(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[e.TEXTURE_2D_ARRAY]=G(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),U[e.TEXTURE_3D]=G(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(e.DEPTH_TEST),a.setFunc(Ts),we(!1),We(ja),K(e.CULL_FACE),Me(ti);function K(R){if(c[R]!==!0)e.enable(R),c[R]=!0}function ae(R){if(c[R]!==!1)e.disable(R),c[R]=!1}function ve(R,me){if(d[R]!==me){if(e.bindFramebuffer(R,me),d[R]=me,R===e.DRAW_FRAMEBUFFER)d[e.FRAMEBUFFER]=me;if(R===e.FRAMEBUFFER)d[e.DRAW_FRAMEBUFFER]=me;return!0}return!1}function Se(R,me){let de=m,Ae=!1;if(R){if(de=u.get(me),de===void 0)de=[],u.set(me,de);let oe=R.textures;if(de.length!==oe.length||de[0]!==e.COLOR_ATTACHMENT0){for(let ie=0,Re=oe.length;ie<Re;ie++)de[ie]=e.COLOR_ATTACHMENT0+ie;de.length=oe.length,Ae=!0}}else if(de[0]!==e.BACK)de[0]=e.BACK,Ae=!0;if(Ae)e.drawBuffers(de)}function ye(R){if(v!==R)return e.useProgram(R),v=R,!0;return!1}let M={[Zi]:e.FUNC_ADD,[zh]:e.FUNC_SUBTRACT,[Dh]:e.FUNC_REVERSE_SUBTRACT};M[Lh]=e.MIN,M[Uh]=e.MAX;let pe={[Nh]:e.ZERO,[wr]:e.ONE,[Fh]:e.SRC_COLOR,[Bh]:e.SRC_ALPHA,[jh]:e.SRC_ALPHA_SATURATE,[Vh]:e.DST_COLOR,[Hh]:e.DST_ALPHA,[Oh]:e.ONE_MINUS_SRC_COLOR,[Mr]:e.ONE_MINUS_SRC_ALPHA,[Wh]:e.ONE_MINUS_DST_COLOR,[Gh]:e.ONE_MINUS_DST_ALPHA,[Xh]:e.CONSTANT_COLOR,[Zh]:e.ONE_MINUS_CONSTANT_COLOR,[qh]:e.CONSTANT_ALPHA,[Yh]:e.ONE_MINUS_CONSTANT_ALPHA};function Me(R,me,de,Ae,oe,ie,Re,He,dt,rt){if(R===ti){if(_===!0)ae(e.BLEND),_=!1;return}if(_===!1)K(e.BLEND),_=!0;if(R!==Sr){if(R!==f||rt!==S){if(p!==Zi||w!==Zi)e.blendEquation(e.FUNC_ADD),p=Zi,w=Zi;if(rt)switch(R){case Ms:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Za:e.blendFunc(e.ONE,e.ONE);break;case qa:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ya:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case Ms:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Za:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case qa:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ya:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}E=null,x=null,I=null,k=null,C.set(0,0,0),O=0,f=R,S=rt}return}if(oe=oe||me,ie=ie||de,Re=Re||Ae,me!==p||oe!==w)e.blendEquationSeparate(M[me],M[oe]),p=me,w=oe;if(de!==E||Ae!==x||ie!==I||Re!==k)e.blendFuncSeparate(pe[de],pe[Ae],pe[ie],pe[Re]),E=de,x=Ae,I=ie,k=Re;if(He.equals(C)===!1||dt!==O)e.blendColor(He.r,He.g,He.b,dt),C.copy(He),O=dt;f=R,S=!1}function Ce(R,me){R.side===Dt?ae(e.CULL_FACE):K(e.CULL_FACE);let de=R.side===rn;if(me)de=!de;we(de),R.blending===Ms&&R.transparent===!1?Me(ti):Me(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let Ae=R.stencilWrite;if(o.setTest(Ae),Ae)o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass);ne(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?K(e.SAMPLE_ALPHA_TO_COVERAGE):ae(e.SAMPLE_ALPHA_TO_COVERAGE)}function we(R){if(b!==R){if(R)e.frontFace(e.CW);else e.frontFace(e.CCW);b=R}}function We(R){if(R!==Ch){if(K(e.CULL_FACE),R!==A)if(R===ja)e.cullFace(e.BACK);else if(R===Ih)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else ae(e.CULL_FACE);A=R}function q(R){if(R!==F){if(W)e.lineWidth(R);F=R}}function ne(R,me,de){if(R){if(K(e.POLYGON_OFFSET_FILL),V!==me||B!==de)e.polygonOffset(me,de),V=me,B=de}else ae(e.POLYGON_OFFSET_FILL)}function Ue(R){if(R)K(e.SCISSOR_TEST);else ae(e.SCISSOR_TEST)}function Xe(R){if(R===void 0)R=e.TEXTURE0+Z-1;if(z!==R)e.activeTexture(R),z=R}function tt(R,me,de){if(de===void 0)if(z===null)de=e.TEXTURE0+Z-1;else de=z;let Ae=Y[de];if(Ae===void 0)Ae={type:void 0,texture:void 0},Y[de]=Ae;if(Ae.type!==R||Ae.texture!==me){if(z!==de)e.activeTexture(de),z=de;e.bindTexture(R,me||U[R]),Ae.type=R,Ae.texture=me}}function T(){let R=Y[z];if(R!==void 0&&R.type!==void 0)e.bindTexture(R.type,null),R.type=void 0,R.texture=void 0}function g(){try{e.compressedTexImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function N(){try{e.compressedTexImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function te(){try{e.texSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function se(){try{e.texSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function J(){try{e.compressedTexSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Te(){try{e.compressedTexSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ce(){try{e.texStorage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ie(){try{e.texStorage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Oe(){try{e.texImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function he(){try{e.texImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function _e(R){if(ue.equals(R)===!1)e.scissor(R.x,R.y,R.z,R.w),ue.copy(R)}function Pe(R){if(xe.equals(R)===!1)e.viewport(R.x,R.y,R.z,R.w),xe.copy(R)}function ze(R,me){let de=h.get(me);if(de===void 0)de=new WeakMap,h.set(me,de);let Ae=de.get(R);if(Ae===void 0)Ae=e.getUniformBlockIndex(me,R.name),de.set(R,Ae)}function be(R,me){let Ae=h.get(me).get(R);if(l.get(me)!==Ae)e.uniformBlockBinding(me,Ae,R.__bindingPointIndex),l.set(me,Ae)}function Ze(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),c={},z=null,Y={},d={},u=new WeakMap,m=[],v=null,_=!1,f=null,p=null,E=null,x=null,w=null,I=null,k=null,C=new Ye(0,0,0),O=0,S=!1,b=null,A=null,F=null,V=null,B=null,ue.set(0,0,e.canvas.width,e.canvas.height),xe.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:K,disable:ae,bindFramebuffer:ve,drawBuffers:Se,useProgram:ye,setBlending:Me,setMaterial:Ce,setFlipSided:we,setCullFace:We,setLineWidth:q,setPolygonOffset:ne,setScissorTest:Ue,activeTexture:Xe,bindTexture:tt,unbindTexture:T,compressedTexImage2D:g,compressedTexImage3D:N,texImage2D:Oe,texImage3D:he,updateUBOMapping:ze,uniformBlockBinding:be,texStorage2D:ce,texStorage3D:Ie,texSubImage2D:te,texSubImage3D:se,compressedTexSubImage2D:J,compressedTexSubImage3D:Te,scissor:_e,viewport:Pe,reset:Ze}}function Lv(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ge,c=new WeakMap,d,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function v(T,g){return m?new OffscreenCanvas(T,g):ji("canvas")}function _(T,g,N){let te=1,se=tt(T);if(se.width>N||se.height>N)te=N/Math.max(se.width,se.height);if(te<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let J=Math.floor(te*se.width),Te=Math.floor(te*se.height);if(d===void 0)d=v(J,Te);let ce=g?v(J,Te):d;return ce.width=J,ce.height=Te,ce.getContext("2d").drawImage(T,0,0,J,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+J+"x"+Te+")."),ce}else{if("data"in T)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+").");return T}return T}function f(T){return T.generateMipmaps}function p(T){e.generateMipmap(T)}function E(T){if(T.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(T.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function x(T,g,N,te,se=!1){if(T!==null){if(e[T]!==void 0)return e[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let J=g;if(g===e.RED){if(N===e.FLOAT)J=e.R32F;if(N===e.HALF_FLOAT)J=e.R16F;if(N===e.UNSIGNED_BYTE)J=e.R8}if(g===e.RED_INTEGER){if(N===e.UNSIGNED_BYTE)J=e.R8UI;if(N===e.UNSIGNED_SHORT)J=e.R16UI;if(N===e.UNSIGNED_INT)J=e.R32UI;if(N===e.BYTE)J=e.R8I;if(N===e.SHORT)J=e.R16I;if(N===e.INT)J=e.R32I}if(g===e.RG){if(N===e.FLOAT)J=e.RG32F;if(N===e.HALF_FLOAT)J=e.RG16F;if(N===e.UNSIGNED_BYTE)J=e.RG8}if(g===e.RG_INTEGER){if(N===e.UNSIGNED_BYTE)J=e.RG8UI;if(N===e.UNSIGNED_SHORT)J=e.RG16UI;if(N===e.UNSIGNED_INT)J=e.RG32UI;if(N===e.BYTE)J=e.RG8I;if(N===e.SHORT)J=e.RG16I;if(N===e.INT)J=e.RG32I}if(g===e.RGB_INTEGER){if(N===e.UNSIGNED_BYTE)J=e.RGB8UI;if(N===e.UNSIGNED_SHORT)J=e.RGB16UI;if(N===e.UNSIGNED_INT)J=e.RGB32UI;if(N===e.BYTE)J=e.RGB8I;if(N===e.SHORT)J=e.RGB16I;if(N===e.INT)J=e.RGB32I}if(g===e.RGBA_INTEGER){if(N===e.UNSIGNED_BYTE)J=e.RGBA8UI;if(N===e.UNSIGNED_SHORT)J=e.RGBA16UI;if(N===e.UNSIGNED_INT)J=e.RGBA32UI;if(N===e.BYTE)J=e.RGBA8I;if(N===e.SHORT)J=e.RGBA16I;if(N===e.INT)J=e.RGBA32I}if(g===e.RGB){if(N===e.UNSIGNED_INT_5_9_9_9_REV)J=e.RGB9_E5;if(N===e.UNSIGNED_INT_10F_11F_11F_REV)J=e.R11F_G11F_B10F}if(g===e.RGBA){let Te=se?Io:$e.getTransfer(te);if(N===e.FLOAT)J=e.RGBA32F;if(N===e.HALF_FLOAT)J=e.RGBA16F;if(N===e.UNSIGNED_BYTE)J=Te===ft?e.SRGB8_ALPHA8:e.RGBA8;if(N===e.UNSIGNED_SHORT_4_4_4_4)J=e.RGBA4;if(N===e.UNSIGNED_SHORT_5_5_5_1)J=e.RGB5_A1}if(J===e.R16F||J===e.R32F||J===e.RG16F||J===e.RG32F||J===e.RGBA16F||J===e.RGBA32F)t.get("EXT_color_buffer_float");return J}function w(T,g){let N;if(T){if(g===null||g===es||g===ts)N=e.DEPTH24_STENCIL8;else if(g===Cn)N=e.DEPTH32F_STENCIL8;else if(g===ks)N=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(g===null||g===es||g===ts)N=e.DEPTH_COMPONENT24;else if(g===Cn)N=e.DEPTH_COMPONENT32F;else if(g===ks)N=e.DEPTH_COMPONENT16;return N}function I(T,g){if(f(T)===!0||T.isFramebufferTexture&&T.minFilter!==$i&&T.minFilter!==Rn)return Math.log2(Math.max(g.width,g.height))+1;else if(T.mipmaps!==void 0&&T.mipmaps.length>0)return T.mipmaps.length;else if(T.isCompressedTexture&&Array.isArray(T.image))return g.mipmaps.length;else return 1}function k(T){let g=T.target;if(g.removeEventListener("dispose",k),O(g),g.isVideoTexture)c.delete(g)}function C(T){let g=T.target;g.removeEventListener("dispose",C),b(g)}function O(T){let g=i.get(T);if(g.__webglInit===void 0)return;let N=T.source,te=u.get(N);if(te){let se=te[g.__cacheKey];if(se.usedTimes--,se.usedTimes===0)S(T);if(Object.keys(te).length===0)u.delete(N)}i.remove(T)}function S(T){let g=i.get(T);e.deleteTexture(g.__webglTexture);let N=T.source,te=u.get(N);delete te[g.__cacheKey],a.memory.textures--}function b(T){let g=i.get(T);if(T.depthTexture)T.depthTexture.dispose(),i.remove(T.depthTexture);if(T.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(g.__webglFramebuffer[te]))for(let se=0;se<g.__webglFramebuffer[te].length;se++)e.deleteFramebuffer(g.__webglFramebuffer[te][se]);else e.deleteFramebuffer(g.__webglFramebuffer[te]);if(g.__webglDepthbuffer)e.deleteRenderbuffer(g.__webglDepthbuffer[te])}else{if(Array.isArray(g.__webglFramebuffer))for(let te=0;te<g.__webglFramebuffer.length;te++)e.deleteFramebuffer(g.__webglFramebuffer[te]);else e.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer)e.deleteRenderbuffer(g.__webglDepthbuffer);if(g.__webglMultisampledFramebuffer)e.deleteFramebuffer(g.__webglMultisampledFramebuffer);if(g.__webglColorRenderbuffer){for(let te=0;te<g.__webglColorRenderbuffer.length;te++)if(g.__webglColorRenderbuffer[te])e.deleteRenderbuffer(g.__webglColorRenderbuffer[te])}if(g.__webglDepthRenderbuffer)e.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let N=T.textures;for(let te=0,se=N.length;te<se;te++){let J=i.get(N[te]);if(J.__webglTexture)e.deleteTexture(J.__webglTexture),a.memory.textures--;i.remove(N[te])}i.remove(T)}let A=0;function F(){A=0}function V(){let T=A;if(T>=s.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures);return A+=1,T}function B(T){let g=[];return g.push(T.wrapS),g.push(T.wrapT),g.push(T.wrapR||0),g.push(T.magFilter),g.push(T.minFilter),g.push(T.anisotropy),g.push(T.internalFormat),g.push(T.format),g.push(T.type),g.push(T.generateMipmaps),g.push(T.premultiplyAlpha),g.push(T.flipY),g.push(T.unpackAlignment),g.push(T.colorSpace),g.join()}function Z(T,g){let N=i.get(T);if(T.isVideoTexture)Ue(T);if(T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&N.__version!==T.version){let te=T.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(N,T,g);return}}else if(T.isExternalTexture)N.__webglTexture=T.sourceTexture?T.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,N.__webglTexture,e.TEXTURE0+g)}function W(T,g){let N=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&N.__version!==T.version){U(N,T,g);return}n.bindTexture(e.TEXTURE_2D_ARRAY,N.__webglTexture,e.TEXTURE0+g)}function Q(T,g){let N=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&N.__version!==T.version){U(N,T,g);return}n.bindTexture(e.TEXTURE_3D,N.__webglTexture,e.TEXTURE0+g)}function H(T,g){let N=i.get(T);if(T.version>0&&N.__version!==T.version){K(N,T,g);return}n.bindTexture(e.TEXTURE_CUBE_MAP,N.__webglTexture,e.TEXTURE0+g)}let z={[Ji]:e.REPEAT,[ac]:e.CLAMP_TO_EDGE,[oc]:e.MIRRORED_REPEAT},Y={[$i]:e.NEAREST,[lc]:e.NEAREST_MIPMAP_NEAREST,[As]:e.NEAREST_MIPMAP_LINEAR,[Rn]:e.LINEAR,[Pr]:e.LINEAR_MIPMAP_NEAREST,[Qi]:e.LINEAR_MIPMAP_LINEAR},ee={[bc]:e.NEVER,[Ec]:e.ALWAYS,[xc]:e.LESS,[Po]:e.LEQUAL,[Sc]:e.EQUAL,[Tc]:e.GEQUAL,[wc]:e.GREATER,[Mc]:e.NOTEQUAL};function re(T,g){if(g.type===Cn&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===Rn||g.magFilter===Pr||g.magFilter===As||g.magFilter===Qi||g.minFilter===Rn||g.minFilter===Pr||g.minFilter===As||g.minFilter===Qi))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(T,e.TEXTURE_WRAP_S,z[g.wrapS]),e.texParameteri(T,e.TEXTURE_WRAP_T,z[g.wrapT]),T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY)e.texParameteri(T,e.TEXTURE_WRAP_R,z[g.wrapR]);if(e.texParameteri(T,e.TEXTURE_MAG_FILTER,Y[g.magFilter]),e.texParameteri(T,e.TEXTURE_MIN_FILTER,Y[g.minFilter]),g.compareFunction)e.texParameteri(T,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(T,e.TEXTURE_COMPARE_FUNC,ee[g.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===$i)return;if(g.minFilter!==As&&g.minFilter!==Qi)return;if(g.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||i.get(g).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");e.texParameterf(T,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),i.get(g).__currentAnisotropy=g.anisotropy}}}function ue(T,g){let N=!1;if(T.__webglInit===void 0)T.__webglInit=!0,g.addEventListener("dispose",k);let te=g.source,se=u.get(te);if(se===void 0)se={},u.set(te,se);let J=B(g);if(J!==T.__cacheKey){if(se[J]===void 0)se[J]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,N=!0;se[J].usedTimes++;let Te=se[T.__cacheKey];if(Te!==void 0){if(se[T.__cacheKey].usedTimes--,Te.usedTimes===0)S(g)}T.__cacheKey=J,T.__webglTexture=se[J].texture}return N}function xe(T,g,N){return Math.floor(Math.floor(T/N)/g)}function G(T,g,N,te){let J=T.updateRanges;if(J.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,g.width,g.height,N,te,g.data);else{J.sort((he,_e)=>he.start-_e.start);let Te=0;for(let he=1;he<J.length;he++){let _e=J[Te],Pe=J[he],ze=_e.start+_e.count,be=xe(Pe.start,g.width,4),Ze=xe(_e.start,g.width,4);if(Pe.start<=ze+1&&be===Ze&&xe(Pe.start+Pe.count-1,g.width,4)===be)_e.count=Math.max(_e.count,Pe.start+Pe.count-_e.start);else++Te,J[Te]=Pe}J.length=Te+1;let ce=e.getParameter(e.UNPACK_ROW_LENGTH),Ie=e.getParameter(e.UNPACK_SKIP_PIXELS),Oe=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,g.width);for(let he=0,_e=J.length;he<_e;he++){let Pe=J[he],ze=Math.floor(Pe.start/4),be=Math.ceil(Pe.count/4),Ze=ze%g.width,R=Math.floor(ze/g.width),me=be,de=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ze),e.pixelStorei(e.UNPACK_SKIP_ROWS,R),n.texSubImage2D(e.TEXTURE_2D,0,Ze,R,me,1,N,te,g.data)}T.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ce),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ie),e.pixelStorei(e.UNPACK_SKIP_ROWS,Oe)}}function U(T,g,N){let te=e.TEXTURE_2D;if(g.isDataArrayTexture||g.isCompressedArrayTexture)te=e.TEXTURE_2D_ARRAY;if(g.isData3DTexture)te=e.TEXTURE_3D;let se=ue(T,g),J=g.source;n.bindTexture(te,T.__webglTexture,e.TEXTURE0+N);let Te=i.get(J);if(J.version!==Te.__version||se===!0){n.activeTexture(e.TEXTURE0+N);let ce=$e.getPrimaries($e.workingColorSpace),Ie=g.colorSpace===pi?null:$e.getPrimaries(g.colorSpace),Oe=g.colorSpace===pi||ce===Ie?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let he=_(g.image,!1,s.maxTextureSize);he=Xe(g,he);let _e=r.convert(g.format,g.colorSpace),Pe=r.convert(g.type),ze=x(g.internalFormat,_e,Pe,g.colorSpace,g.isVideoTexture);re(te,g);let be,Ze=g.mipmaps,R=g.isVideoTexture!==!0,me=Te.__version===void 0||se===!0,de=J.dataReady,Ae=I(g,he);if(g.isDepthTexture){if(ze=w(g.format===Cs,g.type),me)if(R)n.texStorage2D(e.TEXTURE_2D,1,ze,he.width,he.height);else n.texImage2D(e.TEXTURE_2D,0,ze,he.width,he.height,0,_e,Pe,null)}else if(g.isDataTexture)if(Ze.length>0){if(R&&me)n.texStorage2D(e.TEXTURE_2D,Ae,ze,Ze[0].width,Ze[0].height);for(let oe=0,ie=Ze.length;oe<ie;oe++)if(be=Ze[oe],R){if(de)n.texSubImage2D(e.TEXTURE_2D,oe,0,0,be.width,be.height,_e,Pe,be.data)}else n.texImage2D(e.TEXTURE_2D,oe,ze,be.width,be.height,0,_e,Pe,be.data);g.generateMipmaps=!1}else if(R){if(me)n.texStorage2D(e.TEXTURE_2D,Ae,ze,he.width,he.height);if(de)G(g,he,_e,Pe)}else n.texImage2D(e.TEXTURE_2D,0,ze,he.width,he.height,0,_e,Pe,he.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){if(R&&me)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ae,ze,Ze[0].width,Ze[0].height,he.depth);for(let oe=0,ie=Ze.length;oe<ie;oe++)if(be=Ze[oe],g.format!==an)if(_e!==null)if(R){if(de)if(g.layerUpdates.size>0){let Re=rl(be.width,be.height,g.format,g.type);for(let He of g.layerUpdates){let dt=be.data.subarray(He*Re/be.data.BYTES_PER_ELEMENT,(He+1)*Re/be.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,He,be.width,be.height,1,_e,dt)}g.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,0,be.width,be.height,he.depth,_e,be.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,oe,ze,be.width,be.height,he.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(R){if(de)n.texSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,0,be.width,be.height,he.depth,_e,Pe,be.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,oe,ze,be.width,be.height,he.depth,0,_e,Pe,be.data)}else{if(R&&me)n.texStorage2D(e.TEXTURE_2D,Ae,ze,Ze[0].width,Ze[0].height);for(let oe=0,ie=Ze.length;oe<ie;oe++)if(be=Ze[oe],g.format!==an)if(_e!==null)if(R){if(de)n.compressedTexSubImage2D(e.TEXTURE_2D,oe,0,0,be.width,be.height,_e,be.data)}else n.compressedTexImage2D(e.TEXTURE_2D,oe,ze,be.width,be.height,0,be.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(R){if(de)n.texSubImage2D(e.TEXTURE_2D,oe,0,0,be.width,be.height,_e,Pe,be.data)}else n.texImage2D(e.TEXTURE_2D,oe,ze,be.width,be.height,0,_e,Pe,be.data)}else if(g.isDataArrayTexture)if(R){if(me)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ae,ze,he.width,he.height,he.depth);if(de)if(g.layerUpdates.size>0){let oe=rl(he.width,he.height,g.format,g.type);for(let ie of g.layerUpdates){let Re=he.data.subarray(ie*oe/he.data.BYTES_PER_ELEMENT,(ie+1)*oe/he.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ie,he.width,he.height,1,_e,Pe,Re)}g.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,_e,Pe,he.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,ze,he.width,he.height,he.depth,0,_e,Pe,he.data);else if(g.isData3DTexture)if(R){if(me)n.texStorage3D(e.TEXTURE_3D,Ae,ze,he.width,he.height,he.depth);if(de)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,_e,Pe,he.data)}else n.texImage3D(e.TEXTURE_3D,0,ze,he.width,he.height,he.depth,0,_e,Pe,he.data);else if(g.isFramebufferTexture){if(me)if(R)n.texStorage2D(e.TEXTURE_2D,Ae,ze,he.width,he.height);else{let oe=he.width,ie=he.height;for(let Re=0;Re<Ae;Re++)n.texImage2D(e.TEXTURE_2D,Re,ze,oe,ie,0,_e,Pe,null),oe>>=1,ie>>=1}}else if(Ze.length>0){if(R&&me){let oe=tt(Ze[0]);n.texStorage2D(e.TEXTURE_2D,Ae,ze,oe.width,oe.height)}for(let oe=0,ie=Ze.length;oe<ie;oe++)if(be=Ze[oe],R){if(de)n.texSubImage2D(e.TEXTURE_2D,oe,0,0,_e,Pe,be)}else n.texImage2D(e.TEXTURE_2D,oe,ze,_e,Pe,be);g.generateMipmaps=!1}else if(R){if(me){let oe=tt(he);n.texStorage2D(e.TEXTURE_2D,Ae,ze,oe.width,oe.height)}if(de)n.texSubImage2D(e.TEXTURE_2D,0,0,0,_e,Pe,he)}else n.texImage2D(e.TEXTURE_2D,0,ze,_e,Pe,he);if(f(g))p(te);if(Te.__version=J.version,g.onUpdate)g.onUpdate(g)}T.__version=g.version}function K(T,g,N){if(g.image.length!==6)return;let te=ue(T,g),se=g.source;n.bindTexture(e.TEXTURE_CUBE_MAP,T.__webglTexture,e.TEXTURE0+N);let J=i.get(se);if(se.version!==J.__version||te===!0){n.activeTexture(e.TEXTURE0+N);let Te=$e.getPrimaries($e.workingColorSpace),ce=g.colorSpace===pi?null:$e.getPrimaries(g.colorSpace),Ie=g.colorSpace===pi||Te===ce?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let Oe=g.isCompressedTexture||g.image[0].isCompressedTexture,he=g.image[0]&&g.image[0].isDataTexture,_e=[];for(let ie=0;ie<6;ie++){if(!Oe&&!he)_e[ie]=_(g.image[ie],!0,s.maxCubemapSize);else _e[ie]=he?g.image[ie].image:g.image[ie];_e[ie]=Xe(g,_e[ie])}let Pe=_e[0],ze=r.convert(g.format,g.colorSpace),be=r.convert(g.type),Ze=x(g.internalFormat,ze,be,g.colorSpace),R=g.isVideoTexture!==!0,me=J.__version===void 0||te===!0,de=se.dataReady,Ae=I(g,Pe);re(e.TEXTURE_CUBE_MAP,g);let oe;if(Oe){if(R&&me)n.texStorage2D(e.TEXTURE_CUBE_MAP,Ae,Ze,Pe.width,Pe.height);for(let ie=0;ie<6;ie++){oe=_e[ie].mipmaps;for(let Re=0;Re<oe.length;Re++){let He=oe[Re];if(g.format!==an)if(ze!==null)if(R){if(de)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re,0,0,He.width,He.height,ze,He.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re,Ze,He.width,He.height,0,He.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(R){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re,0,0,He.width,He.height,ze,be,He.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re,Ze,He.width,He.height,0,ze,be,He.data)}}}else{if(oe=g.mipmaps,R&&me){if(oe.length>0)Ae++;let ie=tt(_e[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Ae,Ze,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(he){if(R){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,_e[ie].width,_e[ie].height,ze,be,_e[ie].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ze,_e[ie].width,_e[ie].height,0,ze,be,_e[ie].data);for(let Re=0;Re<oe.length;Re++){let dt=oe[Re].image[ie].image;if(R){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re+1,0,0,dt.width,dt.height,ze,be,dt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re+1,Ze,dt.width,dt.height,0,ze,be,dt.data)}}else{if(R){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ze,be,_e[ie])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ze,ze,be,_e[ie]);for(let Re=0;Re<oe.length;Re++){let He=oe[Re];if(R){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re+1,0,0,ze,be,He.image[ie])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re+1,Ze,ze,be,He.image[ie])}}}if(f(g))p(e.TEXTURE_CUBE_MAP);if(J.__version=se.version,g.onUpdate)g.onUpdate(g)}T.__version=g.version}function ae(T,g,N,te,se,J){let Te=r.convert(N.format,N.colorSpace),ce=r.convert(N.type),Ie=x(N.internalFormat,Te,ce,N.colorSpace),Oe=i.get(g),he=i.get(N);if(he.__renderTarget=g,!Oe.__hasExternalTextures){let _e=Math.max(1,g.width>>J),Pe=Math.max(1,g.height>>J);if(se===e.TEXTURE_3D||se===e.TEXTURE_2D_ARRAY)n.texImage3D(se,J,Ie,_e,Pe,g.depth,0,Te,ce,null);else n.texImage2D(se,J,Ie,_e,Pe,0,Te,ce,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,T),ne(g))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,te,se,he.__webglTexture,0,q(g));else if(se===e.TEXTURE_2D||se>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,te,se,he.__webglTexture,J);n.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(T,g,N){if(e.bindRenderbuffer(e.RENDERBUFFER,T),g.depthBuffer){let te=g.depthTexture,se=te&&te.isDepthTexture?te.type:null,J=w(g.stencilBuffer,se),Te=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ce=q(g);if(ne(g))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ce,J,g.width,g.height);else if(N)e.renderbufferStorageMultisample(e.RENDERBUFFER,ce,J,g.width,g.height);else e.renderbufferStorage(e.RENDERBUFFER,J,g.width,g.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,Te,e.RENDERBUFFER,T)}else{let te=g.textures;for(let se=0;se<te.length;se++){let J=te[se],Te=r.convert(J.format,J.colorSpace),ce=r.convert(J.type),Ie=x(J.internalFormat,Te,ce,J.colorSpace),Oe=q(g);if(N&&ne(g)===!1)e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe,Ie,g.width,g.height);else if(ne(g))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe,Ie,g.width,g.height);else e.renderbufferStorage(e.RENDERBUFFER,Ie,g.width,g.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Se(T,g){if(g&&g.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,T),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=i.get(g.depthTexture);if(te.__renderTarget=g,!te.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0;Z(g.depthTexture,0);let se=te.__webglTexture,J=q(g);if(g.depthTexture.format===zr)if(ne(g))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,se,0,J);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,se,0);else if(g.depthTexture.format===Cs)if(ne(g))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,se,0,J);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,se,0);else throw Error("Unknown depthTexture format")}function ye(T){let g=i.get(T),N=T.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==T.depthTexture){let te=T.depthTexture;if(g.__depthDisposeCallback)g.__depthDisposeCallback();if(te){let se=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,te.removeEventListener("dispose",se)};te.addEventListener("dispose",se),g.__depthDisposeCallback=se}g.__boundDepthTexture=te}if(T.depthTexture&&!g.__autoAllocateDepthBuffer){if(N)throw Error("target.depthTexture not supported in Cube render targets");let te=T.texture.mipmaps;if(te&&te.length>0)Se(g.__webglFramebuffer[0],T);else Se(g.__webglFramebuffer,T)}else if(N){g.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[te]),g.__webglDepthbuffer[te]===void 0)g.__webglDepthbuffer[te]=e.createRenderbuffer(),ve(g.__webglDepthbuffer[te],T,!1);else{let se=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,J=g.__webglDepthbuffer[te];e.bindRenderbuffer(e.RENDERBUFFER,J),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,J)}}else{let te=T.texture.mipmaps;if(te&&te.length>0)n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer);if(g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=e.createRenderbuffer(),ve(g.__webglDepthbuffer,T,!1);else{let se=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,J=g.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,J),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,J)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function M(T,g,N){let te=i.get(T);if(g!==void 0)ae(te.__webglFramebuffer,T,T.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(N!==void 0)ye(T)}function pe(T){let g=T.texture,N=i.get(T),te=i.get(g);T.addEventListener("dispose",C);let se=T.textures,J=T.isWebGLCubeRenderTarget===!0,Te=se.length>1;if(!Te){if(te.__webglTexture===void 0)te.__webglTexture=e.createTexture();te.__version=g.version,a.memory.textures++}if(J){N.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(g.mipmaps&&g.mipmaps.length>0){N.__webglFramebuffer[ce]=[];for(let Ie=0;Ie<g.mipmaps.length;Ie++)N.__webglFramebuffer[ce][Ie]=e.createFramebuffer()}else N.__webglFramebuffer[ce]=e.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){N.__webglFramebuffer=[];for(let ce=0;ce<g.mipmaps.length;ce++)N.__webglFramebuffer[ce]=e.createFramebuffer()}else N.__webglFramebuffer=e.createFramebuffer();if(Te)for(let ce=0,Ie=se.length;ce<Ie;ce++){let Oe=i.get(se[ce]);if(Oe.__webglTexture===void 0)Oe.__webglTexture=e.createTexture(),a.memory.textures++}if(T.samples>0&&ne(T)===!1){N.__webglMultisampledFramebuffer=e.createFramebuffer(),N.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let ce=0;ce<se.length;ce++){let Ie=se[ce];N.__webglColorRenderbuffer[ce]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,N.__webglColorRenderbuffer[ce]);let Oe=r.convert(Ie.format,Ie.colorSpace),he=r.convert(Ie.type),_e=x(Ie.internalFormat,Oe,he,Ie.colorSpace,T.isXRRenderTarget===!0),Pe=q(T);e.renderbufferStorageMultisample(e.RENDERBUFFER,Pe,_e,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.RENDERBUFFER,N.__webglColorRenderbuffer[ce])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),T.depthBuffer)N.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(N.__webglDepthRenderbuffer,T,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(J){n.bindTexture(e.TEXTURE_CUBE_MAP,te.__webglTexture),re(e.TEXTURE_CUBE_MAP,g);for(let ce=0;ce<6;ce++)if(g.mipmaps&&g.mipmaps.length>0)for(let Ie=0;Ie<g.mipmaps.length;Ie++)ae(N.__webglFramebuffer[ce][Ie],T,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ie);else ae(N.__webglFramebuffer[ce],T,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);if(f(g))p(e.TEXTURE_CUBE_MAP);n.unbindTexture()}else if(Te){for(let ce=0,Ie=se.length;ce<Ie;ce++){let Oe=se[ce],he=i.get(Oe),_e=e.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)_e=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(_e,he.__webglTexture),re(_e,Oe),ae(N.__webglFramebuffer,T,Oe,e.COLOR_ATTACHMENT0+ce,_e,0),f(Oe))p(_e)}n.unbindTexture()}else{let ce=e.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)ce=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(ce,te.__webglTexture),re(ce,g),g.mipmaps&&g.mipmaps.length>0)for(let Ie=0;Ie<g.mipmaps.length;Ie++)ae(N.__webglFramebuffer[Ie],T,g,e.COLOR_ATTACHMENT0,ce,Ie);else ae(N.__webglFramebuffer,T,g,e.COLOR_ATTACHMENT0,ce,0);if(f(g))p(ce);n.unbindTexture()}if(T.depthBuffer)ye(T)}function Me(T){let g=T.textures;for(let N=0,te=g.length;N<te;N++){let se=g[N];if(f(se)){let J=E(T),Te=i.get(se).__webglTexture;n.bindTexture(J,Te),p(J),n.unbindTexture()}}}let Ce=[],we=[];function We(T){if(T.samples>0){if(ne(T)===!1){let{textures:g,width:N,height:te}=T,se=e.COLOR_BUFFER_BIT,J=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Te=i.get(T),ce=g.length>1;if(ce)for(let Oe=0;Oe<g.length;Oe++)n.bindFramebuffer(e.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Te.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let Ie=T.texture.mipmaps;if(Ie&&Ie.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Oe=0;Oe<g.length;Oe++){if(T.resolveDepthBuffer){if(T.depthBuffer)se|=e.DEPTH_BUFFER_BIT;if(T.stencilBuffer&&T.resolveStencilBuffer)se|=e.STENCIL_BUFFER_BIT}if(ce){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Te.__webglColorRenderbuffer[Oe]);let he=i.get(g[Oe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,he,0)}if(e.blitFramebuffer(0,0,N,te,0,0,N,te,se,e.NEAREST),l===!0){if(Ce.length=0,we.length=0,Ce.push(e.COLOR_ATTACHMENT0+Oe),T.depthBuffer&&T.resolveDepthBuffer===!1)Ce.push(J),we.push(J),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,we);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ce)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ce)for(let Oe=0;Oe<g.length;Oe++){n.bindFramebuffer(e.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.RENDERBUFFER,Te.__webglColorRenderbuffer[Oe]);let he=i.get(g[Oe]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Te.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.TEXTURE_2D,he,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let g=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[g])}}}function q(T){return Math.min(s.maxSamples,T.samples)}function ne(T){let g=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Ue(T){let g=a.render.frame;if(c.get(T)!==g)c.set(T,g),T.update()}function Xe(T,g){let{colorSpace:N,format:te,type:se}=T;if(T.isCompressedTexture===!0||T.isVideoTexture===!0)return g;if(N!==Ps&&N!==pi)if($e.getTransfer(N)===ft){if(te!==an||se!==ni)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",N);return g}function tt(T){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement)h.width=T.naturalWidth||T.width,h.height=T.naturalHeight||T.height;else if(typeof VideoFrame<"u"&&T instanceof VideoFrame)h.width=T.displayWidth,h.height=T.displayHeight;else h.width=T.width,h.height=T.height;return h}this.allocateTextureUnit=V,this.resetTextureUnits=F,this.setTexture2D=Z,this.setTexture2DArray=W,this.setTexture3D=Q,this.setTextureCube=H,this.rebindTextures=M,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=ne}function Uv(e,t){function n(i,s=pi){let r,a=$e.getTransfer(s);if(i===ni)return e.UNSIGNED_BYTE;if(i===Ja)return e.UNSIGNED_SHORT_4_4_4_4;if(i===$a)return e.UNSIGNED_SHORT_5_5_5_1;if(i===dc)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===uc)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===hc)return e.BYTE;if(i===cc)return e.SHORT;if(i===ks)return e.UNSIGNED_SHORT;if(i===Ka)return e.INT;if(i===es)return e.UNSIGNED_INT;if(i===Cn)return e.FLOAT;if(i===Rs)return e.HALF_FLOAT;if(i===fc)return e.ALPHA;if(i===pc)return e.RGB;if(i===an)return e.RGBA;if(i===zr)return e.DEPTH_COMPONENT;if(i===Cs)return e.DEPTH_STENCIL;if(i===mc)return e.RED;if(i===Qa)return e.RED_INTEGER;if(i===gc)return e.RG;if(i===eo)return e.RG_INTEGER;if(i===to)return e.RGBA_INTEGER;if(i===Dr||i===Lr||i===Ur||i===Nr)if(a===ft)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===no||i===io||i===so||i===ro)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===no)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===io)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===so)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ro)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ao||i===oo||i===lo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ao||i===oo)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===lo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ho||i===co||i===uo||i===fo||i===po||i===mo||i===go||i===vo||i===_o||i===yo||i===bo||i===xo||i===So||i===wo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ho)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===co)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===po)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===mo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===go)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_o)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===So)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mo||i===To||i===Eo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Mo)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===To)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Eo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ao||i===ko||i===Ro||i===Co)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ao)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Co)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===ts)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var Nv=`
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

}`;class ud{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Xr(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new un({vertexShader:Nv,fragmentShader:Fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new vi(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fd extends Hn{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,h=null,c=null,d=null,u=null,m=null,v=typeof XRWebGLBinding<"u",_=new ud,f={},p=t.getContextAttributes(),E=null,x=null,w=[],I=[],k=new Ge,C=null,O=new Ht;O.viewport=new bt;let S=new Ht;S.viewport=new bt;let b=[O,S],A=new nl,F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let U=w[G];if(U===void 0)U=new Ns,w[G]=U;return U.getTargetRaySpace()},this.getControllerGrip=function(G){let U=w[G];if(U===void 0)U=new Ns,w[G]=U;return U.getGripSpace()},this.getHand=function(G){let U=w[G];if(U===void 0)U=new Ns,w[G]=U;return U.getHandSpace()};function B(G){let U=I.indexOf(G.inputSource);if(U===-1)return;let K=w[U];if(K!==void 0)K.update(G.inputSource,G.frame,l||r),K.dispatchEvent({type:G.type,data:G.inputSource})}function Z(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",Z),i.removeEventListener("inputsourceschange",W);for(let G=0;G<w.length;G++){let U=I[G];if(U===null)continue;I[G]=null,w[G].disconnect(U)}F=null,V=null,_.reset();for(let G in f)delete f[G];e.setRenderTarget(E),u=null,d=null,c=null,i=null,x=null,xe.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(k.width,k.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){if(s=G,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){if(a=G,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(c===null&&v)c=new XRWebGLBinding(i,t);return c},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(E=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",Z),i.addEventListener("inputsourceschange",W),p.xrCompatible!==!0)await t.makeXRCompatible();if(C=e.getPixelRatio(),e.getSize(k),!(v&&("createProjectionLayer"in XRWebGLBinding.prototype))){let K={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,K),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new Gn(u.framebufferWidth,u.framebufferHeight,{format:an,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let K=null,ae=null,ve=null;if(p.depth)ve=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=p.stencil?Cs:zr,ae=p.stencil?ts:es;let Se={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};c=this.getBinding(),d=c.createProjectionLayer(Se),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Gn(d.textureWidth,d.textureHeight,{format:an,type:ni,depthTexture:new jr(d.textureWidth,d.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),xe.setContext(i),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(G){for(let U=0;U<G.removed.length;U++){let K=G.removed[U],ae=I.indexOf(K);if(ae>=0)I[ae]=null,w[ae].disconnect(K)}for(let U=0;U<G.added.length;U++){let K=G.added[U],ae=I.indexOf(K);if(ae===-1){for(let Se=0;Se<w.length;Se++)if(Se>=I.length){I.push(K),ae=Se;break}else if(I[Se]===null){I[Se]=K,ae=Se;break}if(ae===-1)break}let ve=w[ae];if(ve)ve.connect(K)}}let Q=new P,H=new P;function z(G,U,K){Q.setFromMatrixPosition(U.matrixWorld),H.setFromMatrixPosition(K.matrixWorld);let ae=Q.distanceTo(H),ve=U.projectionMatrix.elements,Se=K.projectionMatrix.elements,ye=ve[14]/(ve[10]-1),M=ve[14]/(ve[10]+1),pe=(ve[9]+1)/ve[5],Me=(ve[9]-1)/ve[5],Ce=(ve[8]-1)/ve[0],we=(Se[8]+1)/Se[0],We=ye*Ce,q=ye*we,ne=ae/(-Ce+we),Ue=ne*-Ce;if(U.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Ue),G.translateZ(ne),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),ve[10]===-1)G.projectionMatrix.copy(U.projectionMatrix),G.projectionMatrixInverse.copy(U.projectionMatrixInverse);else{let Xe=ye+ne,tt=M+ne,T=We-Ue,g=q+(ae-Ue),N=pe*M/tt*Xe,te=Me*M/tt*Xe;G.projectionMatrix.makePerspective(T,g,N,te,Xe,tt),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function Y(G,U){if(U===null)G.matrixWorld.copy(G.matrix);else G.matrixWorld.multiplyMatrices(U.matrixWorld,G.matrix);G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;let{near:U,far:K}=G;if(_.texture!==null){if(_.depthNear>0)U=_.depthNear;if(_.depthFar>0)K=_.depthFar}if(A.near=S.near=O.near=U,A.far=S.far=O.far=K,F!==A.near||V!==A.far)i.updateRenderState({depthNear:A.near,depthFar:A.far}),F=A.near,V=A.far;A.layers.mask=G.layers.mask|6,O.layers.mask=A.layers.mask&3,S.layers.mask=A.layers.mask&5;let ae=G.parent,ve=A.cameras;Y(A,ae);for(let Se=0;Se<ve.length;Se++)Y(ve[Se],ae);if(ve.length===2)z(A,O,S);else A.projectionMatrix.copy(O.projectionMatrix);ee(G,A,ae)};function ee(G,U,K){if(K===null)G.matrix.copy(U.matrixWorld);else G.matrix.copy(K.matrixWorld),G.matrix.invert(),G.matrix.multiply(U.matrixWorld);if(G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(U.projectionMatrix),G.projectionMatrixInverse.copy(U.projectionMatrixInverse),G.isPerspectiveCamera)G.fov=Wi*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1}this.getCamera=function(){return A},this.getFoveation=function(){if(d===null&&u===null)return;return o},this.setFoveation=function(G){if(o=G,d!==null)d.fixedFoveation=G;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=G},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)},this.getCameraTexture=function(G){return f[G]};let re=null;function ue(G,U){if(h=U.getViewerPose(l||r),m=U,h!==null){let K=h.views;if(u!==null)e.setRenderTargetFramebuffer(x,u.framebuffer),e.setRenderTarget(x);let ae=!1;if(K.length!==A.cameras.length)A.cameras.length=0,ae=!0;for(let M=0;M<K.length;M++){let pe=K[M],Me=null;if(u!==null)Me=u.getViewport(pe);else{let we=c.getViewSubImage(d,pe);if(Me=we.viewport,M===0)e.setRenderTargetTextures(x,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(x)}let Ce=b[M];if(Ce===void 0)Ce=new Ht,Ce.layers.enable(M),Ce.viewport=new bt,b[M]=Ce;if(Ce.matrix.fromArray(pe.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(pe.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(Me.x,Me.y,Me.width,Me.height),M===0)A.matrix.copy(Ce.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale);if(ae===!0)A.cameras.push(Ce)}let ve=i.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){c=n.getBinding();let M=c.getDepthInformation(K[0]);if(M&&M.isValid&&M.texture)_.init(M,i.renderState)}if(ve&&ve.includes("camera-access")&&v){e.state.unbindTexture(),c=n.getBinding();for(let M=0;M<K.length;M++){let pe=K[M].camera;if(pe){let Me=f[pe];if(!Me)Me=new Xr,f[pe]=Me;let Ce=c.getCameraImage(pe);Me.sourceTexture=Ce}}}}for(let K=0;K<w.length;K++){let ae=I[K],ve=w[K];if(ae!==null&&ve!==void 0)ve.update(ae,U,l||r)}if(re)re(G,U);if(U.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:U});m=null}let xe=new nd;xe.setAnimationLoop(ue),this.setAnimationLoop=function(G){re=G},this.dispose=function(){}}}var xi=new bn,Ov=new ot;function Bv(e,t){function n(f,p){if(f.matrixAutoUpdate===!0)f.updateMatrix();p.value.copy(f.matrix)}function i(f,p){if(p.color.getRGB(f.fogColor.value,Bo(e)),p.isFog)f.fogNear.value=p.near,f.fogFar.value=p.far;else if(p.isFogExp2)f.fogDensity.value=p.density}function s(f,p,E,x,w){if(p.isMeshBasicMaterial)r(f,p);else if(p.isMeshLambertMaterial)r(f,p);else if(p.isMeshToonMaterial)r(f,p),d(f,p);else if(p.isMeshPhongMaterial)r(f,p),c(f,p);else if(p.isMeshStandardMaterial){if(r(f,p),u(f,p),p.isMeshPhysicalMaterial)m(f,p,w)}else if(p.isMeshMatcapMaterial)r(f,p),v(f,p);else if(p.isMeshDepthMaterial)r(f,p);else if(p.isMeshDistanceMaterial)r(f,p),_(f,p);else if(p.isMeshNormalMaterial)r(f,p);else if(p.isLineBasicMaterial){if(a(f,p),p.isLineDashedMaterial)o(f,p)}else if(p.isPointsMaterial)l(f,p,E,x);else if(p.isSpriteMaterial)h(f,p);else if(p.isShadowMaterial)f.color.value.copy(p.color),f.opacity.value=p.opacity;else if(p.isShaderMaterial)p.uniformsNeedUpdate=!1}function r(f,p){if(f.opacity.value=p.opacity,p.color)f.diffuse.value.copy(p.color);if(p.emissive)f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity);if(p.map)f.map.value=p.map,n(p.map,f.mapTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.bumpMap){if(f.bumpMap.value=p.bumpMap,n(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===rn)f.bumpScale.value*=-1}if(p.normalMap){if(f.normalMap.value=p.normalMap,n(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===rn)f.normalScale.value.negate()}if(p.displacementMap)f.displacementMap.value=p.displacementMap,n(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias;if(p.emissiveMap)f.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,f.emissiveMapTransform);if(p.specularMap)f.specularMap.value=p.specularMap,n(p.specularMap,f.specularMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest;let E=t.get(p),{envMap:x,envMapRotation:w}=E;if(x){if(f.envMap.value=x,xi.copy(w),xi.x*=-1,xi.y*=-1,xi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1)xi.y*=-1,xi.z*=-1;f.envMapRotation.value.setFromMatrix4(Ov.makeRotationFromEuler(xi)),f.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio}if(p.lightMap)f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,f.lightMapTransform);if(p.aoMap)f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,f.aoMapTransform)}function a(f,p){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map)f.map.value=p.map,n(p.map,f.mapTransform)}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,E,x){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*E,f.scale.value=x*0.5,p.map)f.map.value=p.map,n(p.map,f.uvTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest}function h(f,p){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map)f.map.value=p.map,n(p.map,f.mapTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest}function c(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,0.0001)}function d(f,p){if(p.gradientMap)f.gradientMap.value=p.gradientMap}function u(f,p){if(f.metalness.value=p.metalness,p.metalnessMap)f.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,f.metalnessMapTransform);if(f.roughness.value=p.roughness,p.roughnessMap)f.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,f.roughnessMapTransform);if(p.envMap)f.envMapIntensity.value=p.envMapIntensity}function m(f,p,E){if(f.ior.value=p.ior,p.sheen>0){if(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap)f.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,f.sheenColorMapTransform);if(p.sheenRoughnessMap)f.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,f.sheenRoughnessMapTransform)}if(p.clearcoat>0){if(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap)f.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,f.clearcoatMapTransform);if(p.clearcoatRoughnessMap)f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform);if(p.clearcoatNormalMap){if(f.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn)f.clearcoatNormalScale.value.negate()}}if(p.dispersion>0)f.dispersion.value=p.dispersion;if(p.iridescence>0){if(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap)f.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,f.iridescenceMapTransform);if(p.iridescenceThicknessMap)f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform)}if(p.transmission>0){if(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=E.texture,f.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap)f.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,f.transmissionMapTransform);if(f.thickness.value=p.thickness,p.thicknessMap)f.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,f.thicknessMapTransform);f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)}if(p.anisotropy>0){if(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap)f.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,f.anisotropyMapTransform)}if(f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap)f.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,f.specularColorMapTransform);if(p.specularIntensityMap)f.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,f.specularIntensityMapTransform)}function v(f,p){if(p.matcap)f.matcap.value=p.matcap}function _(f,p){let E=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(E.matrixWorld),f.nearDistance.value=E.shadow.camera.near,f.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Hv(e,t,n,i){let s={},r={},a=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,x){let w=x.program;i.uniformBlockBinding(E,w)}function h(E,x){let w=s[E.id];if(w===void 0)v(E),w=c(E),s[E.id]=w,E.addEventListener("dispose",f);let I=x.program;i.updateUBOMapping(E,I);let k=t.render.frame;if(r[E.id]!==k)u(E),r[E.id]=k}function c(E){let x=d();E.__bindingPointIndex=x;let w=e.createBuffer(),{__size:I,usage:k}=E;return e.bindBuffer(e.UNIFORM_BUFFER,w),e.bufferData(e.UNIFORM_BUFFER,I,k),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,x,w),w}function d(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(E){let x=s[E.id],{uniforms:w,__cache:I}=E;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let k=0,C=w.length;k<C;k++){let O=Array.isArray(w[k])?w[k]:[w[k]];for(let S=0,b=O.length;S<b;S++){let A=O[S];if(m(A,k,S,I)===!0){let F=A.__offset,V=Array.isArray(A.value)?A.value:[A.value],B=0;for(let Z=0;Z<V.length;Z++){let W=V[Z],Q=_(W);if(typeof W==="number"||typeof W==="boolean")A.__data[0]=W,e.bufferSubData(e.UNIFORM_BUFFER,F+B,A.__data);else if(W.isMatrix3)A.__data[0]=W.elements[0],A.__data[1]=W.elements[1],A.__data[2]=W.elements[2],A.__data[3]=0,A.__data[4]=W.elements[3],A.__data[5]=W.elements[4],A.__data[6]=W.elements[5],A.__data[7]=0,A.__data[8]=W.elements[6],A.__data[9]=W.elements[7],A.__data[10]=W.elements[8],A.__data[11]=0;else W.toArray(A.__data,B),B+=Q.storage/Float32Array.BYTES_PER_ELEMENT}e.bufferSubData(e.UNIFORM_BUFFER,F,A.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(E,x,w,I){let k=E.value,C=x+"_"+w;if(I[C]===void 0){if(typeof k==="number"||typeof k==="boolean")I[C]=k;else I[C]=k.clone();return!0}else{let O=I[C];if(typeof k==="number"||typeof k==="boolean"){if(O!==k)return I[C]=k,!0}else if(O.equals(k)===!1)return O.copy(k),!0}return!1}function v(E){let x=E.uniforms,w=0,I=16;for(let C=0,O=x.length;C<O;C++){let S=Array.isArray(x[C])?x[C]:[x[C]];for(let b=0,A=S.length;b<A;b++){let F=S[b],V=Array.isArray(F.value)?F.value:[F.value];for(let B=0,Z=V.length;B<Z;B++){let W=V[B],Q=_(W),H=w%I,z=H%Q.boundary,Y=H+z;if(w+=z,Y!==0&&I-Y<Q.storage)w+=I-Y;F.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=w,w+=Q.storage}}}let k=w%I;if(k>0)w+=I-k;return E.__size=w,E.__cache={},this}function _(E){let x={boundary:0,storage:0};if(typeof E==="number"||typeof E==="boolean")x.boundary=4,x.storage=4;else if(E.isVector2)x.boundary=8,x.storage=8;else if(E.isVector3||E.isColor)x.boundary=16,x.storage=12;else if(E.isVector4)x.boundary=16,x.storage=16;else if(E.isMatrix3)x.boundary=48,x.storage=48;else if(E.isMatrix4)x.boundary=64,x.storage=64;else if(E.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E);return x}function f(E){let x=E.target;x.removeEventListener("dispose",f);let w=a.indexOf(x.__bindingPointIndex);a.splice(w,1),e.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let E in s)e.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:l,update:h,dispose:p}}class pl{constructor(e={}){let{canvas:t=Ac(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;let m=new Uint32Array(4),v=new Int32Array(4),_=null,f=null,p=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,w=!1;this._outputColorSpace=Is;let I=0,k=0,C=null,O=-1,S=null,b=new bt,A=new bt,F=null,V=new Ye(0),B=0,{width:Z,height:W}=t,Q=1,H=null,z=null,Y=new bt(0,0,Z,W),ee=new bt(0,0,Z,W),re=!1,ue=new Wr,xe=!1,G=!1,U=new ot,K=new P,ae=new bt,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function ye(){return C===null?Q:1}let M=n;function pe(y,D){return t.getContext(y,D)}try{let y={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Rh}`);if(t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),M===null){if(M=pe("webgl2",y),M===null)if(pe("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Me,Ce,we,We,q,ne,Ue,Xe,tt,T,g,N,te,se,J,Te,ce,Ie,Oe,he,_e,Pe,ze,be;function Ze(){if(Me=new rg(M),Me.init(),Pe=new Uv(M,Me),Ce=new $m(M,Me,e,Pe),we=new Dv(M,Me),Ce.reversedDepthBuffer&&d)we.buffers.depth.setReversed(!0);We=new lg(M),q=new xv,ne=new Lv(M,Me,we,q,Ce,Pe,We),Ue=new eg(x),Xe=new sg(x),tt=new pf(M),ze=new Km(M,tt),T=new ag(M,tt,We,ze),g=new cg(M,T,tt,We),Oe=new hg(M,Ce,ne),Te=new Qm(q),N=new bv(x,Ue,Xe,Me,Ce,ze,Te),te=new Bv(x,q),se=new wv,J=new Rv(Me),Ie=new Ym(x,Ue,Xe,we,g,u,o),ce=new Pv(x,g,Ce),be=new Hv(M,We,Ce,we),he=new Jm(M,Me,We),_e=new og(M,Me,We),We.programs=N.programs,x.capabilities=Ce,x.extensions=Me,x.properties=q,x.renderLists=se,x.shadowMap=ce,x.state=we,x.info=We}Ze();let R=new fd(x,M);this.xr=R,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let y=Me.get("WEBGL_lose_context");if(y)y.loseContext()},this.forceContextRestore=function(){let y=Me.get("WEBGL_lose_context");if(y)y.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(y){if(y===void 0)return;Q=y,this.setSize(Z,W,!1)},this.getSize=function(y){return y.set(Z,W)},this.setSize=function(y,D,j=!0){if(R.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(Z=y,W=D,t.width=Math.floor(y*Q),t.height=Math.floor(D*Q),j===!0)t.style.width=y+"px",t.style.height=D+"px";this.setViewport(0,0,y,D)},this.getDrawingBufferSize=function(y){return y.set(Z*Q,W*Q).floor()},this.setDrawingBufferSize=function(y,D,j){Z=y,W=D,Q=j,t.width=Math.floor(y*j),t.height=Math.floor(D*j),this.setViewport(0,0,y,D)},this.getCurrentViewport=function(y){return y.copy(b)},this.getViewport=function(y){return y.copy(Y)},this.setViewport=function(y,D,j,X){if(y.isVector4)Y.set(y.x,y.y,y.z,y.w);else Y.set(y,D,j,X);we.viewport(b.copy(Y).multiplyScalar(Q).round())},this.getScissor=function(y){return y.copy(ee)},this.setScissor=function(y,D,j,X){if(y.isVector4)ee.set(y.x,y.y,y.z,y.w);else ee.set(y,D,j,X);we.scissor(A.copy(ee).multiplyScalar(Q).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(y){we.setScissorTest(re=y)},this.setOpaqueSort=function(y){H=y},this.setTransparentSort=function(y){z=y},this.getClearColor=function(y){return y.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(y=!0,D=!0,j=!0){let X=0;if(y){let L=!1;if(C!==null){let le=C.texture.format;L=le===to||le===eo||le===Qa}if(L){let le=C.texture.type,ge=le===ni||le===es||le===ks||le===ts||le===Ja||le===$a,ke=Ie.getClearColor(),Ee=Ie.getClearAlpha(),{r:Fe,g:Be,b:De}=ke;if(ge)m[0]=Fe,m[1]=Be,m[2]=De,m[3]=Ee,M.clearBufferuiv(M.COLOR,0,m);else v[0]=Fe,v[1]=Be,v[2]=De,v[3]=Ee,M.clearBufferiv(M.COLOR,0,v)}else X|=M.COLOR_BUFFER_BIT}if(D)X|=M.DEPTH_BUFFER_BIT;if(j)X|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);M.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Ie.dispose(),se.dispose(),J.dispose(),q.dispose(),Ue.dispose(),Xe.dispose(),g.dispose(),ze.dispose(),be.dispose(),N.dispose(),R.dispose(),R.removeEventListener("sessionstart",En),R.removeEventListener("sessionend",An),oi.stop()};function me(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let y=We.autoReset,D=ce.enabled,j=ce.autoUpdate,X=ce.needsUpdate,L=ce.type;Ze(),We.autoReset=y,ce.enabled=D,ce.autoUpdate=j,ce.needsUpdate=X,ce.type=L}function Ae(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function oe(y){let D=y.target;D.removeEventListener("dispose",oe),ie(D)}function ie(y){Re(y),q.remove(y)}function Re(y){let D=q.get(y).programs;if(D!==void 0){if(D.forEach(function(j){N.releaseProgram(j)}),y.isShaderMaterial)N.releaseShaderCache(y)}}this.renderBufferDirect=function(y,D,j,X,L,le){if(D===null)D=ve;let ge=L.isMesh&&L.matrixWorld.determinant()<0,ke=pu(y,D,j,X,L);we.setMaterial(X,ge);let Ee=j.index,Fe=1;if(X.wireframe===!0){if(Ee=T.getWireframeAttribute(j),Ee===void 0)return;Fe=2}let Be=j.drawRange,De=j.attributes.position,Ke=Be.start*Fe,at=(Be.start+Be.count)*Fe;if(le!==null)Ke=Math.max(Ke,le.start*Fe),at=Math.min(at,(le.start+le.count)*Fe);if(Ee!==null)Ke=Math.max(Ke,0),at=Math.min(at,Ee.count);else if(De!==void 0&&De!==null)Ke=Math.max(Ke,0),at=Math.min(at,De.count);let yt=at-Ke;if(yt<0||yt===1/0)return;ze.setup(L,X,ke,j,Ee);let pt,ut=he;if(Ee!==null)pt=tt.get(Ee),ut=_e,ut.setIndex(pt);if(L.isMesh)if(X.wireframe===!0)we.setLineWidth(X.wireframeLinewidth*ye()),ut.setMode(M.LINES);else ut.setMode(M.TRIANGLES);else if(L.isLine){let Ne=X.linewidth;if(Ne===void 0)Ne=1;if(we.setLineWidth(Ne*ye()),L.isLineSegments)ut.setMode(M.LINES);else if(L.isLineLoop)ut.setMode(M.LINE_LOOP);else ut.setMode(M.LINE_STRIP)}else if(L.isPoints)ut.setMode(M.POINTS);else if(L.isSprite)ut.setMode(M.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)Xi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(!Me.get("WEBGL_multi_draw")){let{_multiDrawStarts:Ne,_multiDrawCounts:gt,_multiDrawCount:Qe}=L,en=Ee?tt.get(Ee).bytesPerElement:1,ki=q.get(X).currentProgram.getUniforms();for(let tn=0;tn<Qe;tn++)ki.setValue(M,"_gl_DrawID",tn),ut.render(Ne[tn]/en,gt[tn])}else ut.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else if(L.isInstancedMesh)ut.renderInstances(Ke,yt,L.count);else if(j.isInstancedBufferGeometry){let Ne=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,gt=Math.min(j.instanceCount,Ne);ut.renderInstances(Ke,yt,gt)}else ut.render(Ke,yt)};function He(y,D,j){if(y.transparent===!0&&y.side===Dt&&y.forceSinglePass===!1)y.side=rn,y.needsUpdate=!0,nr(y,D,j),y.side=ei,y.needsUpdate=!0,nr(y,D,j),y.side=Dt;else nr(y,D,j)}this.compile=function(y,D,j=null){if(j===null)j=y;if(f=J.get(j),f.init(D),E.push(f),j.traverseVisible(function(L){if(L.isLight&&L.layers.test(D.layers)){if(f.pushLight(L),L.castShadow)f.pushShadow(L)}}),y!==j)y.traverseVisible(function(L){if(L.isLight&&L.layers.test(D.layers)){if(f.pushLight(L),L.castShadow)f.pushShadow(L)}});f.setupLights();let X=new Set;return y.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let le=L.material;if(le)if(Array.isArray(le))for(let ge=0;ge<le.length;ge++){let ke=le[ge];He(ke,j,L),X.add(ke)}else He(le,j,L),X.add(le)}),f=E.pop(),X},this.compileAsync=function(y,D,j=null){let X=this.compile(y,D,j);return new Promise((L)=>{function le(){if(X.forEach(function(ge){if(q.get(ge).currentProgram.isReady())X.delete(ge)}),X.size===0){L(y);return}setTimeout(le,10)}if(Me.get("KHR_parallel_shader_compile")!==null)le();else setTimeout(le,10)})};let dt=null;function rt(y){if(dt)dt(y)}function En(){oi.stop()}function An(){oi.start()}let oi=new nd;if(oi.setAnimationLoop(rt),typeof self<"u")oi.setContext(self);this.setAnimationLoop=function(y){dt=y,R.setAnimationLoop(y),y===null?oi.stop():oi.start()},R.addEventListener("sessionstart",En),R.addEventListener("sessionend",An),this.render=function(y,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(y.matrixWorldAutoUpdate===!0)y.updateMatrixWorld();if(D.parent===null&&D.matrixWorldAutoUpdate===!0)D.updateMatrixWorld();if(R.enabled===!0&&R.isPresenting===!0){if(R.cameraAutoUpdate===!0)R.updateCamera(D);D=R.getCamera()}if(y.isScene===!0)y.onBeforeRender(x,y,D,C);if(f=J.get(y,E.length),f.init(D),E.push(f),U.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),ue.setFromProjectionMatrix(U,Do,D.reversedDepth),G=this.localClippingEnabled,xe=Te.init(this.clippingPlanes,G),_=se.get(y,p.length),_.init(),p.push(_),R.enabled===!0&&R.isPresenting===!0){let le=x.xr.getDepthSensingMesh();if(le!==null)xa(le,D,-1/0,x.sortObjects)}if(xa(y,D,0,x.sortObjects),_.finish(),x.sortObjects===!0)_.sort(H,z);if(Se=R.enabled===!1||R.isPresenting===!1||R.hasDepthSensing()===!1,Se)Ie.addToRenderList(_,y);if(this.info.render.frame++,xe===!0)Te.beginShadows();let j=f.state.shadowsArray;if(ce.render(j,y,D),xe===!0)Te.endShadows();if(this.info.autoReset===!0)this.info.reset();let X=_.opaque,L=_.transmissive;if(f.setupLights(),D.isArrayCamera){let le=D.cameras;if(L.length>0)for(let ge=0,ke=le.length;ge<ke;ge++){let Ee=le[ge];rh(X,L,y,Ee)}if(Se)Ie.render(y);for(let ge=0,ke=le.length;ge<ke;ge++){let Ee=le[ge];sh(_,y,Ee,Ee.viewport)}}else{if(L.length>0)rh(X,L,y,D);if(Se)Ie.render(y);sh(_,y,D)}if(C!==null&&k===0)ne.updateMultisampleRenderTarget(C),ne.updateRenderTargetMipmap(C);if(y.isScene===!0)y.onAfterRender(x,y,D);if(ze.resetDefaultState(),O=-1,S=null,E.pop(),E.length>0){if(f=E[E.length-1],xe===!0)Te.setGlobalState(x.clippingPlanes,f.state.camera)}else f=null;if(p.pop(),p.length>0)_=p[p.length-1];else _=null};function xa(y,D,j,X){if(y.visible===!1)return;if(y.layers.test(D.layers)){if(y.isGroup)j=y.renderOrder;else if(y.isLOD){if(y.autoUpdate===!0)y.update(D)}else if(y.isLight){if(f.pushLight(y),y.castShadow)f.pushShadow(y)}else if(y.isSprite){if(!y.frustumCulled||ue.intersectsSprite(y)){if(X)ae.setFromMatrixPosition(y.matrixWorld).applyMatrix4(U);let ge=g.update(y),ke=y.material;if(ke.visible)_.push(y,ge,ke,j,ae.z,null)}}else if(y.isMesh||y.isLine||y.isPoints){if(!y.frustumCulled||ue.intersectsObject(y)){let ge=g.update(y),ke=y.material;if(X){if(y.boundingSphere!==void 0){if(y.boundingSphere===null)y.computeBoundingSphere();ae.copy(y.boundingSphere.center)}else{if(ge.boundingSphere===null)ge.computeBoundingSphere();ae.copy(ge.boundingSphere.center)}ae.applyMatrix4(y.matrixWorld).applyMatrix4(U)}if(Array.isArray(ke)){let Ee=ge.groups;for(let Fe=0,Be=Ee.length;Fe<Be;Fe++){let De=Ee[Fe],Ke=ke[De.materialIndex];if(Ke&&Ke.visible)_.push(y,ge,Ke,j,ae.z,De)}}else if(ke.visible)_.push(y,ge,ke,j,ae.z,null)}}}let le=y.children;for(let ge=0,ke=le.length;ge<ke;ge++)xa(le[ge],D,j,X)}function sh(y,D,j,X){let{opaque:L,transmissive:le,transparent:ge}=y;if(f.setupLightsView(j),xe===!0)Te.setGlobalState(x.clippingPlanes,j);if(X)we.viewport(b.copy(X));if(L.length>0)tr(L,D,j);if(le.length>0)tr(le,D,j);if(ge.length>0)tr(ge,D,j);we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function rh(y,D,j,X){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(f.state.transmissionRenderTarget[X.id]===void 0)f.state.transmissionRenderTarget[X.id]=new Gn(1,1,{generateMipmaps:!0,type:Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float")?Rs:ni,minFilter:Qi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace});let le=f.state.transmissionRenderTarget[X.id],ge=X.viewport||b;le.setSize(ge.z*x.transmissionResolutionScale,ge.w*x.transmissionResolutionScale);let ke=x.getRenderTarget(),Ee=x.getActiveCubeFace(),Fe=x.getActiveMipmapLevel();if(x.setRenderTarget(le),x.getClearColor(V),B=x.getClearAlpha(),B<1)x.setClearColor(16777215,0.5);if(x.clear(),Se)Ie.render(j);let Be=x.toneMapping;x.toneMapping=xn;let De=X.viewport;if(X.viewport!==void 0)X.viewport=void 0;if(f.setupLightsView(X),xe===!0)Te.setGlobalState(x.clippingPlanes,X);if(tr(y,j,X),ne.updateMultisampleRenderTarget(le),ne.updateRenderTargetMipmap(le),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let at=0,yt=D.length;at<yt;at++){let pt=D[at],{object:ut,geometry:Ne,material:gt,group:Qe}=pt;if(gt.side===Dt&&ut.layers.test(X.layers)){let en=gt.side;gt.side=rn,gt.needsUpdate=!0,ah(ut,j,X,Ne,gt,Qe),gt.side=en,gt.needsUpdate=!0,Ke=!0}}if(Ke===!0)ne.updateMultisampleRenderTarget(le),ne.updateRenderTargetMipmap(le)}if(x.setRenderTarget(ke,Ee,Fe),x.setClearColor(V,B),De!==void 0)X.viewport=De;x.toneMapping=Be}function tr(y,D,j){let X=D.isScene===!0?D.overrideMaterial:null;for(let L=0,le=y.length;L<le;L++){let ge=y[L],{object:ke,geometry:Ee,group:Fe,material:Be}=ge;if(Be.allowOverride===!0&&X!==null)Be=X;if(ke.layers.test(j.layers))ah(ke,D,j,Ee,Be,Fe)}}function ah(y,D,j,X,L,le){if(y.onBeforeRender(x,D,j,X,L,le),y.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),L.onBeforeRender(x,D,j,X,y,le),L.transparent===!0&&L.side===Dt&&L.forceSinglePass===!1)L.side=rn,L.needsUpdate=!0,x.renderBufferDirect(j,D,X,L,y,le),L.side=ei,L.needsUpdate=!0,x.renderBufferDirect(j,D,X,L,y,le),L.side=Dt;else x.renderBufferDirect(j,D,X,L,y,le);y.onAfterRender(x,D,j,X,L,le)}function nr(y,D,j){if(D.isScene!==!0)D=ve;let X=q.get(y),L=f.state.lights,le=f.state.shadowsArray,ge=L.state.version,ke=N.getParameters(y,L.state,le,D,j),Ee=N.getProgramCacheKey(ke),Fe=X.programs;if(X.environment=y.isMeshStandardMaterial?D.environment:null,X.fog=D.fog,X.envMap=(y.isMeshStandardMaterial?Xe:Ue).get(y.envMap||X.environment),X.envMapRotation=X.environment!==null&&y.envMap===null?D.environmentRotation:y.envMapRotation,Fe===void 0)y.addEventListener("dispose",oe),Fe=new Map,X.programs=Fe;let Be=Fe.get(Ee);if(Be!==void 0){if(X.currentProgram===Be&&X.lightsStateVersion===ge)return lh(y,ke),Be}else ke.uniforms=N.getUniforms(y),y.onBeforeCompile(ke,x),Be=N.acquireProgram(ke,Ee),Fe.set(Ee,Be),X.uniforms=ke.uniforms;let De=X.uniforms;if(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)De.clippingPlanes=Te.uniform;if(lh(y,ke),X.needsLights=gu(y),X.lightsStateVersion=ge,X.needsLights)De.ambientLightColor.value=L.state.ambient,De.lightProbe.value=L.state.probe,De.directionalLights.value=L.state.directional,De.directionalLightShadows.value=L.state.directionalShadow,De.spotLights.value=L.state.spot,De.spotLightShadows.value=L.state.spotShadow,De.rectAreaLights.value=L.state.rectArea,De.ltc_1.value=L.state.rectAreaLTC1,De.ltc_2.value=L.state.rectAreaLTC2,De.pointLights.value=L.state.point,De.pointLightShadows.value=L.state.pointShadow,De.hemisphereLights.value=L.state.hemi,De.directionalShadowMap.value=L.state.directionalShadowMap,De.directionalShadowMatrix.value=L.state.directionalShadowMatrix,De.spotShadowMap.value=L.state.spotShadowMap,De.spotLightMatrix.value=L.state.spotLightMatrix,De.spotLightMap.value=L.state.spotLightMap,De.pointShadowMap.value=L.state.pointShadowMap,De.pointShadowMatrix.value=L.state.pointShadowMatrix;return X.currentProgram=Be,X.uniformsList=null,Be}function oh(y){if(y.uniformsList===null){let D=y.currentProgram.getUniforms();y.uniformsList=Vs.seqWithValue(D.seq,y.uniforms)}return y.uniformsList}function lh(y,D){let j=q.get(y);j.outputColorSpace=D.outputColorSpace,j.batching=D.batching,j.batchingColor=D.batchingColor,j.instancing=D.instancing,j.instancingColor=D.instancingColor,j.instancingMorph=D.instancingMorph,j.skinning=D.skinning,j.morphTargets=D.morphTargets,j.morphNormals=D.morphNormals,j.morphColors=D.morphColors,j.morphTargetsCount=D.morphTargetsCount,j.numClippingPlanes=D.numClippingPlanes,j.numIntersection=D.numClipIntersection,j.vertexAlphas=D.vertexAlphas,j.vertexTangents=D.vertexTangents,j.toneMapping=D.toneMapping}function pu(y,D,j,X,L){if(D.isScene!==!0)D=ve;ne.resetTextureUnits();let le=D.fog,ge=X.isMeshStandardMaterial?D.environment:null,ke=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ps,Ee=(X.isMeshStandardMaterial?Xe:Ue).get(X.envMap||ge),Fe=X.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Be=!!j.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),De=!!j.morphAttributes.position,Ke=!!j.morphAttributes.normal,at=!!j.morphAttributes.color,yt=xn;if(X.toneMapped){if(C===null||C.isXRRenderTarget===!0)yt=x.toneMapping}let pt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ut=pt!==void 0?pt.length:0,Ne=q.get(X),gt=f.state.lights;if(xe===!0){if(G===!0||y!==S){let Ot=y===S&&X.id===O;Te.setState(X,y,Ot)}}let Qe=!1;if(X.version===Ne.__version){if(Ne.needsLights&&Ne.lightsStateVersion!==gt.state.version)Qe=!0;else if(Ne.outputColorSpace!==ke)Qe=!0;else if(L.isBatchedMesh&&Ne.batching===!1)Qe=!0;else if(!L.isBatchedMesh&&Ne.batching===!0)Qe=!0;else if(L.isBatchedMesh&&Ne.batchingColor===!0&&L.colorTexture===null)Qe=!0;else if(L.isBatchedMesh&&Ne.batchingColor===!1&&L.colorTexture!==null)Qe=!0;else if(L.isInstancedMesh&&Ne.instancing===!1)Qe=!0;else if(!L.isInstancedMesh&&Ne.instancing===!0)Qe=!0;else if(L.isSkinnedMesh&&Ne.skinning===!1)Qe=!0;else if(!L.isSkinnedMesh&&Ne.skinning===!0)Qe=!0;else if(L.isInstancedMesh&&Ne.instancingColor===!0&&L.instanceColor===null)Qe=!0;else if(L.isInstancedMesh&&Ne.instancingColor===!1&&L.instanceColor!==null)Qe=!0;else if(L.isInstancedMesh&&Ne.instancingMorph===!0&&L.morphTexture===null)Qe=!0;else if(L.isInstancedMesh&&Ne.instancingMorph===!1&&L.morphTexture!==null)Qe=!0;else if(Ne.envMap!==Ee)Qe=!0;else if(X.fog===!0&&Ne.fog!==le)Qe=!0;else if(Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==Te.numPlanes||Ne.numIntersection!==Te.numIntersection))Qe=!0;else if(Ne.vertexAlphas!==Fe)Qe=!0;else if(Ne.vertexTangents!==Be)Qe=!0;else if(Ne.morphTargets!==De)Qe=!0;else if(Ne.morphNormals!==Ke)Qe=!0;else if(Ne.morphColors!==at)Qe=!0;else if(Ne.toneMapping!==yt)Qe=!0;else if(Ne.morphTargetsCount!==ut)Qe=!0}else Qe=!0,Ne.__version=X.version;let en=Ne.currentProgram;if(Qe===!0)en=nr(X,D,L);let ki=!1,tn=!1,vs=!1,vt=en.getUniforms(),on=Ne.uniforms;if(we.useProgram(en.program))ki=!0,tn=!0,vs=!0;if(X.id!==O)O=X.id,tn=!0;if(ki||S!==y){if(we.buffers.depth.getReversed()&&y.reversedDepth!==!0)y._reversedDepth=!0,y.updateProjectionMatrix();vt.setValue(M,"projectionMatrix",y.projectionMatrix),vt.setValue(M,"viewMatrix",y.matrixWorldInverse);let qt=vt.map.cameraPosition;if(qt!==void 0)qt.setValue(M,K.setFromMatrixPosition(y.matrixWorld));if(Ce.logarithmicDepthBuffer)vt.setValue(M,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2));if(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)vt.setValue(M,"isOrthographic",y.isOrthographicCamera===!0);if(S!==y)S=y,tn=!0,vs=!0}if(L.isSkinnedMesh){vt.setOptional(M,L,"bindMatrix"),vt.setOptional(M,L,"bindMatrixInverse");let Ot=L.skeleton;if(Ot){if(Ot.boneTexture===null)Ot.computeBoneTexture();vt.setValue(M,"boneTexture",Ot.boneTexture,ne)}}if(L.isBatchedMesh){if(vt.setOptional(M,L,"batchingTexture"),vt.setValue(M,"batchingTexture",L._matricesTexture,ne),vt.setOptional(M,L,"batchingIdTexture"),vt.setValue(M,"batchingIdTexture",L._indirectTexture,ne),vt.setOptional(M,L,"batchingColorTexture"),L._colorsTexture!==null)vt.setValue(M,"batchingColorTexture",L._colorsTexture,ne)}let ln=j.morphAttributes;if(ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)Oe.update(L,j,en);if(tn||Ne.receiveShadow!==L.receiveShadow)Ne.receiveShadow=L.receiveShadow,vt.setValue(M,"receiveShadow",L.receiveShadow);if(X.isMeshGouraudMaterial&&X.envMap!==null)on.envMap.value=Ee,on.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1;if(X.isMeshStandardMaterial&&X.envMap===null&&D.environment!==null)on.envMapIntensity.value=D.environmentIntensity;if(tn){if(vt.setValue(M,"toneMappingExposure",x.toneMappingExposure),Ne.needsLights)mu(on,vs);if(le&&X.fog===!0)te.refreshFogUniforms(on,le);te.refreshMaterialUniforms(on,X,Q,W,f.state.transmissionRenderTarget[y.id]),Vs.upload(M,oh(Ne),on,ne)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0)Vs.upload(M,oh(Ne),on,ne),X.uniformsNeedUpdate=!1;if(X.isSpriteMaterial)vt.setValue(M,"center",L.center);if(vt.setValue(M,"modelViewMatrix",L.modelViewMatrix),vt.setValue(M,"normalMatrix",L.normalMatrix),vt.setValue(M,"modelMatrix",L.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Ot=X.uniformsGroups;for(let qt=0,Sa=Ot.length;qt<Sa;qt++){let li=Ot[qt];be.update(li,en),be.bind(li,en)}}return en}function mu(y,D){y.ambientLightColor.needsUpdate=D,y.lightProbe.needsUpdate=D,y.directionalLights.needsUpdate=D,y.directionalLightShadows.needsUpdate=D,y.pointLights.needsUpdate=D,y.pointLightShadows.needsUpdate=D,y.spotLights.needsUpdate=D,y.spotLightShadows.needsUpdate=D,y.rectAreaLights.needsUpdate=D,y.hemisphereLights.needsUpdate=D}function gu(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(y,D,j){let X=q.get(y);if(X.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1)X.__useRenderToTexture=!1;q.get(y.texture).__webglTexture=D,q.get(y.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:j,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,D){let j=q.get(y);j.__webglFramebuffer=D,j.__useDefaultFramebuffer=D===void 0};let vu=M.createFramebuffer();this.setRenderTarget=function(y,D=0,j=0){C=y,I=D,k=j;let X=!0,L=null,le=!1,ge=!1;if(y){let Ee=q.get(y);if(Ee.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(M.FRAMEBUFFER,null),X=!1;else if(Ee.__webglFramebuffer===void 0)ne.setupRenderTarget(y);else if(Ee.__hasExternalTextures)ne.rebindTextures(y,q.get(y.texture).__webglTexture,q.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let De=y.depthTexture;if(Ee.__boundDepthTexture!==De){if(De!==null&&q.has(De)&&(y.width!==De.image.width||y.height!==De.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(y)}}let Fe=y.texture;if(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)ge=!0;let Be=q.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget){if(Array.isArray(Be[D]))L=Be[D][j];else L=Be[D];le=!0}else if(y.samples>0&&ne.useMultisampledRTT(y)===!1)L=q.get(y).__webglMultisampledFramebuffer;else if(Array.isArray(Be))L=Be[j];else L=Be;b.copy(y.viewport),A.copy(y.scissor),F=y.scissorTest}else b.copy(Y).multiplyScalar(Q).floor(),A.copy(ee).multiplyScalar(Q).floor(),F=re;if(j!==0)L=vu;if(we.bindFramebuffer(M.FRAMEBUFFER,L)&&X)we.drawBuffers(y,L);if(we.viewport(b),we.scissor(A),we.setScissorTest(F),le){let Ee=q.get(y.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+D,Ee.__webglTexture,j)}else if(ge){let Ee=D;for(let Fe=0;Fe<y.textures.length;Fe++){let Be=q.get(y.textures[Fe]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+Fe,Be.__webglTexture,j,Ee)}}else if(y!==null&&j!==0){let Ee=q.get(y.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,Ee.__webglTexture,j)}O=-1},this.readRenderTargetPixels=function(y,D,j,X,L,le,ge,ke=0){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=q.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ge!==void 0)Ee=Ee[ge];if(Ee){we.bindFramebuffer(M.FRAMEBUFFER,Ee);try{let Fe=y.textures[ke],{format:Be,type:De}=Fe;if(!Ce.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ce.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(D>=0&&D<=y.width-X&&(j>=0&&j<=y.height-L)){if(y.textures.length>1)M.readBuffer(M.COLOR_ATTACHMENT0+ke);M.readPixels(D,j,X,L,Pe.convert(Be),Pe.convert(De),le)}}finally{let Fe=C!==null?q.get(C).__webglFramebuffer:null;we.bindFramebuffer(M.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(y,D,j,X,L,le,ge,ke=0){if(!(y&&y.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=q.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ge!==void 0)Ee=Ee[ge];if(Ee)if(D>=0&&D<=y.width-X&&(j>=0&&j<=y.height-L)){we.bindFramebuffer(M.FRAMEBUFFER,Ee);let Fe=y.textures[ke],{format:Be,type:De}=Fe;if(!Ce.textureFormatReadable(Be))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ce.textureTypeReadable(De))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=M.createBuffer();if(M.bindBuffer(M.PIXEL_PACK_BUFFER,Ke),M.bufferData(M.PIXEL_PACK_BUFFER,le.byteLength,M.STREAM_READ),y.textures.length>1)M.readBuffer(M.COLOR_ATTACHMENT0+ke);M.readPixels(D,j,X,L,Pe.convert(Be),Pe.convert(De),0);let at=C!==null?q.get(C).__webglFramebuffer:null;we.bindFramebuffer(M.FRAMEBUFFER,at);let yt=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await kc(M,yt,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,Ke),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,le),M.deleteBuffer(Ke),M.deleteSync(yt),le}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,D=null,j=0){let X=Math.pow(2,-j),L=Math.floor(y.image.width*X),le=Math.floor(y.image.height*X),ge=D!==null?D.x:0,ke=D!==null?D.y:0;ne.setTexture2D(y,0),M.copyTexSubImage2D(M.TEXTURE_2D,j,0,0,ge,ke,L,le),we.unbindTexture()};let _u=M.createFramebuffer(),yu=M.createFramebuffer();if(this.copyTextureToTexture=function(y,D,j=null,X=null,L=0,le=null){if(le===null)if(L!==0)Xi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=L,L=0;else le=0;let ge,ke,Ee,Fe,Be,De,Ke,at,yt,pt=y.isCompressedTexture?y.mipmaps[le]:y.image;if(j!==null)ge=j.max.x-j.min.x,ke=j.max.y-j.min.y,Ee=j.isBox3?j.max.z-j.min.z:1,Fe=j.min.x,Be=j.min.y,De=j.isBox3?j.min.z:0;else{let ln=Math.pow(2,-L);if(ge=Math.floor(pt.width*ln),ke=Math.floor(pt.height*ln),y.isDataArrayTexture)Ee=pt.depth;else if(y.isData3DTexture)Ee=Math.floor(pt.depth*ln);else Ee=1;Fe=0,Be=0,De=0}if(X!==null)Ke=X.x,at=X.y,yt=X.z;else Ke=0,at=0,yt=0;let ut=Pe.convert(D.format),Ne=Pe.convert(D.type),gt;if(D.isData3DTexture)ne.setTexture3D(D,0),gt=M.TEXTURE_3D;else if(D.isDataArrayTexture||D.isCompressedArrayTexture)ne.setTexture2DArray(D,0),gt=M.TEXTURE_2D_ARRAY;else ne.setTexture2D(D,0),gt=M.TEXTURE_2D;M.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,D.flipY),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),M.pixelStorei(M.UNPACK_ALIGNMENT,D.unpackAlignment);let Qe=M.getParameter(M.UNPACK_ROW_LENGTH),en=M.getParameter(M.UNPACK_IMAGE_HEIGHT),ki=M.getParameter(M.UNPACK_SKIP_PIXELS),tn=M.getParameter(M.UNPACK_SKIP_ROWS),vs=M.getParameter(M.UNPACK_SKIP_IMAGES);M.pixelStorei(M.UNPACK_ROW_LENGTH,pt.width),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,pt.height),M.pixelStorei(M.UNPACK_SKIP_PIXELS,Fe),M.pixelStorei(M.UNPACK_SKIP_ROWS,Be),M.pixelStorei(M.UNPACK_SKIP_IMAGES,De);let vt=y.isDataArrayTexture||y.isData3DTexture,on=D.isDataArrayTexture||D.isData3DTexture;if(y.isDepthTexture){let ln=q.get(y),Ot=q.get(D),qt=q.get(ln.__renderTarget),Sa=q.get(Ot.__renderTarget);we.bindFramebuffer(M.READ_FRAMEBUFFER,qt.__webglFramebuffer),we.bindFramebuffer(M.DRAW_FRAMEBUFFER,Sa.__webglFramebuffer);for(let li=0;li<Ee;li++){if(vt)M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,q.get(y).__webglTexture,L,De+li),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,q.get(D).__webglTexture,le,yt+li);M.blitFramebuffer(Fe,Be,ge,ke,Ke,at,ge,ke,M.DEPTH_BUFFER_BIT,M.NEAREST)}we.bindFramebuffer(M.READ_FRAMEBUFFER,null),we.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(L!==0||y.isRenderTargetTexture||q.has(y)){let ln=q.get(y),Ot=q.get(D);we.bindFramebuffer(M.READ_FRAMEBUFFER,_u),we.bindFramebuffer(M.DRAW_FRAMEBUFFER,yu);for(let qt=0;qt<Ee;qt++){if(vt)M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,ln.__webglTexture,L,De+qt);else M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,ln.__webglTexture,L);if(on)M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Ot.__webglTexture,le,yt+qt);else M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,Ot.__webglTexture,le);if(L!==0)M.blitFramebuffer(Fe,Be,ge,ke,Ke,at,ge,ke,M.COLOR_BUFFER_BIT,M.NEAREST);else if(on)M.copyTexSubImage3D(gt,le,Ke,at,yt+qt,Fe,Be,ge,ke);else M.copyTexSubImage2D(gt,le,Ke,at,Fe,Be,ge,ke)}we.bindFramebuffer(M.READ_FRAMEBUFFER,null),we.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(on)if(y.isDataTexture||y.isData3DTexture)M.texSubImage3D(gt,le,Ke,at,yt,ge,ke,Ee,ut,Ne,pt.data);else if(D.isCompressedArrayTexture)M.compressedTexSubImage3D(gt,le,Ke,at,yt,ge,ke,Ee,ut,pt.data);else M.texSubImage3D(gt,le,Ke,at,yt,ge,ke,Ee,ut,Ne,pt);else if(y.isDataTexture)M.texSubImage2D(M.TEXTURE_2D,le,Ke,at,ge,ke,ut,Ne,pt.data);else if(y.isCompressedTexture)M.compressedTexSubImage2D(M.TEXTURE_2D,le,Ke,at,pt.width,pt.height,ut,pt.data);else M.texSubImage2D(M.TEXTURE_2D,le,Ke,at,ge,ke,ut,Ne,pt);if(M.pixelStorei(M.UNPACK_ROW_LENGTH,Qe),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,en),M.pixelStorei(M.UNPACK_SKIP_PIXELS,ki),M.pixelStorei(M.UNPACK_SKIP_ROWS,tn),M.pixelStorei(M.UNPACK_SKIP_IMAGES,vs),le===0&&D.generateMipmaps)M.generateMipmap(gt);we.unbindTexture()},this.initRenderTarget=function(y){if(q.get(y).__webglFramebuffer===void 0)ne.setupRenderTarget(y)},this.initTexture=function(y){if(y.isCubeTexture)ne.setTextureCube(y,0);else if(y.isData3DTexture)ne.setTexture3D(y,0);else if(y.isDataArrayTexture||y.isCompressedArrayTexture)ne.setTexture2DArray(y,0);else ne.setTexture2D(y,0);we.unbindTexture()},this.resetState=function(){I=0,k=0,C=null,we.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Do}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}}var pd={type:"change"},gl={type:"start"},gd={type:"end"},ta=new is,md=new yn,Gv=Math.cos(70*Uo.DEG2RAD),Tt=new P,Kt=2*Math.PI,lt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ml=0.000001;class vl extends Kr{constructor(e,t=null){super(e,t);if(this.state=lt.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$n.ROTATE,MIDDLE:$n.DOLLY,RIGHT:$n.PAN},this.touches={ONE:Qn.ROTATE,TWO:Qn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new Sn,this._lastTargetPosition=new P,this._quat=new Sn().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Hs,this._sphericalDelta=new Hs,this._scale=1,this._panOffset=new P,this._rotateStart=new Ge,this._rotateEnd=new Ge,this._rotateDelta=new Ge,this._panStart=new Ge,this._panEnd=new Ge,this._panDelta=new Ge,this._dollyStart=new Ge,this._dollyEnd=new Ge,this._dollyDelta=new Ge,this._dollyDirection=new P,this._mouse=new Ge,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Wv.bind(this),this._onPointerDown=Vv.bind(this),this._onPointerUp=jv.bind(this),this._onContextMenu=$v.bind(this),this._onMouseWheel=qv.bind(this),this._onKeyDown=Yv.bind(this),this._onTouchStart=Kv.bind(this),this._onTouchMove=Jv.bind(this),this._onMouseDown=Xv.bind(this),this._onMouseMove=Zv.bind(this),this._interceptControlDown=Qv.bind(this),this._interceptControlUp=e_.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(pd),this.update(),this.state=lt.NONE}update(e=null){let t=this.object.position;if(Tt.copy(t).sub(this.target),Tt.applyQuaternion(this._quat),this._spherical.setFromVector3(Tt),this.autoRotate&&this.state===lt.NONE)this._rotateLeft(this._getAutoRotationAngle(e));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;if(isFinite(n)&&isFinite(i)){if(n<-Math.PI)n+=Kt;else if(n>Math.PI)n-=Kt;if(i<-Math.PI)i+=Kt;else if(i>Math.PI)i-=Kt;if(n<=i)this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(Tt.setFromSpherical(this._spherical),Tt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Tt),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let a=Tt.length();r=this._clampDistance(a*this._scale);let o=a-r;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),s=!!o}else if(this.object.isOrthographicCamera){let a=new P(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=o!==this.object.zoom;let l=new P(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),r=Tt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(r!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position);else if(ta.origin.copy(this.object.position),ta.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ta.direction))<Gv)this.object.lookAt(this.target);else md.setFromNormalAndCoplanarPoint(this.object.up,this.target),ta.intersectPlane(md,this.target)}else if(this.object.isOrthographicCamera){let r=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom)this.object.updateProjectionMatrix(),s=!0}if(this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>ml||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ml||this._lastTargetPosition.distanceToSquared(this.target)>ml)return this.dispatchEvent(pd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(e){if(e!==null)return Kt/60*this.autoRotateSpeed*e;else return Kt/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*0.01);return Math.pow(0.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Tt.setFromMatrixColumn(t,0),Tt.multiplyScalar(-e),this._panOffset.add(Tt)}_panUp(e,t){if(this.screenSpacePanning===!0)Tt.setFromMatrixColumn(t,1);else Tt.setFromMatrixColumn(t,0),Tt.crossVectors(this.object.up,Tt);Tt.multiplyScalar(e),this._panOffset.add(Tt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Tt.copy(i).sub(this.target);let s=Tt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,s=t-n.top,{width:r,height:a}=n;this._mouse.x=i/r*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Kt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Kt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){if(this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){if(this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0)this._dollyIn(this._getZoomScale(e.deltaY));else if(e.deltaY>0)this._dollyOut(this._getZoomScale(e.deltaY));this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(Kt*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);t=!0;break;case this.keys.BOTTOM:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(-Kt*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);t=!0;break;case this.keys.LEFT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(Kt*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);t=!0;break;case this.keys.RIGHT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(-Kt*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);t=!0;break}if(t)e.preventDefault(),this.update()}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enablePan)this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enableRotate)this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=0.5*(e.pageX+n.x),s=0.5*(e.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Kt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Kt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*0.5,a=(e.pageY+t.y)*0.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enablePan)this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enableRotate)this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];if(t===void 0)t=new Ge,this._pointerPositions[e.pointerId]=t;t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}if(e.ctrlKey&&!this._controlActive)n.deltaY*=10;return n}}function Vv(e){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(e))return;if(this._addPointer(e),e.pointerType==="touch")this._onTouchStart(e);else this._onMouseDown(e)}function Wv(e){if(this.enabled===!1)return;if(e.pointerType==="touch")this._onTouchMove(e);else this._onMouseMove(e)}function jv(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(gd),this.state=lt.NONE;break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function Xv(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case $n.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=lt.DOLLY;break;case $n.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=lt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=lt.ROTATE}break;case $n.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=lt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=lt.PAN}break;default:this.state=lt.NONE}if(this.state!==lt.NONE)this.dispatchEvent(gl)}function Zv(e){switch(this.state){case lt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case lt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case lt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function qv(e){if(this.enabled===!1||this.enableZoom===!1||this.state!==lt.NONE)return;e.preventDefault(),this.dispatchEvent(gl),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(gd)}function Yv(e){if(this.enabled===!1)return;this._handleKeyDown(e)}function Kv(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case Qn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=lt.TOUCH_ROTATE;break;case Qn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=lt.TOUCH_PAN;break;default:this.state=lt.NONE}break;case 2:switch(this.touches.TWO){case Qn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=lt.TOUCH_DOLLY_PAN;break;case Qn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=lt.TOUCH_DOLLY_ROTATE;break;default:this.state=lt.NONE}break;default:this.state=lt.NONE}if(this.state!==lt.NONE)this.dispatchEvent(gl)}function Jv(e){switch(this._trackPointer(e),this.state){case lt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case lt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case lt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case lt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=lt.NONE}}function $v(e){if(this.enabled===!1)return;e.preventDefault()}function Qv(e){if(e.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function e_(e){if(e.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function sa(e,t,n){let i=e.length,s=new Uint32Array(2*i),r=new Float32Array(6*i),a=[];return e.forEach(([o,l,h],c)=>{let d=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let u=o;u<o+l;u++)for(let m=0,v=3*(n?n[u]:u);m<3;m++){let _=t[v+m];if(_<d[m])d[m]=_;if(_>d[m+3])d[m+3]=_}s[2*c]=o,s[2*c+1]=l,r.set(d,6*c),a.push(h)}),{n:i,at:s,box:r,id:a}}var _l=new ot,vd=new Ge,Mi=new Yr,Vn=new P,Ut=new P,na=new P;function t_(e,t,n){let i=0,s=n;for(let r=0;r<3;r++){let a=r?r===1?Vn.y:Vn.z:Vn.x,o=r?r===1?Ut.y:Ut.z:Ut.x,l=e[6*t+r]-0.000001,h=e[6*t+r+3]+0.000001;if(Math.abs(o)<0.000000000001){if(a<l||a>h)return 1/0;continue}let c=(l-a)/o,d=(h-a)/o;if(c<d){if(c>i)i=c;if(d<s)s=d}else{if(d>i)i=d;if(c<s)s=c}if(i>s)return 1/0}return i}function ia(e,t,n,i,s){let r=e[t],a=e[t+1],o=e[t+2],l=e[n]-r,h=e[n+1]-a,c=e[n+2]-o,d=e[i]-r,u=e[i+1]-a,m=e[i+2]-o,v=Ut.y*m-Ut.z*u,_=Ut.z*d-Ut.x*m,f=Ut.x*u-Ut.y*d,p=l*v+h*_+c*f;if(s?Math.abs(p)<0.00000000000000000001:p<0.00000000000000000001)return 1/0;let E=Vn.x-r,x=Vn.y-a,w=Vn.z-o,I=(E*v+x*_+w*f)/p;if(I<0||I>1)return 1/0;let k=x*c-w*h,C=w*l-E*c,O=E*h-x*l,S=(Ut.x*k+Ut.y*C+Ut.z*O)/p;if(S<0||I+S>1)return 1/0;return(d*k+u*C+m*O)/p}function _d({ren:e,cam:t,orb:n,roots:i,seen:s=()=>!0,front:r=()=>null,text:a,wide:o=()=>!1,redraw:l,tip:h}){let c=e.domElement,d=new Map,u=new Map,m=new Map,v=null,_=0,f=0,p=0,E=0,x=null,w=!1,I=!1,k=null,C=(z)=>{for(let Y=z;Y;Y=Y.parent)if(!Y.visible)return!1;return!0},O=()=>k||=i.flatMap((z)=>{let Y=[];return z.traverse((ee)=>{if(ee.isMesh&&!ee.userData.over&&!ee.userData.mute)Y.push(ee)}),Y});function S(z,Y){t.updateMatrixWorld();for(let U of i)U.updateMatrixWorld();let ee=c.getBoundingClientRect();vd.set((z-ee.left)/ee.width*2-1,1-(Y-ee.top)/ee.height*2),Mi.setFromCamera(vd,t);let re=1/0,ue=null;for(let U of O()){if(U.material.transparent||!C(U))continue;let K=U.geometry,ae=K.attributes.position.array,ve=U.userData.parts,Se=U.material.side===Dt;_l.copy(U.matrixWorld).invert(),Vn.copy(Mi.ray.origin).applyMatrix4(_l);{let M=_l.elements,pe=Mi.ray.direction;Ut.set(M[0]*pe.x+M[4]*pe.y+M[8]*pe.z,M[1]*pe.x+M[5]*pe.y+M[9]*pe.z,M[2]*pe.x+M[6]*pe.y+M[10]*pe.z)}let ye=(M,pe)=>{if(M>t.near&&M<re&&s(U,na.copy(Mi.ray.direction).multiplyScalar(M).add(Mi.ray.origin)))re=M,ue={m:U,who:pe}};if(ve){let M=K.index?.array;for(let pe=0;pe<ve.n;pe++)if(t_(ve.box,pe,re)<re)for(let Me=ve.at[2*pe],Ce=Me+ve.at[2*pe+1];Me<Ce;Me+=3)ye(M?ia(ae,3*M[Me],3*M[Me+1],3*M[Me+2],Se):ia(ae,3*Me,3*Me+3,3*Me+6,Se),ve.id[pe])}else{if(!K.boundingSphere)K.computeBoundingSphere();let M=K.boundingSphere,pe=na.copy(M.center).sub(Vn).dot(Ut)/Ut.lengthSq();if(na.copy(Ut).multiplyScalar(pe).add(Vn).distanceToSquared(M.center)>M.radius**2)continue;let Me=K.index?.array,Ce=K.drawRange,we=Math.min(Me?Me.length:ae.length/3,Ce.start+Ce.count);for(let We=Ce.start;We+2<we;We+=3)ye(Me?ia(ae,3*Me[We],3*Me[We+1],3*Me[We+2],Se):ia(ae,3*We,3*We+3,3*We+6,Se),null)}}if(!ue)return null;let xe=ue.who??b(ue.m),G=r(xe,na.copy(Mi.ray.direction).multiplyScalar(re).add(Mi.ray.origin),t.position);return G?{m:ue.m,who:G,id:G}:{...ue,id:xe}}let b=(z)=>z.userData.help||z.userData.layer;function A(z,Y){let ee=new Yt;for(let U in z.geometry.attributes)if(U==="position")ee.setAttribute(U,z.geometry.attributes[U]);if(ee.setIndex(z.geometry.index),!Y)ee.setDrawRange(z.geometry.drawRange.start,z.geometry.drawRange.count);ee.boundingSphere=z.geometry.boundingSphere||(z.geometry.computeBoundingSphere(),z.geometry.boundingSphere);let re=z.material.clippingPlanes||null,ue=z.material.side,xe=ue+"|"+(re?re.length:0);if(!d.has(xe))d.set(xe,new ss({color:16757575,transparent:!0,opacity:0.3,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4,clippingPlanes:re,side:ue,toneMapped:!1}));for(let[U,K]of Y||[])ee.addGroup(U,K,0);let G=new St(ee,Y?[d.get(xe)]:d.get(xe));if(G.userData.over=!0,G.renderOrder=5,G.visible=!1,G.frustumCulled=z.frustumCulled,z.parent.add(G),!z.matrixAutoUpdate)G.matrixAutoUpdate=!1,G.matrix.copy(z.matrix);else G.position.copy(z.position),G.quaternion.copy(z.quaternion),G.scale.copy(z.scale);return G}function F(z){if(o(z.id))return[];let Y=z.who===null?z.m.uuid:z.id;if(m.has(Y))return m.get(Y);let ee=[];if(z.who===null)ee.push(A(z.m,null));else for(let re of O()){let ue=re.userData.parts,xe=[];if(!ue)continue;for(let G=0;G<ue.n;G++)if(ue.id[G]===z.id){let U=ue.at[2*G],K=ue.at[2*G+1],ae=xe.at(-1);if(ae&&ae[0]+ae[1]===U)ae[1]+=K;else xe.push([U,K])}if(xe.length)ee.push(A(re,xe))}return m.set(Y,ee),ee}function V(z,Y,ee){let{offsetWidth:re,offsetHeight:ue}=h,G=c.getBoundingClientRect(),U=Math.min(innerWidth,Math.max(G.right,re+16))-8,K=innerHeight-8,ae=ee?z-re/2:z+16,ve=ee?Y-ue-22:Y+20;if(ae+re>U&&!ee)ae=z-re-12;if(ae=Math.max(8,Math.min(ae,U-re)),ve+ue>K)ve=Y-ue-14;if(ve<8)ve=Math.min(Y+22,K-ue);h.style.transform=`translate(${Math.round(ae)}px,${Math.round(ve)}px)`}function B(z){h.replaceChildren();let Y=document.createElement("b");Y.textContent=z[0],h.append(Y);for(let[ee,re]of[[1,"veta"],[2,"jistota"]])if(z[ee]){let ue=document.createElement("span");ue.className=re,ue.textContent=z[ee],h.append(ue)}h.hidden=!1}function Z(){if(clearTimeout(_),h.dataset.kind)delete h.dataset.kind,h.hidden=!0;if(v){for(let z of v.l)z.visible=!1;v=null,l()}}function W(z,Y,ee){if(I)return;let re=performance.now(),ue=S(z,Y),xe=ue&&a(ue.id);if(E=performance.now(),H.ms=E-re,!xe)return Z();let G=ue.who===null?ue.m.uuid:ue.id;if(v?.own!==G){Z();let U=F(ue);for(let K of U)K.visible=!0;v={own:G,l:U,id:ue.id},B(xe),h.dataset.kind="cast",l()}V(z,Y,ee)}c.addEventListener("pointermove",(z)=>{if(I||z.pointerType==="touch"||w||z.buttons)return;f=z.clientX,p=z.clientY,clearTimeout(_),_=setTimeout(W,v?Math.max(0,50-(performance.now()-E)):160,f,p)}),c.addEventListener("pointerleave",Z),c.addEventListener("wheel",Z,{passive:!0}),c.addEventListener("pointerdown",(z)=>{x=[z.clientX,z.clientY,z.pointerType],clearTimeout(_)}),n.addEventListener("start",()=>w=!0),n.addEventListener("end",()=>w=!1),n.addEventListener("change",()=>{if(w)Z()}),c.addEventListener("click",(z)=>{if(!x||Math.hypot(z.clientX-x[0],z.clientY-x[1])>6)return;let Y=x[2]!=="mouse";if(W(z.clientX,z.clientY,Y),Y&&v)_=setTimeout(Z,9000)}),addEventListener("keydown",(z)=>{if(z.key==="Escape")Z()}),addEventListener("blur",Z),addEventListener("pointerdown",(z)=>{if(z.target!==c)Z()},!0);function Q(z){let Y=()=>{if(I)return;Z(),B([z.getAttribute("aria-label")]),h.dataset.kind="tlacitko";let ee=z.getBoundingClientRect(),{offsetWidth:re,offsetHeight:ue}=h;h.style.transform=`translate(${Math.round(Math.min(Math.max(8,ee.left+ee.width/2-re/2),innerWidth-re-8))}px,${Math.round(ee.bottom+ue+14>innerHeight?ee.top-ue-8:ee.bottom+8)}px)`};z.addEventListener("pointerenter",(ee)=>{if(ee.pointerType==="mouse"&&!z.disabled)clearTimeout(_),_=setTimeout(Y,350)}),z.addEventListener("focus",()=>{if(z.matches(":focus-visible"))Y()});for(let ee of["pointerleave","blur","click"])z.addEventListener(ee,Z)}let H={pick:S,show:W,hide:Z,button:Q,ms:0,quiet(z){Z(),I=z},roots(z){if(Z(),i=z,k=null,!u.has(z[0]))u.set(z[0],new Map);m=u.get(z[0])},get id(){return v?.id??null},get count(){return O().length}};return H}var n_=[1,60,1440,86400];var i_={cs:"cs-CZ",en:"en-GB",de:"de-DE"},ii={pause:["Pozastavit","Pause","Anhalten"],start:["Spustit","Start","Starten"],speed:["Rychlost času","Speed of time","Geschwindigkeit der Zeit"],perday:["den/s","day/s","Tag/s"],moments:["Nastavit čas","Set the time","Zeit einstellen"],now:["Aktuální čas","Current time","Aktuelle Zeit"],service:["Uvedení do provozu","Put into service","Inbetriebnahme"],design:["Datum návrhu","Date of the design","Datum des Entwurfs"],when:["Datum a hodina","Date and time","Datum und Uhrzeit"],date:["Datum","Date","Datum"],hour:["Hodina","Time","Uhrzeit"],kind:["Druh času","Kind of time","Art der Zeit"],m30:["−30 dnů","−30 days","−30 Tage"],m1:["−1 den","−1 day","−1 Tag"],p1:["+1 den","+1 day","+1 Tag"],p30:["+30 dnů","+30 days","+30 Tage"],help:["Nápověda","Help","Hilfe"],done:["Zavřít","Close","Schließen"],hNow:["nastaví dnešní den a hodinu, čas pak běží dál","sets today’s date and time, and time runs on","stellt den heutigen Tag und die Uhrzeit ein, die Zeit läuft dann weiter"],hService:["nastaví den, kdy orloj začal sloužit; co o něm víme, je v ovládání","sets the day the clock came into use; the controls tell what is known about it","stellt den Tag ein, an dem die Uhr in Dienst ging; was darüber bekannt ist, steht in der Steuerung"],hDesign:["nastaví den, ke kterému se návrh váže; orloj podle něj nevznikl","sets the day connected with the design; the clock was never built to it","stellt den Tag ein, mit dem der Entwurf verbunden ist; gebaut wurde die Uhr danach nie"],hDrag:["Tažení","Dragging","Ziehen"],hDragT:["otáčí pohledem, dvěma prsty nebo pravým tlačítkem ho posunete","turns the view; two fingers or the right button move it","dreht die Ansicht, mit zwei Fingern oder der rechten Taste verschieben Sie sie"],hWheel:["Kolečko","Wheel","Mausrad"],hWheelT:["přiblíží a oddálí","zooms in and out","vergrößert und verkleinert"],hOver:["Najetí myší","Pointing","Zeigen"],hOverT:["po chvilce řekne, co část ukazuje nebo koho představuje, na telefonu klepněte","after a moment tells what a part shows or whom it represents; on a phone, tap","sagt nach einem Augenblick, was ein Teil zeigt oder wen er darstellt, auf dem Telefon tippen"],hSpace:["Mezerník","Space","Leertaste"],hSpaceT:["zastaví a pustí čas","stops and starts time","hält die Zeit an und startet sie"],hArrows:["předchozí a další zastávka","previous and next stop","vorige und nächste Station"],hO:["ovládání","controls","Steuerung"],hF:["celá obrazovka jen s modelem, zpět klávesou Esc","full screen with nothing but the model, Esc leads back","Vollbild nur mit dem Modell, zurück mit Esc"]},yd={solar:[["Pravý sluneční čas, od hodinek se liší.","True solar time, it differs from your watch.","Wahre Sonnenzeit, sie weicht von Ihrer Uhr ab."],["Hodiny ukazují pravý sluneční čas v Olomouci: ve dvanáct je Slunce nejvýš. Od dnešních hodinek se liší až o půl hodiny, v létě o další hodinu.","The dials show the true solar time of Olomouc: at twelve the Sun is highest. It differs from the watch by up to half an hour, in summer by one hour more.","Die Zifferblätter zeigen die wahre Sonnenzeit von Olmütz: Um zwölf steht die Sonne am höchsten. Sie weicht von der heutigen Uhr um bis zu einer halben Stunde ab, im Sommer um eine weitere Stunde."]],zone:[["Středoevropský čas bez letního posunu.","Central European Time without summer time.","Mitteleuropäische Zeit ohne Sommerzeit."],["Který čas orloj ukazoval, prameny nepíšou. Model počítá se středoevropským časem bez letního posunu, v létě je proto o hodinu pozadu za dnešními hodinkami.","The sources do not say which time the clock kept. The model uses Central European Time without summer time, so in summer it is an hour behind today’s watches.","Welche Zeit die Uhr zeigte, sagen die Quellen nicht. Das Modell rechnet mit mitteleuropäischer Zeit ohne Sommerzeit, im Sommer geht es daher eine Stunde hinter heutigen Uhren."]],watch:[["Čas dnešních hodinek v Olomouci.","The time of today’s watches in Olomouc.","Die Zeit heutiger Uhren in Olmütz."],["Model jde podle dnešních hodinek v Olomouci: středoevropský čas, v létě letní.","The model follows today’s watches in Olomouc: Central European Time, in summer summer time.","Das Modell folgt den heutigen Uhren in Olmütz: mitteleuropäische Zeit, im Sommer Sommerzeit."]],mean:[["Místní střední čas, nastavený podle dnešních hodinek.","Local mean time, set by today’s watches.","Mittlere Ortszeit, nach heutigen Uhren gestellt."],["Návrh počítá s místním středním časem olomouckým. Aktuální čas jen přebírá údaj dnešních hodinek v Olomouci. Skutečný místní čas by byl v zimě o 9 minut napřed, v létě o 51 minut pozadu.","The design reckons with the local mean time of Olomouc. The current time merely takes over what today’s watches in Olomouc show. The real local time would be 9 minutes ahead in winter and 51 minutes behind in summer.","Der Entwurf rechnet mit der mittleren Ortszeit von Olmütz. Die aktuelle Zeit übernimmt nur, was heutige Uhren in Olmütz zeigen. Die wirkliche Ortszeit ginge im Winter 9 Minuten vor und im Sommer 51 Minuten nach."]],local:[["Místní střední čas Olomouce, od hodinek se liší.","Local mean time of Olomouc, it differs from your watch.","Mittlere Ortszeit von Olmütz, sie weicht von Ihrer Uhr ab."],["Kterým časem se měl orloj řídit, nevíme. Model počítá s místním středním časem Olomouce. Proti dnešním hodinkám je v zimě o 9 minut napřed, v létě o 51 minut pozadu.","Which time the clock was to keep is not known. The model uses the local mean time of Olomouc. Compared with today’s watches it is 9 minutes ahead in winter and 51 minutes behind in summer.","Nach welcher Zeit die Uhr gehen sollte, wissen wir nicht. Das Modell rechnet mit der mittleren Ortszeit von Olmütz. Gegenüber heutigen Uhren geht es im Winter 9 Minuten vor und im Sommer 51 Minuten nach."]]},yl={1575:{at:[1575,9,28,10.25],kind:"solar",word:"service",line:["Zástupné datum. Astroláb vznikl v letech 1573 až 1575, den neznáme.","A stand-in date. The astrolabe was made from 1573 to 1575, the day is not known.","Ein Ersatzdatum. Das Astrolabium entstand von 1573 bis 1575, der Tag ist nicht bekannt."],more:["Smlouva s Paulem Fabriciem je z července 1573, nový astroláb pochází z let 1573 až 1575. Kdy orloj začal jít, nevíme. Datum 28. září 1575 i hodina 10.15 jsou zvolené. Počítáme podle dnešního kalendáře, tehdy se psalo 18. září.","The contract with Paul Fabricius dates from July 1573, the new astrolabe from 1573 to 1575. When the clock began to run is not known. The date, 28 September 1575, and the hour, 10:15, are chosen. We count by today’s calendar; at the time people wrote 18 September.","Der Vertrag mit Paul Fabricius ist vom Juli 1573, das neue Astrolabium stammt aus den Jahren 1573 bis 1575. Wann die Uhr in Gang kam, wissen wir nicht. Das Datum 28. September 1575 und die Uhrzeit 10.15 sind gewählt. Wir rechnen nach dem heutigen Kalender, damals schrieb man den 18. September."]},1662:{at:[1662,9,28,10.25],kind:"solar",word:"service",line:["Zástupné datum. Oprava je z let 1661 až 1662, den neznáme.","A stand-in date. The repair dates from 1661 to 1662, the day is not known.","Ein Ersatzdatum. Die Reparatur stammt von 1661 bis 1662, der Tag ist nicht bekannt."],more:["Orloj byl opravený v letech 1661 až 1662. Který den začal znovu jít, nevíme, a spodní část byla ještě v březnu 1664 nehotová. Datum 28. září 1662 i hodina 10.15 jsou zvolené.","The clock was repaired from 1661 to 1662. The day it began to run again is not known, and the lower part was still unfinished in March 1664. The date, 28 September 1662, and the hour, 10:15, are chosen.","Die Uhr wurde von 1661 bis 1662 repariert. An welchem Tag sie wieder in Gang kam, wissen wir nicht, und der untere Teil war noch im März 1664 unfertig. Das Datum 28. September 1662 und die Uhrzeit 10.15 sind gewählt."]},1747:{at:[1747,8,26,10.25],kind:"solar",word:"service",line:["Zástupné datum, den vjezdu kardinála Troyera. Kdy orloj začal jít, nevíme.","A stand-in date, the day Cardinal Troyer entered the town. When the clock began to run is not known.","Ein Ersatzdatum, der Tag des Einzugs von Kardinal Troyer. Wann die Uhr in Gang kam, wissen wir nicht."],more:["Den spuštění neznáme. V lednu 1747 stroje ještě nebyly hotové. Tlačítko proto nastaví 26. srpen 1747, kdy do Olomouce vjel kardinál Troyer. Hodina 10.15 je zvolená.","The day the clock was started is not known. In January 1747 the movements were not finished yet. The button therefore sets 26 August 1747, when Cardinal Troyer entered Olomouc. The hour, 10:15, is chosen.","Der Tag der Inbetriebnahme ist nicht bekannt. Im Januar 1747 waren die Werke noch nicht fertig. Die Schaltfläche stellt deshalb den 26. August 1747 ein, an dem Kardinal Troyer in Olmütz einzog. Die Uhrzeit 10.15 ist gewählt."]},1811:{at:[1811,7,30,10.25],kind:"solar",word:"service",line:["Červenec 1811, den neznáme. Nastavený je 30. červenec, den prohlídky znalců.","July 1811, the day is not known. The date set is 30 July, the day of an inspection by experts.","Juli 1811, der Tag ist nicht bekannt. Eingestellt ist der 30. Juli, der Tag einer Prüfung durch Sachverständige."],more:["Podle kalendáře Jurende na rok 1813 Briegel opravu dokončil v červenci 1811, den neuvádí. Tlačítko nastaví 30. červenec, kdy znalci zkoumali, jak orloj závisí na věžních hodinách. Hodina 10.15 je zvolená.","According to Jurende’s calendar for 1813 Briegel finished the repair in July 1811; it does not give the day. The button sets 30 July, when experts examined how the clock depended on the tower clock. The hour, 10:15, is chosen.","Nach Jurendes Kalender für 1813 vollendete Briegel die Wiederherstellung im Juli 1811, den Tag nennt er nicht. Die Schaltfläche stellt den 30. Juli ein, an dem Sachverständige prüften, wie die Kunstuhr von der Turmuhr abhing. Die Uhrzeit 10.15 ist gewählt."]},1832:{at:[1832,9,28,12],kind:"solar",word:"design",line:["Den, kterým je výkres datovaný. Orloj podle něj nevznikl.","The day written on the drawing. The clock was never built to it.","Der Tag, der auf der Zeichnung steht. Gebaut wurde die Uhr danach nie."],more:["Ludwig Leowille datoval výkres líce i řez strojem 28. září 1832. Podle literatury se návrh neuskutečnil, žádné uvedení do provozu proto není. Hodina dvanáct je zvolená, ručky na výkresu neukazují jeden okamžik.","Ludwig Leowille dated both the drawing of the front and the section of the movement 28 September 1832. According to the literature the design was not carried out, so it was never put into service. The hour, twelve, is chosen; the hands on the drawing do not show a single moment.","Ludwig Leowille datierte die Zeichnung der Schauseite und den Schnitt durch das Werk auf den 28. September 1832. Nach der Literatur wurde der Entwurf nicht ausgeführt, eine Inbetriebnahme gab es also nicht. Die Uhrzeit zwölf ist gewählt, die Zeiger auf der Zeichnung zeigen keinen einheitlichen Augenblick."]},1866:{at:[1866,6,10,12],kind:"watch",word:"design",line:["Den Holubovy nabídky. Orloj podle ní nevznikl.","The day of Holub’s offer. The clock was never built to it.","Der Tag von Holubs Angebot. Gebaut wurde die Uhr danach nie."],more:["Holub poslal nabídku 10. června 1866. Orloj podle ní nevznikl, žádné uvedení do provozu proto není. Hodina dvanáct je zvolená.","Holub sent his offer on 10 June 1866. The clock was never built to it, so it was never put into service. The hour, twelve, is chosen.","Holub schickte sein Angebot am 10. Juni 1866. Gebaut wurde die Uhr danach nie, eine Inbetriebnahme gab es also nicht. Die Uhrzeit zwölf ist gewählt."]},"1866-prokes":{at:[1866,2,25,10.25],kind:"local",word:"design",line:["Den zprávy o Prokešově nabídce. Orloj podle ní nevznikl.","The day of the report on Prokeš’s offer. The clock was never built to it.","Der Tag des Berichts über Prokešs Angebot. Gebaut wurde die Uhr danach nie."],more:["Dřevěný model datovaný není. Komise 25. února 1866 psala o Prokešově nabídce na opravu orloje a doporučila pozvat Holuba. Že k nabídce patřil právě tento model, je domněnka: kalendář na něm začíná až rokem 1870. Hodina 10.15 je zvolená.","The wooden model is not dated. On 25 February 1866 the committee reported on Prokeš’s offer to repair the clock and recommended inviting Holub. That this model belonged to the offer is conjecture: its calendar does not begin until 1870. The hour, 10:15, is chosen.","Das Holzmodell ist nicht datiert. Am 25. Februar 1866 berichtete die Kommission über Prokešs Angebot, die Uhr zu reparieren, und empfahl, Holub einzuladen. Dass gerade dieses Modell zum Angebot gehörte, ist eine Vermutung: Der Kalender darauf beginnt erst mit dem Jahr 1870. Die Uhrzeit 10.15 ist gewählt."]},1881:{at:[1881,11,29,10.133333333333333],kind:"mean",word:"design",line:["Den Holubova dopisu o návrhu. Orloj podle něj nevznikl.","The day of Holub’s letter on the design. The clock was never built to it.","Der Tag von Holubs Brief zum Entwurf. Gebaut wurde die Uhr danach nie."],more:["Holub 29. listopadu 1881 psal purkmistrovi, jak práce na návrhu pokračuje. Odevzdat ho měl do konce roku. Orloj podle něj nevznikl, žádné uvedení do provozu proto není. Hodina 10.08 je zvolená.","On 29 November 1881 Holub wrote to the mayor how the work on the design was going. He was to deliver it by the end of the year. The clock was never built to it, so it was never put into service. The hour, 10:08, is chosen.","Am 29. November 1881 schrieb Holub dem Bürgermeister, wie die Arbeit am Entwurf vorangeht. Abliefern sollte er ihn bis zum Jahresende. Gebaut wurde die Uhr danach nie, eine Inbetriebnahme gab es also nicht. Die Uhrzeit 10.08 ist gewählt."]},1898:{at:[1898,5,22,10.25],kind:"zone",word:"service",line:["Den slavnostního odhalení. Hodina je zvolená.","The day of the ceremonial unveiling. The hour is chosen.","Der Tag der feierlichen Enthüllung. Die Uhrzeit ist gewählt."],more:["Orloj byl odhalen v neděli 22. května 1898. V kolik hodin, prameny, které známe, nepíšou. Čas 10.15 je zvolený.","The clock was unveiled on Sunday 22 May 1898. The sources we know do not give the hour. The time 10:15 is chosen.","Die Uhr wurde am Sonntag, dem 22. Mai 1898, enthüllt. Die Stunde nennen die uns bekannten Quellen nicht. Die Uhrzeit 10.15 ist gewählt."]},1926:{at:[1926,7,1,10.25],kind:"zone",word:"service",line:["Zástupné datum. Přemalba je z let 1925 až 1927, den neznáme.","A stand-in date. The repainting dates from 1925 to 1927, the day is not known.","Ein Ersatzdatum. Die Neubemalung stammt von 1925 bis 1927, der Tag ist nicht bekannt."],more:["Jano Köhler orloj přemaloval v letech 1925 až 1927. Kdy byla nová podoba předána, nevíme. Datum 1. července 1926 i hodina 10.15 jsou zvolené.","Jano Köhler repainted the clock from 1925 to 1927. When the new state was handed over is not known. The date, 1 July 1926, and the hour, 10:15, are chosen.","Jano Köhler bemalte die Uhr in den Jahren 1925 bis 1927 neu. Wann die neue Fassung übergeben wurde, wissen wir nicht. Das Datum 1. Juli 1926 und die Uhrzeit 10.15 sind gewählt."]},1955:{at:[1955,5,9,11],kind:"watch",word:"service",line:["Slavnostní odhalení v 11 hodin, podle knihy Jana Drábka.","The ceremonial unveiling at 11 o’clock, according to the book by Jan Drábek.","Die feierliche Enthüllung um 11 Uhr, nach dem Buch von Jan Drábek."],more:["Orloj byl odhalen v pondělí 9. května 1955 v 11 hodin dopoledne. Datum i hodinu uvádí Jan Drábek v knize Olomoucký orloj z roku 1957.","The clock was unveiled on Monday 9 May 1955 at 11 in the morning. Both the date and the hour come from Jan Drábek’s book Olomoucký orloj of 1957.","Die Uhr wurde am Montag, dem 9. Mai 1955, um 11 Uhr vormittags enthüllt. Datum und Uhrzeit nennt Jan Drábek in seinem Buch Olomoucký orloj von 1957."]},2027:{at:[2026,12,31,15.25],kind:"watch",word:"design",line:["Den, kdy si orloj vymyslela umělá inteligence. Nikdy nevznikl.","The day artificial intelligence made the clock up. It was never built.","Der Tag, an dem sich eine künstliche Intelligenz die Uhr ausdachte. Gebaut wurde sie nie."],more:["Orloj 2027 je vymyšlený. Umělá inteligence ho navrhla 31. prosince 2026 odpoledne, nikdy nevznikl a nikdo ho stavět nechce. Hodina 15.15 je zvolená.","The clock of 2027 is invented. Artificial intelligence designed it on the afternoon of 31 December 2026; it was never built and nobody means to build it. The hour, 15:15, is chosen.","Die Uhr von 2027 ist erfunden. Eine künstliche Intelligenz entwarf sie am Nachmittag des 31. Dezember 2026; gebaut wurde sie nie, und niemand hat es vor. Die Uhrzeit 15.15 ist gewählt."]}},Px=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Prague",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23"});var nt=(e,t={},...n)=>{let i=document.createElement(e);for(let s in t)if(s in i)i[s]=t[s];else i.setAttribute(s,t[s]);return i.append(...n),i},bd=(e,t)=>(e%t+t)%t,s_=(e,t,n)=>Math.min(n,Math.max(t,e)),ra=(e)=>String(e).padStart(2,"0");function xd({lang:e,id:t,day:n,date:i,low:s,high:r,now:a,moved:o,step:l,keys:h=[],plain:c,still:d,from:u=s,speed:m=1}){let v=(q)=>document.querySelector(q),_=(q)=>e()==="cs"?q.replace(/(^|[\s(„])((?:[kosuvzaiKOSUVZAI] )+)/g,(ne,Ue,Xe)=>Ue+Xe.replace(/ /g," ")):q,f=(q)=>_(q[{cs:0,en:1,de:2}[e()]]),p=!c&&!d,E=()=>{let[q,ne,Ue,Xe]=yl[t()].at;return n(q,ne,Ue)+Xe/24},x=p?a():u,w=!d&&!matchMedia("(prefers-reduced-motion: reduce)").matches,I=p?"now":"",k=0,C=[],O=(q,ne)=>(C.push([q,ne]),q),S=(q,ne)=>(q.onclick=ne,q),b=(q)=>{w=q&&!d,W.textContent=f(ii[w?"pause":"start"])},A=(q)=>{m=q;for(let ne of re)ne.setAttribute("aria-pressed",+ne.dataset.speed===q)},F=(q)=>{if(I=q,!p)return;let ne=yl[t()];z.setAttribute("aria-pressed",q==="now"),Y.setAttribute("aria-pressed",q==="own"),ee.textContent=f(q==="own"?ne.line:yd[ne.kind][0])},V=(q,ne)=>{x=s_(q,s,r),we(ne),o(x,ne)},B=(q)=>{F(""),V(q,!0)},Z=(q)=>{F(q),A(1),b(!0),V(q==="now"?a():E(),!0)},W=S(nt("button",{id:"hrat",className:"hlavni"}),()=>b(!w)),Q=nt("span",{id:"den"}),H=nt("span",{id:"hodina"}),z=S(O(nt("button",{id:"dnes"}),"now"),()=>Z("now")),Y=S(nt("button",{id:"puvodni"}),()=>Z("own")),ee=nt("p",{id:"okamzik","aria-live":"polite"}),re=n_.map((q)=>{let ne=S(nt("button",{textContent:q+"×"}),()=>{A(q),b(!0)});return ne.dataset.speed=q,ne}),ue=(q,ne,...Ue)=>{let Xe=nt("div",{id:q,className:"dily",role:"group"},...Ue);return Xe.dataset.word=ne,Xe},xe=[...p?[ue("okamziky","moments",z,Y)]:[],ue("rychlost","speed",...re)];v("#ovladac").prepend(W,...xe.slice(0,-1),nt("div",{id:"cas"},Q,H),xe.at(-1),...p?[ee]:[]);let G=nt("input",{type:"date",id:"datum"}),U=nt("input",{type:"time",id:"hodiny"}),K=nt("p",{id:"druh",className:"pozn"}),ae=nt("p",{id:"okamzik-vic",className:"pozn"});if(p){let q=(ne)=>i(ne).toISOString().slice(0,10);G.min=q(s),G.max=q(r),G.oninput=()=>{let[ne,Ue,Xe]=G.value.split("-").map(Number),tt=Ue&&Xe?n(ne,Ue,Xe):NaN;if(tt>=Math.floor(s)&&tt<=r)B(tt+bd(x,1))},U.oninput=()=>{let[ne,Ue]=U.value.split(":").map(Number);if(Ue>=0)B(Math.floor(x)+(ne*60+Ue)/1440)},v("#kdy").append(O(nt("h3"),"when"),nt("div",{className:"pole"},O(nt("label",{htmlFor:"datum"}),"date"),G,O(nt("label",{htmlFor:"hodiny"}),"hour"),U),nt("div",{className:"rada ctyri",style:"margin-top:.6rem"},...[[-30,"m30"],[-1,"m1"],[1,"p1"],[30,"p30"]].map(([ne,Ue])=>{let Xe=S(O(nt("button"),Ue),()=>B(x+ne));return Xe.dataset.add=ne,Xe})),K,ae)}else v("#kdy").hidden=!0;let ve=v("#napoveda>dl"),Se=(...q)=>nt("dt",{},...q.flatMap((ne,Ue)=>Ue?[" ",nt("kbd",{textContent:ne})]:[ne.nodeType?ne:nt("kbd",{textContent:ne})])),ye=(q,ne)=>ve.append(q.tagName==="DT"?q:nt("dt",{},q),typeof ne==="string"?O(nt("dd"),ne):ne),M=(q)=>O(nt("dt"),q);ye(M("hDrag"),"hDragT"),ye(M("hWheel"),"hWheelT");for(let q of[...ve.children].slice(-4))q.className="mys";ye(M("hOver"),"hOverT");let pe=nt("dt"),Me=nt("dd");if(p)ye(M("now"),"hNow"),ve.append(pe,Me);if(!d)ye(Se(O(nt("kbd"),"hSpace")),"hSpaceT");ye(Se("←","→"),"hArrows");let Ce=h.map(([q,ne])=>{let Ue=nt("dd");return ye(Se(q),Ue),[Ue,ne]});ye(Se("O"),"hO"),ye(Se("F"),"hF"),O(v("#napoveda>h2"),"help"),O(v("#napoveda form button"),"done"),addEventListener("keydown",(q)=>{let ne=document.activeElement,Ue=q.key.toLowerCase(),Xe=h.find((tt)=>tt[0].toLowerCase()===Ue);if(q.ctrlKey||q.metaKey||q.altKey||/INPUT|TEXTAREA|SELECT/.test(ne.tagName)||v("#napoveda").open)return;if(q.code==="Space"&&ne.tagName!=="BUTTON")b(!w);else if(Ue==="arrowright")l(1);else if(Ue==="arrowleft")l(-1);else if(Ue==="o")v("#panel-btn").click();else if(Ue==="f")v("#cela").click();else if(Xe)Xe[2]();else return;q.preventDefault()});function we(q){let ne=performance.now();if(!q&&ne-k<120)return;k=ne;let Ue=(se,J,Te)=>{if(se[J]!==Te)se[J]=Te};if(d)return;if(c)return Ue(H,"textContent",c(x));let Xe=x+0.000000011574074074074074,tt=Math.floor(bd(Xe,1)*86400),T=Math.floor(tt/3600),g=Math.floor(tt/60)%60,N=i(Xe),te=(se)=>N.toLocaleDateString(i_[e()],{...se,timeZone:"UTC"});if(Ue(H,"textContent",`${T}:${ra(g)}:${ra(tt%60)}`),Ue(Q,"textContent",te({day:"numeric",month:"short",year:"numeric"})),Ue(v("#h-datum"),"textContent",te({weekday:"long",day:"numeric",month:"long",year:"numeric"})),document.activeElement!==G)Ue(G,"value",N.toISOString().slice(0,10));if(document.activeElement!==U)Ue(U,"value",`${ra(T)}:${ra(g)}`)}function We(){for(let[q,ne]of C)q.textContent=f(ii[ne]);for(let[q,ne]of Ce)q.textContent=f(ne);for(let q of xe)q.setAttribute("aria-label",f(ii[q.dataset.word]));if(re.at(-1).textContent=f(ii.perday),p){let q=yl[t()];Y.textContent=pe.textContent=f(ii[q.word]),Me.textContent=f(ii[q.word==="design"?"hDesign":"hService"]);for(let[ne,Ue,Xe]of[[K,ii.kind,yd[q.kind][1]],[ae,ii[q.word],q.more]])ne.replaceChildren(nt("b",{textContent:f(Ue)+": "}),f(Xe))}F(I),b(w),we(!0)}return A(m),{play:b,speeds:A,go:B,words:We,get D(){return x},get run(){return w},get speed(){return m},get lit(){return I},state(){if(I==="own")V(E(),!0);We()},tick(q){if(I&&w&&m!==1)F("");if(I==="now"&&!w&&Math.abs(a()-x)>0.0006944444444444445)F("");if(!w)return!1;let ne=I==="now"?a():x+q*m/86400;if(ne>r)b(!1);return V(ne),!0}}}function bl(e){e.style.removeProperty("--radek");let t=document.createRange();t.selectNodeContents(e);let n=[...t.getClientRects()];if(n.length>1)e.style.setProperty("--radek",Math.ceil(Math.max(...n.map((i)=>i.right))-Math.min(...n.map((i)=>i.left))+1)+"px")}var r_={1575:1575,1662:1662,1747:1747,"1881-gotika":1881,1881:1881,1898:1898,1926:1926,2027:2027},us={music:["Hudba","Music","Musik"],sounds:["Hudba hraje","Music is playing","Musik läuft"],pieces:["Skladby","Pieces","Stücke"],made:["Zvuk vytváří prohlížeč výpočtem, není to nahrávka.","The sound is computed by the browser, it is not a recording.","Den Klang berechnet der Browser, es ist keine Aufnahme."],loading:["Načítám hudbu…","Loading the music…","Musik wird geladen…"],failed:["Hudbu se nepodařilo načíst.","The music could not be loaded.","Die Musik konnte nicht geladen werden."],again:["Zkusit znovu","Try again","Erneut versuchen"]},Sd={"1881-gotika":["Zvonkohru s 37 zvony navrhl až na podzim 1881 k renesančnímu líci, u gotického návrhu je tedy domněnkou i ona.","He designed the carillon of 37 bells only in the autumn of 1881 for the Renaissance front, so with the Gothic design the carillon itself is a conjecture too.","Das Glockenspiel mit 37 Glocken entwarf er erst im Herbst 1881 für die Renaissancefassade, beim gotischen Entwurf ist also auch das Glockenspiel selbst eine Vermutung."]};var Jt=(e,t,...n)=>{let i=Object.assign(document.createElement(e),t);return i.append(...n),i},wd=(e)=>{let t=document.createElementNS("http://www.w3.org/2000/svg","svg"),n=document.createElementNS("http://www.w3.org/2000/svg","path");return t.setAttribute("viewBox","0 0 24 24"),t.setAttribute("aria-hidden","true"),n.setAttribute("d",e),t.append(n),t};function Md({lang:e,id:t}){let n=(A)=>document.querySelector(A),i=document.documentElement,s=()=>({cs:0,en:1,de:2})[e()],r=(A)=>e()==="cs"?A.replace(/(^|[\s(„])((?:[kosuvzaiKOSUVZAI] )+)/g,(F,V,B)=>V+B.replace(/ /g," ")):A,a=(A)=>r(A[s()]),o=i.dataset.hudba,l=()=>o&&r_[t()],h=Jt("button",{id:"hudba-btn",className:"ikona",hidden:!0},wd("M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z")),c=Jt("button",{hidden:!0}),d=Jt("div",{className:"list",hidden:!0}),u=null,m=null,v=!1,_=null,f=[],p=0;c.setAttribute("role","tab"),c.setAttribute("aria-selected","false"),c.dataset.tab="hudba",d.setAttribute("role","tabpanel"),d.dataset.panel="hudba",n("[data-tab=cas]").after(c),n("[data-panel=cas]").after(d),n("#panel-btn").after(h);let E=()=>c.getAttribute("aria-selected")==="true",x=()=>document.body.classList.contains("bez-panelu");h.onclick=()=>{if(!x()&&E())return n("#panel-btn").click();if(x())n("#panel-btn").click();c.click()},c.addEventListener("click",w);async function w(){if(u||m||!l())return;v=!1,m=import(new URL(o,document.baseURI).href),O();try{u=await m,_=u.music(),_.onchange=C}catch(A){console.error(A),v=!0}m=null,O()}let I=()=>_?.stop();function k(A){let F=_.playing;if(F&&F.piece===A)return I();try{if(navigator.audioSession)navigator.audioSession.type="playback"}catch{}_.play(l(),A)}function C(){cancelAnimationFrame(p);let A=_?.playing||null,F=a(us[A?"sounds":"music"]);if(h.classList.toggle("hraje",!!A),h.getAttribute("aria-label")!==F)h.setAttribute("aria-label",F);if(f.forEach(({b:V,p:B,bar:Z},W)=>{let Q=A?.piece===W;if(V.getAttribute("aria-pressed")!==String(Q))V.setAttribute("aria-pressed",Q),B.setAttribute("d",Q?"M6 6h12v12H6z":"M7 4.5v15l12-7.5z");Z.style.width=Q?Math.min(100,100*Math.max(0,A.at)/A.length)+"%":0}),A)p=requestAnimationFrame(C)}function O(){let A=l(),F=(B)=>Jt("p",{className:"pozn",textContent:B});if(f=[],!A)return d.replaceChildren();if(!u){let B=Jt("button",{textContent:a(us.again)});return B.onclick=w,d.replaceChildren(Jt("section",{},F(a(us[v?"failed":"loading"])),...v?[Jt("div",{className:"rada",style:"margin-top:.6rem"},B)]:[]))}let V=u.VERSIONS[A];f=V.pieces.map((B,Z)=>{let[W,Q]=u.title(B,s()).split(" · "),H=wd("M7 4.5v15l12-7.5z"),z=Jt("i"),Y=Jt("button",{className:"skladba"},H,Jt("span",{textContent:r(W)}),...Q?[Jt("small",{textContent:Q})]:[],z);return Y.setAttribute("aria-pressed","false"),Y.onclick=()=>k(Z),{b:Y,bar:z,p:H.firstChild}}),d.replaceChildren(Jt("section",{},Jt("h3",{textContent:a(us.pieces)}),F(r(V.note[e()])),...Sd[t()]?[F(a(Sd[t()]))]:[],Jt("div",{className:"skladby"},...f.map((B)=>B.b)),F(a(us.made)))),C()}function S(){c.textContent=a(us.music),O(),C()}function b(){I();let A=l();if(i.toggleAttribute("data-skladby",!!A),h.hidden=c.hidden=!A,!A&&E())n("[data-tab=cas]").click();if(S(),A&&E())w()}return document.addEventListener("visibilitychange",()=>{if(document.hidden)I()}),addEventListener("pagehide",I),{words:S,state:b,stop:I,get player(){return _}}}var a_=["Zpět z celé obrazovky","Leave full screen","Vollbild beenden"],o_=2500;function l_(e,t){let n=(o,l,h)=>{let c=Math.max(-h,o-l),d=Math.min(h,o+l);return d-c>0.5*Math.min(h,l)?[(c+d)/2,(d-c)/2]:[0,h]},[i,s]=n(t[0],t[2],e[0]),[r,a]=n(t[1],t[3],e[1]);return[i,r,s,a]}var h_=(e,t,n,i)=>Math.max(t,e/n)/i;function Td({lang:e,cam:t,orb:n,help:i,size:s,covered:r,whole:a,hold:o,again:l}){let h=(U)=>document.querySelector(U),c=document.documentElement,d=h("#scena"),u=h("#cela"),m=Object.assign(document.createElement("button"),{id:"cela-zpet",type:"button",className:"ikona"});m.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>',d.append(m);let v=!1,_=!1,f=null,p=null,E=!1,x=0,w=null,I=0,k=!1,C=null,O=()=>Math.tan(t.fov/2*Math.PI/180),S=new P,b=new P,A=new P,F=new P,V=()=>{t.updateMatrixWorld(),t.matrixWorld.extractBasis(S,b,A)};function B(){let U=d.getBoundingClientRect(),[K,ae]=r(U),ve=O(),Se=t.position.distanceTo(n.target);if(V(),f)return{at:new P(...f.at),w:f.w/2*1.05,h:f.h/2*1.05};let ye=n.target.clone().addScaledVector(b,-Se*ve*ae),M=[Se*ve*(U.width-K)/U.height,Se*ve*(1-ae)];F.set(...a[0]).sub(ye);let pe=Se/Math.max(Se/4,Se-F.dot(A)),[Me,Ce]=a[1],[we,We,q,ne]=l_(M,[F.dot(S)*pe,F.dot(b)*pe,(Math.abs(S.x)*Me+Math.abs(S.y)*Ce)/2*pe,(Math.abs(b.x)*Me+Math.abs(b.y)*Ce)/2*pe]);return{at:ye.addScaledVector(S,we).addScaledVector(b,We),w:q,h:ne}}function Z(U,K){if(V(),K>n.maxDistance)w.mine=n.maxDistance=K;t.far=Math.max(w.far,K+110),n.target.copy(U),t.position.copy(U).addScaledVector(A,K),t.updateProjectionMatrix(),n.update()}function W(){if(!E)return Z(p.at,h_(p.w,p.h,t.aspect,O()));let U=x/Math.min(1,t.aspect);if(Math.abs(U-t.position.distanceTo(n.target))>0.000001*U)Z(n.target.clone(),U)}let Q=()=>{let U=n.enableDamping;n.enableDamping=!1,n.update(),n.enableDamping=U};function H(){if(clearTimeout(I),!v)return;if(k)k=!1,delete c.dataset.klid;I=setTimeout(()=>{k=!0,c.dataset.klid=""},o_)}function z(){if(v||h("dialog[open]"))return;let U=o();Q(),p=B(),E=!1,w={eye:t.position.clone(),at:n.target.clone(),stop:f,notes:U,far:t.far,limit:n.maxDistance,mine:null,looked:!1,focus:document.activeElement,rolled:[...document.querySelectorAll("body *")].filter((ae)=>ae.scrollTop||ae.scrollLeft).map((ae)=>[ae,ae.scrollTop,ae.scrollLeft])},v=!0,i.quiet(!0),c.dataset.cela="",s(),m.focus({preventScroll:!0}),H();let K=c.requestFullscreen||c.webkitRequestFullscreen;if(!K||!(document.fullscreenEnabled??document.webkitFullscreenEnabled))return;Promise.resolve().then(()=>K.call(c,{navigationUI:"hide"})).then(()=>{if(_=!!Y(),!v&&_)ee()},()=>{})}let Y=()=>document.fullscreenElement||document.webkitFullscreenElement,ee=()=>{_=!1,(document.exitFullscreen||document.webkitExitFullscreen).call(document)?.catch?.(()=>{})};function re(){if(!v)return;if(v=!1,clearTimeout(I),k=!1,delete c.dataset.klid,delete c.dataset.cela,Q(),t.far=w.far,w.mine!==null&&n.maxDistance===w.mine)n.maxDistance=w.limit;if(w.notes(),Y())ee();if(f=w.looked?f:w.stop,s(),w.looked)l();else t.position.copy(w.eye),n.target.copy(w.at),n.update();(w.focus?.isConnected&&w.focus!==document.body?w.focus:u).focus({preventScroll:!0});let U=((K)=>()=>{if(!v)for(let[ae,ve,Se]of K)ae.scrollTop=ve,ae.scrollLeft=Se})(w.rolled);U(),addEventListener("resize",U),setTimeout(()=>removeEventListener("resize",U),1000),setTimeout(()=>{if(!v)i.quiet(!1)},500)}u.onclick=z;for(let U of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(U,()=>{if(Y())_=v;else if(_)_=!1,re()});m.addEventListener("pointerdown",()=>{C=k},!0),m.onclick=(U)=>{if(C&&U.detail)return C=null,H();re()};let ue=()=>{if(v&&E)x=t.position.distanceTo(n.target)*Math.min(1,t.aspect)};n.addEventListener("start",()=>{if(f=null,v)E=!0,ue()}),n.addEventListener("change",ue);let xe=-1,G=-1;d.addEventListener("pointermove",(U)=>{if(U.clientX!==xe||U.clientY!==G){if(xe=U.clientX,G=U.clientY,v)H()}},!0);for(let U of["pointerdown","pointerup","wheel"])d.addEventListener(U,()=>{if(v)setTimeout(H)},{capture:!0,passive:!0});return addEventListener("keydown",(U)=>{let K=U.key.toLowerCase()==="f"&&!U.ctrlKey&&!U.metaKey&&!U.altKey;if(K&&U.repeat)return U.stopImmediatePropagation();if(!v)return;if(H(),U.key==="Escape"||K)U.preventDefault(),re();U.stopImmediatePropagation()},!0),{get on(){return v},fit:W,enter:z,leave:re,framed(U,K,ae){if(f={at:U,w:K,h:ae},v)w.looked=!0,E=!1,p={at:new P(...U),w:K/2*1.05,h:ae/2*1.05}},words(){let U=a_[{cs:0,en:1,de:2}[e()]];m.setAttribute("aria-label",U),m.title=U+" (Esc)"}}}var xl=["Líc","Front","Schauseite"],c_={stroj:{h:["Stroj a soukolí","Movement and wheels","Uhrwerk und Räder"],b:[xl,["Líc i stroj","Front and movement","Schauseite und Werk"],["Jen stroj","Movement only","Nur Werk"]]},stroje:{h:["Stroje a soukolí","Works and wheels","Werke und Räder"],b:[xl,["Líc i stroje","Front and works","Schauseite und Werke"],["Jen stroje","Works only","Nur Werke"]]},kola:{h:["Kola za lícem","Wheels behind the front","Räder hinter der Schauseite"],b:[xl,["Líc i kola","Front and wheels","Schauseite und Räder"],["Jen kola","Wheels only","Nur Räder"]]},1881:{h:["Stroje a soukolí","Machines and wheels","Werke und Räder"],b:[["Průčelí","Front","Schauseite"],["Průčelí i stroje","Front and machines","Schauseite und Werke"],["Jen stroje","Machines only","Nur Werke"]]}},d_=["lic","oba","stroj"];function Ad({lang:e,kind:t,put:n}){let i=(c)=>document.querySelector(c),s=(c,d,...u)=>{let m=Object.assign(document.createElement(c),d);return m.append(...u),m},r=matchMedia("(max-width: 800px) and (min-height: 521px)"),a=s("h3",{id:"ukazat-nadpis"}),o=d_.map((c)=>{let d=s("button",{type:"button"});return d.dataset.ukaz=c,d}),l=s("div",{className:"dily"},...o),h=null;l.setAttribute("role","group"),l.setAttribute("aria-labelledby",a.id),i("#zalozky").after(s("section",{id:"ukazat"},a,l));for(let c of o)c.onclick=()=>{if(c.dataset.ukaz===h)return;if(r.matches)i("#panel-btn").click(),i("#panel-btn").focus();n(c.dataset.ukaz)};return{words(){let c=(u)=>u[{cs:0,en:1,de:2}[e()]].replace(/(^|\s)i /g,"$1i "),d=c_[t];a.textContent=c(d.h),o.forEach((u,m)=>{u.textContent=c(d.b[m])})},light(c,d){h=d?null:c;for(let u of o){let m=String(u.dataset.ukaz===c);if(u.getAttribute("aria-pressed")!==m)u.setAttribute("aria-pressed",m)}}}}function kd(){let e=(a)=>document.querySelector(a),t=matchMedia("(min-width: 801px) and (min-height: 521px)"),n=Object.assign(document.createElement("div"),{id:"police"}),i=["#ukazat","#pohled"].map(e).filter(Boolean).map((a)=>{let o=document.createComment("");return a.before(o),[a,o]}),s=!1,r=()=>{let a=t.matches&&document.body.classList.contains("bez-panelu");if(a!==s)for(let[o,l]of i)if(a)n.append(o);else l.after(o);s=a};e("#vpravo").append(n),r(),t.addEventListener("change",r),new MutationObserver(r).observe(document.body,{attributes:!0,attributeFilter:["class"]})}var fs=new P,Ed=new ot;function Sl(e,t){let n=new Set;t.updateMatrixWorld();for(let i of e)i.updateMatrixWorld(!0),i.traverse((s)=>{if(!s.isMesh||!s.visible)return;let r=s.geometry.attributes.position,a=Math.max(1,Math.floor(r.count/3000));Ed.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(s.matrixWorld);for(let o=0;o<r.count;o+=a)if(fs.fromBufferAttribute(r,o).applyMatrix4(Ed),Math.abs(fs.x)<1&&Math.abs(fs.y)<1&&Math.abs(fs.z)<1)n.add(Math.floor((fs.x+1)*6)+12*Math.floor((fs.y+1)*6))});return n.size/144}var Rd=0.07;var Cd={title:["Barokní orloj v olomoucké radnici","The Baroque clock of the Olomouc town hall","Die barocke Uhr am Olmützer Rathaus"],back:["Všechny podoby orloje","All versions of the clock","Alle Fassungen der Uhr"],name1747:["Tereziánský orloj, 1747","The clock under Maria Theresa, 1747","Die Uhr unter Maria Theresia, 1747"],name1811:["Briegelův orloj, 1811","Briegel’s clock, 1811","Briegels Uhr, 1811"],over:["Orloj v olomoucké radnici","The clock of the Olomouc town hall","Die Uhr am Olmützer Rathaus"],states:["Podoba orloje","State of the clock","Zustand der Uhr"],loading:["Načítám model…","Loading the model…","Modell wird geladen…"],failed:["Model se nepodařilo načíst. Zkuste stránku obnovit.","The model could not be loaded. Please reload the page.","Das Modell konnte nicht geladen werden. Bitte die Seite neu laden."],ruler:["Vládce dne","Ruler of the day","Tagesregent"],sunin:["Slunce ve znamení","Sun in the sign of","Sonne im Zeichen"],age:["Stáří Měsíce","Age of the Moon","Mondalter"],controls:["Ovládání","Controls","Steuerung"],close:["Zavřít ovládání","Close the controls","Steuerung schließen"],parts:["Části ovládání","Parts of the controls","Teile der Steuerung"],theme:["Světlý nebo tmavý vzhled","Light or dark appearance","Helles oder dunkles Aussehen"],full:["Celá obrazovka","Full screen","Vollbild"],help:["Nápověda","Help","Hilfe"],tour:["Prohlídka","Tour","Rundgang"],stops:["Zastávky prohlídky","Stops of the tour","Stationen des Rundgangs"],prev:["Předchozí zastávka","Previous stop","Vorige Station"],next:["Další zastávka","Next stop","Nächste Station"],nth:["Zastávka {0} z {1}","Stop {0} of {1}","Station {0} von {1}"],note:["Polohy ručiček jsou dnešní výpočet, ne doklad o chodu původního stroje.","The positions of the hands are computed today; they are no evidence of how the original movement ran.","Die Stellungen der Zeiger sind heute berechnet und kein Beleg für den Gang des ursprünglichen Werks."],tabTime:["Čas","Time","Zeit"],tabModel:["O modelu","About the model","Zum Modell"],shows:["Co orloj právě ukazuje","What the clock shows now","Was die Uhr gerade zeigt"],rHour:["Hodina na astrolábu","Hour on the astrolabe","Stunde am Astrolabium"],rThird1747:["Naposledy odbilo","Last struck","Zuletzt geschlagen"],rThird1811:["Sekundy","Seconds","Sekunden"],rDay:["Den v kalendáři","Day in the calendar","Tag im Kalender"],rMoon:["Fáze Měsíce","Phase of the Moon","Mondphase"],whatis:["Co model ukazuje","What the model shows","Was das Modell zeigt"],moves:["Co se hýbe a co ne","What moves and what does not","Was sich bewegt und was nicht"],moves1:["Ručky, měsíční koule, síť hvězd, kalendář, kotouč vládců dnů a Měsíc v okně se otáčejí tak, jak to popisují prameny nebo jak plyne z dochovaných kusů. Kde se smysl nebo krok nezachoval, je zvolený dnes: kotouč vládců dnů například přeskakuje o půlnoci.","The hands, the Moon ball, the net of stars, the calendar, the disc of the rulers of the days and the Moon in the window turn as the sources describe or as follows from the surviving pieces. Where the sense or the step is not recorded it is a present-day choice: the disc of the rulers, for example, jumps at midnight.","Zeiger, Mondkugel, Sternennetz, Kalender, Scheibe der Tagesregenten und der Mond im Fenster drehen sich so, wie es die Quellen beschreiben oder wie es aus den erhaltenen Stücken folgt. Wo Drehsinn oder Schritt nicht überliefert sind, ist es eine heutige Wahl: Die Scheibe der Regenten springt zum Beispiel um Mitternacht."],moves2:["Figury, andělé a zvonky stojí. Prameny píšou, že se hýbaly, ale ne jak.","The figures, the angels and the bells stand still. The sources say that they moved, but not how.","Figuren, Engel und Glocken stehen still. Die Quellen schreiben, dass sie sich bewegten, aber nicht wie."],later:["Stav v roce 1863","The state in 1863","Der Zustand 1863"],credits:["Autor a použitá díla","Author and works used","Urheber und verwendete Werke"],author:["© 2026–2027 David Knespl. Prameny: Vlastivědné muzeum v Olomouci (dochované kusy a fotografie orloje z roku 1863), popisy z let 1746 a 1813, akvarel J. V. Fischera z roku 1805.","© 2026–2027 David Knespl. Sources: Regional Museum in Olomouc (surviving pieces and the photograph of the clock from 1863), descriptions of 1746 and 1813, a watercolour by J. V. Fischer of 1805.","© 2026–2027 David Knespl. Quellen: Heimatkundliches Museum in Olmütz (erhaltene Stücke und die Fotografie der Uhr von 1863), Beschreibungen von 1746 und 1813, ein Aquarell von J. V. Fischer von 1805."],lib:["Prostor vykresluje knihovna three.js (licence MIT). Písmo na ciferníku vládců dnů je Yfrak od Yannise Haralambouse (licence SIL OFL 1.1).","The scene is drawn by the three.js library (MIT licence). The lettering on the dial of the rulers of the days is Yfrak by Yannis Haralambous (SIL OFL 1.1 licence).","Den Raum zeichnet die Bibliothek three.js (MIT-Lizenz). Die Schrift auf dem Zifferblatt der Tagesregenten ist Yfrak von Yannis Haralambous (Lizenz SIL OFL 1.1)."],hP:["přepne podobu 1747 a 1811","switches between 1747 and 1811","wechselt zwischen 1747 und 1811"],display:["Zobrazení","Display","Anzeige"],aGrille:["Skrýt mříž","Hide railing","Gitter ausblenden"],aGrilleBack:["Zobrazit mříž","Show railing","Gitter einblenden"],aHour:["Hodina za minutu","An hour a minute","Eine Stunde pro Minute"],aStrike:["Na celou hodinu","To the full hour","Zur vollen Stunde"],aMidnight:["Ukázat půlnoc","Show midnight","Mitternacht zeigen"],aDay:["Den za minutu","A day a minute","Ein Tag pro Minute"],aMonth:["O 30 dnů dál","30 days on","30 Tage weiter"],aMoon:["Den za sekundu","A day a second","Ein Tag pro Sekunde"],aWall:["Protější stěna","Opposite wall","Gegenüberliegende Wand"]};var Id=[["nov","new Moon","Neumond"],["dorůstá","waxing crescent","zunehmende Sichel"],["první čtvrť","first quarter","erstes Viertel"],["dorůstá k úplňku","waxing gibbous","zunehmender Mond"],["úplněk","full Moon","Vollmond"],["ubývá po úplňku","waning gibbous","abnehmender Mond"],["poslední čtvrť","last quarter","letztes Viertel"],["ubývá","waning crescent","abnehmende Sichel"]];var zn=Math.PI/180;var Ct=(e,t)=>(e%t+t)%t,Vt=(e)=>Math.sin(e*zn),aa=(e)=>Math.cos(e*zn),ps=(e,t,n,i=0)=>(Date.UTC(2000,t-1,n)+(Date.UTC(e,t-1,n)-Date.UTC(2000,t-1,n))-Date.UTC(2000,0,1))/86400000+i/24,oa=(e)=>new Date(Date.UTC(2000,0,1)+Math.floor(e)*86400000),wl=(e,t)=>[Ct(Math.atan2(Vt(e)*aa(23.5)-Math.tan(t*zn)*Vt(23.5),aa(e))/zn,360),Math.asin(Vt(t)*aa(23.5)+aa(t)*Vt(23.5)*Vt(e))/zn];function la(e){let t=Math.floor(e),n=(e-t)*24,i=t-0.5+(n-1.15)/24,s=357.528+0.9856003*i,r=280.46+0.9856474*i+1.915*Vt(s)+0.02*Vt(2*s),a=218.316+13.176396*i,o=134.963+13.064993*i,l=297.85+12.190749*i,h=93.272+13.22935*i,c=a+6.289*Vt(o)+1.274*Vt(2*l-o)+0.658*Vt(2*l)+0.214*Vt(2*o)-0.186*Vt(s),d=5.128*Vt(h),[u,m]=wl(r,0),[v,_]=wl(c,d),f=15*(n-12),p=u+f,E=oa(e),x=E.getUTCFullYear(),w=x%4===0&&(x%100!==0||x%400===0);return{t:n,H:f,theta:Ct(p,360),dec:m,Hm:Ct(p-v,360),decm:_,phase:Ct(c-r,360),pair:Ct(c-r,720),L:Ct(r,360),week:E.getUTCDay(),day:Math.round((Date.UTC(x,E.getUTCMonth(),E.getUTCDate())-Date.UTC(x,0,1))/86400000)-(w&&E.getUTCMonth()>1?1:0)}}function Pd(e){let t=(e-Date.UTC(2000,0,1))/86400000+0.04791666666666667,n=t-0.04791666666666667-0.5,i=357.528+0.9856003*n,s=280.46+0.9856474*n,r=s+1.915*Vt(i)+0.02*Vt(2*i);return t+(Ct(s-wl(r,0)[0]+180,360)-180)/360}var zd=3.0508474576271185,Ml=(e)=>Ct(e+180,360)-180;function Dd(e){let t=la(e),n=Ml(t.H-t.Hm),i=-180-t.theta+t.H;return{E0:n,R0:i,at:(r)=>{let a=r-0.5-0.04791666666666667,o=n+12.203389830508474*(r-e),l=o+zd*Math.round(Ml(297.85+12.190749*a-o)/zd),h=1.9666666666666666*(l-n),c=-180-(280.46+0.9856474*a),d=h+12*Math.round(-Ml(c-i+0.0410958904109589*h)/0.4931506849315068);return{E:l,k30:d,k6:-9.833333333333334*(l-n),R:i-0.0410958904109589*d}}}}var Tl={d:["Tvar podle dochovaného kusu v muzeu.","Shape after the surviving piece in the museum.","Form nach dem erhaltenen Stück im Museum."],k:["Dochovaný kus, model podle fotografie muzea. Boky a záda doplnil generativní model.","A surviving piece, modelled after the museum’s photograph. A generative model added the sides and the back.","Erhaltenes Stück, nach der Fotografie des Museums modelliert. Seiten und Rücken ergänzte ein generatives Modell."],o:["Tvar odečtený z fotografie z roku 1863.","Shape read from the photograph of 1863.","Form nach der Fotografie von 1863."],a:["Tvar odečtený ze starých vyobrazení.","Shape read from old pictures.","Form nach alten Abbildungen."],h:["Podoba je domněnka.","Its look is conjecture.","Das Aussehen ist eine Vermutung."],s:["Kdo tu stál, je doložené. Podobu vytvořil generativní model.","Who stood here is documented. The look was created by a generative model.","Wer hier stand, ist belegt. Das Aussehen schuf ein generatives Modell."],p:["Postavu dokládají vyobrazení. Podobu vytvořil generativní model.","The figure is known from pictures. The look was created by a generative model.","Die Figur ist durch Abbildungen belegt. Das Aussehen schuf ein generatives Modell."],m:["Námět je doložený. Provedení vytvořil generativní model.","The subject is documented. The execution is by a generative model.","Das Thema ist belegt. Die Ausführung schuf ein generatives Modell."],n:["Dnešní doplněk, bez opory v pramenech.","A present-day addition without support in the sources.","Heutige Ergänzung ohne Grundlage in den Quellen."],t:["Stav z 60. let 19. století podle fotografií. Jak tato část vypadala v době tohoto orloje, není ověřené.","The state of the 1860s after photographs. How this part looked in the time of this clock is not certain.","Zustand der 1860er Jahre nach Fotografien. Wie dieser Teil zur Zeit dieser Uhr aussah, ist nicht gesichert."]};var El=[[/^sd_dno/,"podlaha"],[/^sd_rad_cifernik/,"veznihodiny"],[/^sd_rad_(vezicka|zvonicka|helma|krajka|ochoz|okno_veze|chrlic)/,"vez"],[/^sd_rad_(kram|napis|pilir|bok_kramu|okenice|poprsen|terasa|orel)/,"kram"],[/^sd_rad_(okno|okenka|sklo|vikyr)/,"okno"],[/^sd_rad_(tasky|hreben|uzlabi|vetrak|bedneni|podbiti|zlab)/,"strecha"],[/^sd_rad_/,"radnice"],[/^sd_(stit|svitek|fronton|jehlan|podstavec_|koule_|vaza|krytina_f|lem_stitu|lista_stitu|pas_stitu|pata_stitu|oval_stitu|rimsa_frontonu|telo_rimsy_stitu)/,"stitu"],[/^sd_/,"portal"]],Hx=[[/^mriz_/,"mriz"],...El,[/^ciselnik_ctvrti/,"ctvrti"],[/^ciselnik_hodiny/,"hodiny"],[/^ciselnik_(udery|vteriny)/,"treti"],[/^rucka_hodin/,"r_hodin"],[/^rucka_ctvrti/,"r_ctvrti"],[/^rucka_(uderu|vterin)|^rucka_naboj_1/,"r_treti"],[/^regenti/,"regenti"],[/^kotouc_dne/,"den"],[/^prsten_/,"prsten"],[/^deska_s_mapou/,"mapa"],[/^pole_stred/,"pole"],[/^rete_(kostra|zaplata|pasek|podlozky|nyty_zezadu)/,"kostra"],[/^rete/,"rete"],[/^rucka_slunecni|^slunce_/,"r_slunce"],[/^mesic_koule/,"mkoule"],[/^rucka_mesicni_(kolo|hridel|pouzdro|deska|kryt_kola)/,"prevod"],[/^rucka_mesicni/,"r_mesic"],[/^naboj_rucek/,"naboj"],[/^kalendar_kruh|^kalendar_ruzice/,"kalendar"],[/^kalendar_/,"kalram"],[/^ukazatel/,"ukazatel"],[/^napis_na_soklu|^ram_napisu/,"napis"],[/^sokl/,"sokl"],[/^andel_/,"andel"],[/^kladivko/,"kladivko"],[/^zvonek/,"zvonek"],[/^oblacek/,"oblacek"],[/^portret/,"portret"],[/^rok_/,"rok"],[/^mesic_kryt/,"kryt"],[/^mesic_tvar/,"lunatvar"],[/^mesic_(kotouc|hvezdy|kolo|naboj|osa|otvor)/,"luna"],[/^mesic_/,"mesram"],[/^busta_Augustus/,"augustus"],[/^busta_Caesar/,"caesar"],[/^busta_podstavec/,"baldachyn"],[/^malba_stena_L/,"stena_L"],[/^malba_stena_P/,"stena_P"],[/^malba_zaklenku_L/,"zaklenek_L"],[/^malba_zaklenku_P/,"zaklenek_P"],[/^malba_vrchol/,"vrchol"],[/^malba_luneta/,"luneta"],[/^malba_dole_L/,"dole_L"],[/^malba_dole_P/,"dole_P"],[/^malba_panel|^ram_panelu/,"panel"],[/^malba_pilire|^medailon_pilire/,"pilire"],[/^tabule_verse/,"verse"],[/^napis_inventores/,"inventores"],[/^svaty_vaclav/,"vaclav"],[/^svaty_jiri|^drak/,"jiri"],[/^dva_kralove|^kral_\d/,"kralove"],[/^utek|^josef/,"utek"],[/^madona/,"madona"],[/^muz_s_ruzencem/,"ruzenec"],[/^muz_s_kladivem/,"kladivo"],[/^trubac/,"trubac"],[/^muz_s_provazem|^provaz/,"provaz"],[/^cimbal/,"cimbal"],[/^adam|^eva/,"adam"],[/^strom_s_hadem/,"strom"],[/^stromek_stredni/,"stromek"],[/^zvire_/,"zvirata"],[/^kral_[abc]|^velbloud|^pohunek/,"kralove"],[/^hvezda/,"hvezda"],[/^mestan_strelec/,"strelec"],[/^lancknecht_L|^palice_L/,"lancknecht"],[/^lancknecht_P|^palice_P/,"lancknecht2"],[/^baldachyn|^trasen_baldachyn/,"baldachyn"],[/^sloupek_(toceny|pata|hlavice)/,"toceny"],[/^sloupek_s_koulemi/,"koule"],[/^konzola_[LP]|^rimsa_konzoly/,"konzola"],[/dvirka|dvere/,"dvirka"],[/^(ram_|lista_[LPs]|linka|pole_|spara|koliky|zaves|vypln_vedle)/,"ram"],[/^(galerie|balustrada|kuzelka|hreben|trasen|krajka|spary|police|lista_pod|oblouky_pod|rimsa_pod|tmavy)/,"galerie"],[/^zvonkohra_pozadi|^stredni_vlys/,"zvonkohra"],[/^(patro_|nahore_|vyklenek_|horni_stena|atika|rimsa_horni)/,"patro"],[/^(osteni|rimsa_osteni|lizena)/,"vyklenek"],[/^zadni_stena/,"zadni"],[/^podlaha/,"podlaha"],[/^namesti/,"namesti"]],wn={ctvrti:["o",["Ciferník čtvrtí","Ručka ho oběhne jednou za hodinu, ukazuje tedy čtvrti a minuty."],["Dial of the quarters","Its hand goes round once an hour and so shows the quarters and minutes."],["Zifferblatt der Viertelstunden","Der Zeiger umläuft es einmal in der Stunde und zeigt so Viertel und Minuten."]],r_ctvrti:["d",["Ručka čtvrtí","Oběhne ciferník za hodinu. Který z dochovaných kusů patřil na který ciferník, je domněnka."],["Quarter hand","It goes round in an hour. Which surviving hand belonged to which dial is conjecture."],["Viertelstundenzeiger","Er umläuft das Zifferblatt in einer Stunde. Welcher erhaltene Zeiger zu welchem Zifferblatt gehörte, ist eine Vermutung."]],hodiny:["o",["Hodinový ciferník","Dělí se na dvanáct hodin, ručka ho oběhne dvakrát za den."],["Hour dial","It is divided into twelve hours; the hand goes round twice a day."],["Stundenzifferblatt","Es ist in zwölf Stunden geteilt, der Zeiger umläuft es zweimal am Tag."]],r_hodin:["d",["Hodinová ručka","Oběhne ciferník za dvanáct hodin. Který z dochovaných kusů patřil na který ciferník, je domněnka."],["Hour hand","It goes round in twelve hours. Which surviving hand belonged to which dial is conjecture."],["Stundenzeiger","Er umläuft das Zifferblatt in zwölf Stunden. Welcher erhaltene Zeiger zu welchem Zifferblatt gehörte, ist eine Vermutung."]],treti1747:["a",["Ciferník počtu úderů","Ukazoval, kolik hodin naposledy odbilo. Číslice jsou rozestavěné nerovnoměrně jako zářezy na počítacím kole."],["Dial of the strokes","It showed how many hours had last been struck. The numerals are spaced unevenly, like the notches of a count wheel."],["Zifferblatt der Schläge","Es zeigte, wie viele Stunden zuletzt geschlagen wurden. Die Ziffern stehen ungleich weit voneinander, wie die Einschnitte einer Schlossscheibe."]],r_treti1747:["h",["Ručka počtu úderů","Hodinu stojí na číslici a s dalším bitím bleskově přeskočí na následující. Skok popisuje text z roku 1746."],["Hand of the strokes","It stands on a numeral for an hour and jumps to the next one in a flash when the clock strikes. The jump is described in a text of 1746."],["Zeiger der Schläge","Er steht eine Stunde auf einer Ziffer und springt beim nächsten Schlagen blitzschnell weiter. Den Sprung beschreibt ein Text von 1746."]],treti1811:["o",["Sekundový ciferník","Zavedl ho Briegel při opravě roku 1810 až 1811 místo ciferníku počtu úderů."],["Seconds dial","Briegel introduced it during the repair of 1810–1811 in place of the dial of the strokes."],["Sekundenzifferblatt","Briegel führte es bei der Reparatur von 1810–1811 anstelle des Zifferblatts der Schläge ein."]],r_treti1811:["o",["Sekundová ručka","Oběhne ciferník za minutu. Nedochovala se, model má jehlu z fotografie."],["Seconds hand","It goes round in a minute. It has not survived; the model has the needle seen on the photograph."],["Sekundenzeiger","Er umläuft das Zifferblatt in einer Minute. Er ist nicht erhalten, das Modell zeigt die Nadel der Fotografie."]],regenti1747:["a",["Vládci dnů a planetních hodin","V okénku stál vládce dne, půlkruh udával, která planeta vládne které hodině. Znamení jsou podle akvarelu z roku 1805, jejich pořadí je domněnka. Ručka doložená není, proto se půlkruh nehýbe."],["Rulers of the days and planetary hours","The window showed the ruler of the day, the half circle which planet ruled which hour. The signs follow a watercolour of 1805, their order is conjecture. No hand is documented, so the half circle does not move."],["Regenten der Tage und Planetenstunden","Im Fenster stand der Tagesregent, der Halbkreis gab an, welcher Planet welche Stunde regiert. Die Zeichen folgen einem Aquarell von 1805, ihre Reihenfolge ist eine Vermutung. Ein Zeiger ist nicht belegt, daher bewegt sich der Halbkreis nicht."]],regenti1811:["o",["Vládci dnů","Zjednodušený ciferník po Briegelově opravě: devět polí se znameními sedmi planet. Jak se na něm četlo, prameny nepíšou, proto stojí. Písmo nápisu je kreslené nově."],["Rulers of the days","The simplified dial after Briegel’s repair: nine fields with the signs of the seven planets. The sources do not say how it was read, so it stands still. The lettering is newly drawn."],["Tagesregenten","Das vereinfachte Zifferblatt nach Briegels Reparatur: neun Felder mit den Zeichen der sieben Planeten. Wie man es las, sagen die Quellen nicht, daher steht es still. Die Schrift ist neu gezeichnet."]],den:["m",["Vládce dne","Kotouč se sedmi obrazy se každý den pootočí o sedminu: v neděli Slunce, pak Měsíc, Mars, Merkur, Jupiter, Venuše a v sobotu Saturn."],["Ruler of the day","The disc with seven pictures turns by one seventh every day: the Sun on Sunday, then the Moon, Mars, Mercury, Jupiter, Venus, and Saturn on Saturday."],["Tagesregent","Die Scheibe mit sieben Bildern dreht sich täglich um ein Siebentel: am Sonntag die Sonne, dann Mond, Mars, Merkur, Jupiter, Venus und am Samstag Saturn."]],prsten:["o",["Prstenec 24 hodin","Konec sluneční ručky na něm ukazuje hodinu dne i noci."],["Ring of 24 hours","The end of the Sun hand shows the hour of day and night on it."],["Ring der 24 Stunden","Das Ende des Sonnenzeigers zeigt darauf die Stunde von Tag und Nacht."]],mapa:["h",["Deska astrolábu s mapou Země","Nehybná deska pod sítí s mapou Země a čarami pro šířku Olomouce. Kotouče astrolábu navrhl roku 1574 Paul Fabricius."],["Plate of the astrolabe with a map of the Earth","The fixed plate under the net, with a map of the Earth and lines for the latitude of Olomouc. The discs of the astrolabe were designed by Paul Fabricius in 1574."],["Astrolabscheibe mit Erdkarte","Die feste Scheibe unter dem Netz mit einer Erdkarte und Linien für die Breite von Olmütz. Die Scheiben des Astrolabiums entwarf Paul Fabricius 1574."]],rete:["d",["Rete, síť hvězd","Ukazuje polohu zvěrokruhu a jasných hvězd nad Olomoucí, otočí se jednou za hvězdný den. Měděná síť z roku 1574 se dochovala."],["Rete, the net of stars","It shows the position of the zodiac and the bright stars over Olomouc and turns once in a sidereal day. The copper net of 1574 has survived."],["Rete, das Sternennetz","Es zeigt die Stellung von Tierkreis und hellen Sternen über Olmütz und dreht sich einmal am Sterntag. Das kupferne Netz von 1574 ist erhalten."]],r_slunce:["d",["Sluneční ručka","Oběhne za den, ukazuje hodinu a polohu Slunce ve zvěrokruhu. Ručka je z černého železa, zlacené je jen Slunce. Jeho poškozená místa jsou doplněná, hloubka reliéfu je odhad."],["Sun hand","It goes round in a day and shows the hour and the place of the Sun in the zodiac. The hand is of black iron, only the Sun is gilded. Its damaged parts are made good, and the depth of the relief is an estimate."],["Sonnenzeiger","Er läuft an einem Tag um und zeigt die Stunde und den Ort der Sonne im Tierkreis. Der Zeiger ist aus schwarzem Eisen, nur die Sonne ist vergoldet. Ihre beschädigten Stellen sind ergänzt, die Tiefe des Reliefs ist geschätzt."]],r_mesic:["d",["Měsíční ručka","Ukazuje polohu Měsíce, za Sluncem se denně opozdí asi o 50 minut. Je z černého železa, původní povrch ramene neznáme."],["Moon hand","It shows the place of the Moon and falls behind the Sun by some 50 minutes a day. It is of black iron; the original surface of the arm is not known."],["Mondzeiger","Er zeigt den Ort des Mondes und bleibt täglich etwa 50 Minuten hinter der Sonne zurück. Er ist aus schwarzem Eisen, die ursprüngliche Oberfläche des Arms kennen wir nicht."]],mkoule:["d",["Měsíční koule","Ukazuje fázi: o úplňku je vpředu zlacená polovina s tváří, o novu černá s hvězdami. Otáčí se kolem ručky, jednou od novu k novu. Hůř dochovaná polovina tváře je doplněná souměrně. Hloubka reliéfu je odhad, počet hvězd domněnka."],["Moon ball","It shows the phase: at full Moon the gilded half with the face is in front, at new Moon the black one with stars. It turns about the hand once from new Moon to new Moon. The less well preserved half of the face is completed by symmetry. The depth of the relief is an estimate, the number of stars conjecture."],["Mondkugel","Sie zeigt die Phase: Bei Vollmond steht die vergoldete Hälfte mit dem Gesicht vorn, bei Neumond die schwarze mit Sternen. Sie dreht sich um den Zeiger, einmal von Neumond zu Neumond. Die schlechter erhaltene Hälfte des Gesichts ist symmetrisch ergänzt. Die Tiefe des Reliefs ist geschätzt, die Zahl der Sterne eine Vermutung."]],prevod:["d",["Převod měsíční koule","V pouzdře je kolo se 30 zuby. Odvaluje se po 30 kolíčcích sluneční ručky a hřídelí otáčí koulí. Hloubky dílů jsou domněnka."],["Gear of the Moon ball","In the case is a wheel of 30 teeth. It rolls on the 30 pins of the Sun hand and turns the ball by a shaft. The depths of the parts are conjecture."],["Getriebe der Mondkugel","Im Gehäuse sitzt ein Rad mit 30 Zähnen. Es rollt auf den 30 Stiften des Sonnenzeigers ab und dreht über eine Welle die Kugel. Die Tiefen der Teile sind eine Vermutung."]],kostra:["d",["Kostra rete","Železná obruč s rameny drží čtyři díly sítě pohromadě. Zepředu prosvítá jen u středu a ve dvou okénkách zvířetníku."],["Frame of the rete","An iron hoop with arms holds the four parts of the net together. From the front it shows only near the centre and in two openings of the zodiac."],["Gerüst der Rete","Ein Eisenreif mit Armen hält die vier Teile des Netzes zusammen. Von vorn sieht man ihn nur nahe der Mitte und in zwei Öffnungen des Tierkreises."]],naboj:["h",["Osa ručiček","Na trubce sedí síť hvězd, na ose uvnitř se otáčejí ručky Slunce a Měsíce."],["Axis of the hands","The net of stars sits on a tube; the hands of the Sun and the Moon turn on the axis inside."],["Achse der Zeiger","Auf einem Rohr sitzt das Sternennetz, auf der Achse darin drehen sich Sonnen- und Mondzeiger."]],pole1747:["a",["Střední pole","Malovaná deska kolem astrolábu."],["Central field","The painted board around the astrolabe."],["Mittelfeld","Die bemalte Tafel um das Astrolabium."]],pole1811:["a",["Střední pole s větry","Malovaná deska kolem astrolábu, v rozích čtyři větry. Jejich hlavy vytvořil generativní model podle dobových map."],["Central field with the winds","The painted board around the astrolabe with four winds in the corners. Their heads were made by a generative model after maps of the period."],["Mittelfeld mit den Winden","Die bemalte Tafel um das Astrolabium mit vier Winden in den Ecken. Ihre Köpfe schuf ein generatives Modell nach Karten der Zeit."]],kalendar:["d",["Kalendářní kotouč","Dřevěný kotouč se dny, svátky a stoletou tabulkou od roku 1746 se otočí jednou za rok. Den ukazuje okřídlená postava vlevo."],["Calendar disc","The wooden disc with days, feasts and a hundred-year table from 1746 turns once a year. The winged figure on the left points to the day."],["Kalenderscheibe","Die Holzscheibe mit Tagen, Festen und einer hundertjährigen Tafel ab 1746 dreht sich einmal im Jahr. Den Tag zeigt die geflügelte Figur links."]],kalram:["o",["Rám kalendáře","Pevná deska a obruč kolem otočného kotouče."],["Frame of the calendar","The fixed board and hoop around the turning disc."],["Rahmen des Kalenders","Feste Tafel und Reif um die drehbare Scheibe."]],ukazatel:["p",["Ukazatel kalendáře","Okřídlená postava ukazuje na kotouči dnešní den. Popis z roku 1746 ji nazývá andělem, kresba z roku 1832 má dvě tváře jako Janus."],["Calendar pointer","The winged figure points to the day on the disc. The description of 1746 calls it an angel; a drawing of 1832 gives it two faces, like Janus."],["Kalenderweiser","Die geflügelte Figur zeigt auf der Scheibe den Tag. Die Beschreibung von 1746 nennt sie einen Engel, eine Zeichnung von 1832 gibt ihr zwei Gesichter wie Janus."]],napis:["h",["Nápis na soklu","Znění je z pramenů, písmo a rozvržení jsou kreslené nově."],["Inscription on the plinth","The wording comes from the sources; the lettering and layout are newly drawn."],["Inschrift am Sockel","Der Wortlaut stammt aus den Quellen, Schrift und Aufteilung sind neu gezeichnet."]],mriz:["o",["Mříž před výklenkem","Svislé tyče s hroty a jedním příčníkem. Jestli byla v této době stejná, nevíme."],["Railing in front of the niche","Upright bars with spear points and one cross rail. Whether it was the same at this time is not known."],["Gitter vor der Nische","Senkrechte Stäbe mit Spitzen und einer Querstange. Ob es damals gleich aussah, wissen wir nicht."]],sokl:["o",["Sokl","Nese kalendář a celou dřevěnou stěnu orloje."],["Plinth","It carries the calendar and the whole wooden front of the clock."],["Sockel","Er trägt den Kalender und die ganze hölzerne Schauwand."]],andel:["k",["Anděl zvonkohry","Jeden ze šestnácti řezaných andělů. Když hrála zvonkohra, zvedali kladívka a zdálo se, že hrají oni. Táhlo k paži je v modelu, pohyb ne. Místo na líci je u většiny andělů domněnka."],["Angel of the carillon","One of sixteen carved angels. While the carillon played they moved their mallets and seemed to be the players. The model has the pull of the arm but not the movement. For most angels the place on the front is conjecture."],["Engel des Glockenspiels","Einer von sechzehn geschnitzten Engeln. Spielte das Glockenspiel, bewegten sie ihre Hämmer und schienen selbst zu spielen. Der Zug am Arm ist im Modell, die Bewegung nicht. Bei den meisten Engeln ist der Platz eine Vermutung."]],kladivko:["k",["Kladívko anděla","Železné kladívko, kterým anděl naoko bil na zvonek."],["The angel’s mallet","The iron mallet with which the angel made as if to strike the bell."],["Hammer des Engels","Der eiserne Hammer, mit dem der Engel zum Schein auf die Glocke schlug."]],zvonek1747:["o",["Zvonek u anděla","Podle popisů jen dřevěná miska. Melodii hrálo šestnáct skutečných zvonků, které byly schované za stěnou."],["Bell beside an angel","According to the descriptions only a wooden bowl. The melody was played by sixteen real bells hidden behind the wall."],["Glocke beim Engel","Nach den Beschreibungen nur eine hölzerne Schale. Die Melodie spielten sechzehn echte Glocken, die hinter der Wand verborgen waren."]],zvonek1811:["o",["Zvonek u anděla","Podle popisů jen dřevěná miska. Melodii hrály skutečné zvonky schované za stěnou, při Briegelově opravě jich přibylo jedenáct nových."],["Bell beside an angel","According to the descriptions only a wooden bowl. The melody was played by real bells hidden behind the wall; eleven new ones came with Briegel’s repair."],["Glocke beim Engel","Nach den Beschreibungen nur eine hölzerne Schale. Die Melodie spielten echte Glocken hinter der Wand, bei Briegels Reparatur kamen elf neue hinzu."]],oblacek:["k",["Obláček","Řezaný oblak, který patřil k andělům zvonkohry. Jeho místo na líci je domněnka."],["Small cloud","A carved cloud belonging to the angels of the carillon. Its place on the front is conjecture."],["Wölkchen","Eine geschnitzte Wolke, die zu den Engeln des Glockenspiels gehörte. Ihr Platz ist eine Vermutung."]],zvonkohra:["o",["Pole zvonkohry","Stěna, před kterou visí andělé se zvonky."],["Field of the carillon","The wall before which the angels and their bells hang."],["Feld des Glockenspiels","Die Wand, vor der die Engel mit ihren Glocken hängen."]],vaclav:["s",["Svatý Václav","Podle popisu z roku 1746 otáčel hlavou s každým kyvem kyvadla. Převod popsaný není, proto v modelu stojí."],["Saint Wenceslas","According to the description of 1746 he turned his head with every swing of the pendulum. The linkage is not described, so he stands still in the model."],["Heiliger Wenzel","Nach der Beschreibung von 1746 drehte er den Kopf mit jedem Schwung des Pendels. Die Übertragung ist nicht beschrieben, daher steht er im Modell still."]],jiri:["s",["Svatý Jiří s drakem","Zápas svatého Jiří s drakem stál nad svatým Václavem. Z barokního kusu známe jen námět a barvy, tvar je volně převzatý z řezby Bernharda Hoetgera z roku 1898."],["Saint George and the dragon","The fight of Saint George with the dragon stood above Saint Wenceslas. Of the Baroque piece only the subject and the colours are known; the shape is freely adapted from a carving by Bernhard Hoetger of 1898."],["Heiliger Georg mit dem Drachen","Der Kampf des heiligen Georg mit dem Drachen stand über dem heiligen Wenzel. Vom barocken Stück kennen wir nur Thema und Farben, die Form ist frei nach einer Schnitzerei von Bernhard Hoetger aus dem Jahr 1898."]],kralove1747:["s",["Tři králové","Skupina vyjížděla, když hrály varhany. Jak byla poháněná, prameny nepíšou, proto v modelu stojí."],["The Three Kings","The group came out while the organ played. The sources do not say how it was driven, so it stands still in the model."],["Die Heiligen Drei Könige","Die Gruppe erschien, während die Orgel spielte. Wie sie angetrieben wurde, sagen die Quellen nicht, daher steht sie im Modell still."]],utek:["s",["Útěk do Egypta","Marie na oslu a Josef, skupina nad Třemi králi. Vyjížděla, když hrály varhany."],["Flight into Egypt","Mary on the donkey and Joseph, the group above the Three Kings. It came out while the organ played."],["Flucht nach Ägypten","Maria auf dem Esel und Josef, die Gruppe über den Drei Königen. Sie erschien, während die Orgel spielte."]],madona1747:["p",["Trůnící Madona","Je jen na akvarelu z roku 1805, popis z roku 1746 ji nejmenuje."],["Enthroned Madonna","She appears only on the watercolour of 1805; the description of 1746 does not name her."],["Thronende Madonna","Sie ist nur auf dem Aquarell von 1805 zu sehen, die Beschreibung von 1746 nennt sie nicht."]],ruzenec:["s",["Muž s růžencem","Na dvanácti zrnech odpočítával hodiny a zvedal ukazovák."],["Man with a rosary","He counted the hours on twelve beads and raised his forefinger."],["Mann mit dem Rosenkranz","Er zählte die Stunden an zwölf Perlen und hob den Zeigefinger."]],kladivo:["s",["Muž s kladivem","Odbíjel hodiny."],["Man with a hammer","He struck the hours."],["Mann mit dem Hammer","Er schlug die Stunden."]],provaz:["s",["Muž s provazem","Zvonil na hodinový zvonek."],["Man with a rope","He rang the hour bell."],["Mann mit dem Seil","Er läutete die Stundenglocke."]],trubac:["s",["Trubač","Podle popisu troubil melodii."],["Trumpeter","According to the description he blew a tune."],["Trompeter","Nach der Beschreibung blies er eine Melodie."]],cimbal:["o",["Cimbál","Zvonek, na který bily horní figury."],["Bell","The bell struck by the upper figures."],["Glocke","Die Glocke, die von den oberen Figuren angeschlagen wurde."]],adam:["s",["Adam a Eva","Nové figury z roku 1811, stály pod rajským stromem. Oděv z listí je volba modelu."],["Adam and Eve","New figures of 1811 standing under the tree of Paradise. The clothing of leaves is a choice of the model."],["Adam und Eva","Neue Figuren von 1811 unter dem Paradiesbaum. Die Kleidung aus Laub ist eine Wahl des Modells."]],strom:["o",["Rajský strom s hadem","Podle zprávy z roku 1813 se had na stromě ovíjel s každou sekundou. Jak to stroj dělal, nevíme, proto se v modelu nehýbe."],["Tree of Paradise with the snake","According to a report of 1813 the snake wound round the tree with every second. We do not know how the movement did it, so it stays still in the model."],["Paradiesbaum mit der Schlange","Nach einem Bericht von 1813 wand sich die Schlange mit jeder Sekunde um den Baum. Wie das Werk das tat, wissen wir nicht, daher ruht sie im Modell."]],stromek:["o",["Stromek","Zeleň v prostřední nice, je vidět na fotografii."],["Small tree","Greenery in the middle niche, seen on the photograph."],["Bäumchen","Grün in der mittleren Nische, auf der Fotografie zu sehen."]],zvirata:["s",["Zvířata v ráji","Zpráva z roku 1813 jmenuje mimo jiné slona, lva, jelena a jednorožce."],["Animals in Paradise","The report of 1813 names an elephant, a lion, a stag and a unicorn, among others."],["Tiere im Paradies","Der Bericht von 1813 nennt unter anderem Elefant, Löwe, Hirsch und Einhorn."]],kralove1811:["s",["Tři králové s průvodem","Přicházeli se poklonit dítěti. Kolik postav průvod měl a kudy šel, prameny nepíšou, proto v modelu stojí."],["The Three Kings and their train","They came to worship the Child. The sources do not say how many figures there were or where they passed, so they stand still in the model."],["Die Heiligen Drei Könige mit Gefolge","Sie kamen, um das Kind anzubeten. Wie viele Figuren es waren und wo sie gingen, sagen die Quellen nicht, daher stehen sie im Modell still."]],madona1811:["p",["Madona s dítětem","Sedící žena s dítětem je na fotografii z roku 1863. Že jde o Madonu, je výklad."],["Madonna and Child","A seated woman with a child is on the photograph of 1863. That she is the Madonna is an interpretation."],["Madonna mit Kind","Eine sitzende Frau mit Kind ist auf der Fotografie von 1863 zu sehen. Dass es die Madonna ist, ist eine Deutung."]],hvezda:["h",["Hvězda","Hvězda nad průvodem Tří králů."],["Star","The star above the train of the Three Kings."],["Stern","Der Stern über dem Zug der Heiligen Drei Könige."]],strelec:["s",["Olomoucký měšťan","Podle zprávy z roku 1813 pochodovali nahoře ozbrojení měšťané. Místo i pohyb jsou domněnka, proto v modelu stojí."],["A burgher of Olomouc","According to the report of 1813 armed burghers marched at the top. The place and the movement are conjecture, so he stands still in the model."],["Olmützer Bürger","Nach dem Bericht von 1813 marschierten oben bewaffnete Bürger. Platz und Bewegung sind eine Vermutung, daher steht er im Modell still."]],lancknecht:["k",["Lancknecht","Figurka, která odbíjela čas na cimbál nad sebou. Kladivo v ruce je domněnka."],["Lansquenet","A figure that struck the time on the bell above. The hammer in his hand is conjecture."],["Landsknecht","Eine Figur, die die Zeit an der Glocke darüber schlug. Der Hammer in der Hand ist eine Vermutung."]],lancknecht2:["h",["Druhý lancknecht","Na fotografii z roku 1863 stojí dva, dochoval se jeden. Tento je jeho zrcadlová kopie."],["Second lansquenet","There are two on the photograph of 1863, one has survived. This is its mirror copy."],["Zweiter Landsknecht","Auf der Fotografie von 1863 stehen zwei, erhalten ist einer. Dieser ist seine gespiegelte Kopie."]],portret1747:["m",["Marie Terezie","Portrét panovnice, za které se orloj roku 1746 přestavěl."],["Maria Theresa","Portrait of the sovereign under whom the clock was rebuilt in 1746."],["Maria Theresia","Bildnis der Herrscherin, unter der die Uhr 1746 umgebaut wurde."]],portret1811:["m",["Císař František I.","Portrét nahradil roku 1811 Marii Terezii."],["Emperor Francis I","In 1811 this portrait replaced that of Maria Theresa."],["Kaiser Franz I.","Das Bildnis ersetzte 1811 jenes Maria Theresias."]],rok:["d",["Letopočet 1746","Rok tereziánské přestavby."],["The year 1746","The year of the rebuilding under Maria Theresa."],["Jahreszahl 1746","Das Jahr des Umbaus unter Maria Theresia."]],luna:["d",["Měsíční okno","Za krytem se otáčí kotouč se dvěma tvářemi Měsíce a ukazuje jeho fázi. Celou otočku udělá za dvě lunace. Kotouč i jeho kolo o 235 zubech se dochovaly."],["Moon window","Behind the cover a disc with two faces of the Moon turns and shows its phase. A full turn takes two lunations. The disc and its wheel of 235 teeth have survived."],["Mondfenster","Hinter der Blende dreht sich eine Scheibe mit zwei Mondgesichtern und zeigt die Phase. Eine volle Umdrehung dauert zwei Mondumläufe. Die Scheibe und ihr Rad mit 235 Zähnen sind erhalten."]],lunatvar:["d",["Tvář Měsíce","Kotouč nese dvě různé tváře, v okně se střídají po jedné lunaci. Rysy jsou odměřené na fotografiích rubu. Že líc vypadal stejně a která tvář byla v daný den vidět, je domněnka."],["Face of the Moon","The disc carries two different faces, which take turns in the window from one lunation to the next. The features are measured on photographs of the back. That the front looked the same, and which face was seen on a given day, is conjecture."],["Mondgesicht","Die Scheibe trägt zwei verschiedene Gesichter, die sich im Fenster von einem Mondumlauf zum nächsten abwechseln. Die Züge sind auf Fotografien der Rückseite gemessen. Dass die Vorderseite gleich aussah und welches Gesicht an einem bestimmten Tag zu sehen war, ist eine Vermutung."]],kryt:["m",["Kryt měsíčního okna s Lunou","Oblouky krytu zakrývají přibývající a ubývající Měsíc. Kryt se nedochoval, tvar je podle akvarelu z roku 1805, kresby z roku 1832 a fotografie z roku 1863. Olejomalba podle Handkeho je dohad: dřevěné části orloje roku 1746 přemaloval olejem, Lunu ale nejmenuje. Na předlohách je Luna polonahá a kotouče za ní jsou světlé a leží o něco níž. Látka přes prsa, tmavá barva kotoučů a jejich poloha jsou domněnka."],["Cover of the Moon window with Luna","The curves of the cover hide the waxing and waning Moon. The cover has not survived; its shape follows a watercolour of 1805, a drawing of 1832 and a photograph of 1863. The oil painting after Handke is a guess: in 1746 he repainted the wooden parts of the clock in oil, but he does not mention Luna. In the originals Luna is half-naked, and the discs behind her are light and sit slightly lower. The cloth across her breast, the dark colour of the discs and their position are conjecture."],["Blende des Mondfensters mit Luna","Die Bögen der Blende verdecken den zu- und abnehmenden Mond. Die Blende ist nicht erhalten, ihre Form folgt einem Aquarell von 1805, einer Zeichnung von 1832 und einer Fotografie von 1863. Das Ölbild nach Handke ist eine Annahme: Er übermalte 1746 die hölzernen Teile der Uhr mit Öl, nennt Luna aber nicht. In den Vorlagen ist Luna halb nackt, die Scheiben hinter ihr sind hell und liegen etwas tiefer. Das Tuch über der Brust, die dunkle Farbe der Scheiben und ihre Lage sind Vermutung."]],mesram:["o",["Rám měsíčního okna","Oblouk s ostěním kolem kotouče Měsíce."],["Frame of the Moon window","The arch and reveal around the disc of the Moon."],["Rahmen des Mondfensters","Bogen und Laibung um die Mondscheibe."]],augustus:["k",["Císař Augustus","Busta na levém baldachýnu. Špička nosu je v modelu doplněná, dnes je uražená."],["Emperor Augustus","The bust on the left canopy. The tip of the nose, now broken off, is restored in the model."],["Kaiser Augustus","Die Büste auf dem linken Baldachin. Die heute abgeschlagene Nasenspitze ist im Modell ergänzt."]],caesar:["k",["Julius Caesar","Busta na pravém baldachýnu."],["Julius Caesar","The bust on the right canopy."],["Julius Caesar","Die Büste auf dem rechten Baldachin."]],stena_L:["m",["Levá stěna: Svobodná umění","Shora Gramatika, Aritmetika, Mechanika a Astronomie. Malby Jana Kryštofa Handkeho z roku 1746 se nedochovaly, model vychází z jeho barevných skic. Děti u Mechaniky mají proti skice kolem boků látku."],["Left wall: the Liberal Arts","From the top Grammar, Arithmetic, Mechanics and Astronomy. Jan Kryštof Handke’s paintings of 1746 have not survived; the model follows his coloured sketches. Unlike in the sketch, the children beside Mechanics wear loincloths."],["Linke Wand: die Freien Künste","Von oben Grammatik, Arithmetik, Mechanik und Astronomie. Jan Kryštof Handkes Malereien von 1746 sind nicht erhalten, das Modell folgt seinen farbigen Skizzen. Anders als in der Skizze tragen die Kinder bei der Mechanik ein Tuch um die Hüften."]],stena_P:["m",["Pravá stěna: Svobodná umění","Shora Dialektika, Hudba, Geometrie a Píle. Malby Jana Kryštofa Handkeho z roku 1746 se nedochovaly, model vychází z jeho barevných skic. Děti u Hudby mají proti skice kolem boků látku."],["Right wall: the Liberal Arts","From the top Dialectic, Music, Geometry and Diligence. Jan Kryštof Handke’s paintings of 1746 have not survived; the model follows his coloured sketches. Unlike in the sketch, the children beside Music wear loincloths."],["Rechte Wand: die Freien Künste","Von oben Dialektik, Musik, Geometrie und Fleiß. Jan Kryštof Handkes Malereien von 1746 sind nicht erhalten, das Modell folgt seinen farbigen Skizzen. Anders als in der Skizze tragen die Kinder bei der Musik ein Tuch um die Hüften."]],zaklenek_L:["m",["Matematik","Malba v náběhu klenby podle Handkeho skici. Místo je domněnka."],["Mathematician","Painting at the springing of the vault after Handke’s sketch. The place is conjecture."],["Mathematiker","Malerei am Gewölbeansatz nach Handkes Skizze. Der Platz ist eine Vermutung."]],zaklenek_P:["m",["Astronom","Malba v náběhu klenby podle Handkeho skici. Místo je domněnka."],["Astronomer","Painting at the springing of the vault after Handke’s sketch. The place is conjecture."],["Astronom","Malerei am Gewölbeansatz nach Handkes Skizze. Der Platz ist eine Vermutung."]],vrchol:["m",["Vrchol klenby","Apollo, Múza a Pegas."],["Crown of the vault","Apollo, a Muse and Pegasus."],["Gewölbescheitel","Apollo, eine Muse und Pegasus."]],luneta:["m",["Lunetová malba","Hvězdáři nad měsíčním oknem."],["Painting in the lunette","Astronomers above the Moon window."],["Lünettenbild","Sternkundige über dem Mondfenster."]],dole_L1747:["m",["Malíř","Postava vlevo dole vedle kalendáře."],["Painter","The figure at the lower left beside the calendar."],["Maler","Die Figur links unten neben dem Kalender."]],dole_L1811:["m",["Johann Martin Briegel","Hodinář, který orloj v letech 1810 až 1811 opravil. Skutečnou tvář neznáme."],["Johann Martin Briegel","The clockmaker who repaired the clock in 1810–1811. His real face is unknown."],["Johann Martin Briegel","Der Uhrmacher, der die Uhr 1810–1811 reparierte. Sein wirkliches Gesicht kennen wir nicht."]],dole_P:["m",["Hodinář Hans Pohl","V 70. letech 16. století postavil nový stroj orloje. Skutečnou tvář neznáme."],["The clockmaker Hans Pohl","He built a new movement for the clock in the 1570s. His real face is unknown."],["Der Uhrmacher Hans Pohl","Er baute in den 1570er Jahren ein neues Uhrwerk. Sein wirkliches Gesicht kennen wir nicht."]],panel:["m",["Malba za balustrádou","Polopostavy v panelu za kuželkami."],["Painting behind the balustrade","Half-length figures in the panel behind the balusters."],["Malerei hinter der Balustrade","Halbfiguren im Feld hinter den Balustern."]],pilire:["a",["Malba na pilíři","Malované pilíře a medailony po stranách výklenku."],["Painting on the pillar","Painted pillars and medallions at the sides of the niche."],["Malerei am Pfeiler","Bemalte Pfeiler und Medaillons an den Seiten der Nische."]],verse:["a",["Tabule s verši","Nápisová tabule ze stavu po Briegelově opravě. Písmo je kreslené nově."],["Board with verses","An inscription board from the time after Briegel’s repair. The lettering is newly drawn."],["Tafel mit Versen","Eine Schrifttafel aus der Zeit nach Briegels Reparatur. Die Schrift ist neu gezeichnet."]],inventores:["a",["Strabo a Ptolemaios","Latinský nápis je uvádí jako vynálezce astronomie."],["Strabo and Ptolemy","The Latin inscription calls them the inventors of astronomy."],["Strabo und Ptolemäus","Die lateinische Inschrift nennt sie die Erfinder der Astronomie."]],baldachyn:["o",["Baldachýn","Mušlový baldachýn nad horními figurami, nahoře stojí busta."],["Canopy","The shell canopy above the upper figures, with a bust on top."],["Baldachin","Muschelbaldachin über den oberen Figuren, darauf eine Büste."]],toceny:["o",["Točený sloupek","Po stranách ciferníkového patra."],["Twisted column","At the sides of the dial storey."],["Gedrehte Säule","An den Seiten des Zifferblattgeschosses."]],koule:["o",["Sloupek s koulemi","Pilířek mezi poli s řadami bílých koulí."],["Post with balls","A small post between the fields with rows of white balls."],["Pfosten mit Kugeln","Kleiner Pfeiler zwischen den Feldern mit Reihen weißer Kugeln."]],konzola:["o",["Konzola","Řezaná konzola vedle kalendáře nese ciferníkové patro."],["Bracket","The carved bracket beside the calendar carries the dial storey."],["Konsole","Die geschnitzte Konsole neben dem Kalender trägt das Zifferblattgeschoss."]],dvirka:["o",["Dvířka v galerii","Jak se otevírala a co se za nimi dělo, prameny nepíšou, proto jsou v modelu zavřená."],["Doors in the gallery","The sources do not say how they opened or what happened behind them, so they stay closed in the model."],["Türchen in der Galerie","Wie sie sich öffneten und was dahinter geschah, sagen die Quellen nicht, daher bleiben sie im Modell geschlossen."]],ram:["o",["Rám ciferníkového patra","Pevný střed a dvě křídla na závěsech, za kterými byl přístup ke stroji."],["Frame of the dial storey","A fixed centre and two hinged wings that gave access to the movement."],["Rahmen des Zifferblattgeschosses","Feste Mitte und zwei Flügel an Scharnieren, die den Zugang zum Uhrwerk öffneten."]],galerie:["o",["Galerie","Vyklenutý balkon s vyřezávaným lemem, na kterém stály figury."],["Gallery","A curved balcony with a carved edge on which the figures stood."],["Galerie","Geschwungener Balkon mit geschnitztem Rand, auf dem die Figuren standen."]],patro:["o",["Stěna figurálního patra","Dřevěná stěna s nikami pro figury."],["Wall of the figure storey","The wooden wall with niches for the figures."],["Wand des Figurengeschosses","Die hölzerne Wand mit Nischen für die Figuren."]],portal:["t",["Portál výklenku","Pilíře, oblouk a římsa kolem výklenku."],["Portal of the niche","The piers, arch and cornice around the niche."],["Portal der Nische","Pfeiler, Bogen und Gesims um die Nische."]],stitu:["t",["Štít portálu","Zděný štít s oválem nad výklenkem."],["Gable of the portal","The masonry gable with an oval above the niche."],["Giebel des Portals","Der gemauerte Giebel mit einem Oval über der Nische."]],vez:["t",["Radniční věž a zvonička","Věž stojí vlevo od výklenku, vížka na bloku za štítem."],["Town hall tower and bell turret","The tower stands to the left of the niche, the turret on the block behind the gable."],["Rathausturm und Glockentürmchen","Der Turm steht links von der Nische, das Türmchen auf dem Block hinter dem Giebel."]],veznihodiny:["t",["Věžní hodiny","Ciferník na radniční věži, k orloji nepatří."],["Tower clock","A dial on the town hall tower; it does not belong to the astronomical clock."],["Turmuhr","Ein Zifferblatt am Rathausturm, es gehört nicht zur Kunstuhr."]],kram:["t",["Krámky","Řada obchodů s terasou před přízemím radnice. Vývěsky a zboží jsou jen kulisa."],["Shops","A row of shops with a terrace in front of the ground floor of the town hall. Signs and goods are only a backdrop."],["Läden","Eine Reihe von Läden mit Terrasse vor dem Erdgeschoss des Rathauses. Schilder und Waren sind nur Kulisse."]],okno:["t",["Okno radnice","Nad krámky jsou dvě řady oken."],["Window of the town hall","Above the shops are two rows of windows."],["Fenster des Rathauses","Über den Läden liegen zwei Fensterreihen."]],strecha:["t",["Střecha radnice","Za štítem portálu je nízká, výš začíná blok s vlastním štítem."],["Roof of the town hall","Behind the gable of the portal it is low; higher up begins a block with a gable of its own."],["Dach des Rathauses","Hinter dem Giebel des Portals ist es niedrig, darüber beginnt ein Block mit eigenem Giebel."]],vyklenek:["o",["Výklenek orloje","Výklenek ve zdi radnice pochází nejpozději z poloviny 15. století. Stály v něm všechny podoby orloje."],["The niche of the clock","The niche in the town hall wall dates from the middle of the 15th century at the latest. Every version of the clock stood in it."],["Die Nische der Uhr","Die Nische in der Rathausmauer stammt spätestens aus der Mitte des 15. Jahrhunderts. In ihr standen alle Fassungen der Uhr."]],zadni:["h",["Zadní stěna výklenku","Zeď, za kterou stály stroje."],["Back wall of the niche","The wall behind which the movements stood."],["Rückwand der Nische","Die Wand, hinter der die Uhrwerke standen."]],podlaha:["o",["Podlaha výklenku","Dlažba a stupeň před soklem."],["Floor of the niche","The paving and the step before the plinth."],["Boden der Nische","Pflaster und Stufe vor dem Sockel."]],radnice:["t",["Radnice","Severní průčelí do náměstí."],["Town hall","The north front facing the square."],["Rathaus","Die Nordfront zum Platz."]],namesti:["n",["Náměstí","Dlažba před radnicí je jen kulisa."],["The square","The paving in front of the town hall is only a backdrop."],["Der Platz","Das Pflaster vor dem Rathaus ist nur Kulisse."]]};var Al={t:Tl.t,n:Tl.n,o:["Tvar podle výkresu z roku 1832. Barvy a hloubka jsou domněnka.","Shape after the drawing of 1832. The colours and the depth are conjecture.","Form nach der Zeichnung von 1832. Farben und Tiefe sind eine Vermutung."],f:["Kdo to je a jak stojí, ukazuje výkres z roku 1832. Barvy, záda a podrobnosti vytvořil generativní model.","Who it is and how the figure stands comes from the drawing of 1832. The colours, the back and the details were made by a generative model.","Wer es ist und wie die Figur steht, zeigt die Zeichnung von 1832. Farben, Rücken und Einzelheiten schuf ein generatives Modell."],m:["Námět a rozvržení ukazuje výkres z roku 1832. Barvy a provedení vytvořil generativní model.","The subject and the layout come from the drawing of 1832. The colours and the execution are by a generative model.","Thema und Aufteilung zeigt die Zeichnung von 1832. Farben und Ausführung schuf ein generatives Modell."],d:["Znění je na výkresu z roku 1832 a souhlasí s nápisem známým z tisku. Barvy jsou domněnka.","The wording is on the drawing of 1832 and agrees with the inscription known from print. The colours are conjecture.","Der Wortlaut steht auf der Zeichnung von 1832 und stimmt mit der aus dem Druck bekannten Inschrift überein. Die Farben sind eine Vermutung."],v:["Postava je na výkresu z roku 1832. Její podoba je převzatá z modelu orloje z roku 1811 a je to domněnka.","The figure is on the drawing of 1832. Its look is taken over from the model of the clock of 1811 and is conjecture.","Die Gestalt steht auf der Zeichnung von 1832. Ihr Aussehen ist aus dem Modell der Uhr von 1811 übernommen und eine Vermutung."],h:["Výkres tuto část neukazuje, její podoba je domněnka.","The drawing does not show this part; its look is conjecture.","Die Zeichnung zeigt diesen Teil nicht, sein Aussehen ist eine Vermutung."]},kl=new Set(["vyklenek","zadni","radnice","namesti","podlaha","portal","stitu","vez","kram","okno","strecha","patro","vrch","stenabok","klenbasd"]),u_=[[/^mriz_/,"mriz"],[/^sd_bok_v/,"stenabok"],[/^sd_klenba/,"klenbasd"],...El,[/^namesti/,"namesti"],[/^mesic_na_rucce/,"mkoule"],[/^rucka_mesice/,"r_mesic"],[/^(rucka_slunce|slunce_na_rucce)/,"r_slunce"],[/^rete_ekliptika/,"ekliptika"],[/^rete/,"rete"],[/^astrolab_naboj/,"naboj"],[/^astrolab_pozadi/,"pozadi"],[/^astrolab_/,"prsten"],[/^rucka_ctvrti/,"r_ctvrti"],[/^rucka_hodiny/,"r_hodiny"],[/^rucka_vteriny/,"r_vteriny"],[/^ciselnik_ctvrti/,"ctvrti"],[/^ciselnik_hodiny/,"hodiny"],[/^ciselnik_vteriny/,"vteriny"],[/^tyden_venuse/,"venuse"],[/^tyden_/,"tyden"],[/^kalendar_(kruh|ruzice)/,"kalendar"],[/^(kalendar_|sterbina_nad_kalendarem)/,"kalram"],[/^ukazatel/,"ukazatel"],[/^napis_na_soklu/,"napis"],[/^sokl/,"sokl"],[/^(konzola_|rimsa_konzoly)/,"konzola"],[/^pole_stred/,"pole"],[/^(ram_O|ram_jadro|pole_|rimsa_nad_ciselniky|krajka_nad_ciselniky)/,"ram"],[/^sloup_/,"sloup"],[/^kladivo_l/,"kladivo_l"],[/^kladivo_p/,"kladivo_p"],[/^smrt/,"smrt"],[/^zvonik/,"zvonik"],[/^provaz/,"provaz"],[/^cimbal/,"cimbal"],[/^diana/,"diana"],[/^jelen_maly/,"jelen_maly"],[/^pes_/,"pes"],[/^orfeus/,"orfeus"],[/^velbloud/,"velbloud"],[/^medved/,"medved"],[/^jelen/,"jelen"],[/^tanecnice/,"gracie"],[/^menada/,"menada"],[/^bakchus/,"bakchus"],[/^thyrsos/,"thyrsos"],[/^andel_/,"andel"],[/^zvonek/,"zvonek"],[/^oblacky/,"oblacek"],[/^(zvonkohra_|police)/,"zvonkohra"],[/^portret_O/,"portret"],[/^portret_/,"portram"],[/^mesic_kryt/,"kryt"],[/^mesic_O/,"mesic"],[/^mesic_/,"mesram"],[/^napis_/,"strabo"],[/^malba_luneta/,"luneta"],[/^malba_panel_L/,"panel_l"],[/^malba_panel_P/,"panel_p"],[/^busta_L/,"busta_l"],[/^busta_P/,"busta_p"],[/^(baldachyn|podstavec_busty)/,"baldachyn"],[/^(balustrada|kuzelka)/,"balustrada"],[/^(jeviste_|zavitnice)/,"jeviste"],[/^rimsa_horni_[LP]_O[._]/,"vrch"],[/^(patro_|rimsa_horni|krajka_horni)/,"patro"],[/^(vez_|klenak|horni_stena|rimsa_stredni|krajka_stredni|rimsa_pod_portretem)/,"vrch"],[/^zadni_stena/,"zadni"]],f_={mriz:["h",["Mříž před výklenkem","Svislé tyče s hroty a jedním příčníkem. Takhle stála před výklenkem v roce 1863."],["Railing in front of the niche","Upright bars with spear points and one cross rail. This is how it stood in front of the niche in 1863."],["Gitter vor der Nische","Senkrechte Stäbe mit Spitzen und einer Querstange. So stand es 1863 vor der Nische."]],prsten:["o",["Prstenec 24 hodin","Arabské číslice jdou dvakrát od 1 do 12, poledne je nahoře. Hodinu ukazuje konec sluneční ručky."],["Ring of 24 hours","The Arabic numerals run twice from 1 to 12, with noon at the top. The end of the Sun hand shows the hour."],["Ring der 24 Stunden","Die arabischen Ziffern laufen zweimal von 1 bis 12, Mittag ist oben. Die Stunde zeigt das Ende des Sonnenzeigers."]],pozadi:["o",["Podklad astrolábu","Tmavá deska pod sítí hvězd. Výkres na ní nemá mapu ani čáry."],["Ground of the astrolabe","The dark plate under the net of stars. The drawing shows no map or lines on it."],["Grund des Astrolabiums","Die dunkle Scheibe unter dem Sternennetz. Die Zeichnung zeigt darauf weder Karte noch Linien."]],rete:["o",["Rete, síť hvězd","Ukazuje polohu zvěrokruhu a hvězd, otočí se jednou za hvězdný den. Výkres ji kreslí zběžně a hvězdy nepojmenovává. Úseky zakryté ručkami jsou domyšlené."],["Rete, the net of stars","It shows the position of the zodiac and the stars and turns once in a sidereal day. The drawing renders it loosely and does not name the stars. The parts covered by the hands are filled in."],["Rete, das Sternennetz","Es zeigt die Stellung von Tierkreis und Sternen und dreht sich einmal am Sterntag. Die Zeichnung gibt es flüchtig wieder und nennt keine Sterne. Die von den Zeigern verdeckten Stücke sind ergänzt."]],ekliptika:["o",["Kruh ekliptiky","Dráha Slunce mezi hvězdami. Výkres má na kruhu 37 světlých a tmavých políček, patrně omylem místo 36. Model to opakuje."],["Circle of the ecliptic","The path of the Sun among the stars. The drawing has 37 light and dark fields on the circle, probably by mistake for 36. The model repeats this."],["Kreis der Ekliptik","Die Bahn der Sonne unter den Sternen. Die Zeichnung hat auf dem Kreis 37 helle und dunkle Felder, wohl irrtümlich statt 36. Das Modell wiederholt das."]],r_slunce:["o",["Sluneční ručka","Oběhne za den, ukazuje hodinu a místo Slunce ve zvěrokruhu."],["Sun hand","It goes round in a day and shows the hour and the place of the Sun in the zodiac."],["Sonnenzeiger","Er läuft an einem Tag um und zeigt die Stunde und den Ort der Sonne im Tierkreis."]],r_mesic:["o",["Měsíční ručka","Ukazuje místo Měsíce, za Sluncem se denně opozdí asi o 50 minut."],["Moon hand","It shows the place of the Moon and falls behind the Sun by some 50 minutes a day."],["Mondzeiger","Er zeigt den Ort des Mondes und bleibt täglich etwa 50 Minuten hinter der Sonne zurück."]],mkoule:["o",["Měsíční koule","Napůl světlá a napůl tmavá koule ukazovala fázi Měsíce. Výkres zachycuje jedinou polohu, v modelu se proto neotáčí."],["Moon ball","The ball, half light and half dark, showed the phase of the Moon. The drawing records a single position, so it does not turn in the model."],["Mondkugel","Die halb helle, halb dunkle Kugel zeigte die Mondphase. Die Zeichnung hält nur eine Stellung fest, im Modell dreht sie sich deshalb nicht."]],naboj:["o",["Osa ručiček","Kolem ní se otáčejí síť hvězd a ručky Slunce a Měsíce."],["Axis of the hands","The net of stars and the hands of the Sun and the Moon turn about it."],["Achse der Zeiger","Um sie drehen sich das Sternennetz und die Zeiger von Sonne und Mond."]],pole:["m",["Střední pole s větry","Malovaná deska kolem astrolábu, v rozích čtyři dující větry."],["Central field with the winds","The painted board around the astrolabe with four blowing winds in the corners."],["Mittelfeld mit den Winden","Die bemalte Tafel um das Astrolabium mit vier blasenden Winden in den Ecken."]],ctvrti:["o",["Ciferník čtvrtí","Ručka ho oběhne jednou za hodinu, ukazuje tedy čtvrti a minuty."],["Dial of the quarters","Its hand goes round once an hour and so shows the quarters and minutes."],["Zifferblatt der Viertelstunden","Der Zeiger umläuft es einmal in der Stunde und zeigt so Viertel und Minuten."]],r_ctvrti:["o",["Ručka čtvrtí","Oběhne ciferník za hodinu."],["Quarter hand","It goes round in an hour."],["Viertelstundenzeiger","Er umläuft das Zifferblatt in einer Stunde."]],hodiny:["o",["Hodinový ciferník","Dělí se na dvanáct hodin s římskými číslicemi, ručka ho oběhne dvakrát za den."],["Hour dial","It is divided into twelve hours with Roman numerals; the hand goes round twice a day."],["Stundenzifferblatt","Es ist mit römischen Ziffern in zwölf Stunden geteilt, der Zeiger umläuft es zweimal am Tag."]],r_hodiny:["o",["Hodinová ručka","Oběhne ciferník za dvanáct hodin."],["Hour hand","It goes round in twelve hours."],["Stundenzeiger","Er umläuft das Zifferblatt in zwölf Stunden."]],vteriny:["o",["Sekundový ciferník","Stojí na místě, kam sekundy umístil Briegel při opravě z let 1810 až 1811."],["Seconds dial","It is where Briegel had put the seconds during the repair of 1810–1811."],["Sekundenzifferblatt","Es sitzt dort, wo Briegel bei der Reparatur von 1810–1811 die Sekunden angebracht hatte."]],r_vteriny:["o",["Sekundová ručka","Oběhne ciferník za minutu."],["Seconds hand","It goes round in a minute."],["Sekundenzeiger","Er umläuft das Zifferblatt in einer Minute."]],tyden:["o",["Znamení dnů v týdnu","Německý nadpis Wochentags Zeichen znamená právě to. Pod ním jsou značky Slunce, Měsíce a pěti planet, které vládnou jednotlivým dnům. Písmo je v modelu úhlednější než na výkresu."],["Signs of the weekdays","That is what the German heading Wochentags Zeichen means. Below it are the signs of the Sun, the Moon and the five planets that rule the days. The lettering of the model is neater than that of the drawing."],["Wochentagszeichen","Unter der Überschrift stehen die Zeichen von Sonne, Mond und den fünf Planeten, die die Tage regieren. Die Schrift ist im Modell sauberer als auf der Zeichnung."]],venuse:["v",["Venuše, vládkyně pátku","Výkres je datovaný 28. září 1832 a to byl pátek. Na druhém Leowillově listu z neděle 20. července 1834 je na tomto místě Slunce, obraz se tedy měl měnit. Model má jen Venuši."],["Venus, ruler of Friday","The drawing is dated 28 September 1832, which was a Friday. On another sheet by Leowille, dated Sunday 20 July 1834, the Sun is in this place, so the picture was meant to change. The model has only Venus."],["Venus, Regentin des Freitags","Die Zeichnung ist auf den 28. September 1832 datiert, das war ein Freitag. Auf einem anderen Blatt Leowilles vom Sonntag, dem 20. Juli 1834, steht hier die Sonne, das Bild sollte also wechseln. Das Modell hat nur die Venus."]],ram:["o",["Rám ciferníků","Dřevěná stěna, která drží astroláb a čtyři malé ciferníky."],["Frame of the dials","The wooden wall that holds the astrolabe and the four small dials."],["Rahmen der Zifferblätter","Die Holzwand, die das Astrolabium und die vier kleinen Zifferblätter trägt."]],sloup:["o",["Sloup","Dva sloupy s listovými hlavicemi stojí po stranách ciferníků a figur."],["Column","Two columns with leaf capitals stand beside the dials and the figures."],["Säule","Zwei Säulen mit Blattkapitellen stehen neben Zifferblättern und Figuren."]],kalendar:["o",["Kalendářní kotouč","Otočí se jednou za rok. Německá jména měsíců jdou ve dvou kruzích proti směru hodinových ručiček, mezi nimi je pás dvanácti obrázků. Obrázky i písmo u dnů výkres jen naznačuje."],["Calendar disc","It turns once a year. The German names of the months run anticlockwise in two rings, with a band of twelve small pictures between them. The drawing only hints at the pictures and at the writing beside the days."],["Kalenderscheibe","Sie dreht sich einmal im Jahr. Die deutschen Monatsnamen laufen in zwei Ringen gegen den Uhrzeigersinn, dazwischen liegt ein Band mit zwölf kleinen Bildern. Bilder und Schrift bei den Tagen deutet die Zeichnung nur an."]],kalram:["o",["Rám kalendáře","Pevná deska a obruč kolem otočného kotouče."],["Frame of the calendar","The fixed board and hoop around the turning disc."],["Rahmen des Kalenders","Feste Tafel und Reif um die drehbare Scheibe."]],ukazatel:["f",["Ukazatel kalendáře","Okřídlená postava v koruně ukazuje žezlem den. Má dvě tváře jako Janus: mladá hledí na kalendář, stará s vousy za sebe."],["Calendar pointer","The winged figure with a crown points to the day with a sceptre. It has two faces, like Janus: the young one looks at the calendar, the old bearded one behind it."],["Kalenderweiser","Die geflügelte, gekrönte Figur zeigt mit dem Zepter den Tag. Sie hat zwei Gesichter wie Janus: Das junge blickt auf den Kalender, das alte bärtige nach hinten."]],konzola:["o",["Konzola","Dvě konzoly se závitnicemi nesou celou stěnu nad kalendářem."],["Console","Two consoles with scrolls carry the whole wall above the calendar."],["Konsole","Zwei Konsolen mit Voluten tragen die ganze Wand über dem Kalender."]],napis:["d",["Nápis na soklu","Latinsky vypráví dějiny orloje. Sečtou-li se v každé ze čtyř vět písmena, která jsou zároveň římskými číslicemi, vyjdou letopočty 1422, 1575, 1746 a znovu 1746."],["Inscription on the plinth","It tells the history of the clock in Latin. If the letters that are also Roman numerals are added up in each of its four sentences, they give the years 1422, 1575, 1746 and 1746 again."],["Inschrift am Sockel","Sie erzählt auf Lateinisch die Geschichte der Uhr. Zählt man in jedem der vier Sätze die Buchstaben zusammen, die zugleich römische Zahlen sind, ergeben sich die Jahre 1422, 1575, 1746 und noch einmal 1746."]],sokl:["o",["Sokl","Nese kalendář a deska na něm nese nápis."],["Plinth","It carries the calendar and, on its front, the panel with the inscription."],["Sockel","Er trägt den Kalender und an der Vorderseite die Tafel mit der Inschrift."]],orfeus:["f",["Orfeus","Hraje na lyru a kolem něj se scházejí zvířata: medvěd, jelen a velbloud."],["Orpheus","He plays the lyre and the animals gather around him: a bear, a stag and a camel."],["Orpheus","Er spielt die Leier, und um ihn sammeln sich die Tiere: Bär, Hirsch und Kamel."]],velbloud:["f",["Velbloud","Přichází k Orfeovi levými dvířky. Na výkresu je z něj vidět jen zadní část, zbytek zakrývá ostění."],["Camel","It comes to Orpheus through the left door. The drawing shows only its hind part; the rest is hidden by the jamb."],["Kamel","Es kommt durch die linke Tür zu Orpheus. Die Zeichnung zeigt nur den hinteren Teil, der Rest ist von der Laibung verdeckt."]],medved:["f",["Medvěd","Skáče před Orfeem, jedno ze zvířat, která přilákala jeho hra."],["Bear","It leaps in front of Orpheus, one of the animals drawn by his playing."],["Bär","Er springt vor Orpheus, eines der Tiere, die sein Spiel anlockte."]],jelen:["f",["Jelen","Vybíhá k Orfeovi z pravých dvířek."],["Stag","It leaps out of the right door towards Orpheus."],["Hirsch","Er springt aus der rechten Tür zu Orpheus."]],diana:["f",["Diana","Bohyně lovu míří lukem na jelena."],["Diana","The goddess of the hunt aims her bow at the stag."],["Diana","Die Göttin der Jagd zielt mit dem Bogen auf den Hirsch."]],jelen_maly:["f",["Lovený jelen","Utíká před Dianou a jejím psem."],["The hunted stag","It flees from Diana and her hound."],["Der gejagte Hirsch","Er flieht vor Diana und ihrem Hund."]],pes:["f",["Dianin pes","Štve jelena k levým dvířkům."],["Diana’s hound","It drives the stag towards the left door."],["Dianas Hund","Er hetzt den Hirsch zur linken Tür."]],kladivo_l:["f",["Muž s kladivem","Jeden ze dvou mužů, nad nimiž visí dva zvonky. Stojí nalevo."],["Man with a hammer","One of two men under a pair of bells. He stands on the left."],["Mann mit dem Hammer","Einer von zwei Männern unter einem Glockenpaar. Er steht links."]],kladivo_p:["f",["Muž s kladivem","Druhý z dvojice pod zvonky. Stojí napravo."],["Man with a hammer","The second of the pair under the bells. He stands on the right."],["Mann mit dem Hammer","Der zweite des Paares unter den Glocken. Er steht rechts."]],smrt:["f",["Smrt","Kostlivec s kosou stojí pod zvonkem proti muži s provazem."],["Death","The skeleton with a scythe stands under the bell, facing the man with the rope."],["Der Tod","Das Gerippe mit der Sense steht unter der Glocke, dem Mann am Seil gegenüber."]],zvonik:["f",["Zvoník","Tahá za provaz zvonku."],["Bell-ringer","He pulls the rope of the bell."],["Glöckner","Er zieht am Seil der Glocke."]],provaz:["o",["Provaz zvonku","Vede z rukou zvoníka vzhůru za okraj stříšky."],["Bell rope","It runs from the hands of the ringer up behind the edge of the canopy."],["Glockenseil","Es läuft von den Händen des Glöckners hinter den Rand des Baldachins hinauf."]],gracie:["f",["Tři Grácie","Tančí spojené zelenou girlandou. Na výkresu jsou nahé, v modelu oblečené."],["The three Graces","They dance joined by a green garland. On the drawing they are nude, in the model clothed."],["Die drei Grazien","Sie tanzen, von einer grünen Girlande verbunden. Auf der Zeichnung sind sie nackt, im Modell bekleidet."]],bakchus:["f",["Bakchus","Bůh vína zvedá číši. Přes prsa má zvířecí kůži a v druhé ruce hůl."],["Bacchus","The god of wine raises his cup. He has an animal skin across his breast and a staff in the other hand."],["Bacchus","Der Gott des Weines hebt den Becher. Über der Brust trägt er ein Tierfell, in der anderen Hand einen Stab."]],thyrsos:["o",["Bakchova hůl","Thyrsos, hůl s borovou šiškou, je znamením Bakcha a jeho průvodu."],["The staff of Bacchus","The thyrsus, a staff tipped with a pine cone, is the mark of Bacchus and his train."],["Der Stab des Bacchus","Der Thyrsos, ein Stab mit Pinienzapfen, ist das Zeichen des Bacchus und seines Gefolges."]],menada:["f",["Bakchantka","Jedna ze tří žen z Bakchova průvodu, které tančí s tamburínou."],["Bacchante","One of the three women of the train of Bacchus, dancing with a tambourine."],["Bacchantin","Eine der drei Frauen aus dem Gefolge des Bacchus, die mit dem Tamburin tanzen."]],cimbal:["o",["Zvonek","Visí pod stříškou nad horními figurami, dva vlevo a jeden vpravo."],["Bell","It hangs under the canopy above the upper figures, two on the left and one on the right."],["Glocke","Sie hängt unter dem Baldachin über den oberen Figuren, zwei links und eine rechts."]],andel:["f",["Anděl zvonkohry","Jeden z šestnácti andělů s kladívky. Výkres je rozděluje do tří řad po šesti, pěti a pěti."],["Angel of the carillon","One of sixteen angels with mallets. The drawing sets them in three rows of six, five and five."],["Engel des Glockenspiels","Einer von sechzehn Engeln mit Hämmern. Die Zeichnung ordnet sie in drei Reihen zu sechs, fünf und fünf an."]],zvonek:["o",["Zvonek u anděla","Výkres kreslí zvonky jako plné koule, model je tak nechává."],["Bell beside an angel","The drawing shows the bells as solid balls, and the model leaves them so."],["Glocke beim Engel","Die Zeichnung zeigt die Glocken als volle Kugeln, das Modell belässt sie so."]],oblacek:["o",["Oblaka","Pás řezaných oblaků, na kterém sedí andělé."],["Clouds","A strip of carved clouds on which the angels sit."],["Wolken","Ein Streifen geschnitzter Wolken, auf dem die Engel sitzen."]],zvonkohra:["o",["Pole zvonkohry","Tři police s krajkou, na nich andělé se zvonky."],["Field of the carillon","Three shelves with a lace edge, on them the angels with their bells."],["Feld des Glockenspiels","Drei Borde mit Spitzenrand, darauf die Engel mit den Glocken."]],portret:["m",["Panovník v bílé uniformě","Nejspíš císař František I., výkres ho nejmenuje."],["Ruler in a white uniform","Probably Emperor Francis I; the drawing does not name him."],["Herrscher in weißer Uniform","Wahrscheinlich Kaiser Franz I., die Zeichnung nennt ihn nicht."]],portram:["o",["Rám portrétu","Oválný rám v hranatém poli."],["Frame of the portrait","An oval frame in a square field."],["Rahmen des Porträts","Ein ovaler Rahmen in einem eckigen Feld."]],kryt:["m",["Luna ve voze","Bohyně Měsíce drží srpek a její vůz táhne rak, znamení, ve kterém má Měsíc svůj dům. Oblaka zakrývají spodek měsíčního okna."],["Luna in her chariot","The goddess of the Moon holds a crescent, and her chariot is drawn by a crayfish, the sign in which the Moon has its house. The clouds cover the lower part of the Moon window."],["Luna im Wagen","Die Mondgöttin hält eine Sichel, ihren Wagen zieht ein Krebs, das Zeichen, in dem der Mond sein Haus hat. Die Wolken verdecken den unteren Teil des Mondfensters."]],mesic:["m",["Měsíc v okně","Výkres ho ukazuje v úplňku. Jak se měl pohybovat, z něj nepoznáme, v modelu proto stojí."],["Moon in the window","The drawing shows it full. How it was to move cannot be told from it, so it stands still in the model."],["Mond im Fenster","Die Zeichnung zeigt ihn als Vollmond. Wie er sich bewegen sollte, lässt sie nicht erkennen, im Modell steht er deshalb still."]],mesram:["o",["Měsíční okno","Výklenek s kazetami, ve kterém se objevuje Měsíc."],["Window of the Moon","The coffered recess in which the Moon appears."],["Mondfenster","Die kassettierte Nische, in der der Mond erscheint."]],strabo:["o",["Nápis Strabo a Ptolemaios","Latinský nápis je nazývá vynálezci astronomie. Leowille píše PTOLOMEVS a model to opakuje."],["Inscription naming Strabo and Ptolemy","The Latin inscription calls them the inventors of astronomy. Leowille spells the name PTOLOMEVS, and the model repeats it."],["Inschrift mit Strabon und Ptolemäus","Die lateinische Inschrift nennt sie die Erfinder der Astronomie. Leowille schreibt PTOLOMEVS, das Modell wiederholt es."]],luneta:["m",["Dva učenci u glóbu","Jeden zvedá kvadrant, druhý drží kružítko, vlevo stojí armilární sféra. Podle nápisu pod malbou jsou to asi Strabón a Ptolemaios."],["Two scholars at a globe","One raises a quadrant, the other holds a pair of compasses; an armillary sphere stands on the left. By the inscription below they are probably Strabo and Ptolemy."],["Zwei Gelehrte am Globus","Einer hebt einen Quadranten, der andere hält einen Zirkel, links steht eine Armillarsphäre. Nach der Inschrift darunter sind es wohl Strabon und Ptolemäus."]],panel_l:["m",["Tři učenci vlevo","Jeden stojí se založenýma rukama, druhý ukazuje k obloze, třetí přemýšlí nad knihou. Jména výkres neuvádí."],["Three scholars on the left","One stands with folded arms, the second points to the sky, the third ponders over a book. The drawing gives no names."],["Drei Gelehrte links","Einer steht mit verschränkten Armen, der zweite zeigt zum Himmel, der dritte sinnt über einem Buch. Namen nennt die Zeichnung nicht."]],panel_p:["m",["Tři učenci vpravo","Muž v turbanu zvedá prst, druhý stojí za bustou, třetí drží popsaný list. Jména výkres neuvádí."],["Three scholars on the right","A man in a turban raises a finger, the second stands behind the bust, the third holds a written sheet. The drawing gives no names."],["Drei Gelehrte rechts","Ein Mann mit Turban hebt den Finger, der zweite steht hinter der Büste, der dritte hält ein beschriebenes Blatt. Namen nennt die Zeichnung nicht."]],busta_l:["f",["Busta s vavřínem","Stojí na levé stříšce. Výkres ji nepojmenovává, na starším orloji tu stáli Augustus a Caesar."],["Bust with a laurel wreath","It stands on the left canopy. The drawing does not name it; on the older clock Augustus and Caesar stood here."],["Büste mit Lorbeerkranz","Sie steht auf dem linken Baldachin. Die Zeichnung nennt sie nicht, auf der älteren Uhr standen hier Augustus und Caesar."]],busta_p:["f",["Busta s vavřínem","Stojí na pravé stříšce. Výkres ji nepojmenovává, na starším orloji tu stáli Augustus a Caesar."],["Bust with a laurel wreath","It stands on the right canopy. The drawing does not name it; on the older clock Augustus and Caesar stood here."],["Büste mit Lorbeerkranz","Sie steht auf dem rechten Baldachin. Die Zeichnung nennt sie nicht, auf der älteren Uhr standen hier Augustus und Caesar."]],baldachyn:["o",["Stříška","Kryje figury se zvonky a nese bustu."],["Canopy","It covers the figures with the bells and carries a bust."],["Baldachin","Er überdacht die Figuren mit den Glocken und trägt eine Büste."]],balustrada:["o",["Balustráda","Zábradlí s kuželkami před malbami učenců."],["Balustrade","The railing with balusters in front of the paintings of the scholars."],["Balustrade","Das Geländer mit Balustern vor den Bildern der Gelehrten."]],jeviste:["o",["Horní jeviště","Otevřený výklenek se závitnicemi po stranách, stojí v něm dvojice figur."],["Upper stage","An open recess with scrolls at the sides, in which a pair of figures stands."],["Obere Bühne","Eine offene Nische mit Voluten an den Seiten, in der ein Figurenpaar steht."]],patro:["o",["Patro figur","Stěna se slepým obloukem a dvířky, ze kterých vycházejí zvířata a postavy."],["Storey of the figures","The wall with a blind arch and doors through which the animals and figures come out."],["Figurengeschoss","Die Wand mit Blendbogen und Türen, aus denen Tiere und Gestalten hervortreten."]],vrch:["o",["Horní stěna","Střední věžička s Měsícem a portrétem, po stranách stěny s malbami učenců."],["Upper wall","The central turret with the Moon and the portrait, on both sides the walls with the paintings of the scholars."],["Obere Wand","Das mittlere Türmchen mit Mond und Porträt, zu beiden Seiten die Wände mit den Bildern der Gelehrten."]],zadni:["h",["Zadní stěna výklenku","Zeď za dřevěným průčelím orloje."],["Back wall of the niche","The wall behind the wooden front of the clock."],["Rückwand der Nische","Die Mauer hinter der hölzernen Schauwand."]],stenabok:["t",["Boční stěna výklenku","Výklenek ve zdi radnice pochází nejpozději z poloviny 15. století. Stály v něm všechny postavené podoby orloje."],["Side wall of the niche","The niche in the town hall wall dates from the middle of the 15th century at the latest. Every version of the clock that was built stood in it."],["Seitenwand der Nische","Die Nische in der Rathausmauer stammt spätestens aus der Mitte des 15. Jahrhunderts. In ihr standen alle gebauten Fassungen der Uhr."]],klenbasd:["t",["Klenba výklenku","Lomený oblouk nad orlojem."],["Vault of the niche","The pointed arch above the clock."],["Gewölbe der Nische","Der Spitzbogen über der Uhr."]],podlaha:["t",...wn.podlaha.slice(1)],portal:wn.portal,stitu:wn.stitu,vez:wn.vez,veznihodiny:wn.veznihodiny,kram:wn.kram,okno:wn.okno,strecha:wn.strecha,radnice:wn.radnice,namesti:wn.namesti},Ld=(e)=>(u_.find(([t])=>t.test(e))||[])[1],Rl=(e)=>f_[e];var{hP:Xx,...p_}=Cd,si={...p_,title:["Leowillův návrh líce orloje, 1832","Leowille’s design for the front, 1832","Leowilles Entwurf der Schauseite, 1832"],name1832:["Leowillův návrh, 1832","Leowille’s design, 1832","Leowilles Entwurf, 1832"],over:["Návrh, který se neuskutečnil","A design that was not carried out","Ein nicht ausgeführter Entwurf"],note:["Takhle orloj zřejmě nikdy nevypadal. Je to návrh z roku 1832, barvy jsou domněnka a polohy ručiček dnešní výpočet.","The clock probably never looked like this. It is a design of 1832; the colours are conjecture and the positions of the hands are computed today.","So sah die Uhr wohl nie aus. Es ist ein Entwurf von 1832, die Farben sind eine Vermutung und die Stellungen der Zeiger heute berechnet."],rThird:["Sekundy","Seconds","Sekunden"],rDay:["Den v kalendáři","Day in the calendar","Tag im Kalender"],whatis1:["Líc olomouckého orloje, jak ho na listu z 28. září 1832 nakreslil hodinář Ludwig Leowille. Podle literatury se návrh neuskutečnil. Nakolik zachycuje starší stav orloje, nevíme.","The front of the Olomouc clock as the clockmaker Ludwig Leowille drew it on a sheet of 28 September 1832. According to the literature the design was not carried out. How far it records the older state of the clock is not known.","Die Schauseite der Olmützer Uhr, wie sie der Uhrmacher Ludwig Leowille auf einem Blatt vom 28. September 1832 zeichnete. Nach der Literatur wurde der Entwurf nicht ausgeführt. Wie weit er den älteren Zustand der Uhr zeigt, wissen wir nicht."],whatis2:["Rozvržení, rozměry a figury jsou odečtené z výkresu. Barvy, hloubka, záda figur a provedení maleb jsou domněnka. Figury a malby vytvořil podle výkresu generativní model.","The layout, the sizes and the figures are read from the drawing. The colours, the depth, the backs of the figures and the execution of the paintings are conjecture. The figures and paintings were made after the drawing by a generative model.","Aufteilung, Maße und Figuren sind aus der Zeichnung abgelesen. Farben, Tiefe, Rücken der Figuren und Ausführung der Malereien sind eine Vermutung. Figuren und Malereien schuf ein generatives Modell nach der Zeichnung."],moves1:["Ručky, síť hvězd a kalendář se otáčejí tak, jak orloj ukazoval podle popisů staršího stavu. Výkres sám pohyb nepopisuje. Síť hvězd je na něm jen zběžná a jasné hvězdy nejmenuje, její natočení je proto přibližné.","The hands, the net of stars and the calendar turn as the clock did according to the descriptions of its older state. The drawing itself does not describe any movement. It renders the net of stars loosely and names no stars, so its position is approximate.","Zeiger, Sternennetz und Kalender drehen sich so, wie die Uhr nach den Beschreibungen ihres älteren Zustands anzeigte. Die Zeichnung selbst beschreibt keine Bewegung. Das Sternennetz gibt sie nur flüchtig wieder und nennt keine Sterne, seine Stellung ist daher ungefähr."],moves2:["Figury, andělé, zvonky, Měsíc v okně i obraz Venuše stojí. Jak se měly pohybovat, výkres neříká.","The figures, the angels, the bells, the Moon in the window and the picture of Venus stand still. The drawing does not say how they were to move.","Figuren, Engel, Glocken, der Mond im Fenster und das Bild der Venus stehen still. Wie sie sich bewegen sollten, sagt die Zeichnung nicht."],author:["© 2026–2027 David Knespl. Předloha: Ludwig Leowille, výkres z 28. září 1832, Archiv města Olomouce, M1-1, Stavební úřad, inv. č. 318, kart. 74, sign. 45, list 3. O neuskutečnění návrhu: G. Oestmann 2014, s. 143.","© 2026–2027 David Knespl. Source: Ludwig Leowille, drawing of 28 September 1832, Olomouc City Archives, M1-1, Stavební úřad, inv. no. 318, box 74, sign. 45, sheet 3. On the design not being carried out: G. Oestmann 2014, p. 143.","© 2026–2027 David Knespl. Vorlage: Ludwig Leowille, Zeichnung vom 28. September 1832, Stadtarchiv Olmütz, M1-1, Stavební úřad, Inv.-Nr. 318, Kart. 74, Sign. 45, Blatt 3. Zur Nichtausführung des Entwurfs: G. Oestmann 2014, S. 143."],lib:["Prostor vykresluje knihovna three.js (licence MIT). Obrazy figur a maleb vytvořil model Qwen-Image-Edit-2511, prostorové tvary figur model TRELLIS.2, obojí na domácích počítačích. Písmo nadpisu Wochentags Zeichen je Yfrak od Yannise Haralambouse (licence SIL OFL 1.1).","The scene is drawn by the three.js library (MIT licence). The pictures of the figures and the paintings were made by the model Qwen-Image-Edit-2511, the solid shapes of the figures by TRELLIS.2, both on home computers. The lettering of the heading Wochentags Zeichen is Yfrak by Yannis Haralambous (SIL OFL 1.1 licence).","Den Raum zeichnet die Bibliothek three.js (MIT-Lizenz). Die Bilder der Figuren und die Malereien schuf das Modell Qwen-Image-Edit-2511, die räumlichen Formen der Figuren TRELLIS.2, beides auf Heimcomputern. Die Schrift der Überschrift Wochentags Zeichen ist Yfrak von Yannis Haralambous (Lizenz SIL OFL 1.1)."],age:["Stáří Měsíce","Age of the Moon","Mondalter"],aWheels:["Pustit den za deset sekund","Run a day in ten seconds","Einen Tag in zehn Sekunden laufen lassen"]},Cl={celek:{b:["Celek","Whole","Ganzes"],h:["Líc podle výkresu z roku 1832","The front after the drawing of 1832","Die Schauseite nach der Zeichnung von 1832"],t:["Hodinář Ludwig Leowille nakreslil roku 1832 pro olomoucký magistrát nový líc orloje. Dole kalendář, nad ním astroláb s malými ciferníky, výš figury z antických bájí a zvonkohra. Návrh se podle literatury neuskutečnil a výkres je šedý, barvy modelu jsou domněnka.","In 1832 the clockmaker Ludwig Leowille drew a new front of the clock for the Olomouc town council. At the bottom the calendar, above it the astrolabe with small dials, higher up figures from ancient myths and the carillon. According to the literature the design was not carried out, and the drawing is grey: the colours of the model are conjecture.","Der Uhrmacher Ludwig Leowille zeichnete 1832 für den Olmützer Magistrat eine neue Schauseite der Uhr. Unten der Kalender, darüber das Astrolabium mit kleinen Zifferblättern, weiter oben Figuren aus antiken Sagen und das Glockenspiel. Der Entwurf wurde nach der Literatur nicht ausgeführt, und die Zeichnung ist grau: Die Farben des Modells sind eine Vermutung."]},astrolab:{b:["Astroláb","Astrolabe","Astrolabium"],h:["Astroláb","The astrolabe","Das Astrolabium"],t:["Sluneční ručka ukazuje hodinu na prstenci s arabskými číslicemi, měsíční ručka místo Měsíce. Síť hvězd kreslí Leowille zběžně a její zvěrokruh má jen podobu šachovaného kruhu. V rozích dují čtyři větry.","The Sun hand shows the hour on the ring with Arabic numerals, the Moon hand the place of the Moon. Leowille draws the net of stars loosely, and its zodiac is only a chequered circle. Four winds blow in the corners.","Der Sonnenzeiger zeigt die Stunde auf dem Ring mit arabischen Ziffern, der Mondzeiger den Ort des Mondes. Das Sternennetz zeichnet Leowille flüchtig, sein Tierkreis ist nur ein gewürfelter Kreis. In den Ecken blasen vier Winde."],act:"aDay"},hodiny:{b:["Malé ciferníky","Small dials","Kleine Zifferblätter"],h:["Hodiny, čtvrti a sekundy","Hours, quarters and seconds","Stunden, Viertel und Sekunden"],t:["Vlevo dole jsou hodiny a nad nimi čtvrti, vpravo dole sekundy. Rozdělení je stejné jako po Briegelově opravě z let 1810 až 1811.","On the left are the hours below and the quarters above, on the right below the seconds. The arrangement is the same as after Briegel’s repair of 1810–1811.","Links sind unten die Stunden und darüber die Viertel, rechts unten die Sekunden. Die Anordnung ist dieselbe wie nach Briegels Reparatur von 1810–1811."],act:"aHour"},tyden:{b:["Dny v týdnu","Weekdays","Wochentage"],h:["Znamení dnů","Signs of the days","Zeichen der Tage"],t:["V okénku stojí Venuše, které patří pátek. Výkres je datovaný 28. září 1832 a to opravdu pátek byl. Na listu z neděle 20. července 1834 kreslí Leowille na stejném místě Slunce.","In the window stands Venus, to whom Friday belongs. The drawing is dated 28 September 1832, which was indeed a Friday. On a sheet of Sunday 20 July 1834 Leowille draws the Sun in the same place.","Im Fenster steht Venus, der der Freitag gehört. Die Zeichnung ist auf den 28. September 1832 datiert, und das war wirklich ein Freitag. Auf einem Blatt vom Sonntag, dem 20. Juli 1834, zeichnet Leowille an derselben Stelle die Sonne."]},kalendar:{clear:!0,b:["Kalendář","Calendar","Kalender"],h:["Kalendář a jeho ukazatel","The calendar and its pointer","Der Kalender und sein Weiser"],t:["Kotouč se otočí jednou za rok a okřídlená postava na něm ukazuje den. Má dvě tváře jako Janus, starou a mladou. Jména měsíců jsou německá, obrázky mezi nimi výkres jen naznačuje.","The disc turns once a year, and the winged figure points to the day on it. It has two faces like Janus, an old and a young one. The names of the months are German; the drawing only hints at the pictures between them.","Die Scheibe dreht sich einmal im Jahr, die geflügelte Figur zeigt darauf den Tag. Sie hat zwei Gesichter wie Janus, ein altes und ein junges. Die Monatsnamen sind deutsch, die Bilder dazwischen deutet die Zeichnung nur an."],act:"aMonth"},mriz:{b:["Mříž","Railing","Gitter"],h:["Mříž před výklenkem","The railing in front of the niche","Das Gitter vor der Nische"],t:["Leowillův výkres ji nemá, tady je navíc. Mříž před výklenkem je na pohledech z let 1729 a 1732 a na fotografii z roku 1863, podle které má tvar. Jak vypadala v roce 1832, nevíme. U částí, které leží za ní, se odsune sama.","Leowille’s drawing does not show it; it is added here. A railing in front of the niche is on views of 1729 and 1732 and in a photograph of 1863, which gives it its shape. What it looked like in 1832 is not known. At the stops for parts behind it, it steps aside by itself.","Leowilles Zeichnung zeigt es nicht, hier ist es ergänzt. Ein Gitter vor der Nische ist auf Ansichten von 1729 und 1732 und auf einer Fotografie von 1863, nach der es geformt ist. Wie es 1832 aussah, wissen wir nicht. Bei Teilen, die dahinter liegen, weicht es von selbst."],act:"aGrille"},orfeus:{b:["Orfeus a Diana","Orpheus and Diana","Orpheus und Diana"],h:["Orfeus a Diana","Orpheus and Diana","Orpheus und Diana"],t:["Dole hraje Orfeus na lyru a dvířky k němu přicházejí velbloud a jelen, před ním skáče medvěd. Nad nimi loví Diana se psem jelena.","Below, Orpheus plays the lyre; a camel and a stag come to him through the doors and a bear leaps in front of him. Above them Diana hunts a stag with her hound.","Unten spielt Orpheus die Leier, durch die Türen kommen Kamel und Hirsch zu ihm, vor ihm springt ein Bär. Darüber jagt Diana mit ihrem Hund einen Hirsch."]},bakchus:{b:["Bakchus","Bacchus","Bacchus"],h:["Bakchus a tři Grácie","Bacchus and the three Graces","Bacchus und die drei Grazien"],t:["Bůh vína zvedá číši a kolem něj tančí tři bakchantky s tamburínami. Nad nimi jsou tři Grácie s girlandou. Na výkresu jsou postavy zčásti nahé, v modelu oblečené.","The god of wine raises his cup, and three bacchantes with tambourines dance around him. Above them are the three Graces with a garland. On the drawing the figures are partly nude, in the model they are clothed.","Der Gott des Weines hebt den Becher, um ihn tanzen drei Bacchantinnen mit Tamburinen. Darüber sind die drei Grazien mit einer Girlande. Auf der Zeichnung sind die Gestalten teils nackt, im Modell bekleidet."]},andele:{b:["Zvonkohra","Carillon","Glockenspiel"],h:["Šestnáct andělů","Sixteen angels","Sechzehn Engel"],t:["Andělé s kladívky sedí ve třech řadách nad zvonky. Stejný počet andělů měl barokní orloj a dochovali se v olomouckém muzeu. Tady jsou nakreslení podle Leowilla, ne podle dochovaných kusů.","The angels with mallets sit in three rows above the bells. The Baroque clock had the same number of angels, and they survive in the Olomouc museum. Here they follow Leowille’s drawing, not the surviving pieces.","Die Engel mit Hämmern sitzen in drei Reihen über den Glocken. Ebenso viele Engel hatte die barocke Uhr, sie sind im Olmützer Museum erhalten. Hier folgen sie Leowilles Zeichnung, nicht den erhaltenen Stücken."]},jeviste:{b:["Horní figury","Upper figures","Obere Figuren"],h:["Muži s kladivy, Smrt a zvoník","The hammer men, Death and the ringer","Hammermänner, Tod und Glöckner"],t:["Vlevo stojí pod dvěma zvonky dva muži s kladivy. Vpravo je pod zvonkem kostlivec s kosou a muž, který tahá za provaz.","On the left two men with hammers stand under two bells. On the right, under one bell, are a skeleton with a scythe and a man pulling the rope.","Links stehen unter zwei Glocken zwei Männer mit Hämmern. Rechts sind unter einer Glocke ein Gerippe mit Sense und ein Mann, der am Seil zieht."]},luna:{b:["Měsíc","Moon","Mond"],h:["Luna a panovník","Luna and the ruler","Luna und der Herrscher"],t:["V okně je Měsíc v úplňku a pod ním Luna ve voze, který táhne rak. Na oválném portrétu pod ní je panovník v bílé uniformě, nejspíš císař František I.","In the window is the full Moon, and below it Luna in a chariot drawn by a crayfish. The oval portrait beneath shows a ruler in a white uniform, probably Emperor Francis I.","Im Fenster steht der Vollmond, darunter Luna in einem Wagen, den ein Krebs zieht. Das ovale Porträt darunter zeigt einen Herrscher in weißer Uniform, wahrscheinlich Kaiser Franz I."]},ucenci:{b:["Malby učenců","Painted scholars","Gemalte Gelehrte"],h:["Učenci pod obloukem","Scholars under the arch","Gelehrte unter dem Bogen"],t:["Pod vrcholem oblouku měří dva učenci velký glóbus. Nápis pod nimi jmenuje Strabóna a Ptolemaia. Za dvěma bustami stojí další šestice bez jmen.","Under the top of the arch two scholars measure a large globe. The inscription below names Strabo and Ptolemy. Six more, without names, stand behind the two busts.","Unter dem Scheitel des Bogens vermessen zwei Gelehrte einen großen Globus. Die Inschrift darunter nennt Strabon und Ptolemäus. Sechs weitere ohne Namen stehen hinter den beiden Büsten."]},radnice:{b:["Radnice","Town hall","Rathaus"],h:["Radnice kolem výklenku","The town hall around the niche","Das Rathaus um die Nische"],t:["Radnice je v modelu společná pro všechny podoby orloje a ukazuje stav z 60. let 19. století, jak ho zachytily fotografie. Leowille ji nekreslil.","The town hall is the same in all versions of the clock and shows the state of the 1860s, as photographs recorded it. Leowille did not draw it.","Das Rathaus ist im Modell für alle Fassungen der Uhr dasselbe und zeigt den Zustand der 1860er Jahre nach Fotografien. Leowille zeichnete es nicht."]}};var Ll=[1800,2100],Ud=null,Il=[0.005,5.367],Nd={slunce:Il,luna:Il,rete:Il,hodina:[-1.94,4.777],ctvrt:[-1.945,5.966],treti:[1.932,4.77],kalendar:[0.002,2.94],mriz:[0,0],1832:{}},Fd=Pd,m_=ps(1832,9,28,12),Dl=Dd(m_);function js(e,t){let n=la(t),i=Dl.at(t),s=90-n.H,r=s+i.E,a=s+i.R,o=Math.floor(n.t*3600+0.0001)%60;return{s:{t:n.t,day:n.day,phase:Ct(i.E,360),sky:n},sec:o,a:{slunce:s,luna:r,rete:a,hodina:90-30*n.t,ctvrt:90-360*Ct(n.t,1),treti:90-6*o,kalendar:-n.day*360/365,mesic:r,zverokruh:a,obezne:i.k30,vlozeny:i.k6,mriz:0}}}var Pl=107.6,zl={vlozeny:-12.543,obezne:-4.774,zverokruh:1.762},ha={1832:{slunce:Pl,luna:29.8,rete:44,hodina:32.2,ctvrt:106.3,treti:9.8,kalendar:-2,mriz:0,mesic:Pl+Dl.E0,zverokruh:Pl+Dl.R0+zl.zverokruh,obezne:zl.obezne,vlozeny:zl.vlozeny}},g_=new Set(["andel","zvonek","menada","cimbal","radnice","oblacek"]),v_=new Set(["sloup","konzola","baldachyn","balustrada","jeviste","patro","stenabok"]),Od=(e)=>{let t=Ld(e),n=e.match(/_([LP])\d*(_|$)/)?.[1]??"";return!t?e:g_.has(t)?t+"|"+e:v_.has(t)?t+"|"+n:t},Ul={mriz:[[0,1.75,1.9],[6.6,3.8],[0.3,0.06,1]],celek:[[0,7.1,0],[6.4,14.6],[-0.1,-0.02,1]],astrolab:[[0,5.37,0],[2.5,2.5],[0.1,-0.06,1]],hodiny:[[0,5.37,0],[5.2,2.7],[-0.08,-0.04,1]],tyden:[[1.93,5.75,0],[1.3,1.3],[-0.16,-0.05,1]],kalendar:[[-0.4,2.95,0],[3.2,2.6],[-0.08,0.05,1]],orfeus:[[-1.69,7.45,0],[2.3,2.1],[0.12,-0.1,1]],bakchus:[[1.69,7.45,0],[2.3,2.1],[-0.12,-0.1,1]],andele:[[0,7.4,0],[1.6,1.9],[0.1,-0.14,1]],jeviste:[[0,9.2,0],[5.3,1.9],[-0.06,-0.16,1]],luna:[[0,10.1,0],[1.8,3.2],[0.06,-0.2,1]],ucenci:[[0,11.9,0],[5.6,3.2],[-0.05,-0.26,1]],radnice:[[3.8,11.3,0],[49,26.6],[-0.22,-0.09,1]]},Bd=[-2.88,2.88],Hd=["age",(e)=>e.nr(e.s.phase/360*29.5)+{cs:" dne",en:" days",de:" Tage"}[e.lang]],Gd=["rMoon",(e)=>e.say(Id[Math.floor(Ct(e.s.phase+22.5,360)/45)])],Nl=[Hd,Gd],Fl=[["rHour",(e)=>e.hm],["rThird",(e)=>String(e.now.sec)],Hd,Gd,["rDay",(e)=>e.day({day:"numeric",month:"long"})]];var __=async(e)=>new Uint8Array(await new Response(e.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer());async function da(e){let t=await fetch(e);if(!t.ok)throw Error(e+" "+t.status);let n=await __(t),i=new DataView(n.buffer).getUint32(0,!0);return[JSON.parse(new TextDecoder().decode(n.subarray(4,4+i))),n.subarray(4+i)]}function ua(e,t,n){let i=0;for(let s of e){let r=3*s.t,a=s.v,o=new Uint32Array(r),l=new Float32Array(3*a),h=new Int8Array(4*a),c=(u,m=0)=>{let v=0;for(let _=0;_<a;_++)v=v+(t[i+_]|t[i+a+_]<<8)&65535,u(_,v+m);i+=2*a};for(let u=0,m=0;u<r;u++){let v=t[i+u]|t[i+r+u]<<8|t[i+2*r+u]<<16;if(o[u]=m-v,!v)m++}i+=3*r,c((u,m)=>l[3*u]=s.lo[0]+m*s.st),c((u,m)=>l[3*u+2]=-(s.lo[1]+m*s.st)),c((u,m)=>l[3*u+1]=s.lo[2]+m*s.st);for(let u=0,m=0,v=0;u<a;u++){m=m+t[i+u]&255,v=v+t[i+a+u]&255;let _=m/127-1,f=v/127-1,p=1-Math.abs(_)-Math.abs(f);if(p<0){let x=_;_=(1-Math.abs(f))*(x<0?-1:1),f=(1-Math.abs(x))*(f<0?-1:1)}let E=127/Math.hypot(_,f,p);h[4*u]=Math.round(_*E),h[4*u+1]=Math.round(p*E),h[4*u+2]=Math.round(-f*E)}i+=2*a;let d=null;if(s.uv)d=new Float32Array(2*a),c((u,m)=>d[2*u]=(m+s.uv[0])/8192),c((u,m)=>d[2*u+1]=(m+s.uv[1])/8192);n.push({I:o,P:l,N:h,U:d,v:a})}return i}var y_={1747:0.25,1811:0.4,1898:0.05,1926:0.1,1575:0.22,1662:0.22,1832:0.22,"1866-prokes":0.22},b_={1747:!0,1811:!0,1575:!0,1662:!0,1832:!0,"1866-prokes":!0},ca=(e)=>{let t=new Ye(e);return`vec3(${[t.r,t.g,t.b].map((n)=>n.toFixed(4))})`},$t={nater:(e)=>({tone:[-0.1,0.08],mid:0.035,flow:0.09+0.14*e,fc:"#4b4236",dust:0.22+0.3*e,dc:"#948a78",bare:[0.885-0.115*e,0.8],bc:"#a28b6d",dirt:0.34+0.3*e,rough:[0.4,0.56,0.25]}),malba:(e)=>({tone:[-0.1,0.08],mid:0.035,flow:0.08+0.12*e,fc:"#4b4236",dust:0.22+0.3*e,dc:"#948a78",bare:[0.91-0.115*e,0.14],bc:"#a28b6d",dirt:0.34+0.3*e,rough:[0.62,0.78,0.25]}),freska:(e)=>({tone:[-0.1,0.07],mid:0.05,flow:0.07+0.12*e,fc:"#6f6452",dust:0.1,dc:"#d9d3c3",bare:[0.88-0.11*e,0.2],bc:"#cfc6b1",dirt:0.45,rough:[0.88,0.94,0]}),omitka:(e)=>({tone:[-0.13,0.08],mid:0.05,flow:0.09+0.12*e,fc:"#7d7260",dust:0.45,dc:"#7d7668",bare:[0.84-0.05*e,0.5],bc:"#a99a80",dirt:0.45,rough:[0.87,0.93,0]}),zlato:(e)=>({tone:[-0.12,0.1],mid:0.02,flow:0,fc:"#000000",dust:0.2,dc:"#857a66",bare:[0.86-0.08*e,0.55],bc:"#7a3b22",dirt:0.55,rough:[0.24,0.42,0.2]}),zelezo:(e)=>({tone:[-0.12,0.1],mid:0.05,flow:0,fc:"#000000",dust:0.2,dc:"#857a66",bare:[0.74-0.03*e,0.6],bc:"#6d4630",dirt:0.55,rough:[0.55,0.74,0.1]}),zlato_hladke:(e)=>({...$t.zlato(e),bare:[2,0]}),cerne:()=>({tone:[-0.15,0.2],mid:0.05,flow:0,fc:"#000000",dust:0.12,dc:"#857a66",bare:[2,0],bc:"#000000",dirt:0.4,rough:[0.34,0.48,0.1]}),socha:(e)=>({tone:[-0.03,0.03],mid:0.05,flow:0,fc:"#000000",dust:0.1+0.22*e,dc:"#948a78",bare:[0.9-0.08*e,0.5],bc:"#b0a188",dirt:0.4+0.25*e,rough:null}),tma:()=>({tone:[0,0],mid:0,flow:0,fc:"#000000",dust:0,dc:"#000000",bare:[2,0],bc:"#000000",dirt:0,rough:[0.95,0.95,0]}),sklo:()=>({tone:[0,0],mid:0,flow:0,fc:"#000000",dust:0,dc:"#000000",bare:[2,0],bc:"#000000",dirt:0,rough:[0.08,0.08,0]})};$t.nezname=()=>({...$t.tma(),rough:[0.85,0.85,0]});$t.ciste=$t.nezname;$t.tabule=()=>({...$t.sklo(),rough:[0.02,0.02,0]});var Ol=0.08,x_=0.22;$t.dlazba=$t.omitka;$t.zed=(e)=>({...$t.omitka(e),tone:[-0.07,0.05],mid:0.03,dust:0.14});$t.taska=(e)=>({...$t.omitka(e),tone:[-0.22,0.16],dust:0.08});var At=(e)=>Number(e).toFixed(4),S_=`{
#define VIEW(x) texture(prevod, clamp((log2(max(x, 1e-5)) + 8.) / 14., 0., 1.) * RANGE + HALF).rgb
vec3 m = ${At(Ol*x_)} * gl_FragColor.rgb, a = VIEW(vec3(.02)), b = VIEW(vec3(.3)), c = VIEW(m + ${At(1-Ol)} * .02), d = VIEW(m + ${At(1-Ol)} * .3); float k = clamp(dot((d - c) / (b - a), vec3(1. / 3.)), 0., 1.); gl_FragColor = vec4(max(c - k * a, 0.), 1. - k); }`;function w_(e,t,n,i,s){let r=$t[t](y_[n]),a=b_[n]&&r.bare[1]>0;return e.onBeforeCompile=(o)=>{Object.assign(o.uniforms,i),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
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
#endif`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= vSky; reflectedLight.indirectSpecular *= mix(.06, 1., clamp(vSky.g * 2.6, 0., 1.));").replace("#include <tonemapping_fragment>",t==="tabule"?S_.replaceAll("RANGE",At((i.prevod.value.image.width-1)/i.prevod.value.image.width)).replaceAll("HALF",At(0.5/i.prevod.value.image.width)):"gl_FragColor.rgb = texture(prevod, clamp((log2(max(gl_FragColor.rgb, 1e-5)) + 8.) / 14., 0., 1.) * RANGE + HALF).rgb;".replace("RANGE",At((i.prevod.value.image.width-1)/i.prevod.value.image.width)).replace("HALF",At(0.5/i.prevod.value.image.width))).replace("#include <colorspace_fragment>","")},e.customProgramCacheKey=()=>t+n+(s?"r":"")+(e.map?"m":""),e}function Bl(e,t,n){let i=e**3,s=new Uint8Array(4*i).fill(255);for(let a=0;a<3;a++,n+=i)for(let o=0,l=0;o<i;o++)s[4*o+a]=l=l+t[n+o]&255;let r=new Ds(s,e,e,e);return r.format=an,r.minFilter=r.magFilter=Rn,r.unpackAlignment=1,r.needsUpdate=!0,r}function Hl(e){let t=new Float32Array(32768);for(let i=0;i<64;i++)for(let s=0;s<128;s++)t.set([...e[128*i+(s+32)%128],1],4*(128*i+s));let n=new Vr(t,128,64,an,Cn);return n.mapping=Ki,n.magFilter=n.minFilter=Rn,n.needsUpdate=!0,n}function M_(e,t,n,i){let s=new Map,r=new Bs;return(a,o=!0)=>{if(!s.has(a))s.set(a,new Promise((l)=>r.load(`${e}${a}.webp?v=${t}`,(h)=>{if(n&&!/^(kalendar|hlavni|sum|orloj)/.test(a)&&h.image.width>600){let d=document.createElement("canvas");d.width=h.image.width>>1,d.height=h.image.height>>1,d.getContext("2d").drawImage(h.image,0,0,d.width,d.height),h.image=d}if(o)h.colorSpace=Is;h.anisotropy=8,i(),l(h)},null,()=>l(null))));return s.get(a)}}function Vd({base:e,version:t,pictures:n,small:i,redraw:s,axes:r,who:a=(o)=>o}){let o=(d)=>`${e}${d}?v=${t}`,l=M_(e+"obr/",n,i,s),h=null,c=null;return async(d)=>{let u=l("sum",!1).then((S)=>(S.wrapS=S.wrapT=Ji,S.needsUpdate=!0,S)),[[m,v],[_,f],p]=await Promise.all([h||=da(o("spolecne.bin")),da(o(d+".bin")),u]),E=[],x=ua(m.g,v,E),w=ua(_.g,f,E),I={sum:{value:p},prevod:{value:c||=Bl(m.cube,v,x)},jas:{value:_.light},modra:{value:new P(..._.warm)}},k=new dn,C={},O=new Map;for(let[S,b,A,F,V,B,Z]of _.rows){let W=E[S],Q=new Uint8Array(2*W.v);for(let z=0;z<2;z++,w+=W.v)for(let Y=0,ee=0;Y<W.v;Y++)Q[2*Y+z]=ee=ee+f[w+Y]&255;let H=[Z,A,F,B].join("|");if(!O.has(H))O.set(H,[]);O.get(H).push({s:W,L:Q,col:V,name:_.names[b]})}for(let[S,b]of O){let[A,F,V,B]=S.split("|"),Z=b.reduce((ye,M)=>ye+M.s.v,0),W=b.reduce((ye,M)=>ye+M.s.I.length,0),Q=new Float32Array(3*Z),H=new Int8Array(4*Z),z=new Uint8Array(4*Z),Y=new Uint8Array(2*Z),ee=V||F==="dlazba"?new Float32Array(2*Z):null,re=new Uint32Array(W),ue=[],xe=0,G=0;for(let ye of b){if(Q.set(ye.s.P,3*xe),H.set(ye.s.N,4*xe),Y.set(ye.L,2*xe),ee)if(ye.s.U)ee.set(ye.s.U,2*xe);else for(let pe=0;pe<ye.s.v;pe++)ee[2*(xe+pe)]=ye.s.P[3*pe]/2,ee[2*(xe+pe)+1]=ye.s.P[3*pe+2]/2;let M=[...ye.col.map((pe)=>Math.round(255*Math.sqrt(pe))),255];for(let pe=0;pe<ye.s.v;pe++)z.set(M,4*(xe+pe));for(let pe=0;pe<ye.s.I.length;pe++)re[G+pe]=ye.s.I[pe]+xe;ue.push([G,ye.s.I.length,a(ye.name)]),xe+=ye.s.v,G+=ye.s.I.length}let U=new Yt;if(U.setAttribute("position",new st(Q,3)),U.setAttribute("normal",new st(H,4,!0)),U.setAttribute("svetlo",new st(Y,2,!0)),ee)U.setAttribute("uv",new st(ee,2));U.setIndex(new st(re,1));let K=w_(new as({metalness:+B,roughness:1,side:F==="socha"?ei:Dt}),F,d,I,V==="rete"),ae=F==="dlazba"?"dlazba_namesti":V;if(F==="tabule")Object.assign(K,{transparent:!0,depthWrite:!1,blending:Sr,blendSrc:wr,blendDst:Mr});if(ae){if(K.color.setRGB(...b[0].col),l(ae).then((ye)=>{if(!ye)return;if(F==="dlazba")ye.wrapS=ye.wrapT=Ji;K.map=ye,K.color.set(16777215),K.needsUpdate=!0,s()}),F==="socha")K.roughness=0.55,l(ae+"_kov",!1).then((ye)=>{if(!ye)return;K.metalnessMap=K.roughnessMap=ye,K.metalness=K.roughness=1,K.needsUpdate=!0,s()})}else U.setAttribute("color",new st(z,4,!0)),K.vertexColors=!0;let ve=new St(U,K);ve.userData.parts=sa(ue,Q,re);let Se=(ye)=>{if(!ye)return k;if(!C[ye]){let M=C[ye]=new dn,[pe,Me,Ce,we=0,We]=r[d]?.[ye]||r[ye];M.matrixAutoUpdate=!1,M.userData={x:pe,y:Me,z:we,axis:We&&new P(...We)},Se(Ce).add(M)}return C[ye]};Se(A).add(ve)}return{root:k,turn:C,mirror:Hl(_.okoli),tri:E.reduce((S,b)=>S+b.I.length/3,0)}}}var Wn=["Tato část stojí, výkres neuvádí počty zubů.","This part stands still; the drawing gives no numbers of teeth.","Dieser Teil steht still, die Zeichnung nennt keine Zähnezahlen."],Wd=["Nevíme, nakolik řez zachycuje stroj po Briegelově opravě a nakolik Leowillův návrh. Hloubky dílů jsou odhad.","We do not know how far the section shows the movement after Briegel’s repair and how far Leowille’s proposal. The depths of the parts are an estimate.","Wir wissen nicht, wie weit der Schnitt das Werk nach Briegels Reparatur zeigt und wie weit Leowilles Vorschlag. Die Tiefen der Teile sind geschätzt."],T_={v:["Dochovalo se v muzeu.","It survives in the museum.","Im Museum erhalten."],j:["Tuto část stroje zmiňuje Jurende roku 1813, tvar je z výkresu a hloubka je odhad.","Jurende mentions this part of the movement in 1813; the shape is from the drawing, the depth is an estimate.","Diesen Teil des Werks erwähnt Jurende 1813, die Form ist aus der Zeichnung, die Tiefe geschätzt."],k:["Funkce je podle Knespla a Šimka (2019), tvar je z výkresu. Jurende tu roku 1813 popisuje jiný ukazatel.","The function follows Knespl and Šimek (2019), the shape is from the drawing. In 1813 Jurende describes a different indicator here.","Die Funktion nach Knespl und Šimek (2019), die Form aus der Zeichnung. Jurende beschreibt hier 1813 eine andere Anzeige."],h:["Tloušťka i poloha jsou odhad.","Its thickness and place are an estimate.","Stärke und Lage sind geschätzt."],d:["Známe jen z výkresu, hloubka je odhad.","Known only from the drawing; the depth is an estimate.","Nur aus der Zeichnung bekannt, die Tiefe ist geschätzt."],q:["Výkres to neukazuje, díl je doplněný.","The drawing does not show it; the part is added.","Die Zeichnung zeigt es nicht, das Teil ist ergänzt."],o:["Nedochoval se, počet zubů je dopočtený.","It has not survived; the number of teeth is calculated.","Nicht erhalten, die Zähnezahl ist berechnet."],e:["Je to domněnka podle polohy.","This is an assumption from its position.","Das ist eine Vermutung nach der Lage."]},E_=["podlaha","stojka","nosnik"],A_=[[/^VII_(slunecni)/,"k114"],[/^VII_mesicni/,"k118"],[/^VII_vnitrni/,"k59"],[/^VII_zverokruh/,"k73"],[/^VII_obezne/,"k30"],[/^VII_pastorek_6/,"k6"],[/^VII_pastorek_3/,"k3"],[/^VII_cep/,"cep"],[/^VII_osa/,"osa"],[/^VII_(mezikolo|hridel_mezikola)/,"mezikolo"],[/^VII_(hnaci|hridel_hnaciho)/,"hnaci"],[/^VIII_deska/,"deska"],[/^VIII_osa/,"osadesky"],[/^VIII_/,"tyc"],[/^VI_valec|^VI_hridel|^VI_celo/,"valec"],[/^VI_kolik/,"koliky"],[/^VI_zvonek/,"zvonky"],[/^VI_(paka|klaviatura)/,"klaviatura"],[/^VI_/,"stojanVI"],[/^I_kolo|^I_hridel/,"kolaI"],[/^I_(kotva)/,"kotvaI"],[/^I_svisly/,"svisly"],[/^I_druhy/,"druhy"],[/^I_(odber|venec)/,"odber"],[/^I_pastorek/,"pastorkyI"],[/^I_buben/,"bubenI"],[/^I_(zavazi|kladka|hak|lano)/,"zavaziI"],[/^I_/,"ramI"],[/^II_kolo|^II_hridel/,"kolaII"],[/^II_kotouc|^II_tahlo_kotouce/,"kruhII"],[/^II_(kladivo|paka_kladiva|tahlo_vzhuru)/,"kladivo"],[/^II_(paka|tahlo)/,"pakyII"],[/^II_/,"ramII"],[/^III_(cevnik|hridel_cevniku)/,"cevnik"],[/^III_/,"hridelIII"],[/^XI_kolo/,"kolotoc"],[/^XI_(hridel_[lp]|cep)/,"hridelXI"],[/^XI_/,"cevnikXI"],[/^IIII_vetrnik|^IIII_(hridel|pastorek)_vetrniku/,"vetrnik"],[/^IIII_(buben|lano)/,"bubenIIII"],[/^IIII_paka/,"pakaIIII"],[/^IIII_(kolo|pastorek|hridel)/,"kolaIIII"],[/^IIII_spojka/,"spojka"],[/^IIII_/,"ramIIII"],[/^V_(paka|vodorovne|uhlova)/,"vypousteni"],[/^V_snura/,"snury"],[/^V_kyvadlo/,"kyvadlo"],[/^V_(kolo|hridel)/,"kolaV"],[/^V_kotva/,"kotvaV"],[/^V_pastorek/,"pastorkyV"],[/^V_buben/,"bubenV"],[/^V_(zavazi|kladka|hak|lano)/,"zavaziV"],[/^V_/,"ramV"],[/^IX_(kolo_dolni|dolni_osa)/,"hodinyIX"],[/^IX_(kolo_horni|horni_osa)/,"ctvrtiIX"],[/^IX_/,"prevodIX"],[/^X_(kotouc|osa)/,"tyden"],[/^X_paprsek/,"paprsek"],[/^X_pero/,"pero"],[/^X_/,"pakaX"],[/^XII_mesic/,"terce"],[/^XII_(kotouc|pole|osa)/,"kotouc"],[/^XII_/,"prevodXII"],[/^podlaha/,"podlaha"],[/^stojka/,"stojka"],[/^nosnik/,"nosnik"],[/^(podstavec|konzola)/,"podstavec"]],k_={k114:["v",["Sluneční kolo, 114 zubů","Otočí se jednou za den a nese s sebou oběžné kolo. Průměr má 93 cm."],["Sun wheel, 114 teeth","It turns once a day and carries the planet wheel with it. It is 93 cm across."],["Sonnenrad, 114 Zähne","Es dreht sich einmal am Tag und trägt das Umlaufrad mit. Sein Durchmesser beträgt 93 cm."]],k118:["v",["Měsíční kolo, 118 zubů","Má o čtyři zuby víc než sluneční, proto se za ním denně opozdí o 12 stupňů."],["Moon wheel, 118 teeth","It has four teeth more than the Sun wheel, so it falls 12 degrees behind it every day."],["Mondrad, 118 Zähne","Es hat vier Zähne mehr als das Sonnenrad und bleibt daher täglich um 12 Grad hinter ihm zurück."]],k59:["v",["Vnitřní kolo, 59 zubů","Je spojené s měsíčním kolem a pohání vložený pastorek."],["Inner wheel, 59 teeth","It is joined to the Moon wheel and drives the inserted pinion."],["Inneres Rad, 59 Zähne","Es ist mit dem Mondrad verbunden und treibt den eingesetzten Trieb."]],k73:["v",["Kolo zvěrokruhu, 73 zubů","Za rok udělá o jednu otáčku víc než Slunce."],["Zodiac wheel, 73 teeth","In a year it makes one turn more than the Sun."],["Tierkreisrad, 73 Zähne","In einem Jahr macht es eine Umdrehung mehr als die Sonne."]],k30:["v",["Oběžné kolo, 30 zubů","Obíhá se slunečním kolem a vůči němu se otočí za 15 dní."],["Planet wheel, 30 teeth","It goes round with the Sun wheel and turns against it in 15 days."],["Umlaufrad, 30 Zähne","Es läuft mit dem Sonnenrad um und dreht sich ihm gegenüber in 15 Tagen einmal."]],k6:["o",["Vložený pastorek, 6 zubů","Přenáší pohyb z kola s 59 zuby na oběžné kolo. Na výkresu je to malý kroužek mezi nimi."],["Inserted pinion, 6 teeth","It passes the motion from the wheel with 59 teeth to the planet wheel. On the drawing it is a small circle between them."],["Eingesetzter Trieb, 6 Zähne","Er überträgt die Bewegung vom Rad mit 59 Zähnen auf das Umlaufrad. Auf der Zeichnung ist er ein kleiner Kreis dazwischen."]],k3:["o",["Pastorek, 3 zuby","Sedí na ose oběžného kola a posouvá zvěrokruh proti Slunci o jednu otáčku za rok."],["Pinion, 3 teeth","It sits on the axis of the planet wheel and moves the zodiac against the Sun by one turn a year."],["Trieb, 3 Zähne","Er sitzt auf der Achse des Umlaufrads und verschiebt den Tierkreis gegen die Sonne um eine Umdrehung im Jahr."]],cep:["q",["Čep oběžného kola","Nese ho sluneční kolo."],["Stud of the planet wheel","It is carried by the Sun wheel."],["Zapfen des Umlaufrads","Ihn trägt das Sonnenrad."]],osa:["q",["Osa ukazovacího stroje","Společná osa kol Slunce, Měsíce a zvěrokruhu."],["Axis of the indicating work","The common axis of the wheels of the Sun, the Moon and the zodiac."],["Achse des Zeigerwerks","Die gemeinsame Achse der Räder von Sonne, Mond und Tierkreis."]],mezikolo:["j",["Mezilehlé kolo","Mělo pohánět sluneční i měsíční kolo. Na výkresu je větší než dochovaný kus a zuby nemá, proto stojí."],["Intermediate wheel","It was to drive both the Sun wheel and the Moon wheel. On the drawing it is larger than the surviving piece and has no teeth, so it stands still."],["Zwischenrad","Es sollte Sonnen- und Mondrad treiben. Auf der Zeichnung ist es größer als das erhaltene Stück und hat keine Zähne, deshalb steht es still."]],hnaci:["j",["Hnací kolo","Sem měl přicházet pohyb od hlavního stroje. Záběr se svislým hřídelem Leowille nezakreslil."],["Driving wheel","Here the motion was to arrive from the main movement. Leowille did not draw how it meshed with the vertical arbor."],["Antriebsrad","Hier sollte die Bewegung vom Hauptwerk ankommen. Den Eingriff mit der senkrechten Welle zeichnete Leowille nicht."]],deska:["j",["Kalendářní deska","Otočná deska kalendáře. Její údaje model nemá."],["Calendar plate","The turning plate of the calendar. The model leaves out its data."],["Kalenderscheibe","Die drehbare Scheibe des Kalenders. Ihre Angaben fehlen im Modell."]],osadesky:["q",["Osa kalendářní desky","Deska se na ní otáčela."],["Axis of the calendar plate","The plate turned on it."],["Achse der Kalenderscheibe","Auf ihr drehte sich die Scheibe."]],tyc:["j",["Tyč ke kalendáři","Vede od ukazovacího stroje k desce. Jak s ní hýbala, výkres neukazuje."],["Rod to the calendar","It leads from the indicating work to the plate. The drawing does not show how it moved the plate."],["Stange zum Kalender","Sie führt vom Zeigerwerk zur Scheibe. Wie sie diese bewegte, zeigt die Zeichnung nicht."]],valec:["j",["Válec zvonkohry","Dřevěný válec o průměru asi 44 cm, kolíky na něm zvedají páky ke zvonkům."],["Barrel of the carillon","A wooden barrel about 44 cm across; its pins lift the levers to the bells."],["Walze des Glockenspiels","Eine Holzwalze von etwa 44 cm Durchmesser, ihre Stifte heben die Hebel zu den Glocken."]],koliky:["q",["Kolíky na válci","Určovaly melodii. Skladby neznáme, jejich rozmístění je proto náhodné."],["Pins on the barrel","They determined the tune. The tunes are unknown, so the pins are placed at random."],["Stifte auf der Walze","Sie bestimmten die Melodie. Die Melodien sind unbekannt, die Verteilung ist daher zufällig."]],zvonky:["j",["Zvonky","Výkres jich má asi 19, Jurende roku 1813 napočítal 11. Velikost a rozestupy jsou odhad."],["Bells","The drawing has about 19; in 1813 Jurende counted 11. Their size and spacing are an estimate."],["Glocken","Die Zeichnung hat etwa 19, Jurende zählte 1813 elf. Größe und Abstände sind geschätzt."]],klaviatura:["j",["Klaviatura","Páky, které kolíky zvedají a které tlučou do zvonků."],["Keyboard","Levers that are lifted by the pins and strike the bells."],["Klaviatur","Hebel, die von den Stiften gehoben werden und die Glocken anschlagen."]],stojanVI:["j",["Stojan zvonkohry","Nese válec, páky i zvonky."],["Stand of the carillon","It carries the barrel, the levers and the bells."],["Gestell des Glockenspiels","Es trägt Walze, Hebel und Glocken."]],kolaI:["j",["Kola hlavního stroje","Tři kola nad sebou, největší má průměr asi 49 cm. Počty zubů neznáme, věnce jsou proto hladké."],["Wheels of the main movement","Three wheels one above the other, the largest about 49 cm across. We do not know the numbers of teeth, so the rims are smooth."],["Räder des Hauptwerks","Drei Räder übereinander, das größte mit etwa 49 cm Durchmesser. Die Zähnezahlen sind unbekannt, die Kränze daher glatt."]],kotvaI:["j",["Kotva hlavního stroje","Řídila chod stroje. Kyvadlo k ní Leowille nenakreslil."],["Anchor of the main movement","It controlled the going of the movement. Leowille did not draw its pendulum."],["Anker des Hauptwerks","Er regelte den Gang des Werks. Das Pendel dazu zeichnete Leowille nicht."]],svisly:["j",["Svislý hřídel","Přenáší pohyb hlavního stroje nahoru k Měsíci a dolů k ukazovacímu stroji."],["Vertical arbor","It takes the motion of the main movement up to the Moon and down to the indicating work."],["Senkrechte Welle","Sie überträgt die Bewegung des Hauptwerks hinauf zum Mond und hinunter zum Zeigerwerk."]],druhy:["d",["Druhý svislý hřídel","K čemu sloužil, výkres neukazuje."],["Second vertical arbor","The drawing does not show what it was for."],["Zweite senkrechte Welle","Wozu sie diente, zeigt die Zeichnung nicht."]],odber:["j",["Odběr pohybu","Malé kolo na hřídeli velkého kola pohání věnce na svislých hřídelích."],["Take-off of the motion","A small wheel on the arbor of the great wheel drives the rims on the vertical arbors."],["Abnahme der Bewegung","Ein kleines Rad auf der Welle des Bodenrads treibt die Kränze auf den senkrechten Wellen."]],pastorkyI:["q",["Pastorky hlavního stroje","Spojují kola mezi sebou."],["Pinions of the main movement","They connect the wheels with one another."],["Triebe des Hauptwerks","Sie verbinden die Räder miteinander."]],bubenI:["q",["Buben hlavního stroje","Navíjí se na něj lano závaží."],["Drum of the main movement","The rope of the weight is wound on it."],["Trommel des Hauptwerks","Auf sie wird das Seil des Gewichts gewickelt."]],zavaziI:["j",["Závaží hlavního stroje","Visí na kladce a dvou pramenech lana. V modelu stojí."],["Weight of the main movement","It hangs from a pulley on two lengths of rope. In the model it stands still."],["Gewicht des Hauptwerks","Es hängt an einer Rolle und zwei Seilsträngen. Im Modell steht es still."]],ramI:["j",["Rám hlavního stroje","Asi 55 cm široký a 105 cm vysoký. Přední strana je z výkresu, zadní je doplněná."],["Frame of the main movement","About 55 cm wide and 105 cm high. The front is from the drawing, the rear is added."],["Rahmen des Hauptwerks","Etwa 55 cm breit und 105 cm hoch. Die Vorderseite ist aus der Zeichnung, die hintere ergänzt."]],kolaII:["d",["Kola bicího stroje","Dvě kola o průměru asi 33 a 28 cm."],["Wheels of the striking movement","Two wheels about 33 and 28 cm across."],["Räder des Schlagwerks","Zwei Räder von etwa 33 und 28 cm Durchmesser."]],kruhII:["e",["Kruh nad bicím strojem","Může to být zvon i kotouč, výkres to nerozlišuje."],["Circle above the striking movement","It may be a bell or a disc; the drawing does not tell."],["Kreis über dem Schlagwerk","Er kann eine Glocke oder eine Scheibe sein, die Zeichnung lässt es offen."]],kladivo:["e",["Táhlo vzhůru","Vede do klenby, nejspíš ke kladivu u zvonu. Kde končilo, výkres neukazuje."],["Rod leading upwards","It goes into the vault, probably to the hammer of a bell. The drawing does not show where it ended."],["Zugstange nach oben","Sie führt ins Gewölbe, wahrscheinlich zum Hammer einer Glocke. Wo sie endete, zeigt die Zeichnung nicht."]],pakyII:["e",["Páky bicího stroje","Nejspíš vypouštěly a zastavovaly bití."],["Levers of the striking movement","They probably released and stopped the striking."],["Hebel des Schlagwerks","Sie lösten das Schlagen wahrscheinlich aus und hielten es an."]],ramII:["d",["Rám bicího stroje","Přední strana je z výkresu, zadní je doplněná."],["Frame of the striking movement","The front is from the drawing, the rear is added."],["Rahmen des Schlagwerks","Die Vorderseite ist aus der Zeichnung, die hintere ergänzt."]],cevnik:["j",["Cévový pastorek","Přenáší pohyb z vodorovného hřídele na kolotoč figur."],["Lantern pinion","It passes the motion from the horizontal arbor to the carousel of figures."],["Hohltrieb","Er überträgt die Bewegung von der waagerechten Welle auf das Figurenkarussell."]],hridelIII:["j",["Vodorovný hřídel","Spojuje oba kolotoče, aby se točily zároveň."],["Horizontal arbor","It links the two carousels so that they turn together."],["Waagerechte Welle","Sie verbindet beide Karusselle, damit sie sich gemeinsam drehen."]],kolotoc:["j",["Kolotoč figur","Podle Jurendeho tu jezdili Tři králové a zvířata. Figury na výkresu nejsou."],["Carousel of figures","According to Jurende the Three Kings and the animals rode here. The drawing shows no figures."],["Figurenkarussell","Nach Jurende fuhren hier die Heiligen Drei Könige und die Tiere. Figuren zeigt die Zeichnung nicht."]],hridelXI:["j",["Hřídel kolotoče","Nese dolní a horní kolo."],["Arbor of the carousel","It carries the lower and the upper wheel."],["Welle des Karussells","Sie trägt das untere und das obere Rad."]],cevnikXI:["j",["Pohon kolotoče","Kuželová kola a cévový pastorek berou pohyb od stroje zvonkohry."],["Drive of the carousel","Bevel wheels and a lantern pinion take the motion from the movement of the carillon."],["Antrieb des Karussells","Kegelräder und ein Hohltrieb nehmen die Bewegung vom Werk des Glockenspiels ab."]],vetrnik:["j",["Větrník","Brzdí stroj zvonkohry, aby hrál rovnoměrně."],["Fly","It slows the movement of the carillon so that it plays evenly."],["Windfang","Er bremst das Werk des Glockenspiels, damit es gleichmäßig spielt."]],bubenIIII:["j",["Buben a lano zvonkohry","Lano vede vzhůru. Závaží na výkresu není, proto chybí i v modelu."],["Drum and rope of the carillon","The rope leads upwards. The weight is not on the drawing, so it is missing from the model too."],["Trommel und Seil des Glockenspiels","Das Seil führt nach oben. Das Gewicht fehlt auf der Zeichnung und daher auch im Modell."]],pakaIIII:["j",["Vypouštěcí páka","Drží stroj zvonkohry, dokud ho hlavní stroj nevypustí."],["Release lever","It holds the movement of the carillon until the main movement releases it."],["Auslösehebel","Er hält das Werk des Glockenspiels, bis das Hauptwerk es auslöst."]],kolaIIII:["j",["Kola stroje zvonkohry","Otáčela válcem i kolotoči figur. Počty zubů neznáme."],["Wheels of the carillon movement","They turned the barrel and the carousels of figures. The numbers of teeth are unknown."],["Räder des Glockenspielwerks","Sie drehten die Walze und die Figurenkarusselle. Die Zähnezahlen sind unbekannt."]],spojka:["j",["Spojka","Spojuje stroj s válcem zvonkohry a s pohonem kolotočů."],["Coupling","It connects the movement with the barrel of the carillon and the drive of the carousels."],["Kupplung","Sie verbindet das Werk mit der Walze des Glockenspiels und dem Antrieb der Karusselle."]],ramIIII:["j",["Rám stroje zvonkohry","Přední strana je z výkresu, zadní je doplněná."],["Frame of the carillon movement","The front is from the drawing, the rear is added."],["Rahmen des Glockenspielwerks","Die Vorderseite ist aus der Zeichnung, die hintere ergänzt."]],vypousteni:["e",["Páky vypouštění","Nejspíš předávaly povel mezi stroji, například ke spuštění zvonkohry."],["Release levers","They probably passed a signal between the movements, for example to start the carillon."],["Hebel der Auslösung","Sie gaben wahrscheinlich ein Signal zwischen den Werken weiter, etwa zum Start des Glockenspiels."]],snury:["d",["Šňůry","Patří k vypouštění. Odkud vedou tři šňůry vlevo nahoře, výkres neukazuje."],["Cords","They belong to the release. The drawing does not show where the three cords at the top left come from."],["Schnüre","Sie gehören zur Auslösung. Woher die drei Schnüre links oben kommen, zeigt die Zeichnung nicht."]],kyvadlo:["d",["Kyvadlo","Na výkresu je dlouhé asi 1,8 m, sekundové by mělo zhruba jeden metr. Zda je nakreslené v měřítku, nevíme."],["Pendulum","On the drawing it is about 1.8 m long; a seconds pendulum would be about one metre. We do not know whether it is drawn to scale."],["Pendel","Auf der Zeichnung ist es etwa 1,8 m lang, ein Sekundenpendel hätte rund einen Meter. Ob es maßstäblich gezeichnet ist, wissen wir nicht."]],kolaV:["d",["Kola sekundového stroje","Tři kola, horní leží přesně za středem sekundového ciferníku."],["Wheels of the seconds movement","Three wheels; the upper one lies exactly behind the centre of the seconds dial."],["Räder des Sekundenwerks","Drei Räder, das obere liegt genau hinter der Mitte des Sekundenzifferblatts."]],kotvaV:["d",["Kotva sekundového stroje","Propouští horní kolo po zubech podle kyvadla."],["Anchor of the seconds movement","It lets the upper wheel pass tooth by tooth in time with the pendulum."],["Anker des Sekundenwerks","Er lässt das obere Rad im Takt des Pendels Zahn um Zahn weiter."]],pastorkyV:["q",["Pastorky sekundového stroje","Spojují kola mezi sebou."],["Pinions of the seconds movement","They connect the wheels with one another."],["Triebe des Sekundenwerks","Sie verbinden die Räder miteinander."]],bubenV:["q",["Buben sekundového stroje","Jeho velikost je odvozená z rozteče lan."],["Drum of the seconds movement","Its size is derived from the distance between the ropes."],["Trommel des Sekundenwerks","Ihre Größe ist aus dem Abstand der Seile abgeleitet."]],zavaziV:["d",["Závaží sekundového stroje","Visí na kladce. V modelu stojí."],["Weight of the seconds movement","It hangs from a pulley. In the model it stands still."],["Gewicht des Sekundenwerks","Es hängt an einer Rolle. Im Modell steht es still."]],ramV:["d",["Rám sekundového stroje","Přední strana je z výkresu, zadní je doplněná."],["Frame of the seconds movement","The front is from the drawing, the rear is added."],["Rahmen des Sekundenwerks","Die Vorderseite ist aus der Zeichnung, die hintere ergänzt."]],hodinyIX:["j",["Kolo hodinové ručky","Leží za malým ciferníkem hodin."],["Wheel of the hour hand","It lies behind the small dial of the hours."],["Rad des Stundenzeigers","Es liegt hinter dem kleinen Zifferblatt der Stunden."]],ctvrtiIX:["j",["Kolo čtvrťové ručky","Leží za malým ciferníkem čtvrtí."],["Wheel of the quarter hand","It lies behind the small dial of the quarters."],["Rad des Viertelzeigers","Es liegt hinter dem kleinen Zifferblatt der Viertel."]],prevodIX:["j",["Převod k malým ciferníkům","Šikmý a svislý hřídel s kuželovými koly přivádějí pohyb hlavního stroje."],["Drive to the small dials","An inclined and a vertical arbor with bevel wheels bring the motion of the main movement."],["Antrieb der kleinen Zifferblätter","Eine schräge und eine senkrechte Welle mit Kegelrädern bringen die Bewegung des Hauptwerks."]],tyden:["k",["Týdenní kotouč","Každý den se posune o jedno ze sedmi polí."],["Weekly disc","Every day it moves on by one of its seven fields."],["Wochenscheibe","Jeden Tag rückt sie um eines ihrer sieben Felder weiter."]],paprsek:["d",["Hranice polí","Dělí kotouč na sedm dní. Vládce dnů, které v polích nakreslil Leowille, model nemá."],["Edge of a field","The lines divide the disc into seven days. The model leaves out the rulers of the days that Leowille drew in the fields."],["Grenze der Felder","Die Linien teilen die Scheibe in sieben Tage. Die Tagesherrscher, die Leowille in die Felder zeichnete, fehlen im Modell."]],pero:["d",["Pero západky","Přitlačuje západku ke kotouči."],["Spring of the click","It presses the click against the disc."],["Feder der Sperrklinke","Sie drückt die Klinke an die Scheibe."]],pakaX:["k",["Páka týdenního kotouče","Jednou za den posune kotouč, západka ho pak drží na místě."],["Lever of the weekly disc","Once a day it moves the disc on, and the click then holds it in place."],["Hebel der Wochenscheibe","Einmal am Tag schiebt er die Scheibe weiter, die Klinke hält sie dann fest."]],terce:["j",["Terč Měsíce","Dva terče na kotouči znázorňují Měsíc."],["Roundel of the Moon","The two roundels on the disc represent the Moon."],["Mondfläche","Die beiden Kreisflächen auf der Scheibe stellen den Mond dar."]],kotouc:["j",["Kotouč Měsíce","Měl ukazovat proměny Měsíce. V modelu stojí."],["Moon disc","It was to show the changes of the Moon. In the model it stands still."],["Mondscheibe","Sie sollte den Wandel des Mondes zeigen. Im Modell steht sie still."]],prevodXII:["j",["Převod k Měsíci","Kuželová kola a vodorovný hřídel od hlavního stroje. Jak otáčely kotoučem, výkres neukazuje."],["Drive to the Moon","Bevel wheels and a horizontal arbor from the main movement. The drawing does not show how they turned the disc."],["Antrieb des Mondes","Kegelräder und eine waagerechte Welle vom Hauptwerk. Wie sie die Scheibe drehten, zeigt die Zeichnung nicht."]],podlaha:["d",["Podlaha","Stroj stál ve třech patrech nad sebou."],["Floor","The movement stood on three floors one above the other."],["Boden","Das Werk stand auf drei Böden übereinander."]],stojka:["h",["Stojka","Svislý trám na okraji výklenku."],["Post","A vertical beam at the edge of the niche."],["Pfosten","Ein senkrechter Balken am Rand der Nische."]],nosnik:["d",["Trám","Nese desku kalendáře nebo kotouč Měsíce."],["Beam","It carries the calendar plate or the Moon disc."],["Balken","Er trägt die Kalenderscheibe oder die Mondscheibe."]],podstavec:["d",["Podstavec","Nese jeden ze strojů."],["Base","It carries one of the movements."],["Sockel","Er trägt eines der Werke."]]},R_=(e)=>(A_.find(([t])=>t.test(e))||[])[1],Je={kind:"stroj",at:[0,0.221,-0.15],side:{mid:0,turn:1/0,far:45,ground:0.25,box:[[-3,0,-2.7],[3,13.2,1.5]]},who:(e)=>"stroj/"+(R_(e)||e),wide:new Set(E_.map((e)=>"stroj/"+e)),helpOf:(e)=>{let t=k_[e.slice(6)];return t&&[t,T_[t[0]]]},carried:{vlozeny:"slunce",obezne:"slunce"},rest:"1832",colours:{h:["Barvy dílů","Colours of the parts","Farben der Teile"],b:[["Podle materiálu","By material","Nach Material"],["Podle pramene","By source","Nach Quelle"]],list:[["#d59a3c",["Dochované kolo, průměr a počet zubů podle literatury","Surviving wheel, diameter and number of teeth from the literature","Erhaltenes Rad, Durchmesser und Zähnezahl nach der Literatur"]],["#3d79a8",["Funkci zná literatura, hlavně Jurende 1813, tvar je z výkresu","Function known from the literature, mainly Jurende 1813, shape from the drawing","Funktion aus der Literatur bekannt, vor allem Jurende 1813, Form aus der Zeichnung"]],["#a3a3a3",["Známe jen z výkresu","Known only from the drawing","Nur aus der Zeichnung bekannt"]],["#9c4038",["Doplněné nebo odhadnuté, výkres to neurčuje","Added or estimated, not determined by the drawing","Ergänzt oder geschätzt, durch die Zeichnung nicht bestimmt"]]]},stops:{stroj:{room:"through",view:[[0,6.6,-0.8],[6,13.2],[0,0,1]],b:["Stroj za lícem","Movement","Uhrwerk"],h:["Stroj za lícem","The movement behind the front","Das Werk hinter der Schauseite"],act:"aDay",note:Wd,t:["Líc je tu průhledný. Řez strojem i líc nakreslil Leowille na dva listy s datem 28. září 1832. Osy hodin, čtvrtí, sekund a kalendáře vycházejí nejvýš o 5 cm vedle os ciferníků. Týdenní kotouč má osu asi o půl metru výš než půlkruh na líci.","Here you see through the front. Leowille drew the section of the movement and the front on two sheets, both dated 28 September 1832. The axes of the hours, quarters, seconds and calendar come out within 5 cm of the axes of the dials. The axis of the weekly disc lies about half a metre above that of the half-dial on the front.","Hier ist die Schauseite durchsichtig. Leowille zeichnete den Schnitt durch das Werk und die Schauseite auf zwei Blätter, beide vom 28. September 1832. Die Achsen für Stunden, Viertel, Sekunden und Kalender liegen höchstens 5 cm neben den Achsen der Zifferblätter. Die Achse der Wochenscheibe liegt etwa einen halben Meter höher als die des Halbkreises an der Schauseite."]},celystroj:{room:"alone",view:[[0,6.641,-0.8],[5.2,13.2],[0,0,1]],b:["Celý stroj","Whole movement","Ganzes Werk"],h:["Stroj podle Leowillova řezu","The movement on Leowille’s section","Das Werk nach Leowilles Schnitt"],note:Wd,t:["Podle literatury se orloj zastavil roku 1823. Když ho chtěl magistrát obnovit, nakreslil mu hodinář Ludwig Leowille řez strojem. Díly označil jen čísly a jeho popis se zatím nenašel, názvy na této stránce jsou proto náš výklad.","According to the literature the clock stopped in 1823. When the town council wanted to renew it, the clockmaker Ludwig Leowille drew a section of the movement. He marked the parts only with numbers and his description has not been found yet, so the names on this page are our interpretation.","Nach der Literatur blieb die Uhr 1823 stehen. Als der Magistrat sie erneuern wollte, zeichnete ihm der Uhrmacher Ludwig Leowille einen Schnitt durch das Werk. Die Teile bezeichnete er nur mit Nummern, und seine Beschreibung ist bisher nicht gefunden; die Namen auf dieser Seite sind daher unsere Deutung."]},ukazovaci:{room:"alone",view:[[-0.12,5.341,-0.2],[2.3,1.35],[-0.3,0.1,1]],b:["Ukazovací stroj","Indicating work","Zeigerwerk"],h:["Ukazovací stroj","The indicating work","Das Zeigerwerk"],act:"aWheels",t:["Číslo VII na výkresu. Velká kola souhlasí rozměrem s koly dochovanými v muzeu, proto se v modelu točí. Kolo se 114 zuby neslo Slunce, kolo se 118 zuby Měsíc a kolo se 73 zuby zvěrokruh.","Number VII on the drawing. The large wheels agree in size with those that survive in the museum, so they turn in the model. The wheel with 114 teeth carried the Sun, the one with 118 teeth the Moon and the one with 73 teeth the zodiac.","Nummer VII der Zeichnung. Die großen Räder stimmen in der Größe mit den im Museum erhaltenen überein, deshalb drehen sie sich im Modell. Das Rad mit 114 Zähnen trug die Sonne, das mit 118 Zähnen den Mond und das mit 73 Zähnen den Tierkreis."]},hlavni:{room:"alone",view:[[-1.13,9.771,-1.1],[1.7,2.1],[-0.5,0.14,1]],b:["Hlavní stroj","Main movement","Hauptwerk"],h:["Hlavní stroj","The main movement","Das Hauptwerk"],note:Wn,t:["Číslo I: tři kola nad sebou, kotva a závaží na kladce. Svislý hřídel z něj vede nahoru k Měsíci a dolů k ukazovacímu stroji. Kyvadlo Leowille nenakreslil, v modelu proto chybí.","Number I: three wheels one above the other, an anchor and a weight on a pulley. A vertical arbor leads from it up to the Moon and down to the indicating work. Leowille did not draw a pendulum, so the model has none.","Nummer I: drei Räder übereinander, ein Anker und ein Gewicht an einer Rolle. Eine senkrechte Welle führt von ihm hinauf zum Mond und hinunter zum Zeigerwerk. Ein Pendel zeichnete Leowille nicht, daher fehlt es im Modell."]},kotouc:{room:"alone",view:[[-0.35,10.641,-0.4],[2.5,1.9],[-0.35,0.06,1]],b:["Kotouč Měsíce","Moon disc","Mondscheibe"],h:["Kotouč Měsíce","The Moon disc","Die Mondscheibe"],note:Wn,t:["Číslo XII je kotouč o průměru asi 1,4 m se dvěma terči. Podle Jurendeho ho poháněl hlavní stroj. Jak se pohyb z vodorovného hřídele na kotouč přenášel, výkres neukazuje.","Number XII is a disc about 1.4 m across with two roundels. According to Jurende it was driven by the main movement. The drawing does not show how the horizontal arbor turned the disc.","Nummer XII ist eine Scheibe von etwa 1,4 m Durchmesser mit zwei Kreisflächen. Nach Jurende trieb sie das Hauptwerk an. Wie die waagerechte Welle die Scheibe drehte, zeigt die Zeichnung nicht."]},biti:{room:"alone",view:[[1.6,9.871,-1.2],[1.6,2],[0.5,0.14,1]],b:["Bicí stroj","Striking movement","Schlagwerk"],h:["Bicí stroj","The striking movement","Das Schlagwerk"],note:Wn,t:["Číslo II má dvě kola, páky a táhlo vedoucí vzhůru. Zda odbíjelo hodiny, nebo čtvrti, z výkresu nepoznáme. Kruh nahoře může být zvon i kotouč. Závaží na výkresu chybí.","Number II has two wheels, levers and a rod leading upwards. The drawing does not reveal whether it struck the hours or the quarters. The circle at the top may be a bell or a disc. The weight is missing from the drawing.","Nummer II hat zwei Räder, Hebel und eine nach oben führende Zugstange. Ob es die Stunden oder die Viertel schlug, lässt die Zeichnung nicht erkennen. Der Kreis oben kann eine Glocke oder eine Scheibe sein. Das Gewicht fehlt auf der Zeichnung."]},hraci:{room:"alone",view:[[0.25,7.041,-0.6],[2.2,1.25],[-0.22,0.26,1]],b:["Stroj zvonkohry","Carillon movement","Werk des Glockenspiels"],h:["Stroj zvonkohry","The movement of the carillon","Das Werk des Glockenspiels"],note:Wn,t:["Vlevo je válec s kolíky a zvonky, číslo VI, vpravo jeho vlastní stroj, číslo IIII. Výkres má asi 19 zvonků, Jurende napočítal 11. Skladby neznáme, kolíky jsou proto rozmístěné náhodně.","On the left is the pinned barrel with the bells, number VI, on the right its own movement, number IIII. The drawing has about 19 bells, while Jurende counted 11. The tunes are unknown, so the pins are placed at random.","Links ist die Stiftwalze mit den Glocken, Nummer VI, rechts ihr eigenes Werk, Nummer IIII. Die Zeichnung hat etwa 19 Glocken, Jurende zählte 11. Die Melodien sind unbekannt, die Stifte daher zufällig verteilt."]},pohon:{room:"alone",view:[[0,7.301,-0.62],[4.7,2.1],[0,0.2,1]],b:["Pohon figur","Drive of the figures","Antrieb der Figuren"],h:["Pohon figur","The drive of the figures","Der Antrieb der Figuren"],note:Wn,t:["Dva kolotoče, číslo XI, nosily figury. Podle Jurendeho to byli roku 1813 Tři králové a zvířata a poháněl je stroj zvonkohry. Pohyb na druhou stranu přenášel vodorovný hřídel, číslo III. Figury na řezu nejsou.","Two carousels, number XI, carried figures. According to Jurende these were in 1813 the Three Kings and the animals, driven by the movement of the carillon. A horizontal arbor, number III, took the motion to the other side. The section shows no figures.","Zwei Karusselle, Nummer XI, trugen Figuren. Nach Jurende waren es 1813 die Heiligen Drei Könige und die Tiere, angetrieben vom Werk des Glockenspiels. Eine waagerechte Welle, Nummer III, übertrug die Bewegung auf die andere Seite. Figuren zeigt der Schnitt nicht."]},kolahodin:{room:"alone",view:[[-1.6,5.301,-0.15],[1.5,1.8],[-0.35,0.1,1]],b:["Kola hodin a čtvrtí","Hour and quarter wheels","Räder für Stunden und Viertel"],h:["Kola hodin a čtvrtí","The wheels of the hours and quarters","Die Räder für Stunden und Viertel"],note:Wn,t:["Kola pod číslem IX leží přesně za dvěma malými ciferníky, které Leowille nakreslil na jiném listu. Horní ukazoval čtvrti, dolní hodiny. Poháněl je hlavní stroj.","The wheels under number IX lie exactly behind two small dials that Leowille drew on another sheet. The upper one showed the quarters, the lower one the hours. They were driven by the main movement.","Die Räder unter Nummer IX liegen genau hinter zwei kleinen Zifferblättern, die Leowille auf einem anderen Blatt zeichnete. Das obere zeigte die Viertel, das untere die Stunden. Angetrieben wurden sie vom Hauptwerk."]},kotouctyden:{room:"alone",view:[[1.55,5.721,-0.1],[2.1,1.5],[0.28,0.05,1]],b:["Týdenní kotouč","Weekly disc","Wochenscheibe"],h:["Týdenní kotouč","The weekly disc","Die Wochenscheibe"],note:Wn,t:["Číslo X je kotouč se sedmi poli, každý den ho o jedno posunula páka. Na výkresu jsou v polích vládci dnů se znaky planet, model je nemá.","Number X is a disc with seven fields; every day a lever moved it on by one. On the drawing the fields contain the rulers of the days with the signs of the planets, which the model leaves out.","Nummer X ist eine Scheibe mit sieben Feldern, die ein Hebel täglich um eines weiterschob. Auf der Zeichnung stehen darin die Tagesherrscher mit den Planetenzeichen, im Modell fehlen sie."]},sekundy:{room:"alone",view:[[1.9,3.321,-0.45],[1.3,4.1],[-0.4,0.08,1]],b:["Sekundový stroj","Seconds movement","Sekundenwerk"],h:["Hodiny za sekundovým ciferníkem","The clock behind the seconds dial","Die Uhr hinter dem Sekundenzifferblatt"],note:Wn,t:["Číslo V jsou samostatné hodiny s kyvadlem a závažím. Jurende přitom napsal, že sekundovou ručku pohání hlavní stroj. Buď se mýlil, nebo tyto hodiny někdo přidal později, anebo je navrhl teprve Leowille.","Number V is a separate clock with a pendulum and a weight. Yet Jurende wrote that the main movement drove the seconds hand. Either he was mistaken, or someone added this clock later, or it was Leowille’s own proposal.","Nummer V ist eine eigene Uhr mit Pendel und Gewicht. Jurende schrieb jedoch, das Hauptwerk treibe den Sekundenzeiger. Entweder irrte er, oder jemand fügte diese Uhr später hinzu, oder erst Leowille schlug sie vor."]},deska:{room:"alone",view:[[0,3.471,-0.1],[2,3.1],[0.28,0.08,1]],b:["Kalendářní deska","Calendar plate","Kalenderscheibe"],h:["Kalendářní deska","The calendar plate","Die Kalenderscheibe"],note:Wn,t:["Číslo VIII je otočná deska o průměru asi 1,55 m, model stroje na ní žádné údaje nemá. Tyč nad ní vede k ukazovacímu stroji. Jak jím byla deska poháněná, výkres neukazuje.","Number VIII is a turning plate about 1.55 m across; the model of the movement shows no data on it. The rod above it leads to the indicating work. The drawing does not show how the plate was driven from there.","Nummer VIII ist eine drehbare Scheibe von etwa 1,55 m Durchmesser, im Modell des Werks ohne Angaben. Die Stange darüber führt zum Zeigerwerk. Wie die Scheibe von dort angetrieben wurde, zeigt die Zeichnung nicht."]}},about:["Stroj za lícem je rekonstrukce na základě textových a obrazových pramenů, především řezu, který 28. září 1832 podepsal olomoucký hodinář Ludwig Leowille. Výkres má u částí jen čísla, jejich názvy jsou náš výklad podle polohy a podle Jurendova popisu orloje z roku 1813. Měřítko je odvozené ze šířky výklenku a souhlasí s dochovanými koly. Odhadnuté jsou hloubky a tloušťky, zadní polovina rámů, materiály, barvy i rozmístění kolíků na válci zvonkohry. Proti míře odvozené z řezu stojí stroj v modelu o 22 cm výš, aby osa ukazovacího stroje seděla s osou astrolábu na líci. Otevřené zůstává, zda řez kreslí stroj, jak ho Leowille našel, nebo jak ho chtěl postavit.","The movement behind the front is a reconstruction based on written and pictorial sources, above all the section signed by the Olomouc clockmaker Ludwig Leowille on 28 September 1832. The drawing labels the parts only with numbers; their names are our interpretation from their position and from Jurende’s description of the clock of 1813. The scale is derived from the width of the niche and agrees with the surviving wheels. Depths and thicknesses, the rear half of the frames, materials, colours and the arrangement of the pins on the barrel of the carillon are estimates. In the model the movement stands 22 cm higher than the scale of the section gives, so that the axis of the indicating work meets the axis of the astrolabe on the front. It remains open whether the section shows the movement as Leowille found it or as he wanted to build it.","Das Werk hinter der Schauseite ist eine Rekonstruktion auf der Grundlage schriftlicher und bildlicher Quellen, vor allem des Schnitts, den der Olmützer Uhrmacher Ludwig Leowille am 28. September 1832 unterzeichnete. Die Zeichnung bezeichnet die Teile nur mit Nummern; ihre Namen sind unsere Deutung nach der Lage und nach Jurendes Beschreibung der Uhr von 1813. Der Maßstab ist aus der Breite der Nische abgeleitet und stimmt mit den erhaltenen Rädern überein. Tiefen und Stärken, die hintere Hälfte der Rahmen, Materialien, Farben und die Verteilung der Stifte auf der Walze des Glockenspiels sind geschätzt. Im Modell steht das Werk 22 cm höher, als es der Maßstab des Schnitts ergibt, damit die Achse des Zeigerwerks mit der Achse des Astrolabiums an der Schauseite zusammenfällt. Offen bleibt, ob der Schnitt das Werk zeigt, wie Leowille es vorfand, oder wie er es bauen wollte."],stands:["Ze stroje za lícem se točí jen dochovaná kola ukazovacího stroje, protože jen u nich známe počty zubů: 114, 118, 73, 59 a 30. Sluneční kolo se otočí jednou za den, měsíční 0,9661krát a kolo zvěrokruhu 1,0027krát. Pastorky se šesti a třemi zuby se nedochovaly, jejich počty jsou dopočtené. Měsíční ručka a síť hvězd jdou s nimi, od výpočtu oblohy se proto odchylují až o 17° a 4,5°. Aby se nerozešly natrvalo, posune je model občas o zub. Ostatní kola, bití, zvonkohra, figury i závaží stojí. Výkres u nich zuby neuvádí a neříká, jak rychle se pohybovaly. Chybí i to, co nezakreslil: kyvadlo hlavního stroje, závaží bicího stroje a zvonkohry a záběr, kterým hlavní stroj poháněl ukazovací.","Of the movement behind the front only the surviving wheels of the indicating work turn, because only for them do we know the numbers of teeth: 114, 118, 73, 59 and 30. The Sun wheel turns once a day, the Moon wheel 0.9661 times and the zodiac wheel 1.0027 times. The pinions of six and three have not survived; their numbers are calculated. The Moon hand and the net of stars go with them and so stray from the computed sky by up to 17° and 4.5°. To keep them from drifting apart for good, the model now and then moves them on by a tooth. The other wheels, the striking, the carillon, the figures and the weights stand still. The drawing gives no teeth for them and does not say how fast they moved. What it does not show is missing here too: the pendulum of the main movement, the weights of the striking and the carillon, and the gear through which the main movement drove the indicating work.","Vom Werk hinter der Schauseite drehen sich nur die erhaltenen Räder des Zeigerwerks, denn nur bei ihnen kennen wir die Zähnezahlen: 114, 118, 73, 59 und 30. Das Sonnenrad dreht sich einmal am Tag, das Mondrad 0,9661-mal und das Tierkreisrad 1,0027-mal. Die Triebe mit sechs und drei Zähnen sind nicht erhalten, ihre Zahlen sind berechnet. Der Mondzeiger und das Sternennetz gehen mit ihnen und weichen daher vom berechneten Himmel um bis zu 17° und 4,5° ab. Damit sie nicht auf Dauer auseinanderlaufen, rückt das Modell sie gelegentlich um einen Zahn weiter. Die übrigen Räder, Schlagwerk, Glockenspiel, Figuren und Gewichte stehen still. Die Zeichnung nennt bei ihnen keine Zähne und sagt nicht, wie schnell sie sich bewegten. Auch was sie nicht zeigt, fehlt hier: das Pendel des Hauptwerks, die Gewichte von Schlagwerk und Glockenspiel und der Eingriff, über den das Hauptwerk das Zeigerwerk trieb."],credits:["Stroj podle: L. Leowille, výkres stroje z 28. září 1832, Archiv města Olomouce, M1-1, inv. č. 318; Jurende’s Mährischer Wanderer, 1813; D. Knespl a Šimek, 2019; Vacková, bakalářská práce, Univerzita Palackého, 2023.","The movement after: L. Leowille, drawing of the movement, 28 September 1832, Olomouc City Archives, M1-1, inv. no. 318; Jurende’s Mährischer Wanderer, 1813; D. Knespl and Šimek, 2019; Vacková, bachelor’s thesis, Palacký University, 2023.","Das Werk nach: L. Leowille, Zeichnung des Werks vom 28. September 1832, Stadtarchiv Olmütz, M1-1, Inv.-Nr. 318; Jurende’s Mährischer Wanderer, 1813; D. Knespl und Šimek, 2019; Vacková, Bachelorarbeit, Palacký-Universität, 2023."]};var jd=(e)=>Number(e).toFixed(4);function C_(e,t,n){return e.onBeforeCompile=(i)=>{if(Object.assign(i.uniforms,t),n)i.uniforms.podle={value:n.light},i.uniforms.stred={value:n.lit};i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSky; ${n?"uniform vec3 podle[16], stred;":"attribute vec3 svetlo; uniform float jas, zpredu;"}`).replace("#include <color_vertex>",`#include <color_vertex>
#ifdef USE_COLOR_ALPHA
vColor.rgb *= vColor.rgb;
#endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(n?"{ vec3 n = normalize(mat3(modelMatrix) * normal), p = (modelMatrix * vec4(position, 1.)).xyz - stred; vSky = max(podle[0] + podle[1] * n.x + podle[2] * n.y + podle[3] * n.z + podle[4] * n.x * n.y + podle[5] * n.y * n.z + podle[6] * n.x * n.z + podle[7] * (n.x * n.x - n.z * n.z) + podle[8] * (3. * n.y * n.y - 1.) + podle[9] * p.x + podle[10] * p.y + podle[11] * p.z + podle[12] * p.x * p.x + podle[13] * p.z * p.z + podle[14] * p.z * n.z + podle[15] * p.x * n.x, vec3(.002)); }":"{ float l = svetlo.x * svetlo.x * jas, r = svetlo.y * 255. / 31.5, b = svetlo.z * 255. / 31.5; vSky = l * vec3(r, (1. - .2126 * r - .0722 * b) / .7152, b) + zpredu * (.35 + .65 * max(normal.z, 0.)); }"));let s=t.prevod.value.image.width;i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform highp sampler3D prevod; varying vec3 vSky;`).replace("#include <lights_fragment_maps>",`#if defined(USE_ENVMAP) && defined(RE_IndirectSpecular)
radiance += getIBLRadiance(geometryViewDir, geometryNormal, material.roughness);
#endif`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= vSky; reflectedLight.indirectSpecular *= mix(.06, 1., clamp(vSky.g * 1.8, 0., 1.));").replace("#include <tonemapping_fragment>",`gl_FragColor.rgb = texture(prevod, clamp((log2(max(gl_FragColor.rgb, 1e-5)) + 8.) / 14., 0., 1.) * ${jd((s-1)/s)} + ${jd(0.5/s)}).rgb;`).replace("#include <colorspace_fragment>","")},e.customProgramCacheKey=()=>n?"toci":"stoji",e}async function Gl(e,t,n,i=()=>!1){let[s,r]=await da(e),a=[],o=ua(s.g,r,a),l={prevod:{value:Bl(s.cube,r,o)},jas:{value:s.light},zpredu:{value:0}};o+=3*s.cube**3;let h=(f)=>{let p=i(f);return p===!0?"okoli":p||""},c=new dn,d={},u=new Map,m=[],v=[];s.rows.forEach(([f,p,E,x,w,I,k="",C=1],O)=>{let S=a[O],b={s:S,col:p,other:I||p,two:!!I,name:s.names[f],L:null};if(!w){b.L=new Uint8Array(3*S.v);for(let F=0;F<3;F++,o+=S.v)for(let V=0,B=0;V<S.v;V++)b.L[3*V+F]=B=B+r[o+V]&255}let A=[w,E,x,k,C,h(b.name)].join("|");if(!u.has(A))u.set(A,[]);u.get(A).push(b)});for(let f in s.turn){let p=d[f]=new dn,E=s.turn[f];p.matrixAutoUpdate=!1,p.userData={at:new P(...E.at),axis:new P(...E.axis),lit:new P(...E.lit||E.at),light:Array.from({length:16},(x,w)=>new P(...E.light.slice(3*w,3*w+3)))},c.add(p)}for(let[f,p]of u){let[E,x,w,I,k,C]=f.split("|"),O=p.reduce((re,ue)=>re+ue.s.v,0),S=p.reduce((re,ue)=>re+ue.s.I.length,0),b=new Float32Array(3*O),A=new Int8Array(4*O),F=new Uint8Array(4*O),V=new Uint8Array(4*O),B=E?null:new Uint8Array(3*O),Z=I?new Float32Array(2*O):null,W=new Uint32Array(S),Q=[],H=0,z=0;for(let re of p){if(b.set(re.s.P,3*H),A.set(re.s.N,4*H),B)B.set(re.L,3*H);if(Z)Z.set(re.s.U,2*H);for(let[ue,xe]of[[F,re.col],[V,re.other]]){let G=[...xe.map((U)=>Math.round(255*Math.sqrt(U))),255];for(let U=0;U<re.s.v;U++)ue.set(G,4*(H+U))}for(let ue=0;ue<re.s.I.length;ue++)W[z+ue]=re.s.I[ue]+H;Q.push([z,re.s.I.length,t(re.name)]),H+=re.s.v,z+=re.s.I.length}let Y=new Yt;if(Y.setAttribute("position",new st(b,3)),Y.setAttribute("normal",new st(A,4,!0)),Z)Y.setAttribute("uv",new st(Z,2));else Y.setAttribute("color",new st(F,4,!0));if(B)Y.setAttribute("svetlo",new st(B,3,!0));Y.setIndex(new st(W,1));let ee=new St(Y,C_(new as({metalness:+w,roughness:+x,side:Dt,vertexColors:!I}),l,E&&d[E].userData));if(ee.userData.parts=sa(Q,b,W),ee.userData.layer=C,(E?d[E]:c).add(ee),I)ee.material.color.setRGB(...p[0].col),n(I,Z.some((re)=>re>1.02)).then((re)=>{if(re)ee.material.map=re,ee.userData.gain=+k,ee.material.color.setScalar(+k*(ee.userData.dim||1)),ee.material.needsUpdate=!0});else if(p.some((re)=>re.two))m.push([ee,new st(V,4,!0),Y.attributes.color,+w]);if(I&&p[0].two)v.push([ee,p[0].other[1]/p[0].col[1]])}return{root:c,turn:d,colours:(f,p)=>{if(p)for(let[E,x]of v){let w=f?x:1;E.material.color.multiplyScalar(w/(E.userData.dim||1)),E.userData.dim=w}for(let[E,x,w,I]of m)E.geometry.setAttribute("color",f?x:w),E.material.metalness=f?0:I},front:(f)=>{l.zpredu.value=f},mirror:Hl(s.okoli),tri:a.reduce((f,p)=>f+p.I.length/3,0)}}var{states:Zs,base:eu,version:I_,room:P_,pictures:z_,about:D_,later:L_}=window.LIC,Le=(e)=>document.querySelector(e),Mn=(e)=>[...document.querySelectorAll(e)],tu=(e,t,n)=>Math.min(n,Math.max(t,e)),qs={cs:0,en:1,de:2},Vl={cs:"cs-CZ",en:"en-GB",de:"de-DE"},nu=Math.min(screen.width,screen.height)<700,mt="cs",et=document.documentElement.dataset.state,Ys=(e)=>mt==="cs"?e.replace(/(^|[\s(„])([kosuvzaiKOSUVZAI]) /g,"$1$2 "):e,Wt=(e)=>Ys(e[qs[mt]]),jt=(e,...t)=>Wt(si[e+et]||si[e]).replace(/\{(\d)\}/g,(n,i)=>t[i]),Zt={...Cl,...Je?.stops},U_=(e,t=1)=>e.toFixed(t).replace(".",mt==="en"?".":","),Nt=new pl({antialias:!0,alpha:!0});Nt.setPixelRatio(Math.min(devicePixelRatio,nu?1.75:2));Nt.toneMapping=xn;Le("#scena").prepend(Nt.domElement);var pn=new Fs,ht=new Ht(30,1,0.1,260),ct=new vl(ht,Nt.domElement);ct.enableDamping=!0;ct.dampingFactor=0.12;ct.minDistance=0.35;ct.maxDistance=90;ct.minAzimuthAngle=-1.2;ct.maxAzimuthAngle=1.2;ct.minPolarAngle=0.5;ct.maxPolarAngle=2.7;var iu=new Ws(Nt);pn.add(new qr(16777215,Math.PI));var N_=ps(Ll[0],1,1),F_=ps(Ll[1]+1,1,1)-0.000001,Ti=xd({lang:()=>mt,id:()=>et,day:ps,date:oa,low:N_,high:F_,now:()=>Fd(Date.now()),moved:(e,t)=>{if(jn=e,ru(),t)ba(!0)},step:(e)=>Ql(e),keys:si.hP?[["P",si.hP,()=>va(Zs[(Zs.indexOf(et)+1)%Zs.length])]]:[]}),Kl=Md({lang:()=>mt,id:()=>et}),jn=Ti.D,It=!0,ri=js(et,jn),O_=Vd({base:eu,version:I_,pictures:z_,small:nu,axes:Nd,redraw:()=>It=!0,who:Od}),Ft={},mn=_d({ren:Nt,cam:ht,orb:ct,roots:[],tip:Le("#nazev"),wide:(e)=>kl.has(e.split("|")[0])||!!Je?.wide.has(e),redraw:()=>It=!0,text:(e)=>{let t=Je&&e.startsWith("stroj/")&&Je.helpOf(e,et);if(t)return[...t[0][1+qs[mt]],t[1]?Wt(t[1]):""].map(Ys);let n=Rl(e.split("|")[0],et);return n&&[...n[1+qs[mt]],n[0]?Wt(Al[n[0]]):""].map(Ys)}});Mn(".ikona, #predchozi, #dalsi, #jazyk button").forEach(mn.button);var B_=new P(0,0,1),pa=new ot;function su(){if(!_t||!Je.rest)return;let e=ha[Je.rest],t=(n)=>{let{at:i,axis:s}=_t.turn[n].userData;return new ot().makeTranslation(i).multiply(pa.makeRotationAxis(s,(s.z<0?-1:1)*Ct(ri.a[n]-e[n],360)*zn)).multiply(pa.makeTranslation(-i.x,-i.y,-i.z))};for(let n in _t.turn){let i=_t.turn[n],s=Je.carried[n];if(i.matrix.copy(t(n)),s)i.matrix.premultiply(t(s));i.matrixWorldNeedsUpdate=!0}It=!0}function ru(){ri=js(et,jn);let e=Ft[et];if(Xt)su();if(!e)return;for(let t in e.turn){let n=e.turn[t],i=Ct(ri.a[t]-ha[et][t],360),s=ri.shift?.[t]||0;if(n.userData.w===i&&n.userData.far===s)continue;n.userData.w=i,n.userData.far=s;let{x:r,y:a,z:o,axis:l}=n.userData,h=ha[et][t]*zn;n.matrix.makeTranslation(r,a,o).multiply(pa.makeRotationAxis(l||B_,i*zn)).multiply(pa.makeTranslation(s*Math.cos(h)-r,s*Math.sin(h)-a,-o)),n.matrixWorldNeedsUpdate=!0,It=!0}}var fa=0;async function va(e){et=e,fa++;let t=fa;if(mn.hide(),du(),!Jl(Qt))gs("celek");if(document.documentElement.dataset.state=e,history.replaceState(null,"",`../${e}/${location.search}${location.hash}`),ri=js(e,jn),er(),Ti.state(),Kl.state(),!Ft[e]){let n=Le("#nacitam");n.hidden=!1,n.textContent=jt("loading");try{Ft[e]=await O_(e)}catch(i){if(console.error(i),t===fa)n.textContent=jt("failed");return}if(Ft[e].root.visible=!1,pn.add(Ft[e].root),!pn.environment)pn.environment=iu.fromEquirectangular(Ft[e].mirror).texture;Ft[e].mirror.dispose()}if(t!==fa)return;Le("#nacitam").hidden=!0,ms(),_a(),ru(),ba(!0)}var _t=null,Xd=null,Ks=!1,Wl=!1,Xt,jl="celek";function _a(){let e=Xt,t=e?_t?.root:Ft[et]?.root;for(let i in Ft)Ft[i].root.visible=i===et&&e!=="alone";if(_t){if(_t.root.visible=!!e,e)H_(e),su()}let n=e==="alone"?Je.side:{mid:0,turn:1.2,far:90};if(ct.minAzimuthAngle=n.mid-n.turn,ct.maxAzimuthAngle=n.mid+n.turn,ct.maxDistance=n.far,Je?.colours)Le("#podle").hidden=!e;if(t)mn.roots([t]),Le("#nacitam").hidden=!!Ft[et]||e==="alone";if(It=!0,e&&!_t)G_();hu()}function H_(e){if(Je.shown)_t.root.traverse((t)=>{let n=t.userData,i=n.layer;if(!i)return;t.visible=Je.shown(i,e,et);let s=Je.unknown(i,et),r=t.geometry;if(s===!!n.own)return;if(s){let a=r.attributes.color,o=new Ye(Je.pale).toArray().map((l)=>Math.round(255*Math.sqrt(l)));n.own=[a,t.material.metalness,t.material.roughness],r.setAttribute("color",n.pale||=new st(a.array.map((l,h)=>o[h%4]??255),4,!0)),t.material.metalness=0,t.material.roughness=0.85}else r.setAttribute("color",n.own[0]),[,t.material.metalness,t.material.roughness]=n.own,n.own=null})}async function G_(){let e=Le("#nacitam");Wl=!1,e.hidden=!1,e.textContent=jt("loading");try{let t=await(Xd||=Gl(`${eu}stroj.bin?v=${P_}`,Je.who,async()=>null,Je.around));if(!_t){if(_t=t,t.light=iu.fromEquirectangular(t.mirror).texture,t.mirror.dispose(),Je.at){let n=new P(...Je.at);t.root.position.copy(n);for(let i in t.turn)t.turn[i].userData.lit.add(n)}if(Ks)t.colours(!0);pn.add(t.root)}if(_a(),Xt==="alone"&&!Zt[Qt].room)cu()}catch(t){if(console.error(t),Xd=null,Wl=!0,Xt)e.textContent=jt("failed");hu()}}var au=new Fs,ou=new St(new vi(2,2),new un({vertexShader:"void main() { gl_Position = vec4(position.xy, .99999, 1.); }",fragmentShader:"void main() { gl_FragColor = vec4(vec3(.93, .92, .89) * .62, .62); }",transparent:!0,premultipliedAlpha:!0,depthWrite:!1,depthFunc:qi,toneMapped:!1}));ou.frustumCulled=!1;au.add(ou);function V_(){let e=Xt,t=Ft[et];if(!e||!_t)return Nt.render(pn,ht);let n=pn.environment,i=_t.root,s=e==="through";if(s)i.visible=!1,Nt.render(pn,ht),Nt.autoClear=!1,Nt.render(au,ht),Nt.clearDepth(),t.root.visible=!1,i.visible=!0,_t.front(0.6);if(pn.environment=_t.light,Nt.render(pn,ht),pn.environment=n,s)_t.front(0),Nt.autoClear=!0,t.root.visible=!0}var Xl={lic:void 0,oba:"through",stroj:"alone"},Zd=(e)=>Object.keys(Zt).find((t)=>Zt[t].room===e),Zl=Je&&{oba:Zd("through"),stroj:Zd("alone")},lu=Je&&Ad({lang:()=>mt,kind:Je.kind,put:W_});function hu(){let e=Wl&&!!Xt;lu?.light(e?Xt==="alone"?"":"lic":Object.keys(Xl).find((t)=>Xl[t]===Xt),e)}function W_(e){let t=Xl[e],n=t==="alone"?Je.side:{mid:0,turn:1.2},i=Zt[Qt].room;if(!(Math.abs(Ct(ct.getAzimuthalAngle()-n.mid+Math.PI,2*Math.PI)-Math.PI)<=n.turn&&!Object.values(Zl).includes(Qt)&&(t||!i)&&(t==="alone"||Xt!=="alone"||ht.position.z>1)))return gs(t?Zl[e]:Jl(jl)?jl:"celek");if(Xt=t,mn.hide(),_a(),ms(),ya(),t==="alone"&&_t)cu()}var cu=()=>{if(Sl([_t.root],ht)<Rd)gs(Zl.stroj)},Jl=(e)=>!Zt[e].only||Zt[e].only===et,ai=[],Qt="celek",kt=null,Js=-1,Ei=!1,ql=!1,ma=!0,j_=()=>{for(let[e,t,n]of[["mriz",Ei,"aGrille"],["sklo",!ma,"aGlass"]]){let i=Le("#"+e);if(i)i.textContent=jt(i.dataset.t=t?n+"Back":n),i.disabled=Xt==="alone"}},ms=()=>{let{mriz:e,sklo:t}=Ft[et]?.turn||{};if(e)e.visible=!Ei;if(t)t.visible=ma;for(let n in qs){let i=Ft[et]?.turn["napis_"+n];if(i)i.visible=n===mt}j_(),It=!0},$l=(e)=>e.width<800||Ai.on?0:Math.min(Le("#nahore").getBoundingClientRect().right-e.left,0.45*e.width);function Qs(e,t){let{tall:n}=Zt[e],i=Tn(Zt[e],"view"),s=Le("#scena").getBoundingClientRect(),r=Math.tan(ht.fov/2*zn),a=(s.width-$l(s))/s.height,o=s.width<800&&!Ai.on,l=o?0.25:0,[h,[c,d],u]=i||Ul[e];if(n&&c/a>1.1*d/(1-l))[h,[c,d]]=n;let m=new P(...h),v=new P(...u).normalize();if(e==="malby")m.x=Bd[Js<0?0:1],v.x*=-Js;Ai.framed(m.toArray(),c,d);let _=Math.max(d/(1-l),c/a)/(2*r)*1.05;m.y+=_*r*l;let f=m.clone().addScaledVector(v,_),p=t||matchMedia("(prefers-reduced-motion: reduce)").matches;if(kt=p?null:{a:ht.position.clone(),b:f,ta:ct.target.clone(),tb:m,u:0},p)ht.position.copy(f),ct.target.copy(m),ct.update();It=!0}var Tn=(e,t)=>e[t+et]||e[t];function ya(){let e=Zt[Qt],t=ai.indexOf(Qt),n=Le("#zast-akce"),i=Tn(e,"act");Le("#zast-poradi").textContent=jt("nth",t+1,ai.length),Le("#zast-nazev").textContent=Wt(Tn(e,"h")),Le("#zast-text").textContent=Wt(Tn(e,"t")),Le("#zast-text").scrollTop=0,Le("#zastavka").toggleAttribute("data-dlouha",!!e.long);let s=Tn(e,"more");if(s){let o=document.createElement("a");o.className="vic",o.href=s.to[qs[mt]],o.textContent=Wt(s.t),Le("#zast-text").append(" ",o)}if(n.hidden=!i,i)n.textContent=jt(Ei&&i==="aGrille"?i+"Back":i);for(let o of Mn("#zastavky button"))o.setAttribute("aria-pressed",o.dataset.view===Qt),o.textContent=Wt(Tn(Zt[o.dataset.view],"b"));Le("#stav").textContent=e.note?Wt(e.note):jt("note"),Le("#predchozi").disabled=!t,Le("#dalsi").disabled=t===ai.length-1;let r=Le(`#zastavky [data-view=${Qt}]`),a=Le("#zastavky");a.scrollTo({left:r.offsetLeft-(a.clientWidth-r.offsetWidth)/2})}var gs=(e,t)=>{let n=Zt[e].room,i=n==="alone"!==(Xt==="alone");if(mn.hide(),Qt=e,Xt=n,!n)jl=e;if(Js=-1,e==="mriz")ql=!1;Ei=ql||!!Zt[e].clear,ms(),_a(),Qs(e,t||i),ya()},Ql=(e)=>gs(ai[tu(ai.indexOf(Qt)+e,0,ai.length-1)]);function du(){ai=Object.keys(Zt).filter(Jl),Le("#zastavky").replaceChildren(...ai.map((e)=>{let t=document.createElement("button");return t.dataset.view=e,t.onclick=()=>gs(e),t}))}Le("#predchozi").onclick=()=>Ql(-1);Le("#dalsi").onclick=()=>Ql(1);var{go:eh,play:th,speeds:nh}=Ti,Xs=(e)=>()=>{nh(e),th(!0)},qd=(e)=>{eh(e),nh(1),th(!0)},uu={aHour:Xs(60),aDay:Xs(1440),aWheels:Xs(8640),aMoon:Xs(86400),aPlanets:Xs(2592000),aStrike:()=>qd((Math.floor(jn*24+0.0011111111111111111)+1)/24-0.00003472222222222222),aMidnight:()=>qd(Math.floor(jn+0.000046296296296296294)+1-0.00003472222222222222),aMonth:()=>eh(jn+30),aWall:()=>{Js=-Js,Qs("malby")},aGrille:()=>{Ei=ql=!Ei,mn.hide(),ms(),ya()}};Le("#zast-akce").onclick=()=>uu[Tn(Zt[Qt],"act")]?.();Le("#mriz").onclick=uu.aGrille;if(!si.aGlass)Le("#sklo").remove();else Le("#sklo").onclick=()=>{ma=!ma,mn.hide(),ms()};if(!Je?.colours)Le("#podle").remove();else Mn("#barvy button").forEach((e,t)=>e.onclick=()=>{Ks=!!t,_t?.colours(Ks),It=!0,er()});var Yd=0,Yl=([,,e])=>!e||e===et;function ba(e){let t=performance.now();if(!e&&t-Yd<120)return;Yd=t;let n=ri.s,i=oa(jn),s=Math.floor(n.t*3600+0.001),r=(c)=>String(c).padStart(2,"0"),a=(c,d)=>{let u=Le(c);if(u.textContent!==d)u.textContent=d},o=(c)=>i.toLocaleDateString(Vl[mt],{...c,timeZone:"UTC"}),l=`${Math.floor(s/3600)}:${r(Math.floor(s/60)%60)}`,h={now:ri,s:n,state:et,lang:mt,say:Wt,nr:U_,day:o,hm:l};for(let[c,d]of[[Nl,"h"],[Fl,"r"]])c.filter(Yl).forEach(([,u],m)=>a(`#${d}-${m}`,u(h)))}var Kd=(e,t)=>{let n=document.createElement("dt"),i=document.createElement("dd");return n.textContent=jt(e),i.id=t,[n,i]};for(let e of Zs){let t=document.createElement("button");t.dataset.state=e,t.textContent=si["label"+e]?.[0]||e,t.onclick=()=>e!==et&&va(e),Le("#stavy").append(t)}Le("#stavy").hidden=Zs.length<2;function er(){document.documentElement.lang=mt,document.title=jt("name")+" – "+jt("over"),Le("#jmeno").textContent=jt("name"),Le("#zverejneni").textContent=Ys(D_[et][mt])+(Je?" "+Wt(Tn(Je,"about")):"");for(let n of Mn("[data-t]"))n.textContent=jt(n.dataset.t);if(Je&&Tn(Je,"stands"))Le("[data-t=moves2]").textContent+=" "+Wt(Tn(Je,"stands"));for(let n of Mn("[data-l]"))n.setAttribute("aria-label",jt(n.dataset.l));if(Je?.credits)Le("[data-t=author]").textContent+=" "+Wt(Je.credits);if(Je?.colours){let n=Je.colours,i=Le("#legenda");Le("#barvy-nadpis").textContent=Wt(n.h),Mn("#barvy button").forEach((s,r)=>{s.textContent=Wt(n.b[r]),s.setAttribute("aria-pressed",!!r===Ks)}),i.hidden=!Ks,i.replaceChildren(...n.list.map(([s,r])=>{let a=document.createElement("li"),o=document.createElement("i");return o.style.background=s,a.append(o,Wt(r)),a}))}Le("#zpet").href="../"+(mt==="cs"?"":mt+"/")+"#v"+et;for(let n of Mn("#jazyk button"))n.setAttribute("aria-pressed",n.lang===mt);for(let n of Mn("#stavy button"))n.setAttribute("aria-pressed",n.dataset.state===et);Le("#hud").replaceChildren(...Nl.filter(Yl).map(([n],i)=>{let s=document.createElement("div");return s.append(...Kd(n,"h-"+i)),s})),Le("#cisla").replaceChildren(...Fl.filter(Yl).flatMap(([n],i)=>Kd(n,"r-"+i)));let e=Le("#pozdeji"),t=e.querySelector("img");if(e.hidden=et!==Ud,!e.hidden){if(t.alt=jt("later"),e.querySelector("figcaption").textContent=Ys(L_[mt]),!t.src)t.src=t.dataset.src}Ti.words(),Kl.words(),lu?.words(),Ai.words(),ya(),ba(!0),ms(),bl(Le("#jmeno"))}var ga=Le("#panel-btn"),Jd=Mn("[data-tab]");ga.onclick=()=>{let e=document.body.classList.toggle("bez-panelu");ga.setAttribute("aria-expanded",!e)};Le("#lab-zavrit").onclick=()=>{ga.click(),ga.focus()};Jd.forEach((e)=>e.onclick=()=>{for(let t of Jd)t.setAttribute("aria-selected",t===e);for(let t of Mn("[data-panel]"))t.hidden=t.dataset.panel!==e.dataset.tab});Le("#vzhled").onclick=()=>{let e=document.documentElement.dataset.vzhled==="tmavy"?"svetly":"tmavy";document.documentElement.dataset.vzhled=e;try{localStorage.vzhled=e}catch{}};Le("#napoveda-btn").onclick=()=>Le("#napoveda").showModal();var Ai=Td({lang:()=>mt,cam:ht,orb:ct,help:mn,size:()=>ih(),covered:(e)=>[$l(e),e.width<800?0.25:0],whole:Ul.celek||Tn(Zt.celek,"view"),again:()=>Qs(Qt,!0),hold:()=>{if(kt)ht.position.copy(kt.b),ct.target.copy(kt.tb),kt=null;let e=$s;return()=>{$s=e}}}),fu=()=>{let e=location.hash.slice(1);try{if(!Vl[e])e=localStorage.jazyk}catch{}return Vl[e]?e:"cs"};Mn("#jazyk button").forEach((e)=>e.onclick=()=>{mn.hide(),mt=e.lang,er(),history.replaceState(null,"",mt==="cs"?location.pathname+location.search:"#"+mt);try{localStorage.jazyk=mt}catch{}});addEventListener("hashchange",()=>{mn.hide(),mt=fu(),er()});var $s=!0;function ih(){let e=Le("#scena").getBoundingClientRect();if(!e.width||!e.height)return;bl(Le("#jmeno")),Nt.setSize(e.width,e.height),ht.aspect=e.width/e.height;let t=$l(e);if(t)ht.setViewOffset(e.width,e.height,-t/2,0,e.width,e.height);else ht.clearViewOffset();if(ht.updateProjectionMatrix(),Ai.on)Ai.fit();else if($s)Qs(Qt,!0);It=!0}kd();mt=fu();du();er();new ResizeObserver(ih).observe(Le("#scena"));ih();ct.addEventListener("start",()=>{$s=!1,kt=null});va(et);var $d=performance.now(),X_=new In(new P(-14,0.3,-1),new P(24,26,4)),Z_=Je&&new In(...Je.side.box.map((e)=>new P(...e))),Qd=new P;Nt.setAnimationLoop((e)=>{let t=Math.min(1,(e-$d)/1000),n=Xt==="alone",i=n?Z_:X_,s=n?Je.side.ground:0.25;if($d=e,Ti.tick(t),kt){$s=!1,mn.hide(),kt.u=Math.min(1,kt.u+t/0.7);let r=kt.u*kt.u*(3-2*kt.u);if(ht.position.lerpVectors(kt.a,kt.b,r),ct.target.lerpVectors(kt.ta,kt.tb,r),kt.u===1)kt=null;It=!0}else if(!i.containsPoint(ct.target))Qd.copy(ct.target),i.clampPoint(ct.target,ct.target),ht.position.add(ct.target).sub(Qd),It=!0;if(ct.update())It=!0;if(ht.position.y<s)ht.position.y=s,It=!0;{let r=tu(ht.position.distanceTo(ct.target)*0.05,0.03,1);if(Math.abs(r-ht.near)>0.1*ht.near)ht.near=r,ht.updateProjectionMatrix(),It=!0}if(It&&(n?_t:Ft[et]))V_(),It=!1;if(Ti.run)ba()});window.__lic={time:Ti,music:Kl,help:mn,bare:Ai,M:Ft,get open(){return Ei},get at(){return Qt},get mode(){return Xt||""},reach:()=>_t?Sl([_t.root],ht):0,get room(){return _t},ren:Nt,cam:ht,orb:ct,sc:pn,view:gs,look:Qs,go:eh,play:th,speeds:nh,change:va,angles:js,get D(){return jn},get state(){return et},get now(){return ri},draw:()=>{It=!0}};
