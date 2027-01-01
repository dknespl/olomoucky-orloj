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
var nh="180",Kn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Jn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ih=0,La=1,sh=2;var Ua=1,rh=2,Tn=3,$n=0,tn=1,Xt=2,Qn=0,gs=1,Na=2,Fa=3,Oa=4,gr=5,Wi=100,ah=101,oh=102,lh=103,hh=104,ch=200,vr=201,dh=202,uh=203,fh=204,_r=205,ph=206,mh=207,gh=208,vh=209,_h=210,yh=211,xh=212,bh=213,Sh=214,yr=0,xr=1,br=2,vs=3,Sr=4,Mr=5,ji=6,wr=7,Mh=0,wh=1,Th=2,_n=0,Eh=1,Ah=2,Rh=3,Ch=4,kh=5,Ph=6,Ih=7;var Xi=301,di=302,Zi=303,Tr=304,_s=306,ys=1000,Dh=1001,zh=1002,qi=1003,Lh=1004;var xs=1005;var En=1006,Er=1007;var Yi=1008;var ei=1009,Uh=1010,Nh=1011,bs=1012,Ba=1013,Ki=1014,An=1015,Ss=1016,Ha=1017,Ga=1018,Ji=1020,Fh=35902,Oh=35899,Bh=1021,Hh=1022,nn=1023,Ar=1026,Ms=1027,Gh=1028,Va=1029,Vh=1030,Wa=1031;var ja=1033,Rr=33776,Cr=33777,kr=33778,Pr=33779,Xa=35840,Za=35841,qa=35842,Ya=35843,Ka=36196,Ja=37492,$a=37496,Qa=37808,eo=37809,to=37810,no=37811,io=37812,so=37813,ro=37814,ao=37815,oo=37816,lo=37817,ho=37818,co=37819,uo=37820,fo=37821,po=36492,mo=36494,go=36495,vo=36283,_o=36284,yo=36285,xo=36286;var Wh=3201;var jh=0,Xh=1,ui="",Ir="srgb",ws="srgb-linear",bo="linear",dt="srgb";var Zh=512,qh=513,Yh=514,So=515,Kh=516,Jh=517,$h=518,Qh=519;var Mo="300 es",wo=2000;class On{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ul=1234567,ps=Math.PI/180,Hi=180/Math.PI;function $i(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pt[e&255]+Pt[e>>8&255]+Pt[e>>16&255]+Pt[e>>24&255]+"-"+Pt[t&255]+Pt[t>>8&255]+"-"+Pt[t>>16&15|64]+Pt[t>>24&255]+"-"+Pt[n&63|128]+Pt[n>>8&255]+"-"+Pt[n>>16&255]+Pt[n>>24&255]+Pt[i&255]+Pt[i>>8&255]+Pt[i>>16&255]+Pt[i>>24&255]).toLowerCase()}function Ze(e,t,n){return Math.max(t,Math.min(n,e))}function To(e,t){return(e%t+t)%t}function Kd(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function Jd(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function ms(e,t,n){return(1-n)*e+n*t}function $d(e,t,n,i){return ms(e,t,1-Math.exp(-n*i))}function Qd(e,t=1){return t-Math.abs(To(e,t*2)-t)}function eu(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function tu(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function nu(e,t){return e+Math.floor(Math.random()*(t-e+1))}function iu(e,t){return e+Math.random()*(t-e)}function su(e){return e*(0.5-Math.random())}function ru(e){if(e!==void 0)Ul=e;let t=Ul+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function au(e){return e*ps}function ou(e){return e*Hi}function lu(e){return(e&e-1)===0&&e!==0}function hu(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function cu(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function du(e,t,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),l=a(n/2),h=r((t+i)/2),c=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),m=r((i-t)/2),y=a((i-t)/2);switch(s){case"XYX":e.set(o*c,l*d,l*u,o*h);break;case"YZY":e.set(l*u,o*c,l*d,o*h);break;case"ZXZ":e.set(l*d,l*u,o*c,o*h);break;case"XZX":e.set(o*c,l*y,l*m,o*h);break;case"YXY":e.set(l*m,o*c,l*y,o*h);break;case"ZYZ":e.set(l*y,l*m,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Oi(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error("Invalid component type.")}}function Ot(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error("Invalid component type.")}}var Eo={DEG2RAD:ps,RAD2DEG:Hi,generateUUID:$i,clamp:Ze,euclideanModulo:To,mapLinear:Kd,inverseLerp:Jd,lerp:ms,damp:$d,pingpong:Qd,smoothstep:eu,smootherstep:tu,randInt:nu,randFloat:iu,randFloatSpread:su,seededRandom:ru,degToRad:au,radToDeg:ou,isPowerOfTwo:lu,ceilPowerOfTwo:hu,floorPowerOfTwo:cu,setQuaternionFromProperEuler:du,normalize:Ot,denormalize:Oi};class Ge{constructor(e=0,t=0){Ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class yn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],h=n[i+2],c=n[i+3],d=s[r+0],u=s[r+1],m=s[r+2],y=s[r+3];if(a===0){e[t+0]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c;return}if(a===1){e[t+0]=d,e[t+1]=u,e[t+2]=m,e[t+3]=y;return}if(c!==y||o!==d||l!==u||h!==m){let v=1-a,f=o*d+l*u+h*m+c*y,p=f>=0?1:-1,R=1-f*f;if(R>Number.EPSILON){let T=Math.sqrt(R),I=Math.atan2(T,f*p);v=Math.sin(v*I)/T,a=Math.sin(a*I)/T}let b=a*p;if(o=o*v+d*b,l=l*v+u*b,h=h*v+m*b,c=c*v+y*b,v===1-a){let T=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=T,l*=T,h*=T,c*=T}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],h=n[i+3],c=s[r],d=s[r+1],u=s[r+2],m=s[r+3];return e[t]=a*m+h*c+o*u-l*d,e[t+1]=o*m+h*d+l*c-a*u,e[t+2]=l*m+h*u+a*d-o*c,e[t+3]=h*m-a*c-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),h=a(i/2),c=a(s/2),d=o(n/2),u=o(i/2),m=o(s/2);switch(r){case"XYZ":this._x=d*h*c+l*u*m,this._y=l*u*c-d*h*m,this._z=l*h*m+d*u*c,this._w=l*h*c-d*u*m;break;case"YXZ":this._x=d*h*c+l*u*m,this._y=l*u*c-d*h*m,this._z=l*h*m-d*u*c,this._w=l*h*c+d*u*m;break;case"ZXY":this._x=d*h*c-l*u*m,this._y=l*u*c+d*h*m,this._z=l*h*m+d*u*c,this._w=l*h*c-d*u*m;break;case"ZYX":this._x=d*h*c-l*u*m,this._y=l*u*c+d*h*m,this._z=l*h*m-d*u*c,this._w=l*h*c+d*u*m;break;case"YZX":this._x=d*h*c+l*u*m,this._y=l*u*c+d*h*m,this._z=l*h*m-d*u*c,this._w=l*h*c-d*u*m;break;case"XZY":this._x=d*h*c-l*u*m,this._y=l*u*c-d*h*m,this._z=l*h*m+d*u*c,this._w=l*h*c+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],c=t[10],d=n+a+c;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(h-o)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>a&&n>c){let u=2*Math.sqrt(1+n-a-c);this._w=(h-o)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(a>c){let u=2*Math.sqrt(1+a-n-c);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(o+h)/u}else{let u=2*Math.sqrt(1+c-n-a);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(o+h)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:h}=t;return this._x=n*h+r*a+i*l-s*o,this._y=i*h+r*o+s*a-n*l,this._z=s*h+r*l+n*o-i*a,this._w=r*h-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,r=this._w,a=r*e._w+n*e._x+i*e._y+s*e._z;if(a<0)this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a;else this.copy(e);if(a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let o=1-a*a;if(o<=Number.EPSILON){let u=1-t;return this._w=u*r+t*this._w,this._x=u*n+t*this._x,this._y=u*i+t*this._y,this._z=u*s+t*this._z,this.normalize(),this}let l=Math.sqrt(o),h=Math.atan2(l,a),c=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=r*c+this._w*d,this._x=n*c+this._x*d,this._y=i*c+this._y*d,this._z=s*c+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),h=2*(a*t-s*i),c=2*(s*n-r*t);return this.x=t+o*l+r*c-a*h,this.y=n+o*h+a*l-s*c,this.z=i+o*c+s*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fa.copy(this).projectOnVector(e),this.sub(fa)}reflect(e){return this.sub(fa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var fa=new L,Nl=new yn;class Ve{constructor(e,t,n,i,s,r,a,o,l){if(Ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=o,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],h=n[4],c=n[7],d=n[2],u=n[5],m=n[8],y=i[0],v=i[3],f=i[6],p=i[1],R=i[4],b=i[7],T=i[2],I=i[5],A=i[8];return s[0]=r*y+a*p+o*T,s[3]=r*v+a*R+o*I,s[6]=r*f+a*b+o*A,s[1]=l*y+h*p+c*T,s[4]=l*v+h*R+c*I,s[7]=l*f+h*b+c*A,s[2]=d*y+u*p+m*T,s[5]=d*v+u*R+m*I,s[8]=d*f+u*b+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],h=e[8];return t*r*h-t*a*l-n*s*h+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],h=e[8],c=h*r-a*l,d=a*o-h*s,u=l*s-r*o,m=t*c+n*d+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=c*y,e[1]=(i*l-h*n)*y,e[2]=(a*n-i*r)*y,e[3]=d*y,e[4]=(h*t-i*o)*y,e[5]=(i*s-a*t)*y,e[6]=u*y,e[7]=(n*o-l*t)*y,e[8]=(r*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(pa.makeScale(e,t)),this}rotate(e){return this.premultiply(pa.makeRotation(-e)),this}translate(e,t){return this.premultiply(pa.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var pa=new Ve;function Ao(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Gi(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function ec(){let e=Gi("canvas");return e.style.display="block",e}var Fl={};function Vi(e){if(e in Fl)return;Fl[e]=!0,console.warn(e)}function tc(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Ol=new Ve().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Bl=new Ve().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function uu(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=Nn(s.r),s.g=Nn(s.g),s.b=Nn(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Vi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Vi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,r)}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:Ol,fromXYZ:Bl,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:Ol,fromXYZ:Bl,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var Ke=uu();function Nn(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Bi(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Ei;class Ro{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Ei===void 0)Ei=Gi("canvas");Ei.width=e.width,Ei.height=e.height;let i=Ei.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Ei}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Gi("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Nn(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Nn(t[n]/255)*255);else t[n]=Nn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var fu=0;class Ts{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=$i(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(t instanceof VideoFrame)e.set(t.displayHeight,t.displayWidth,0);else if(t!==null)e.set(t.width,t.height,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(ma(i[r].image));else s.push(ma(i[r]))}else s=ma(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function ma(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return Ro.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var pu=0,ga=new L;class Rt extends On{constructor(e=Rt.DEFAULT_IMAGE,t=Rt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Rt.DEFAULT_ANISOTROPY,h=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=$i(),this.name="",this.source=new Ts(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(ga).x}get height(){return this.source.getSize(ga).y}get depth(){return this.source.getSize(ga).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Rt.DEFAULT_IMAGE=null;Rt.DEFAULT_MAPPING=300;Rt.DEFAULT_ANISOTROPY=1;class yt{constructor(e=0,t=0,n=0,i=1){yt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);if(t<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/t,this.y=e.y/t,this.z=e.z/t;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],h=o[4],c=o[8],d=o[1],u=o[5],m=o[9],y=o[2],v=o[6],f=o[10];if(Math.abs(h-d)<0.01&&Math.abs(c-y)<0.01&&Math.abs(m-v)<0.01){if(Math.abs(h+d)<0.1&&Math.abs(c+y)<0.1&&Math.abs(m+v)<0.1&&Math.abs(l+u+f-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(l+1)/2,b=(u+1)/2,T=(f+1)/2,I=(h+d)/4,A=(c+y)/4,P=(m+v)/4;if(R>b&&R>T)if(R<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(R),i=I/n,s=A/n;else if(b>T)if(b<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(b),n=I/i,s=P/i;else if(T<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(T),n=A/s,i=P/s;return this.set(n,i,s,t),this}let p=Math.sqrt((v-m)*(v-m)+(c-y)*(c-y)+(d-h)*(d-h));if(Math.abs(p)<0.001)p=1;return this.x=(v-m)/p,this.y=(c-y)/p,this.z=(d-h)/p,this.w=Math.acos((l+u+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Co extends On{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new Rt(i);this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(e!==null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ts(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null)this.depthTexture=e.depthTexture.clone();return this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bn extends Co{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class Dr extends Rt{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Es extends Rt{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rn{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fn.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,fn);else fn.fromBufferAttribute(s,r);fn.applyMatrix4(e.matrixWorld),this.expandByPoint(fn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Js.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Js.copy(n.boundingBox)}Js.applyMatrix4(e.matrixWorld),this.union(Js)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fn),fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cs),$s.subVectors(this.max,cs),Ai.subVectors(e.a,cs),Ri.subVectors(e.b,cs),Ci.subVectors(e.c,cs),Wn.subVectors(Ri,Ai),jn.subVectors(Ci,Ri),oi.subVectors(Ai,Ci);let t=[0,-Wn.z,Wn.y,0,-jn.z,jn.y,0,-oi.z,oi.y,Wn.z,0,-Wn.x,jn.z,0,-jn.x,oi.z,0,-oi.x,-Wn.y,Wn.x,0,-jn.y,jn.x,0,-oi.y,oi.x,0];if(!va(t,Ai,Ri,Ci,$s))return!1;if(t=[1,0,0,0,1,0,0,0,1],!va(t,Ai,Ri,Ci,$s))return!1;return Qs.crossVectors(Wn,jn),t=[Qs.x,Qs.y,Qs.z],va(t,Ai,Ri,Ci,$s)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(fn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pn),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Pn=[new L,new L,new L,new L,new L,new L,new L,new L],fn=new L,Js=new Rn,Ai=new L,Ri=new L,Ci=new L,Wn=new L,jn=new L,oi=new L,cs=new L,$s=new L,Qs=new L,li=new L;function va(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){li.fromArray(e,r);let o=s.x*Math.abs(li.x)+s.y*Math.abs(li.y)+s.z*Math.abs(li.z),l=t.dot(li),h=n.dot(li),c=i.dot(li);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var mu=new Rn,ds=new L,_a=new L;class As{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else mu.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ds.subVectors(e,this.center);let t=ds.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(ds,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else _a.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ds.copy(e.center).add(_a)),this.expandByPoint(ds.copy(e.center).sub(_a));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var In=new L,ya=new L,er=new L,Xn=new L,xa=new L,tr=new L,ba=new L;class Qi{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=In.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){ya.copy(e).add(t).multiplyScalar(0.5),er.copy(t).sub(e).normalize(),Xn.copy(this.origin).sub(ya);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(er),a=Xn.dot(this.direction),o=-Xn.dot(er),l=Xn.lengthSq(),h=Math.abs(1-r*r),c,d,u,m;if(h>0)if(c=r*o-a,d=r*a-o,m=s*h,c>=0)if(d>=-m)if(d<=m){let y=1/h;c*=y,d*=y,u=c*(c+r*d+2*a)+d*(r*c+d+2*o)+l}else d=s,c=Math.max(0,-(r*d+a)),u=-c*c+d*(d+2*o)+l;else d=-s,c=Math.max(0,-(r*d+a)),u=-c*c+d*(d+2*o)+l;else if(d<=-m)c=Math.max(0,-(-r*s+a)),d=c>0?-s:Math.min(Math.max(-s,-o),s),u=-c*c+d*(d+2*o)+l;else if(d<=m)c=0,d=Math.min(Math.max(-s,-o),s),u=d*(d+2*o)+l;else c=Math.max(0,-(r*s+a)),d=c>0?s:Math.min(Math.max(-s,-o),s),u=-c*c+d*(d+2*o)+l;else d=r>0?-s:s,c=Math.max(0,-(r*d+a)),u=-c*c+d*(d+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,c);if(i)i.copy(ya).addScaledVector(er,d);return u}intersectSphere(e,t){In.subVectors(e.center,this.origin);let n=In.dot(this.direction),i=In.dot(In)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,d=this.origin;if(l>=0)n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l;else n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l;if(h>=0)s=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h;else s=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(c>=0)a=(e.min.z-d.z)*c,o=(e.max.z-d.z)*c;else a=(e.max.z-d.z)*c,o=(e.min.z-d.z)*c;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,n,i,s){xa.subVectors(t,e),tr.subVectors(n,e),ba.crossVectors(xa,tr);let r=this.direction.dot(ba),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Xn.subVectors(this.origin,e);let o=a*this.direction.dot(tr.crossVectors(Xn,tr));if(o<0)return null;let l=a*this.direction.dot(xa.cross(Xn));if(l<0)return null;if(o+l>r)return null;let h=-a*Xn.dot(ba);if(h<0)return null;return this.at(h/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ct{constructor(e,t,n,i,s,r,a,o,l,h,c,d,u,m,y,v){if(ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,h,c,d,u,m,y,v)}set(e,t,n,i,s,r,a,o,l,h,c,d,u,m,y,v){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=s,f[5]=r,f[9]=a,f[13]=o,f[2]=l,f[6]=h,f[10]=c,f[14]=d,f[3]=u,f[7]=m,f[11]=y,f[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ct().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ki.setFromMatrixColumn(e,0).length(),s=1/ki.setFromMatrixColumn(e,1).length(),r=1/ki.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),h=Math.cos(s),c=Math.sin(s);if(e.order==="XYZ"){let d=r*h,u=r*c,m=a*h,y=a*c;t[0]=o*h,t[4]=-o*c,t[8]=l,t[1]=u+m*l,t[5]=d-y*l,t[9]=-a*o,t[2]=y-d*l,t[6]=m+u*l,t[10]=r*o}else if(e.order==="YXZ"){let d=o*h,u=o*c,m=l*h,y=l*c;t[0]=d+y*a,t[4]=m*a-u,t[8]=r*l,t[1]=r*c,t[5]=r*h,t[9]=-a,t[2]=u*a-m,t[6]=y+d*a,t[10]=r*o}else if(e.order==="ZXY"){let d=o*h,u=o*c,m=l*h,y=l*c;t[0]=d-y*a,t[4]=-r*c,t[8]=m+u*a,t[1]=u+m*a,t[5]=r*h,t[9]=y-d*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let d=r*h,u=r*c,m=a*h,y=a*c;t[0]=o*h,t[4]=m*l-u,t[8]=d*l+y,t[1]=o*c,t[5]=y*l+d,t[9]=u*l-m,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let d=r*o,u=r*l,m=a*o,y=a*l;t[0]=o*h,t[4]=y-d*c,t[8]=m*c+u,t[1]=c,t[5]=r*h,t[9]=-a*h,t[2]=-l*h,t[6]=u*c+m,t[10]=d-y*c}else if(e.order==="XZY"){let d=r*o,u=r*l,m=a*o,y=a*l;t[0]=o*h,t[4]=-c,t[8]=l*h,t[1]=d*c+y,t[5]=r*h,t[9]=u*c-m,t[2]=m*c-u,t[6]=a*h,t[10]=y*c+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gu,e,vu)}lookAt(e,t,n){let i=this.elements;if(Qt.subVectors(e,t),Qt.lengthSq()===0)Qt.z=1;if(Qt.normalize(),Zn.crossVectors(n,Qt),Zn.lengthSq()===0){if(Math.abs(n.z)===1)Qt.x+=0.0001;else Qt.z+=0.0001;Qt.normalize(),Zn.crossVectors(n,Qt)}return Zn.normalize(),nr.crossVectors(Qt,Zn),i[0]=Zn.x,i[4]=nr.x,i[8]=Qt.x,i[1]=Zn.y,i[5]=nr.y,i[9]=Qt.y,i[2]=Zn.z,i[6]=nr.z,i[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],h=n[1],c=n[5],d=n[9],u=n[13],m=n[2],y=n[6],v=n[10],f=n[14],p=n[3],R=n[7],b=n[11],T=n[15],I=i[0],A=i[4],P=i[8],B=i[12],S=i[1],x=i[5],E=i[9],O=i[13],V=i[2],N=i[6],K=i[10],W=i[14],Q=i[3],C=i[7],q=i[11],Z=i[15];return s[0]=r*I+a*S+o*V+l*Q,s[4]=r*A+a*x+o*N+l*C,s[8]=r*P+a*E+o*K+l*q,s[12]=r*B+a*O+o*W+l*Z,s[1]=h*I+c*S+d*V+u*Q,s[5]=h*A+c*x+d*N+u*C,s[9]=h*P+c*E+d*K+u*q,s[13]=h*B+c*O+d*W+u*Z,s[2]=m*I+y*S+v*V+f*Q,s[6]=m*A+y*x+v*N+f*C,s[10]=m*P+y*E+v*K+f*q,s[14]=m*B+y*O+v*W+f*Z,s[3]=p*I+R*S+b*V+T*Q,s[7]=p*A+R*x+b*N+T*C,s[11]=p*P+R*E+b*K+T*q,s[15]=p*B+R*O+b*W+T*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],h=e[2],c=e[6],d=e[10],u=e[14],m=e[3],y=e[7],v=e[11],f=e[15];return m*(+s*o*c-i*l*c-s*a*d+n*l*d+i*a*u-n*o*u)+y*(+t*o*u-t*l*d+s*r*d-i*r*u+i*l*h-s*o*h)+v*(+t*l*c-t*a*u-s*r*c+n*r*u+s*a*h-n*l*h)+f*(-i*a*h-t*o*c+t*a*d+i*r*c-n*r*d+n*o*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],h=e[8],c=e[9],d=e[10],u=e[11],m=e[12],y=e[13],v=e[14],f=e[15],p=c*v*l-y*d*l+y*o*u-a*v*u-c*o*f+a*d*f,R=m*d*l-h*v*l-m*o*u+r*v*u+h*o*f-r*d*f,b=h*y*l-m*c*l+m*a*u-r*y*u-h*a*f+r*c*f,T=m*c*o-h*y*o-m*a*d+r*y*d+h*a*v-r*c*v,I=t*p+n*R+i*b+s*T;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/I;return e[0]=p*A,e[1]=(y*d*s-c*v*s-y*i*u+n*v*u+c*i*f-n*d*f)*A,e[2]=(a*v*s-y*o*s+y*i*l-n*v*l-a*i*f+n*o*f)*A,e[3]=(c*o*s-a*d*s-c*i*l+n*d*l+a*i*u-n*o*u)*A,e[4]=R*A,e[5]=(h*v*s-m*d*s+m*i*u-t*v*u-h*i*f+t*d*f)*A,e[6]=(m*o*s-r*v*s-m*i*l+t*v*l+r*i*f-t*o*f)*A,e[7]=(r*d*s-h*o*s+h*i*l-t*d*l-r*i*u+t*o*u)*A,e[8]=b*A,e[9]=(m*c*s-h*y*s-m*n*u+t*y*u+h*n*f-t*c*f)*A,e[10]=(r*y*s-m*a*s+m*n*l-t*y*l-r*n*f+t*a*f)*A,e[11]=(h*a*s-r*c*s-h*n*l+t*c*l+r*n*u-t*a*u)*A,e[12]=T*A,e[13]=(h*y*i-m*c*i+m*n*d-t*y*d-h*n*v+t*c*v)*A,e[14]=(m*a*i-r*y*i-m*n*o+t*y*o+r*n*v-t*a*v)*A,e[15]=(r*c*i-h*a*i+h*n*o-t*c*o-r*n*d+t*a*d)*A,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,h=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,h*a+n,h*o-i*r,0,l*o-i*a,h*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,h=r+r,c=a+a,d=s*l,u=s*h,m=s*c,y=r*h,v=r*c,f=a*c,p=o*l,R=o*h,b=o*c,{x:T,y:I,z:A}=n;return i[0]=(1-(y+f))*T,i[1]=(u+b)*T,i[2]=(m-R)*T,i[3]=0,i[4]=(u-b)*I,i[5]=(1-(d+f))*I,i[6]=(v+p)*I,i[7]=0,i[8]=(m+R)*A,i[9]=(v-p)*A,i[10]=(1-(d+y))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=ki.set(i[0],i[1],i[2]).length(),r=ki.set(i[4],i[5],i[6]).length(),a=ki.set(i[8],i[9],i[10]).length();if(this.determinant()<0)s=-s;e.x=i[12],e.y=i[13],e.z=i[14],pn.copy(this);let l=1/s,h=1/r,c=1/a;return pn.elements[0]*=l,pn.elements[1]*=l,pn.elements[2]*=l,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=c,pn.elements[9]*=c,pn.elements[10]*=c,t.setFromRotationMatrix(pn),n.x=s,n.y=r,n.z=a,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,h=2*s/(t-e),c=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),m,y;if(o)m=s/(r-s),y=r*s/(r-s);else if(a===2000)m=-(r+s)/(r-s),y=-2*r*s/(r-s);else if(a===2001)m=-r/(r-s),y=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,h=2/(t-e),c=2/(n-i),d=-(t+e)/(t-e),u=-(n+i)/(n-i),m,y;if(o)m=1/(r-s),y=r/(r-s);else if(a===2000)m=-2/(r-s),y=-(r+s)/(r-s);else if(a===2001)m=-1/(r-s),y=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=c,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var ki=new L,pn=new ct,gu=new L(0,0,0),vu=new L(1,1,1),Zn=new L,nr=new L,Qt=new L,Hl=new ct,Gl=new yn;class vn{constructor(e=0,t=0,n=0,i=vn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],h=i[9],c=i[2],d=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<0.9999999)this._y=Math.atan2(a,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-c,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-c,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-Ze(c,-1,1)),Math.abs(c)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(Ze(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-h,l),this._y=Math.atan2(-c,s);else this._x=0,this._y=Math.atan2(a,u);break;case"XZY":if(this._z=Math.asin(-Ze(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-h,u),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Hl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gl.setFromEuler(this),this.setFromQuaternion(Gl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vn.DEFAULT_ORDER="XYZ";class Rs{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var _u=0,Vl=new L,Pi=new yn,Dn=new ct,ir=new L,us=new L,yu=new L,xu=new yn,Wl=new L(1,0,0),jl=new L(0,1,0),Xl=new L(0,0,1),Zl={type:"added"},bu={type:"removed"},Ii={type:"childadded",child:null},Sa={type:"childremoved",child:null};class Ht extends On{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ht.DEFAULT_UP.clone();let e=new L,t=new vn,n=new yn,i=new L(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ct},normalMatrix:{value:new Ve}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=Ht.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pi.setFromAxisAngle(e,t),this.quaternion.multiply(Pi),this}rotateOnWorldAxis(e,t){return Pi.setFromAxisAngle(e,t),this.quaternion.premultiply(Pi),this}rotateX(e){return this.rotateOnAxis(Wl,e)}rotateY(e){return this.rotateOnAxis(jl,e)}rotateZ(e){return this.rotateOnAxis(Xl,e)}translateOnAxis(e,t){return Vl.copy(e).applyQuaternion(this.quaternion),this.position.add(Vl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wl,e)}translateY(e){return this.translateOnAxis(jl,e)}translateZ(e){return this.translateOnAxis(Xl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)ir.copy(e);else ir.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Dn.lookAt(us,ir,this.up);else Dn.lookAt(ir,us,this.up);if(this.quaternion.setFromRotationMatrix(Dn),i)Dn.extractRotation(i.matrixWorld),Pi.setFromRotationMatrix(Dn),this.quaternion.premultiply(Pi.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zl),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(bu),Sa.child=e,this.dispatchEvent(Sa),Sa.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld);return e.applyMatrix4(Dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zl),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,e,yu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,xu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null)n.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(t===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,this.name!=="")i.name=this.name;if(this.castShadow===!0)i.castShadow=!0;if(this.receiveShadow===!0)i.receiveShadow=!0;if(this.visible===!1)i.visible=!1;if(this.frustumCulled===!1)i.frustumCulled=!1;if(this.renderOrder!==0)i.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1)i.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,h=o.length;l<h;l++){let c=o[l];s(e.shapes,c)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),h=r(e.images),c=r(e.shapes),d=r(e.skeletons),u=r(e.animations),m=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(h.length>0)n.images=h;if(c.length>0)n.shapes=c;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(m.length>0)n.nodes=m}return n.object=i,n;function r(a){let o=[];for(let l in a){let h=a[l];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}}Ht.DEFAULT_UP=new L(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mn=new L,zn=new L,Ma=new L,Ln=new L,Di=new L,zi=new L,ql=new L,wa=new L,Ta=new L,Ea=new L,Aa=new yt,Ra=new yt,Ca=new yt;class ln{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),mn.subVectors(e,t),i.cross(mn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){mn.subVectors(i,t),zn.subVectors(n,t),Ma.subVectors(e,t);let r=mn.dot(mn),a=mn.dot(zn),o=mn.dot(Ma),l=zn.dot(zn),h=zn.dot(Ma),c=r*l-a*a;if(c===0)return s.set(0,0,0),null;let d=1/c,u=(l*o-a*h)*d,m=(r*h-a*o)*d;return s.set(1-u-m,m,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Ln)===null)return!1;return Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,Ln)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Ln.x),o.addScaledVector(r,Ln.y),o.addScaledVector(a,Ln.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return Aa.setScalar(0),Ra.setScalar(0),Ca.setScalar(0),Aa.fromBufferAttribute(e,t),Ra.fromBufferAttribute(e,n),Ca.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Aa,s.x),r.addScaledVector(Ra,s.y),r.addScaledVector(Ca,s.z),r}static isFrontFacing(e,t,n,i){return mn.subVectors(n,t),zn.subVectors(e,t),mn.cross(zn).dot(i)<0?!0:!1}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),mn.cross(zn).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return ln.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ln.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return ln.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return ln.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ln.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;Di.subVectors(i,n),zi.subVectors(s,n),wa.subVectors(e,n);let o=Di.dot(wa),l=zi.dot(wa);if(o<=0&&l<=0)return t.copy(n);Ta.subVectors(e,i);let h=Di.dot(Ta),c=zi.dot(Ta);if(h>=0&&c<=h)return t.copy(i);let d=o*c-h*l;if(d<=0&&o>=0&&h<=0)return r=o/(o-h),t.copy(n).addScaledVector(Di,r);Ea.subVectors(e,s);let u=Di.dot(Ea),m=zi.dot(Ea);if(m>=0&&u<=m)return t.copy(s);let y=u*l-o*m;if(y<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(zi,a);let v=h*m-u*c;if(v<=0&&c-h>=0&&u-m>=0)return ql.subVectors(s,i),a=(c-h)/(c-h+(u-m)),t.copy(i).addScaledVector(ql,a);let f=1/(v+y+d);return r=y*f,a=d*f,t.copy(n).addScaledVector(Di,r).addScaledVector(zi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}var nc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},sr={h:0,s:0,l:0};function ka(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class qe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ke.workingColorSpace){if(e=To(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=ka(r,s,e+0.3333333333333333),this.g=ka(r,s,e),this.b=ka(r,s,e-0.3333333333333333)}return Ke.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=nc[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else console.warn("THREE.Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Nn(e.r),this.g=Nn(e.g),this.b=Nn(e.b),this}copyLinearToSRGB(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return Ke.workingToColorSpace(It.copy(this),e),Math.round(Ze(It.r*255,0,255))*65536+Math.round(Ze(It.g*255,0,255))*256+Math.round(Ze(It.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(It.copy(this),t);let{r:n,g:i,b:s}=It,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,h=(a+r)/2;if(a===r)o=0,l=0;else{let c=r-a;switch(l=h<=0.5?c/(r+a):c/(2-r-a),r){case n:o=(i-s)/c+(i<s?6:0);break;case i:o=(s-n)/c+2;break;case s:o=(n-i)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(It.copy(this),t),e.r=It.r,e.g=It.g,e.b=It.b,e}getStyle(e="srgb"){Ke.workingToColorSpace(It.copy(this),e);let{r:t,g:n,b:i}=It;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(qn),this.setHSL(qn.h+e,qn.s+t,qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qn),e.getHSL(sr);let n=ms(qn.h,sr.h,t),i=ms(qn.s,sr.s,t),s=ms(qn.l,sr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var It=new qe;qe.NAMES=nc;var Su=0;class fi extends On{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!=="")n.name=this.name;if(this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)n.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.shadowSide!==null)n.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)n.blending=this.blending;if(this.side!==0)n.side=this.side;if(this.vertexColors===!0)n.vertexColors=!0;if(this.opacity<1)n.opacity=this.opacity;if(this.transparent===!0)n.transparent=!0;if(this.blendSrc!==204)n.blendSrc=this.blendSrc;if(this.blendDst!==205)n.blendDst=this.blendDst;if(this.blendEquation!==100)n.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)n.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)n.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)n.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)n.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)n.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)n.depthFunc=this.depthFunc;if(this.depthTest===!1)n.depthTest=this.depthTest;if(this.depthWrite===!1)n.depthWrite=this.depthWrite;if(this.colorWrite===!1)n.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)n.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)n.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)n.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)n.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)n.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)n.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)n.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)n.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)n.rotation=this.rotation;if(this.polygonOffset===!0)n.polygonOffset=!0;if(this.polygonOffsetFactor!==0)n.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)n.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)n.linewidth=this.linewidth;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.dithering===!0)n.dithering=!0;if(this.alphaTest>0)n.alphaTest=this.alphaTest;if(this.alphaHash===!0)n.alphaHash=!0;if(this.alphaToCoverage===!0)n.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)n.premultipliedAlpha=!0;if(this.forceSinglePass===!0)n.forceSinglePass=!0;if(this.wireframe===!0)n.wireframe=!0;if(this.wireframeLinewidth>1)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)n.flatShading=!0;if(this.visible===!1)n.visible=!1;if(this.toneMapped===!1)n.toneMapped=!1;if(this.fog===!1)n.fog=!1;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}class es extends fi{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var bt=new L,rr=new Ge,Mu=0;class xt{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)rr.fromBufferAttribute(this,t),rr.applyMatrix3(e),this.setXY(t,rr.x,rr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=Oi(n,this.array);return n}setComponent(e,t,n){if(this.normalized)n=Ot(n,this.array);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=Oi(t,this.array);return t}setX(e,t){if(this.normalized)t=Ot(t,this.array);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=Oi(t,this.array);return t}setY(e,t){if(this.normalized)t=Ot(t,this.array);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=Oi(t,this.array);return t}setZ(e,t){if(this.normalized)t=Ot(t,this.array);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=Oi(t,this.array);return t}setW(e,t){if(this.normalized)t=Ot(t,this.array);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=Ot(t,this.array),n=Ot(n,this.array);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=Ot(t,this.array),n=Ot(n,this.array),i=Ot(i,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=Ot(t,this.array),n=Ot(n,this.array),i=Ot(i,this.array),s=Ot(s,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")e.name=this.name;if(this.usage!==35044)e.usage=this.usage;return e}}class zr extends xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Lr extends xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Fn extends xt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var wu=0,on=new ct,Pa=new Ht,Li=new L,en=new Rn,fs=new Rn,Et=new L;class hn extends On{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((Ao(e))?Lr:zr)(e,1);else this.index=e;return this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Ve().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(e){return on.makeRotationFromQuaternion(e),this.applyMatrix4(on),this}rotateX(e){return on.makeRotationX(e),this.applyMatrix4(on),this}rotateY(e){return on.makeRotationY(e),this.applyMatrix4(on),this}rotateZ(e){return on.makeRotationZ(e),this.applyMatrix4(on),this}translate(e,t,n){return on.makeTranslation(e,t,n),this.applyMatrix4(on),this}scale(e,t,n){return on.makeScale(e,t,n),this.applyMatrix4(on),this}lookAt(e){return Pa.lookAt(e),Pa.updateMatrix(),this.applyMatrix4(Pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Fn(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Rn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(en.setFromBufferAttribute(s),this.morphTargetsRelative)Et.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Et);else this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new As;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(fs.setFromBufferAttribute(a),this.morphTargetsRelative)Et.addVectors(en.min,fs.min),en.expandByPoint(Et),Et.addVectors(en.max,fs.max),en.expandByPoint(Et);else en.expandByPoint(fs.min),en.expandByPoint(fs.max)}en.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Et.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Et));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++){if(Et.fromBufferAttribute(a,l),o)Li.fromBufferAttribute(e,l),Et.add(Li);i=Math.max(i,n.distanceToSquared(Et))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new xt(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],o=[];for(let P=0;P<n.count;P++)a[P]=new L,o[P]=new L;let l=new L,h=new L,c=new L,d=new Ge,u=new Ge,m=new Ge,y=new L,v=new L;function f(P,B,S){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,B),c.fromBufferAttribute(n,S),d.fromBufferAttribute(s,P),u.fromBufferAttribute(s,B),m.fromBufferAttribute(s,S),h.sub(l),c.sub(l),u.sub(d),m.sub(d);let x=1/(u.x*m.y-m.x*u.y);if(!isFinite(x))return;y.copy(h).multiplyScalar(m.y).addScaledVector(c,-u.y).multiplyScalar(x),v.copy(c).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(x),a[P].add(y),a[B].add(y),a[S].add(y),o[P].add(v),o[B].add(v),o[S].add(v)}let p=this.groups;if(p.length===0)p=[{start:0,count:e.count}];for(let P=0,B=p.length;P<B;++P){let S=p[P],{start:x,count:E}=S;for(let O=x,V=x+E;O<V;O+=3)f(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let R=new L,b=new L,T=new L,I=new L;function A(P){T.fromBufferAttribute(i,P),I.copy(T);let B=a[P];R.copy(B),R.sub(T.multiplyScalar(T.dot(B))).normalize(),b.crossVectors(I,B);let x=b.dot(o[P])<0?-1:1;r.setXYZW(P,R.x,R.y,R.z,x)}for(let P=0,B=p.length;P<B;++P){let S=p[P],{start:x,count:E}=S;for(let O=x,V=x+E;O<V;O+=3)A(e.getX(O+0)),A(e.getX(O+1)),A(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new L,s=new L,r=new L,a=new L,o=new L,l=new L,h=new L,c=new L;if(e)for(let d=0,u=e.count;d<u;d+=3){let m=e.getX(d+0),y=e.getX(d+1),v=e.getX(d+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,v),h.subVectors(r,s),c.subVectors(i,s),h.cross(c),a.fromBufferAttribute(n,m),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,v),a.add(h),o.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,s),c.subVectors(i,s),h.cross(c),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:h,normalized:c}=a,d=new l.constructor(o.length*h),u=0,m=0;for(let y=0,v=o.length;y<v;y++){if(a.isInterleavedBufferAttribute)u=o[y]*a.data.stride+a.offset;else u=o[y]*h;for(let f=0;f<h;f++)d[m++]=l[u++]}return new xt(d,h,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new hn,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let h=0,c=l.length;h<c;h++){let d=l[h],u=e(d,n);o.push(u)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!=="")e.name=this.name;if(Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],h=[];for(let c=0,d=l.length;c<d;c++){let u=l[c];h.push(u.toJSON(e.data))}if(h.length>0)i[o]=h,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],c=s[l];for(let d=0,u=c.length;d<u;d++)h.push(c[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,h=r.length;l<h;l++){let c=r[l];this.addGroup(c.start,c.count,c.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Yl=new ct,hi=new Qi,ar=new As,Kl=new L,or=new L,lr=new L,hr=new L,Ia=new L,cr=new L,Jl=new L,dr=new L;class Ct extends Ht{constructor(e=new hn,t=new es){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){cr.set(0,0,0);for(let o=0,l=s.length;o<l;o++){let h=a[o],c=s[o];if(h===0)continue;if(Ia.fromBufferAttribute(c,e),r)cr.addScaledVector(Ia,h);else cr.addScaledVector(Ia.sub(t),h)}t.add(cr)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(ar.copy(n.boundingSphere),ar.applyMatrix4(s),hi.copy(e.ray).recast(e.near),ar.containsPoint(hi.origin)===!1){if(hi.intersectSphere(ar,Kl)===null)return;if(hi.origin.distanceToSquared(Kl)>(e.far-e.near)**2)return}if(Yl.copy(s).invert(),hi.copy(e.ray).applyMatrix4(Yl),n.boundingBox!==null){if(hi.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,hi)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,c=s.attributes.normal,{groups:d,drawRange:u}=s;if(a!==null)if(Array.isArray(r))for(let m=0,y=d.length;m<y;m++){let v=d[m],f=r[v.materialIndex],p=Math.max(v.start,u.start),R=Math.min(a.count,Math.min(v.start+v.count,u.start+u.count));for(let b=p,T=R;b<T;b+=3){let I=a.getX(b),A=a.getX(b+1),P=a.getX(b+2);if(i=ur(this,f,e,n,l,h,c,I,A,P),i)i.faceIndex=Math.floor(b/3),i.face.materialIndex=v.materialIndex,t.push(i)}}else{let m=Math.max(0,u.start),y=Math.min(a.count,u.start+u.count);for(let v=m,f=y;v<f;v+=3){let p=a.getX(v),R=a.getX(v+1),b=a.getX(v+2);if(i=ur(this,r,e,n,l,h,c,p,R,b),i)i.faceIndex=Math.floor(v/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let m=0,y=d.length;m<y;m++){let v=d[m],f=r[v.materialIndex],p=Math.max(v.start,u.start),R=Math.min(o.count,Math.min(v.start+v.count,u.start+u.count));for(let b=p,T=R;b<T;b+=3){let I=b,A=b+1,P=b+2;if(i=ur(this,f,e,n,l,h,c,I,A,P),i)i.faceIndex=Math.floor(b/3),i.face.materialIndex=v.materialIndex,t.push(i)}}else{let m=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);for(let v=m,f=y;v<f;v+=3){let p=v,R=v+1,b=v+2;if(i=ur(this,r,e,n,l,h,c,p,R,b),i)i.faceIndex=Math.floor(v/3),t.push(i)}}}}function Tu(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;dr.copy(o),dr.applyMatrix4(e.matrixWorld);let h=n.ray.origin.distanceTo(dr);if(h<n.near||h>n.far)return null;return{distance:h,point:dr.clone(),object:e}}function ur(e,t,n,i,s,r,a,o,l,h){e.getVertexPosition(o,or),e.getVertexPosition(l,lr),e.getVertexPosition(h,hr);let c=Tu(e,t,n,i,or,lr,hr,Jl);if(c){let d=new L;if(ln.getBarycoord(Jl,or,lr,hr,d),s)c.uv=ln.getInterpolatedAttribute(s,o,l,h,d,new Ge);if(r)c.uv1=ln.getInterpolatedAttribute(r,o,l,h,d,new Ge);if(a){if(c.normal=ln.getInterpolatedAttribute(a,o,l,h,d,new L),c.normal.dot(i.direction)>0)c.normal.multiplyScalar(-1)}let u={a:o,b:l,c:h,normal:new L,materialIndex:0};ln.getNormal(or,lr,hr,u.normal),c.face=u,c.barycoord=d}return c}class ts extends hn{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],h=[],c=[],d=0,u=0;m("z","y","x",-1,-1,n,t,e,r,s,0),m("z","y","x",1,-1,n,t,-e,r,s,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new Fn(l,3)),this.setAttribute("normal",new Fn(h,3)),this.setAttribute("uv",new Fn(c,2));function m(y,v,f,p,R,b,T,I,A,P,B){let S=b/A,x=T/P,E=b/2,O=T/2,V=I/2,N=A+1,K=P+1,W=0,Q=0,C=new L;for(let q=0;q<K;q++){let Z=q*x-O;for(let le=0;le<N;le++){let ce=le*S-E;C[y]=ce*p,C[v]=Z*R,C[f]=V,l.push(C.x,C.y,C.z),C[y]=0,C[v]=0,C[f]=I>0?1:-1,h.push(C.x,C.y,C.z),c.push(le/A),c.push(1-q/P),W+=1}}for(let q=0;q<P;q++)for(let Z=0;Z<A;Z++){let le=d+Z+N*q,ce=d+Z+N*(q+1),Be=d+(Z+1)+N*(q+1),pe=d+(Z+1)+N*q;o.push(le,ce,pe),o.push(ce,Be,pe),Q+=6}a.addGroup(u,Q,B),u+=Q,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ts(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function pi(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion))if(s.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))t[n][i]=s.slice();else t[n][i]=s}}return t}function Dt(e){let t={};for(let n=0;n<e.length;n++){let i=pi(e[n]);for(let s in i)t[s]=i[s]}return t}function Eu(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ko(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return Ke.workingColorSpace}var ic={clone:pi,merge:Dt},Au=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ru=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class cn extends fi{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Au,this.fragmentShader=Ru,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pi(e.uniforms),this.uniformsGroups=Eu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}}class Ur extends Ht{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var Yn=new L,$l=new Ge,Ql=new Ge;class Bt extends Ur{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=Hi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ps*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return Hi*2*Math.atan(Math.tan(ps*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yn.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yn.x,Yn.y).multiplyScalar(-e/Yn.z),Yn.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-e/Yn.z)}getViewSize(e,t){return this.getViewBounds(e,$l,Ql),t.subVectors(Ql,$l)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ps*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}var Ui=-90,Ni=1;class Po extends Ht{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Bt(Ui,Ni,e,t);i.layers=this.layers,this.add(i);let s=new Bt(Ui,Ni,e,t);s.layers=this.layers,this.add(s);let r=new Bt(Ui,Ni,e,t);r.layers=this.layers,this.add(r);let a=new Bt(Ui,Ni,e,t);a.layers=this.layers,this.add(a);let o=new Bt(Ui,Ni,e,t);o.layers=this.layers,this.add(o);let l=new Bt(Ui,Ni,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,h]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,o),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(c,d,u),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Nr extends Rt{constructor(e=[],t=301,n,i,s,r,a,o,l,h){super(e,t,n,i,s,r,a,o,l,h);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Io extends Bn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Nr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ts(5,5,5),s=new cn({name:"CubemapFromEquirect",uniforms:pi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let r=new Ct(i,s),a=t.minFilter;if(t.minFilter===1008)t.minFilter=1006;return new Po(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Un extends Ht{constructor(){super();this.isGroup=!0,this.type="Group"}}var Cu={type:"move"};class Cs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let y of e.hand.values()){let v=t.getJointPose(y,n),f=this._getHandJoint(l,y);if(v!==null)f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius;f.visible=v!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],d=h.position.distanceTo(c.position),u=0.02,m=0.005;if(l.inputState.pinching&&d>u+m)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&d<=u-m)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(Cu)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Un;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class ks extends Ht{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){if(super.copy(e,t),e.background!==null)this.background=e.background.clone();if(e.environment!==null)this.environment=e.environment.clone();if(e.fog!==null)this.fog=e.fog.clone();if(this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null)this.overrideMaterial=e.overrideMaterial.clone();return this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)t.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)t.object.backgroundIntensity=this.backgroundIntensity;if(t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)t.object.environmentIntensity=this.environmentIntensity;return t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Fr extends Rt{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,h=1003,c,d){super(null,r,a,o,l,h,i,s,c,d);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var Da=new L,ku=new L,Pu=new Ve;class gn{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Da.subVectors(n,t).cross(ku.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Da),i=this.normal.dot(n);if(i===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let s=-(e.start.dot(this.normal)+this.constant)/i;if(s<0||s>1)return null;return t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Pu.getNormalMatrix(e),i=this.coplanarPoint(Da).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}var ci=new As,Iu=new Ge(0.5,0.5),fr=new L;class Or{constructor(e=new gn,t=new gn,n=new gn,i=new gn,s=new gn,r=new gn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],c=s[5],d=s[6],u=s[7],m=s[8],y=s[9],v=s[10],f=s[11],p=s[12],R=s[13],b=s[14],T=s[15];if(i[0].setComponents(l-r,u-h,f-m,T-p).normalize(),i[1].setComponents(l+r,u+h,f+m,T+p).normalize(),i[2].setComponents(l+a,u+c,f+y,T+R).normalize(),i[3].setComponents(l-a,u-c,f-y,T-R).normalize(),n)i[4].setComponents(o,d,v,b).normalize(),i[5].setComponents(l-o,u-d,f-v,T-b).normalize();else if(i[4].setComponents(l-o,u-d,f-v,T-b).normalize(),t===2000)i[5].setComponents(l+o,u+d,f+v,T+b).normalize();else if(t===2001)i[5].setComponents(o,d,v,b).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(e){ci.center.set(0,0,0);let t=Iu.distanceTo(e.center);return ci.radius=0.7071067811865476+t,ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(fr.x=i.normal.x>0?e.max.x:e.min.x,fr.y=i.normal.y>0?e.max.y:e.min.y,fr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(fr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Br extends Rt{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,h=1026,c=1){if(h!==1026&&h!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:c};super(d,i,s,r,a,o,h,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ts(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);if(this.compareFunction!==null)t.compareFunction=this.compareFunction;return t}}class Hr extends Rt{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class mi extends hn{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,h=o+1,c=e/a,d=t/o,u=[],m=[],y=[],v=[];for(let f=0;f<h;f++){let p=f*d-r;for(let R=0;R<l;R++){let b=R*c-s;m.push(b,-p,0),y.push(0,0,1),v.push(R/a),v.push(1-f/o)}}for(let f=0;f<o;f++)for(let p=0;p<a;p++){let R=p+l*f,b=p+l*(f+1),T=p+1+l*(f+1),I=p+1+l*f;u.push(R,b,I),u.push(b,T,I)}this.setIndex(u),this.setAttribute("position",new Fn(m,3)),this.setAttribute("normal",new Fn(y,3)),this.setAttribute("uv",new Fn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Gr extends fi{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Do extends fi{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class zo extends fi{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function pr(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Du(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}class ns{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class Lo extends ns{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,h=this._offsetPrev,c=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-t)/(i-t),y=m*m,v=y*m,f=-d*v+2*d*y-d*m,p=(1+d)*v+(-1.5-2*d)*y+(-0.5+d)*m+1,R=(-1-u)*v+(1.5+u)*y+0.5*m,b=u*v-u*y;for(let T=0;T!==a;++T)s[T]=f*r[h+T]+p*r[l+T]+R*r[o+T]+b*r[c+T];return s}}class Uo extends ns{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,h=(n-t)/(i-t),c=1-h;for(let d=0;d!==a;++d)s[d]=r[l+d]*c+r[o+d]*h;return s}}class No extends ns{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class dn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=pr(t,this.TimeBufferType),this.values=pr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:pr(e.times,Array),values:pr(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new No(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(Du(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(!i){let c=a*n,d=c-n,u=c+n;for(let m=0;m!==n;++m){let y=t[c+m];if(y!==t[d+m]||y!==t[u+m]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let c=a*n,d=r*n;for(let u=0;u!==n;++u)t[d+u]=t[c+u]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=2301;class gi extends dn{constructor(e,t,n){super(e,t,n)}}gi.prototype.ValueTypeName="bool";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=2300;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;class Fo extends dn{constructor(e,t,n,i){super(e,t,n,i)}}Fo.prototype.ValueTypeName="color";class Oo extends dn{constructor(e,t,n,i){super(e,t,n,i)}}Oo.prototype.ValueTypeName="number";class Bo extends ns{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)yn.slerpFlat(s,0,r,l-a,r,l,o);return s}}class Vr extends dn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Bo(this.times,this.values,this.getValueSize(),e)}}Vr.prototype.ValueTypeName="quaternion";Vr.prototype.InterpolantFactoryMethodSmooth=void 0;class vi extends dn{constructor(e,t,n){super(e,t,n)}}vi.prototype.ValueTypeName="string";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=2300;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;class Ho extends dn{constructor(e,t,n,i){super(e,t,n,i)}}Ho.prototype.ValueTypeName="vector";var mr={enabled:!1,files:{},add:function(e,t){if(this.enabled===!1)return;this.files[e]=t},get:function(e){if(this.enabled===!1)return;return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};class Go{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(h,r,a)}s=!0},this.itemEnd=function(h){if(r++,i.onProgress!==void 0)i.onProgress(h,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(h){if(i.onError!==void 0)i.onError(h)},this.resolveURL=function(h){if(o)return o(h);return h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);if(c!==-1)l.splice(c,2);return this},this.getHandler=function(h){for(let c=0,d=l.length;c<d;c+=2){let u=l[c],m=l[c+1];if(u.global)u.lastIndex=0;if(u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var sc=new Go;class Ps{constructor(e){this.manager=e!==void 0?e:sc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Ps.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fi=new WeakMap;class Vo extends Ps{constructor(e){super(e)}load(e,t,n,i){if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=this,r=mr.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){if(t)t(r);s.manager.itemEnd(e)},0);else{let c=Fi.get(r);if(c===void 0)c=[],Fi.set(r,c);c.push({onLoad:t,onError:i})}return r}let a=Gi("img");function o(){if(h(),t)t(this);let c=Fi.get(this)||[];for(let d=0;d<c.length;d++){let u=c[d];if(u.onLoad)u.onLoad(this)}Fi.delete(this),s.manager.itemEnd(e)}function l(c){if(h(),i)i(c);mr.remove(`image:${e}`);let d=Fi.get(this)||[];for(let u=0;u<d.length;u++){let m=d[u];if(m.onError)m.onError(c)}Fi.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",o,!1),a.removeEventListener("error",l,!1)}if(a.addEventListener("load",o,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)a.crossOrigin=this.crossOrigin}return mr.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}}class Wr extends Ps{constructor(e){super(e)}load(e,t,n,i){let s=new Rt,r=new Vo(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){if(s.image=a,s.needsUpdate=!0,t!==void 0)t(s)},n,i),s}}class Wo extends Ht{constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);if(t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0)t.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)t.object.distance=this.distance;if(this.angle!==void 0)t.object.angle=this.angle;if(this.decay!==void 0)t.object.decay=this.decay;if(this.penumbra!==void 0)t.object.penumbra=this.penumbra;if(this.shadow!==void 0)t.object.shadow=this.shadow.toJSON();if(this.target!==void 0)t.object.target=this.target.uuid;return t}}class jo extends Ur{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=h*this.view.offsetY,o=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class jr extends Wo{constructor(e,t){super(e,t);this.isAmbientLight=!0,this.type="AmbientLight"}}class Xo extends Bt{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}var Zo="\\[\\]\\.:\\/",zu=new RegExp("["+Zo+"]","g"),qo="[^"+Zo+"]",Lu="[^"+Zo.replace("\\.","")+"]",Uu=/((?:WC+[\/:])*)/.source.replace("WC",qo),Nu=/(WCOD+)?/.source.replace("WCOD",Lu),Fu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qo),Ou=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qo),Bu=new RegExp("^"+Uu+Nu+Fu+Ou+"$"),Hu=["material","materials","bones","map"];class rc{constructor(e,t,n){let i=n||it.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class it{constructor(e,t,n){this.path=t,this.parsedPath=n||it.parseTrackName(t),this.node=it.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new it(e,t,n);else return new it.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zu,"")}static parseTrackName(e){let t=Bu.exec(e);if(t===null)throw Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Hu.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=it.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}it.Composite=rc;it.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};it.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};it.prototype.GetterByBindingType=[it.prototype._getValue_direct,it.prototype._getValue_array,it.prototype._getValue_arrayElement,it.prototype._getValue_toArray];it.prototype.SetterByBindingTypeAndVersioning=[[it.prototype._setValue_direct,it.prototype._setValue_direct_setNeedsUpdate,it.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[it.prototype._setValue_array,it.prototype._setValue_array_setNeedsUpdate,it.prototype._setValue_array_setMatrixWorldNeedsUpdate],[it.prototype._setValue_arrayElement,it.prototype._setValue_arrayElement_setNeedsUpdate,it.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[it.prototype._setValue_fromArray,it.prototype._setValue_fromArray_setNeedsUpdate,it.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var v_=new Float32Array(1);var eh=new ct;class Xr{constructor(e,t,n=0,i=1/0){this.ray=new Qi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Rs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return eh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(eh),this}intersectObject(e,t=!0,n=[]){return za(e,this,n,t),n.sort(th),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)za(e[i],this,n,t);return n.sort(th),n}}function th(e,t){return e.distance-t.distance}function za(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let a=0,o=r.length;a<o;a++)za(r[a],t,n,!0)}}class Is{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ze(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){if(this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(e,n),this.phi=Math.acos(Ze(t/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class Zr extends On{constructor(e,t=null){super();this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}if(this.domElement!==null)this.disconnect();this.domElement=e}disconnect(){}dispose(){}update(){}}function Yo(e,t,n,i){let s=Gu(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Gu(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="180";function Cc(){let e=null,t=!1,n=null,i=null;function s(r,a){n(r,a),i=e.requestAnimationFrame(s)}return{start:function(){if(t===!0)return;if(n===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Vu(e){let t=new WeakMap;function n(o,l){let{array:h,usage:c}=o,d=h.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,h,c),o.onUploadCallback();let m;if(h instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=e.HALF_FLOAT;else if(h instanceof Uint16Array)if(o.isFloat16BufferAttribute)m=e.HALF_FLOAT;else m=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=e.SHORT;else if(h instanceof Uint32Array)m=e.UNSIGNED_INT;else if(h instanceof Int32Array)m=e.INT;else if(h instanceof Int8Array)m=e.BYTE;else if(h instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,h){let{array:c,updateRanges:d}=l;if(e.bindBuffer(h,o),d.length===0)e.bufferSubData(h,0,c);else{d.sort((m,y)=>m.start-y.start);let u=0;for(let m=1;m<d.length;m++){let y=d[u],v=d[m];if(v.start<=y.start+y.count+1)y.count=Math.max(y.count,v.start+v.count-y.start);else++u,d[u]=v}d.length=u+1;for(let m=0,y=d.length;m<y;m++){let v=d[m];e.bufferSubData(h,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){if(o.isInterleavedBufferAttribute)o=o.data;return t.get(o)}function r(o){if(o.isInterleavedBufferAttribute)o=o.data;let l=t.get(o);if(l)e.deleteBuffer(l.buffer),t.delete(o)}function a(o,l){if(o.isInterleavedBufferAttribute)o=o.data;if(o.isGLBufferAttribute){let c=t.get(o);if(!c||c.version<o.version)t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,n(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var Wu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ju=`#ifdef USE_ALPHAHASH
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
#endif`,Xu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ku=`#ifdef USE_AOMAP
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
#endif`,Ju=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$u=`#ifdef USE_BATCHING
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
#endif`,Qu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ef=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sf=`#ifdef USE_IRIDESCENCE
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
#endif`,rf=`#ifdef USE_BUMPMAP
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
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ff=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pf=`#define PI 3.141592653589793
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
} // validated`,mf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gf=`vec3 transformedNormal = objectNormal;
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
#endif`,vf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_f=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mf=`#ifdef USE_ENVMAP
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
#endif`,wf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tf=`#ifdef USE_ENVMAP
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
#endif`,Ef=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Af=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,If=`#ifdef USE_GRADIENTMAP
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
}`,Df=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Uf=`uniform bool receiveShadow;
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
#endif`,Nf=`#ifdef USE_ENVMAP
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
#endif`,Ff=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gf=`PhysicalMaterial material;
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
#endif`,Vf=`struct PhysicalMaterial {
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
}`,Wf=`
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
#endif`,jf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$f=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ep=`#if defined( USE_POINTS_UV )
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
#endif`,tp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,np=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ip=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ap=`#ifdef USE_MORPHTARGETS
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
#endif`,op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,up=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fp=`#ifdef USE_NORMALMAP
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
#endif`,pp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_p=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ep=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cp=`float getShadowMask() {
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
}`,kp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pp=`#ifdef USE_SKINNING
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
#endif`,Ip=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dp=`#ifdef USE_SKINNING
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
#endif`,zp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Up=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Np=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fp=`#ifdef USE_TRANSMISSION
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
#endif`,Op=`#ifdef USE_TRANSMISSION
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jp=`uniform sampler2D t2D;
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kp=`#include <common>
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
}`,Jp=`#if DEPTH_PACKING == 3200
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
}`,$p=`#define DISTANCE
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
}`,Qp=`#define DISTANCE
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
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nm=`uniform float scale;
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#include <common>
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
}`,rm=`uniform vec3 diffuse;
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
}`,am=`#define LAMBERT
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
}`;var om=`#define LAMBERT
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
}`,lm=`#define MATCAP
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
}`,hm=`#define MATCAP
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
}`,cm=`#define NORMAL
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
}`,dm=`#define NORMAL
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
}`,um=`#define PHONG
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
}`,fm=`#define PHONG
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
}`,pm=`#define STANDARD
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
}`,mm=`#define STANDARD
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
}`,gm=`#define TOON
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
}`,vm=`#define TOON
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
}`,_m=`uniform float size;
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
}`,ym=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,bm=`uniform vec3 color;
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
}`,Sm=`uniform float rotation;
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
}`,Mm=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:Wu,alphahash_pars_fragment:ju,alphamap_fragment:Xu,alphamap_pars_fragment:Zu,alphatest_fragment:qu,alphatest_pars_fragment:Yu,aomap_fragment:Ku,aomap_pars_fragment:Ju,batching_pars_vertex:$u,batching_vertex:Qu,begin_vertex:ef,beginnormal_vertex:tf,bsdfs:nf,iridescence_fragment:sf,bumpmap_pars_fragment:rf,clipping_planes_fragment:af,clipping_planes_pars_fragment:of,clipping_planes_pars_vertex:lf,clipping_planes_vertex:hf,color_fragment:cf,color_pars_fragment:df,color_pars_vertex:uf,color_vertex:ff,common:pf,cube_uv_reflection_fragment:mf,defaultnormal_vertex:gf,displacementmap_pars_vertex:vf,displacementmap_vertex:_f,emissivemap_fragment:yf,emissivemap_pars_fragment:xf,colorspace_fragment:bf,colorspace_pars_fragment:Sf,envmap_fragment:Mf,envmap_common_pars_fragment:wf,envmap_pars_fragment:Tf,envmap_pars_vertex:Ef,envmap_physical_pars_fragment:Nf,envmap_vertex:Af,fog_vertex:Rf,fog_pars_vertex:Cf,fog_fragment:kf,fog_pars_fragment:Pf,gradientmap_pars_fragment:If,lightmap_pars_fragment:Df,lights_lambert_fragment:zf,lights_lambert_pars_fragment:Lf,lights_pars_begin:Uf,lights_toon_fragment:Ff,lights_toon_pars_fragment:Of,lights_phong_fragment:Bf,lights_phong_pars_fragment:Hf,lights_physical_fragment:Gf,lights_physical_pars_fragment:Vf,lights_fragment_begin:Wf,lights_fragment_maps:jf,lights_fragment_end:Xf,logdepthbuf_fragment:Zf,logdepthbuf_pars_fragment:qf,logdepthbuf_pars_vertex:Yf,logdepthbuf_vertex:Kf,map_fragment:Jf,map_pars_fragment:$f,map_particle_fragment:Qf,map_particle_pars_fragment:ep,metalnessmap_fragment:tp,metalnessmap_pars_fragment:np,morphinstance_vertex:ip,morphcolor_vertex:sp,morphnormal_vertex:rp,morphtarget_pars_vertex:ap,morphtarget_vertex:op,normal_fragment_begin:lp,normal_fragment_maps:hp,normal_pars_fragment:cp,normal_pars_vertex:dp,normal_vertex:up,normalmap_pars_fragment:fp,clearcoat_normal_fragment_begin:pp,clearcoat_normal_fragment_maps:mp,clearcoat_pars_fragment:gp,iridescence_pars_fragment:vp,opaque_fragment:_p,packing:yp,premultiplied_alpha_fragment:xp,project_vertex:bp,dithering_fragment:Sp,dithering_pars_fragment:Mp,roughnessmap_fragment:wp,roughnessmap_pars_fragment:Tp,shadowmap_pars_fragment:Ep,shadowmap_pars_vertex:Ap,shadowmap_vertex:Rp,shadowmask_pars_fragment:Cp,skinbase_vertex:kp,skinning_pars_vertex:Pp,skinning_vertex:Ip,skinnormal_vertex:Dp,specularmap_fragment:zp,specularmap_pars_fragment:Lp,tonemapping_fragment:Up,tonemapping_pars_fragment:Np,transmission_fragment:Fp,transmission_pars_fragment:Op,uv_pars_fragment:Bp,uv_pars_vertex:Hp,uv_vertex:Gp,worldpos_vertex:Vp,background_vert:Wp,background_frag:jp,backgroundCube_vert:Xp,backgroundCube_frag:Zp,cube_vert:qp,cube_frag:Yp,depth_vert:Kp,depth_frag:Jp,distanceRGBA_vert:$p,distanceRGBA_frag:Qp,equirect_vert:em,equirect_frag:tm,linedashed_vert:nm,linedashed_frag:im,meshbasic_vert:sm,meshbasic_frag:rm,meshlambert_vert:am,meshlambert_frag:om,meshmatcap_vert:lm,meshmatcap_frag:hm,meshnormal_vert:cm,meshnormal_frag:dm,meshphong_vert:um,meshphong_frag:fm,meshphysical_vert:pm,meshphysical_frag:mm,meshtoon_vert:gm,meshtoon_frag:vm,points_vert:_m,points_frag:ym,shadow_vert:xm,shadow_frag:bm,sprite_vert:Sm,sprite_frag:Mm},fe={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Ge(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Cn={basic:{uniforms:Dt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Dt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new qe(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Dt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Dt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Dt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new qe(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Dt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Dt([fe.points,fe.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Dt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Dt([fe.common,fe.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Dt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Dt([fe.sprite,fe.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Dt([fe.common,fe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Dt([fe.lights,fe.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Cn.physical={uniforms:Dt([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var qr={r:0,b:0,g:0},_i=new vn,wm=new ct;function Tm(e,t,n,i,s,r,a){let o=new qe(0),l=r===!0?0:1,h,c,d=null,u=0,m=null;function y(b){let T=b.isScene===!0?b.background:null;if(T&&T.isTexture)T=(b.backgroundBlurriness>0?n:t).get(T);return T}function v(b){let T=!1,I=y(b);if(I===null)p(o,l);else if(I&&I.isColor)p(I,1),T=!0;let A=e.xr.getEnvironmentBlendMode();if(A==="additive")i.buffers.color.setClear(0,0,0,1,a);else if(A==="alpha-blend")i.buffers.color.setClear(0,0,0,0,a);if(e.autoClear||T)i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function f(b,T){let I=y(T);if(I&&(I.isCubeTexture||I.mapping===_s)){if(c===void 0)c=new Ct(new ts(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:pi(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,P,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c);if(_i.copy(T.backgroundRotation),_i.x*=-1,_i.y*=-1,_i.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1)_i.y*=-1,_i.z*=-1;if(c.material.uniforms.envMap.value=I,c.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wm.makeRotationFromEuler(_i)),c.material.toneMapped=Ke.getTransfer(I.colorSpace)!==dt,d!==I||u!==I.version||m!==e.toneMapping)c.material.needsUpdate=!0,d=I,u=I.version,m=e.toneMapping;c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)}else if(I&&I.isTexture){if(h===void 0)h=new Ct(new mi(2,2),new cn({name:"BackgroundMaterial",uniforms:pi(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h);if(h.material.uniforms.t2D.value=I,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.toneMapped=Ke.getTransfer(I.colorSpace)!==dt,I.matrixAutoUpdate===!0)I.updateMatrix();if(h.material.uniforms.uvTransform.value.copy(I.matrix),d!==I||u!==I.version||m!==e.toneMapping)h.material.needsUpdate=!0,d=I,u=I.version,m=e.toneMapping;h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)}}function p(b,T){b.getRGB(qr,ko(e)),i.buffers.color.setClear(qr.r,qr.g,qr.b,T,a)}function R(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(h!==void 0)h.geometry.dispose(),h.material.dispose(),h=void 0}return{getClearColor:function(){return o},setClearColor:function(b,T=1){o.set(b),l=T,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:v,addToRenderList:f,dispose:R}}function Em(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(x,E,O,V,N){let K=!1,W=d(V,O,E);if(r!==W)r=W,h(r.object);if(K=m(x,V,O,N),K)y(x,V,O,N);if(N!==null)t.update(N,e.ELEMENT_ARRAY_BUFFER);if(K||a){if(a=!1,T(x,E,O,V),N!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(N).buffer)}}function l(){return e.createVertexArray()}function h(x){return e.bindVertexArray(x)}function c(x){return e.deleteVertexArray(x)}function d(x,E,O){let V=O.wireframe===!0,N=i[x.id];if(N===void 0)N={},i[x.id]=N;let K=N[E.id];if(K===void 0)K={},N[E.id]=K;let W=K[V];if(W===void 0)W=u(l()),K[V]=W;return W}function u(x){let E=[],O=[],V=[];for(let N=0;N<n;N++)E[N]=0,O[N]=0,V[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:O,attributeDivisors:V,object:x,attributes:{},index:null}}function m(x,E,O,V){let N=r.attributes,K=E.attributes,W=0,Q=O.getAttributes();for(let C in Q)if(Q[C].location>=0){let Z=N[C],le=K[C];if(le===void 0){if(C==="instanceMatrix"&&x.instanceMatrix)le=x.instanceMatrix;if(C==="instanceColor"&&x.instanceColor)le=x.instanceColor}if(Z===void 0)return!0;if(Z.attribute!==le)return!0;if(le&&Z.data!==le.data)return!0;W++}if(r.attributesNum!==W)return!0;if(r.index!==V)return!0;return!1}function y(x,E,O,V){let N={},K=E.attributes,W=0,Q=O.getAttributes();for(let C in Q)if(Q[C].location>=0){let Z=K[C];if(Z===void 0){if(C==="instanceMatrix"&&x.instanceMatrix)Z=x.instanceMatrix;if(C==="instanceColor"&&x.instanceColor)Z=x.instanceColor}let le={};if(le.attribute=Z,Z&&Z.data)le.data=Z.data;N[C]=le,W++}r.attributes=N,r.attributesNum=W,r.index=V}function v(){let x=r.newAttributes;for(let E=0,O=x.length;E<O;E++)x[E]=0}function f(x){p(x,0)}function p(x,E){let O=r.newAttributes,V=r.enabledAttributes,N=r.attributeDivisors;if(O[x]=1,V[x]===0)e.enableVertexAttribArray(x),V[x]=1;if(N[x]!==E)e.vertexAttribDivisor(x,E),N[x]=E}function R(){let x=r.newAttributes,E=r.enabledAttributes;for(let O=0,V=E.length;O<V;O++)if(E[O]!==x[O])e.disableVertexAttribArray(O),E[O]=0}function b(x,E,O,V,N,K,W){if(W===!0)e.vertexAttribIPointer(x,E,O,N,K);else e.vertexAttribPointer(x,E,O,V,N,K)}function T(x,E,O,V){v();let N=V.attributes,K=O.getAttributes(),W=E.defaultAttributeValues;for(let Q in K){let C=K[Q];if(C.location>=0){let q=N[Q];if(q===void 0){if(Q==="instanceMatrix"&&x.instanceMatrix)q=x.instanceMatrix;if(Q==="instanceColor"&&x.instanceColor)q=x.instanceColor}if(q!==void 0){let Z=q.normalized,le=q.itemSize,ce=t.get(q);if(ce===void 0)continue;let{buffer:Be,type:pe,bytesPerElement:F}=ce,te=pe===e.INT||pe===e.UNSIGNED_INT||q.gpuType===Ba;if(q.isInterleavedBufferAttribute){let J=q.data,ue=J.stride,Ae=q.offset;if(J.isInstancedInterleavedBuffer){for(let Re=0;Re<C.locationSize;Re++)p(C.location+Re,J.meshPerAttribute);if(x.isInstancedMesh!==!0&&V._maxInstanceCount===void 0)V._maxInstanceCount=J.meshPerAttribute*J.count}else for(let Re=0;Re<C.locationSize;Re++)f(C.location+Re);e.bindBuffer(e.ARRAY_BUFFER,Be);for(let Re=0;Re<C.locationSize;Re++)b(C.location+Re,le/C.locationSize,pe,Z,ue*F,(Ae+le/C.locationSize*Re)*F,te)}else{if(q.isInstancedBufferAttribute){for(let J=0;J<C.locationSize;J++)p(C.location+J,q.meshPerAttribute);if(x.isInstancedMesh!==!0&&V._maxInstanceCount===void 0)V._maxInstanceCount=q.meshPerAttribute*q.count}else for(let J=0;J<C.locationSize;J++)f(C.location+J);e.bindBuffer(e.ARRAY_BUFFER,Be);for(let J=0;J<C.locationSize;J++)b(C.location+J,le/C.locationSize,pe,Z,le*F,le/C.locationSize*J*F,te)}}else if(W!==void 0){let Z=W[Q];if(Z!==void 0)switch(Z.length){case 2:e.vertexAttrib2fv(C.location,Z);break;case 3:e.vertexAttrib3fv(C.location,Z);break;case 4:e.vertexAttrib4fv(C.location,Z);break;default:e.vertexAttrib1fv(C.location,Z)}}}}R()}function I(){B();for(let x in i){let E=i[x];for(let O in E){let V=E[O];for(let N in V)c(V[N].object),delete V[N];delete E[O]}delete i[x]}}function A(x){if(i[x.id]===void 0)return;let E=i[x.id];for(let O in E){let V=E[O];for(let N in V)c(V[N].object),delete V[N];delete E[O]}delete i[x.id]}function P(x){for(let E in i){let O=i[E];if(O[x.id]===void 0)continue;let V=O[x.id];for(let N in V)c(V[N].object),delete V[N];delete O[x.id]}}function B(){if(S(),a=!0,r===s)return;r=s,h(r.object)}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:S,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:f,disableUnusedAttributes:R}}function Am(e,t,n){let i;function s(h){i=h}function r(h,c){e.drawArrays(i,h,c),n.update(c,i,1)}function a(h,c,d){if(d===0)return;e.drawArraysInstanced(i,h,c,d),n.update(c,i,d)}function o(h,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,d);let m=0;for(let y=0;y<d;y++)m+=c[y];n.update(m,i,1)}function l(h,c,d,u){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let y=0;y<h.length;y++)a(h[y],c[y],u[y]);else{m.multiDrawArraysInstancedWEBGL(i,h,0,c,0,u,0,d);let y=0;for(let v=0;v<d;v++)y+=c[v]*u[v];n.update(y,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Rm(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){if(P!==nn&&i.convert(P)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(P){let B=P===Ss&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(P!==ei&&i.convert(P)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==An&&!B)return!1;return!0}function l(P){if(P==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";P="mediump"}if(P==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let h=n.precision!==void 0?n.precision:"highp",c=l(h);if(c!==h)console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c;let d=n.logarithmicDepthBuffer===!0,u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),R=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),T=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),I=y>0,A=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:y,maxTextureSize:v,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:R,maxVaryings:b,maxFragmentUniforms:T,vertexTextures:I,maxSamples:A}}function Cm(e){let t=this,n=null,i=0,s=!1,r=!1,a=new gn,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||i!==0||s;return s=u,i=d.length,m},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=c(d,u,0)},this.setState=function(d,u,m){let{clippingPlanes:y,clipIntersection:v,clipShadows:f}=d,p=e.get(d);if(!s||y===null||y.length===0||r&&!f)if(r)c(null);else h();else{let R=r?0:i,b=R*4,T=p.clippingState||null;l.value=T,T=c(y,u,b,m);for(let I=0;I!==b;++I)T[I]=n[I];p.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=R}};function h(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function c(d,u,m,y){let v=d!==null?d.length:0,f=null;if(v!==0){if(f=l.value,y!==!0||f===null){let p=m+v*4,R=u.matrixWorldInverse;if(o.getNormalMatrix(R),f===null||f.length<p)f=new Float32Array(p);for(let b=0,T=m;b!==v;++b,T+=4)a.copy(d[b]).applyMatrix4(R,o),a.normal.toArray(f,T),f[T+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,f}}function km(e){let t=new WeakMap;function n(a,o){if(o===Zi)a.mapping=Xi;else if(o===Tr)a.mapping=di;return a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Zi||o===Tr)if(t.has(a)){let l=t.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new Io(l.height);return h.fromEquirectangularTexture(e,a),t.set(a,h),a.addEventListener("dispose",s),n(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);if(l!==void 0)t.delete(o),l.dispose()}function r(){t=new WeakMap}return{get:i,dispose:r}}var ss=4,ac=[0.125,0.215,0.35,0.446,0.526,0.582],bi=20,Ko=new jo,oc=new qe,Jo=null,$o=0,Qo=0,el=!1,xi=(1+Math.sqrt(5))/2,is=1/xi,lc=[new L(-xi,is,0),new L(xi,is,0),new L(-is,0,xi),new L(is,0,xi),new L(0,xi,-is),new L(0,xi,is),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Pm=new L;class Ls{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=Pm}=s;Jo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),Qo=this._renderer.getActiveMipmapLevel(),el=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let o=this._allocateTargets();if(o.depthBuffer=!0,this._sceneToCubeUV(e,n,i,o,a),t>0)this._blur(o,0,0,t);return this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=dc(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=cc(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Jo,$o,Qo),this._renderer.xr.enabled=el,e.scissorTest=!1,Yr(e,0,0,e.width,e.height)}_fromTexture(e,t){if(e.mapping===Xi||e.mapping===di)this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);Jo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),Qo=this._renderer.getActiveMipmapLevel(),el=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:En,minFilter:En,generateMipmaps:!1,type:Ss,format:nn,colorSpace:ws,depthBuffer:!1},i=hc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=hc(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Im(s)),this._blurMaterial=Dm(s,e,t)}return i}_compileMaterial(e){let t=new Ct(this._lodPlanes[0],e);this._renderer.compile(t,Ko)}_sceneToCubeUV(e,t,n,i,s){let o=new Bt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,{autoClear:d,toneMapping:u}=c;if(c.getClearColor(oc),c.toneMapping=_n,c.autoClear=!1,c.state.buffers.depth.getReversed())c.setRenderTarget(i),c.clearDepth(),c.setRenderTarget(null);let y=new es({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),v=new Ct(new ts,y),f=!1,p=e.background;if(p){if(p.isColor)y.color.copy(p),e.background=null,f=!0}else y.color.copy(oc),f=!0;for(let R=0;R<6;R++){let b=R%3;if(b===0)o.up.set(0,l[R],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x+h[R],s.y,s.z);else if(b===1)o.up.set(0,0,l[R]),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y+h[R],s.z);else o.up.set(0,l[R],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y,s.z+h[R]);let T=this._cubeSize;if(Yr(i,b*T,R>2?T:0,T,T),c.setRenderTarget(i),f)c.render(v,o);c.render(e,o)}v.geometry.dispose(),v.material.dispose(),c.toneMapping=u,c.autoClear=d,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Xi||e.mapping===di;if(i){if(this._cubemapMaterial===null)this._cubemapMaterial=dc();this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=cc();let s=i?this._cubemapMaterial:this._equirectMaterial,r=new Ct(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let o=this._cubeSize;Yr(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(r,Ko)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=lc[(i-s-1)%lc.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,r,a){let o=this._renderer,l=this._blurMaterial;if(r!=="latitudinal"&&r!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let h=3,c=new Ct(this._lodPlanes[i],l),d=l.uniforms,u=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*bi-1),y=s/m,v=isFinite(s)?1+Math.floor(h*y):bi;if(v>bi)console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${bi}`);let f=[],p=0;for(let A=0;A<bi;++A){let P=A/y,B=Math.exp(-P*P/2);if(f.push(B),A===0)p+=B;else if(A<v)p+=2*B}for(let A=0;A<f.length;A++)f[A]=f[A]/p;if(d.envMap.value=e.texture,d.samples.value=v,d.weights.value=f,d.latitudinal.value=r==="latitudinal",a)d.poleAxis.value=a;let{_lodMax:R}=this;d.dTheta.value=m,d.mipInt.value=R-n;let b=this._sizeLods[i],T=3*b*(i>R-ss?i-R+ss:0),I=4*(this._cubeSize-b);Yr(t,T,I,3*b,2*b),o.setRenderTarget(t),o.render(c,Ko)}}function Im(e){let t=[],n=[],i=[],s=e,r=e-ss+1+ac.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);n.push(o);let l=1/o;if(a>e-ss)l=ac[a-e+ss-1];else if(a===0)l=0;i.push(l);let h=1/(o-2),c=-h,d=1+h,u=[c,c,d,c,d,d,c,c,d,d,c,d],m=6,y=6,v=3,f=2,p=1,R=new Float32Array(v*y*m),b=new Float32Array(f*y*m),T=new Float32Array(p*y*m);for(let A=0;A<m;A++){let P=A%3*2/3-1,B=A>2?0:-1,S=[P,B,0,P+0.6666666666666666,B,0,P+0.6666666666666666,B+1,0,P,B,0,P+0.6666666666666666,B+1,0,P,B+1,0];R.set(S,v*y*A),b.set(u,f*y*A);let x=[A,A,A,A,A,A];T.set(x,p*y*A)}let I=new hn;if(I.setAttribute("position",new xt(R,v)),I.setAttribute("uv",new xt(b,f)),I.setAttribute("faceIndex",new xt(T,p)),t.push(I),s>ss)s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function hc(e,t,n){let i=new Bn(e,t,n);return i.texture.mapping=_s,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Yr(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function Dm(e,t,n){let i=new Float32Array(bi),s=new L(0,1,0);return new cn({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:il(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function cc(){return new cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:il(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function dc(){return new cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function il(){return`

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
	`}function zm(e){let t=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,h=l===Zi||l===Tr,c=l===Xi||l===di;if(h||c){let d=t.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u){if(n===null)n=new Ls(e);return d=h?n.fromEquirectangular(o,d):n.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture}else if(d!==void 0)return d.texture;else{let m=o.image;if(h&&m&&m.height>0||c&&m&&s(m)){if(n===null)n=new Ls(e);return d=h?n.fromEquirectangular(o):n.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let l=0,h=6;for(let c=0;c<h;c++)if(o[c]!==void 0)l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=t.get(l);if(h!==void 0)t.delete(l),h.dispose()}function a(){if(t=new WeakMap,n!==null)n.dispose(),n=null}return{get:i,dispose:a}}function Lm(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Vi("THREE.WebGLRenderer: "+i+" extension not supported.");return s}}}function Um(e,t,n,i){let s={},r=new WeakMap;function a(d){let u=d.target;if(u.index!==null)t.remove(u.index);for(let y in u.attributes)t.remove(u.attributes[y]);u.removeEventListener("dispose",a),delete s[u.id];let m=r.get(u);if(m)t.remove(m),r.delete(u);if(i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0)delete u._maxInstanceCount;n.memory.geometries--}function o(d,u){if(s[u.id]===!0)return u;return u.addEventListener("dispose",a),s[u.id]=!0,n.memory.geometries++,u}function l(d){let u=d.attributes;for(let m in u)t.update(u[m],e.ARRAY_BUFFER)}function h(d){let u=[],m=d.index,y=d.attributes.position,v=0;if(m!==null){let R=m.array;v=m.version;for(let b=0,T=R.length;b<T;b+=3){let I=R[b+0],A=R[b+1],P=R[b+2];u.push(I,A,A,P,P,I)}}else if(y!==void 0){let R=y.array;v=y.version;for(let b=0,T=R.length/3-1;b<T;b+=3){let I=b+0,A=b+1,P=b+2;u.push(I,A,A,P,P,I)}}else return;let f=new((Ao(u))?Lr:zr)(u,1);f.version=v;let p=r.get(d);if(p)t.remove(p);r.set(d,f)}function c(d){let u=r.get(d);if(u){let m=d.index;if(m!==null){if(u.version<m.version)h(d)}}else h(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:c}}function Nm(e,t,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,m){e.drawElements(i,m,r,u*a),n.update(m,i,1)}function h(u,m,y){if(y===0)return;e.drawElementsInstanced(i,m,r,u*a,y),n.update(m,i,y)}function c(u,m,y){if(y===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,u,0,y);let f=0;for(let p=0;p<y;p++)f+=m[p];n.update(f,i,1)}function d(u,m,y,v){if(y===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<u.length;p++)h(u[p]/a,m[p],v[p]);else{f.multiDrawElementsInstancedWEBGL(i,m,0,r,u,0,v,0,y);let p=0;for(let R=0;R<y;R++)p+=m[R]*v[R];n.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function Fm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Om(e,t,n){let i=new WeakMap,s=new yt;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,u=i.get(o);if(u===void 0||u.count!==d){let S=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",S)};if(u!==void 0)u.texture.dispose();let m=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],R=o.morphAttributes.color||[],b=0;if(m===!0)b=1;if(y===!0)b=2;if(v===!0)b=3;let T=o.attributes.position.count*b,I=1;if(T>t.maxTextureSize)I=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize;let A=new Float32Array(T*I*4*d),P=new Dr(A,T,I,d);P.type=An,P.needsUpdate=!0;let B=b*4;for(let x=0;x<d;x++){let E=f[x],O=p[x],V=R[x],N=T*I*4*x;for(let K=0;K<E.count;K++){let W=K*B;if(m===!0)s.fromBufferAttribute(E,K),A[N+W+0]=s.x,A[N+W+1]=s.y,A[N+W+2]=s.z,A[N+W+3]=0;if(y===!0)s.fromBufferAttribute(O,K),A[N+W+4]=s.x,A[N+W+5]=s.y,A[N+W+6]=s.z,A[N+W+7]=0;if(v===!0)s.fromBufferAttribute(V,K),A[N+W+8]=s.x,A[N+W+9]=s.y,A[N+W+10]=s.z,A[N+W+11]=V.itemSize===4?s.w:1}}u={count:d,texture:P,size:new Ge(T,I)},i.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let m=0;for(let v=0;v<h.length;v++)m+=h[v];let y=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",y),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function Bm(e,t,n,i){let s=new WeakMap;function r(l){let h=i.render.frame,c=l.geometry,d=t.get(l,c);if(s.get(d)!==h)t.update(d),s.set(d,h);if(l.isInstancedMesh){if(l.hasEventListener("dispose",o)===!1)l.addEventListener("dispose",o);if(s.get(l)!==h){if(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null)n.update(l.instanceColor,e.ARRAY_BUFFER);s.set(l,h)}}if(l.isSkinnedMesh){let u=l.skeleton;if(s.get(u)!==h)u.update(),s.set(u,h)}return d}function a(){s=new WeakMap}function o(l){let h=l.target;if(h.removeEventListener("dispose",o),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:r,dispose:a}}var kc=new Rt,uc=new Br(1,1),Pc=new Dr,Ic=new Es,Dc=new Nr,fc=[],pc=[],mc=new Float32Array(16),gc=new Float32Array(9),vc=new Float32Array(4);function rs(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=fc[s];if(r===void 0)r=new Float32Array(s),fc[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function St(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Mt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Jr(e,t){let n=pc[t];if(n===void 0)n=new Int32Array(t),pc[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Hm(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function Gm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(St(n,t))return;e.uniform2fv(this.addr,t),Mt(n,t)}}function Vm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(St(n,t))return;e.uniform3fv(this.addr,t),Mt(n,t)}}function Wm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(St(n,t))return;e.uniform4fv(this.addr,t),Mt(n,t)}}function jm(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(St(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Mt(n,t)}else{if(St(n,i))return;vc.set(i),e.uniformMatrix2fv(this.addr,!1,vc),Mt(n,i)}}function Xm(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(St(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Mt(n,t)}else{if(St(n,i))return;gc.set(i),e.uniformMatrix3fv(this.addr,!1,gc),Mt(n,i)}}function Zm(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(St(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Mt(n,t)}else{if(St(n,i))return;mc.set(i),e.uniformMatrix4fv(this.addr,!1,mc),Mt(n,i)}}function qm(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function Ym(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(St(n,t))return;e.uniform2iv(this.addr,t),Mt(n,t)}}function Km(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(St(n,t))return;e.uniform3iv(this.addr,t),Mt(n,t)}}function Jm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(St(n,t))return;e.uniform4iv(this.addr,t),Mt(n,t)}}function $m(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function Qm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(St(n,t))return;e.uniform2uiv(this.addr,t),Mt(n,t)}}function eg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(St(n,t))return;e.uniform3uiv(this.addr,t),Mt(n,t)}}function tg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(St(n,t))return;e.uniform4uiv(this.addr,t),Mt(n,t)}}function ng(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)uc.compareFunction=So,r=uc;else r=kc;n.setTexture2D(t||r,s)}function ig(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Ic,s)}function sg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTextureCube(t||Dc,s)}function rg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||Pc,s)}function ag(e){switch(e){case 5126:return Hm;case 35664:return Gm;case 35665:return Vm;case 35666:return Wm;case 35674:return jm;case 35675:return Xm;case 35676:return Zm;case 5124:case 35670:return qm;case 35667:case 35671:return Ym;case 35668:case 35672:return Km;case 35669:case 35673:return Jm;case 5125:return $m;case 36294:return Qm;case 36295:return eg;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return ng;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return rg}}function og(e,t){e.uniform1fv(this.addr,t)}function lg(e,t){let n=rs(t,this.size,2);e.uniform2fv(this.addr,n)}function hg(e,t){let n=rs(t,this.size,3);e.uniform3fv(this.addr,n)}function cg(e,t){let n=rs(t,this.size,4);e.uniform4fv(this.addr,n)}function dg(e,t){let n=rs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ug(e,t){let n=rs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function fg(e,t){let n=rs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function pg(e,t){e.uniform1iv(this.addr,t)}function mg(e,t){e.uniform2iv(this.addr,t)}function gg(e,t){e.uniform3iv(this.addr,t)}function vg(e,t){e.uniform4iv(this.addr,t)}function _g(e,t){e.uniform1uiv(this.addr,t)}function yg(e,t){e.uniform2uiv(this.addr,t)}function xg(e,t){e.uniform3uiv(this.addr,t)}function bg(e,t){e.uniform4uiv(this.addr,t)}function Sg(e,t,n){let i=this.cache,s=t.length,r=Jr(n,s);if(!St(i,r))e.uniform1iv(this.addr,r),Mt(i,r);for(let a=0;a!==s;++a)n.setTexture2D(t[a]||kc,r[a])}function Mg(e,t,n){let i=this.cache,s=t.length,r=Jr(n,s);if(!St(i,r))e.uniform1iv(this.addr,r),Mt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Ic,r[a])}function wg(e,t,n){let i=this.cache,s=t.length,r=Jr(n,s);if(!St(i,r))e.uniform1iv(this.addr,r),Mt(i,r);for(let a=0;a!==s;++a)n.setTextureCube(t[a]||Dc,r[a])}function Tg(e,t,n){let i=this.cache,s=t.length,r=Jr(n,s);if(!St(i,r))e.uniform1iv(this.addr,r),Mt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||Pc,r[a])}function Eg(e){switch(e){case 5126:return og;case 35664:return lg;case 35665:return hg;case 35666:return cg;case 35674:return dg;case 35675:return ug;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return vg;case 5125:return _g;case 36294:return yg;case 36295:return xg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return Mg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Tg}}class zc{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ag(t.type)}}class Lc{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Eg(t.type)}}class Uc{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var tl=/(\w+)(\])?(\[|\.)?/g;function _c(e,t){e.seq.push(t),e.map[t.id]=t}function Ag(e,t,n){let i=e.name,s=i.length;tl.lastIndex=0;while(!0){let r=tl.exec(i),a=tl.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l)o=o|0;if(h===void 0||h==="["&&a+2===s){_c(n,h===void 0?new zc(o,e,t):new Lc(o,e,t));break}else{let d=n.map[o];if(d===void 0)d=new Uc(o),_c(n,d);n=d}}}class zs{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);Ag(s,r,this)}}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function yc(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Rg=37297,Cg=0;function kg(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var xc=new Ve;function Pg(e){Ke._getMatrix(xc,Ke.workingColorSpace,e);let t=`mat3( ${xc.elements.map((n)=>n.toFixed(4))} )`;switch(Ke.getTransfer(e)){case bo:return[t,"LinearTransferOETF"];case dt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function bc(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+kg(e.getShaderSource(t),o)}else return r}function Ig(e,t){let n=Pg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function Dg(e,t){let n;switch(t){case Eh:n="Linear";break;case Ah:n="Reinhard";break;case Rh:n="Cineon";break;case Ch:n="ACESFilmic";break;case Ph:n="AgX";break;case Ih:n="Neutral";break;case kh:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Kr=new L;function zg(){Ke.getLuminanceCoefficients(Kr);let e=Kr.x.toFixed(4),t=Kr.y.toFixed(4),n=Kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Lg(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ds).join(`
`)}function Ug(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function Ng(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ds(e){return e!==""}function Sc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Fg=/^[ \t]*#include +<([\w\d./]+)>/gm;function nl(e){return e.replace(Fg,Bg)}var Og=new Map;function Bg(e,t){let n=We[t];if(n===void 0){let i=Og.get(t);if(i!==void 0)n=We[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw Error("Can not resolve #include <"+t+">")}return nl(n)}var Hg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wc(e){return e.replace(Hg,Gg)}function Gg(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tc(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}function Vg(e){let t="SHADOWMAP_TYPE_BASIC";if(e.shadowMapType===Ua)t="SHADOWMAP_TYPE_PCF";else if(e.shadowMapType===rh)t="SHADOWMAP_TYPE_PCF_SOFT";else if(e.shadowMapType===Tn)t="SHADOWMAP_TYPE_VSM";return t}function Wg(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Xi:case di:t="ENVMAP_TYPE_CUBE";break;case _s:t="ENVMAP_TYPE_CUBE_UV";break}return t}function jg(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case di:t="ENVMAP_MODE_REFRACTION";break}return t}function Xg(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Mh:t="ENVMAP_BLENDING_MULTIPLY";break;case wh:t="ENVMAP_BLENDING_MIX";break;case Th:t="ENVMAP_BLENDING_ADD";break}return t}function Zg(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function qg(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=Vg(n),h=Wg(n),c=jg(n),d=Xg(n),u=Zg(n),m=Lg(n),y=Ug(r),v=s.createProgram(),f,p,R=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(Ds).join(`
`),f.length>0)f+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(Ds).join(`
`),p.length>0)p+=`
`}else f=[Tc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Ds).join(`
`),p=[Tc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==_n?"#define TONE_MAPPING":"",n.toneMapping!==_n?We.tonemapping_pars_fragment:"",n.toneMapping!==_n?Dg("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,Ig("linearToOutputTexel",n.outputColorSpace),zg(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ds).join(`
`);if(a=nl(a),a=Sc(a,n),a=Mc(a,n),o=nl(o),o=Sc(o,n),o=Mc(o,n),a=wc(a),o=wc(o),n.isRawShaderMaterial!==!0)R=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,p=["#define varying in",n.glslVersion===Mo?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Mo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let b=R+f+a,T=R+p+o,I=yc(s,s.VERTEX_SHADER,b),A=yc(s,s.FRAGMENT_SHADER,T);if(s.attachShader(v,I),s.attachShader(v,A),n.index0AttributeName!==void 0)s.bindAttribLocation(v,0,n.index0AttributeName);else if(n.morphTargets===!0)s.bindAttribLocation(v,0,"position");s.linkProgram(v);function P(E){if(e.debug.checkShaderErrors){let O=s.getProgramInfoLog(v)||"",V=s.getShaderInfoLog(I)||"",N=s.getShaderInfoLog(A)||"",K=O.trim(),W=V.trim(),Q=N.trim(),C=!0,q=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(C=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,v,I,A);else{let Z=bc(s,I,"vertex"),le=bc(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+K+`
`+Z+`
`+le)}else if(K!=="")console.warn("THREE.WebGLProgram: Program Info Log:",K);else if(W===""||Q==="")q=!1;if(q)E.diagnostics={runnable:C,programLog:K,vertexShader:{log:W,prefix:f},fragmentShader:{log:Q,prefix:p}}}s.deleteShader(I),s.deleteShader(A),B=new zs(s,v),S=Ng(s,v)}let B;this.getUniforms=function(){if(B===void 0)P(this);return B};let S;this.getAttributes=function(){if(S===void 0)P(this);return S};let x=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(x===!1)x=s.getProgramParameter(v,Rg);return x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Cg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=A,this}var Yg=0;class Nc{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let{vertexShader:t,fragmentShader:n}=e,i=this._getShaderStage(t),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);if(r.has(i)===!1)r.add(i),i.usedTimes++;if(r.has(s)===!1)r.add(s),s.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Fc(e),t.set(e,n);return n}}class Fc{constructor(e){this.id=Yg++,this.code=e,this.usedTimes=0}}function Kg(e,t,n,i,s,r,a){let o=new Rs,l=new Nc,h=new Set,c=[],{logarithmicDepthBuffer:d,vertexTextures:u,precision:m}=s,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){if(h.add(S),S===0)return"uv";return`uv${S}`}function f(S,x,E,O,V){let N=O.fog,K=V.geometry,W=S.isMeshStandardMaterial?O.environment:null,Q=(S.isMeshStandardMaterial?n:t).get(S.envMap||W),C=!!Q&&Q.mapping===_s?Q.image.height:null,q=y[S.type];if(S.precision!==null){if(m=s.getMaxPrecision(S.precision),m!==S.precision)console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead.")}let Z=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,le=Z!==void 0?Z.length:0,ce=0;if(K.morphAttributes.position!==void 0)ce=1;if(K.morphAttributes.normal!==void 0)ce=2;if(K.morphAttributes.color!==void 0)ce=3;let Be,pe,F,te;if(q){let rt=Cn[q];Be=rt.vertexShader,pe=rt.fragmentShader}else Be=S.vertexShader,pe=S.fragmentShader,l.update(S),F=l.getVertexShaderID(S),te=l.getFragmentShaderID(S);let J=e.getRenderTarget(),ue=e.state.buffers.depth.getReversed(),Ae=V.isInstancedMesh===!0,Re=V.isBatchedMesh===!0,ae=!!S.map,w=!!S.matcap,Se=!!Q,Pe=!!S.aoMap,De=!!S.lightMap,me=!!S.bumpMap,tt=!!S.normalMap,j=!!S.displacementMap,ne=!!S.emissiveMap,ze=!!S.metalnessMap,je=!!S.roughnessMap,Qe=S.anisotropy>0,M=S.clearcoat>0,g=S.dispersion>0,U=S.iridescence>0,Y=S.sheen>0,ie=S.transmission>0,X=Qe&&!!S.anisotropyMap,xe=M&&!!S.clearcoatMap,he=M&&!!S.clearcoatNormalMap,Ee=M&&!!S.clearcoatRoughnessMap,Fe=U&&!!S.iridescenceMap,oe=U&&!!S.iridescenceThicknessMap,_e=Y&&!!S.sheenColorMap,Ce=Y&&!!S.sheenRoughnessMap,ke=!!S.specularMap,ye=!!S.specularColorMap,Xe=!!S.specularIntensityMap,k=ie&&!!S.transmissionMap,ge=ie&&!!S.thicknessMap,de=!!S.gradientMap,Me=!!S.alphaMap,se=S.alphaTest>0,ee=!!S.alphaHash,Te=!!S.extensions,He=_n;if(S.toneMapped){if(J===null||J.isXRRenderTarget===!0)He=e.toneMapping}let lt={shaderID:q,shaderType:S.type,shaderName:S.name,vertexShader:Be,fragmentShader:pe,defines:S.defines,customVertexShaderID:F,customFragmentShaderID:te,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:Re,batchingColor:Re&&V._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&V.instanceColor!==null,instancingMorph:Ae&&V.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:J===null?e.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ws,alphaToCoverage:!!S.alphaToCoverage,map:ae,matcap:w,envMap:Se,envMapMode:Se&&Q.mapping,envMapCubeUVHeight:C,aoMap:Pe,lightMap:De,bumpMap:me,normalMap:tt,displacementMap:u&&j,emissiveMap:ne,normalMapObjectSpace:tt&&S.normalMapType===Xh,normalMapTangentSpace:tt&&S.normalMapType===jh,metalnessMap:ze,roughnessMap:je,anisotropy:Qe,anisotropyMap:X,clearcoat:M,clearcoatMap:xe,clearcoatNormalMap:he,clearcoatRoughnessMap:Ee,dispersion:g,iridescence:U,iridescenceMap:Fe,iridescenceThicknessMap:oe,sheen:Y,sheenColorMap:_e,sheenRoughnessMap:Ce,specularMap:ke,specularColorMap:ye,specularIntensityMap:Xe,transmission:ie,transmissionMap:k,thicknessMap:ge,gradientMap:de,opaque:S.transparent===!1&&S.blending===gs&&S.alphaToCoverage===!1,alphaMap:Me,alphaTest:se,alphaHash:ee,combine:S.combine,mapUv:ae&&v(S.map.channel),aoMapUv:Pe&&v(S.aoMap.channel),lightMapUv:De&&v(S.lightMap.channel),bumpMapUv:me&&v(S.bumpMap.channel),normalMapUv:tt&&v(S.normalMap.channel),displacementMapUv:j&&v(S.displacementMap.channel),emissiveMapUv:ne&&v(S.emissiveMap.channel),metalnessMapUv:ze&&v(S.metalnessMap.channel),roughnessMapUv:je&&v(S.roughnessMap.channel),anisotropyMapUv:X&&v(S.anisotropyMap.channel),clearcoatMapUv:xe&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:he&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&v(S.sheenRoughnessMap.channel),specularMapUv:ke&&v(S.specularMap.channel),specularColorMapUv:ye&&v(S.specularColorMap.channel),specularIntensityMapUv:Xe&&v(S.specularIntensityMap.channel),transmissionMapUv:k&&v(S.transmissionMap.channel),thicknessMapUv:ge&&v(S.thicknessMap.channel),alphaMapUv:Me&&v(S.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(tt||Qe),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!K.attributes.uv&&(ae||Me),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ue,skinning:V.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:ce,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:e.shadowMap.enabled&&E.length>0,shadowMapType:e.shadowMap.type,toneMapping:He,decodeVideoTexture:ae&&S.map.isVideoTexture===!0&&Ke.getTransfer(S.map.colorSpace)===dt,decodeVideoTextureEmissive:ne&&S.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(S.emissiveMap.colorSpace)===dt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Xt,flipSided:S.side===tn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Te&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&S.extensions.multiDraw===!0||Re)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return lt.vertexUv1s=h.has(1),lt.vertexUv2s=h.has(2),lt.vertexUv3s=h.has(3),h.clear(),lt}function p(S){let x=[];if(S.shaderID)x.push(S.shaderID);else x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID);if(S.defines!==void 0)for(let E in S.defines)x.push(E),x.push(S.defines[E]);if(S.isRawShaderMaterial===!1)R(x,S),b(x,S),x.push(e.outputColorSpace);return x.push(S.customProgramCacheKey),x.join()}function R(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function b(S,x){if(o.disableAll(),x.supportsVertexTextures)o.enable(0);if(x.instancing)o.enable(1);if(x.instancingColor)o.enable(2);if(x.instancingMorph)o.enable(3);if(x.matcap)o.enable(4);if(x.envMap)o.enable(5);if(x.normalMapObjectSpace)o.enable(6);if(x.normalMapTangentSpace)o.enable(7);if(x.clearcoat)o.enable(8);if(x.iridescence)o.enable(9);if(x.alphaTest)o.enable(10);if(x.vertexColors)o.enable(11);if(x.vertexAlphas)o.enable(12);if(x.vertexUv1s)o.enable(13);if(x.vertexUv2s)o.enable(14);if(x.vertexUv3s)o.enable(15);if(x.vertexTangents)o.enable(16);if(x.anisotropy)o.enable(17);if(x.alphaHash)o.enable(18);if(x.batching)o.enable(19);if(x.dispersion)o.enable(20);if(x.batchingColor)o.enable(21);if(x.gradientMap)o.enable(22);if(S.push(o.mask),o.disableAll(),x.fog)o.enable(0);if(x.useFog)o.enable(1);if(x.flatShading)o.enable(2);if(x.logarithmicDepthBuffer)o.enable(3);if(x.reversedDepthBuffer)o.enable(4);if(x.skinning)o.enable(5);if(x.morphTargets)o.enable(6);if(x.morphNormals)o.enable(7);if(x.morphColors)o.enable(8);if(x.premultipliedAlpha)o.enable(9);if(x.shadowMapEnabled)o.enable(10);if(x.doubleSided)o.enable(11);if(x.flipSided)o.enable(12);if(x.useDepthPacking)o.enable(13);if(x.dithering)o.enable(14);if(x.transmission)o.enable(15);if(x.sheen)o.enable(16);if(x.opaque)o.enable(17);if(x.pointsUvs)o.enable(18);if(x.decodeVideoTexture)o.enable(19);if(x.decodeVideoTextureEmissive)o.enable(20);if(x.alphaToCoverage)o.enable(21);S.push(o.mask)}function T(S){let x=y[S.type],E;if(x){let O=Cn[x];E=ic.clone(O.uniforms)}else E=S.uniforms;return E}function I(S,x){let E;for(let O=0,V=c.length;O<V;O++){let N=c[O];if(N.cacheKey===x){E=N,++E.usedTimes;break}}if(E===void 0)E=new qg(e,x,S,r),c.push(E);return E}function A(S){if(--S.usedTimes===0){let x=c.indexOf(S);c[x]=c[c.length-1],c.pop(),S.destroy()}}function P(S){l.remove(S)}function B(){l.dispose()}return{getParameters:f,getProgramCacheKey:p,getUniforms:T,acquireProgram:I,releaseProgram:A,releaseShaderCache:P,programs:c,dispose:B}}function Jg(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function $g(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Ec(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function Ac(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(d,u,m,y,v,f){let p=e[t];if(p===void 0)p={id:d.id,object:d,geometry:u,material:m,groupOrder:y,renderOrder:d.renderOrder,z:v,group:f},e[t]=p;else p.id=d.id,p.object=d,p.geometry=u,p.material=m,p.groupOrder=y,p.renderOrder=d.renderOrder,p.z=v,p.group=f;return t++,p}function o(d,u,m,y,v,f){let p=a(d,u,m,y,v,f);if(m.transmission>0)i.push(p);else if(m.transparent===!0)s.push(p);else n.push(p)}function l(d,u,m,y,v,f){let p=a(d,u,m,y,v,f);if(m.transmission>0)i.unshift(p);else if(m.transparent===!0)s.unshift(p);else n.unshift(p)}function h(d,u){if(n.length>1)n.sort(d||$g);if(i.length>1)i.sort(u||Ec);if(s.length>1)s.sort(u||Ec)}function c(){for(let d=t,u=e.length;d<u;d++){let m=e[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:c,sort:h}}function Qg(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new Ac,e.set(i,[a]);else if(s>=r.length)a=new Ac,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function ev(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new L,color:new qe};break;case"SpotLight":n={position:new L,direction:new L,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new L,color:new qe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new L,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":n={color:new qe,position:new L,halfWidth:new L,halfHeight:new L};break}return e[t.id]=n,n}}}function tv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var nv=0;function iv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function sv(e){let t=new ev,n=tv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new L);let s=new L,r=new ct,a=new ct;function o(h){let c=0,d=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let m=0,y=0,v=0,f=0,p=0,R=0,b=0,T=0,I=0,A=0,P=0;h.sort(iv);for(let S=0,x=h.length;S<x;S++){let E=h[S],{color:O,intensity:V,distance:N}=E,K=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)c+=O.r*V,d+=O.g*V,u+=O.b*V;else if(E.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(E.sh.coefficients[W],V);P++}else if(E.isDirectionalLight){let W=t.get(E);if(W.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let Q=E.shadow,C=n.get(E);C.shadowIntensity=Q.intensity,C.shadowBias=Q.bias,C.shadowNormalBias=Q.normalBias,C.shadowRadius=Q.radius,C.shadowMapSize=Q.mapSize,i.directionalShadow[m]=C,i.directionalShadowMap[m]=K,i.directionalShadowMatrix[m]=E.shadow.matrix,R++}i.directional[m]=W,m++}else if(E.isSpotLight){let W=t.get(E);W.position.setFromMatrixPosition(E.matrixWorld),W.color.copy(O).multiplyScalar(V),W.distance=N,W.coneCos=Math.cos(E.angle),W.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),W.decay=E.decay,i.spot[v]=W;let Q=E.shadow;if(E.map){if(i.spotLightMap[I]=E.map,I++,Q.updateMatrices(E),E.castShadow)A++}if(i.spotLightMatrix[v]=Q.matrix,E.castShadow){let C=n.get(E);C.shadowIntensity=Q.intensity,C.shadowBias=Q.bias,C.shadowNormalBias=Q.normalBias,C.shadowRadius=Q.radius,C.shadowMapSize=Q.mapSize,i.spotShadow[v]=C,i.spotShadowMap[v]=K,T++}v++}else if(E.isRectAreaLight){let W=t.get(E);W.color.copy(O).multiplyScalar(V),W.halfWidth.set(E.width*0.5,0,0),W.halfHeight.set(0,E.height*0.5,0),i.rectArea[f]=W,f++}else if(E.isPointLight){let W=t.get(E);if(W.color.copy(E.color).multiplyScalar(E.intensity),W.distance=E.distance,W.decay=E.decay,E.castShadow){let Q=E.shadow,C=n.get(E);C.shadowIntensity=Q.intensity,C.shadowBias=Q.bias,C.shadowNormalBias=Q.normalBias,C.shadowRadius=Q.radius,C.shadowMapSize=Q.mapSize,C.shadowCameraNear=Q.camera.near,C.shadowCameraFar=Q.camera.far,i.pointShadow[y]=C,i.pointShadowMap[y]=K,i.pointShadowMatrix[y]=E.shadow.matrix,b++}i.point[y]=W,y++}else if(E.isHemisphereLight){let W=t.get(E);W.skyColor.copy(E.color).multiplyScalar(V),W.groundColor.copy(E.groundColor).multiplyScalar(V),i.hemi[p]=W,p++}}if(f>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2;else i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2;i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=u;let B=i.hash;if(B.directionalLength!==m||B.pointLength!==y||B.spotLength!==v||B.rectAreaLength!==f||B.hemiLength!==p||B.numDirectionalShadows!==R||B.numPointShadows!==b||B.numSpotShadows!==T||B.numSpotMaps!==I||B.numLightProbes!==P)i.directional.length=m,i.spot.length=v,i.rectArea.length=f,i.point.length=y,i.hemi.length=p,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=R,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=T+I-A,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=P,B.directionalLength=m,B.pointLength=y,B.spotLength=v,B.rectAreaLength=f,B.hemiLength=p,B.numDirectionalShadows=R,B.numPointShadows=b,B.numSpotShadows=T,B.numSpotMaps=I,B.numLightProbes=P,i.version=nv++}function l(h,c){let d=0,u=0,m=0,y=0,v=0,f=c.matrixWorldInverse;for(let p=0,R=h.length;p<R;p++){let b=h[p];if(b.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),d++}else if(b.isSpotLight){let T=i.spot[m];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),m++}else if(b.isRectAreaLight){let T=i.rectArea[y];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(f),a.identity(),r.copy(b.matrixWorld),r.premultiply(f),a.extractRotation(r),T.halfWidth.set(b.width*0.5,0,0),T.halfHeight.set(0,b.height*0.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let T=i.point[u];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(f),u++}else if(b.isHemisphereLight){let T=i.hemi[v];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(f),v++}}}return{setup:o,setupView:l,state:i}}function Rc(e){let t=new sv(e),n=[],i=[];function s(c){h.camera=c,n.length=0,i.length=0}function r(c){n.push(c)}function a(c){i.push(c)}function o(){t.setup(n)}function l(c){t.setupView(n,c)}let h={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function rv(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new Rc(e),t.set(s,[o]);else if(r>=a.length)o=new Rc(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ov=`uniform sampler2D shadow_pass;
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
}`;function lv(e,t,n){let i=new Or,s=new Ge,r=new Ge,a=new yt,o=new Do({depthPacking:Wh}),l=new zo,h={},c=n.maxTextureSize,d={[$n]:tn,[tn]:$n,[Xt]:Xt},u=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:av,fragmentShader:ov}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let y=new hn;y.setAttribute("position",new xt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let v=new Ct(y,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ua;let p=this.type;this.render=function(A,P,B){if(f.enabled===!1)return;if(f.autoUpdate===!1&&f.needsUpdate===!1)return;if(A.length===0)return;let S=e.getRenderTarget(),x=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),O=e.state;if(O.setBlending(Qn),O.buffers.depth.getReversed()===!0)O.buffers.color.setClear(0,0,0,0);else O.buffers.color.setClear(1,1,1,1);O.buffers.depth.setTest(!0),O.setScissorTest(!1);let V=p!==Tn&&this.type===Tn,N=p===Tn&&this.type!==Tn;for(let K=0,W=A.length;K<W;K++){let Q=A[K],C=Q.shadow;if(C===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);let q=C.getFrameExtents();if(s.multiply(q),r.copy(C.mapSize),s.x>c||s.y>c){if(s.x>c)r.x=Math.floor(c/q.x),s.x=r.x*q.x,C.mapSize.x=r.x;if(s.y>c)r.y=Math.floor(c/q.y),s.y=r.y*q.y,C.mapSize.y=r.y}if(C.map===null||V===!0||N===!0){let le=this.type!==Tn?{minFilter:qi,magFilter:qi}:{};if(C.map!==null)C.map.dispose();C.map=new Bn(s.x,s.y,le),C.map.texture.name=Q.name+".shadowMap",C.camera.updateProjectionMatrix()}e.setRenderTarget(C.map),e.clear();let Z=C.getViewportCount();for(let le=0;le<Z;le++){let ce=C.getViewport(le);a.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),O.viewport(a),C.updateMatrices(Q,le),i=C.getFrustum(),T(P,B,C.camera,Q,this.type)}if(C.isPointLightShadow!==!0&&this.type===Tn)R(C,B);C.needsUpdate=!1}p=this.type,f.needsUpdate=!1,e.setRenderTarget(S,x,E)};function R(A,P){let B=t.update(v);if(u.defines.VSM_SAMPLES!==A.blurSamples)u.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new Bn(s.x,s.y);u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(P,null,B,u,v,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(P,null,B,m,v,null)}function b(A,P,B,S){let x=null,E=B.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(E!==void 0)x=E;else if(x=B.isPointLight===!0?l:o,e.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let O=x.uuid,V=P.uuid,N=h[O];if(N===void 0)N={},h[O]=N;let K=N[V];if(K===void 0)K=x.clone(),N[V]=K,P.addEventListener("dispose",I);x=K}if(x.visible=P.visible,x.wireframe=P.wireframe,S===Tn)x.side=P.shadowSide!==null?P.shadowSide:P.side;else x.side=P.shadowSide!==null?P.shadowSide:d[P.side];if(x.alphaMap=P.alphaMap,x.alphaTest=P.alphaToCoverage===!0?0.5:P.alphaTest,x.map=P.map,x.clipShadows=P.clipShadows,x.clippingPlanes=P.clippingPlanes,x.clipIntersection=P.clipIntersection,x.displacementMap=P.displacementMap,x.displacementScale=P.displacementScale,x.displacementBias=P.displacementBias,x.wireframeLinewidth=P.wireframeLinewidth,x.linewidth=P.linewidth,B.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let O=e.properties.get(x);O.light=B}return x}function T(A,P,B,S,x){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&x===Tn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,A.matrixWorld);let V=t.update(A),N=A.material;if(Array.isArray(N)){let K=V.groups;for(let W=0,Q=K.length;W<Q;W++){let C=K[W],q=N[C.materialIndex];if(q&&q.visible){let Z=b(A,q,S,x);A.onBeforeShadow(e,A,P,B,V,Z,C),e.renderBufferDirect(B,null,V,Z,A,C),A.onAfterShadow(e,A,P,B,V,Z,C)}}}else if(N.visible){let K=b(A,N,S,x);A.onBeforeShadow(e,A,P,B,V,K,null),e.renderBufferDirect(B,null,V,K,A,null),A.onAfterShadow(e,A,P,B,V,K,null)}}}let O=A.children;for(let V=0,N=O.length;V<N;V++)T(O[V],P,B,S,x)}function I(A){A.target.removeEventListener("dispose",I);for(let B in h){let S=h[B],x=A.target.uuid;if(x in S)S[x].dispose(),delete S[x]}}}var hv={[yr]:xr,[br]:ji,[Sr]:wr,[vs]:Mr,[xr]:yr,[ji]:br,[wr]:Sr,[Mr]:vs};function cv(e,t){function n(){let k=!1,ge=new yt,de=null,Me=new yt(0,0,0,0);return{setMask:function(se){if(de!==se&&!k)e.colorMask(se,se,se,se),de=se},setLocked:function(se){k=se},setClear:function(se,ee,Te,He,lt){if(lt===!0)se*=He,ee*=He,Te*=He;if(ge.set(se,ee,Te,He),Me.equals(ge)===!1)e.clearColor(se,ee,Te,He),Me.copy(ge)},reset:function(){k=!1,de=null,Me.set(-1,0,0,0)}}}function i(){let k=!1,ge=!1,de=null,Me=null,se=null;return{setReversed:function(ee){if(ge!==ee){let Te=t.get("EXT_clip_control");if(ee)Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT);else Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT);ge=ee;let He=se;se=null,this.setClear(He)}},getReversed:function(){return ge},setTest:function(ee){if(ee)J(e.DEPTH_TEST);else ue(e.DEPTH_TEST)},setMask:function(ee){if(de!==ee&&!k)e.depthMask(ee),de=ee},setFunc:function(ee){if(ge)ee=hv[ee];if(Me!==ee){switch(ee){case yr:e.depthFunc(e.NEVER);break;case xr:e.depthFunc(e.ALWAYS);break;case br:e.depthFunc(e.LESS);break;case vs:e.depthFunc(e.LEQUAL);break;case Sr:e.depthFunc(e.EQUAL);break;case Mr:e.depthFunc(e.GEQUAL);break;case ji:e.depthFunc(e.GREATER);break;case wr:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Me=ee}},setLocked:function(ee){k=ee},setClear:function(ee){if(se!==ee){if(ge)ee=1-ee;e.clearDepth(ee),se=ee}},reset:function(){k=!1,de=null,Me=null,se=null,ge=!1}}}function s(){let k=!1,ge=null,de=null,Me=null,se=null,ee=null,Te=null,He=null,lt=null;return{setTest:function(rt){if(!k)if(rt)J(e.STENCIL_TEST);else ue(e.STENCIL_TEST)},setMask:function(rt){if(ge!==rt&&!k)e.stencilMask(rt),ge=rt},setFunc:function(rt,Mn,wn){if(de!==rt||Me!==Mn||se!==wn)e.stencilFunc(rt,Mn,wn),de=rt,Me=Mn,se=wn},setOp:function(rt,Mn,wn){if(ee!==rt||Te!==Mn||He!==wn)e.stencilOp(rt,Mn,wn),ee=rt,Te=Mn,He=wn},setLocked:function(rt){k=rt},setClear:function(rt){if(lt!==rt)e.clearStencil(rt),lt=rt},reset:function(){k=!1,ge=null,de=null,Me=null,se=null,ee=null,Te=null,He=null,lt=null}}}let r=new n,a=new i,o=new s,l=new WeakMap,h=new WeakMap,c={},d={},u=new WeakMap,m=[],y=null,v=!1,f=null,p=null,R=null,b=null,T=null,I=null,A=null,P=new qe(0,0,0),B=0,S=!1,x=null,E=null,O=null,V=null,N=null,K=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,Q=0,C=e.getParameter(e.VERSION);if(C.indexOf("WebGL")!==-1)Q=parseFloat(/^WebGL (\d)/.exec(C)[1]),W=Q>=1;else if(C.indexOf("OpenGL ES")!==-1)Q=parseFloat(/^OpenGL ES (\d)/.exec(C)[1]),W=Q>=2;let q=null,Z={},le=e.getParameter(e.SCISSOR_BOX),ce=e.getParameter(e.VIEWPORT),Be=new yt().fromArray(le),pe=new yt().fromArray(ce);function F(k,ge,de,Me){let se=new Uint8Array(4),ee=e.createTexture();e.bindTexture(k,ee),e.texParameteri(k,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(k,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Te=0;Te<de;Te++)if(k===e.TEXTURE_3D||k===e.TEXTURE_2D_ARRAY)e.texImage3D(ge,0,e.RGBA,1,1,Me,0,e.RGBA,e.UNSIGNED_BYTE,se);else e.texImage2D(ge+Te,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,se);return ee}let te={};te[e.TEXTURE_2D]=F(e.TEXTURE_2D,e.TEXTURE_2D,1),te[e.TEXTURE_CUBE_MAP]=F(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[e.TEXTURE_2D_ARRAY]=F(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),te[e.TEXTURE_3D]=F(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(e.DEPTH_TEST),a.setFunc(vs),me(!1),tt(La),J(e.CULL_FACE),Pe(Qn);function J(k){if(c[k]!==!0)e.enable(k),c[k]=!0}function ue(k){if(c[k]!==!1)e.disable(k),c[k]=!1}function Ae(k,ge){if(d[k]!==ge){if(e.bindFramebuffer(k,ge),d[k]=ge,k===e.DRAW_FRAMEBUFFER)d[e.FRAMEBUFFER]=ge;if(k===e.FRAMEBUFFER)d[e.DRAW_FRAMEBUFFER]=ge;return!0}return!1}function Re(k,ge){let de=m,Me=!1;if(k){if(de=u.get(ge),de===void 0)de=[],u.set(ge,de);let se=k.textures;if(de.length!==se.length||de[0]!==e.COLOR_ATTACHMENT0){for(let ee=0,Te=se.length;ee<Te;ee++)de[ee]=e.COLOR_ATTACHMENT0+ee;de.length=se.length,Me=!0}}else if(de[0]!==e.BACK)de[0]=e.BACK,Me=!0;if(Me)e.drawBuffers(de)}function ae(k){if(y!==k)return e.useProgram(k),y=k,!0;return!1}let w={[Wi]:e.FUNC_ADD,[ah]:e.FUNC_SUBTRACT,[oh]:e.FUNC_REVERSE_SUBTRACT};w[lh]=e.MIN,w[hh]=e.MAX;let Se={[ch]:e.ZERO,[vr]:e.ONE,[dh]:e.SRC_COLOR,[fh]:e.SRC_ALPHA,[_h]:e.SRC_ALPHA_SATURATE,[gh]:e.DST_COLOR,[ph]:e.DST_ALPHA,[uh]:e.ONE_MINUS_SRC_COLOR,[_r]:e.ONE_MINUS_SRC_ALPHA,[vh]:e.ONE_MINUS_DST_COLOR,[mh]:e.ONE_MINUS_DST_ALPHA,[yh]:e.CONSTANT_COLOR,[xh]:e.ONE_MINUS_CONSTANT_COLOR,[bh]:e.CONSTANT_ALPHA,[Sh]:e.ONE_MINUS_CONSTANT_ALPHA};function Pe(k,ge,de,Me,se,ee,Te,He,lt,rt){if(k===Qn){if(v===!0)ue(e.BLEND),v=!1;return}if(v===!1)J(e.BLEND),v=!0;if(k!==gr){if(k!==f||rt!==S){if(p!==Wi||T!==Wi)e.blendEquation(e.FUNC_ADD),p=Wi,T=Wi;if(rt)switch(k){case gs:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Na:e.blendFunc(e.ONE,e.ONE);break;case Fa:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Oa:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case gs:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Na:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Fa:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oa:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}R=null,b=null,I=null,A=null,P.set(0,0,0),B=0,f=k,S=rt}return}if(se=se||ge,ee=ee||de,Te=Te||Me,ge!==p||se!==T)e.blendEquationSeparate(w[ge],w[se]),p=ge,T=se;if(de!==R||Me!==b||ee!==I||Te!==A)e.blendFuncSeparate(Se[de],Se[Me],Se[ee],Se[Te]),R=de,b=Me,I=ee,A=Te;if(He.equals(P)===!1||lt!==B)e.blendColor(He.r,He.g,He.b,lt),P.copy(He),B=lt;f=k,S=!1}function De(k,ge){k.side===Xt?ue(e.CULL_FACE):J(e.CULL_FACE);let de=k.side===tn;if(ge)de=!de;me(de),k.blending===gs&&k.transparent===!1?Pe(Qn):Pe(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let Me=k.stencilWrite;if(o.setTest(Me),Me)o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass);ne(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?J(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function me(k){if(x!==k){if(k)e.frontFace(e.CW);else e.frontFace(e.CCW);x=k}}function tt(k){if(k!==ih){if(J(e.CULL_FACE),k!==E)if(k===La)e.cullFace(e.BACK);else if(k===sh)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else ue(e.CULL_FACE);E=k}function j(k){if(k!==O){if(W)e.lineWidth(k);O=k}}function ne(k,ge,de){if(k){if(J(e.POLYGON_OFFSET_FILL),V!==ge||N!==de)e.polygonOffset(ge,de),V=ge,N=de}else ue(e.POLYGON_OFFSET_FILL)}function ze(k){if(k)J(e.SCISSOR_TEST);else ue(e.SCISSOR_TEST)}function je(k){if(k===void 0)k=e.TEXTURE0+K-1;if(q!==k)e.activeTexture(k),q=k}function Qe(k,ge,de){if(de===void 0)if(q===null)de=e.TEXTURE0+K-1;else de=q;let Me=Z[de];if(Me===void 0)Me={type:void 0,texture:void 0},Z[de]=Me;if(Me.type!==k||Me.texture!==ge){if(q!==de)e.activeTexture(de),q=de;e.bindTexture(k,ge||te[k]),Me.type=k,Me.texture=ge}}function M(){let k=Z[q];if(k!==void 0&&k.type!==void 0)e.bindTexture(k.type,null),k.type=void 0,k.texture=void 0}function g(){try{e.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function U(){try{e.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Y(){try{e.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ie(){try{e.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function X(){try{e.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xe(){try{e.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function he(){try{e.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ee(){try{e.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Fe(){try{e.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{e.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _e(k){if(Be.equals(k)===!1)e.scissor(k.x,k.y,k.z,k.w),Be.copy(k)}function Ce(k){if(pe.equals(k)===!1)e.viewport(k.x,k.y,k.z,k.w),pe.copy(k)}function ke(k,ge){let de=h.get(ge);if(de===void 0)de=new WeakMap,h.set(ge,de);let Me=de.get(k);if(Me===void 0)Me=e.getUniformBlockIndex(ge,k.name),de.set(k,Me)}function ye(k,ge){let Me=h.get(ge).get(k);if(l.get(ge)!==Me)e.uniformBlockBinding(ge,Me,k.__bindingPointIndex),l.set(ge,Me)}function Xe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),c={},q=null,Z={},d={},u=new WeakMap,m=[],y=null,v=!1,f=null,p=null,R=null,b=null,T=null,I=null,A=null,P=new qe(0,0,0),B=0,S=!1,x=null,E=null,O=null,V=null,N=null,Be.set(0,0,e.canvas.width,e.canvas.height),pe.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:ue,bindFramebuffer:Ae,drawBuffers:Re,useProgram:ae,setBlending:Pe,setMaterial:De,setFlipSided:me,setCullFace:tt,setLineWidth:j,setPolygonOffset:ne,setScissorTest:ze,activeTexture:je,bindTexture:Qe,unbindTexture:M,compressedTexImage2D:g,compressedTexImage3D:U,texImage2D:Fe,texImage3D:oe,updateUBOMapping:ke,uniformBlockBinding:ye,texStorage2D:he,texStorage3D:Ee,texSubImage2D:Y,texSubImage3D:ie,compressedTexSubImage2D:X,compressedTexSubImage3D:xe,scissor:_e,viewport:Ce,reset:Xe}}function dv(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ge,c=new WeakMap,d,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(M){}function y(M,g){return m?new OffscreenCanvas(M,g):Gi("canvas")}function v(M,g,U){let Y=1,ie=Qe(M);if(ie.width>U||ie.height>U)Y=U/Math.max(ie.width,ie.height);if(Y<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let X=Math.floor(Y*ie.width),xe=Math.floor(Y*ie.height);if(d===void 0)d=y(X,xe);let he=g?y(X,xe):d;return he.width=X,he.height=xe,he.getContext("2d").drawImage(M,0,0,X,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+X+"x"+xe+")."),he}else{if("data"in M)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+").");return M}return M}function f(M){return M.generateMipmaps}function p(M){e.generateMipmap(M)}function R(M){if(M.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(M.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function b(M,g,U,Y,ie=!1){if(M!==null){if(e[M]!==void 0)return e[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let X=g;if(g===e.RED){if(U===e.FLOAT)X=e.R32F;if(U===e.HALF_FLOAT)X=e.R16F;if(U===e.UNSIGNED_BYTE)X=e.R8}if(g===e.RED_INTEGER){if(U===e.UNSIGNED_BYTE)X=e.R8UI;if(U===e.UNSIGNED_SHORT)X=e.R16UI;if(U===e.UNSIGNED_INT)X=e.R32UI;if(U===e.BYTE)X=e.R8I;if(U===e.SHORT)X=e.R16I;if(U===e.INT)X=e.R32I}if(g===e.RG){if(U===e.FLOAT)X=e.RG32F;if(U===e.HALF_FLOAT)X=e.RG16F;if(U===e.UNSIGNED_BYTE)X=e.RG8}if(g===e.RG_INTEGER){if(U===e.UNSIGNED_BYTE)X=e.RG8UI;if(U===e.UNSIGNED_SHORT)X=e.RG16UI;if(U===e.UNSIGNED_INT)X=e.RG32UI;if(U===e.BYTE)X=e.RG8I;if(U===e.SHORT)X=e.RG16I;if(U===e.INT)X=e.RG32I}if(g===e.RGB_INTEGER){if(U===e.UNSIGNED_BYTE)X=e.RGB8UI;if(U===e.UNSIGNED_SHORT)X=e.RGB16UI;if(U===e.UNSIGNED_INT)X=e.RGB32UI;if(U===e.BYTE)X=e.RGB8I;if(U===e.SHORT)X=e.RGB16I;if(U===e.INT)X=e.RGB32I}if(g===e.RGBA_INTEGER){if(U===e.UNSIGNED_BYTE)X=e.RGBA8UI;if(U===e.UNSIGNED_SHORT)X=e.RGBA16UI;if(U===e.UNSIGNED_INT)X=e.RGBA32UI;if(U===e.BYTE)X=e.RGBA8I;if(U===e.SHORT)X=e.RGBA16I;if(U===e.INT)X=e.RGBA32I}if(g===e.RGB){if(U===e.UNSIGNED_INT_5_9_9_9_REV)X=e.RGB9_E5;if(U===e.UNSIGNED_INT_10F_11F_11F_REV)X=e.R11F_G11F_B10F}if(g===e.RGBA){let xe=ie?bo:Ke.getTransfer(Y);if(U===e.FLOAT)X=e.RGBA32F;if(U===e.HALF_FLOAT)X=e.RGBA16F;if(U===e.UNSIGNED_BYTE)X=xe===dt?e.SRGB8_ALPHA8:e.RGBA8;if(U===e.UNSIGNED_SHORT_4_4_4_4)X=e.RGBA4;if(U===e.UNSIGNED_SHORT_5_5_5_1)X=e.RGB5_A1}if(X===e.R16F||X===e.R32F||X===e.RG16F||X===e.RG32F||X===e.RGBA16F||X===e.RGBA32F)t.get("EXT_color_buffer_float");return X}function T(M,g){let U;if(M){if(g===null||g===Ki||g===Ji)U=e.DEPTH24_STENCIL8;else if(g===An)U=e.DEPTH32F_STENCIL8;else if(g===bs)U=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(g===null||g===Ki||g===Ji)U=e.DEPTH_COMPONENT24;else if(g===An)U=e.DEPTH_COMPONENT32F;else if(g===bs)U=e.DEPTH_COMPONENT16;return U}function I(M,g){if(f(M)===!0||M.isFramebufferTexture&&M.minFilter!==qi&&M.minFilter!==En)return Math.log2(Math.max(g.width,g.height))+1;else if(M.mipmaps!==void 0&&M.mipmaps.length>0)return M.mipmaps.length;else if(M.isCompressedTexture&&Array.isArray(M.image))return g.mipmaps.length;else return 1}function A(M){let g=M.target;if(g.removeEventListener("dispose",A),B(g),g.isVideoTexture)c.delete(g)}function P(M){let g=M.target;g.removeEventListener("dispose",P),x(g)}function B(M){let g=i.get(M);if(g.__webglInit===void 0)return;let U=M.source,Y=u.get(U);if(Y){let ie=Y[g.__cacheKey];if(ie.usedTimes--,ie.usedTimes===0)S(M);if(Object.keys(Y).length===0)u.delete(U)}i.remove(M)}function S(M){let g=i.get(M);e.deleteTexture(g.__webglTexture);let U=M.source,Y=u.get(U);delete Y[g.__cacheKey],a.memory.textures--}function x(M){let g=i.get(M);if(M.depthTexture)M.depthTexture.dispose(),i.remove(M.depthTexture);if(M.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(g.__webglFramebuffer[Y]))for(let ie=0;ie<g.__webglFramebuffer[Y].length;ie++)e.deleteFramebuffer(g.__webglFramebuffer[Y][ie]);else e.deleteFramebuffer(g.__webglFramebuffer[Y]);if(g.__webglDepthbuffer)e.deleteRenderbuffer(g.__webglDepthbuffer[Y])}else{if(Array.isArray(g.__webglFramebuffer))for(let Y=0;Y<g.__webglFramebuffer.length;Y++)e.deleteFramebuffer(g.__webglFramebuffer[Y]);else e.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer)e.deleteRenderbuffer(g.__webglDepthbuffer);if(g.__webglMultisampledFramebuffer)e.deleteFramebuffer(g.__webglMultisampledFramebuffer);if(g.__webglColorRenderbuffer){for(let Y=0;Y<g.__webglColorRenderbuffer.length;Y++)if(g.__webglColorRenderbuffer[Y])e.deleteRenderbuffer(g.__webglColorRenderbuffer[Y])}if(g.__webglDepthRenderbuffer)e.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let U=M.textures;for(let Y=0,ie=U.length;Y<ie;Y++){let X=i.get(U[Y]);if(X.__webglTexture)e.deleteTexture(X.__webglTexture),a.memory.textures--;i.remove(U[Y])}i.remove(M)}let E=0;function O(){E=0}function V(){let M=E;if(M>=s.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+s.maxTextures);return E+=1,M}function N(M){let g=[];return g.push(M.wrapS),g.push(M.wrapT),g.push(M.wrapR||0),g.push(M.magFilter),g.push(M.minFilter),g.push(M.anisotropy),g.push(M.internalFormat),g.push(M.format),g.push(M.type),g.push(M.generateMipmaps),g.push(M.premultiplyAlpha),g.push(M.flipY),g.push(M.unpackAlignment),g.push(M.colorSpace),g.join()}function K(M,g){let U=i.get(M);if(M.isVideoTexture)ze(M);if(M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&U.__version!==M.version){let Y=M.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(U,M,g);return}}else if(M.isExternalTexture)U.__webglTexture=M.sourceTexture?M.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,U.__webglTexture,e.TEXTURE0+g)}function W(M,g){let U=i.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&U.__version!==M.version){te(U,M,g);return}n.bindTexture(e.TEXTURE_2D_ARRAY,U.__webglTexture,e.TEXTURE0+g)}function Q(M,g){let U=i.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&U.__version!==M.version){te(U,M,g);return}n.bindTexture(e.TEXTURE_3D,U.__webglTexture,e.TEXTURE0+g)}function C(M,g){let U=i.get(M);if(M.version>0&&U.__version!==M.version){J(U,M,g);return}n.bindTexture(e.TEXTURE_CUBE_MAP,U.__webglTexture,e.TEXTURE0+g)}let q={[ys]:e.REPEAT,[Dh]:e.CLAMP_TO_EDGE,[zh]:e.MIRRORED_REPEAT},Z={[qi]:e.NEAREST,[Lh]:e.NEAREST_MIPMAP_NEAREST,[xs]:e.NEAREST_MIPMAP_LINEAR,[En]:e.LINEAR,[Er]:e.LINEAR_MIPMAP_NEAREST,[Yi]:e.LINEAR_MIPMAP_LINEAR},le={[Zh]:e.NEVER,[Qh]:e.ALWAYS,[qh]:e.LESS,[So]:e.LEQUAL,[Yh]:e.EQUAL,[$h]:e.GEQUAL,[Kh]:e.GREATER,[Jh]:e.NOTEQUAL};function ce(M,g){if(g.type===An&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===En||g.magFilter===Er||g.magFilter===xs||g.magFilter===Yi||g.minFilter===En||g.minFilter===Er||g.minFilter===xs||g.minFilter===Yi))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(M,e.TEXTURE_WRAP_S,q[g.wrapS]),e.texParameteri(M,e.TEXTURE_WRAP_T,q[g.wrapT]),M===e.TEXTURE_3D||M===e.TEXTURE_2D_ARRAY)e.texParameteri(M,e.TEXTURE_WRAP_R,q[g.wrapR]);if(e.texParameteri(M,e.TEXTURE_MAG_FILTER,Z[g.magFilter]),e.texParameteri(M,e.TEXTURE_MIN_FILTER,Z[g.minFilter]),g.compareFunction)e.texParameteri(M,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(M,e.TEXTURE_COMPARE_FUNC,le[g.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===qi)return;if(g.minFilter!==xs&&g.minFilter!==Yi)return;if(g.type===An&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||i.get(g).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");e.texParameterf(M,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),i.get(g).__currentAnisotropy=g.anisotropy}}}function Be(M,g){let U=!1;if(M.__webglInit===void 0)M.__webglInit=!0,g.addEventListener("dispose",A);let Y=g.source,ie=u.get(Y);if(ie===void 0)ie={},u.set(Y,ie);let X=N(g);if(X!==M.__cacheKey){if(ie[X]===void 0)ie[X]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,U=!0;ie[X].usedTimes++;let xe=ie[M.__cacheKey];if(xe!==void 0){if(ie[M.__cacheKey].usedTimes--,xe.usedTimes===0)S(g)}M.__cacheKey=X,M.__webglTexture=ie[X].texture}return U}function pe(M,g,U){return Math.floor(Math.floor(M/U)/g)}function F(M,g,U,Y){let X=M.updateRanges;if(X.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,g.width,g.height,U,Y,g.data);else{X.sort((oe,_e)=>oe.start-_e.start);let xe=0;for(let oe=1;oe<X.length;oe++){let _e=X[xe],Ce=X[oe],ke=_e.start+_e.count,ye=pe(Ce.start,g.width,4),Xe=pe(_e.start,g.width,4);if(Ce.start<=ke+1&&ye===Xe&&pe(Ce.start+Ce.count-1,g.width,4)===ye)_e.count=Math.max(_e.count,Ce.start+Ce.count-_e.start);else++xe,X[xe]=Ce}X.length=xe+1;let he=e.getParameter(e.UNPACK_ROW_LENGTH),Ee=e.getParameter(e.UNPACK_SKIP_PIXELS),Fe=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,g.width);for(let oe=0,_e=X.length;oe<_e;oe++){let Ce=X[oe],ke=Math.floor(Ce.start/4),ye=Math.ceil(Ce.count/4),Xe=ke%g.width,k=Math.floor(ke/g.width),ge=ye,de=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Xe),e.pixelStorei(e.UNPACK_SKIP_ROWS,k),n.texSubImage2D(e.TEXTURE_2D,0,Xe,k,ge,1,U,Y,g.data)}M.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,he),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ee),e.pixelStorei(e.UNPACK_SKIP_ROWS,Fe)}}function te(M,g,U){let Y=e.TEXTURE_2D;if(g.isDataArrayTexture||g.isCompressedArrayTexture)Y=e.TEXTURE_2D_ARRAY;if(g.isData3DTexture)Y=e.TEXTURE_3D;let ie=Be(M,g),X=g.source;n.bindTexture(Y,M.__webglTexture,e.TEXTURE0+U);let xe=i.get(X);if(X.version!==xe.__version||ie===!0){n.activeTexture(e.TEXTURE0+U);let he=Ke.getPrimaries(Ke.workingColorSpace),Ee=g.colorSpace===ui?null:Ke.getPrimaries(g.colorSpace),Fe=g.colorSpace===ui||he===Ee?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let oe=v(g.image,!1,s.maxTextureSize);oe=je(g,oe);let _e=r.convert(g.format,g.colorSpace),Ce=r.convert(g.type),ke=b(g.internalFormat,_e,Ce,g.colorSpace,g.isVideoTexture);ce(Y,g);let ye,Xe=g.mipmaps,k=g.isVideoTexture!==!0,ge=xe.__version===void 0||ie===!0,de=X.dataReady,Me=I(g,oe);if(g.isDepthTexture){if(ke=T(g.format===Ms,g.type),ge)if(k)n.texStorage2D(e.TEXTURE_2D,1,ke,oe.width,oe.height);else n.texImage2D(e.TEXTURE_2D,0,ke,oe.width,oe.height,0,_e,Ce,null)}else if(g.isDataTexture)if(Xe.length>0){if(k&&ge)n.texStorage2D(e.TEXTURE_2D,Me,ke,Xe[0].width,Xe[0].height);for(let se=0,ee=Xe.length;se<ee;se++)if(ye=Xe[se],k){if(de)n.texSubImage2D(e.TEXTURE_2D,se,0,0,ye.width,ye.height,_e,Ce,ye.data)}else n.texImage2D(e.TEXTURE_2D,se,ke,ye.width,ye.height,0,_e,Ce,ye.data);g.generateMipmaps=!1}else if(k){if(ge)n.texStorage2D(e.TEXTURE_2D,Me,ke,oe.width,oe.height);if(de)F(g,oe,_e,Ce)}else n.texImage2D(e.TEXTURE_2D,0,ke,oe.width,oe.height,0,_e,Ce,oe.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){if(k&&ge)n.texStorage3D(e.TEXTURE_2D_ARRAY,Me,ke,Xe[0].width,Xe[0].height,oe.depth);for(let se=0,ee=Xe.length;se<ee;se++)if(ye=Xe[se],g.format!==nn)if(_e!==null)if(k){if(de)if(g.layerUpdates.size>0){let Te=Yo(ye.width,ye.height,g.format,g.type);for(let He of g.layerUpdates){let lt=ye.data.subarray(He*Te/ye.data.BYTES_PER_ELEMENT,(He+1)*Te/ye.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,He,ye.width,ye.height,1,_e,lt)}g.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,0,ye.width,ye.height,oe.depth,_e,ye.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,se,ke,ye.width,ye.height,oe.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(k){if(de)n.texSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,0,ye.width,ye.height,oe.depth,_e,Ce,ye.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,se,ke,ye.width,ye.height,oe.depth,0,_e,Ce,ye.data)}else{if(k&&ge)n.texStorage2D(e.TEXTURE_2D,Me,ke,Xe[0].width,Xe[0].height);for(let se=0,ee=Xe.length;se<ee;se++)if(ye=Xe[se],g.format!==nn)if(_e!==null)if(k){if(de)n.compressedTexSubImage2D(e.TEXTURE_2D,se,0,0,ye.width,ye.height,_e,ye.data)}else n.compressedTexImage2D(e.TEXTURE_2D,se,ke,ye.width,ye.height,0,ye.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(k){if(de)n.texSubImage2D(e.TEXTURE_2D,se,0,0,ye.width,ye.height,_e,Ce,ye.data)}else n.texImage2D(e.TEXTURE_2D,se,ke,ye.width,ye.height,0,_e,Ce,ye.data)}else if(g.isDataArrayTexture)if(k){if(ge)n.texStorage3D(e.TEXTURE_2D_ARRAY,Me,ke,oe.width,oe.height,oe.depth);if(de)if(g.layerUpdates.size>0){let se=Yo(oe.width,oe.height,g.format,g.type);for(let ee of g.layerUpdates){let Te=oe.data.subarray(ee*se/oe.data.BYTES_PER_ELEMENT,(ee+1)*se/oe.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ee,oe.width,oe.height,1,_e,Ce,Te)}g.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,_e,Ce,oe.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,ke,oe.width,oe.height,oe.depth,0,_e,Ce,oe.data);else if(g.isData3DTexture)if(k){if(ge)n.texStorage3D(e.TEXTURE_3D,Me,ke,oe.width,oe.height,oe.depth);if(de)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,_e,Ce,oe.data)}else n.texImage3D(e.TEXTURE_3D,0,ke,oe.width,oe.height,oe.depth,0,_e,Ce,oe.data);else if(g.isFramebufferTexture){if(ge)if(k)n.texStorage2D(e.TEXTURE_2D,Me,ke,oe.width,oe.height);else{let se=oe.width,ee=oe.height;for(let Te=0;Te<Me;Te++)n.texImage2D(e.TEXTURE_2D,Te,ke,se,ee,0,_e,Ce,null),se>>=1,ee>>=1}}else if(Xe.length>0){if(k&&ge){let se=Qe(Xe[0]);n.texStorage2D(e.TEXTURE_2D,Me,ke,se.width,se.height)}for(let se=0,ee=Xe.length;se<ee;se++)if(ye=Xe[se],k){if(de)n.texSubImage2D(e.TEXTURE_2D,se,0,0,_e,Ce,ye)}else n.texImage2D(e.TEXTURE_2D,se,ke,_e,Ce,ye);g.generateMipmaps=!1}else if(k){if(ge){let se=Qe(oe);n.texStorage2D(e.TEXTURE_2D,Me,ke,se.width,se.height)}if(de)n.texSubImage2D(e.TEXTURE_2D,0,0,0,_e,Ce,oe)}else n.texImage2D(e.TEXTURE_2D,0,ke,_e,Ce,oe);if(f(g))p(Y);if(xe.__version=X.version,g.onUpdate)g.onUpdate(g)}M.__version=g.version}function J(M,g,U){if(g.image.length!==6)return;let Y=Be(M,g),ie=g.source;n.bindTexture(e.TEXTURE_CUBE_MAP,M.__webglTexture,e.TEXTURE0+U);let X=i.get(ie);if(ie.version!==X.__version||Y===!0){n.activeTexture(e.TEXTURE0+U);let xe=Ke.getPrimaries(Ke.workingColorSpace),he=g.colorSpace===ui?null:Ke.getPrimaries(g.colorSpace),Ee=g.colorSpace===ui||xe===he?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Fe=g.isCompressedTexture||g.image[0].isCompressedTexture,oe=g.image[0]&&g.image[0].isDataTexture,_e=[];for(let ee=0;ee<6;ee++){if(!Fe&&!oe)_e[ee]=v(g.image[ee],!0,s.maxCubemapSize);else _e[ee]=oe?g.image[ee].image:g.image[ee];_e[ee]=je(g,_e[ee])}let Ce=_e[0],ke=r.convert(g.format,g.colorSpace),ye=r.convert(g.type),Xe=b(g.internalFormat,ke,ye,g.colorSpace),k=g.isVideoTexture!==!0,ge=X.__version===void 0||Y===!0,de=ie.dataReady,Me=I(g,Ce);ce(e.TEXTURE_CUBE_MAP,g);let se;if(Fe){if(k&&ge)n.texStorage2D(e.TEXTURE_CUBE_MAP,Me,Xe,Ce.width,Ce.height);for(let ee=0;ee<6;ee++){se=_e[ee].mipmaps;for(let Te=0;Te<se.length;Te++){let He=se[Te];if(g.format!==nn)if(ke!==null)if(k){if(de)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,0,0,He.width,He.height,ke,He.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,Xe,He.width,He.height,0,He.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(k){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,0,0,He.width,He.height,ke,ye,He.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,Xe,He.width,He.height,0,ke,ye,He.data)}}}else{if(se=g.mipmaps,k&&ge){if(se.length>0)Me++;let ee=Qe(_e[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Me,Xe,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(oe){if(k){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,_e[ee].width,_e[ee].height,ke,ye,_e[ee].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Xe,_e[ee].width,_e[ee].height,0,ke,ye,_e[ee].data);for(let Te=0;Te<se.length;Te++){let lt=se[Te].image[ee].image;if(k){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,0,0,lt.width,lt.height,ke,ye,lt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,Xe,lt.width,lt.height,0,ke,ye,lt.data)}}else{if(k){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ke,ye,_e[ee])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Xe,ke,ye,_e[ee]);for(let Te=0;Te<se.length;Te++){let He=se[Te];if(k){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,0,0,ke,ye,He.image[ee])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,Xe,ke,ye,He.image[ee])}}}if(f(g))p(e.TEXTURE_CUBE_MAP);if(X.__version=ie.version,g.onUpdate)g.onUpdate(g)}M.__version=g.version}function ue(M,g,U,Y,ie,X){let xe=r.convert(U.format,U.colorSpace),he=r.convert(U.type),Ee=b(U.internalFormat,xe,he,U.colorSpace),Fe=i.get(g),oe=i.get(U);if(oe.__renderTarget=g,!Fe.__hasExternalTextures){let _e=Math.max(1,g.width>>X),Ce=Math.max(1,g.height>>X);if(ie===e.TEXTURE_3D||ie===e.TEXTURE_2D_ARRAY)n.texImage3D(ie,X,Ee,_e,Ce,g.depth,0,xe,he,null);else n.texImage2D(ie,X,Ee,_e,Ce,0,xe,he,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,M),ne(g))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Y,ie,oe.__webglTexture,0,j(g));else if(ie===e.TEXTURE_2D||ie>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,Y,ie,oe.__webglTexture,X);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ae(M,g,U){if(e.bindRenderbuffer(e.RENDERBUFFER,M),g.depthBuffer){let Y=g.depthTexture,ie=Y&&Y.isDepthTexture?Y.type:null,X=T(g.stencilBuffer,ie),xe=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,he=j(g);if(ne(g))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he,X,g.width,g.height);else if(U)e.renderbufferStorageMultisample(e.RENDERBUFFER,he,X,g.width,g.height);else e.renderbufferStorage(e.RENDERBUFFER,X,g.width,g.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,xe,e.RENDERBUFFER,M)}else{let Y=g.textures;for(let ie=0;ie<Y.length;ie++){let X=Y[ie],xe=r.convert(X.format,X.colorSpace),he=r.convert(X.type),Ee=b(X.internalFormat,xe,he,X.colorSpace),Fe=j(g);if(U&&ne(g)===!1)e.renderbufferStorageMultisample(e.RENDERBUFFER,Fe,Ee,g.width,g.height);else if(ne(g))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Fe,Ee,g.width,g.height);else e.renderbufferStorage(e.RENDERBUFFER,Ee,g.width,g.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Re(M,g){if(g&&g.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,M),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(g.depthTexture);if(Y.__renderTarget=g,!Y.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0;K(g.depthTexture,0);let ie=Y.__webglTexture,X=j(g);if(g.depthTexture.format===Ar)if(ne(g))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ie,0,X);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ie,0);else if(g.depthTexture.format===Ms)if(ne(g))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ie,0,X);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ie,0);else throw Error("Unknown depthTexture format")}function ae(M){let g=i.get(M),U=M.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==M.depthTexture){let Y=M.depthTexture;if(g.__depthDisposeCallback)g.__depthDisposeCallback();if(Y){let ie=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,Y.removeEventListener("dispose",ie)};Y.addEventListener("dispose",ie),g.__depthDisposeCallback=ie}g.__boundDepthTexture=Y}if(M.depthTexture&&!g.__autoAllocateDepthBuffer){if(U)throw Error("target.depthTexture not supported in Cube render targets");let Y=M.texture.mipmaps;if(Y&&Y.length>0)Re(g.__webglFramebuffer[0],M);else Re(g.__webglFramebuffer,M)}else if(U){g.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[Y]),g.__webglDepthbuffer[Y]===void 0)g.__webglDepthbuffer[Y]=e.createRenderbuffer(),Ae(g.__webglDepthbuffer[Y],M,!1);else{let ie=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,X=g.__webglDepthbuffer[Y];e.bindRenderbuffer(e.RENDERBUFFER,X),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,X)}}else{let Y=M.texture.mipmaps;if(Y&&Y.length>0)n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer);if(g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=e.createRenderbuffer(),Ae(g.__webglDepthbuffer,M,!1);else{let ie=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,X=g.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,X),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,X)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function w(M,g,U){let Y=i.get(M);if(g!==void 0)ue(Y.__webglFramebuffer,M,M.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(U!==void 0)ae(M)}function Se(M){let g=M.texture,U=i.get(M),Y=i.get(g);M.addEventListener("dispose",P);let ie=M.textures,X=M.isWebGLCubeRenderTarget===!0,xe=ie.length>1;if(!xe){if(Y.__webglTexture===void 0)Y.__webglTexture=e.createTexture();Y.__version=g.version,a.memory.textures++}if(X){U.__webglFramebuffer=[];for(let he=0;he<6;he++)if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer[he]=[];for(let Ee=0;Ee<g.mipmaps.length;Ee++)U.__webglFramebuffer[he][Ee]=e.createFramebuffer()}else U.__webglFramebuffer[he]=e.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer=[];for(let he=0;he<g.mipmaps.length;he++)U.__webglFramebuffer[he]=e.createFramebuffer()}else U.__webglFramebuffer=e.createFramebuffer();if(xe)for(let he=0,Ee=ie.length;he<Ee;he++){let Fe=i.get(ie[he]);if(Fe.__webglTexture===void 0)Fe.__webglTexture=e.createTexture(),a.memory.textures++}if(M.samples>0&&ne(M)===!1){U.__webglMultisampledFramebuffer=e.createFramebuffer(),U.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let he=0;he<ie.length;he++){let Ee=ie[he];U.__webglColorRenderbuffer[he]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,U.__webglColorRenderbuffer[he]);let Fe=r.convert(Ee.format,Ee.colorSpace),oe=r.convert(Ee.type),_e=b(Ee.internalFormat,Fe,oe,Ee.colorSpace,M.isXRRenderTarget===!0),Ce=j(M);e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce,_e,M.width,M.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+he,e.RENDERBUFFER,U.__webglColorRenderbuffer[he])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),M.depthBuffer)U.__webglDepthRenderbuffer=e.createRenderbuffer(),Ae(U.__webglDepthRenderbuffer,M,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(X){n.bindTexture(e.TEXTURE_CUBE_MAP,Y.__webglTexture),ce(e.TEXTURE_CUBE_MAP,g);for(let he=0;he<6;he++)if(g.mipmaps&&g.mipmaps.length>0)for(let Ee=0;Ee<g.mipmaps.length;Ee++)ue(U.__webglFramebuffer[he][Ee],M,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee);else ue(U.__webglFramebuffer[he],M,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);if(f(g))p(e.TEXTURE_CUBE_MAP);n.unbindTexture()}else if(xe){for(let he=0,Ee=ie.length;he<Ee;he++){let Fe=ie[he],oe=i.get(Fe),_e=e.TEXTURE_2D;if(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)_e=M.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(_e,oe.__webglTexture),ce(_e,Fe),ue(U.__webglFramebuffer,M,Fe,e.COLOR_ATTACHMENT0+he,_e,0),f(Fe))p(_e)}n.unbindTexture()}else{let he=e.TEXTURE_2D;if(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)he=M.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(he,Y.__webglTexture),ce(he,g),g.mipmaps&&g.mipmaps.length>0)for(let Ee=0;Ee<g.mipmaps.length;Ee++)ue(U.__webglFramebuffer[Ee],M,g,e.COLOR_ATTACHMENT0,he,Ee);else ue(U.__webglFramebuffer,M,g,e.COLOR_ATTACHMENT0,he,0);if(f(g))p(he);n.unbindTexture()}if(M.depthBuffer)ae(M)}function Pe(M){let g=M.textures;for(let U=0,Y=g.length;U<Y;U++){let ie=g[U];if(f(ie)){let X=R(M),xe=i.get(ie).__webglTexture;n.bindTexture(X,xe),p(X),n.unbindTexture()}}}let De=[],me=[];function tt(M){if(M.samples>0){if(ne(M)===!1){let{textures:g,width:U,height:Y}=M,ie=e.COLOR_BUFFER_BIT,X=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,xe=i.get(M),he=g.length>1;if(he)for(let Fe=0;Fe<g.length;Fe++)n.bindFramebuffer(e.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Fe,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,xe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Fe,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer);let Ee=M.texture.mipmaps;if(Ee&&Ee.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Fe=0;Fe<g.length;Fe++){if(M.resolveDepthBuffer){if(M.depthBuffer)ie|=e.DEPTH_BUFFER_BIT;if(M.stencilBuffer&&M.resolveStencilBuffer)ie|=e.STENCIL_BUFFER_BIT}if(he){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,xe.__webglColorRenderbuffer[Fe]);let oe=i.get(g[Fe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,oe,0)}if(e.blitFramebuffer(0,0,U,Y,0,0,U,Y,ie,e.NEAREST),l===!0){if(De.length=0,me.length=0,De.push(e.COLOR_ATTACHMENT0+Fe),M.depthBuffer&&M.resolveDepthBuffer===!1)De.push(X),me.push(X),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,me);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,De)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),he)for(let Fe=0;Fe<g.length;Fe++){n.bindFramebuffer(e.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Fe,e.RENDERBUFFER,xe.__webglColorRenderbuffer[Fe]);let oe=i.get(g[Fe]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,xe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Fe,e.TEXTURE_2D,oe,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&l){let g=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[g])}}}function j(M){return Math.min(s.maxSamples,M.samples)}function ne(M){let g=i.get(M);return M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function ze(M){let g=a.render.frame;if(c.get(M)!==g)c.set(M,g),M.update()}function je(M,g){let{colorSpace:U,format:Y,type:ie}=M;if(M.isCompressedTexture===!0||M.isVideoTexture===!0)return g;if(U!==ws&&U!==ui)if(Ke.getTransfer(U)===dt){if(Y!==nn||ie!==ei)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",U);return g}function Qe(M){if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement)h.width=M.naturalWidth||M.width,h.height=M.naturalHeight||M.height;else if(typeof VideoFrame<"u"&&M instanceof VideoFrame)h.width=M.displayWidth,h.height=M.displayHeight;else h.width=M.width,h.height=M.height;return h}this.allocateTextureUnit=V,this.resetTextureUnits=O,this.setTexture2D=K,this.setTexture2DArray=W,this.setTexture3D=Q,this.setTextureCube=C,this.rebindTextures=w,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=Pe,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ne}function uv(e,t){function n(i,s=ui){let r,a=Ke.getTransfer(s);if(i===ei)return e.UNSIGNED_BYTE;if(i===Ha)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Ga)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Fh)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Oh)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Uh)return e.BYTE;if(i===Nh)return e.SHORT;if(i===bs)return e.UNSIGNED_SHORT;if(i===Ba)return e.INT;if(i===Ki)return e.UNSIGNED_INT;if(i===An)return e.FLOAT;if(i===Ss)return e.HALF_FLOAT;if(i===Bh)return e.ALPHA;if(i===Hh)return e.RGB;if(i===nn)return e.RGBA;if(i===Ar)return e.DEPTH_COMPONENT;if(i===Ms)return e.DEPTH_STENCIL;if(i===Gh)return e.RED;if(i===Va)return e.RED_INTEGER;if(i===Vh)return e.RG;if(i===Wa)return e.RG_INTEGER;if(i===ja)return e.RGBA_INTEGER;if(i===Rr||i===Cr||i===kr||i===Pr)if(a===dt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xa||i===Za||i===qa||i===Ya)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Xa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ya)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ka||i===Ja||i===$a)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ka||i===Ja)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===$a)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Qa||i===eo||i===to||i===no||i===io||i===so||i===ro||i===ao||i===oo||i===lo||i===ho||i===co||i===uo||i===fo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Qa)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===eo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===to)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===no)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===io)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===so)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ro)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ao)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===oo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ho)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===co)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===uo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===po||i===mo||i===go)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===po)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===go)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vo||i===_o||i===yo||i===xo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===vo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Ji)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var fv=`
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

}`;class Oc{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Hr(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new cn({vertexShader:fv,fragmentShader:pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new mi(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Bc extends On{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,h=null,c=null,d=null,u=null,m=null,y=typeof XRWebGLBinding<"u",v=new Oc,f={},p=t.getContextAttributes(),R=null,b=null,T=[],I=[],A=new Ge,P=null,B=new Bt;B.viewport=new yt;let S=new Bt;S.viewport=new yt;let x=[B,S],E=new Xo,O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let te=T[F];if(te===void 0)te=new Cs,T[F]=te;return te.getTargetRaySpace()},this.getControllerGrip=function(F){let te=T[F];if(te===void 0)te=new Cs,T[F]=te;return te.getGripSpace()},this.getHand=function(F){let te=T[F];if(te===void 0)te=new Cs,T[F]=te;return te.getHandSpace()};function N(F){let te=I.indexOf(F.inputSource);if(te===-1)return;let J=T[te];if(J!==void 0)J.update(F.inputSource,F.frame,l||r),J.dispatchEvent({type:F.type,data:F.inputSource})}function K(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",K),i.removeEventListener("inputsourceschange",W);for(let F=0;F<T.length;F++){let te=I[F];if(te===null)continue;I[F]=null,T[F].disconnect(te)}O=null,V=null,v.reset();for(let F in f)delete f[F];e.setRenderTarget(R),u=null,d=null,c=null,i=null,b=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){if(s=F,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){if(a=F,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(c===null&&y)c=new XRWebGLBinding(i,t);return c},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(F){if(i=F,i!==null){if(R=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",K),i.addEventListener("inputsourceschange",W),p.xrCompatible!==!0)await t.makeXRCompatible();if(P=e.getPixelRatio(),e.getSize(A),!(y&&("createProjectionLayer"in XRWebGLBinding.prototype))){let J={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,J),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new Bn(u.framebufferWidth,u.framebufferHeight,{format:nn,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let J=null,ue=null,Ae=null;if(p.depth)Ae=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=p.stencil?Ms:Ar,ue=p.stencil?Ji:Ki;let Re={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:s};c=this.getBinding(),d=c.createProjectionLayer(Re),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Bn(d.textureWidth,d.textureHeight,{format:nn,type:ei,depthTexture:new Br(d.textureWidth,d.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),pe.setContext(i),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W(F){for(let te=0;te<F.removed.length;te++){let J=F.removed[te],ue=I.indexOf(J);if(ue>=0)I[ue]=null,T[ue].disconnect(J)}for(let te=0;te<F.added.length;te++){let J=F.added[te],ue=I.indexOf(J);if(ue===-1){for(let Re=0;Re<T.length;Re++)if(Re>=I.length){I.push(J),ue=Re;break}else if(I[Re]===null){I[Re]=J,ue=Re;break}if(ue===-1)break}let Ae=T[ue];if(Ae)Ae.connect(J)}}let Q=new L,C=new L;function q(F,te,J){Q.setFromMatrixPosition(te.matrixWorld),C.setFromMatrixPosition(J.matrixWorld);let ue=Q.distanceTo(C),Ae=te.projectionMatrix.elements,Re=J.projectionMatrix.elements,ae=Ae[14]/(Ae[10]-1),w=Ae[14]/(Ae[10]+1),Se=(Ae[9]+1)/Ae[5],Pe=(Ae[9]-1)/Ae[5],De=(Ae[8]-1)/Ae[0],me=(Re[8]+1)/Re[0],tt=ae*De,j=ae*me,ne=ue/(-De+me),ze=ne*-De;if(te.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(ze),F.translateZ(ne),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),Ae[10]===-1)F.projectionMatrix.copy(te.projectionMatrix),F.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let je=ae+ne,Qe=w+ne,M=tt-ze,g=j+(ue-ze),U=Se*w/Qe*je,Y=Pe*w/Qe*je;F.projectionMatrix.makePerspective(M,g,U,Y,je,Qe),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function Z(F,te){if(te===null)F.matrixWorld.copy(F.matrix);else F.matrixWorld.multiplyMatrices(te.matrixWorld,F.matrix);F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(i===null)return;let{near:te,far:J}=F;if(v.texture!==null){if(v.depthNear>0)te=v.depthNear;if(v.depthFar>0)J=v.depthFar}if(E.near=S.near=B.near=te,E.far=S.far=B.far=J,O!==E.near||V!==E.far)i.updateRenderState({depthNear:E.near,depthFar:E.far}),O=E.near,V=E.far;E.layers.mask=F.layers.mask|6,B.layers.mask=E.layers.mask&3,S.layers.mask=E.layers.mask&5;let ue=F.parent,Ae=E.cameras;Z(E,ue);for(let Re=0;Re<Ae.length;Re++)Z(Ae[Re],ue);if(Ae.length===2)q(E,B,S);else E.projectionMatrix.copy(B.projectionMatrix);le(F,E,ue)};function le(F,te,J){if(J===null)F.matrix.copy(te.matrixWorld);else F.matrix.copy(J.matrixWorld),F.matrix.invert(),F.matrix.multiply(te.matrixWorld);if(F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(te.projectionMatrix),F.projectionMatrixInverse.copy(te.projectionMatrixInverse),F.isPerspectiveCamera)F.fov=Hi*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1}this.getCamera=function(){return E},this.getFoveation=function(){if(d===null&&u===null)return;return o},this.setFoveation=function(F){if(o=F,d!==null)d.fixedFoveation=F;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=F},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(E)},this.getCameraTexture=function(F){return f[F]};let ce=null;function Be(F,te){if(h=te.getViewerPose(l||r),m=te,h!==null){let J=h.views;if(u!==null)e.setRenderTargetFramebuffer(b,u.framebuffer),e.setRenderTarget(b);let ue=!1;if(J.length!==E.cameras.length)E.cameras.length=0,ue=!0;for(let w=0;w<J.length;w++){let Se=J[w],Pe=null;if(u!==null)Pe=u.getViewport(Se);else{let me=c.getViewSubImage(d,Se);if(Pe=me.viewport,w===0)e.setRenderTargetTextures(b,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(b)}let De=x[w];if(De===void 0)De=new Bt,De.layers.enable(w),De.viewport=new yt,x[w]=De;if(De.matrix.fromArray(Se.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(Se.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),w===0)E.matrix.copy(De.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale);if(ue===!0)E.cameras.push(De)}let Ae=i.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){c=n.getBinding();let w=c.getDepthInformation(J[0]);if(w&&w.isValid&&w.texture)v.init(w,i.renderState)}if(Ae&&Ae.includes("camera-access")&&y){e.state.unbindTexture(),c=n.getBinding();for(let w=0;w<J.length;w++){let Se=J[w].camera;if(Se){let Pe=f[Se];if(!Pe)Pe=new Hr,f[Se]=Pe;let De=c.getCameraImage(Se);Pe.sourceTexture=De}}}}for(let J=0;J<T.length;J++){let ue=I[J],Ae=T[J];if(ue!==null&&Ae!==void 0)Ae.update(ue,te,l||r)}if(ce)ce(F,te);if(te.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:te});m=null}let pe=new Cc;pe.setAnimationLoop(Be),this.setAnimationLoop=function(F){ce=F},this.dispose=function(){}}}var yi=new vn,mv=new ct;function gv(e,t){function n(f,p){if(f.matrixAutoUpdate===!0)f.updateMatrix();p.value.copy(f.matrix)}function i(f,p){if(p.color.getRGB(f.fogColor.value,ko(e)),p.isFog)f.fogNear.value=p.near,f.fogFar.value=p.far;else if(p.isFogExp2)f.fogDensity.value=p.density}function s(f,p,R,b,T){if(p.isMeshBasicMaterial)r(f,p);else if(p.isMeshLambertMaterial)r(f,p);else if(p.isMeshToonMaterial)r(f,p),d(f,p);else if(p.isMeshPhongMaterial)r(f,p),c(f,p);else if(p.isMeshStandardMaterial){if(r(f,p),u(f,p),p.isMeshPhysicalMaterial)m(f,p,T)}else if(p.isMeshMatcapMaterial)r(f,p),y(f,p);else if(p.isMeshDepthMaterial)r(f,p);else if(p.isMeshDistanceMaterial)r(f,p),v(f,p);else if(p.isMeshNormalMaterial)r(f,p);else if(p.isLineBasicMaterial){if(a(f,p),p.isLineDashedMaterial)o(f,p)}else if(p.isPointsMaterial)l(f,p,R,b);else if(p.isSpriteMaterial)h(f,p);else if(p.isShadowMaterial)f.color.value.copy(p.color),f.opacity.value=p.opacity;else if(p.isShaderMaterial)p.uniformsNeedUpdate=!1}function r(f,p){if(f.opacity.value=p.opacity,p.color)f.diffuse.value.copy(p.color);if(p.emissive)f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity);if(p.map)f.map.value=p.map,n(p.map,f.mapTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.bumpMap){if(f.bumpMap.value=p.bumpMap,n(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===tn)f.bumpScale.value*=-1}if(p.normalMap){if(f.normalMap.value=p.normalMap,n(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===tn)f.normalScale.value.negate()}if(p.displacementMap)f.displacementMap.value=p.displacementMap,n(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias;if(p.emissiveMap)f.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,f.emissiveMapTransform);if(p.specularMap)f.specularMap.value=p.specularMap,n(p.specularMap,f.specularMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest;let R=t.get(p),{envMap:b,envMapRotation:T}=R;if(b){if(f.envMap.value=b,yi.copy(T),yi.x*=-1,yi.y*=-1,yi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1)yi.y*=-1,yi.z*=-1;f.envMapRotation.value.setFromMatrix4(mv.makeRotationFromEuler(yi)),f.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio}if(p.lightMap)f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,f.lightMapTransform);if(p.aoMap)f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,f.aoMapTransform)}function a(f,p){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map)f.map.value=p.map,n(p.map,f.mapTransform)}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,R,b){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*R,f.scale.value=b*0.5,p.map)f.map.value=p.map,n(p.map,f.uvTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest}function h(f,p){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map)f.map.value=p.map,n(p.map,f.mapTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest}function c(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,0.0001)}function d(f,p){if(p.gradientMap)f.gradientMap.value=p.gradientMap}function u(f,p){if(f.metalness.value=p.metalness,p.metalnessMap)f.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,f.metalnessMapTransform);if(f.roughness.value=p.roughness,p.roughnessMap)f.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,f.roughnessMapTransform);if(p.envMap)f.envMapIntensity.value=p.envMapIntensity}function m(f,p,R){if(f.ior.value=p.ior,p.sheen>0){if(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap)f.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,f.sheenColorMapTransform);if(p.sheenRoughnessMap)f.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,f.sheenRoughnessMapTransform)}if(p.clearcoat>0){if(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap)f.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,f.clearcoatMapTransform);if(p.clearcoatRoughnessMap)f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform);if(p.clearcoatNormalMap){if(f.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn)f.clearcoatNormalScale.value.negate()}}if(p.dispersion>0)f.dispersion.value=p.dispersion;if(p.iridescence>0){if(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap)f.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,f.iridescenceMapTransform);if(p.iridescenceThicknessMap)f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform)}if(p.transmission>0){if(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=R.texture,f.transmissionSamplerSize.value.set(R.width,R.height),p.transmissionMap)f.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,f.transmissionMapTransform);if(f.thickness.value=p.thickness,p.thicknessMap)f.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,f.thicknessMapTransform);f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)}if(p.anisotropy>0){if(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap)f.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,f.anisotropyMapTransform)}if(f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap)f.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,f.specularColorMapTransform);if(p.specularIntensityMap)f.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,f.specularIntensityMapTransform)}function y(f,p){if(p.matcap)f.matcap.value=p.matcap}function v(f,p){let R=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(R.matrixWorld),f.nearDistance.value=R.shadow.camera.near,f.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function vv(e,t,n,i){let s={},r={},a=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(R,b){let T=b.program;i.uniformBlockBinding(R,T)}function h(R,b){let T=s[R.id];if(T===void 0)y(R),T=c(R),s[R.id]=T,R.addEventListener("dispose",f);let I=b.program;i.updateUBOMapping(R,I);let A=t.render.frame;if(r[R.id]!==A)u(R),r[R.id]=A}function c(R){let b=d();R.__bindingPointIndex=b;let T=e.createBuffer(),{__size:I,usage:A}=R;return e.bindBuffer(e.UNIFORM_BUFFER,T),e.bufferData(e.UNIFORM_BUFFER,I,A),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,b,T),T}function d(){for(let R=0;R<o;R++)if(a.indexOf(R)===-1)return a.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(R){let b=s[R.id],{uniforms:T,__cache:I}=R;e.bindBuffer(e.UNIFORM_BUFFER,b);for(let A=0,P=T.length;A<P;A++){let B=Array.isArray(T[A])?T[A]:[T[A]];for(let S=0,x=B.length;S<x;S++){let E=B[S];if(m(E,A,S,I)===!0){let O=E.__offset,V=Array.isArray(E.value)?E.value:[E.value],N=0;for(let K=0;K<V.length;K++){let W=V[K],Q=v(W);if(typeof W==="number"||typeof W==="boolean")E.__data[0]=W,e.bufferSubData(e.UNIFORM_BUFFER,O+N,E.__data);else if(W.isMatrix3)E.__data[0]=W.elements[0],E.__data[1]=W.elements[1],E.__data[2]=W.elements[2],E.__data[3]=0,E.__data[4]=W.elements[3],E.__data[5]=W.elements[4],E.__data[6]=W.elements[5],E.__data[7]=0,E.__data[8]=W.elements[6],E.__data[9]=W.elements[7],E.__data[10]=W.elements[8],E.__data[11]=0;else W.toArray(E.__data,N),N+=Q.storage/Float32Array.BYTES_PER_ELEMENT}e.bufferSubData(e.UNIFORM_BUFFER,O,E.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(R,b,T,I){let A=R.value,P=b+"_"+T;if(I[P]===void 0){if(typeof A==="number"||typeof A==="boolean")I[P]=A;else I[P]=A.clone();return!0}else{let B=I[P];if(typeof A==="number"||typeof A==="boolean"){if(B!==A)return I[P]=A,!0}else if(B.equals(A)===!1)return B.copy(A),!0}return!1}function y(R){let b=R.uniforms,T=0,I=16;for(let P=0,B=b.length;P<B;P++){let S=Array.isArray(b[P])?b[P]:[b[P]];for(let x=0,E=S.length;x<E;x++){let O=S[x],V=Array.isArray(O.value)?O.value:[O.value];for(let N=0,K=V.length;N<K;N++){let W=V[N],Q=v(W),C=T%I,q=C%Q.boundary,Z=C+q;if(T+=q,Z!==0&&I-Z<Q.storage)T+=I-Z;O.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=T,T+=Q.storage}}}let A=T%I;if(A>0)T+=I-A;return R.__size=T,R.__cache={},this}function v(R){let b={boundary:0,storage:0};if(typeof R==="number"||typeof R==="boolean")b.boundary=4,b.storage=4;else if(R.isVector2)b.boundary=8,b.storage=8;else if(R.isVector3||R.isColor)b.boundary=16,b.storage=12;else if(R.isVector4)b.boundary=16,b.storage=16;else if(R.isMatrix3)b.boundary=48,b.storage=48;else if(R.isMatrix4)b.boundary=64,b.storage=64;else if(R.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R);return b}function f(R){let b=R.target;b.removeEventListener("dispose",f);let T=a.indexOf(b.__bindingPointIndex);a.splice(T,1),e.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let R in s)e.deleteBuffer(s[R]);a=[],s={},r={}}return{bind:l,update:h,dispose:p}}class sl{constructor(e={}){let{canvas:t=ec(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;let m=new Uint32Array(4),y=new Int32Array(4),v=null,f=null,p=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,T=!1;this._outputColorSpace=Ir;let I=0,A=0,P=null,B=-1,S=null,x=new yt,E=new yt,O=null,V=new qe(0),N=0,{width:K,height:W}=t,Q=1,C=null,q=null,Z=new yt(0,0,K,W),le=new yt(0,0,K,W),ce=!1,Be=new Or,pe=!1,F=!1,te=new ct,J=new L,ue=new yt,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function ae(){return P===null?Q:1}let w=n;function Se(_,D){return t.getContext(_,D)}try{let _={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${nh}`);if(t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",Me,!1),w===null){if(w=Se("webgl2",_),w===null)if(Se("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let Pe,De,me,tt,j,ne,ze,je,Qe,M,g,U,Y,ie,X,xe,he,Ee,Fe,oe,_e,Ce,ke,ye;function Xe(){if(Pe=new Lm(w),Pe.init(),Ce=new uv(w,Pe),De=new Rm(w,Pe,e,Ce),me=new cv(w,Pe),De.reversedDepthBuffer&&d)me.buffers.depth.setReversed(!0);tt=new Fm(w),j=new Jg,ne=new dv(w,Pe,me,j,De,Ce,tt),ze=new km(b),je=new zm(b),Qe=new Vu(w),ke=new Em(w,Qe),M=new Um(w,Qe,tt,ke),g=new Bm(w,M,Qe,tt),Fe=new Om(w,De,ne),xe=new Cm(j),U=new Kg(b,ze,je,Pe,De,ke,xe),Y=new gv(b,j),ie=new Qg,X=new rv(Pe),Ee=new Tm(b,ze,je,me,g,u,o),he=new lv(b,g,De),ye=new vv(w,tt,De,me),oe=new Am(w,Pe,tt),_e=new Nm(w,Pe,tt),tt.programs=U.programs,b.capabilities=De,b.extensions=Pe,b.properties=j,b.renderLists=ie,b.shadowMap=he,b.state=me,b.info=tt}Xe();let k=new Bc(b,w);this.xr=k,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let _=Pe.get("WEBGL_lose_context");if(_)_.loseContext()},this.forceContextRestore=function(){let _=Pe.get("WEBGL_lose_context");if(_)_.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(_){if(_===void 0)return;Q=_,this.setSize(K,W,!1)},this.getSize=function(_){return _.set(K,W)},this.setSize=function(_,D,H=!0){if(k.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(K=_,W=D,t.width=Math.floor(_*Q),t.height=Math.floor(D*Q),H===!0)t.style.width=_+"px",t.style.height=D+"px";this.setViewport(0,0,_,D)},this.getDrawingBufferSize=function(_){return _.set(K*Q,W*Q).floor()},this.setDrawingBufferSize=function(_,D,H){K=_,W=D,Q=H,t.width=Math.floor(_*H),t.height=Math.floor(D*H),this.setViewport(0,0,_,D)},this.getCurrentViewport=function(_){return _.copy(x)},this.getViewport=function(_){return _.copy(Z)},this.setViewport=function(_,D,H,G){if(_.isVector4)Z.set(_.x,_.y,_.z,_.w);else Z.set(_,D,H,G);me.viewport(x.copy(Z).multiplyScalar(Q).round())},this.getScissor=function(_){return _.copy(le)},this.setScissor=function(_,D,H,G){if(_.isVector4)le.set(_.x,_.y,_.z,_.w);else le.set(_,D,H,G);me.scissor(E.copy(le).multiplyScalar(Q).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(_){me.setScissorTest(ce=_)},this.setOpaqueSort=function(_){C=_},this.setTransparentSort=function(_){q=_},this.getClearColor=function(_){return _.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(_=!0,D=!0,H=!0){let G=0;if(_){let z=!1;if(P!==null){let re=P.texture.format;z=re===ja||re===Wa||re===Va}if(z){let re=P.texture.type,ve=re===ei||re===Ki||re===bs||re===Ji||re===Ha||re===Ga,we=Ee.getClearColor(),be=Ee.getClearAlpha(),{r:Ne,g:Oe,b:Ie}=we;if(ve)m[0]=Ne,m[1]=Oe,m[2]=Ie,m[3]=be,w.clearBufferuiv(w.COLOR,0,m);else y[0]=Ne,y[1]=Oe,y[2]=Ie,y[3]=be,w.clearBufferiv(w.COLOR,0,y)}else G|=w.COLOR_BUFFER_BIT}if(D)G|=w.DEPTH_BUFFER_BIT;if(H)G|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);w.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Ee.dispose(),ie.dispose(),X.dispose(),j.dispose(),ze.dispose(),je.dispose(),g.dispose(),ke.dispose(),ye.dispose(),U.dispose(),k.dispose(),k.removeEventListener("sessionstart",Mn),k.removeEventListener("sessionend",wn),ri.stop()};function ge(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let _=tt.autoReset,D=he.enabled,H=he.autoUpdate,G=he.needsUpdate,z=he.type;Xe(),tt.autoReset=_,he.enabled=D,he.autoUpdate=H,he.needsUpdate=G,he.type=z}function Me(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function se(_){let D=_.target;D.removeEventListener("dispose",se),ee(D)}function ee(_){Te(_),j.remove(_)}function Te(_){let D=j.get(_).programs;if(D!==void 0){if(D.forEach(function(H){U.releaseProgram(H)}),_.isShaderMaterial)U.releaseShaderCache(_)}}this.renderBufferDirect=function(_,D,H,G,z,re){if(D===null)D=Ae;let ve=z.isMesh&&z.matrixWorld.determinant()<0,we=Wd(_,D,H,G,z);me.setMaterial(G,ve);let be=H.index,Ne=1;if(G.wireframe===!0){if(be=M.getWireframeAttribute(H),be===void 0)return;Ne=2}let Oe=H.drawRange,Ie=H.attributes.position,Ye=Oe.start*Ne,at=(Oe.start+Oe.count)*Ne;if(re!==null)Ye=Math.max(Ye,re.start*Ne),at=Math.min(at,(re.start+re.count)*Ne);if(be!==null)Ye=Math.max(Ye,0),at=Math.min(at,be.count);else if(Ie!==void 0&&Ie!==null)Ye=Math.max(Ye,0),at=Math.min(at,Ie.count);let _t=at-Ye;if(_t<0||_t===1/0)return;ke.setup(z,G,we,H,be);let ut,ht=oe;if(be!==null)ut=Qe.get(be),ht=_e,ht.setIndex(ut);if(z.isMesh)if(G.wireframe===!0)me.setLineWidth(G.wireframeLinewidth*ae()),ht.setMode(w.LINES);else ht.setMode(w.TRIANGLES);else if(z.isLine){let Le=G.linewidth;if(Le===void 0)Le=1;if(me.setLineWidth(Le*ae()),z.isLineSegments)ht.setMode(w.LINES);else if(z.isLineLoop)ht.setMode(w.LINE_LOOP);else ht.setMode(w.LINE_STRIP)}else if(z.isPoints)ht.setMode(w.POINTS);else if(z.isSprite)ht.setMode(w.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Vi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(!Pe.get("WEBGL_multi_draw")){let{_multiDrawStarts:Le,_multiDrawCounts:pt,_multiDrawCount:Je}=z,Jt=be?Qe.get(be).bytesPerElement:1,Ti=j.get(G).currentProgram.getUniforms();for(let $t=0;$t<Je;$t++)Ti.setValue(w,"_gl_DrawID",$t),ht.render(Le[$t]/Jt,pt[$t])}else ht.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else if(z.isInstancedMesh)ht.renderInstances(Ye,_t,z.count);else if(H.isInstancedBufferGeometry){let Le=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,pt=Math.min(H.instanceCount,Le);ht.renderInstances(Ye,_t,pt)}else ht.render(Ye,_t)};function He(_,D,H){if(_.transparent===!0&&_.side===Xt&&_.forceSinglePass===!1)_.side=tn,_.needsUpdate=!0,Ks(_,D,H),_.side=$n,_.needsUpdate=!0,Ks(_,D,H),_.side=Xt;else Ks(_,D,H)}this.compile=function(_,D,H=null){if(H===null)H=_;if(f=X.get(H),f.init(D),R.push(f),H.traverseVisible(function(z){if(z.isLight&&z.layers.test(D.layers)){if(f.pushLight(z),z.castShadow)f.pushShadow(z)}}),_!==H)_.traverseVisible(function(z){if(z.isLight&&z.layers.test(D.layers)){if(f.pushLight(z),z.castShadow)f.pushShadow(z)}});f.setupLights();let G=new Set;return _.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let re=z.material;if(re)if(Array.isArray(re))for(let ve=0;ve<re.length;ve++){let we=re[ve];He(we,H,z),G.add(we)}else He(re,H,z),G.add(re)}),f=R.pop(),G},this.compileAsync=function(_,D,H=null){let G=this.compile(_,D,H);return new Promise((z)=>{function re(){if(G.forEach(function(ve){if(j.get(ve).currentProgram.isReady())G.delete(ve)}),G.size===0){z(_);return}setTimeout(re,10)}if(Pe.get("KHR_parallel_shader_compile")!==null)re();else setTimeout(re,10)})};let lt=null;function rt(_){if(lt)lt(_)}function Mn(){ri.stop()}function wn(){ri.start()}let ri=new Cc;if(ri.setAnimationLoop(rt),typeof self<"u")ri.setContext(self);this.setAnimationLoop=function(_){lt=_,k.setAnimationLoop(_),_===null?ri.stop():ri.start()},k.addEventListener("sessionstart",Mn),k.addEventListener("sessionend",wn),this.render=function(_,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(_.matrixWorldAutoUpdate===!0)_.updateMatrixWorld();if(D.parent===null&&D.matrixWorldAutoUpdate===!0)D.updateMatrixWorld();if(k.enabled===!0&&k.isPresenting===!0){if(k.cameraAutoUpdate===!0)k.updateCamera(D);D=k.getCamera()}if(_.isScene===!0)_.onBeforeRender(b,_,D,P);if(f=X.get(_,R.length),f.init(D),R.push(f),te.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Be.setFromProjectionMatrix(te,wo,D.reversedDepth),F=this.localClippingEnabled,pe=xe.init(this.clippingPlanes,F),v=ie.get(_,p.length),v.init(),p.push(v),k.enabled===!0&&k.isPresenting===!0){let re=b.xr.getDepthSensingMesh();if(re!==null)da(re,D,-1/0,b.sortObjects)}if(da(_,D,0,b.sortObjects),v.finish(),b.sortObjects===!0)v.sort(C,q);if(Re=k.enabled===!1||k.isPresenting===!1||k.hasDepthSensing()===!1,Re)Ee.addToRenderList(v,_);if(this.info.render.frame++,pe===!0)xe.beginShadows();let H=f.state.shadowsArray;if(he.render(H,_,D),pe===!0)xe.endShadows();if(this.info.autoReset===!0)this.info.reset();let G=v.opaque,z=v.transmissive;if(f.setupLights(),D.isArrayCamera){let re=D.cameras;if(z.length>0)for(let ve=0,we=re.length;ve<we;ve++){let be=re[ve];Il(G,z,_,be)}if(Re)Ee.render(_);for(let ve=0,we=re.length;ve<we;ve++){let be=re[ve];Pl(v,_,be,be.viewport)}}else{if(z.length>0)Il(G,z,_,D);if(Re)Ee.render(_);Pl(v,_,D)}if(P!==null&&A===0)ne.updateMultisampleRenderTarget(P),ne.updateRenderTargetMipmap(P);if(_.isScene===!0)_.onAfterRender(b,_,D);if(ke.resetDefaultState(),B=-1,S=null,R.pop(),R.length>0){if(f=R[R.length-1],pe===!0)xe.setGlobalState(b.clippingPlanes,f.state.camera)}else f=null;if(p.pop(),p.length>0)v=p[p.length-1];else v=null};function da(_,D,H,G){if(_.visible===!1)return;if(_.layers.test(D.layers)){if(_.isGroup)H=_.renderOrder;else if(_.isLOD){if(_.autoUpdate===!0)_.update(D)}else if(_.isLight){if(f.pushLight(_),_.castShadow)f.pushShadow(_)}else if(_.isSprite){if(!_.frustumCulled||Be.intersectsSprite(_)){if(G)ue.setFromMatrixPosition(_.matrixWorld).applyMatrix4(te);let ve=g.update(_),we=_.material;if(we.visible)v.push(_,ve,we,H,ue.z,null)}}else if(_.isMesh||_.isLine||_.isPoints){if(!_.frustumCulled||Be.intersectsObject(_)){let ve=g.update(_),we=_.material;if(G){if(_.boundingSphere!==void 0){if(_.boundingSphere===null)_.computeBoundingSphere();ue.copy(_.boundingSphere.center)}else{if(ve.boundingSphere===null)ve.computeBoundingSphere();ue.copy(ve.boundingSphere.center)}ue.applyMatrix4(_.matrixWorld).applyMatrix4(te)}if(Array.isArray(we)){let be=ve.groups;for(let Ne=0,Oe=be.length;Ne<Oe;Ne++){let Ie=be[Ne],Ye=we[Ie.materialIndex];if(Ye&&Ye.visible)v.push(_,ve,Ye,H,ue.z,Ie)}}else if(we.visible)v.push(_,ve,we,H,ue.z,null)}}}let re=_.children;for(let ve=0,we=re.length;ve<we;ve++)da(re[ve],D,H,G)}function Pl(_,D,H,G){let{opaque:z,transmissive:re,transparent:ve}=_;if(f.setupLightsView(H),pe===!0)xe.setGlobalState(b.clippingPlanes,H);if(G)me.viewport(x.copy(G));if(z.length>0)Ys(z,D,H);if(re.length>0)Ys(re,D,H);if(ve.length>0)Ys(ve,D,H);me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Il(_,D,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(f.state.transmissionRenderTarget[G.id]===void 0)f.state.transmissionRenderTarget[G.id]=new Bn(1,1,{generateMipmaps:!0,type:Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float")?Ss:ei,minFilter:Yi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace});let re=f.state.transmissionRenderTarget[G.id],ve=G.viewport||x;re.setSize(ve.z*b.transmissionResolutionScale,ve.w*b.transmissionResolutionScale);let we=b.getRenderTarget(),be=b.getActiveCubeFace(),Ne=b.getActiveMipmapLevel();if(b.setRenderTarget(re),b.getClearColor(V),N=b.getClearAlpha(),N<1)b.setClearColor(16777215,0.5);if(b.clear(),Re)Ee.render(H);let Oe=b.toneMapping;b.toneMapping=_n;let Ie=G.viewport;if(G.viewport!==void 0)G.viewport=void 0;if(f.setupLightsView(G),pe===!0)xe.setGlobalState(b.clippingPlanes,G);if(Ys(_,H,G),ne.updateMultisampleRenderTarget(re),ne.updateRenderTargetMipmap(re),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let at=0,_t=D.length;at<_t;at++){let ut=D[at],{object:ht,geometry:Le,material:pt,group:Je}=ut;if(pt.side===Xt&&ht.layers.test(G.layers)){let Jt=pt.side;pt.side=tn,pt.needsUpdate=!0,Dl(ht,H,G,Le,pt,Je),pt.side=Jt,pt.needsUpdate=!0,Ye=!0}}if(Ye===!0)ne.updateMultisampleRenderTarget(re),ne.updateRenderTargetMipmap(re)}if(b.setRenderTarget(we,be,Ne),b.setClearColor(V,N),Ie!==void 0)G.viewport=Ie;b.toneMapping=Oe}function Ys(_,D,H){let G=D.isScene===!0?D.overrideMaterial:null;for(let z=0,re=_.length;z<re;z++){let ve=_[z],{object:we,geometry:be,group:Ne,material:Oe}=ve;if(Oe.allowOverride===!0&&G!==null)Oe=G;if(we.layers.test(H.layers))Dl(we,D,H,be,Oe,Ne)}}function Dl(_,D,H,G,z,re){if(_.onBeforeRender(b,D,H,G,z,re),_.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),z.onBeforeRender(b,D,H,G,_,re),z.transparent===!0&&z.side===Xt&&z.forceSinglePass===!1)z.side=tn,z.needsUpdate=!0,b.renderBufferDirect(H,D,G,z,_,re),z.side=$n,z.needsUpdate=!0,b.renderBufferDirect(H,D,G,z,_,re),z.side=Xt;else b.renderBufferDirect(H,D,G,z,_,re);_.onAfterRender(b,D,H,G,z,re)}function Ks(_,D,H){if(D.isScene!==!0)D=Ae;let G=j.get(_),z=f.state.lights,re=f.state.shadowsArray,ve=z.state.version,we=U.getParameters(_,z.state,re,D,H),be=U.getProgramCacheKey(we),Ne=G.programs;if(G.environment=_.isMeshStandardMaterial?D.environment:null,G.fog=D.fog,G.envMap=(_.isMeshStandardMaterial?je:ze).get(_.envMap||G.environment),G.envMapRotation=G.environment!==null&&_.envMap===null?D.environmentRotation:_.envMapRotation,Ne===void 0)_.addEventListener("dispose",se),Ne=new Map,G.programs=Ne;let Oe=Ne.get(be);if(Oe!==void 0){if(G.currentProgram===Oe&&G.lightsStateVersion===ve)return Ll(_,we),Oe}else we.uniforms=U.getUniforms(_),_.onBeforeCompile(we,b),Oe=U.acquireProgram(we,be),Ne.set(be,Oe),G.uniforms=we.uniforms;let Ie=G.uniforms;if(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)Ie.clippingPlanes=xe.uniform;if(Ll(_,we),G.needsLights=Xd(_),G.lightsStateVersion=ve,G.needsLights)Ie.ambientLightColor.value=z.state.ambient,Ie.lightProbe.value=z.state.probe,Ie.directionalLights.value=z.state.directional,Ie.directionalLightShadows.value=z.state.directionalShadow,Ie.spotLights.value=z.state.spot,Ie.spotLightShadows.value=z.state.spotShadow,Ie.rectAreaLights.value=z.state.rectArea,Ie.ltc_1.value=z.state.rectAreaLTC1,Ie.ltc_2.value=z.state.rectAreaLTC2,Ie.pointLights.value=z.state.point,Ie.pointLightShadows.value=z.state.pointShadow,Ie.hemisphereLights.value=z.state.hemi,Ie.directionalShadowMap.value=z.state.directionalShadowMap,Ie.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ie.spotShadowMap.value=z.state.spotShadowMap,Ie.spotLightMatrix.value=z.state.spotLightMatrix,Ie.spotLightMap.value=z.state.spotLightMap,Ie.pointShadowMap.value=z.state.pointShadowMap,Ie.pointShadowMatrix.value=z.state.pointShadowMatrix;return G.currentProgram=Oe,G.uniformsList=null,Oe}function zl(_){if(_.uniformsList===null){let D=_.currentProgram.getUniforms();_.uniformsList=zs.seqWithValue(D.seq,_.uniforms)}return _.uniformsList}function Ll(_,D){let H=j.get(_);H.outputColorSpace=D.outputColorSpace,H.batching=D.batching,H.batchingColor=D.batchingColor,H.instancing=D.instancing,H.instancingColor=D.instancingColor,H.instancingMorph=D.instancingMorph,H.skinning=D.skinning,H.morphTargets=D.morphTargets,H.morphNormals=D.morphNormals,H.morphColors=D.morphColors,H.morphTargetsCount=D.morphTargetsCount,H.numClippingPlanes=D.numClippingPlanes,H.numIntersection=D.numClipIntersection,H.vertexAlphas=D.vertexAlphas,H.vertexTangents=D.vertexTangents,H.toneMapping=D.toneMapping}function Wd(_,D,H,G,z){if(D.isScene!==!0)D=Ae;ne.resetTextureUnits();let re=D.fog,ve=G.isMeshStandardMaterial?D.environment:null,we=P===null?b.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ws,be=(G.isMeshStandardMaterial?je:ze).get(G.envMap||ve),Ne=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Oe=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ie=!!H.morphAttributes.position,Ye=!!H.morphAttributes.normal,at=!!H.morphAttributes.color,_t=_n;if(G.toneMapped){if(P===null||P.isXRRenderTarget===!0)_t=b.toneMapping}let ut=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ht=ut!==void 0?ut.length:0,Le=j.get(G),pt=f.state.lights;if(pe===!0){if(F===!0||_!==S){let Ft=_===S&&G.id===B;xe.setState(G,_,Ft)}}let Je=!1;if(G.version===Le.__version){if(Le.needsLights&&Le.lightsStateVersion!==pt.state.version)Je=!0;else if(Le.outputColorSpace!==we)Je=!0;else if(z.isBatchedMesh&&Le.batching===!1)Je=!0;else if(!z.isBatchedMesh&&Le.batching===!0)Je=!0;else if(z.isBatchedMesh&&Le.batchingColor===!0&&z.colorTexture===null)Je=!0;else if(z.isBatchedMesh&&Le.batchingColor===!1&&z.colorTexture!==null)Je=!0;else if(z.isInstancedMesh&&Le.instancing===!1)Je=!0;else if(!z.isInstancedMesh&&Le.instancing===!0)Je=!0;else if(z.isSkinnedMesh&&Le.skinning===!1)Je=!0;else if(!z.isSkinnedMesh&&Le.skinning===!0)Je=!0;else if(z.isInstancedMesh&&Le.instancingColor===!0&&z.instanceColor===null)Je=!0;else if(z.isInstancedMesh&&Le.instancingColor===!1&&z.instanceColor!==null)Je=!0;else if(z.isInstancedMesh&&Le.instancingMorph===!0&&z.morphTexture===null)Je=!0;else if(z.isInstancedMesh&&Le.instancingMorph===!1&&z.morphTexture!==null)Je=!0;else if(Le.envMap!==be)Je=!0;else if(G.fog===!0&&Le.fog!==re)Je=!0;else if(Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==xe.numPlanes||Le.numIntersection!==xe.numIntersection))Je=!0;else if(Le.vertexAlphas!==Ne)Je=!0;else if(Le.vertexTangents!==Oe)Je=!0;else if(Le.morphTargets!==Ie)Je=!0;else if(Le.morphNormals!==Ye)Je=!0;else if(Le.morphColors!==at)Je=!0;else if(Le.toneMapping!==_t)Je=!0;else if(Le.morphTargetsCount!==ht)Je=!0}else Je=!0,Le.__version=G.version;let Jt=Le.currentProgram;if(Je===!0)Jt=Ks(G,D,z);let Ti=!1,$t=!1,hs=!1,mt=Jt.getUniforms(),rn=Le.uniforms;if(me.useProgram(Jt.program))Ti=!0,$t=!0,hs=!0;if(G.id!==B)B=G.id,$t=!0;if(Ti||S!==_){if(me.buffers.depth.getReversed()&&_.reversedDepth!==!0)_._reversedDepth=!0,_.updateProjectionMatrix();mt.setValue(w,"projectionMatrix",_.projectionMatrix),mt.setValue(w,"viewMatrix",_.matrixWorldInverse);let jt=mt.map.cameraPosition;if(jt!==void 0)jt.setValue(w,J.setFromMatrixPosition(_.matrixWorld));if(De.logarithmicDepthBuffer)mt.setValue(w,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2));if(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)mt.setValue(w,"isOrthographic",_.isOrthographicCamera===!0);if(S!==_)S=_,$t=!0,hs=!0}if(z.isSkinnedMesh){mt.setOptional(w,z,"bindMatrix"),mt.setOptional(w,z,"bindMatrixInverse");let Ft=z.skeleton;if(Ft){if(Ft.boneTexture===null)Ft.computeBoneTexture();mt.setValue(w,"boneTexture",Ft.boneTexture,ne)}}if(z.isBatchedMesh){if(mt.setOptional(w,z,"batchingTexture"),mt.setValue(w,"batchingTexture",z._matricesTexture,ne),mt.setOptional(w,z,"batchingIdTexture"),mt.setValue(w,"batchingIdTexture",z._indirectTexture,ne),mt.setOptional(w,z,"batchingColorTexture"),z._colorsTexture!==null)mt.setValue(w,"batchingColorTexture",z._colorsTexture,ne)}let an=H.morphAttributes;if(an.position!==void 0||an.normal!==void 0||an.color!==void 0)Fe.update(z,H,Jt);if($t||Le.receiveShadow!==z.receiveShadow)Le.receiveShadow=z.receiveShadow,mt.setValue(w,"receiveShadow",z.receiveShadow);if(G.isMeshGouraudMaterial&&G.envMap!==null)rn.envMap.value=be,rn.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1;if(G.isMeshStandardMaterial&&G.envMap===null&&D.environment!==null)rn.envMapIntensity.value=D.environmentIntensity;if($t){if(mt.setValue(w,"toneMappingExposure",b.toneMappingExposure),Le.needsLights)jd(rn,hs);if(re&&G.fog===!0)Y.refreshFogUniforms(rn,re);Y.refreshMaterialUniforms(rn,G,Q,W,f.state.transmissionRenderTarget[_.id]),zs.upload(w,zl(Le),rn,ne)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0)zs.upload(w,zl(Le),rn,ne),G.uniformsNeedUpdate=!1;if(G.isSpriteMaterial)mt.setValue(w,"center",z.center);if(mt.setValue(w,"modelViewMatrix",z.modelViewMatrix),mt.setValue(w,"normalMatrix",z.normalMatrix),mt.setValue(w,"modelMatrix",z.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Ft=G.uniformsGroups;for(let jt=0,ua=Ft.length;jt<ua;jt++){let ai=Ft[jt];ye.update(ai,Jt),ye.bind(ai,Jt)}}return Jt}function jd(_,D){_.ambientLightColor.needsUpdate=D,_.lightProbe.needsUpdate=D,_.directionalLights.needsUpdate=D,_.directionalLightShadows.needsUpdate=D,_.pointLights.needsUpdate=D,_.pointLightShadows.needsUpdate=D,_.spotLights.needsUpdate=D,_.spotLightShadows.needsUpdate=D,_.rectAreaLights.needsUpdate=D,_.hemisphereLights.needsUpdate=D}function Xd(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(_,D,H){let G=j.get(_);if(G.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1)G.__useRenderToTexture=!1;j.get(_.texture).__webglTexture=D,j.get(_.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:H,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,D){let H=j.get(_);H.__webglFramebuffer=D,H.__useDefaultFramebuffer=D===void 0};let Zd=w.createFramebuffer();this.setRenderTarget=function(_,D=0,H=0){P=_,I=D,A=H;let G=!0,z=null,re=!1,ve=!1;if(_){let be=j.get(_);if(be.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(w.FRAMEBUFFER,null),G=!1;else if(be.__webglFramebuffer===void 0)ne.setupRenderTarget(_);else if(be.__hasExternalTextures)ne.rebindTextures(_,j.get(_.texture).__webglTexture,j.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Ie=_.depthTexture;if(be.__boundDepthTexture!==Ie){if(Ie!==null&&j.has(Ie)&&(_.width!==Ie.image.width||_.height!==Ie.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(_)}}let Ne=_.texture;if(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)ve=!0;let Oe=j.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget){if(Array.isArray(Oe[D]))z=Oe[D][H];else z=Oe[D];re=!0}else if(_.samples>0&&ne.useMultisampledRTT(_)===!1)z=j.get(_).__webglMultisampledFramebuffer;else if(Array.isArray(Oe))z=Oe[H];else z=Oe;x.copy(_.viewport),E.copy(_.scissor),O=_.scissorTest}else x.copy(Z).multiplyScalar(Q).floor(),E.copy(le).multiplyScalar(Q).floor(),O=ce;if(H!==0)z=Zd;if(me.bindFramebuffer(w.FRAMEBUFFER,z)&&G)me.drawBuffers(_,z);if(me.viewport(x),me.scissor(E),me.setScissorTest(O),re){let be=j.get(_.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+D,be.__webglTexture,H)}else if(ve){let be=D;for(let Ne=0;Ne<_.textures.length;Ne++){let Oe=j.get(_.textures[Ne]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+Ne,Oe.__webglTexture,H,be)}}else if(_!==null&&H!==0){let be=j.get(_.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,be.__webglTexture,H)}B=-1},this.readRenderTargetPixels=function(_,D,H,G,z,re,ve,we=0){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=j.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ve!==void 0)be=be[ve];if(be){me.bindFramebuffer(w.FRAMEBUFFER,be);try{let Ne=_.textures[we],{format:Oe,type:Ie}=Ne;if(!De.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(D>=0&&D<=_.width-G&&(H>=0&&H<=_.height-z)){if(_.textures.length>1)w.readBuffer(w.COLOR_ATTACHMENT0+we);w.readPixels(D,H,G,z,Ce.convert(Oe),Ce.convert(Ie),re)}}finally{let Ne=P!==null?j.get(P).__webglFramebuffer:null;me.bindFramebuffer(w.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(_,D,H,G,z,re,ve,we=0){if(!(_&&_.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=j.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ve!==void 0)be=be[ve];if(be)if(D>=0&&D<=_.width-G&&(H>=0&&H<=_.height-z)){me.bindFramebuffer(w.FRAMEBUFFER,be);let Ne=_.textures[we],{format:Oe,type:Ie}=Ne;if(!De.textureFormatReadable(Oe))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(Ie))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=w.createBuffer();if(w.bindBuffer(w.PIXEL_PACK_BUFFER,Ye),w.bufferData(w.PIXEL_PACK_BUFFER,re.byteLength,w.STREAM_READ),_.textures.length>1)w.readBuffer(w.COLOR_ATTACHMENT0+we);w.readPixels(D,H,G,z,Ce.convert(Oe),Ce.convert(Ie),0);let at=P!==null?j.get(P).__webglFramebuffer:null;me.bindFramebuffer(w.FRAMEBUFFER,at);let _t=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await tc(w,_t,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Ye),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,re),w.deleteBuffer(Ye),w.deleteSync(_t),re}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,D=null,H=0){let G=Math.pow(2,-H),z=Math.floor(_.image.width*G),re=Math.floor(_.image.height*G),ve=D!==null?D.x:0,we=D!==null?D.y:0;ne.setTexture2D(_,0),w.copyTexSubImage2D(w.TEXTURE_2D,H,0,0,ve,we,z,re),me.unbindTexture()};let qd=w.createFramebuffer(),Yd=w.createFramebuffer();if(this.copyTextureToTexture=function(_,D,H=null,G=null,z=0,re=null){if(re===null)if(z!==0)Vi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=z,z=0;else re=0;let ve,we,be,Ne,Oe,Ie,Ye,at,_t,ut=_.isCompressedTexture?_.mipmaps[re]:_.image;if(H!==null)ve=H.max.x-H.min.x,we=H.max.y-H.min.y,be=H.isBox3?H.max.z-H.min.z:1,Ne=H.min.x,Oe=H.min.y,Ie=H.isBox3?H.min.z:0;else{let an=Math.pow(2,-z);if(ve=Math.floor(ut.width*an),we=Math.floor(ut.height*an),_.isDataArrayTexture)be=ut.depth;else if(_.isData3DTexture)be=Math.floor(ut.depth*an);else be=1;Ne=0,Oe=0,Ie=0}if(G!==null)Ye=G.x,at=G.y,_t=G.z;else Ye=0,at=0,_t=0;let ht=Ce.convert(D.format),Le=Ce.convert(D.type),pt;if(D.isData3DTexture)ne.setTexture3D(D,0),pt=w.TEXTURE_3D;else if(D.isDataArrayTexture||D.isCompressedArrayTexture)ne.setTexture2DArray(D,0),pt=w.TEXTURE_2D_ARRAY;else ne.setTexture2D(D,0),pt=w.TEXTURE_2D;w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,D.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,D.unpackAlignment);let Je=w.getParameter(w.UNPACK_ROW_LENGTH),Jt=w.getParameter(w.UNPACK_IMAGE_HEIGHT),Ti=w.getParameter(w.UNPACK_SKIP_PIXELS),$t=w.getParameter(w.UNPACK_SKIP_ROWS),hs=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,ut.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,ut.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Ne),w.pixelStorei(w.UNPACK_SKIP_ROWS,Oe),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Ie);let mt=_.isDataArrayTexture||_.isData3DTexture,rn=D.isDataArrayTexture||D.isData3DTexture;if(_.isDepthTexture){let an=j.get(_),Ft=j.get(D),jt=j.get(an.__renderTarget),ua=j.get(Ft.__renderTarget);me.bindFramebuffer(w.READ_FRAMEBUFFER,jt.__webglFramebuffer),me.bindFramebuffer(w.DRAW_FRAMEBUFFER,ua.__webglFramebuffer);for(let ai=0;ai<be;ai++){if(mt)w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,j.get(_).__webglTexture,z,Ie+ai),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,j.get(D).__webglTexture,re,_t+ai);w.blitFramebuffer(Ne,Oe,ve,we,Ye,at,ve,we,w.DEPTH_BUFFER_BIT,w.NEAREST)}me.bindFramebuffer(w.READ_FRAMEBUFFER,null),me.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(z!==0||_.isRenderTargetTexture||j.has(_)){let an=j.get(_),Ft=j.get(D);me.bindFramebuffer(w.READ_FRAMEBUFFER,qd),me.bindFramebuffer(w.DRAW_FRAMEBUFFER,Yd);for(let jt=0;jt<be;jt++){if(mt)w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,an.__webglTexture,z,Ie+jt);else w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,an.__webglTexture,z);if(rn)w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ft.__webglTexture,re,_t+jt);else w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Ft.__webglTexture,re);if(z!==0)w.blitFramebuffer(Ne,Oe,ve,we,Ye,at,ve,we,w.COLOR_BUFFER_BIT,w.NEAREST);else if(rn)w.copyTexSubImage3D(pt,re,Ye,at,_t+jt,Ne,Oe,ve,we);else w.copyTexSubImage2D(pt,re,Ye,at,Ne,Oe,ve,we)}me.bindFramebuffer(w.READ_FRAMEBUFFER,null),me.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(rn)if(_.isDataTexture||_.isData3DTexture)w.texSubImage3D(pt,re,Ye,at,_t,ve,we,be,ht,Le,ut.data);else if(D.isCompressedArrayTexture)w.compressedTexSubImage3D(pt,re,Ye,at,_t,ve,we,be,ht,ut.data);else w.texSubImage3D(pt,re,Ye,at,_t,ve,we,be,ht,Le,ut);else if(_.isDataTexture)w.texSubImage2D(w.TEXTURE_2D,re,Ye,at,ve,we,ht,Le,ut.data);else if(_.isCompressedTexture)w.compressedTexSubImage2D(w.TEXTURE_2D,re,Ye,at,ut.width,ut.height,ht,ut.data);else w.texSubImage2D(w.TEXTURE_2D,re,Ye,at,ve,we,ht,Le,ut);if(w.pixelStorei(w.UNPACK_ROW_LENGTH,Je),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Jt),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Ti),w.pixelStorei(w.UNPACK_SKIP_ROWS,$t),w.pixelStorei(w.UNPACK_SKIP_IMAGES,hs),re===0&&D.generateMipmaps)w.generateMipmap(pt);me.unbindTexture()},this.initRenderTarget=function(_){if(j.get(_).__webglFramebuffer===void 0)ne.setupRenderTarget(_)},this.initTexture=function(_){if(_.isCubeTexture)ne.setTextureCube(_,0);else if(_.isData3DTexture)ne.setTexture3D(_,0);else if(_.isDataArrayTexture||_.isCompressedArrayTexture)ne.setTexture2DArray(_,0);else ne.setTexture2D(_,0);me.unbindTexture()},this.resetState=function(){I=0,A=0,P=null,me.reset(),ke.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wo}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}var Hc={type:"change"},ol={type:"start"},Vc={type:"end"},$r=new Qi,Gc=new gn,_v=Math.cos(70*Eo.DEG2RAD),wt=new L,Zt=2*Math.PI,ot={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},al=0.000001;class ll extends Zr{constructor(e,t=null){super(e,t);if(this.state=ot.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Kn.ROTATE,MIDDLE:Kn.DOLLY,RIGHT:Kn.PAN},this.touches={ONE:Jn.ROTATE,TWO:Jn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new yn,this._lastTargetPosition=new L,this._quat=new yn().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Is,this._sphericalDelta=new Is,this._scale=1,this._panOffset=new L,this._rotateStart=new Ge,this._rotateEnd=new Ge,this._rotateDelta=new Ge,this._panStart=new Ge,this._panEnd=new Ge,this._panDelta=new Ge,this._dollyStart=new Ge,this._dollyEnd=new Ge,this._dollyDelta=new Ge,this._dollyDirection=new L,this._mouse=new Ge,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=xv.bind(this),this._onPointerDown=yv.bind(this),this._onPointerUp=bv.bind(this),this._onContextMenu=Rv.bind(this),this._onMouseWheel=wv.bind(this),this._onKeyDown=Tv.bind(this),this._onTouchStart=Ev.bind(this),this._onTouchMove=Av.bind(this),this._onMouseDown=Sv.bind(this),this._onMouseMove=Mv.bind(this),this._interceptControlDown=Cv.bind(this),this._interceptControlUp=kv.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Hc),this.update(),this.state=ot.NONE}update(e=null){let t=this.object.position;if(wt.copy(t).sub(this.target),wt.applyQuaternion(this._quat),this._spherical.setFromVector3(wt),this.autoRotate&&this.state===ot.NONE)this._rotateLeft(this._getAutoRotationAngle(e));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;if(isFinite(n)&&isFinite(i)){if(n<-Math.PI)n+=Zt;else if(n>Math.PI)n-=Zt;if(i<-Math.PI)i+=Zt;else if(i>Math.PI)i-=Zt;if(n<=i)this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(wt.setFromSpherical(this._spherical),wt.applyQuaternion(this._quatInverse),t.copy(this.target).add(wt),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let a=wt.length();r=this._clampDistance(a*this._scale);let o=a-r;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),s=!!o}else if(this.object.isOrthographicCamera){let a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=o!==this.object.zoom;let l=new L(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),r=wt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(r!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position);else if($r.origin.copy(this.object.position),$r.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot($r.direction))<_v)this.object.lookAt(this.target);else Gc.setFromNormalAndCoplanarPoint(this.object.up,this.target),$r.intersectPlane(Gc,this.target)}else if(this.object.isOrthographicCamera){let r=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom)this.object.updateProjectionMatrix(),s=!0}if(this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>al||8*(1-this._lastQuaternion.dot(this.object.quaternion))>al||this._lastTargetPosition.distanceToSquared(this.target)>al)return this.dispatchEvent(Hc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(e){if(e!==null)return Zt/60*this.autoRotateSpeed*e;else return Zt/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*0.01);return Math.pow(0.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){wt.setFromMatrixColumn(t,0),wt.multiplyScalar(-e),this._panOffset.add(wt)}_panUp(e,t){if(this.screenSpacePanning===!0)wt.setFromMatrixColumn(t,1);else wt.setFromMatrixColumn(t,0),wt.crossVectors(this.object.up,wt);wt.multiplyScalar(e),this._panOffset.add(wt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;wt.copy(i).sub(this.target);let s=wt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,s=t-n.top,{width:r,height:a}=n;this._mouse.x=i/r*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Zt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Zt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){if(this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){if(this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0)this._dollyIn(this._getZoomScale(e.deltaY));else if(e.deltaY>0)this._dollyOut(this._getZoomScale(e.deltaY));this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(Zt*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);t=!0;break;case this.keys.BOTTOM:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(-Zt*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);t=!0;break;case this.keys.LEFT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(Zt*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);t=!0;break;case this.keys.RIGHT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(-Zt*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);t=!0;break}if(t)e.preventDefault(),this.update()}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enablePan)this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enableRotate)this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=0.5*(e.pageX+n.x),s=0.5*(e.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Zt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Zt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*0.5,a=(e.pageY+t.y)*0.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enablePan)this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enableRotate)this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];if(t===void 0)t=new Ge,this._pointerPositions[e.pointerId]=t;t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}if(e.ctrlKey&&!this._controlActive)n.deltaY*=10;return n}}function yv(e){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(e))return;if(this._addPointer(e),e.pointerType==="touch")this._onTouchStart(e);else this._onMouseDown(e)}function xv(e){if(this.enabled===!1)return;if(e.pointerType==="touch")this._onTouchMove(e);else this._onMouseMove(e)}function bv(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Vc),this.state=ot.NONE;break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function Sv(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Kn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=ot.DOLLY;break;case Kn.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=ot.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=ot.ROTATE}break;case Kn.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=ot.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=ot.PAN}break;default:this.state=ot.NONE}if(this.state!==ot.NONE)this.dispatchEvent(ol)}function Mv(e){switch(this.state){case ot.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case ot.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case ot.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function wv(e){if(this.enabled===!1||this.enableZoom===!1||this.state!==ot.NONE)return;e.preventDefault(),this.dispatchEvent(ol),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Vc)}function Tv(e){if(this.enabled===!1)return;this._handleKeyDown(e)}function Ev(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case Jn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=ot.TOUCH_ROTATE;break;case Jn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=ot.TOUCH_PAN;break;default:this.state=ot.NONE}break;case 2:switch(this.touches.TWO){case Jn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=ot.TOUCH_DOLLY_PAN;break;case Jn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=ot.TOUCH_DOLLY_ROTATE;break;default:this.state=ot.NONE}break;default:this.state=ot.NONE}if(this.state!==ot.NONE)this.dispatchEvent(ol)}function Av(e){switch(this._trackPointer(e),this.state){case ot.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case ot.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case ot.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case ot.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=ot.NONE}}function Rv(e){if(this.enabled===!1)return;e.preventDefault()}function Cv(e){if(e.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function kv(e){if(e.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function jc(e,t,n){let i=e.length,s=new Uint32Array(2*i),r=new Float32Array(6*i),a=[];return e.forEach(([o,l,h],c)=>{let d=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let u=o;u<o+l;u++)for(let m=0,y=3*(n?n[u]:u);m<3;m++){let v=t[y+m];if(v<d[m])d[m]=v;if(v>d[m+3])d[m+3]=v}s[2*c]=o,s[2*c+1]=l,r.set(d,6*c),a.push(h)}),{n:i,at:s,box:r,id:a}}var hl=new ct,Wc=new Ge,Si=new Xr,Hn=new L,zt=new L,Qr=new L;function Pv(e,t,n){let i=0,s=n;for(let r=0;r<3;r++){let a=r?r===1?Hn.y:Hn.z:Hn.x,o=r?r===1?zt.y:zt.z:zt.x,l=e[6*t+r]-0.000001,h=e[6*t+r+3]+0.000001;if(Math.abs(o)<0.000000000001){if(a<l||a>h)return 1/0;continue}let c=(l-a)/o,d=(h-a)/o;if(c<d){if(c>i)i=c;if(d<s)s=d}else{if(d>i)i=d;if(c<s)s=c}if(i>s)return 1/0}return i}function ea(e,t,n,i,s){let r=e[t],a=e[t+1],o=e[t+2],l=e[n]-r,h=e[n+1]-a,c=e[n+2]-o,d=e[i]-r,u=e[i+1]-a,m=e[i+2]-o,y=zt.y*m-zt.z*u,v=zt.z*d-zt.x*m,f=zt.x*u-zt.y*d,p=l*y+h*v+c*f;if(s?Math.abs(p)<0.00000000000000000001:p<0.00000000000000000001)return 1/0;let R=Hn.x-r,b=Hn.y-a,T=Hn.z-o,I=(R*y+b*v+T*f)/p;if(I<0||I>1)return 1/0;let A=b*c-T*h,P=T*l-R*c,B=R*h-b*l,S=(zt.x*A+zt.y*P+zt.z*B)/p;if(S<0||I+S>1)return 1/0;return(d*A+u*P+m*B)/p}function Xc({ren:e,cam:t,orb:n,roots:i,seen:s=()=>!0,front:r=()=>null,text:a,wide:o=()=>!1,redraw:l,tip:h}){let c=e.domElement,d=new Map,u=new Map,m=new Map,y=null,v=0,f=0,p=0,R=0,b=null,T=!1,I=null,A=(C)=>{for(let q=C;q;q=q.parent)if(!q.visible)return!1;return!0},P=()=>I||=i.flatMap((C)=>{let q=[];return C.traverse((Z)=>{if(Z.isMesh&&!Z.userData.over&&!Z.userData.mute)q.push(Z)}),q});function B(C,q){t.updateMatrixWorld();for(let F of i)F.updateMatrixWorld();let Z=c.getBoundingClientRect();Wc.set((C-Z.left)/Z.width*2-1,1-(q-Z.top)/Z.height*2),Si.setFromCamera(Wc,t);let le=1/0,ce=null;for(let F of P()){if(F.material.transparent||!A(F))continue;let te=F.geometry,J=te.attributes.position.array,ue=F.userData.parts,Ae=F.material.side===Xt;hl.copy(F.matrixWorld).invert(),Hn.copy(Si.ray.origin).applyMatrix4(hl);{let ae=hl.elements,w=Si.ray.direction;zt.set(ae[0]*w.x+ae[4]*w.y+ae[8]*w.z,ae[1]*w.x+ae[5]*w.y+ae[9]*w.z,ae[2]*w.x+ae[6]*w.y+ae[10]*w.z)}let Re=(ae,w)=>{if(ae>t.near&&ae<le&&s(F,Qr.copy(Si.ray.direction).multiplyScalar(ae).add(Si.ray.origin)))le=ae,ce={m:F,who:w}};if(ue){let ae=te.index?.array;for(let w=0;w<ue.n;w++)if(Pv(ue.box,w,le)<le)for(let Se=ue.at[2*w],Pe=Se+ue.at[2*w+1];Se<Pe;Se+=3)Re(ae?ea(J,3*ae[Se],3*ae[Se+1],3*ae[Se+2],Ae):ea(J,3*Se,3*Se+3,3*Se+6,Ae),ue.id[w])}else{if(!te.boundingSphere)te.computeBoundingSphere();let ae=te.boundingSphere,w=Qr.copy(ae.center).sub(Hn).dot(zt)/zt.lengthSq();if(Qr.copy(zt).multiplyScalar(w).add(Hn).distanceToSquared(ae.center)>ae.radius**2)continue;let Se=te.index?.array,Pe=te.drawRange,De=Math.min(Se?Se.length:J.length/3,Pe.start+Pe.count);for(let me=Pe.start;me+2<De;me+=3)Re(Se?ea(J,3*Se[me],3*Se[me+1],3*Se[me+2],Ae):ea(J,3*me,3*me+3,3*me+6,Ae),null)}}if(!ce)return null;let Be=ce.who??S(ce.m),pe=r(Be,Qr.copy(Si.ray.direction).multiplyScalar(le).add(Si.ray.origin),t.position);return pe?{m:ce.m,who:pe,id:pe}:{...ce,id:Be}}let S=(C)=>C.userData.help||C.userData.layer;function x(C,q){let Z=new hn;for(let F in C.geometry.attributes)if(F==="position")Z.setAttribute(F,C.geometry.attributes[F]);if(Z.setIndex(C.geometry.index),!q)Z.setDrawRange(C.geometry.drawRange.start,C.geometry.drawRange.count);Z.boundingSphere=C.geometry.boundingSphere||(C.geometry.computeBoundingSphere(),C.geometry.boundingSphere);let le=C.material.clippingPlanes||null,ce=C.material.side,Be=ce+"|"+(le?le.length:0);if(!d.has(Be))d.set(Be,new es({color:16757575,transparent:!0,opacity:0.3,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4,clippingPlanes:le,side:ce,toneMapped:!1}));for(let[F,te]of q||[])Z.addGroup(F,te,0);let pe=new Ct(Z,q?[d.get(Be)]:d.get(Be));if(pe.userData.over=!0,pe.renderOrder=5,pe.visible=!1,pe.frustumCulled=C.frustumCulled,C.parent.add(pe),!C.matrixAutoUpdate)pe.matrixAutoUpdate=!1,pe.matrix.copy(C.matrix);else pe.position.copy(C.position),pe.quaternion.copy(C.quaternion),pe.scale.copy(C.scale);return pe}function E(C){if(o(C.id))return[];let q=C.who===null?C.m.uuid:C.id;if(m.has(q))return m.get(q);let Z=[];if(C.who===null)Z.push(x(C.m,null));else for(let le of P()){let ce=le.userData.parts,Be=[];if(!ce)continue;for(let pe=0;pe<ce.n;pe++)if(ce.id[pe]===C.id){let F=ce.at[2*pe],te=ce.at[2*pe+1],J=Be.at(-1);if(J&&J[0]+J[1]===F)J[1]+=te;else Be.push([F,te])}if(Be.length)Z.push(x(le,Be))}return m.set(q,Z),Z}function O(C,q,Z){let{offsetWidth:le,offsetHeight:ce}=h,pe=c.getBoundingClientRect(),F=Math.min(innerWidth,Math.max(pe.right,le+16))-8,te=innerHeight-8,J=Z?C-le/2:C+16,ue=Z?q-ce-22:q+20;if(J+le>F&&!Z)J=C-le-12;if(J=Math.max(8,Math.min(J,F-le)),ue+ce>te)ue=q-ce-14;if(ue<8)ue=Math.min(q+22,te-ce);h.style.transform=`translate(${Math.round(J)}px,${Math.round(ue)}px)`}function V(C){h.replaceChildren();let q=document.createElement("b");q.textContent=C[0],h.append(q);for(let[Z,le]of[[1,"veta"],[2,"jistota"]])if(C[Z]){let ce=document.createElement("span");ce.className=le,ce.textContent=C[Z],h.append(ce)}h.hidden=!1}function N(){if(clearTimeout(v),h.dataset.kind)delete h.dataset.kind,h.hidden=!0;if(y){for(let C of y.l)C.visible=!1;y=null,l()}}function K(C,q,Z){let le=performance.now(),ce=B(C,q),Be=ce&&a(ce.id);if(R=performance.now(),Q.ms=R-le,!Be)return N();let pe=ce.who===null?ce.m.uuid:ce.id;if(y?.own!==pe){N();let F=E(ce);for(let te of F)te.visible=!0;y={own:pe,l:F,id:ce.id},V(Be),h.dataset.kind="cast",l()}O(C,q,Z)}c.addEventListener("pointermove",(C)=>{if(C.pointerType==="touch"||T||C.buttons)return;f=C.clientX,p=C.clientY,clearTimeout(v),v=setTimeout(K,y?Math.max(0,50-(performance.now()-R)):160,f,p)}),c.addEventListener("pointerleave",N),c.addEventListener("wheel",N,{passive:!0}),c.addEventListener("pointerdown",(C)=>{b=[C.clientX,C.clientY,C.pointerType],clearTimeout(v)}),n.addEventListener("start",()=>T=!0),n.addEventListener("end",()=>T=!1),n.addEventListener("change",()=>{if(T)N()}),c.addEventListener("click",(C)=>{if(!b||Math.hypot(C.clientX-b[0],C.clientY-b[1])>6)return;let q=b[2]!=="mouse";if(K(C.clientX,C.clientY,q),q&&y)v=setTimeout(N,9000)}),addEventListener("keydown",(C)=>{if(C.key==="Escape")N()}),addEventListener("blur",N),addEventListener("pointerdown",(C)=>{if(C.target!==c)N()},!0);function W(C){let q=()=>{N(),V([C.getAttribute("aria-label")]),h.dataset.kind="tlacitko";let Z=C.getBoundingClientRect(),{offsetWidth:le,offsetHeight:ce}=h;h.style.transform=`translate(${Math.round(Math.min(Math.max(8,Z.left+Z.width/2-le/2),innerWidth-le-8))}px,${Math.round(Z.bottom+ce+14>innerHeight?Z.top-ce-8:Z.bottom+8)}px)`};C.addEventListener("pointerenter",(Z)=>{if(Z.pointerType==="mouse"&&!C.disabled)clearTimeout(v),v=setTimeout(q,350)}),C.addEventListener("focus",()=>{if(C.matches(":focus-visible"))q()});for(let Z of["pointerleave","blur","click"])C.addEventListener(Z,N)}let Q={pick:B,show:K,hide:N,button:W,ms:0,roots(C){if(N(),i=C,I=null,!u.has(C[0]))u.set(C[0],new Map);m=u.get(C[0])},get id(){return y?.id??null},get count(){return P().length}};return Q}var Iv=[1,60,1440,86400];var Dv={cs:"cs-CZ",en:"en-GB",de:"de-DE"},ti={pause:["Pozastavit","Pause","Anhalten"],start:["Spustit","Start","Starten"],speed:["Rychlost času","Speed of time","Geschwindigkeit der Zeit"],perday:["den/s","day/s","Tag/s"],moments:["Nastavit čas","Set the time","Zeit einstellen"],now:["Aktuální čas","Current time","Aktuelle Zeit"],service:["Uvedení do provozu","Put into service","Inbetriebnahme"],design:["Datum návrhu","Date of the design","Datum des Entwurfs"],when:["Datum a hodina","Date and time","Datum und Uhrzeit"],date:["Datum","Date","Datum"],hour:["Hodina","Time","Uhrzeit"],kind:["Druh času","Kind of time","Art der Zeit"],m30:["−30 dnů","−30 days","−30 Tage"],m1:["−1 den","−1 day","−1 Tag"],p1:["+1 den","+1 day","+1 Tag"],p30:["+30 dnů","+30 days","+30 Tage"],help:["Nápověda","Help","Hilfe"],done:["Zavřít","Close","Schließen"],hNow:["nastaví dnešní den a hodinu, čas pak běží dál","sets today’s date and time, and time runs on","stellt den heutigen Tag und die Uhrzeit ein, die Zeit läuft dann weiter"],hService:["nastaví den, kdy orloj začal sloužit; co o něm víme, je v ovládání","sets the day the clock came into use; the controls tell what is known about it","stellt den Tag ein, an dem die Uhr in Dienst ging; was darüber bekannt ist, steht in der Steuerung"],hDesign:["nastaví den, ke kterému se návrh váže; orloj podle něj nevznikl","sets the day connected with the design; the clock was never built to it","stellt den Tag ein, mit dem der Entwurf verbunden ist; gebaut wurde die Uhr danach nie"],hDrag:["Tažení","Dragging","Ziehen"],hDragT:["otáčí pohledem, dvěma prsty nebo pravým tlačítkem ho posunete","turns the view; two fingers or the right button move it","dreht die Ansicht, mit zwei Fingern oder der rechten Taste verschieben Sie sie"],hWheel:["Kolečko","Wheel","Mausrad"],hWheelT:["přiblíží a oddálí","zooms in and out","vergrößert und verkleinert"],hOver:["Najetí myší","Pointing","Zeigen"],hOverT:["po chvilce řekne, co část ukazuje nebo koho představuje, na telefonu klepněte","after a moment tells what a part shows or whom it represents; on a phone, tap","sagt nach einem Augenblick, was ein Teil zeigt oder wen er darstellt, auf dem Telefon tippen"],hSpace:["Mezerník","Space","Leertaste"],hSpaceT:["zastaví a pustí čas","stops and starts time","hält die Zeit an und startet sie"],hArrows:["předchozí a další zastávka","previous and next stop","vorige und nächste Station"],hO:["ovládání","controls","Steuerung"],hF:["celá obrazovka","full screen","Vollbild"]},Zc={solar:[["Pravý sluneční čas, od hodinek se liší.","True solar time, it differs from your watch.","Wahre Sonnenzeit, sie weicht von Ihrer Uhr ab."],["Hodiny ukazují pravý sluneční čas v Olomouci: ve dvanáct je Slunce nejvýš. Od dnešních hodinek se liší až o půl hodiny, v létě o další hodinu.","The dials show the true solar time of Olomouc: at twelve the Sun is highest. It differs from the watch by up to half an hour, in summer by one hour more.","Die Zifferblätter zeigen die wahre Sonnenzeit von Olmütz: Um zwölf steht die Sonne am höchsten. Sie weicht von der heutigen Uhr um bis zu einer halben Stunde ab, im Sommer um eine weitere Stunde."]],zone:[["Středoevropský čas bez letního posunu.","Central European Time without summer time.","Mitteleuropäische Zeit ohne Sommerzeit."],["Který čas orloj ukazoval, prameny nepíšou. Model počítá se středoevropským časem bez letního posunu, v létě je proto o hodinu pozadu za dnešními hodinkami.","The sources do not say which time the clock kept. The model uses Central European Time without summer time, so in summer it is an hour behind today’s watches.","Welche Zeit die Uhr zeigte, sagen die Quellen nicht. Das Modell rechnet mit mitteleuropäischer Zeit ohne Sommerzeit, im Sommer geht es daher eine Stunde hinter heutigen Uhren."]],watch:[["Čas dnešních hodinek v Olomouci.","The time of today’s watches in Olomouc.","Die Zeit heutiger Uhren in Olmütz."],["Model jde podle dnešních hodinek v Olomouci: středoevropský čas, v létě letní.","The model follows today’s watches in Olomouc: Central European Time, in summer summer time.","Das Modell folgt den heutigen Uhren in Olmütz: mitteleuropäische Zeit, im Sommer Sommerzeit."]],mean:[["Místní střední čas, nastavený podle dnešních hodinek.","Local mean time, set by today’s watches.","Mittlere Ortszeit, nach heutigen Uhren gestellt."],["Návrh počítá s místním středním časem olomouckým. Aktuální čas jen přebírá údaj dnešních hodinek v Olomouci. Skutečný místní čas by byl v zimě o 9 minut napřed, v létě o 51 minut pozadu.","The design reckons with the local mean time of Olomouc. The current time merely takes over what today’s watches in Olomouc show. The real local time would be 9 minutes ahead in winter and 51 minutes behind in summer.","Der Entwurf rechnet mit der mittleren Ortszeit von Olmütz. Die aktuelle Zeit übernimmt nur, was heutige Uhren in Olmütz zeigen. Die wirkliche Ortszeit ginge im Winter 9 Minuten vor und im Sommer 51 Minuten nach."]],local:[["Místní střední čas Olomouce, od hodinek se liší.","Local mean time of Olomouc, it differs from your watch.","Mittlere Ortszeit von Olmütz, sie weicht von Ihrer Uhr ab."],["Kterým časem se měl orloj řídit, nevíme. Model počítá s místním středním časem Olomouce. Proti dnešním hodinkám je v zimě o 9 minut napřed, v létě o 51 minut pozadu.","Which time the clock was to keep is not known. The model uses the local mean time of Olomouc. Compared with today’s watches it is 9 minutes ahead in winter and 51 minutes behind in summer.","Nach welcher Zeit die Uhr gehen sollte, wissen wir nicht. Das Modell rechnet mit der mittleren Ortszeit von Olmütz. Gegenüber heutigen Uhren geht es im Winter 9 Minuten vor und im Sommer 51 Minuten nach."]]},cl={1575:{at:[1575,9,28,10.25],kind:"solar",word:"service",line:["Zástupné datum. Astroláb vznikl v letech 1573 až 1575, den neznáme.","A stand-in date. The astrolabe was made from 1573 to 1575, the day is not known.","Ein Ersatzdatum. Das Astrolabium entstand von 1573 bis 1575, der Tag ist nicht bekannt."],more:["Smlouva s Paulem Fabriciem je z července 1573, nový astroláb pochází z let 1573 až 1575. Kdy orloj začal jít, nevíme. Datum 28. září 1575 i hodina 10.15 jsou zvolené. Počítáme podle dnešního kalendáře, tehdy se psalo 18. září.","The contract with Paul Fabricius dates from July 1573, the new astrolabe from 1573 to 1575. When the clock began to run is not known. The date, 28 September 1575, and the hour, 10:15, are chosen. We count by today’s calendar; at the time people wrote 18 September.","Der Vertrag mit Paul Fabricius ist vom Juli 1573, das neue Astrolabium stammt aus den Jahren 1573 bis 1575. Wann die Uhr in Gang kam, wissen wir nicht. Das Datum 28. September 1575 und die Uhrzeit 10.15 sind gewählt. Wir rechnen nach dem heutigen Kalender, damals schrieb man den 18. September."]},1662:{at:[1662,9,28,10.25],kind:"solar",word:"service",line:["Zástupné datum. Oprava je z let 1661 až 1662, den neznáme.","A stand-in date. The repair dates from 1661 to 1662, the day is not known.","Ein Ersatzdatum. Die Reparatur stammt von 1661 bis 1662, der Tag ist nicht bekannt."],more:["Orloj byl opravený v letech 1661 až 1662. Který den začal znovu jít, nevíme, a spodní část byla ještě v březnu 1664 nehotová. Datum 28. září 1662 i hodina 10.15 jsou zvolené.","The clock was repaired from 1661 to 1662. The day it began to run again is not known, and the lower part was still unfinished in March 1664. The date, 28 September 1662, and the hour, 10:15, are chosen.","Die Uhr wurde von 1661 bis 1662 repariert. An welchem Tag sie wieder in Gang kam, wissen wir nicht, und der untere Teil war noch im März 1664 unfertig. Das Datum 28. September 1662 und die Uhrzeit 10.15 sind gewählt."]},1747:{at:[1747,8,26,10.25],kind:"solar",word:"service",line:["Zástupné datum, den vjezdu kardinála Troyera. Kdy orloj začal jít, nevíme.","A stand-in date, the day Cardinal Troyer entered the town. When the clock began to run is not known.","Ein Ersatzdatum, der Tag des Einzugs von Kardinal Troyer. Wann die Uhr in Gang kam, wissen wir nicht."],more:["Den spuštění neznáme. V lednu 1747 stroje ještě nebyly hotové. Tlačítko proto nastaví 26. srpen 1747, kdy do Olomouce vjel kardinál Troyer. Hodina 10.15 je zvolená.","The day the clock was started is not known. In January 1747 the movements were not finished yet. The button therefore sets 26 August 1747, when Cardinal Troyer entered Olomouc. The hour, 10:15, is chosen.","Der Tag der Inbetriebnahme ist nicht bekannt. Im Januar 1747 waren die Werke noch nicht fertig. Die Schaltfläche stellt deshalb den 26. August 1747 ein, an dem Kardinal Troyer in Olmütz einzog. Die Uhrzeit 10.15 ist gewählt."]},1811:{at:[1811,7,30,10.25],kind:"solar",word:"service",line:["Červenec 1811, den neznáme. Nastavený je 30. červenec, den prohlídky znalců.","July 1811, the day is not known. The date set is 30 July, the day of an inspection by experts.","Juli 1811, der Tag ist nicht bekannt. Eingestellt ist der 30. Juli, der Tag einer Prüfung durch Sachverständige."],more:["Podle kalendáře Jurende na rok 1813 Briegel opravu dokončil v červenci 1811, den neuvádí. Tlačítko nastaví 30. červenec, kdy znalci zkoumali, jak orloj závisí na věžních hodinách. Hodina 10.15 je zvolená.","According to Jurende’s calendar for 1813 Briegel finished the repair in July 1811; it does not give the day. The button sets 30 July, when experts examined how the clock depended on the tower clock. The hour, 10:15, is chosen.","Nach Jurendes Kalender für 1813 vollendete Briegel die Wiederherstellung im Juli 1811, den Tag nennt er nicht. Die Schaltfläche stellt den 30. Juli ein, an dem Sachverständige prüften, wie die Kunstuhr von der Turmuhr abhing. Die Uhrzeit 10.15 ist gewählt."]},1832:{at:[1832,9,28,12],kind:"solar",word:"design",line:["Den, kterým je výkres datovaný. Orloj podle něj nevznikl.","The day written on the drawing. The clock was never built to it.","Der Tag, der auf der Zeichnung steht. Gebaut wurde die Uhr danach nie."],more:["Ludwig Leowille datoval výkres líce i řez strojem 28. září 1832. Podle literatury se návrh neuskutečnil, žádné uvedení do provozu proto není. Hodina dvanáct je zvolená, ručky na výkresu neukazují jeden okamžik.","Ludwig Leowille dated both the drawing of the front and the section of the movement 28 September 1832. According to the literature the design was not carried out, so it was never put into service. The hour, twelve, is chosen; the hands on the drawing do not show a single moment.","Ludwig Leowille datierte die Zeichnung der Schauseite und den Schnitt durch das Werk auf den 28. September 1832. Nach der Literatur wurde der Entwurf nicht ausgeführt, eine Inbetriebnahme gab es also nicht. Die Uhrzeit zwölf ist gewählt, die Zeiger auf der Zeichnung zeigen keinen einheitlichen Augenblick."]},1866:{at:[1866,6,10,12],kind:"watch",word:"design",line:["Den Holubovy nabídky. Orloj podle ní nevznikl.","The day of Holub’s offer. The clock was never built to it.","Der Tag von Holubs Angebot. Gebaut wurde die Uhr danach nie."],more:["Holub poslal nabídku 10. června 1866. Orloj podle ní nevznikl, žádné uvedení do provozu proto není. Hodina dvanáct je zvolená.","Holub sent his offer on 10 June 1866. The clock was never built to it, so it was never put into service. The hour, twelve, is chosen.","Holub schickte sein Angebot am 10. Juni 1866. Gebaut wurde die Uhr danach nie, eine Inbetriebnahme gab es also nicht. Die Uhrzeit zwölf ist gewählt."]},"1866-prokes":{at:[1866,2,25,10.25],kind:"local",word:"design",line:["Den zprávy o Prokešově nabídce. Orloj podle ní nevznikl.","The day of the report on Prokeš’s offer. The clock was never built to it.","Der Tag des Berichts über Prokešs Angebot. Gebaut wurde die Uhr danach nie."],more:["Dřevěný model datovaný není. Komise 25. února 1866 psala o Prokešově nabídce na opravu orloje a doporučila pozvat Holuba. Že k nabídce patřil právě tento model, je domněnka: kalendář na něm začíná až rokem 1870. Hodina 10.15 je zvolená.","The wooden model is not dated. On 25 February 1866 the committee reported on Prokeš’s offer to repair the clock and recommended inviting Holub. That this model belonged to the offer is conjecture: its calendar does not begin until 1870. The hour, 10:15, is chosen.","Das Holzmodell ist nicht datiert. Am 25. Februar 1866 berichtete die Kommission über Prokešs Angebot, die Uhr zu reparieren, und empfahl, Holub einzuladen. Dass gerade dieses Modell zum Angebot gehörte, ist eine Vermutung: Der Kalender darauf beginnt erst mit dem Jahr 1870. Die Uhrzeit 10.15 ist gewählt."]},1881:{at:[1881,11,29,10.133333333333333],kind:"mean",word:"design",line:["Den Holubova dopisu o návrhu. Orloj podle něj nevznikl.","The day of Holub’s letter on the design. The clock was never built to it.","Der Tag von Holubs Brief zum Entwurf. Gebaut wurde die Uhr danach nie."],more:["Holub 29. listopadu 1881 psal purkmistrovi, jak práce na návrhu pokračuje. Odevzdat ho měl do konce roku. Orloj podle něj nevznikl, žádné uvedení do provozu proto není. Hodina 10.08 je zvolená.","On 29 November 1881 Holub wrote to the mayor how the work on the design was going. He was to deliver it by the end of the year. The clock was never built to it, so it was never put into service. The hour, 10:08, is chosen.","Am 29. November 1881 schrieb Holub dem Bürgermeister, wie die Arbeit am Entwurf vorangeht. Abliefern sollte er ihn bis zum Jahresende. Gebaut wurde die Uhr danach nie, eine Inbetriebnahme gab es also nicht. Die Uhrzeit 10.08 ist gewählt."]},1898:{at:[1898,5,22,10.25],kind:"zone",word:"service",line:["Den slavnostního odhalení. Hodina je zvolená.","The day of the ceremonial unveiling. The hour is chosen.","Der Tag der feierlichen Enthüllung. Die Uhrzeit ist gewählt."],more:["Orloj byl odhalen v neděli 22. května 1898. V kolik hodin, prameny, které známe, nepíšou. Čas 10.15 je zvolený.","The clock was unveiled on Sunday 22 May 1898. The sources we know do not give the hour. The time 10:15 is chosen.","Die Uhr wurde am Sonntag, dem 22. Mai 1898, enthüllt. Die Stunde nennen die uns bekannten Quellen nicht. Die Uhrzeit 10.15 ist gewählt."]},1926:{at:[1926,7,1,10.25],kind:"zone",word:"service",line:["Zástupné datum. Přemalba je z let 1925 až 1927, den neznáme.","A stand-in date. The repainting dates from 1925 to 1927, the day is not known.","Ein Ersatzdatum. Die Neubemalung stammt von 1925 bis 1927, der Tag ist nicht bekannt."],more:["Jano Köhler orloj přemaloval v letech 1925 až 1927. Kdy byla nová podoba předána, nevíme. Datum 1. července 1926 i hodina 10.15 jsou zvolené.","Jano Köhler repainted the clock from 1925 to 1927. When the new state was handed over is not known. The date, 1 July 1926, and the hour, 10:15, are chosen.","Jano Köhler bemalte die Uhr in den Jahren 1925 bis 1927 neu. Wann die neue Fassung übergeben wurde, wissen wir nicht. Das Datum 1. Juli 1926 und die Uhrzeit 10.15 sind gewählt."]},1955:{at:[1955,5,9,11],kind:"watch",word:"service",line:["Slavnostní odhalení v 11 hodin, podle knihy Jana Drábka.","The ceremonial unveiling at 11 o’clock, according to the book by Jan Drábek.","Die feierliche Enthüllung um 11 Uhr, nach dem Buch von Jan Drábek."],more:["Orloj byl odhalen v pondělí 9. května 1955 v 11 hodin dopoledne. Datum i hodinu uvádí Jan Drábek v knize Olomoucký orloj z roku 1957.","The clock was unveiled on Monday 9 May 1955 at 11 in the morning. Both the date and the hour come from Jan Drábek’s book Olomoucký orloj of 1957.","Die Uhr wurde am Montag, dem 9. Mai 1955, um 11 Uhr vormittags enthüllt. Datum und Uhrzeit nennt Jan Drábek in seinem Buch Olomoucký orloj von 1957."]},2027:{at:[2026,12,31,15.25],kind:"watch",word:"design",line:["Den, kdy si orloj vymyslela umělá inteligence. Nikdy nevznikl.","The day artificial intelligence made the clock up. It was never built.","Der Tag, an dem sich eine künstliche Intelligenz die Uhr ausdachte. Gebaut wurde sie nie."],more:["Orloj 2027 je vymyšlený. Umělá inteligence ho navrhla 31. prosince 2026 odpoledne, nikdy nevznikl a nikdo ho stavět nechce. Hodina 15.15 je zvolená.","The clock of 2027 is invented. Artificial intelligence designed it on the afternoon of 31 December 2026; it was never built and nobody means to build it. The hour, 15:15, is chosen.","Die Uhr von 2027 ist erfunden. Eine künstliche Intelligenz entwarf sie am Nachmittag des 31. Dezember 2026; gebaut wurde sie nie, und niemand hat es vor. Die Uhrzeit 15.15 ist gewählt."]}},tb=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Prague",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23"});var nt=(e,t={},...n)=>{let i=document.createElement(e);for(let s in t)if(s in i)i[s]=t[s];else i.setAttribute(s,t[s]);return i.append(...n),i},qc=(e,t)=>(e%t+t)%t,zv=(e,t,n)=>Math.min(n,Math.max(t,e)),ta=(e)=>String(e).padStart(2,"0");function Yc({lang:e,id:t,day:n,date:i,low:s,high:r,now:a,moved:o,step:l,keys:h=[],plain:c,still:d,from:u=s,speed:m=1}){let y=(j)=>document.querySelector(j),v=(j)=>e()==="cs"?j.replace(/(^|[\s(„])((?:[kosuvzaiKOSUVZAI] )+)/g,(ne,ze,je)=>ze+je.replace(/ /g," ")):j,f=(j)=>v(j[{cs:0,en:1,de:2}[e()]]),p=!c&&!d,R=()=>{let[j,ne,ze,je]=cl[t()].at;return n(j,ne,ze)+je/24},b=p?a():u,T=!d&&!matchMedia("(prefers-reduced-motion: reduce)").matches,I=p?"now":"",A=0,P=[],B=(j,ne)=>(P.push([j,ne]),j),S=(j,ne)=>(j.onclick=ne,j),x=(j)=>{T=j&&!d,W.textContent=f(ti[T?"pause":"start"])},E=(j)=>{m=j;for(let ne of ce)ne.setAttribute("aria-pressed",+ne.dataset.speed===j)},O=(j)=>{if(I=j,!p)return;let ne=cl[t()];q.setAttribute("aria-pressed",j==="now"),Z.setAttribute("aria-pressed",j==="own"),le.textContent=f(j==="own"?ne.line:Zc[ne.kind][0])},V=(j,ne)=>{b=zv(j,s,r),me(ne),o(b,ne)},N=(j)=>{O(""),V(j,!0)},K=(j)=>{O(j),E(1),x(!0),V(j==="now"?a():R(),!0)},W=S(nt("button",{id:"hrat",className:"hlavni"}),()=>x(!T)),Q=nt("span",{id:"den"}),C=nt("span",{id:"hodina"}),q=S(B(nt("button",{id:"dnes"}),"now"),()=>K("now")),Z=S(nt("button",{id:"puvodni"}),()=>K("own")),le=nt("p",{id:"okamzik","aria-live":"polite"}),ce=Iv.map((j)=>{let ne=S(nt("button",{textContent:j+"×"}),()=>{E(j),x(!0)});return ne.dataset.speed=j,ne}),Be=(j,ne,...ze)=>{let je=nt("div",{id:j,className:"dily",role:"group"},...ze);return je.dataset.word=ne,je},pe=[...p?[Be("okamziky","moments",q,Z)]:[],Be("rychlost","speed",...ce)];y("#ovladac").prepend(W,...pe.slice(0,-1),nt("div",{id:"cas"},Q,C),pe.at(-1),...p?[le]:[]);let F=nt("input",{type:"date",id:"datum"}),te=nt("input",{type:"time",id:"hodiny"}),J=nt("p",{id:"druh",className:"pozn"}),ue=nt("p",{id:"okamzik-vic",className:"pozn"});if(p){let j=(ne)=>i(ne).toISOString().slice(0,10);F.min=j(s),F.max=j(r),F.oninput=()=>{let[ne,ze,je]=F.value.split("-").map(Number),Qe=ze&&je?n(ne,ze,je):NaN;if(Qe>=Math.floor(s)&&Qe<=r)N(Qe+qc(b,1))},te.oninput=()=>{let[ne,ze]=te.value.split(":").map(Number);if(ze>=0)N(Math.floor(b)+(ne*60+ze)/1440)},y("#kdy").append(B(nt("h3"),"when"),nt("div",{className:"pole"},B(nt("label",{htmlFor:"datum"}),"date"),F,B(nt("label",{htmlFor:"hodiny"}),"hour"),te),nt("div",{className:"rada ctyri",style:"margin-top:.6rem"},...[[-30,"m30"],[-1,"m1"],[1,"p1"],[30,"p30"]].map(([ne,ze])=>{let je=S(B(nt("button"),ze),()=>N(b+ne));return je.dataset.add=ne,je})),J,ue)}else y("#kdy").hidden=!0;let Ae=y("#napoveda>dl"),Re=(...j)=>nt("dt",{},...j.flatMap((ne,ze)=>ze?[" ",nt("kbd",{textContent:ne})]:[ne.nodeType?ne:nt("kbd",{textContent:ne})])),ae=(j,ne)=>Ae.append(j.tagName==="DT"?j:nt("dt",{},j),typeof ne==="string"?B(nt("dd"),ne):ne),w=(j)=>B(nt("dt"),j);ae(w("hDrag"),"hDragT"),ae(w("hWheel"),"hWheelT");for(let j of[...Ae.children].slice(-4))j.className="mys";ae(w("hOver"),"hOverT");let Se=nt("dt"),Pe=nt("dd");if(p)ae(w("now"),"hNow"),Ae.append(Se,Pe);if(!d)ae(Re(B(nt("kbd"),"hSpace")),"hSpaceT");ae(Re("←","→"),"hArrows");let De=h.map(([j,ne])=>{let ze=nt("dd");return ae(Re(j),ze),[ze,ne]});ae(Re("O"),"hO"),ae(Re("F"),"hF"),B(y("#napoveda>h2"),"help"),B(y("#napoveda form button"),"done"),addEventListener("keydown",(j)=>{let ne=document.activeElement,ze=j.key.toLowerCase(),je=h.find((Qe)=>Qe[0].toLowerCase()===ze);if(j.ctrlKey||j.metaKey||j.altKey||/INPUT|TEXTAREA|SELECT/.test(ne.tagName)||y("#napoveda").open)return;if(j.code==="Space"&&ne.tagName!=="BUTTON")x(!T);else if(ze==="arrowright")l(1);else if(ze==="arrowleft")l(-1);else if(ze==="o")y("#panel-btn").click();else if(ze==="f")y("#cela").click();else if(je)je[2]();else return;j.preventDefault()});function me(j){let ne=performance.now();if(!j&&ne-A<120)return;A=ne;let ze=(ie,X,xe)=>{if(ie[X]!==xe)ie[X]=xe};if(d)return;if(c)return ze(C,"textContent",c(b));let je=b+0.000000011574074074074074,Qe=Math.floor(qc(je,1)*86400),M=Math.floor(Qe/3600),g=Math.floor(Qe/60)%60,U=i(je),Y=(ie)=>U.toLocaleDateString(Dv[e()],{...ie,timeZone:"UTC"});if(ze(C,"textContent",`${M}:${ta(g)}:${ta(Qe%60)}`),ze(Q,"textContent",Y({day:"numeric",month:"short",year:"numeric"})),ze(y("#h-datum"),"textContent",Y({weekday:"long",day:"numeric",month:"long",year:"numeric"})),document.activeElement!==F)ze(F,"value",U.toISOString().slice(0,10));if(document.activeElement!==te)ze(te,"value",`${ta(M)}:${ta(g)}`)}function tt(){for(let[j,ne]of P)j.textContent=f(ti[ne]);for(let[j,ne]of De)j.textContent=f(ne);for(let j of pe)j.setAttribute("aria-label",f(ti[j.dataset.word]));if(ce.at(-1).textContent=f(ti.perday),p){let j=cl[t()];Z.textContent=Se.textContent=f(ti[j.word]),Pe.textContent=f(ti[j.word==="design"?"hDesign":"hService"]);for(let[ne,ze,je]of[[J,ti.kind,Zc[j.kind][1]],[ue,ti[j.word],j.more]])ne.replaceChildren(nt("b",{textContent:f(ze)+": "}),f(je))}O(I),x(T),me(!0)}return E(m),{play:x,speeds:E,go:N,words:tt,get D(){return b},get run(){return T},get speed(){return m},get lit(){return I},state(){if(I==="own")V(R(),!0);tt()},tick(j){if(I&&T&&m!==1)O("");if(I==="now"&&!T&&Math.abs(a()-b)>0.0006944444444444445)O("");if(!T)return!1;let ne=I==="now"?a():b+j*m/86400;if(ne>r)x(!1);return V(ne),!0}}}function dl(e){e.style.removeProperty("--radek");let t=document.createRange();t.selectNodeContents(e);let n=[...t.getClientRects()];if(n.length>1)e.style.setProperty("--radek",Math.ceil(Math.max(...n.map((i)=>i.right))-Math.min(...n.map((i)=>i.left))+1)+"px")}var Lv={1575:1575,1662:1662,1747:1747,"1881-gotika":1881,1881:1881,1898:1898,1926:1926,2027:2027},as={music:["Hudba","Music","Musik"],sounds:["Hudba hraje","Music is playing","Musik läuft"],pieces:["Skladby","Pieces","Stücke"],made:["Zvuk vytváří prohlížeč výpočtem, není to nahrávka.","The sound is computed by the browser, it is not a recording.","Den Klang berechnet der Browser, es ist keine Aufnahme."],loading:["Načítám hudbu…","Loading the music…","Musik wird geladen…"],failed:["Hudbu se nepodařilo načíst.","The music could not be loaded.","Die Musik konnte nicht geladen werden."],again:["Zkusit znovu","Try again","Erneut versuchen"]},Kc={"1881-gotika":["Zvonkohru s 37 zvony navrhl až na podzim 1881 k renesančnímu líci, u gotického návrhu je tedy domněnkou i ona.","He designed the carillon of 37 bells only in the autumn of 1881 for the Renaissance front, so with the Gothic design the carillon itself is a conjecture too.","Das Glockenspiel mit 37 Glocken entwarf er erst im Herbst 1881 für die Renaissancefassade, beim gotischen Entwurf ist also auch das Glockenspiel selbst eine Vermutung."]};var qt=(e,t,...n)=>{let i=Object.assign(document.createElement(e),t);return i.append(...n),i},Jc=(e)=>{let t=document.createElementNS("http://www.w3.org/2000/svg","svg"),n=document.createElementNS("http://www.w3.org/2000/svg","path");return t.setAttribute("viewBox","0 0 24 24"),t.setAttribute("aria-hidden","true"),n.setAttribute("d",e),t.append(n),t};function $c({lang:e,id:t}){let n=(E)=>document.querySelector(E),i=document.documentElement,s=()=>({cs:0,en:1,de:2})[e()],r=(E)=>e()==="cs"?E.replace(/(^|[\s(„])((?:[kosuvzaiKOSUVZAI] )+)/g,(O,V,N)=>V+N.replace(/ /g," ")):E,a=(E)=>r(E[s()]),o=i.dataset.hudba,l=()=>o&&Lv[t()],h=qt("button",{id:"hudba-btn",className:"ikona",hidden:!0},Jc("M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z")),c=qt("button",{hidden:!0}),d=qt("div",{className:"list",hidden:!0}),u=null,m=null,y=!1,v=null,f=[],p=0;c.setAttribute("role","tab"),c.setAttribute("aria-selected","false"),c.dataset.tab="hudba",d.setAttribute("role","tabpanel"),d.dataset.panel="hudba",n("[data-tab=cas]").after(c),n("[data-panel=cas]").after(d),n("#panel-btn").after(h);let R=()=>c.getAttribute("aria-selected")==="true",b=()=>document.body.classList.contains("bez-panelu");h.onclick=()=>{if(!b()&&R())return n("#panel-btn").click();if(b())n("#panel-btn").click();c.click()},c.addEventListener("click",T);async function T(){if(u||m||!l())return;y=!1,m=import(new URL(o,document.baseURI).href),B();try{u=await m,v=u.music(),v.onchange=P}catch(E){console.error(E),y=!0}m=null,B()}let I=()=>v?.stop();function A(E){let O=v.playing;if(O&&O.piece===E)return I();try{if(navigator.audioSession)navigator.audioSession.type="playback"}catch{}v.play(l(),E)}function P(){cancelAnimationFrame(p);let E=v?.playing||null,O=a(as[E?"sounds":"music"]);if(h.classList.toggle("hraje",!!E),h.getAttribute("aria-label")!==O)h.setAttribute("aria-label",O);if(f.forEach(({b:V,p:N,bar:K},W)=>{let Q=E?.piece===W;if(V.getAttribute("aria-pressed")!==String(Q))V.setAttribute("aria-pressed",Q),N.setAttribute("d",Q?"M6 6h12v12H6z":"M7 4.5v15l12-7.5z");K.style.width=Q?Math.min(100,100*Math.max(0,E.at)/E.length)+"%":0}),E)p=requestAnimationFrame(P)}function B(){let E=l(),O=(N)=>qt("p",{className:"pozn",textContent:N});if(f=[],!E)return d.replaceChildren();if(!u){let N=qt("button",{textContent:a(as.again)});return N.onclick=T,d.replaceChildren(qt("section",{},O(a(as[y?"failed":"loading"])),...y?[qt("div",{className:"rada",style:"margin-top:.6rem"},N)]:[]))}let V=u.VERSIONS[E];f=V.pieces.map((N,K)=>{let[W,Q]=u.title(N,s()).split(" · "),C=Jc("M7 4.5v15l12-7.5z"),q=qt("i"),Z=qt("button",{className:"skladba"},C,qt("span",{textContent:r(W)}),...Q?[qt("small",{textContent:Q})]:[],q);return Z.setAttribute("aria-pressed","false"),Z.onclick=()=>A(K),{b:Z,bar:q,p:C.firstChild}}),d.replaceChildren(qt("section",{},qt("h3",{textContent:a(as.pieces)}),O(r(V.note[e()])),...Kc[t()]?[O(a(Kc[t()]))]:[],qt("div",{className:"skladby"},...f.map((N)=>N.b)),O(a(as.made)))),P()}function S(){c.textContent=a(as.music),B(),P()}function x(){I();let E=l();if(i.toggleAttribute("data-skladby",!!E),h.hidden=c.hidden=!E,!E&&R())n("[data-tab=cas]").click();if(S(),E&&R())T()}return document.addEventListener("visibilitychange",()=>{if(document.hidden)I()}),addEventListener("pagehide",I),{words:S,state:x,stop:I,get player(){return v}}}var Qc={title:["Barokní orloj v olomoucké radnici","The Baroque clock of the Olomouc town hall","Die barocke Uhr am Olmützer Rathaus"],back:["Všechny podoby orloje","All versions of the clock","Alle Fassungen der Uhr"],name1747:["Tereziánský orloj, 1747","The clock under Maria Theresa, 1747","Die Uhr unter Maria Theresia, 1747"],name1811:["Briegelův orloj, 1811","Briegel’s clock, 1811","Briegels Uhr, 1811"],over:["Orloj v olomoucké radnici","The clock of the Olomouc town hall","Die Uhr am Olmützer Rathaus"],states:["Podoba orloje","State of the clock","Zustand der Uhr"],loading:["Načítám model…","Loading the model…","Modell wird geladen…"],failed:["Model se nepodařilo načíst. Zkuste stránku obnovit.","The model could not be loaded. Please reload the page.","Das Modell konnte nicht geladen werden. Bitte die Seite neu laden."],ruler:["Vládce dne","Ruler of the day","Tagesregent"],sunin:["Slunce ve znamení","Sun in the sign of","Sonne im Zeichen"],age:["Stáří Měsíce","Age of the Moon","Mondalter"],controls:["Ovládání","Controls","Steuerung"],close:["Zavřít ovládání","Close the controls","Steuerung schließen"],parts:["Části ovládání","Parts of the controls","Teile der Steuerung"],theme:["Světlý nebo tmavý vzhled","Light or dark appearance","Helles oder dunkles Aussehen"],full:["Celá obrazovka","Full screen","Vollbild"],help:["Nápověda","Help","Hilfe"],tour:["Prohlídka","Tour","Rundgang"],stops:["Zastávky prohlídky","Stops of the tour","Stationen des Rundgangs"],prev:["Předchozí zastávka","Previous stop","Vorige Station"],next:["Další zastávka","Next stop","Nächste Station"],nth:["Zastávka {0} z {1}","Stop {0} of {1}","Station {0} von {1}"],note:["Polohy ručiček jsou dnešní výpočet, ne doklad o chodu původního stroje.","The positions of the hands are computed today; they are no evidence of how the original movement ran.","Die Stellungen der Zeiger sind heute berechnet und kein Beleg für den Gang des ursprünglichen Werks."],tabTime:["Čas","Time","Zeit"],tabModel:["O modelu","About the model","Zum Modell"],shows:["Co orloj právě ukazuje","What the clock shows now","Was die Uhr gerade zeigt"],rHour:["Hodina na astrolábu","Hour on the astrolabe","Stunde am Astrolabium"],rThird1747:["Naposledy odbilo","Last struck","Zuletzt geschlagen"],rThird1811:["Sekundy","Seconds","Sekunden"],rDay:["Den v kalendáři","Day in the calendar","Tag im Kalender"],rMoon:["Fáze Měsíce","Phase of the Moon","Mondphase"],whatis:["Co model ukazuje","What the model shows","Was das Modell zeigt"],moves:["Co se hýbe a co ne","What moves and what does not","Was sich bewegt und was nicht"],moves1:["Ručky, měsíční koule, síť hvězd, kalendář, kotouč vládců dnů a Měsíc v okně se otáčejí tak, jak to popisují prameny nebo jak plyne z dochovaných kusů. Kde se smysl nebo krok nezachoval, je zvolený dnes: kotouč vládců dnů například přeskakuje o půlnoci.","The hands, the Moon ball, the net of stars, the calendar, the disc of the rulers of the days and the Moon in the window turn as the sources describe or as follows from the surviving pieces. Where the sense or the step is not recorded it is a present-day choice: the disc of the rulers, for example, jumps at midnight.","Zeiger, Mondkugel, Sternennetz, Kalender, Scheibe der Tagesregenten und der Mond im Fenster drehen sich so, wie es die Quellen beschreiben oder wie es aus den erhaltenen Stücken folgt. Wo Drehsinn oder Schritt nicht überliefert sind, ist es eine heutige Wahl: Die Scheibe der Regenten springt zum Beispiel um Mitternacht."],moves2:["Figury, andělé a zvonky stojí. Prameny píšou, že se hýbaly, ale ne jak.","The figures, the angels and the bells stand still. The sources say that they moved, but not how.","Figuren, Engel und Glocken stehen still. Die Quellen schreiben, dass sie sich bewegten, aber nicht wie."],later:["Stav v roce 1863","The state in 1863","Der Zustand 1863"],credits:["Autor a použitá díla","Author and works used","Urheber und verwendete Werke"],author:["© 2026 David Knespl. Prameny: Vlastivědné muzeum v Olomouci (dochované kusy a fotografie orloje z roku 1863), popisy z let 1746 a 1813, akvarel J. V. Fischera z roku 1805.","© 2026 David Knespl. Sources: Regional Museum in Olomouc (surviving pieces and the photograph of the clock from 1863), descriptions of 1746 and 1813, a watercolour by J. V. Fischer of 1805.","© 2026 David Knespl. Quellen: Heimatkundliches Museum in Olmütz (erhaltene Stücke und die Fotografie der Uhr von 1863), Beschreibungen von 1746 und 1813, ein Aquarell von J. V. Fischer von 1805."],lib:["Prostor vykresluje knihovna three.js (licence MIT). Písmo na ciferníku vládců dnů je Yfrak od Yannise Haralambouse (licence SIL OFL 1.1).","The scene is drawn by the three.js library (MIT licence). The lettering on the dial of the rulers of the days is Yfrak by Yannis Haralambous (SIL OFL 1.1 licence).","Den Raum zeichnet die Bibliothek three.js (MIT-Lizenz). Die Schrift auf dem Zifferblatt der Tagesregenten ist Yfrak von Yannis Haralambous (Lizenz SIL OFL 1.1)."],hP:["přepne podobu 1747 a 1811","switches between 1747 and 1811","wechselt zwischen 1747 und 1811"],aGrille:["Odstranit mříž","Remove the railing","Gitter entfernen"],aGrilleBack:["Vrátit mříž","Put the railing back","Gitter zurücksetzen"],aHour:["Hodina za minutu","An hour a minute","Eine Stunde pro Minute"],aStrike:["Na celou hodinu","To the full hour","Zur vollen Stunde"],aMidnight:["Ukázat půlnoc","Show midnight","Mitternacht zeigen"],aDay:["Den za minutu","A day a minute","Ein Tag pro Minute"],aMonth:["O 30 dnů dál","30 days on","30 Tage weiter"],aMoon:["Den za sekundu","A day a second","Ein Tag pro Sekunde"],aWall:["Protější stěna","Opposite wall","Gegenüberliegende Wand"]};var ed=[["Slunce","the Sun","Sonne"],["Měsíc","the Moon","Mond"],["Mars","Mars","Mars"],["Merkur","Mercury","Merkur"],["Jupiter","Jupiter","Jupiter"],["Venuše","Venus","Venus"],["Saturn","Saturn","Saturn"]],td=[["Beran","Aries","Widder"],["Býk","Taurus","Stier"],["Blíženci","Gemini","Zwillinge"],["Rak","Cancer","Krebs"],["Lev","Leo","Löwe"],["Panna","Virgo","Jungfrau"],["Váhy","Libra","Waage"],["Štír","Scorpio","Skorpion"],["Střelec","Sagittarius","Schütze"],["Kozoroh","Capricorn","Steinbock"],["Vodnář","Aquarius","Wassermann"],["Ryby","Pisces","Fische"]],nd=[["nov","new Moon","Neumond"],["dorůstá","waxing crescent","zunehmende Sichel"],["první čtvrť","first quarter","erstes Viertel"],["dorůstá k úplňku","waxing gibbous","zunehmender Mond"],["úplněk","full Moon","Vollmond"],["ubývá po úplňku","waning gibbous","abnehmender Mond"],["poslední čtvrť","last quarter","letztes Viertel"],["ubývá","waning crescent","abnehmende Sichel"]];var sn=Math.PI/180;var id=86400000,xn=(e,t)=>(e%t+t)%t,st=(e)=>Math.sin(e*sn),Us=(e)=>Math.cos(e*sn),os=(e,t,n,i=0)=>(Date.UTC(2000,t-1,n)+(Date.UTC(e,t-1,n)-Date.UTC(2000,t-1,n))-Date.UTC(2000,0,1))/86400000+i/24,Ns=(e)=>new Date(Date.UTC(2000,0,1)+Math.floor(e)*86400000);var ul=[[/^sd_dno/,"podlaha"],[/^sd_rad_cifernik/,"veznihodiny"],[/^sd_rad_(vezicka|zvonicka|helma|krajka|ochoz|okno_veze|chrlic)/,"vez"],[/^sd_rad_(kram|napis|pilir|bok_kramu|okenice|poprsen|terasa|orel)/,"kram"],[/^sd_rad_(okno|okenka|sklo|vikyr)/,"okno"],[/^sd_rad_(tasky|hreben|uzlabi|vetrak|bedneni|podbiti|zlab)/,"strecha"],[/^sd_rad_/,"radnice"],[/^sd_(stit|svitek|fronton|jehlan|podstavec_|koule_|vaza|krytina_f|lem_stitu|lista_stitu|pas_stitu|pata_stitu|oval_stitu|rimsa_frontonu|telo_rimsy_stitu)/,"stitu"],[/^sd_/,"portal"]],ab=[[/^mriz_/,"mriz"],...ul,[/^ciselnik_ctvrti/,"ctvrti"],[/^ciselnik_hodiny/,"hodiny"],[/^ciselnik_(udery|vteriny)/,"treti"],[/^rucka_hodin/,"r_hodin"],[/^rucka_ctvrti/,"r_ctvrti"],[/^rucka_(uderu|vterin)|^rucka_naboj_1/,"r_treti"],[/^regenti/,"regenti"],[/^kotouc_dne/,"den"],[/^prsten_/,"prsten"],[/^deska_s_mapou/,"mapa"],[/^pole_stred/,"pole"],[/^rete_(kostra|zaplata|pasek|podlozky|nyty_zezadu)/,"kostra"],[/^rete/,"rete"],[/^rucka_slunecni|^slunce_/,"r_slunce"],[/^mesic_koule/,"mkoule"],[/^rucka_mesicni_(kolo|hridel|pouzdro|deska|kryt_kola)/,"prevod"],[/^rucka_mesicni/,"r_mesic"],[/^naboj_rucek/,"naboj"],[/^kalendar_kruh|^kalendar_ruzice/,"kalendar"],[/^kalendar_/,"kalram"],[/^ukazatel/,"ukazatel"],[/^napis_na_soklu|^ram_napisu/,"napis"],[/^sokl/,"sokl"],[/^andel_/,"andel"],[/^kladivko/,"kladivko"],[/^zvonek/,"zvonek"],[/^oblacek/,"oblacek"],[/^portret/,"portret"],[/^rok_/,"rok"],[/^mesic_kryt/,"kryt"],[/^mesic_tvar/,"lunatvar"],[/^mesic_(kotouc|hvezdy|kolo|naboj|osa|otvor)/,"luna"],[/^mesic_/,"mesram"],[/^busta_Augustus/,"augustus"],[/^busta_Caesar/,"caesar"],[/^busta_podstavec/,"baldachyn"],[/^malba_stena_L/,"stena_L"],[/^malba_stena_P/,"stena_P"],[/^malba_zaklenku_L/,"zaklenek_L"],[/^malba_zaklenku_P/,"zaklenek_P"],[/^malba_vrchol/,"vrchol"],[/^malba_luneta/,"luneta"],[/^malba_dole_L/,"dole_L"],[/^malba_dole_P/,"dole_P"],[/^malba_panel|^ram_panelu/,"panel"],[/^malba_pilire|^medailon_pilire/,"pilire"],[/^tabule_verse/,"verse"],[/^napis_inventores/,"inventores"],[/^svaty_vaclav/,"vaclav"],[/^svaty_jiri|^drak/,"jiri"],[/^dva_kralove|^kral_\d/,"kralove"],[/^utek|^josef/,"utek"],[/^madona/,"madona"],[/^muz_s_ruzencem/,"ruzenec"],[/^muz_s_kladivem/,"kladivo"],[/^trubac/,"trubac"],[/^muz_s_provazem|^provaz/,"provaz"],[/^cimbal/,"cimbal"],[/^adam|^eva/,"adam"],[/^strom_s_hadem/,"strom"],[/^stromek_stredni/,"stromek"],[/^zvire_/,"zvirata"],[/^kral_[abc]|^velbloud|^pohunek/,"kralove"],[/^hvezda/,"hvezda"],[/^mestan_strelec/,"strelec"],[/^lancknecht_L|^palice_L/,"lancknecht"],[/^lancknecht_P|^palice_P/,"lancknecht2"],[/^baldachyn|^trasen_baldachyn/,"baldachyn"],[/^sloupek_(toceny|pata|hlavice)/,"toceny"],[/^sloupek_s_koulemi/,"koule"],[/^konzola_[LP]|^rimsa_konzoly/,"konzola"],[/dvirka|dvere/,"dvirka"],[/^(ram_|lista_[LPs]|linka|pole_|spara|koliky|zaves|vypln_vedle)/,"ram"],[/^(galerie|balustrada|kuzelka|hreben|trasen|krajka|spary|police|lista_pod|oblouky_pod|rimsa_pod|tmavy)/,"galerie"],[/^zvonkohra_pozadi|^stredni_vlys/,"zvonkohra"],[/^(patro_|nahore_|vyklenek_|horni_stena|atika|rimsa_horni)/,"patro"],[/^(osteni|rimsa_osteni|lizena)/,"vyklenek"],[/^zadni_stena/,"zadni"],[/^podlaha/,"podlaha"],[/^namesti/,"namesti"]],bn={ctvrti:["o",["Ciferník čtvrtí","Ručka ho oběhne jednou za hodinu, ukazuje tedy čtvrti a minuty."],["Dial of the quarters","Its hand goes round once an hour and so shows the quarters and minutes."],["Zifferblatt der Viertelstunden","Der Zeiger umläuft es einmal in der Stunde und zeigt so Viertel und Minuten."]],r_ctvrti:["d",["Ručka čtvrtí","Oběhne ciferník za hodinu. Který z dochovaných kusů patřil na který ciferník, je domněnka."],["Quarter hand","It goes round in an hour. Which surviving hand belonged to which dial is conjecture."],["Viertelstundenzeiger","Er umläuft das Zifferblatt in einer Stunde. Welcher erhaltene Zeiger zu welchem Zifferblatt gehörte, ist eine Vermutung."]],hodiny:["o",["Hodinový ciferník","Dělí se na dvanáct hodin, ručka ho oběhne dvakrát za den."],["Hour dial","It is divided into twelve hours; the hand goes round twice a day."],["Stundenzifferblatt","Es ist in zwölf Stunden geteilt, der Zeiger umläuft es zweimal am Tag."]],r_hodin:["d",["Hodinová ručka","Oběhne ciferník za dvanáct hodin. Který z dochovaných kusů patřil na který ciferník, je domněnka."],["Hour hand","It goes round in twelve hours. Which surviving hand belonged to which dial is conjecture."],["Stundenzeiger","Er umläuft das Zifferblatt in zwölf Stunden. Welcher erhaltene Zeiger zu welchem Zifferblatt gehörte, ist eine Vermutung."]],treti1747:["a",["Ciferník počtu úderů","Ukazoval, kolik hodin naposledy odbilo. Číslice jsou rozestavěné nerovnoměrně jako zářezy na počítacím kole."],["Dial of the strokes","It showed how many hours had last been struck. The numerals are spaced unevenly, like the notches of a count wheel."],["Zifferblatt der Schläge","Es zeigte, wie viele Stunden zuletzt geschlagen wurden. Die Ziffern stehen ungleich weit voneinander, wie die Einschnitte einer Schlossscheibe."]],r_treti1747:["h",["Ručka počtu úderů","Hodinu stojí na číslici a s dalším bitím bleskově přeskočí na následující. Skok popisuje text z roku 1746."],["Hand of the strokes","It stands on a numeral for an hour and jumps to the next one in a flash when the clock strikes. The jump is described in a text of 1746."],["Zeiger der Schläge","Er steht eine Stunde auf einer Ziffer und springt beim nächsten Schlagen blitzschnell weiter. Den Sprung beschreibt ein Text von 1746."]],treti1811:["o",["Sekundový ciferník","Zavedl ho Briegel při opravě roku 1810 až 1811 místo ciferníku počtu úderů."],["Seconds dial","Briegel introduced it during the repair of 1810–1811 in place of the dial of the strokes."],["Sekundenzifferblatt","Briegel führte es bei der Reparatur von 1810–1811 anstelle des Zifferblatts der Schläge ein."]],r_treti1811:["o",["Sekundová ručka","Oběhne ciferník za minutu. Nedochovala se, model má jehlu z fotografie."],["Seconds hand","It goes round in a minute. It has not survived; the model has the needle seen on the photograph."],["Sekundenzeiger","Er umläuft das Zifferblatt in einer Minute. Er ist nicht erhalten, das Modell zeigt die Nadel der Fotografie."]],regenti1747:["a",["Vládci dnů a planetních hodin","V okénku stál vládce dne, půlkruh udával, která planeta vládne které hodině. Znamení jsou podle akvarelu z roku 1805, jejich pořadí je domněnka. Ručka doložená není, proto se půlkruh nehýbe."],["Rulers of the days and planetary hours","The window showed the ruler of the day, the half circle which planet ruled which hour. The signs follow a watercolour of 1805, their order is conjecture. No hand is documented, so the half circle does not move."],["Regenten der Tage und Planetenstunden","Im Fenster stand der Tagesregent, der Halbkreis gab an, welcher Planet welche Stunde regiert. Die Zeichen folgen einem Aquarell von 1805, ihre Reihenfolge ist eine Vermutung. Ein Zeiger ist nicht belegt, daher bewegt sich der Halbkreis nicht."]],regenti1811:["o",["Vládci dnů","Zjednodušený ciferník po Briegelově opravě: devět polí se znameními sedmi planet. Jak se na něm četlo, prameny nepíšou, proto stojí. Písmo nápisu je kreslené nově."],["Rulers of the days","The simplified dial after Briegel’s repair: nine fields with the signs of the seven planets. The sources do not say how it was read, so it stands still. The lettering is newly drawn."],["Tagesregenten","Das vereinfachte Zifferblatt nach Briegels Reparatur: neun Felder mit den Zeichen der sieben Planeten. Wie man es las, sagen die Quellen nicht, daher steht es still. Die Schrift ist neu gezeichnet."]],den:["m",["Vládce dne","Kotouč se sedmi obrazy se každý den pootočí o sedminu: v neděli Slunce, pak Měsíc, Mars, Merkur, Jupiter, Venuše a v sobotu Saturn."],["Ruler of the day","The disc with seven pictures turns by one seventh every day: the Sun on Sunday, then the Moon, Mars, Mercury, Jupiter, Venus, and Saturn on Saturday."],["Tagesregent","Die Scheibe mit sieben Bildern dreht sich täglich um ein Siebentel: am Sonntag die Sonne, dann Mond, Mars, Merkur, Jupiter, Venus und am Samstag Saturn."]],prsten:["o",["Prstenec 24 hodin","Konec sluneční ručky na něm ukazuje hodinu dne i noci."],["Ring of 24 hours","The end of the Sun hand shows the hour of day and night on it."],["Ring der 24 Stunden","Das Ende des Sonnenzeigers zeigt darauf die Stunde von Tag und Nacht."]],mapa:["h",["Deska astrolábu s mapou Země","Nehybná deska pod sítí s mapou Země a čarami pro šířku Olomouce. Kotouče astrolábu navrhl roku 1574 Paul Fabricius."],["Plate of the astrolabe with a map of the Earth","The fixed plate under the net, with a map of the Earth and lines for the latitude of Olomouc. The discs of the astrolabe were designed by Paul Fabricius in 1574."],["Astrolabscheibe mit Erdkarte","Die feste Scheibe unter dem Netz mit einer Erdkarte und Linien für die Breite von Olmütz. Die Scheiben des Astrolabiums entwarf Paul Fabricius 1574."]],rete:["d",["Rete, síť hvězd","Ukazuje polohu zvěrokruhu a jasných hvězd nad Olomoucí, otočí se jednou za hvězdný den. Měděná síť z roku 1574 se dochovala."],["Rete, the net of stars","It shows the position of the zodiac and the bright stars over Olomouc and turns once in a sidereal day. The copper net of 1574 has survived."],["Rete, das Sternennetz","Es zeigt die Stellung von Tierkreis und hellen Sternen über Olmütz und dreht sich einmal am Sterntag. Das kupferne Netz von 1574 ist erhalten."]],r_slunce:["d",["Sluneční ručka","Oběhne za den, ukazuje hodinu a polohu Slunce ve zvěrokruhu. Ručka je z černého železa, zlacené je jen Slunce. Jeho poškozená místa jsou doplněná, hloubka reliéfu je odhad."],["Sun hand","It goes round in a day and shows the hour and the place of the Sun in the zodiac. The hand is of black iron, only the Sun is gilded. Its damaged parts are made good, and the depth of the relief is an estimate."],["Sonnenzeiger","Er läuft an einem Tag um und zeigt die Stunde und den Ort der Sonne im Tierkreis. Der Zeiger ist aus schwarzem Eisen, nur die Sonne ist vergoldet. Ihre beschädigten Stellen sind ergänzt, die Tiefe des Reliefs ist geschätzt."]],r_mesic:["d",["Měsíční ručka","Ukazuje polohu Měsíce, za Sluncem se denně opozdí asi o 50 minut. Je z černého železa, původní povrch ramene neznáme."],["Moon hand","It shows the place of the Moon and falls behind the Sun by some 50 minutes a day. It is of black iron; the original surface of the arm is not known."],["Mondzeiger","Er zeigt den Ort des Mondes und bleibt täglich etwa 50 Minuten hinter der Sonne zurück. Er ist aus schwarzem Eisen, die ursprüngliche Oberfläche des Arms kennen wir nicht."]],mkoule:["d",["Měsíční koule","Ukazuje fázi: o úplňku je vpředu zlacená polovina s tváří, o novu černá s hvězdami. Otáčí se kolem ručky, jednou od novu k novu. Hůř dochovaná polovina tváře je doplněná souměrně. Hloubka reliéfu je odhad, počet hvězd domněnka."],["Moon ball","It shows the phase: at full Moon the gilded half with the face is in front, at new Moon the black one with stars. It turns about the hand once from new Moon to new Moon. The less well preserved half of the face is completed by symmetry. The depth of the relief is an estimate, the number of stars conjecture."],["Mondkugel","Sie zeigt die Phase: Bei Vollmond steht die vergoldete Hälfte mit dem Gesicht vorn, bei Neumond die schwarze mit Sternen. Sie dreht sich um den Zeiger, einmal von Neumond zu Neumond. Die schlechter erhaltene Hälfte des Gesichts ist symmetrisch ergänzt. Die Tiefe des Reliefs ist geschätzt, die Zahl der Sterne eine Vermutung."]],prevod:["d",["Převod měsíční koule","V pouzdře je kolo se 30 zuby. Odvaluje se po 30 kolíčcích sluneční ručky a hřídelí otáčí koulí. Hloubky dílů jsou domněnka."],["Gear of the Moon ball","In the case is a wheel of 30 teeth. It rolls on the 30 pins of the Sun hand and turns the ball by a shaft. The depths of the parts are conjecture."],["Getriebe der Mondkugel","Im Gehäuse sitzt ein Rad mit 30 Zähnen. Es rollt auf den 30 Stiften des Sonnenzeigers ab und dreht über eine Welle die Kugel. Die Tiefen der Teile sind eine Vermutung."]],kostra:["d",["Kostra rete","Železná obruč s rameny drží čtyři díly sítě pohromadě. Zepředu prosvítá jen u středu a ve dvou okénkách zvířetníku."],["Frame of the rete","An iron hoop with arms holds the four parts of the net together. From the front it shows only near the centre and in two openings of the zodiac."],["Gerüst der Rete","Ein Eisenreif mit Armen hält die vier Teile des Netzes zusammen. Von vorn sieht man ihn nur nahe der Mitte und in zwei Öffnungen des Tierkreises."]],naboj:["h",["Osa ručiček","Na trubce sedí síť hvězd, na ose uvnitř se otáčejí ručky Slunce a Měsíce."],["Axis of the hands","The net of stars sits on a tube; the hands of the Sun and the Moon turn on the axis inside."],["Achse der Zeiger","Auf einem Rohr sitzt das Sternennetz, auf der Achse darin drehen sich Sonnen- und Mondzeiger."]],pole1747:["a",["Střední pole","Malovaná deska kolem astrolábu."],["Central field","The painted board around the astrolabe."],["Mittelfeld","Die bemalte Tafel um das Astrolabium."]],pole1811:["a",["Střední pole s větry","Malovaná deska kolem astrolábu, v rozích čtyři větry. Jejich hlavy vytvořil generativní model podle dobových map."],["Central field with the winds","The painted board around the astrolabe with four winds in the corners. Their heads were made by a generative model after maps of the period."],["Mittelfeld mit den Winden","Die bemalte Tafel um das Astrolabium mit vier Winden in den Ecken. Ihre Köpfe schuf ein generatives Modell nach Karten der Zeit."]],kalendar:["d",["Kalendářní kotouč","Dřevěný kotouč se dny, svátky a stoletou tabulkou od roku 1746 se otočí jednou za rok. Den ukazuje okřídlená postava vlevo."],["Calendar disc","The wooden disc with days, feasts and a hundred-year table from 1746 turns once a year. The winged figure on the left points to the day."],["Kalenderscheibe","Die Holzscheibe mit Tagen, Festen und einer hundertjährigen Tafel ab 1746 dreht sich einmal im Jahr. Den Tag zeigt die geflügelte Figur links."]],kalram:["o",["Rám kalendáře","Pevná deska a obruč kolem otočného kotouče."],["Frame of the calendar","The fixed board and hoop around the turning disc."],["Rahmen des Kalenders","Feste Tafel und Reif um die drehbare Scheibe."]],ukazatel:["p",["Ukazatel kalendáře","Okřídlená postava ukazuje na kotouči dnešní den. Popis z roku 1746 ji nazývá andělem, kresba z roku 1832 má dvě tváře jako Janus."],["Calendar pointer","The winged figure points to the day on the disc. The description of 1746 calls it an angel; a drawing of 1832 gives it two faces, like Janus."],["Kalenderweiser","Die geflügelte Figur zeigt auf der Scheibe den Tag. Die Beschreibung von 1746 nennt sie einen Engel, eine Zeichnung von 1832 gibt ihr zwei Gesichter wie Janus."]],napis:["h",["Nápis na soklu","Znění je z pramenů, písmo a rozvržení jsou kreslené nově."],["Inscription on the plinth","The wording comes from the sources; the lettering and layout are newly drawn."],["Inschrift am Sockel","Der Wortlaut stammt aus den Quellen, Schrift und Aufteilung sind neu gezeichnet."]],mriz:["o",["Mříž před výklenkem","Svislé tyče s hroty a jedním příčníkem. Jestli byla v této době stejná, nevíme."],["Railing in front of the niche","Upright bars with spear points and one cross rail. Whether it was the same at this time is not known."],["Gitter vor der Nische","Senkrechte Stäbe mit Spitzen und einer Querstange. Ob es damals gleich aussah, wissen wir nicht."]],sokl:["o",["Sokl","Nese kalendář a celou dřevěnou stěnu orloje."],["Plinth","It carries the calendar and the whole wooden front of the clock."],["Sockel","Er trägt den Kalender und die ganze hölzerne Schauwand."]],andel:["k",["Anděl zvonkohry","Jeden ze šestnácti řezaných andělů. Když hrála zvonkohra, zvedali kladívka a zdálo se, že hrají oni. Táhlo k paži je v modelu, pohyb ne. Místo na líci je u většiny andělů domněnka."],["Angel of the carillon","One of sixteen carved angels. While the carillon played they moved their mallets and seemed to be the players. The model has the pull of the arm but not the movement. For most angels the place on the front is conjecture."],["Engel des Glockenspiels","Einer von sechzehn geschnitzten Engeln. Spielte das Glockenspiel, bewegten sie ihre Hämmer und schienen selbst zu spielen. Der Zug am Arm ist im Modell, die Bewegung nicht. Bei den meisten Engeln ist der Platz eine Vermutung."]],kladivko:["k",["Kladívko anděla","Železné kladívko, kterým anděl naoko bil na zvonek."],["The angel’s mallet","The iron mallet with which the angel made as if to strike the bell."],["Hammer des Engels","Der eiserne Hammer, mit dem der Engel zum Schein auf die Glocke schlug."]],zvonek1747:["o",["Zvonek u anděla","Podle popisů jen dřevěná miska. Melodii hrálo šestnáct skutečných zvonků, které byly schované za stěnou."],["Bell beside an angel","According to the descriptions only a wooden bowl. The melody was played by sixteen real bells hidden behind the wall."],["Glocke beim Engel","Nach den Beschreibungen nur eine hölzerne Schale. Die Melodie spielten sechzehn echte Glocken, die hinter der Wand verborgen waren."]],zvonek1811:["o",["Zvonek u anděla","Podle popisů jen dřevěná miska. Melodii hrály skutečné zvonky schované za stěnou, při Briegelově opravě jich přibylo jedenáct nových."],["Bell beside an angel","According to the descriptions only a wooden bowl. The melody was played by real bells hidden behind the wall; eleven new ones came with Briegel’s repair."],["Glocke beim Engel","Nach den Beschreibungen nur eine hölzerne Schale. Die Melodie spielten echte Glocken hinter der Wand, bei Briegels Reparatur kamen elf neue hinzu."]],oblacek:["k",["Obláček","Řezaný oblak, který patřil k andělům zvonkohry. Jeho místo na líci je domněnka."],["Small cloud","A carved cloud belonging to the angels of the carillon. Its place on the front is conjecture."],["Wölkchen","Eine geschnitzte Wolke, die zu den Engeln des Glockenspiels gehörte. Ihr Platz ist eine Vermutung."]],zvonkohra:["o",["Pole zvonkohry","Stěna, před kterou visí andělé se zvonky."],["Field of the carillon","The wall before which the angels and their bells hang."],["Feld des Glockenspiels","Die Wand, vor der die Engel mit ihren Glocken hängen."]],vaclav:["s",["Svatý Václav","Podle popisu z roku 1746 otáčel hlavou s každým kyvem kyvadla. Převod popsaný není, proto v modelu stojí."],["Saint Wenceslas","According to the description of 1746 he turned his head with every swing of the pendulum. The linkage is not described, so he stands still in the model."],["Heiliger Wenzel","Nach der Beschreibung von 1746 drehte er den Kopf mit jedem Schwung des Pendels. Die Übertragung ist nicht beschrieben, daher steht er im Modell still."]],jiri:["s",["Svatý Jiří s drakem","Zápas svatého Jiří s drakem stál nad svatým Václavem. Z barokního kusu známe jen námět a barvy, tvar je volně převzatý z řezby Bernharda Hoetgera z roku 1898."],["Saint George and the dragon","The fight of Saint George with the dragon stood above Saint Wenceslas. Of the Baroque piece only the subject and the colours are known; the shape is freely adapted from a carving by Bernhard Hoetger of 1898."],["Heiliger Georg mit dem Drachen","Der Kampf des heiligen Georg mit dem Drachen stand über dem heiligen Wenzel. Vom barocken Stück kennen wir nur Thema und Farben, die Form ist frei nach einer Schnitzerei von Bernhard Hoetger aus dem Jahr 1898."]],kralove1747:["s",["Tři králové","Skupina vyjížděla, když hrály varhany. Jak byla poháněná, prameny nepíšou, proto v modelu stojí."],["The Three Kings","The group came out while the organ played. The sources do not say how it was driven, so it stands still in the model."],["Die Heiligen Drei Könige","Die Gruppe erschien, während die Orgel spielte. Wie sie angetrieben wurde, sagen die Quellen nicht, daher steht sie im Modell still."]],utek:["s",["Útěk do Egypta","Marie na oslu a Josef, skupina nad Třemi králi. Vyjížděla, když hrály varhany."],["Flight into Egypt","Mary on the donkey and Joseph, the group above the Three Kings. It came out while the organ played."],["Flucht nach Ägypten","Maria auf dem Esel und Josef, die Gruppe über den Drei Königen. Sie erschien, während die Orgel spielte."]],madona1747:["p",["Trůnící Madona","Je jen na akvarelu z roku 1805, popis z roku 1746 ji nejmenuje."],["Enthroned Madonna","She appears only on the watercolour of 1805; the description of 1746 does not name her."],["Thronende Madonna","Sie ist nur auf dem Aquarell von 1805 zu sehen, die Beschreibung von 1746 nennt sie nicht."]],ruzenec:["s",["Muž s růžencem","Na dvanácti zrnech odpočítával hodiny a zvedal ukazovák."],["Man with a rosary","He counted the hours on twelve beads and raised his forefinger."],["Mann mit dem Rosenkranz","Er zählte die Stunden an zwölf Perlen und hob den Zeigefinger."]],kladivo:["s",["Muž s kladivem","Odbíjel hodiny."],["Man with a hammer","He struck the hours."],["Mann mit dem Hammer","Er schlug die Stunden."]],provaz:["s",["Muž s provazem","Zvonil na hodinový zvonek."],["Man with a rope","He rang the hour bell."],["Mann mit dem Seil","Er läutete die Stundenglocke."]],trubac:["s",["Trubač","Podle popisu troubil melodii."],["Trumpeter","According to the description he blew a tune."],["Trompeter","Nach der Beschreibung blies er eine Melodie."]],cimbal:["o",["Cimbál","Zvonek, na který bily horní figury."],["Bell","The bell struck by the upper figures."],["Glocke","Die Glocke, die von den oberen Figuren angeschlagen wurde."]],adam:["s",["Adam a Eva","Nové figury z roku 1811, stály pod rajským stromem. Oděv z listí je volba modelu."],["Adam and Eve","New figures of 1811 standing under the tree of Paradise. The clothing of leaves is a choice of the model."],["Adam und Eva","Neue Figuren von 1811 unter dem Paradiesbaum. Die Kleidung aus Laub ist eine Wahl des Modells."]],strom:["o",["Rajský strom s hadem","Podle zprávy z roku 1813 se had na stromě ovíjel s každou sekundou. Jak to stroj dělal, nevíme, proto se v modelu nehýbe."],["Tree of Paradise with the snake","According to a report of 1813 the snake wound round the tree with every second. We do not know how the movement did it, so it stays still in the model."],["Paradiesbaum mit der Schlange","Nach einem Bericht von 1813 wand sich die Schlange mit jeder Sekunde um den Baum. Wie das Werk das tat, wissen wir nicht, daher ruht sie im Modell."]],stromek:["o",["Stromek","Zeleň v prostřední nice, je vidět na fotografii."],["Small tree","Greenery in the middle niche, seen on the photograph."],["Bäumchen","Grün in der mittleren Nische, auf der Fotografie zu sehen."]],zvirata:["s",["Zvířata v ráji","Zpráva z roku 1813 jmenuje mimo jiné slona, lva, jelena a jednorožce."],["Animals in Paradise","The report of 1813 names an elephant, a lion, a stag and a unicorn, among others."],["Tiere im Paradies","Der Bericht von 1813 nennt unter anderem Elefant, Löwe, Hirsch und Einhorn."]],kralove1811:["s",["Tři králové s průvodem","Přicházeli se poklonit dítěti. Kolik postav průvod měl a kudy šel, prameny nepíšou, proto v modelu stojí."],["The Three Kings and their train","They came to worship the Child. The sources do not say how many figures there were or where they passed, so they stand still in the model."],["Die Heiligen Drei Könige mit Gefolge","Sie kamen, um das Kind anzubeten. Wie viele Figuren es waren und wo sie gingen, sagen die Quellen nicht, daher stehen sie im Modell still."]],madona1811:["p",["Madona s dítětem","Sedící žena s dítětem je na fotografii z roku 1863. Že jde o Madonu, je výklad."],["Madonna and Child","A seated woman with a child is on the photograph of 1863. That she is the Madonna is an interpretation."],["Madonna mit Kind","Eine sitzende Frau mit Kind ist auf der Fotografie von 1863 zu sehen. Dass es die Madonna ist, ist eine Deutung."]],hvezda:["h",["Hvězda","Hvězda nad průvodem Tří králů."],["Star","The star above the train of the Three Kings."],["Stern","Der Stern über dem Zug der Heiligen Drei Könige."]],strelec:["s",["Olomoucký měšťan","Podle zprávy z roku 1813 pochodovali nahoře ozbrojení měšťané. Místo i pohyb jsou domněnka, proto v modelu stojí."],["A burgher of Olomouc","According to the report of 1813 armed burghers marched at the top. The place and the movement are conjecture, so he stands still in the model."],["Olmützer Bürger","Nach dem Bericht von 1813 marschierten oben bewaffnete Bürger. Platz und Bewegung sind eine Vermutung, daher steht er im Modell still."]],lancknecht:["k",["Lancknecht","Figurka, která odbíjela čas na cimbál nad sebou. Kladivo v ruce je domněnka."],["Lansquenet","A figure that struck the time on the bell above. The hammer in his hand is conjecture."],["Landsknecht","Eine Figur, die die Zeit an der Glocke darüber schlug. Der Hammer in der Hand ist eine Vermutung."]],lancknecht2:["h",["Druhý lancknecht","Na fotografii z roku 1863 stojí dva, dochoval se jeden. Tento je jeho zrcadlová kopie."],["Second lansquenet","There are two on the photograph of 1863, one has survived. This is its mirror copy."],["Zweiter Landsknecht","Auf der Fotografie von 1863 stehen zwei, erhalten ist einer. Dieser ist seine gespiegelte Kopie."]],portret1747:["m",["Marie Terezie","Portrét panovnice, za které se orloj roku 1746 přestavěl."],["Maria Theresa","Portrait of the sovereign under whom the clock was rebuilt in 1746."],["Maria Theresia","Bildnis der Herrscherin, unter der die Uhr 1746 umgebaut wurde."]],portret1811:["m",["Císař František I.","Portrét nahradil roku 1811 Marii Terezii."],["Emperor Francis I","In 1811 this portrait replaced that of Maria Theresa."],["Kaiser Franz I.","Das Bildnis ersetzte 1811 jenes Maria Theresias."]],rok:["d",["Letopočet 1746","Rok tereziánské přestavby."],["The year 1746","The year of the rebuilding under Maria Theresa."],["Jahreszahl 1746","Das Jahr des Umbaus unter Maria Theresia."]],luna:["d",["Měsíční okno","Za krytem se otáčí kotouč se dvěma tvářemi Měsíce a ukazuje jeho fázi. Celou otočku udělá za dvě lunace. Kotouč i jeho kolo o 235 zubech se dochovaly."],["Moon window","Behind the cover a disc with two faces of the Moon turns and shows its phase. A full turn takes two lunations. The disc and its wheel of 235 teeth have survived."],["Mondfenster","Hinter der Blende dreht sich eine Scheibe mit zwei Mondgesichtern und zeigt die Phase. Eine volle Umdrehung dauert zwei Mondumläufe. Die Scheibe und ihr Rad mit 235 Zähnen sind erhalten."]],lunatvar:["d",["Tvář Měsíce","Kotouč nese dvě různé tváře, v okně se střídají po jedné lunaci. Rysy jsou odměřené na fotografiích rubu. Že líc vypadal stejně a která tvář byla v daný den vidět, je domněnka."],["Face of the Moon","The disc carries two different faces, which take turns in the window from one lunation to the next. The features are measured on photographs of the back. That the front looked the same, and which face was seen on a given day, is conjecture."],["Mondgesicht","Die Scheibe trägt zwei verschiedene Gesichter, die sich im Fenster von einem Mondumlauf zum nächsten abwechseln. Die Züge sind auf Fotografien der Rückseite gemessen. Dass die Vorderseite gleich aussah und welches Gesicht an einem bestimmten Tag zu sehen war, ist eine Vermutung."]],kryt:["m",["Kryt měsíčního okna s Lunou","Oblouky krytu zakrývají přibývající a ubývající Měsíc. Kryt se nedochoval, tvar je podle akvarelu z roku 1805, kresby z roku 1832 a fotografie z roku 1863. Olejomalba podle Handkeho je dohad: dřevěné části orloje roku 1746 přemaloval olejem, Lunu ale nejmenuje. Na předlohách je Luna polonahá a kotouče za ní jsou světlé a leží o něco níž. Látka přes prsa, tmavá barva kotoučů a jejich poloha jsou domněnka."],["Cover of the Moon window with Luna","The curves of the cover hide the waxing and waning Moon. The cover has not survived; its shape follows a watercolour of 1805, a drawing of 1832 and a photograph of 1863. The oil painting after Handke is a guess: in 1746 he repainted the wooden parts of the clock in oil, but he does not mention Luna. In the originals Luna is half-naked, and the discs behind her are light and sit slightly lower. The cloth across her breast, the dark colour of the discs and their position are conjecture."],["Blende des Mondfensters mit Luna","Die Bögen der Blende verdecken den zu- und abnehmenden Mond. Die Blende ist nicht erhalten, ihre Form folgt einem Aquarell von 1805, einer Zeichnung von 1832 und einer Fotografie von 1863. Das Ölbild nach Handke ist eine Annahme: Er übermalte 1746 die hölzernen Teile der Uhr mit Öl, nennt Luna aber nicht. In den Vorlagen ist Luna halb nackt, die Scheiben hinter ihr sind hell und liegen etwas tiefer. Das Tuch über der Brust, die dunkle Farbe der Scheiben und ihre Lage sind Vermutung."]],mesram:["o",["Rám měsíčního okna","Oblouk s ostěním kolem kotouče Měsíce."],["Frame of the Moon window","The arch and reveal around the disc of the Moon."],["Rahmen des Mondfensters","Bogen und Laibung um die Mondscheibe."]],augustus:["k",["Císař Augustus","Busta na levém baldachýnu. Špička nosu je v modelu doplněná, dnes je uražená."],["Emperor Augustus","The bust on the left canopy. The tip of the nose, now broken off, is restored in the model."],["Kaiser Augustus","Die Büste auf dem linken Baldachin. Die heute abgeschlagene Nasenspitze ist im Modell ergänzt."]],caesar:["k",["Julius Caesar","Busta na pravém baldachýnu."],["Julius Caesar","The bust on the right canopy."],["Julius Caesar","Die Büste auf dem rechten Baldachin."]],stena_L:["m",["Levá stěna: Svobodná umění","Shora Gramatika, Aritmetika, Mechanika a Astronomie. Malby Jana Kryštofa Handkeho z roku 1746 se nedochovaly, model vychází z jeho barevných skic. Děti u Mechaniky mají proti skice kolem boků látku."],["Left wall: the Liberal Arts","From the top Grammar, Arithmetic, Mechanics and Astronomy. Jan Kryštof Handke’s paintings of 1746 have not survived; the model follows his coloured sketches. Unlike in the sketch, the children beside Mechanics wear loincloths."],["Linke Wand: die Freien Künste","Von oben Grammatik, Arithmetik, Mechanik und Astronomie. Jan Kryštof Handkes Malereien von 1746 sind nicht erhalten, das Modell folgt seinen farbigen Skizzen. Anders als in der Skizze tragen die Kinder bei der Mechanik ein Tuch um die Hüften."]],stena_P:["m",["Pravá stěna: Svobodná umění","Shora Dialektika, Hudba, Geometrie a Píle. Malby Jana Kryštofa Handkeho z roku 1746 se nedochovaly, model vychází z jeho barevných skic. Děti u Hudby mají proti skice kolem boků látku."],["Right wall: the Liberal Arts","From the top Dialectic, Music, Geometry and Diligence. Jan Kryštof Handke’s paintings of 1746 have not survived; the model follows his coloured sketches. Unlike in the sketch, the children beside Music wear loincloths."],["Rechte Wand: die Freien Künste","Von oben Dialektik, Musik, Geometrie und Fleiß. Jan Kryštof Handkes Malereien von 1746 sind nicht erhalten, das Modell folgt seinen farbigen Skizzen. Anders als in der Skizze tragen die Kinder bei der Musik ein Tuch um die Hüften."]],zaklenek_L:["m",["Matematik","Malba v náběhu klenby podle Handkeho skici. Místo je domněnka."],["Mathematician","Painting at the springing of the vault after Handke’s sketch. The place is conjecture."],["Mathematiker","Malerei am Gewölbeansatz nach Handkes Skizze. Der Platz ist eine Vermutung."]],zaklenek_P:["m",["Astronom","Malba v náběhu klenby podle Handkeho skici. Místo je domněnka."],["Astronomer","Painting at the springing of the vault after Handke’s sketch. The place is conjecture."],["Astronom","Malerei am Gewölbeansatz nach Handkes Skizze. Der Platz ist eine Vermutung."]],vrchol:["m",["Vrchol klenby","Apollo, Múza a Pegas."],["Crown of the vault","Apollo, a Muse and Pegasus."],["Gewölbescheitel","Apollo, eine Muse und Pegasus."]],luneta:["m",["Lunetová malba","Hvězdáři nad měsíčním oknem."],["Painting in the lunette","Astronomers above the Moon window."],["Lünettenbild","Sternkundige über dem Mondfenster."]],dole_L1747:["m",["Malíř","Postava vlevo dole vedle kalendáře."],["Painter","The figure at the lower left beside the calendar."],["Maler","Die Figur links unten neben dem Kalender."]],dole_L1811:["m",["Johann Martin Briegel","Hodinář, který orloj v letech 1810 až 1811 opravil. Skutečnou tvář neznáme."],["Johann Martin Briegel","The clockmaker who repaired the clock in 1810–1811. His real face is unknown."],["Johann Martin Briegel","Der Uhrmacher, der die Uhr 1810–1811 reparierte. Sein wirkliches Gesicht kennen wir nicht."]],dole_P:["m",["Hodinář Hans Pohl","V 70. letech 16. století postavil nový stroj orloje. Skutečnou tvář neznáme."],["The clockmaker Hans Pohl","He built a new movement for the clock in the 1570s. His real face is unknown."],["Der Uhrmacher Hans Pohl","Er baute in den 1570er Jahren ein neues Uhrwerk. Sein wirkliches Gesicht kennen wir nicht."]],panel:["m",["Malba za balustrádou","Polopostavy v panelu za kuželkami."],["Painting behind the balustrade","Half-length figures in the panel behind the balusters."],["Malerei hinter der Balustrade","Halbfiguren im Feld hinter den Balustern."]],pilire:["a",["Malba na pilíři","Malované pilíře a medailony po stranách výklenku."],["Painting on the pillar","Painted pillars and medallions at the sides of the niche."],["Malerei am Pfeiler","Bemalte Pfeiler und Medaillons an den Seiten der Nische."]],verse:["a",["Tabule s verši","Nápisová tabule ze stavu po Briegelově opravě. Písmo je kreslené nově."],["Board with verses","An inscription board from the time after Briegel’s repair. The lettering is newly drawn."],["Tafel mit Versen","Eine Schrifttafel aus der Zeit nach Briegels Reparatur. Die Schrift ist neu gezeichnet."]],inventores:["a",["Strabo a Ptolemaios","Latinský nápis je uvádí jako vynálezce astronomie."],["Strabo and Ptolemy","The Latin inscription calls them the inventors of astronomy."],["Strabo und Ptolemäus","Die lateinische Inschrift nennt sie die Erfinder der Astronomie."]],baldachyn:["o",["Baldachýn","Mušlový baldachýn nad horními figurami, nahoře stojí busta."],["Canopy","The shell canopy above the upper figures, with a bust on top."],["Baldachin","Muschelbaldachin über den oberen Figuren, darauf eine Büste."]],toceny:["o",["Točený sloupek","Po stranách ciferníkového patra."],["Twisted column","At the sides of the dial storey."],["Gedrehte Säule","An den Seiten des Zifferblattgeschosses."]],koule:["o",["Sloupek s koulemi","Pilířek mezi poli s řadami bílých koulí."],["Post with balls","A small post between the fields with rows of white balls."],["Pfosten mit Kugeln","Kleiner Pfeiler zwischen den Feldern mit Reihen weißer Kugeln."]],konzola:["o",["Konzola","Řezaná konzola vedle kalendáře nese ciferníkové patro."],["Bracket","The carved bracket beside the calendar carries the dial storey."],["Konsole","Die geschnitzte Konsole neben dem Kalender trägt das Zifferblattgeschoss."]],dvirka:["o",["Dvířka v galerii","Jak se otevírala a co se za nimi dělo, prameny nepíšou, proto jsou v modelu zavřená."],["Doors in the gallery","The sources do not say how they opened or what happened behind them, so they stay closed in the model."],["Türchen in der Galerie","Wie sie sich öffneten und was dahinter geschah, sagen die Quellen nicht, daher bleiben sie im Modell geschlossen."]],ram:["o",["Rám ciferníkového patra","Pevný střed a dvě křídla na závěsech, za kterými byl přístup ke stroji."],["Frame of the dial storey","A fixed centre and two hinged wings that gave access to the movement."],["Rahmen des Zifferblattgeschosses","Feste Mitte und zwei Flügel an Scharnieren, die den Zugang zum Uhrwerk öffneten."]],galerie:["o",["Galerie","Vyklenutý balkon s vyřezávaným lemem, na kterém stály figury."],["Gallery","A curved balcony with a carved edge on which the figures stood."],["Galerie","Geschwungener Balkon mit geschnitztem Rand, auf dem die Figuren standen."]],patro:["o",["Stěna figurálního patra","Dřevěná stěna s nikami pro figury."],["Wall of the figure storey","The wooden wall with niches for the figures."],["Wand des Figurengeschosses","Die hölzerne Wand mit Nischen für die Figuren."]],portal:["t",["Portál výklenku","Pilíře, oblouk a římsa kolem výklenku."],["Portal of the niche","The piers, arch and cornice around the niche."],["Portal der Nische","Pfeiler, Bogen und Gesims um die Nische."]],stitu:["t",["Štít portálu","Zděný štít s oválem nad výklenkem."],["Gable of the portal","The masonry gable with an oval above the niche."],["Giebel des Portals","Der gemauerte Giebel mit einem Oval über der Nische."]],vez:["t",["Radniční věž a zvonička","Věž stojí vlevo od výklenku, vížka na bloku za štítem."],["Town hall tower and bell turret","The tower stands to the left of the niche, the turret on the block behind the gable."],["Rathausturm und Glockentürmchen","Der Turm steht links von der Nische, das Türmchen auf dem Block hinter dem Giebel."]],veznihodiny:["t",["Věžní hodiny","Ciferník na radniční věži, k orloji nepatří."],["Tower clock","A dial on the town hall tower; it does not belong to the astronomical clock."],["Turmuhr","Ein Zifferblatt am Rathausturm, es gehört nicht zur Kunstuhr."]],kram:["t",["Krámky","Řada obchodů s terasou před přízemím radnice. Vývěsky a zboží jsou jen kulisa."],["Shops","A row of shops with a terrace in front of the ground floor of the town hall. Signs and goods are only a backdrop."],["Läden","Eine Reihe von Läden mit Terrasse vor dem Erdgeschoss des Rathauses. Schilder und Waren sind nur Kulisse."]],okno:["t",["Okno radnice","Nad krámky jsou dvě řady oken."],["Window of the town hall","Above the shops are two rows of windows."],["Fenster des Rathauses","Über den Läden liegen zwei Fensterreihen."]],strecha:["t",["Střecha radnice","Za štítem portálu je nízká, výš začíná blok s vlastním štítem."],["Roof of the town hall","Behind the gable of the portal it is low; higher up begins a block with a gable of its own."],["Dach des Rathauses","Hinter dem Giebel des Portals ist es niedrig, darüber beginnt ein Block mit eigenem Giebel."]],vyklenek:["o",["Výklenek orloje","Výklenek ve zdi radnice pochází nejpozději z poloviny 15. století. Stály v něm všechny podoby orloje."],["The niche of the clock","The niche in the town hall wall dates from the middle of the 15th century at the latest. Every version of the clock stood in it."],["Die Nische der Uhr","Die Nische in der Rathausmauer stammt spätestens aus der Mitte des 15. Jahrhunderts. In ihr standen alle Fassungen der Uhr."]],zadni:["h",["Zadní stěna výklenku","Zeď, za kterou stály stroje."],["Back wall of the niche","The wall behind which the movements stood."],["Rückwand der Nische","Die Wand, hinter der die Uhrwerke standen."]],podlaha:["o",["Podlaha výklenku","Dlažba a stupeň před soklem."],["Floor of the niche","The paving and the step before the plinth."],["Boden der Nische","Pflaster und Stufe vor dem Sockel."]],radnice:["t",["Radnice","Severní průčelí do náměstí."],["Town hall","The north front facing the square."],["Rathaus","Die Nordfront zum Platz."]],namesti:["n",["Náměstí","Dlažba před radnicí je jen kulisa."],["The square","The paving in front of the town hall is only a backdrop."],["Der Platz","Das Pflaster vor dem Rathaus ist nur Kulisse."]]};var fl={o:["Podle dřevěného modelu připisovaného Prokešovi. Velikost je upravená podle skutečného orloje, hloubka a odstín barvy jsou domněnka.","After the wooden model attributed to Prokeš. The size is adapted to the real clock; the depth and the shade of the colour are conjecture.","Nach dem Prokeš zugeschriebenen Holzmodell. Die Größe ist der wirklichen Uhr angepasst, Tiefe und Farbton sind eine Vermutung."],p:["Podle dřevěného modelu připisovaného Prokešovi. Hloubka a odstín barvy jsou domněnka.","After the wooden model attributed to Prokeš. The depth and the shade of the colour are conjecture.","Nach dem Prokeš zugeschriebenen Holzmodell. Tiefe und Farbton sind eine Vermutung."],h:["Domněnka, na dřevěném modelu není.","Conjecture; it is not on the wooden model.","Vermutung, am Holzmodell ist es nicht."],z:["Na dřevěném modelu se nedochovala, tvar je domněnka.","It has not survived on the wooden model; its shape is conjecture.","Am Holzmodell nicht erhalten, die Form ist eine Vermutung."],a:["Spočítané dnes pro Olomouc. Na dřevěném modelu je síť čar jen přibližná a zvěrokruh chybí.","Computed today for Olomouc. On the wooden model the net of lines is only approximate and there is no zodiac.","Heute für Olmütz berechnet. Am Holzmodell ist das Liniennetz nur ungefähr und der Tierkreis fehlt."],f:["Postava je z dřevěného modelu. Řezbu vytvořil počítač, tvář, záhyby a záda jsou domyšlené.","The figure comes from the wooden model. The carving was generated by computer; the face, the folds and the back are imagined.","Die Figur stammt vom Holzmodell. Die Schnitzerei erzeugte der Computer, Gesicht, Falten und Rückseite sind frei ergänzt."],g:["Místo na točně je domněnka. Řezbu vytvořil počítač, tvář, záhyby a záda jsou domyšlené.","The place on the turntable is conjecture. The carving was generated by computer; the face, the folds and the back are imagined.","Der Platz auf der Drehscheibe ist eine Vermutung. Die Schnitzerei erzeugte der Computer, Gesicht, Falten und Rückseite sind frei ergänzt."],m:["Výjev je z dřevěného modelu, malbu překreslil počítač.","The scene comes from the wooden model; the painting was redrawn by computer.","Die Szene stammt vom Holzmodell, die Malerei hat der Computer neu gezeichnet."],t:["Stav z 60. let 19. století podle fotografií.","The state of the 1860s after photographs.","Zustand der 1860er Jahre nach Fotografien."],n:["Dnešní doplněk, bez opory v pramenech.","A present-day addition without support in the sources.","Heutige Ergänzung ohne Grundlage in den Quellen."]},pl=new Set(["radnice","namesti","podlaha","portal","stitu","vez","kram","okno","strecharad","stenabok","klenbasd","stena","zada","luneta"]),Uv=[[/^mriz_/,"mriz"],[/^sd_bok_v/,"stenabok"],[/^sd_klenba/,"klenbasd"],...ul.map(([e,t])=>[e,t==="strecha"?"strecharad":t]),[/^zverokruh/,"zverokruh"],[/^rucka_slunce/,"r_slunce"],[/^slunce_na_ekliptice/,"sluncko"],[/^rucka_mesic/,"r_mesic"],[/^hlavni_ciselnik/,"hlavni"],[/^koule/,"koule"],[/^mesic_/,"mesic"],[/^hlavni_hlavice/,"naboj"],[/^hlavni_/,"hlavniram"],[/^ciselnik_hodiny|^obruc_hodiny/,"hodiny"],[/^ciselnik_ctvrti|^obruc_ctvrti/,"ctvrti"],[/^ciselnik_dny|^obruc_dny/,"dny"],[/^ciselnik_tyden|^obruc_tyden|^oblouk_tyden/,"tyden"],[/^(rucka|hlavice)_hodiny/,"r_hodiny"],[/^(rucka|hlavice)_ctvrti/,"r_ctvrti"],[/^(rucka|hlavice)_dny/,"r_dny"],[/^(rucka|hlavice)_tyden/,"r_tyden"],[/^kalendar_(rucka|hlavice)/,"r_kalendar"],[/^kalendar_nahore/,"pole"],[/^kalendar/,"kalendar"],[/^kotouc_planety/,"planety"],[/^kotouc_biti/,"biti"],[/^sip_/,"sip"],[/^andel_/,"andel"],[/^oblaka_/,"oblaka"],[/^(konzola|volutka)_/,"konzola"],[/^kraj_vyjevu/,"kraj"],[/^balustry/,"balustry"],[/^andilek_/,"andilek"],[/^zvon_/,"zvon"],[/^zvonkohra_|^police_zvonu|^rimsa_stred/,"skrin"],[/^(lambrekyn|koberec)_/,"lambrekyn"],[/^vaclav/,"vaclav"],[/^jiri/,"jiri"],[/^tocna_O/,"tocna"],[/^tocna_josef/,"josef"],[/^tocna_marie/,"marie"],[/^tocna_kral_c/,"kral_c"],[/^tocna_kral_m/,"kral_m"],[/^tocna_kral_z/,"kral_z"],[/^tocna_paze/,"paze"],[/^(opona|ram_opony)_/,"opona"],[/^arkada_/,"arkada"],[/^komora_zadni_P/,"krajina"],[/^komora_/,"komora"],[/^muz_s_nozem/,"nuz"],[/^muz_se_sekerou/,"sekera"],[/^provaz/,"provaz"],[/^mnich/,"mnich"],[/^trubac/,"trubac"],[/^ucenci/,"ucenci"],[/^domek_/,"domek"],[/^(strecha|lucerna)_/,"strecha"],[/^malba_luneta/,"luneta"],[/^stit_(FMT|venec)/,"fmt"],[/^stit_pismeno/,"spqo"],[/^sokl_/,"sokl"],[/^sloup_/,"velkysloup"],[/^sloupek_/,"malysloup"],[/^police_/,"police"],[/^pole_/,"pole"],[/^rimsa_/,"rimsa"],[/^deska_za/,"zada"],[/^deska_ciselniku|^stena_dole/,"stena"],[/^namesti/,"namesti"]],Nv={mriz:["h",["Mříž před výklenkem","Svislé tyče s hroty a jedním příčníkem. Takhle stála před výklenkem v roce 1863."],["Railing in front of the niche","Upright bars with spear points and one cross rail. This is how it stood in front of the niche in 1863."],["Gitter vor der Nische","Senkrechte Stäbe mit Spitzen und einer Querstange. So stand es 1863 vor der Nische."]],hlavni:["a",["Hlavní ciferník","Mapa oblohy s pólem uprostřed a polednem nahoře. Zelená je den, hnědá soumrak, modrá noc. Zlaté čáry dělí den na dvanáct stejných dílů."],["Main dial","A map of the sky with the pole in the middle and noon at the top. Green is day, brown twilight, blue night. The golden lines divide the day into twelve equal parts."],["Großes Zifferblatt","Eine Himmelskarte mit dem Pol in der Mitte und dem Mittag oben. Grün ist der Tag, braun die Dämmerung, blau die Nacht. Die goldenen Linien teilen den Tag in zwölf gleiche Teile."]],zverokruh:["a",["Prstenec zvěrokruhu","Dvanáct znamení. Slunce stojí v tom, přes které ukazuje jeho ručka. Prstenec se otočí jednou za hvězdný den."],["Ring of the zodiac","The twelve signs. The Sun stands in the one its hand crosses. The ring turns once in a sidereal day."],["Tierkreisring","Die zwölf Zeichen. Die Sonne steht in dem, über das ihr Zeiger geht. Der Ring dreht sich einmal am Sterntag."]],r_slunce:["o",["Ručka Slunce","Šipka ukazuje čas na kruhu s čísly, oběhne jednou za den. Jde podle středního času, od Slunce na obloze se liší až o čtvrt hodiny."],["Sun hand","The arrow shows the time on the ring of numerals and goes round once a day. It keeps mean time and differs from the Sun in the sky by up to a quarter of an hour."],["Sonnenzeiger","Der Pfeil zeigt die Zeit auf dem Ziffernring und läuft einmal am Tag um. Er folgt der mittleren Zeit und weicht von der Sonne am Himmel um bis zu einer Viertelstunde ab."]],sluncko:["h",["Zlacené slunce","Posouvá se po ručce, aby leželo na zvěrokruhu. Barva pod ním říká, jestli je den, soumrak, nebo noc."],["Gilt Sun","It slides along the hand so that it lies on the zodiac. The colour under it tells whether it is day, twilight or night."],["Vergoldete Sonne","Sie gleitet auf dem Zeiger, damit sie auf dem Tierkreis liegt. Die Farbe unter ihr sagt, ob es Tag, Dämmerung oder Nacht ist."]],r_mesic:["h",["Ručka Měsíce","Ukazuje místo Měsíce na obloze. Na dřevěném modelu je půlměsíc z jednoho kusu se šipkou, trvale by tak ukazoval úplněk."],["Moon hand","It shows the place of the Moon in the sky. On the wooden model the crescent is one piece with the arrow, so it would always show a full Moon."],["Mondzeiger","Er zeigt den Ort des Mondes am Himmel. Am Holzmodell ist die Mondsichel aus einem Stück mit dem Pfeil und zeigte so immer Vollmond."]],koule:["o",["Koule uprostřed","Zeměkoule se sítí poledníků a rovnoběžek, stojí."],["Globe in the middle","The globe of the Earth with a net of meridians and parallels; it stands still."],["Kugel in der Mitte","Die Erdkugel mit einem Netz aus Meridianen und Breitenkreisen, sie steht still."]],mesic:["o",["Okénko s Měsícem","Za ním se otáčí kotouč se čtyřmi podobami Měsíce, jednou od úplňku k úplňku. Umístění kotouče kolem osy ciferníku je domněnka."],["Moon window","Behind it turns a disc with four shapes of the Moon, once from full Moon to full Moon. That the disc turns about the axis of the dial is conjecture."],["Mondfenster","Dahinter dreht sich eine Scheibe mit vier Gestalten des Mondes, einmal von Vollmond zu Vollmond. Dass sie sich um die Achse des Zifferblatts dreht, ist eine Vermutung."]],naboj:["o",["Střed ručiček","Společná osa obou ručiček a zvěrokruhu."],["Boss of the hands","The common axis of both hands and the zodiac."],["Nabe der Zeiger","Die gemeinsame Achse beider Zeiger und des Tierkreises."]],hlavniram:["o",["Rám hlavního ciferníku","Malovaná deska s výplněmi v rozích."],["Frame of the main dial","A painted panel with fillings in the corners."],["Rahmen des großen Zifferblatts","Eine bemalte Tafel mit Füllungen in den Ecken."]],hodiny:["o",["Ciferník hodin","Římské číslice od I do XII."],["Hour dial","Roman numerals from I to XII."],["Stundenzifferblatt","Römische Ziffern von I bis XII."]],r_hodiny:["z",["Ručka hodin","Oběhne dvakrát za den."],["Hour hand","It goes round twice a day."],["Stundenzeiger","Er läuft zweimal am Tag um."]],ctvrti:["o",["Ciferník čtvrtí","Číslice I až IIII ukazují čtvrthodiny."],["Quarter dial","The numerals I to IIII show the quarters of the hour."],["Viertelzifferblatt","Die Ziffern I bis IIII zeigen die Viertelstunden."]],r_ctvrti:["o",["Ručka čtvrtí","Oběhne jednou za hodinu."],["Quarter hand","It goes round once an hour."],["Viertelzeiger","Er läuft einmal in der Stunde um."]],dny:["o",["Ciferník dnů v měsíci","Čísla 1 až 31, sudá zastupují tečky."],["Dial of the days of the month","The numbers 1 to 31; dots stand for the even ones."],["Zifferblatt der Monatstage","Die Zahlen 1 bis 31, für die geraden stehen Punkte."]],r_dny:["o",["Ručka dnů v měsíci","V modelu přeskočí o půlnoci. Po kratším měsíci přejde rovnou na jedničku."],["Hand of the days of the month","In the model it jumps at midnight. After a shorter month it goes straight to one."],["Zeiger der Monatstage","Im Modell springt er um Mitternacht. Nach einem kürzeren Monat geht er gleich auf die Eins."]],tyden:["o",["Půlkruh s dny v týdnu","Od neděle vlevo do soboty vpravo."],["Half circle with the days of the week","From Sunday on the left to Saturday on the right."],["Halbkreis mit den Wochentagen","Von Sonntag links bis Samstag rechts."]],r_tyden:["o",["Ručka dnů v týdnu","V modelu přeskočí o půlnoci, ze soboty se vrátí na neděli."],["Hand of the days of the week","In the model it jumps at midnight; from Saturday it returns to Sunday."],["Zeiger der Wochentage","Im Modell springt er um Mitternacht, vom Samstag kehrt er zum Sonntag zurück."]],kalendar:["o",["Kalendář","Pevná deska. Vně měsíce s vybranými svátky, uvnitř léta 1870 až 1881 s datem Velikonoc, délkou masopustu a zatměními Slunce."],["Calendar","A fixed board. Outside, the months with selected feasts; inside, the years 1870 to 1881 with the date of Easter, the length of the carnival season and eclipses of the Sun."],["Kalender","Eine feste Tafel. Außen die Monate mit ausgewählten Festen, innen die Jahre 1870 bis 1881 mit Osterdatum, Länge des Faschings und Sonnenfinsternissen."]],r_kalendar:["z",["Ručka kalendáře","Ukazuje měsíc a stojí uprostřed jeho pole. Jednotlivé dny nejsou na desce rozepsané stejnoměrně, proto na ně neukazuje."],["Calendar hand","It shows the month and stands in the middle of its field. The single days are not spaced evenly on the board, so it does not point to them."],["Kalenderzeiger","Er zeigt den Monat und steht in der Mitte seines Feldes. Die einzelnen Tage sind auf der Tafel nicht gleichmäßig verteilt, daher zeigt er nicht auf sie."]],andel:["f",["Anděl u kalendáře","Jednou rukou přidržuje kalendář, druhou ukazuje šípem na malý kotouč."],["Angel at the calendar","With one hand it holds the calendar, with the other it points an arrow at the small disc."],["Engel am Kalender","Mit einer Hand hält er den Kalender, mit der anderen richtet er einen Pfeil auf die kleine Scheibe."]],sip:["o",["Šíp anděla","Ukazuje na horní okraj kotouče, čte se znak přímo pod ním."],["The angel’s arrow","It points at the top of the disc; the sign right under it is the one to read."],["Pfeil des Engels","Er zeigt auf den oberen Rand der Scheibe, gelesen wird das Zeichen gleich darunter."]],planety:["o",["Kotouč s planetami","Sedm znamení v pořadí dnů v týdnu. Že ukazoval planetu dne a otáčel se o půlnoci, je domněnka."],["Disc with the planets","Seven signs in the order of the days of the week. That it showed the planet of the day and turned at midnight is conjecture."],["Planetenscheibe","Sieben Zeichen in der Reihe der Wochentage. Dass sie den Planeten des Tages zeigte und sich um Mitternacht drehte, ist eine Vermutung."]],biti:["o",["Kotouč s počtem úderů","Číslice mají rozestupy jako na závěrkovém kole. Šíp ukazuje hodinu, která odbila naposledy."],["Disc with the number of strokes","The numerals are spaced as on a count wheel. The arrow shows the hour that was struck last."],["Scheibe mit der Zahl der Schläge","Die Ziffern haben Abstände wie an einer Schlossscheibe. Der Pfeil zeigt die zuletzt geschlagene Stunde."]],oblaka:["o",["Řezaná oblaka","Z oblaku vystupuje anděl. Řezba do závitů je domněnka po vzoru obláčků dochovaných z původního orloje."],["Carved clouds","The angel steps out of the cloud. The spiral carving is conjecture, after the small clouds that survive from the original clock."],["Geschnitzte Wolken","Aus der Wolke tritt der Engel. Die spiralförmige Schnitzerei ist Vermutung nach dem Vorbild kleiner Wolken, die von der ursprünglichen Uhr erhalten sind."]],konzola:["o",["Konzola se svitkem","Deska s lištou stočenou do svitku, před ní leží oblaka. Svitek je z dřevěného modelu. Vnější obrys vychází z konzol, které na orloji stály roku 1863, a je prodloužený až ke stěně."],["Console with a scroll","A board with a moulding rolled into a scroll; the clouds lie in front of it. The scroll comes from the wooden model. The outer outline follows the consoles that stood on the clock in 1863 and is drawn out to the wall."],["Konsole mit Volute","Ein Brett mit einer Leiste, die sich zur Volute einrollt, davor liegen die Wolken. Die Volute stammt vom Holzmodell. Der äußere Umriss folgt den Konsolen, die 1863 an der Uhr standen, und ist bis zur Wand verlängert."]],balustry:["o",["Kuželky pod římsou","Řada soustružených sloupků, jen ozdoba."],["Balusters under the cornice","A row of turned balusters, only an ornament."],["Baluster unter dem Gesims","Eine Reihe gedrechselter Baluster, nur Schmuck."]],sokl:["o",["Sokl","Kamenný podstavec kalendáře."],["Plinth","The stone base of the calendar."],["Sockel","Der steinerne Unterbau des Kalenders."]],zvon:["o",["Zvon","Jeden ze šesti. Tón ani to, zda měl opravdu hrát, neznáme."],["Bell","One of six. Its pitch, and whether it was really meant to play, is not known."],["Glocke","Eine von sechs. Tonhöhe und ob sie wirklich spielen sollte, wissen wir nicht."]],andilek:["f",["Andílek s kladívkem","Sedí na okraji police jako zvoník. V modelu se nehýbe."],["Cherub with a mallet","It sits on the edge of the shelf like a bell-ringer. In the model it does not move."],["Putto mit Hämmerchen","Er sitzt wie ein Glöckner auf der Bordkante. Im Modell bewegt er sich nicht."]],skrin:["o",["Police se zvony","Tři patra zvonů mezi oběma výjevy."],["Shelves with the bells","Three tiers of bells between the two scenes."],["Borde mit den Glocken","Drei Reihen Glocken zwischen den beiden Szenen."]],lambrekyn:["o",["Drapérie","Červený závěs se zlatým lemem."],["Drapery","A red valance with a gold border."],["Draperie","Ein roter Behang mit goldenem Saum."]],vaclav:["f",["Svatý Václav","Kníže na bílém koni s kopím."],["Saint Wenceslas","The prince on a white horse with a lance."],["Heiliger Wenzel","Der Fürst auf weißem Pferd mit Lanze."]],jiri:["f",["Svatý Jiří","Na tmavém koni bojuje s drakem."],["Saint George","On a dark horse he fights the dragon."],["Heiliger Georg","Auf dunklem Pferd kämpft er mit dem Drachen."]],tocna:["h",["Točna","Kotouč, na kterém měl průvod jezdit dokola. Že se výjev otáčel, uvádí zpráva o restaurování. Velikost a pohon neznáme, proto stojí."],["Turntable","The disc on which the procession was to go round. The restoration report says that the scene turned. Its size and drive are not known, so it stands still."],["Drehscheibe","Die Scheibe, auf der der Zug im Kreis fahren sollte. Dass sich die Szene drehte, sagt der Restaurierungsbericht. Größe und Antrieb kennen wir nicht, daher steht sie still."]],josef:["f",["Svatý Josef","Vede osla s Marií. Na dřevěném modelu mu chybějí chodidla, sandály a hůl jsou domyšlené."],["Saint Joseph","He leads the donkey with Mary. On the wooden model his feet are missing; the sandals and the staff are imagined."],["Heiliger Josef","Er führt den Esel mit Maria. Am Holzmodell fehlen ihm die Füße, Sandalen und Stab sind frei ergänzt."]],marie:["g",["Marie s dítětem","Jede na oslu, výjev je Útěk do Egypta. Hlavu dítěte bylo třeba dotvořit."],["Mary with the Child","She rides a donkey; the scene is the Flight into Egypt. The head of the Child had to be made up."],["Maria mit dem Kind","Sie reitet auf dem Esel, die Szene ist die Flucht nach Ägypten. Der Kopf des Kindes musste ergänzt werden."]],kral_c:["f",["Král v červeném","Jeden ze Tří králů. Co drží v ruce, nejde na dřevěném modelu určit."],["King in red","One of the Three Kings. What he holds cannot be made out on the wooden model."],["König in Rot","Einer der Heiligen Drei Könige. Was er hält, ist am Holzmodell nicht zu erkennen."]],kral_m:["f",["Král se zlatou korunou","Druhý ze Tří králů nese dar."],["King with a golden crown","The second of the Three Kings carries a gift."],["König mit goldener Krone","Der zweite der Heiligen Drei Könige trägt eine Gabe."]],kral_z:["f",["Třetí král","Barva tuniky je domněnka."],["Third king","The colour of his tunic is conjecture."],["Dritter König","Die Farbe seiner Tunika ist eine Vermutung."]],paze:["g",["Páže","Doprovod králů."],["Page","An attendant of the kings."],["Page","Begleiter der Könige."]],opona:["o",["Opona","Červený závěs po stranách výjevu."],["Curtain","A red curtain at the sides of the scene."],["Vorhang","Ein roter Vorhang an den Seiten der Szene."]],arkada:["o",["Dvojité okno výjevu","Dva oblouky se sloupkem uprostřed."],["Double window of the scene","Two arches with a small pier in the middle."],["Doppelfenster der Szene","Zwei Bögen mit einem kleinen Pfeiler in der Mitte."]],krajina:["h",["Krajina za průvodem","Malované pozadí, aby za okny nebyla prázdná stěna. V dřevěném modelu je tu vidět skrz."],["Landscape behind the procession","A painted background, so that no bare wall shows behind the windows. The wooden model is open here."],["Landschaft hinter dem Zug","Ein gemalter Hintergrund, damit hinter den Fenstern keine leere Wand steht. Das Holzmodell ist hier offen."]],komora:["h",["Komora za výjevem","Místo pro figury za oknem."],["Room behind the scene","The space for the figures behind the window."],["Kammer hinter der Szene","Der Raum für die Figuren hinter dem Fenster."]],nuz:["f",["Muž s nožem","Stojí u šňůry s korálky, proti němu muž se sekerou."],["Man with a knife","He stands at the string of beads, facing the man with the axe."],["Mann mit Messer","Er steht an der Perlenschnur, ihm gegenüber der Mann mit der Axt."]],sekera:["f",["Muž se sekerou","Stojí u šňůry s korálky, proti němu muž s nožem."],["Man with an axe","He stands at the string of beads, facing the man with the knife."],["Mann mit Axt","Er steht an der Perlenschnur, ihm gegenüber der Mann mit dem Messer."]],provaz:["o",["Šňůra s dvanácti korálky","Snad počítala hodiny nebo měsíce, k čemu opravdu sloužila, nevíme."],["String of twelve beads","Perhaps it counted the hours or the months; what it was really for is not known."],["Schnur mit zwölf Perlen","Vielleicht zählte sie Stunden oder Monate, wozu sie wirklich diente, wissen wir nicht."]],mnich:["f",["Mnich","V černém hábitu s provazem kolem pasu."],["Monk","In a black habit with a rope round the waist."],["Mönch","In schwarzer Kutte mit einem Strick um die Hüfte."]],trubac:["f",["Trubač","Nástroj je na dřevěném modelu nezřetelný, jeho tvar je domněnka."],["Trumpeter","The instrument is indistinct on the wooden model; its shape is conjecture."],["Trompeter","Das Instrument ist am Holzmodell undeutlich, seine Form ist eine Vermutung."]],ucenci:["m",["Dva učenci u glóbu","Malba na desce mezi domky. Obloha nad nimi je přidaná, pole je vyšší než na dřevěném modelu."],["Two scholars at a globe","A painting on a panel between the houses. The sky above them has been added, as the field is taller than on the wooden model."],["Zwei Gelehrte am Globus","Eine Malerei auf einer Tafel zwischen den Häuschen. Der Himmel über ihnen ist ergänzt, das Feld ist höher als am Holzmodell."]],domek:["o",["Domek","Budka pro dvě figury s volutami po stranách."],["Little house","A booth for two figures with scrolls at the sides."],["Häuschen","Eine Bude für zwei Figuren mit Voluten an den Seiten."]],strecha:["o",["Střecha domku","Červená, žebrovaná, nahoře lucerna se zvonkem."],["Roof of the little house","Red and ribbed, with a lantern and a small bell on top."],["Dach des Häuschens","Rot und gerippt, oben eine Laterne mit Glöckchen."]],luneta:["m",["Malba pod klenbou","Hvězdáři s glóby, dalekohledem a plány. Aby vyplnila výklenek, je proti dřevěnému modelu zvětšená, a to je domněnka."],["Painting under the vault","Astronomers with globes, a telescope and plans. To fill the niche it is larger than on the wooden model, and that is conjecture."],["Malerei unter dem Gewölbe","Sternkundige mit Globen, Fernrohr und Plänen. Damit sie die Nische füllt, ist sie größer als am Holzmodell, und das ist eine Vermutung."]],fmt:["p",["Nápis FMT ve věnci","Iniciály Františka Štěpána Lotrinského a Marie Terezie."],["The letters FMT in a wreath","The initials of Francis Stephen of Lorraine and Maria Theresa."],["Die Buchstaben FMT im Kranz","Die Initialen von Franz Stephan von Lothringen und Maria Theresia."]],spqo:["p",["Písmena S P Q O","Senatus populusque Olomucensis, rada a lid olomoucký. Čtou se po směru hodin, poslední je nejisté."],["The letters S P Q O","Senatus populusque Olomucensis, the council and people of Olomouc. They read clockwise; the last one is uncertain."],["Die Buchstaben S P Q O","Senatus populusque Olomucensis, Rat und Volk von Olmütz. Man liest sie im Uhrzeigersinn, der letzte ist unsicher."]],velkysloup:["o",["Sloup","Odděluje zvony od postranních výjevů."],["Column","It divides the bells from the scenes at the sides."],["Säule","Sie trennt die Glocken von den Szenen an den Seiten."]],malysloup:["o",["Sloupek","Odděluje ciferníky nebo nese anděla."],["Small column","It divides the dials or carries an angel."],["Kleine Säule","Sie trennt die Zifferblätter oder trägt einen Engel."]],police:["o",["Římsička mezi ciferníky","Odděluje horní a dolní ciferník."],["Small ledge between the dials","It divides the upper dial from the lower."],["Kleines Gesims zwischen den Zifferblättern","Es trennt das obere vom unteren Zifferblatt."]],pole:["o",["Malované pole","Rámovaná deska truhlařiny."],["Painted field","A framed panel of the woodwork."],["Bemaltes Feld","Eine gerahmte Tafel der Tischlerarbeit."]],rimsa:["o",["Římsa","Odděluje patra líce."],["Cornice","It divides the storeys of the front."],["Gesims","Es trennt die Geschosse der Schauseite."]],stena:["o",["Stěna líce","Malovaná deska za ciferníky a kalendářem."],["Wall of the front","The painted panel behind the dials and the calendar."],["Wand der Schauseite","Die bemalte Tafel hinter Zifferblättern und Kalender."]],kraj:["h",["Pruh vedle výjevu","Vyplňuje úzkou mezeru mezi výjevem a stěnou výklenku."],["Strip beside the scene","It fills the narrow gap between the scene and the wall of the niche."],["Streifen neben der Szene","Er füllt die schmale Lücke zwischen der Szene und der Nischenwand."]],zada:["h",["Zadní deska","Zakrývá mezery mezi patry."],["Backing panel","It covers the gaps between the storeys."],["Rückwand","Sie deckt die Lücken zwischen den Geschossen."]],stenabok:["t",["Boční stěna výklenku","Výklenek ve zdi radnice pochází nejpozději z poloviny 15. století. Stály v něm všechny postavené podoby orloje."],["Side wall of the niche","The niche in the town hall wall dates from the middle of the 15th century at the latest. Every version of the clock that was built stood in it."],["Seitenwand der Nische","Die Nische in der Rathausmauer stammt spätestens aus der Mitte des 15. Jahrhunderts. In ihr standen alle gebauten Fassungen der Uhr."]],klenbasd:["t",["Klenba výklenku","Lomený oblouk nad orlojem."],["Vault of the niche","The pointed arch above the clock."],["Gewölbe der Nische","Der Spitzbogen über der Uhr."]],podlaha:["t",...bn.podlaha.slice(1)],portal:bn.portal,stitu:bn.stitu,vez:bn.vez,veznihodiny:bn.veznihodiny,kram:bn.kram,okno:bn.okno,strecharad:bn.strecha,radnice:bn.radnice,namesti:bn.namesti},sd=(e)=>(Uv.find(([t])=>t.test(e))||[])[1],ml=(e)=>Nv[e];var{hP:db,moves2:ub,...Fv}=Qc,ni={...Fv,title:["Návrh orloje připisovaný Janu Prokešovi","The clock design attributed to Jan Prokeš","Der Jan Prokeš zugeschriebene Uhrenentwurf"],"name1866-prokes":["Návrh připisovaný Prokešovi","Design attributed to Prokeš","Prokeš zugeschriebener Entwurf"],over:["Orloj, který v Olomouci nikdy nestál","A clock that never stood in Olomouc","Eine Uhr, die nie in Olmütz stand"],note:["Takhle orloj nikdy nevypadal, jde o domněnku. Polohy ručiček jsou dnešní výpočet.","The clock never looked like this; it is conjecture. The positions of the hands are computed today.","So sah die Uhr nie aus, es ist eine Vermutung. Die Stellungen der Zeiger sind heute berechnet."],planet:["Planeta dne","Planet of the day","Planet des Tages"],rHour:["Hodina","Hour","Stunde"],rStruck:["Naposledy odbilo","Last struck","Zuletzt geschlagen"],rMonth:["Pole kalendáře","Field of the calendar","Feld des Kalenders"],moves1:["Ručky a kotouče se otáčejí podle toho, co jejich stupnice ukazují. Hlavní ciferník je spočítaný pro Olomouc: ručka Slunce jde podle středního času, zvěrokruh a ručka Měsíce podle dnešního výpočtu oblohy. Kotouč s Měsícem se otočí jednou od úplňku k úplňku. Skoky o půlnoci, na celou hodinu a na začátku měsíce jsou zvolené dnes.","The hands and the discs turn according to what their scales show. The main dial is computed for Olomouc: the Sun hand keeps mean time, the zodiac and the Moon hand follow a present-day computation of the sky. The disc with the Moon turns once from full Moon to full Moon. The jumps at midnight, at the full hour and at the beginning of the month are a present-day choice.","Zeiger und Scheiben drehen sich nach dem, was ihre Skalen zeigen. Das große Zifferblatt ist für Olmütz berechnet: Der Sonnenzeiger folgt der mittleren Zeit, Tierkreis und Mondzeiger folgen einer heutigen Berechnung des Himmels. Die Mondscheibe dreht sich einmal von Vollmond zu Vollmond. Die Sprünge um Mitternacht, zur vollen Stunde und am Monatsanfang sind eine heutige Wahl."],moves2:["Figury, točna se Třemi králi, andílci a zvony stojí. Co je mělo pohánět a kdy se měly hýbat, nevíme. Stroj ani převody navržené nejsou.","The figures, the turntable with the Three Kings, the cherubs and the bells stand still. What was to drive them and when they were to move is not known. No movement or gearing has been designed.","Figuren, Drehscheibe mit den Heiligen Drei Königen, Putten und Glocken stehen still. Was sie antreiben und wann sie sich bewegen sollten, wissen wir nicht. Uhrwerk und Räder sind nicht entworfen."],author:["© 2026 David Knespl. Prameny: dřevěný model v Muzeu hlavního města Prahy podle zprávy o restaurování (V. Klimszová a J. Chalupová, Fórum pro konzervátory-restaurátory 1/2021), D. Knespl, Jan Prokeš, hodinář ze Sobotky (Zpravodaj Společnosti přátel starožitných hodin 33/2018), zpráva komise z 25. února 1866.","© 2026 David Knespl. Sources: the wooden model in the Prague City Museum after the report on its restoration (V. Klimszová and J. Chalupová, Fórum pro konzervátory-restaurátory 1/2021), D. Knespl on Jan Prokeš, clockmaker of Sobotka (Zpravodaj Společnosti přátel starožitných hodin 33/2018), the committee report of 25 February 1866.","© 2026 David Knespl. Quellen: das Holzmodell im Museum der Hauptstadt Prag nach dem Restaurierungsbericht (V. Klimszová und J. Chalupová, Fórum pro konzervátory-restaurátory 1/2021), D. Knespl über Jan Prokeš, Uhrmacher in Sobotka (Zpravodaj Společnosti přátel starožitných hodin 33/2018), der Kommissionsbericht vom 25. Februar 1866."],lib:["Figury a malby vytvořil počítač podle dřevěného modelu (Qwen-Image-Edit, TRELLIS.2). Prostor vykresluje knihovna three.js (licence MIT).","The figures and paintings were generated by computer after the wooden model (Qwen-Image-Edit, TRELLIS.2). The scene is drawn by the three.js library (MIT licence).","Figuren und Malereien erzeugte der Computer nach dem Holzmodell (Qwen-Image-Edit, TRELLIS.2). Den Raum zeichnet die Bibliothek three.js (MIT-Lizenz)."]},gl={celek:{b:["Celek","Whole","Ganzes"],h:["Návrh, jak se mohl postavit","The design as it could have been built","Der Entwurf, wie er hätte gebaut werden können"],t:["Dole kalendář se dvěma anděly, nad ním hlavní ciferník a čtyři malé, výš zvony mezi dvěma výjevy, domky s figurami a nahoře malba. Náměty a uspořádání jsou z malého dřevěného modelu, výšky pater a velikost ciferníků ze skutečného orloje. Že Prokeš zamýšlel stejné proporce a že model radnici předložil jako návrh, jsou domněnky. Orloj podle něj nevznikl.","Below, the calendar with two angels; above it the main dial and four small ones, then the bells between two scenes, the little houses with figures and a painting. The subjects and their arrangement come from a small wooden model, the storey heights and the size of the dials from the real clock. That Prokeš intended the same proportions and offered the model to the town hall as a design is conjecture. The clock was never built to it.","Unten der Kalender mit zwei Engeln, darüber ein großes und vier kleine Zifferblätter, dann die Glocken zwischen zwei Szenen, Häuschen mit Figuren und eine Malerei. Motive und Anordnung stammen von einem kleinen Holzmodell, Geschosshöhen und Größe der Zifferblätter von der wirklichen Uhr. Dass Prokeš dieselben Proportionen wollte und das Modell dem Rathaus als Entwurf vorlegte, ist eine Vermutung. Gebaut wurde die Uhr danach nie."]},astrolab:{b:["Hlavní ciferník","Main dial","Großes Zifferblatt"],h:["Astroláb","The astrolabe","Das Astrolabium"],t:["Šipka ukazuje čas na kruhu s čísly. Barva pod zlaceným sluncem říká, jestli je den, soumrak, nebo noc, zlaté čáry dělí den na dvanáct stejných dílů. Na dřevěném modelu je síť čar jen přibližná a zvěrokruh chybí, tady je vše spočítané pro Olomouc.","The arrow shows the time on the ring of numerals. The colour under the gilt Sun tells whether it is day, twilight or night; the golden lines divide the day into twelve equal parts. On the wooden model the net of lines is only approximate and there is no zodiac; here everything is computed for Olomouc.","Der Pfeil zeigt die Zeit auf dem Ziffernring. Die Farbe unter der vergoldeten Sonne sagt, ob es Tag, Dämmerung oder Nacht ist, die goldenen Linien teilen den Tag in zwölf gleiche Teile. Am Holzmodell ist das Liniennetz nur ungefähr und der Tierkreis fehlt, hier ist alles für Olmütz berechnet."],act:"aDay"},mesic:{b:["Měsíc","Moon","Mond"],h:["Okénko s Měsícem","The Moon window","Das Mondfenster"],t:["Za ciferníkem se otáčí kotouč se čtyřmi podobami Měsíce. V okénku se střídá úplněk, poslední čtvrť, nov a první čtvrť, mezi obrazy bývá okénko tmavé. Okénko má i dřevěný model, zvěrokruh, který ho občas zakryje, je doplněný dnes.","Behind the dial turns a disc with four shapes of the Moon. Full Moon, last quarter, new Moon and first quarter follow one another in the window; between the pictures it can be dark. The wooden model has this window too; the zodiac that now and then covers it is a present-day addition.","Hinter dem Zifferblatt dreht sich eine Scheibe mit vier Gestalten des Mondes. Im Fenster folgen Vollmond, letztes Viertel, Neumond und erstes Viertel aufeinander; zwischen den Bildern ist es zeitweise dunkel. Das Fenster hat auch das Holzmodell, der Tierkreis, der es gelegentlich verdeckt, ist eine heutige Ergänzung."],act:"aMoon"},hodiny:{b:["Hodiny a čtvrti","Hours and quarters","Stunden und Viertel"],h:["Levé ciferníky","The left dials","Die linken Zifferblätter"],t:["Nahoře hodiny, dole čtvrti, každé na vlastním ciferníku. Ručka hodin se na dřevěném modelu nedochovala, její tvar je domněnka.","Hours above, quarters below, each on a dial of its own. The hour hand of the wooden model has not survived; its shape is conjecture.","Oben die Stunden, unten die Viertel, jeweils auf einem eigenen Zifferblatt. Der Stundenzeiger des Holzmodells ist nicht erhalten, seine Form ist eine Vermutung."],act:"aHour"},dny:{b:["Týden a den","Week and day","Woche und Tag"],h:["Pravé ciferníky","The right dials","Die rechten Zifferblätter"],t:["Nahoře den v týdnu na půlkruhu, dole den v měsíci od 1 do 31. Obě ručky tu přeskočí o půlnoci, což je dnešní volba.","Above, the day of the week on a half circle; below, the day of the month from 1 to 31. Here both hands jump at midnight, which is a present-day choice.","Oben der Wochentag auf einem Halbkreis, unten der Monatstag von 1 bis 31. Hier springen beide Zeiger um Mitternacht, was eine heutige Wahl ist."],act:"aMidnight"},kalendar:{clear:!0,b:["Kalendář","Calendar","Kalender"],h:["Kalendář na dvanáct let","A calendar for twelve years","Ein Kalender für zwölf Jahre"],t:["Na vnějším pruhu jsou měsíce s vybranými svátky, uvnitř léta 1870 až 1881 s datem Velikonoc, délkou masopustu a čtyřmi zatměními Slunce. Ručka ukazuje měsíc. Letopočty mluví proti tomu, že by model patřil už k nabídce z roku 1866. Na dřevěném modelu je kalendář v přepočtu o třetinu větší.","The outer band has the months with selected feasts, the inner one the years 1870 to 1881 with the date of Easter, the length of the carnival season and four eclipses of the Sun. The hand shows the month. The years speak against the model having belonged to the offer of 1866. On the wooden model the calendar is, to scale, a third larger.","Der äußere Streifen hat die Monate mit ausgewählten Festen, der innere die Jahre 1870 bis 1881 mit dem Osterdatum, der Länge des Faschings und vier Sonnenfinsternissen. Der Zeiger zeigt den Monat. Die Jahreszahlen sprechen dagegen, dass das Modell schon zum Angebot von 1866 gehörte. Am Holzmodell ist der Kalender umgerechnet um ein Drittel größer."],act:"aMonth"},mriz:{b:["Mříž","Railing","Gitter"],h:["Mříž před výklenkem","The railing in front of the niche","Das Gitter vor der Nische"],t:["Dřevěný model ji nemá, tady je navíc. Na fotografii z roku 1863 stojí před výklenkem a podle ní má i tvar. Jestli měla u nového orloje zůstat, nevíme. U částí, které leží za ní, se odsune sama.","The wooden model does not have it; it is added here. In a photograph of 1863 it stands in front of the niche, and that gives it its shape. Whether it was to stay with the new clock is not known. At the stops for parts behind it, it steps aside by itself.","Das Holzmodell zeigt es nicht, hier ist es ergänzt. Auf einer Fotografie von 1863 steht es vor der Nische, daher hat es seine Form. Ob es bei der neuen Uhr bleiben sollte, wissen wir nicht. Bei Teilen, die dahinter liegen, weicht es von selbst."],act:"aGrille"},oblaka:{clear:!0,b:["Oblaka","Clouds","Wolken"],h:["Řezaná oblaka","Carved clouds","Geschnitzte Wolken"],t:["Za oběma anděly jsou oblaka v konzole zakončené svitkem. Obrys konzoly na dřevěném modelu dobře souhlasí s konzolami, které na orloji stály roku 1863. Závity jsou v rekonstrukci podle obláčků z olomouckého orloje 18. století, které se dochovaly v muzeu. Že by na ně Prokeš navázal, je domněnka.","Behind both angels are clouds in a console that ends in a scroll. The outline of the console on the wooden model agrees well with the consoles that stood on the clock in 1863. In the reconstruction the whorls follow small clouds from the Olomouc clock of the 18th century, which survive in the museum. That Prokeš would have taken them up is conjecture.","Hinter beiden Engeln sind Wolken in einer Konsole, die in einer Volute endet. Der Umriss der Konsole am Holzmodell stimmt gut mit den Konsolen überein, die 1863 an der Uhr standen. Die Windungen folgen in der Rekonstruktion kleinen Wolken der Olmützer Uhr des 18. Jahrhunderts, die im Museum erhalten sind. Dass Prokeš an sie angeknüpft hätte, ist eine Vermutung."]},planeta:{clear:!0,b:["Planety","Planets","Planeten"],h:["Kotouč s planetami","The disc with the planets","Die Planetenscheibe"],t:["Anděl míří šípem na horní okraj kotouče. Sedm znamení jde v pořadí dnů v týdnu, proto kotouč v rekonstrukci ukazuje planetu dne. Zpráva o restaurování v nich vidí vládce roku.","The angel points an arrow at the top of the disc. The seven signs follow the order of the days of the week, so in the reconstruction the disc shows the planet of the day. The restoration report sees them as the rulers of the year.","Der Engel richtet einen Pfeil auf den oberen Rand der Scheibe. Die sieben Zeichen folgen der Reihe der Wochentage, daher zeigt die Scheibe in der Rekonstruktion den Planeten des Tages. Der Restaurierungsbericht sieht in ihnen die Jahresregenten."],act:"aMidnight"},uder:{clear:!0,b:["Bití","Striking","Schlagwerk"],h:["Kotouč podle závěrkového kola","The disc drawn like a count wheel","Die Scheibe nach Art der Schlossscheibe"],t:["Mezery mezi číslicemi rostou s počtem úderů jako na závěrkovém kole, které řídí bití. Šíp druhého anděla ukazuje, kolikátá hodina odbila naposledy.","The gaps between the numerals grow with the number of strokes, as on the count wheel that governs the striking. The arrow of the second angel shows which hour was struck last.","Die Abstände zwischen den Ziffern wachsen mit der Zahl der Schläge wie an der Schlossscheibe, die das Schlagen steuert. Der Pfeil des zweiten Engels zeigt, welche Stunde zuletzt geschlagen wurde."],act:"aStrike"},zvonkohra:{b:["Zvony","Bells","Glocken"],h:["Šest zvonů a šest andílků","Six bells and six cherubs","Sechs Glocken und sechs Putten"],t:["Na třech policích visí šest zvonů, po stranách sedí andílci s kladívky. Starý orloj měl andělů šestnáct. Tón zvonů ani to, zda měly opravdu hrát, neznáme.","Six bells hang on three shelves, with cherubs holding mallets sitting beside them. The old clock had sixteen angels. The pitch of the bells, and whether they were really meant to play, is not known.","Auf drei Borden hängen sechs Glocken, daneben sitzen Putten mit Hämmerchen. Die alte Uhr hatte sechzehn Engel. Die Tonhöhe der Glocken und ob sie wirklich spielen sollten, wissen wir nicht."]},jezdci:{b:["Jezdci","Horsemen","Reiter"],h:["Svatý Václav a svatý Jiří","Saint Wenceslas and Saint George","Heiliger Wenzel und heiliger Georg"],t:["Svatý Václav na bílém koni, proti němu svatý Jiří s drakem. Postoj a šaty jsou z dřevěného modelu, řezby vytvořil počítač a tváře i záda jsou domyšlené.","Saint Wenceslas on a white horse, facing him Saint George with the dragon. Their posture and dress come from the wooden model; the carvings were generated by computer, and the faces and backs are imagined.","Der heilige Wenzel auf weißem Pferd, ihm gegenüber der heilige Georg mit dem Drachen. Haltung und Kleidung stammen vom Holzmodell, die Schnitzereien erzeugte der Computer, Gesichter und Rückseiten sind frei ergänzt."]},kralove:{b:["Tři králové","Three Kings","Drei Könige"],h:["Točna se Třemi králi","The turntable with the Three Kings","Die Drehscheibe mit den Heiligen Drei Königen"],t:["Na kotouči za oknem měli jezdit dokola Tři králové s pážaty, Josef a Marie s dítětem na oslu. Že se výjev otáčel, uvádí zpráva o restaurování. Pořadí průvodu a pohon neznáme, točna proto stojí.","On a disc behind the window the Three Kings with their pages, Joseph and Mary with the Child on a donkey were to go round. The restoration report says that the scene turned. The order of the procession and the drive are not known, so the table stands still.","Auf einer Scheibe hinter dem Fenster sollten die Heiligen Drei Könige mit Pagen, Josef und Maria mit dem Kind auf dem Esel im Kreis fahren. Dass sich die Szene drehte, sagt der Restaurierungsbericht. Reihenfolge und Antrieb kennen wir nicht, daher steht die Scheibe still."]},domky:{b:["Domky","Little houses","Häuschen"],h:["Domky s figurami","The little houses with figures","Die Häuschen mit Figuren"],t:["Vlevo muž s nožem a muž se sekerou u šňůry s dvanácti korálky, vpravo mnich a trubač. Mezi domky stojí dva učenci u glóbu. K čemu šňůra sloužila, nevíme.","On the left a man with a knife and a man with an axe at a string of twelve beads, on the right a monk and a trumpeter. Between the houses two scholars stand at a globe. What the string was for is not known.","Links ein Mann mit Messer und einer mit Axt an einer Schnur mit zwölf Perlen, rechts ein Mönch und ein Trompeter. Zwischen den Häuschen stehen zwei Gelehrte an einem Globus. Wozu die Schnur diente, wissen wir nicht."]},luneta:{b:["Malba","Painting","Malerei"],h:["Malba pod klenbou","The painting under the vault","Die Malerei unter dem Gewölbe"],t:["Hvězdáři s glóby, dalekohledem a plány. Na dřevěném modelu je malba v přepočtu vysoká jen asi 0,8 m a končí hluboko pod klenbou. V rekonstrukci vyplňuje celý oblouk nad domky, a to je domněnka.","Astronomers with globes, a telescope and plans. On the wooden model the painting is, to scale, only about 0.8 m high and ends far below the vault. In the reconstruction it fills the whole arch above the little houses, and that is conjecture.","Sternkundige mit Globen, Fernrohr und Plänen. Am Holzmodell ist die Malerei umgerechnet nur etwa 0,8 m hoch und endet weit unter dem Gewölbe. In der Rekonstruktion füllt sie den ganzen Bogen über den Häuschen, und das ist eine Vermutung."]},stit:{b:["Nápisy","Inscriptions","Inschriften"],h:["Písmena ve štítu","The letters in the gable","Die Buchstaben im Giebel"],t:["FMT ve věnci jsou iniciály Františka Štěpána Lotrinského a Marie Terezie. Písmena S P Q O kolem znamenají rada a lid olomoucký. Poslední písmeno je na dřevěném modelu špatně čitelné.","FMT in the wreath are the initials of Francis Stephen of Lorraine and Maria Theresa. The letters S P Q O around it stand for the council and people of Olomouc. The last letter is hard to read on the wooden model.","FMT im Kranz sind die Initialen von Franz Stephan von Lothringen und Maria Theresia. Die Buchstaben S P Q O ringsum bedeuten Rat und Volk von Olmütz. Der letzte Buchstabe ist am Holzmodell schlecht lesbar."]},radnice:{b:["Radnice","Town hall","Rathaus"],h:["Radnice kolem výklenku","The town hall around the niche","Das Rathaus um die Nische"],t:["Radnice je v modelu společná pro všechny podoby orloje. Tady ukazuje stav z 60. let 19. století podle fotografií, tedy dobu, kdy se Prokeš o opravu ucházel.","The town hall is shared by all versions of the clock. Here it shows the state of the 1860s after photographs, the time when Prokeš applied for the repair.","Das Rathaus ist im Modell für alle Fassungen der Uhr dasselbe. Hier zeigt es den Zustand der 1860er Jahre nach Fotografien, also die Zeit, in der sich Prokeš um die Reparatur bewarb."]}};var vl=[1800,2100],ad=null,Fs=[0,5.0803],od={slunce:Fs,sluncko:Fs,luna:Fs,zverokruh:Fs,faze:Fs,hodina:[-1.996,5.7065],ctvrt:[-1.996,4.5024],tyden:[1.996,5.4275],den:[1.996,4.5024],rok:[0,2.738],planeta:[-2.06,2.11],uder:[2.06,2.11],mriz:[0,0],"1866-prokes":{}},ld=17.2514,hd=(e)=>(e-Date.UTC(2000,0,1))/id+ld/360,Os=23.4562,cd=(e)=>Math.tan((45+e/2)*sn),rd=(e,t)=>[xn(Math.atan2(st(e)*Us(Os)-Math.tan(t*sn)*st(Os),Us(e))/sn,360),Math.asin(st(t)*Us(Os)+Us(t)*st(Os)*st(e))/sn];function Ov(e){let t=Math.floor(e),n=(e-t)*24,i=e-ld/360-0.5,s=i/36525,r=357.52911+35999.05029*s,a=xn(280.46646+36000.76983*s+(1.914602-0.004817*s)*st(r)+0.019993*st(2*r)+0.000289*st(3*r)-0.00569,360),o=218.3165+481267.8813*s,l=297.8502+445267.1115*s,h=357.5291+35999.0503*s,c=134.9634+477198.8676*s,d=93.2721+483202.0175*s,u=o+6.289*st(c)+1.274*st(2*l-c)+0.658*st(2*l)+0.214*st(2*c)-0.185*st(h)-0.114*st(2*d)+0.059*st(2*l-2*c)+0.057*st(2*l-h-c)+0.053*st(2*l+c)+0.046*st(2*l-h)-0.041*st(h-c)-0.035*st(l)-0.03*st(h+c),m=5.128*st(d)+0.281*st(c+d)+0.278*st(c-d)+0.173*st(2*l-d)+0.055*st(2*l-c+d)+0.046*st(2*l-c-d)+0.033*st(2*l+d),[y,v]=rd(a,0),f=15*(n-12),p=f+y;return{t:n,day:t,H:f,L:a,dec:v,ring:p-90,Hm:p-rd(u,m)[0],moon:xn(u,360),phase:xn(u-a,360)}}var Bv=[0,9.4,23.8,38.9,60.1,88.9,117.5,156.2,195.2,245.2,295.2,347.6],dd=Math.asin(0.19)/sn,Hv=(180+2*dd)/7,Gv=0.9109573200000001/cd(Os);function ls(e,t){let n=Ov(t),i=Ns(t),s=i.getUTCDay(),r=xn(Math.floor(n.t+0.000000001)-1,12)+1,a=90-n.H,o=cd(n.dec)*Gv;return{s:{...n,week:s,strokes:r,date:i.getUTCDate()},far:o,shift:{sluncko:o-ud},a:{slunce:a,sluncko:a,luna:90-n.Hm,zverokruh:90-n.ring,faze:n.phase-180,hodina:90-30*n.t,ctvrt:90-360*xn(n.t,1),den:90-(i.getUTCDate()-0.5)*360/31,tyden:180+dd-(s+0.5)*Hv,planeta:-360*s/7,uder:Bv[r-1],rok:90-30*i.getUTCMonth()-15,mriz:0}}}var Vv=[1870,2,16,9.333333333333334],ud=0,fd=ls("1866-prokes",os(...Vv));ud=fd.far;var na={"1866-prokes":{...fd.a,faze:0}},Wv=new Set(["andilek","zvon","radnice","police","malysloup"]),jv=new Set(["andel","sip","oblaka","konzola","opona","arkada","komora","domek","strecha","pole"]),pd=(e)=>{let t=sd(e),n=e.match(/_\d?([LP])[LP]?\d*(_|$)/)?.[1]??"",i=e.match(/_(\d+)/)?.[1]??"";return!t?e:t==="andilek"||t==="zvon"?t+"|"+i+n:Wv.has(t)?t+"|"+e:jv.has(t)?t+"|"+n:t},md={mriz:[[0,1.75,1.9],[6.6,3.8],[0.3,0.06,1]],celek:[[0,7.05,0],[6.4,14.4],[-0.1,-0.02,1]],astrolab:[[0,5.08,0],[2.4,2.4],[0.08,-0.05,1]],mesic:[[0,4.66,0],[1,0.9],[0.1,-0.05,1]],hodiny:[[-1.996,5.02,0],[1.6,2.6],[0.16,-0.05,1]],dny:[[1.996,5.02,0],[1.6,2.6],[-0.16,-0.05,1]],kalendar:[[0,2.6,0],[3.1,2.7],[-0.08,0.04,1]],oblaka:[[2.1,3.02,0],[1.8,1.75],[0.05,-0.06,1]],planeta:[[-1.865,2.62,0],[1.9,2.5],[0.16,0,1]],uder:[[1.865,2.62,0],[1.9,2.5],[-0.16,0,1]],zvonkohra:[[0,7.24,0],[2,2.2],[0.1,-0.12,1]],jezdci:[[-1.864,7.26,0],[2.1,2.1],[0.12,-0.08,1]],kralove:[[1.864,7.26,0],[2.1,2.1],[-0.1,-0.08,1]],domky:[[0,9.2,0],[6,2.3],[-0.08,-0.16,1]],luneta:[[0,11.45,0],[6.2,4.3],[0.05,-0.24,1]],stit:[[0,16.79,1.35],[3.4,3.2],[0.06,-0.18,1]],radnice:[[3.8,11.3,0],[49,26.6],[-0.22,-0.09,1]]},gd=[-2.88,2.88],vd=["sunin",(e)=>e.say(td[Math.floor(e.s.L/30)%12])],_d=["rMoon",(e)=>e.say(nd[Math.floor(xn(e.s.phase+22.5,360)/45)])],yd=["planet",(e)=>e.say(ed[e.s.week])],_l=[yd,vd,_d],yl=[["rHour",(e)=>e.hm],vd,_d,yd,["rStruck",(e)=>String(e.s.strokes)],["rMonth",(e)=>e.day({month:"long"})]];var Xv=async(e)=>new Uint8Array(await new Response(e.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer());async function xd(e){let t=await fetch(e);if(!t.ok)throw Error(e+" "+t.status);let n=await Xv(t),i=new DataView(n.buffer).getUint32(0,!0);return[JSON.parse(new TextDecoder().decode(n.subarray(4,4+i))),n.subarray(4+i)]}function bd(e,t,n){let i=0;for(let s of e){let r=3*s.t,a=s.v,o=new Uint32Array(r),l=new Float32Array(3*a),h=new Int8Array(4*a),c=(u,m=0)=>{let y=0;for(let v=0;v<a;v++)y=y+(t[i+v]|t[i+a+v]<<8)&65535,u(v,y+m);i+=2*a};for(let u=0,m=0;u<r;u++){let y=t[i+u]|t[i+r+u]<<8|t[i+2*r+u]<<16;if(o[u]=m-y,!y)m++}i+=3*r,c((u,m)=>l[3*u]=s.lo[0]+m*s.st),c((u,m)=>l[3*u+2]=-(s.lo[1]+m*s.st)),c((u,m)=>l[3*u+1]=s.lo[2]+m*s.st);for(let u=0,m=0,y=0;u<a;u++){m=m+t[i+u]&255,y=y+t[i+a+u]&255;let v=m/127-1,f=y/127-1,p=1-Math.abs(v)-Math.abs(f);if(p<0){let b=v;v=(1-Math.abs(f))*(b<0?-1:1),f=(1-Math.abs(b))*(f<0?-1:1)}let R=127/Math.hypot(v,f,p);h[4*u]=Math.round(v*R),h[4*u+1]=Math.round(p*R),h[4*u+2]=Math.round(-f*R)}i+=2*a;let d=null;if(s.uv)d=new Float32Array(2*a),c((u,m)=>d[2*u]=(m+s.uv[0])/8192),c((u,m)=>d[2*u+1]=(m+s.uv[1])/8192);n.push({I:o,P:l,N:h,U:d,v:a})}return i}var Zv={1747:0.25,1811:0.4,1898:0.05,1926:0.1,1575:0.22,1662:0.22,1832:0.22,"1866-prokes":0.22},qv={1747:!0,1811:!0,1575:!0,1662:!0,1832:!0,"1866-prokes":!0},ia=(e)=>{let t=new qe(e);return`vec3(${[t.r,t.g,t.b].map((n)=>n.toFixed(4))})`},Yt={nater:(e)=>({tone:[-0.1,0.08],mid:0.035,flow:0.09+0.14*e,fc:"#4b4236",dust:0.22+0.3*e,dc:"#948a78",bare:[0.885-0.115*e,0.8],bc:"#a28b6d",dirt:0.34+0.3*e,rough:[0.4,0.56,0.25]}),malba:(e)=>({tone:[-0.1,0.08],mid:0.035,flow:0.08+0.12*e,fc:"#4b4236",dust:0.22+0.3*e,dc:"#948a78",bare:[0.91-0.115*e,0.14],bc:"#a28b6d",dirt:0.34+0.3*e,rough:[0.62,0.78,0.25]}),freska:(e)=>({tone:[-0.1,0.07],mid:0.05,flow:0.07+0.12*e,fc:"#6f6452",dust:0.1,dc:"#d9d3c3",bare:[0.88-0.11*e,0.2],bc:"#cfc6b1",dirt:0.45,rough:[0.88,0.94,0]}),omitka:(e)=>({tone:[-0.13,0.08],mid:0.05,flow:0.09+0.12*e,fc:"#7d7260",dust:0.45,dc:"#7d7668",bare:[0.84-0.05*e,0.5],bc:"#a99a80",dirt:0.45,rough:[0.87,0.93,0]}),zlato:(e)=>({tone:[-0.12,0.1],mid:0.02,flow:0,fc:"#000000",dust:0.2,dc:"#857a66",bare:[0.86-0.08*e,0.55],bc:"#7a3b22",dirt:0.55,rough:[0.24,0.42,0.2]}),zelezo:(e)=>({tone:[-0.12,0.1],mid:0.05,flow:0,fc:"#000000",dust:0.2,dc:"#857a66",bare:[0.74-0.03*e,0.6],bc:"#6d4630",dirt:0.55,rough:[0.55,0.74,0.1]}),zlato_hladke:(e)=>({...Yt.zlato(e),bare:[2,0]}),cerne:()=>({tone:[-0.15,0.2],mid:0.05,flow:0,fc:"#000000",dust:0.12,dc:"#857a66",bare:[2,0],bc:"#000000",dirt:0.4,rough:[0.34,0.48,0.1]}),socha:(e)=>({tone:[-0.03,0.03],mid:0.05,flow:0,fc:"#000000",dust:0.1+0.22*e,dc:"#948a78",bare:[0.9-0.08*e,0.5],bc:"#b0a188",dirt:0.4+0.25*e,rough:null}),tma:()=>({tone:[0,0],mid:0,flow:0,fc:"#000000",dust:0,dc:"#000000",bare:[2,0],bc:"#000000",dirt:0,rough:[0.95,0.95,0]}),sklo:()=>({tone:[0,0],mid:0,flow:0,fc:"#000000",dust:0,dc:"#000000",bare:[2,0],bc:"#000000",dirt:0,rough:[0.08,0.08,0]})};Yt.nezname=()=>({...Yt.tma(),rough:[0.85,0.85,0]});Yt.ciste=Yt.nezname;Yt.tabule=()=>({...Yt.sklo(),rough:[0.02,0.02,0]});var xl=0.08,Yv=0.22;Yt.dlazba=Yt.omitka;Yt.zed=(e)=>({...Yt.omitka(e),tone:[-0.07,0.05],mid:0.03,dust:0.14});Yt.taska=(e)=>({...Yt.omitka(e),tone:[-0.22,0.16],dust:0.08});var At=(e)=>Number(e).toFixed(4),Kv=`{
#define VIEW(x) texture(prevod, clamp((log2(max(x, 1e-5)) + 8.) / 14., 0., 1.) * RANGE + HALF).rgb
vec3 m = ${At(xl*Yv)} * gl_FragColor.rgb, a = VIEW(vec3(.02)), b = VIEW(vec3(.3)), c = VIEW(m + ${At(1-xl)} * .02), d = VIEW(m + ${At(1-xl)} * .3); float k = clamp(dot((d - c) / (b - a), vec3(1. / 3.)), 0., 1.); gl_FragColor = vec4(max(c - k * a, 0.), 1. - k); }`;function Jv(e,t,n,i,s){let r=Yt[t](Zv[n]),a=qv[n]&&r.bare[1]>0;return e.onBeforeCompile=(o)=>{Object.assign(o.uniforms,i),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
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
${a?`bare = ${At(r.bare[1])} * smoothstep(0., .022, AT(vec2(5.75)).b * .62 + AT(vec2(.39)).b * .55 - ${At(r.bare[0])}); c = mix(c, ${ia(r.bc)}, bare);`:""}
${r.flow?`if (n.y < .6) { float r = AT(vec2(.875, .069)).g; c *= mix(vec3(1.), ${ia(r.fc)}, ${At(r.flow)} * smoothstep(.52, .78, r)); }`:""}
c *= mix(vec3(1.), ${ia("#2f281f")}, ${At(r.dirt)} * .8 * (1. - smoothstep(.0, .12, vSky.g)));
dust = smoothstep(.45, .95, vUp.y); c = mix(c, ${ia(r.dc)}, dust * ${At(r.dust)}); diffuseColor.rgb = c; }`).replace("#include <roughnessmap_fragment>",r.rough?`float roughnessFactor = min(1., mix(${At(r.rough[0])}, ${At(r.rough[1])}, smoothstep(.3, .7, grain)) + ${At(r.rough[2])} * dust + .3 * bare);`:`#include <roughnessmap_fragment>
roughnessFactor = min(1., roughnessFactor + .15 * dust);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor *= 1. - bare;`+(s?`
#ifdef USE_MAP
metalnessFactor *= clamp((dot(texture2D(map, vMapUv).rgb, vec3(.2126, .7152, .0722)) - .05) / .2, 0., 1.);
#endif`:"")).replace("#include <lights_fragment_maps>",`#if defined(USE_ENVMAP) && defined(RE_IndirectSpecular)
radiance += getIBLRadiance(geometryViewDir, geometryNormal, material.roughness);
#endif`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= vSky; reflectedLight.indirectSpecular *= mix(.06, 1., clamp(vSky.g * 2.6, 0., 1.));").replace("#include <tonemapping_fragment>",t==="tabule"?Kv.replaceAll("RANGE",At((i.prevod.value.image.width-1)/i.prevod.value.image.width)).replaceAll("HALF",At(0.5/i.prevod.value.image.width)):"gl_FragColor.rgb = texture(prevod, clamp((log2(max(gl_FragColor.rgb, 1e-5)) + 8.) / 14., 0., 1.) * RANGE + HALF).rgb;".replace("RANGE",At((i.prevod.value.image.width-1)/i.prevod.value.image.width)).replace("HALF",At(0.5/i.prevod.value.image.width))).replace("#include <colorspace_fragment>","")},e.customProgramCacheKey=()=>t+n+(s?"r":"")+(e.map?"m":""),e}function $v(e,t,n){let i=e**3,s=new Uint8Array(4*i).fill(255);for(let a=0;a<3;a++,n+=i)for(let o=0,l=0;o<i;o++)s[4*o+a]=l=l+t[n+o]&255;let r=new Es(s,e,e,e);return r.format=nn,r.minFilter=r.magFilter=En,r.unpackAlignment=1,r.needsUpdate=!0,r}function Qv(e){let t=new Float32Array(32768);for(let i=0;i<64;i++)for(let s=0;s<128;s++)t.set([...e[128*i+(s+32)%128],1],4*(128*i+s));let n=new Fr(t,128,64,nn,An);return n.mapping=Zi,n.magFilter=n.minFilter=En,n.needsUpdate=!0,n}function e_(e,t,n,i){let s=new Map,r=new Wr;return(a,o=!0)=>{if(!s.has(a))s.set(a,new Promise((l)=>r.load(`${e}${a}.webp?v=${t}`,(h)=>{if(n&&!/^(kalendar|hlavni|sum|orloj)/.test(a)&&h.image.width>600){let d=document.createElement("canvas");d.width=h.image.width>>1,d.height=h.image.height>>1,d.getContext("2d").drawImage(h.image,0,0,d.width,d.height),h.image=d}if(o)h.colorSpace=Ir;h.anisotropy=8,i(),l(h)},null,()=>l(null))));return s.get(a)}}function Sd({base:e,version:t,pictures:n,small:i,redraw:s,axes:r,who:a=(o)=>o}){let o=(d)=>`${e}${d}?v=${t}`,l=e_(e+"obr/",n,i,s),h=null,c=null;return async(d)=>{let u=l("sum",!1).then((S)=>(S.wrapS=S.wrapT=ys,S.needsUpdate=!0,S)),[[m,y],[v,f],p]=await Promise.all([h||=xd(o("spolecne.bin")),xd(o(d+".bin")),u]),R=[],b=bd(m.g,y,R),T=bd(v.g,f,R),I={sum:{value:p},prevod:{value:c||=$v(m.cube,y,b)},jas:{value:v.light},modra:{value:new L(...v.warm)}},A=new Un,P={},B=new Map;for(let[S,x,E,O,V,N,K]of v.rows){let W=R[S],Q=new Uint8Array(2*W.v);for(let q=0;q<2;q++,T+=W.v)for(let Z=0,le=0;Z<W.v;Z++)Q[2*Z+q]=le=le+f[T+Z]&255;let C=[K,E,O,N].join("|");if(!B.has(C))B.set(C,[]);B.get(C).push({s:W,L:Q,col:V,name:v.names[x]})}for(let[S,x]of B){let[E,O,V,N]=S.split("|"),K=x.reduce((ae,w)=>ae+w.s.v,0),W=x.reduce((ae,w)=>ae+w.s.I.length,0),Q=new Float32Array(3*K),C=new Int8Array(4*K),q=new Uint8Array(4*K),Z=new Uint8Array(2*K),le=V||O==="dlazba"?new Float32Array(2*K):null,ce=new Uint32Array(W),Be=[],pe=0,F=0;for(let ae of x){if(Q.set(ae.s.P,3*pe),C.set(ae.s.N,4*pe),Z.set(ae.L,2*pe),le)if(ae.s.U)le.set(ae.s.U,2*pe);else for(let Se=0;Se<ae.s.v;Se++)le[2*(pe+Se)]=ae.s.P[3*Se]/2,le[2*(pe+Se)+1]=ae.s.P[3*Se+2]/2;let w=[...ae.col.map((Se)=>Math.round(255*Math.sqrt(Se))),255];for(let Se=0;Se<ae.s.v;Se++)q.set(w,4*(pe+Se));for(let Se=0;Se<ae.s.I.length;Se++)ce[F+Se]=ae.s.I[Se]+pe;Be.push([F,ae.s.I.length,a(ae.name)]),pe+=ae.s.v,F+=ae.s.I.length}let te=new hn;if(te.setAttribute("position",new xt(Q,3)),te.setAttribute("normal",new xt(C,4,!0)),te.setAttribute("svetlo",new xt(Z,2,!0)),le)te.setAttribute("uv",new xt(le,2));te.setIndex(new xt(ce,1));let J=Jv(new Gr({metalness:+N,roughness:1,side:O==="socha"?$n:Xt}),O,d,I,V==="rete"),ue=O==="dlazba"?"dlazba_namesti":V;if(O==="tabule")Object.assign(J,{transparent:!0,depthWrite:!1,blending:gr,blendSrc:vr,blendDst:_r});if(ue){if(J.color.setRGB(...x[0].col),l(ue).then((ae)=>{if(!ae)return;if(O==="dlazba")ae.wrapS=ae.wrapT=ys;J.map=ae,J.color.set(16777215),J.needsUpdate=!0,s()}),O==="socha")J.roughness=0.55,l(ue+"_kov",!1).then((ae)=>{if(!ae)return;J.metalnessMap=J.roughnessMap=ae,J.metalness=J.roughness=1,J.needsUpdate=!0,s()})}else te.setAttribute("color",new xt(q,4,!0)),J.vertexColors=!0;let Ae=new Ct(te,J);Ae.userData.parts=jc(Be,Q,ce);let Re=(ae)=>{if(!ae)return A;if(!P[ae]){let w=P[ae]=new Un,[Se,Pe,De,me=0,tt]=r[d]?.[ae]||r[ae];w.matrixAutoUpdate=!1,w.userData={x:Se,y:Pe,z:me,axis:tt&&new L(...tt)},Re(De).add(w)}return P[ae]};Re(E).add(Ae)}return{root:A,turn:P,mirror:Qv(v.okoli),tri:R.reduce((S,x)=>S+x.I.length/3,0)}}}var et=null,Md=null;var{states:Hs,base:Pd,version:t_,room:n_,pictures:i_,about:s_,later:r_}=window.LIC,Ue=(e)=>document.querySelector(e),Sn=(e)=>[...document.querySelectorAll(e)],Id=(e,t,n)=>Math.min(n,Math.max(t,e)),Gs={cs:0,en:1,de:2},bl={cs:"cs-CZ",en:"en-GB",de:"de-DE"},Dd=Math.min(screen.width,screen.height)<700,vt="cs",$e=document.documentElement.dataset.state,Vs=(e)=>vt==="cs"?e.replace(/(^|[\s(„])([kosuvzaiKOSUVZAI]) /g,"$1$2 "):e,Gt=(e)=>Vs(e[Gs[vt]]),Vt=(e,...t)=>Gt(ni[e+$e]||ni[e]).replace(/\{(\d)\}/g,(n,i)=>t[i]),Nt={...gl,...et?.stops},a_=(e,t=1)=>e.toFixed(t).replace(".",vt==="en"?".":","),Lt=new sl({antialias:!0,alpha:!0});Lt.setPixelRatio(Math.min(devicePixelRatio,Dd?1.75:2));Lt.toneMapping=_n;Ue("#scena").prepend(Lt.domElement);var un=new ks,gt=new Bt(30,1,0.1,260),ft=new ll(gt,Lt.domElement);ft.enableDamping=!0;ft.dampingFactor=0.12;ft.minDistance=0.35;ft.maxDistance=90;ft.minAzimuthAngle=-1.2;ft.maxAzimuthAngle=1.2;ft.minPolarAngle=0.5;ft.maxPolarAngle=2.7;var zd=new Ls(Lt);un.add(new jr(16777215,Math.PI));var o_=os(vl[0],1,1),l_=os(vl[1]+1,1,1)-0.000001,wi=Yc({lang:()=>vt,id:()=>$e,day:os,date:Ns,low:o_,high:l_,now:()=>hd(Date.now()),moved:(e,t)=>{if(Gn=e,Ud(),t)ca(!0)},step:(e)=>El(e),keys:ni.hP?[["P",ni.hP,()=>oa(Hs[(Hs.indexOf($e)+1)%Hs.length])]]:[]}),Ml=$c({lang:()=>vt,id:()=>$e}),Gn=wi.D,kt=!0,ii=ls($e,Gn),h_=Sd({base:Pd,version:t_,pictures:i_,small:Dd,axes:od,redraw:()=>kt=!0,who:pd}),Ut={},Vn=Xc({ren:Lt,cam:gt,orb:ft,roots:[],tip:Ue("#nazev"),wide:(e)=>pl.has(e.split("|")[0])||!!et?.wide.has(e),redraw:()=>kt=!0,text:(e)=>{let t=et&&e.startsWith("stroj/")&&et.helpOf(e,$e);if(t)return[...t[0][1+Gs[vt]],t[1]?Gt(t[1]):""].map(Vs);let n=ml(e.split("|")[0],$e);return n&&[...n[1+Gs[vt]],n[0]?Gt(fl[n[0]]):""].map(Vs)}});Sn(".ikona, #predchozi, #dalsi, #jazyk button").forEach(Vn.button);var c_=new L(0,0,1),aa=new ct;function Ld(){if(!Tt||!et.rest)return;let e=na[et.rest],t=(n)=>{let{at:i,axis:s}=Tt.turn[n].userData;return new ct().makeTranslation(i).multiply(aa.makeRotationAxis(s,(s.z<0?-1:1)*xn(ii.a[n]-e[n],360)*sn)).multiply(aa.makeTranslation(-i.x,-i.y,-i.z))};for(let n in Tt.turn){let i=Tt.turn[n],s=et.carried[n];if(i.matrix.copy(t(n)),s)i.matrix.premultiply(t(s));i.matrixWorldNeedsUpdate=!0}kt=!0}function Ud(){ii=ls($e,Gn);let e=Ut[$e];if(Nt[Wt].room)Ld();if(!e)return;for(let t in e.turn){let n=e.turn[t],i=xn(ii.a[t]-na[$e][t],360),s=ii.shift?.[t]||0;if(n.userData.w===i&&n.userData.far===s)continue;n.userData.w=i,n.userData.far=s;let{x:r,y:a,z:o,axis:l}=n.userData,h=na[$e][t]*sn;n.matrix.makeTranslation(r,a,o).multiply(aa.makeRotationAxis(l||c_,i*sn)).multiply(aa.makeTranslation(s*Math.cos(h)-r,s*Math.sin(h)-a,-o)),n.matrixWorldNeedsUpdate=!0,kt=!0}}var sa=0;async function oa(e){$e=e,sa++;let t=sa;if(Vn.hide(),Hd(),!Od(Wt))ha("celek");if(document.documentElement.dataset.state=e,history.replaceState(null,"",`../${e}/${location.search}${location.hash}`),ii=ls(e,Gn),qs(),wi.state(),Ml.state(),!Ut[e]){let n=Ue("#nacitam");n.hidden=!1,n.textContent=Vt("loading");try{Ut[e]=await h_(e)}catch(i){if(console.error(i),t===sa)n.textContent=Vt("failed");return}if(Ut[e].root.visible=!1,un.add(Ut[e].root),!un.environment)un.environment=zd.fromEquirectangular(Ut[e].mirror).texture;Ut[e].mirror.dispose()}if(t!==sa)return;Ue("#nacitam").hidden=!0,Zs(),wl(),Ud(),ca(!0)}var Tt=null,wd=null,Ws=!1;function wl(){let e=Nt[Wt].room,t=e?Tt?.root:Ut[$e]?.root;for(let i in Ut)Ut[i].root.visible=i===$e&&e!=="alone";if(Tt){if(Tt.root.visible=!!e,e)d_(e),Ld()}let n=e==="alone"?et.side:{mid:0,turn:1.2,far:90};if(ft.minAzimuthAngle=n.mid-n.turn,ft.maxAzimuthAngle=n.mid+n.turn,ft.maxDistance=n.far,et?.colours)Ue("#podle").hidden=!e;if(t)Vn.roots([t]),Ue("#nacitam").hidden=!!Ut[$e]||e==="alone";if(kt=!0,e&&!Tt)u_()}function d_(e){if(et.shown)Tt.root.traverse((t)=>{let n=t.userData,i=n.layer;if(!i)return;t.visible=et.shown(i,e,$e);let s=et.unknown(i,$e),r=t.geometry;if(s===!!n.own)return;if(s){let a=r.attributes.color,o=new qe(et.pale).toArray().map((l)=>Math.round(255*Math.sqrt(l)));n.own=[a,t.material.metalness,t.material.roughness],r.setAttribute("color",n.pale||=new xt(a.array.map((l,h)=>o[h%4]??255),4,!0)),t.material.metalness=0,t.material.roughness=0.85}else r.setAttribute("color",n.own[0]),[,t.material.metalness,t.material.roughness]=n.own,n.own=null})}async function u_(){let e=Ue("#nacitam");e.hidden=!1,e.textContent=Vt("loading");try{let t=await(wd||=Md(`${Pd}stroj.bin?v=${n_}`,et.who,async()=>null,et.around));if(!Tt){if(Tt=t,t.light=zd.fromEquirectangular(t.mirror).texture,t.mirror.dispose(),et.at){let n=new L(...et.at);t.root.position.copy(n);for(let i in t.turn)t.turn[i].userData.lit.add(n)}if(Ws)t.colours(!0);un.add(t.root)}wl()}catch(t){if(console.error(t),wd=null,Nt[Wt].room)e.textContent=Vt("failed")}}var Nd=new ks,Fd=new Ct(new mi(2,2),new cn({vertexShader:"void main() { gl_Position = vec4(position.xy, .99999, 1.); }",fragmentShader:"void main() { gl_FragColor = vec4(vec3(.93, .92, .89) * .62, .62); }",transparent:!0,premultipliedAlpha:!0,depthWrite:!1,depthFunc:ji,toneMapped:!1}));Fd.frustumCulled=!1;Nd.add(Fd);function f_(){let e=Nt[Wt].room,t=Ut[$e];if(!e||!Tt)return Lt.render(un,gt);let n=un.environment,i=Tt.root,s=e==="through";if(s)i.visible=!1,Lt.render(un,gt),Lt.autoClear=!1,Lt.render(Nd,gt),Lt.clearDepth(),t.root.visible=!1,i.visible=!0,Tt.front(0.6);if(un.environment=Tt.light,Lt.render(un,gt),un.environment=n,s)Tt.front(0),Lt.autoClear=!0,t.root.visible=!0}var Od=(e)=>!Nt[e].only||Nt[e].only===$e,si=[],Wt="celek",Kt=null,js=-1,Mi=!1,ra=!0,Zs=()=>{let{mriz:e,sklo:t}=Ut[$e]?.turn||{};if(e)e.visible=!Mi;if(t)t.visible=ra;for(let n in Gs){let i=Ut[$e]?.turn["napis_"+n];if(i)i.visible=n===vt}kt=!0},Bd=(e)=>e.width<800?0:Math.min(Ue("#nahore").getBoundingClientRect().right-e.left,0.45*e.width);function la(e,t){let{tall:n}=Nt[e],i=kn(Nt[e],"view"),s=Ue("#scena").getBoundingClientRect(),r=Math.tan(gt.fov/2*sn),a=(s.width-Bd(s))/s.height,o=s.width<800,l=o?0.25:0,[h,[c,d],u]=i||md[e];if(n&&c/a>1.1*d/(1-l))[h,[c,d]]=n;let m=new L(...h),y=new L(...u).normalize();if(e==="malby")m.x=gd[js<0?0:1],y.x*=-js;let v=Math.max(d/(1-l),c/a)/(2*r)*1.05;m.y+=v*r*l;let f=m.clone().addScaledVector(y,v),p=t||matchMedia("(prefers-reduced-motion: reduce)").matches;if(Kt=p?null:{a:gt.position.clone(),b:f,ta:ft.target.clone(),tb:m,u:0},p)gt.position.copy(f),ft.target.copy(m),ft.update();kt=!0}var kn=(e,t)=>e[t+$e]||e[t];function Tl(){let e=Nt[Wt],t=si.indexOf(Wt),n=Ue("#zast-akce"),i=kn(e,"act");Ue("#zast-poradi").textContent=Vt("nth",t+1,si.length),Ue("#zast-nazev").textContent=Gt(kn(e,"h")),Ue("#zast-text").textContent=Gt(kn(e,"t")),Ue("#zast-text").scrollTop=0,Ue("#zastavka").toggleAttribute("data-dlouha",!!e.long);let s=kn(e,"more");if(s){let o=document.createElement("a");o.className="vic",o.href=s.to[Gs[vt]],o.textContent=Gt(s.t),Ue("#zast-text").append(" ",o)}if(n.hidden=!i,i)n.textContent=Vt(Mi&&i==="aGrille"?i+"Back":i);for(let o of Sn("#zastavky button"))o.setAttribute("aria-pressed",o.dataset.view===Wt),o.textContent=Gt(kn(Nt[o.dataset.view],"b"));Ue("#stav").textContent=e.note?Gt(e.note):Vt("note"),Ue("#predchozi").disabled=!t,Ue("#dalsi").disabled=t===si.length-1;let r=Ue(`#zastavky [data-view=${Wt}]`),a=Ue("#zastavky");a.scrollTo({left:r.offsetLeft-(a.clientWidth-r.offsetWidth)/2})}var ha=(e,t)=>{let n=Nt[e].room==="alone"!==(Nt[Wt].room==="alone");if(Vn.hide(),Wt=e,js=-1,Mi!==!!Nt[e].clear)Mi=!Mi,Zs();wl(),la(e,t||n),Tl()},El=(e)=>ha(si[Id(si.indexOf(Wt)+e,0,si.length-1)]);function Hd(){si=Object.keys(Nt).filter(Od),Ue("#zastavky").replaceChildren(...si.map((e)=>{let t=document.createElement("button");return t.dataset.view=e,t.onclick=()=>ha(e),t}))}Ue("#predchozi").onclick=()=>El(-1);Ue("#dalsi").onclick=()=>El(1);var{go:Al,play:Rl,speeds:Cl}=wi,Bs=(e)=>()=>{Cl(e),Rl(!0)},Td=(e)=>{Al(e),Cl(1),Rl(!0)},p_={aHour:Bs(60),aDay:Bs(1440),aWheels:Bs(8640),aMoon:Bs(86400),aPlanets:Bs(2592000),aStrike:()=>Td((Math.floor(Gn*24+0.0011111111111111111)+1)/24-0.00003472222222222222),aMidnight:()=>Td(Math.floor(Gn+0.000046296296296296294)+1-0.00003472222222222222),aMonth:()=>Al(Gn+30),aWall:()=>{js=-js,la("malby")},aGrille:()=>{Mi=!Mi,Vn.hide(),Zs(),Tl()}};Ue("#zast-akce").onclick=()=>p_[kn(Nt[Wt],"act")]?.();if(!ni.aGlass)Ue("#pohled").remove();else Ue("#sklo").onclick=(e)=>{ra=!ra,Zs(),e.target.textContent=Vt(e.target.dataset.t=ra?"aGlass":"aGlassBack")};if(!et?.colours)Ue("#podle").remove();else Sn("#barvy button").forEach((e,t)=>e.onclick=()=>{Ws=!!t,Tt?.colours(Ws),kt=!0,qs()});var Ed=0,Sl=([,,e])=>!e||e===$e;function ca(e){let t=performance.now();if(!e&&t-Ed<120)return;Ed=t;let n=ii.s,i=Ns(Gn),s=Math.floor(n.t*3600+0.001),r=(c)=>String(c).padStart(2,"0"),a=(c,d)=>{let u=Ue(c);if(u.textContent!==d)u.textContent=d},o=(c)=>i.toLocaleDateString(bl[vt],{...c,timeZone:"UTC"}),l=`${Math.floor(s/3600)}:${r(Math.floor(s/60)%60)}`,h={now:ii,s:n,state:$e,lang:vt,say:Gt,nr:a_,day:o,hm:l};for(let[c,d]of[[_l,"h"],[yl,"r"]])c.filter(Sl).forEach(([,u],m)=>a(`#${d}-${m}`,u(h)))}var Ad=(e,t)=>{let n=document.createElement("dt"),i=document.createElement("dd");return n.textContent=Vt(e),i.id=t,[n,i]};for(let e of Hs){let t=document.createElement("button");t.dataset.state=e,t.textContent=ni["label"+e]?.[0]||e,t.onclick=()=>e!==$e&&oa(e),Ue("#stavy").append(t)}Ue("#stavy").hidden=Hs.length<2;function qs(){document.documentElement.lang=vt,document.title=Vt("name")+" – "+Vt("over"),Ue("#jmeno").textContent=Vt("name"),Ue("#zverejneni").textContent=Vs(s_[$e][vt])+(et?" "+Gt(kn(et,"about")):"");for(let n of Sn("[data-t]"))n.textContent=Vt(n.dataset.t);if(et&&kn(et,"stands"))Ue("[data-t=moves2]").textContent+=" "+Gt(kn(et,"stands"));for(let n of Sn("[data-l]"))n.setAttribute("aria-label",Vt(n.dataset.l));if(et?.credits)Ue("[data-t=author]").textContent+=" "+Gt(et.credits);if(et?.colours){let n=et.colours,i=Ue("#legenda");Ue("#barvy-nadpis").textContent=Gt(n.h),Sn("#barvy button").forEach((s,r)=>{s.textContent=Gt(n.b[r]),s.setAttribute("aria-pressed",!!r===Ws)}),i.hidden=!Ws,i.replaceChildren(...n.list.map(([s,r])=>{let a=document.createElement("li"),o=document.createElement("i");return o.style.background=s,a.append(o,Gt(r)),a}))}Ue("#zpet").href="../"+(vt==="cs"?"":vt+"/")+"#v"+$e;for(let n of Sn("#jazyk button"))n.setAttribute("aria-pressed",n.lang===vt);for(let n of Sn("#stavy button"))n.setAttribute("aria-pressed",n.dataset.state===$e);Ue("#hud").replaceChildren(..._l.filter(Sl).map(([n],i)=>{let s=document.createElement("div");return s.append(...Ad(n,"h-"+i)),s})),Ue("#cisla").replaceChildren(...yl.filter(Sl).flatMap(([n],i)=>Ad(n,"r-"+i)));let e=Ue("#pozdeji"),t=e.querySelector("img");if(e.hidden=$e!==ad,!e.hidden){if(t.alt=Vt("later"),e.querySelector("figcaption").textContent=Vs(r_[vt]),!t.src)t.src=t.dataset.src}wi.words(),Ml.words(),Tl(),ca(!0),Zs(),dl(Ue("#jmeno"))}var Xs=Ue("#panel-btn"),Rd=Sn("[data-tab]");Xs.onclick=()=>{let e=document.body.classList.toggle("bez-panelu");Xs.setAttribute("aria-expanded",!e)};Ue("#lab-zavrit").onclick=()=>{Xs.click(),Xs.focus()};Rd.forEach((e)=>e.onclick=()=>{for(let t of Rd)t.setAttribute("aria-selected",t===e);for(let t of Sn("[data-panel]"))t.hidden=t.dataset.panel!==e.dataset.tab});Ue("#vzhled").onclick=()=>{let e=document.documentElement.dataset.vzhled==="tmavy"?"svetly":"tmavy";document.documentElement.dataset.vzhled=e;try{localStorage.vzhled=e}catch{}};Ue("#cela").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();Ue("#napoveda-btn").onclick=()=>Ue("#napoveda").showModal();var Gd=()=>{let e=location.hash.slice(1);try{if(!bl[e])e=localStorage.jazyk}catch{}return bl[e]?e:"cs"};Sn("#jazyk button").forEach((e)=>e.onclick=()=>{Vn.hide(),vt=e.lang,qs(),history.replaceState(null,"",vt==="cs"?location.pathname+location.search:"#"+vt);try{localStorage.jazyk=vt}catch{}});addEventListener("hashchange",()=>{Vn.hide(),vt=Gd(),qs()});var kl=!0;function Vd(){let e=Ue("#scena").getBoundingClientRect();if(!e.width||!e.height)return;dl(Ue("#jmeno")),Lt.setSize(e.width,e.height),gt.aspect=e.width/e.height;let t=Bd(e);if(t)gt.setViewOffset(e.width,e.height,-t/2,0,e.width,e.height);else gt.clearViewOffset();if(gt.updateProjectionMatrix(),kl)la(Wt,!0);kt=!0}if(innerWidth<1100)Xs.click();vt=Gd();Hd();qs();new ResizeObserver(Vd).observe(Ue("#scena"));Vd();ft.addEventListener("start",()=>{kl=!1,Kt=null});oa($e);var Cd=performance.now(),m_=new Rn(new L(-14,0.3,-1),new L(24,26,4)),g_=et&&new Rn(...et.side.box.map((e)=>new L(...e))),kd=new L;Lt.setAnimationLoop((e)=>{let t=Math.min(1,(e-Cd)/1000),n=Nt[Wt].room==="alone",i=n?g_:m_,s=n?et.side.ground:0.25;if(Cd=e,wi.tick(t),Kt){kl=!1,Vn.hide(),Kt.u=Math.min(1,Kt.u+t/0.7);let r=Kt.u*Kt.u*(3-2*Kt.u);if(gt.position.lerpVectors(Kt.a,Kt.b,r),ft.target.lerpVectors(Kt.ta,Kt.tb,r),Kt.u===1)Kt=null;kt=!0}else if(!i.containsPoint(ft.target))kd.copy(ft.target),i.clampPoint(ft.target,ft.target),gt.position.add(ft.target).sub(kd),kt=!0;if(ft.update())kt=!0;if(gt.position.y<s)gt.position.y=s,kt=!0;{let r=Id(gt.position.distanceTo(ft.target)*0.05,0.03,1);if(Math.abs(r-gt.near)>0.1*gt.near)gt.near=r,gt.updateProjectionMatrix(),kt=!0}if(kt&&(n?Tt:Ut[$e]))f_(),kt=!1;if(wi.run)ca()});window.__lic={time:wi,music:Ml,help:Vn,M:Ut,get room(){return Tt},ren:Lt,cam:gt,orb:ft,sc:un,view:ha,look:la,go:Al,play:Rl,speeds:Cl,change:oa,angles:ls,get D(){return Gn},get state(){return $e},get now(){return ii},draw:()=>{kt=!0}};
