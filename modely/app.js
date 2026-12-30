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
var th="180",Zn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Xn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},nh=0,Aa=1,ih=2;var Ra=1,sh=2,yn=3,ai=0,qt=1,Bt=2,Kn=0,us=1,Ca=2,Ia=3,za=4,Pa=5,Bi=100,rh=101,ah=102,oh=103,lh=104,hh=200,Da=201,ch=202,dh=203,uh=204,La=205,fh=206,ph=207,mh=208,gh=209,vh=210,_h=211,yh=212,bh=213,xh=214,dr=0,ur=1,fr=2,fs=3,pr=4,mr=5,Hi=6,gr=7,Sh=0,wh=1,Mh=2,un=0,Th=1,kh=2,Eh=3,Ah=4,Rh=5,Ch=6,Ih=7;var Gi=301,oi=302,Wi=303,vr=304,ps=306,ms=1000,zh=1001,Ph=1002,Vi=1003,Dh=1004;var gs=1005;var bn=1006,_r=1007;var ji=1008;var qn=1009,Lh=1010,Uh=1011,vs=1012,Ua=1013,Zi=1014,xn=1015,_s=1016,Na=1017,Fa=1018,Xi=1020,Nh=35902,Fh=35899,Oh=1021,Bh=1022,Yt=1023,yr=1026,ys=1027,Hh=1028,Oa=1029,Gh=1030,Ba=1031;var Ha=1033,br=33776,xr=33777,Sr=33778,wr=33779,Ga=35840,Wa=35841,Va=35842,ja=35843,Za=36196,Xa=37492,Ka=37496,qa=37808,Ya=37809,Ja=37810,$a=37811,Qa=37812,eo=37813,to=37814,no=37815,io=37816,so=37817,ro=37818,ao=37819,oo=37820,lo=37821,ho=36492,co=36494,uo=36495,fo=36283,po=36284,mo=36285,go=36286;var Wh=3201;var Vh=0,jh=1,li="",bs="srgb",xs="srgb-linear",vo="linear",st="srgb";var Zh=512,Xh=513,Kh=514,_o=515,qh=516,Yh=517,Jh=518,$h=519;var yo="300 es",bo=2000;class In{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ll=1234567,cs=Math.PI/180,Ni=180/Math.PI;function Ki(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rt[e&255]+Rt[e>>8&255]+Rt[e>>16&255]+Rt[e>>24&255]+"-"+Rt[t&255]+Rt[t>>8&255]+"-"+Rt[t>>16&15|64]+Rt[t>>24&255]+"-"+Rt[n&63|128]+Rt[n>>8&255]+"-"+Rt[n>>16&255]+Rt[n>>24&255]+Rt[i&255]+Rt[i>>8&255]+Rt[i>>16&255]+Rt[i>>24&255]).toLowerCase()}function Ze(e,t,n){return Math.max(t,Math.min(n,e))}function xo(e,t){return(e%t+t)%t}function Jd(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function $d(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function ds(e,t,n){return(1-n)*e+n*t}function Qd(e,t,n,i){return ds(e,t,1-Math.exp(-n*i))}function eu(e,t=1){return t-Math.abs(xo(e,t*2)-t)}function tu(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function nu(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function iu(e,t){return e+Math.floor(Math.random()*(t-e+1))}function su(e,t){return e+Math.random()*(t-e)}function ru(e){return e*(0.5-Math.random())}function au(e){if(e!==void 0)Ll=e;let t=Ll+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ou(e){return e*cs}function lu(e){return e*Ni}function hu(e){return(e&e-1)===0&&e!==0}function cu(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function du(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function uu(e,t,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),l=a(n/2),h=r((t+i)/2),c=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),m=r((i-t)/2),y=a((i-t)/2);switch(s){case"XYX":e.set(o*c,l*d,l*u,o*h);break;case"YZY":e.set(l*u,o*c,l*d,o*h);break;case"ZXZ":e.set(l*d,l*u,o*c,o*h);break;case"XZX":e.set(o*c,l*y,l*m,o*h);break;case"YXY":e.set(l*m,o*c,l*y,o*h);break;case"ZYZ":e.set(l*y,l*m,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Li(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error("Invalid component type.")}}function Nt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error("Invalid component type.")}}var So={DEG2RAD:cs,RAD2DEG:Ni,generateUUID:Ki,clamp:Ze,euclideanModulo:xo,mapLinear:Jd,inverseLerp:$d,lerp:ds,damp:Qd,pingpong:eu,smoothstep:tu,smootherstep:nu,randInt:iu,randFloat:su,randFloatSpread:ru,seededRandom:au,degToRad:ou,radToDeg:lu,isPowerOfTwo:hu,ceilPowerOfTwo:cu,floorPowerOfTwo:du,setQuaternionFromProperEuler:uu,normalize:Nt,denormalize:Li};class Oe{constructor(e=0,t=0){Oe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],h=n[i+2],c=n[i+3],d=s[r+0],u=s[r+1],m=s[r+2],y=s[r+3];if(a===0){e[t+0]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c;return}if(a===1){e[t+0]=d,e[t+1]=u,e[t+2]=m,e[t+3]=y;return}if(c!==y||o!==d||l!==u||h!==m){let v=1-a,f=o*d+l*u+h*m+c*y,p=f>=0?1:-1,k=1-f*f;if(k>Number.EPSILON){let T=Math.sqrt(k),D=Math.atan2(T,f*p);v=Math.sin(v*D)/T,a=Math.sin(a*D)/T}let x=a*p;if(o=o*v+d*x,l=l*v+u*x,h=h*v+m*x,c=c*v+y*x,v===1-a){let T=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=T,l*=T,h*=T,c*=T}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],h=n[i+3],c=s[r],d=s[r+1],u=s[r+2],m=s[r+3];return e[t]=a*m+h*c+o*u-l*d,e[t+1]=o*m+h*d+l*c-a*u,e[t+2]=l*m+h*u+a*d-o*c,e[t+3]=h*m-a*c-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),h=a(i/2),c=a(s/2),d=o(n/2),u=o(i/2),m=o(s/2);switch(r){case"XYZ":this._x=d*h*c+l*u*m,this._y=l*u*c-d*h*m,this._z=l*h*m+d*u*c,this._w=l*h*c-d*u*m;break;case"YXZ":this._x=d*h*c+l*u*m,this._y=l*u*c-d*h*m,this._z=l*h*m-d*u*c,this._w=l*h*c+d*u*m;break;case"ZXY":this._x=d*h*c-l*u*m,this._y=l*u*c+d*h*m,this._z=l*h*m+d*u*c,this._w=l*h*c-d*u*m;break;case"ZYX":this._x=d*h*c-l*u*m,this._y=l*u*c+d*h*m,this._z=l*h*m-d*u*c,this._w=l*h*c+d*u*m;break;case"YZX":this._x=d*h*c+l*u*m,this._y=l*u*c+d*h*m,this._z=l*h*m-d*u*c,this._w=l*h*c-d*u*m;break;case"XZY":this._x=d*h*c-l*u*m,this._y=l*u*c-d*h*m,this._z=l*h*m+d*u*c,this._w=l*h*c+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],c=t[10],d=n+a+c;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(h-o)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>a&&n>c){let u=2*Math.sqrt(1+n-a-c);this._w=(h-o)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(a>c){let u=2*Math.sqrt(1+a-n-c);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(o+h)/u}else{let u=2*Math.sqrt(1+c-n-a);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(o+h)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:h}=t;return this._x=n*h+r*a+i*l-s*o,this._y=i*h+r*o+s*a-n*l,this._z=s*h+r*l+n*o-i*a,this._w=r*h-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,r=this._w,a=r*e._w+n*e._x+i*e._y+s*e._z;if(a<0)this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a;else this.copy(e);if(a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let o=1-a*a;if(o<=Number.EPSILON){let u=1-t;return this._w=u*r+t*this._w,this._x=u*n+t*this._x,this._y=u*i+t*this._y,this._z=u*s+t*this._z,this.normalize(),this}let l=Math.sqrt(o),h=Math.atan2(l,a),c=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=r*c+this._w*d,this._x=n*c+this._x*d,this._y=i*c+this._y*d,this._z=s*c+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ul.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ul.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),h=2*(a*t-s*i),c=2*(s*n-r*t);return this.x=t+o*l+r*c-a*h,this.y=n+o*h+a*l-s*c,this.z=i+o*c+s*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return aa.copy(this).projectOnVector(e),this.sub(aa)}reflect(e){return this.sub(aa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var aa=new L,Ul=new fn;class He{constructor(e,t,n,i,s,r,a,o,l){if(He.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=o,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],h=n[4],c=n[7],d=n[2],u=n[5],m=n[8],y=i[0],v=i[3],f=i[6],p=i[1],k=i[4],x=i[7],T=i[2],D=i[5],E=i[8];return s[0]=r*y+a*p+o*T,s[3]=r*v+a*k+o*D,s[6]=r*f+a*x+o*E,s[1]=l*y+h*p+c*T,s[4]=l*v+h*k+c*D,s[7]=l*f+h*x+c*E,s[2]=d*y+u*p+m*T,s[5]=d*v+u*k+m*D,s[8]=d*f+u*x+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],h=e[8];return t*r*h-t*a*l-n*s*h+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],h=e[8],c=h*r-a*l,d=a*o-h*s,u=l*s-r*o,m=t*c+n*d+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=c*y,e[1]=(i*l-h*n)*y,e[2]=(a*n-i*r)*y,e[3]=d*y,e[4]=(h*t-i*o)*y,e[5]=(i*s-a*t)*y,e[6]=u*y,e[7]=(n*o-l*t)*y,e[8]=(r*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(oa.makeScale(e,t)),this}rotate(e){return this.premultiply(oa.makeRotation(-e)),this}translate(e,t){return this.premultiply(oa.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var oa=new He;function wo(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Fi(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Qh(){let e=Fi("canvas");return e.style.display="block",e}var Nl={};function Oi(e){if(e in Nl)return;Nl[e]=!0,console.warn(e)}function ec(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Fl=new He().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Ol=new He().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function fu(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=Rn(s.r),s.g=Rn(s.g),s.b=Rn(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Oi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Oi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,r)}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:Fl,fromXYZ:Ol,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:Fl,fromXYZ:Ol,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var qe=fu();function Rn(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Ui(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Si;class Mo{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Si===void 0)Si=Fi("canvas");Si.width=e.width,Si.height=e.height;let i=Si.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Si}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fi("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Rn(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Rn(t[n]/255)*255);else t[n]=Rn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var pu=0;class Ss{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=Ki(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(t instanceof VideoFrame)e.set(t.displayHeight,t.displayWidth,0);else if(t!==null)e.set(t.width,t.height,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(la(i[r].image));else s.push(la(i[r]))}else s=la(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function la(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return Mo.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var mu=0,ha=new L;class kt extends In{constructor(e=kt.DEFAULT_IMAGE,t=kt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=kt.DEFAULT_ANISOTROPY,h=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=Ki(),this.name="",this.source=new Ss(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(ha).x}get height(){return this.source.getSize(ha).y}get depth(){return this.source.getSize(ha).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=300;kt.DEFAULT_ANISOTROPY=1;class ft{constructor(e=0,t=0,n=0,i=1){ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);if(t<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/t,this.y=e.y/t,this.z=e.z/t;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],h=o[4],c=o[8],d=o[1],u=o[5],m=o[9],y=o[2],v=o[6],f=o[10];if(Math.abs(h-d)<0.01&&Math.abs(c-y)<0.01&&Math.abs(m-v)<0.01){if(Math.abs(h+d)<0.1&&Math.abs(c+y)<0.1&&Math.abs(m+v)<0.1&&Math.abs(l+u+f-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let k=(l+1)/2,x=(u+1)/2,T=(f+1)/2,D=(h+d)/4,E=(c+y)/4,I=(m+v)/4;if(k>x&&k>T)if(k<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(k),i=D/n,s=E/n;else if(x>T)if(x<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(x),n=D/i,s=I/i;else if(T<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(T),n=E/s,i=I/s;return this.set(n,i,s,t),this}let p=Math.sqrt((v-m)*(v-m)+(c-y)*(c-y)+(d-h)*(d-h));if(Math.abs(p)<0.001)p=1;return this.x=(v-m)/p,this.y=(c-y)/p,this.z=(d-h)/p,this.w=Math.acos((l+u+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class To extends In{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new kt(i);this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(e!==null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ss(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null)this.depthTexture=e.depthTexture.clone();return this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zn extends To{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class Mr extends kt{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ws extends kt{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pn{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(on.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(on.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=on.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,on);else on.fromBufferAttribute(s,r);on.applyMatrix4(e.matrixWorld),this.expandByPoint(on)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Zs.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Zs.copy(n.boundingBox)}Zs.applyMatrix4(e.matrixWorld),this.union(Zs)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,on),on.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(as),Xs.subVectors(this.max,as),wi.subVectors(e.a,as),Mi.subVectors(e.b,as),Ti.subVectors(e.c,as),Bn.subVectors(Mi,wi),Hn.subVectors(Ti,Mi),ni.subVectors(wi,Ti);let t=[0,-Bn.z,Bn.y,0,-Hn.z,Hn.y,0,-ni.z,ni.y,Bn.z,0,-Bn.x,Hn.z,0,-Hn.x,ni.z,0,-ni.x,-Bn.y,Bn.x,0,-Hn.y,Hn.x,0,-ni.y,ni.x,0];if(!ca(t,wi,Mi,Ti,Xs))return!1;if(t=[1,0,0,0,1,0,0,0,1],!ca(t,wi,Mi,Ti,Xs))return!1;return Ks.crossVectors(Bn,Hn),t=[Ks.x,Ks.y,Ks.z],ca(t,wi,Mi,Ti,Xs)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,on).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(on).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mn),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Mn=[new L,new L,new L,new L,new L,new L,new L,new L],on=new L,Zs=new Pn,wi=new L,Mi=new L,Ti=new L,Bn=new L,Hn=new L,ni=new L,as=new L,Xs=new L,Ks=new L,ii=new L;function ca(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){ii.fromArray(e,r);let o=s.x*Math.abs(ii.x)+s.y*Math.abs(ii.y)+s.z*Math.abs(ii.z),l=t.dot(ii),h=n.dot(ii),c=i.dot(ii);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var gu=new Pn,os=new L,da=new L;class Ms{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else gu.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;os.subVectors(e,this.center);let t=os.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(os,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else da.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(os.copy(e.center).add(da)),this.expandByPoint(os.copy(e.center).sub(da));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Tn=new L,ua=new L,qs=new L,Gn=new L,fa=new L,Ys=new L,pa=new L;class qi{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Tn.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Tn.copy(this.origin).addScaledVector(this.direction,t),Tn.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){ua.copy(e).add(t).multiplyScalar(0.5),qs.copy(t).sub(e).normalize(),Gn.copy(this.origin).sub(ua);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(qs),a=Gn.dot(this.direction),o=-Gn.dot(qs),l=Gn.lengthSq(),h=Math.abs(1-r*r),c,d,u,m;if(h>0)if(c=r*o-a,d=r*a-o,m=s*h,c>=0)if(d>=-m)if(d<=m){let y=1/h;c*=y,d*=y,u=c*(c+r*d+2*a)+d*(r*c+d+2*o)+l}else d=s,c=Math.max(0,-(r*d+a)),u=-c*c+d*(d+2*o)+l;else d=-s,c=Math.max(0,-(r*d+a)),u=-c*c+d*(d+2*o)+l;else if(d<=-m)c=Math.max(0,-(-r*s+a)),d=c>0?-s:Math.min(Math.max(-s,-o),s),u=-c*c+d*(d+2*o)+l;else if(d<=m)c=0,d=Math.min(Math.max(-s,-o),s),u=d*(d+2*o)+l;else c=Math.max(0,-(r*s+a)),d=c>0?s:Math.min(Math.max(-s,-o),s),u=-c*c+d*(d+2*o)+l;else d=r>0?-s:s,c=Math.max(0,-(r*d+a)),u=-c*c+d*(d+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,c);if(i)i.copy(ua).addScaledVector(qs,d);return u}intersectSphere(e,t){Tn.subVectors(e.center,this.origin);let n=Tn.dot(this.direction),i=Tn.dot(Tn)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,d=this.origin;if(l>=0)n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l;else n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l;if(h>=0)s=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h;else s=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(c>=0)a=(e.min.z-d.z)*c,o=(e.max.z-d.z)*c;else a=(e.max.z-d.z)*c,o=(e.min.z-d.z)*c;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Tn)!==null}intersectTriangle(e,t,n,i,s){fa.subVectors(t,e),Ys.subVectors(n,e),pa.crossVectors(fa,Ys);let r=this.direction.dot(pa),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Gn.subVectors(this.origin,e);let o=a*this.direction.dot(Ys.crossVectors(Gn,Ys));if(o<0)return null;let l=a*this.direction.dot(fa.cross(Gn));if(l<0)return null;if(o+l>r)return null;let h=-a*Gn.dot(pa);if(h<0)return null;return this.at(h/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class it{constructor(e,t,n,i,s,r,a,o,l,h,c,d,u,m,y,v){if(it.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,h,c,d,u,m,y,v)}set(e,t,n,i,s,r,a,o,l,h,c,d,u,m,y,v){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=s,f[5]=r,f[9]=a,f[13]=o,f[2]=l,f[6]=h,f[10]=c,f[14]=d,f[3]=u,f[7]=m,f[11]=y,f[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new it().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ki.setFromMatrixColumn(e,0).length(),s=1/ki.setFromMatrixColumn(e,1).length(),r=1/ki.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),h=Math.cos(s),c=Math.sin(s);if(e.order==="XYZ"){let d=r*h,u=r*c,m=a*h,y=a*c;t[0]=o*h,t[4]=-o*c,t[8]=l,t[1]=u+m*l,t[5]=d-y*l,t[9]=-a*o,t[2]=y-d*l,t[6]=m+u*l,t[10]=r*o}else if(e.order==="YXZ"){let d=o*h,u=o*c,m=l*h,y=l*c;t[0]=d+y*a,t[4]=m*a-u,t[8]=r*l,t[1]=r*c,t[5]=r*h,t[9]=-a,t[2]=u*a-m,t[6]=y+d*a,t[10]=r*o}else if(e.order==="ZXY"){let d=o*h,u=o*c,m=l*h,y=l*c;t[0]=d-y*a,t[4]=-r*c,t[8]=m+u*a,t[1]=u+m*a,t[5]=r*h,t[9]=y-d*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let d=r*h,u=r*c,m=a*h,y=a*c;t[0]=o*h,t[4]=m*l-u,t[8]=d*l+y,t[1]=o*c,t[5]=y*l+d,t[9]=u*l-m,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let d=r*o,u=r*l,m=a*o,y=a*l;t[0]=o*h,t[4]=y-d*c,t[8]=m*c+u,t[1]=c,t[5]=r*h,t[9]=-a*h,t[2]=-l*h,t[6]=u*c+m,t[10]=d-y*c}else if(e.order==="XZY"){let d=r*o,u=r*l,m=a*o,y=a*l;t[0]=o*h,t[4]=-c,t[8]=l*h,t[1]=d*c+y,t[5]=r*h,t[9]=u*c-m,t[2]=m*c-u,t[6]=a*h,t[10]=y*c+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vu,e,_u)}lookAt(e,t,n){let i=this.elements;if(Xt.subVectors(e,t),Xt.lengthSq()===0)Xt.z=1;if(Xt.normalize(),Wn.crossVectors(n,Xt),Wn.lengthSq()===0){if(Math.abs(n.z)===1)Xt.x+=0.0001;else Xt.z+=0.0001;Xt.normalize(),Wn.crossVectors(n,Xt)}return Wn.normalize(),Js.crossVectors(Xt,Wn),i[0]=Wn.x,i[4]=Js.x,i[8]=Xt.x,i[1]=Wn.y,i[5]=Js.y,i[9]=Xt.y,i[2]=Wn.z,i[6]=Js.z,i[10]=Xt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],h=n[1],c=n[5],d=n[9],u=n[13],m=n[2],y=n[6],v=n[10],f=n[14],p=n[3],k=n[7],x=n[11],T=n[15],D=i[0],E=i[4],I=i[8],H=i[12],S=i[1],b=i[5],C=i[9],W=i[13],Z=i[2],F=i[6],Y=i[10],V=i[14],J=i[3],A=i[7],X=i[11],G=i[15];return s[0]=r*D+a*S+o*Z+l*J,s[4]=r*E+a*b+o*F+l*A,s[8]=r*I+a*C+o*Y+l*X,s[12]=r*H+a*W+o*V+l*G,s[1]=h*D+c*S+d*Z+u*J,s[5]=h*E+c*b+d*F+u*A,s[9]=h*I+c*C+d*Y+u*X,s[13]=h*H+c*W+d*V+u*G,s[2]=m*D+y*S+v*Z+f*J,s[6]=m*E+y*b+v*F+f*A,s[10]=m*I+y*C+v*Y+f*X,s[14]=m*H+y*W+v*V+f*G,s[3]=p*D+k*S+x*Z+T*J,s[7]=p*E+k*b+x*F+T*A,s[11]=p*I+k*C+x*Y+T*X,s[15]=p*H+k*W+x*V+T*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],h=e[2],c=e[6],d=e[10],u=e[14],m=e[3],y=e[7],v=e[11],f=e[15];return m*(+s*o*c-i*l*c-s*a*d+n*l*d+i*a*u-n*o*u)+y*(+t*o*u-t*l*d+s*r*d-i*r*u+i*l*h-s*o*h)+v*(+t*l*c-t*a*u-s*r*c+n*r*u+s*a*h-n*l*h)+f*(-i*a*h-t*o*c+t*a*d+i*r*c-n*r*d+n*o*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],h=e[8],c=e[9],d=e[10],u=e[11],m=e[12],y=e[13],v=e[14],f=e[15],p=c*v*l-y*d*l+y*o*u-a*v*u-c*o*f+a*d*f,k=m*d*l-h*v*l-m*o*u+r*v*u+h*o*f-r*d*f,x=h*y*l-m*c*l+m*a*u-r*y*u-h*a*f+r*c*f,T=m*c*o-h*y*o-m*a*d+r*y*d+h*a*v-r*c*v,D=t*p+n*k+i*x+s*T;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/D;return e[0]=p*E,e[1]=(y*d*s-c*v*s-y*i*u+n*v*u+c*i*f-n*d*f)*E,e[2]=(a*v*s-y*o*s+y*i*l-n*v*l-a*i*f+n*o*f)*E,e[3]=(c*o*s-a*d*s-c*i*l+n*d*l+a*i*u-n*o*u)*E,e[4]=k*E,e[5]=(h*v*s-m*d*s+m*i*u-t*v*u-h*i*f+t*d*f)*E,e[6]=(m*o*s-r*v*s-m*i*l+t*v*l+r*i*f-t*o*f)*E,e[7]=(r*d*s-h*o*s+h*i*l-t*d*l-r*i*u+t*o*u)*E,e[8]=x*E,e[9]=(m*c*s-h*y*s-m*n*u+t*y*u+h*n*f-t*c*f)*E,e[10]=(r*y*s-m*a*s+m*n*l-t*y*l-r*n*f+t*a*f)*E,e[11]=(h*a*s-r*c*s-h*n*l+t*c*l+r*n*u-t*a*u)*E,e[12]=T*E,e[13]=(h*y*i-m*c*i+m*n*d-t*y*d-h*n*v+t*c*v)*E,e[14]=(m*a*i-r*y*i-m*n*o+t*y*o+r*n*v-t*a*v)*E,e[15]=(r*c*i-h*a*i+h*n*o-t*c*o-r*n*d+t*a*d)*E,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,h=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,h*a+n,h*o-i*r,0,l*o-i*a,h*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,h=r+r,c=a+a,d=s*l,u=s*h,m=s*c,y=r*h,v=r*c,f=a*c,p=o*l,k=o*h,x=o*c,{x:T,y:D,z:E}=n;return i[0]=(1-(y+f))*T,i[1]=(u+x)*T,i[2]=(m-k)*T,i[3]=0,i[4]=(u-x)*D,i[5]=(1-(d+f))*D,i[6]=(v+p)*D,i[7]=0,i[8]=(m+k)*E,i[9]=(v-p)*E,i[10]=(1-(d+y))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=ki.set(i[0],i[1],i[2]).length(),r=ki.set(i[4],i[5],i[6]).length(),a=ki.set(i[8],i[9],i[10]).length();if(this.determinant()<0)s=-s;e.x=i[12],e.y=i[13],e.z=i[14],ln.copy(this);let l=1/s,h=1/r,c=1/a;return ln.elements[0]*=l,ln.elements[1]*=l,ln.elements[2]*=l,ln.elements[4]*=h,ln.elements[5]*=h,ln.elements[6]*=h,ln.elements[8]*=c,ln.elements[9]*=c,ln.elements[10]*=c,t.setFromRotationMatrix(ln),n.x=s,n.y=r,n.z=a,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,h=2*s/(t-e),c=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),m,y;if(o)m=s/(r-s),y=r*s/(r-s);else if(a===2000)m=-(r+s)/(r-s),y=-2*r*s/(r-s);else if(a===2001)m=-r/(r-s),y=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,h=2/(t-e),c=2/(n-i),d=-(t+e)/(t-e),u=-(n+i)/(n-i),m,y;if(o)m=1/(r-s),y=r/(r-s);else if(a===2000)m=-2/(r-s),y=-(r+s)/(r-s);else if(a===2001)m=-1/(r-s),y=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=c,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var ki=new L,ln=new it,vu=new L(0,0,0),_u=new L(1,1,1),Wn=new L,Js=new L,Xt=new L,Bl=new it,Hl=new fn;class dn{constructor(e=0,t=0,n=0,i=dn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],h=i[9],c=i[2],d=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<0.9999999)this._y=Math.atan2(a,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-c,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-c,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-Ze(c,-1,1)),Math.abs(c)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(Ze(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-h,l),this._y=Math.atan2(-c,s);else this._x=0,this._y=Math.atan2(a,u);break;case"XZY":if(this._z=Math.asin(-Ze(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-h,u),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Bl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hl.setFromEuler(this),this.setFromQuaternion(Hl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}dn.DEFAULT_ORDER="XYZ";class Ts{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var yu=0,Gl=new L,Ei=new fn,kn=new it,$s=new L,ls=new L,bu=new L,xu=new fn,Wl=new L(1,0,0),Vl=new L(0,1,0),jl=new L(0,0,1),Zl={type:"added"},Su={type:"removed"},Ai={type:"childadded",child:null},ma={type:"childremoved",child:null};class Ot extends In{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ot.DEFAULT_UP.clone();let e=new L,t=new dn,n=new fn,i=new L(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new it},normalMatrix:{value:new He}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=Ot.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.premultiply(Ei),this}rotateX(e){return this.rotateOnAxis(Wl,e)}rotateY(e){return this.rotateOnAxis(Vl,e)}rotateZ(e){return this.rotateOnAxis(jl,e)}translateOnAxis(e,t){return Gl.copy(e).applyQuaternion(this.quaternion),this.position.add(Gl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wl,e)}translateY(e){return this.translateOnAxis(Vl,e)}translateZ(e){return this.translateOnAxis(jl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)$s.copy(e);else $s.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)kn.lookAt(ls,$s,this.up);else kn.lookAt($s,ls,this.up);if(this.quaternion.setFromRotationMatrix(kn),i)kn.extractRotation(i.matrixWorld),Ei.setFromRotationMatrix(kn),this.quaternion.premultiply(Ei.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zl),Ai.child=e,this.dispatchEvent(Ai),Ai.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Su),ma.child=e,this.dispatchEvent(ma),ma.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),kn.multiply(e.parent.matrixWorld);return e.applyMatrix4(kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zl),Ai.child=e,this.dispatchEvent(Ai),Ai.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,e,bu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,xu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null)n.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(t===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,this.name!=="")i.name=this.name;if(this.castShadow===!0)i.castShadow=!0;if(this.receiveShadow===!0)i.receiveShadow=!0;if(this.visible===!1)i.visible=!1;if(this.frustumCulled===!1)i.frustumCulled=!1;if(this.renderOrder!==0)i.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1)i.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,h=o.length;l<h;l++){let c=o[l];s(e.shapes,c)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),h=r(e.images),c=r(e.shapes),d=r(e.skeletons),u=r(e.animations),m=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(h.length>0)n.images=h;if(c.length>0)n.shapes=c;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(m.length>0)n.nodes=m}return n.object=i,n;function r(a){let o=[];for(let l in a){let h=a[l];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}}Ot.DEFAULT_UP=new L(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hn=new L,En=new L,ga=new L,An=new L,Ri=new L,Ci=new L,Xl=new L,va=new L,_a=new L,ya=new L,ba=new ft,xa=new ft,Sa=new ft;class nn{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),hn.subVectors(e,t),i.cross(hn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){hn.subVectors(i,t),En.subVectors(n,t),ga.subVectors(e,t);let r=hn.dot(hn),a=hn.dot(En),o=hn.dot(ga),l=En.dot(En),h=En.dot(ga),c=r*l-a*a;if(c===0)return s.set(0,0,0),null;let d=1/c,u=(l*o-a*h)*d,m=(r*h-a*o)*d;return s.set(1-u-m,m,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,An)===null)return!1;return An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,An)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,An.x),o.addScaledVector(r,An.y),o.addScaledVector(a,An.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return ba.setScalar(0),xa.setScalar(0),Sa.setScalar(0),ba.fromBufferAttribute(e,t),xa.fromBufferAttribute(e,n),Sa.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(ba,s.x),r.addScaledVector(xa,s.y),r.addScaledVector(Sa,s.z),r}static isFrontFacing(e,t,n,i){return hn.subVectors(n,t),En.subVectors(e,t),hn.cross(En).dot(i)<0?!0:!1}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hn.subVectors(this.c,this.b),En.subVectors(this.a,this.b),hn.cross(En).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return nn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return nn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return nn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return nn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return nn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;Ri.subVectors(i,n),Ci.subVectors(s,n),va.subVectors(e,n);let o=Ri.dot(va),l=Ci.dot(va);if(o<=0&&l<=0)return t.copy(n);_a.subVectors(e,i);let h=Ri.dot(_a),c=Ci.dot(_a);if(h>=0&&c<=h)return t.copy(i);let d=o*c-h*l;if(d<=0&&o>=0&&h<=0)return r=o/(o-h),t.copy(n).addScaledVector(Ri,r);ya.subVectors(e,s);let u=Ri.dot(ya),m=Ci.dot(ya);if(m>=0&&u<=m)return t.copy(s);let y=u*l-o*m;if(y<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Ci,a);let v=h*m-u*c;if(v<=0&&c-h>=0&&u-m>=0)return Xl.subVectors(s,i),a=(c-h)/(c-h+(u-m)),t.copy(i).addScaledVector(Xl,a);let f=1/(v+y+d);return r=y*f,a=d*f,t.copy(n).addScaledVector(Ri,r).addScaledVector(Ci,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}var tc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},Qs={h:0,s:0,l:0};function wa(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class Ke{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=qe.workingColorSpace){if(e=xo(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=wa(r,s,e+0.3333333333333333),this.g=wa(r,s,e),this.b=wa(r,s,e-0.3333333333333333)}return qe.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=tc[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else console.warn("THREE.Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rn(e.r),this.g=Rn(e.g),this.b=Rn(e.b),this}copyLinearToSRGB(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return qe.workingToColorSpace(Ct.copy(this),e),Math.round(Ze(Ct.r*255,0,255))*65536+Math.round(Ze(Ct.g*255,0,255))*256+Math.round(Ze(Ct.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(Ct.copy(this),t);let{r:n,g:i,b:s}=Ct,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,h=(a+r)/2;if(a===r)o=0,l=0;else{let c=r-a;switch(l=h<=0.5?c/(r+a):c/(2-r-a),r){case n:o=(i-s)/c+(i<s?6:0);break;case i:o=(s-n)/c+2;break;case s:o=(n-i)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(Ct.copy(this),t),e.r=Ct.r,e.g=Ct.g,e.b=Ct.b,e}getStyle(e="srgb"){qe.workingToColorSpace(Ct.copy(this),e);let{r:t,g:n,b:i}=Ct;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Vn),this.setHSL(Vn.h+e,Vn.s+t,Vn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vn),e.getHSL(Qs);let n=ds(Vn.h,Qs.h,t),i=ds(Vn.s,Qs.s,t),s=ds(Vn.l,Qs.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Ct=new Ke;Ke.NAMES=tc;var wu=0;class hi extends In{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!=="")n.name=this.name;if(this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)n.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.shadowSide!==null)n.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)n.blending=this.blending;if(this.side!==0)n.side=this.side;if(this.vertexColors===!0)n.vertexColors=!0;if(this.opacity<1)n.opacity=this.opacity;if(this.transparent===!0)n.transparent=!0;if(this.blendSrc!==204)n.blendSrc=this.blendSrc;if(this.blendDst!==205)n.blendDst=this.blendDst;if(this.blendEquation!==100)n.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)n.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)n.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)n.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)n.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)n.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)n.depthFunc=this.depthFunc;if(this.depthTest===!1)n.depthTest=this.depthTest;if(this.depthWrite===!1)n.depthWrite=this.depthWrite;if(this.colorWrite===!1)n.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)n.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)n.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)n.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)n.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)n.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)n.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)n.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)n.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)n.rotation=this.rotation;if(this.polygonOffset===!0)n.polygonOffset=!0;if(this.polygonOffsetFactor!==0)n.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)n.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)n.linewidth=this.linewidth;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.dithering===!0)n.dithering=!0;if(this.alphaTest>0)n.alphaTest=this.alphaTest;if(this.alphaHash===!0)n.alphaHash=!0;if(this.alphaToCoverage===!0)n.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)n.premultipliedAlpha=!0;if(this.forceSinglePass===!0)n.forceSinglePass=!0;if(this.wireframe===!0)n.wireframe=!0;if(this.wireframeLinewidth>1)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)n.flatShading=!0;if(this.visible===!1)n.visible=!1;if(this.toneMapped===!1)n.toneMapped=!1;if(this.fog===!1)n.fog=!1;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}class Yi extends hi{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var vt=new L,er=new Oe,Mu=0;class mt{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)er.fromBufferAttribute(this,t),er.applyMatrix3(e),this.setXY(t,er.x,er.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=Li(n,this.array);return n}setComponent(e,t,n){if(this.normalized)n=Nt(n,this.array);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=Li(t,this.array);return t}setX(e,t){if(this.normalized)t=Nt(t,this.array);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=Li(t,this.array);return t}setY(e,t){if(this.normalized)t=Nt(t,this.array);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=Li(t,this.array);return t}setZ(e,t){if(this.normalized)t=Nt(t,this.array);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=Li(t,this.array);return t}setW(e,t){if(this.normalized)t=Nt(t,this.array);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=Nt(t,this.array),n=Nt(n,this.array);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=Nt(t,this.array),n=Nt(n,this.array),i=Nt(i,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=Nt(t,this.array),n=Nt(n,this.array),i=Nt(i,this.array),s=Nt(s,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")e.name=this.name;if(this.usage!==35044)e.usage=this.usage;return e}}class Tr extends mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class kr extends mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Cn extends mt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Tu=0,tn=new it,Ma=new Ot,Ii=new L,Kt=new Pn,hs=new Pn,wt=new L;class Jt extends In{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((wo(e))?kr:Tr)(e,1);else this.index=e;return this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new He().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(e){return tn.makeRotationFromQuaternion(e),this.applyMatrix4(tn),this}rotateX(e){return tn.makeRotationX(e),this.applyMatrix4(tn),this}rotateY(e){return tn.makeRotationY(e),this.applyMatrix4(tn),this}rotateZ(e){return tn.makeRotationZ(e),this.applyMatrix4(tn),this}translate(e,t,n){return tn.makeTranslation(e,t,n),this.applyMatrix4(tn),this}scale(e,t,n){return tn.makeScale(e,t,n),this.applyMatrix4(tn),this}lookAt(e){return Ma.lookAt(e),Ma.updateMatrix(),this.applyMatrix4(Ma.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Cn(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Pn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(Kt.setFromBufferAttribute(s),this.morphTargetsRelative)wt.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(wt),wt.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(wt);else this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Ms;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(hs.setFromBufferAttribute(a),this.morphTargetsRelative)wt.addVectors(Kt.min,hs.min),Kt.expandByPoint(wt),wt.addVectors(Kt.max,hs.max),Kt.expandByPoint(wt);else Kt.expandByPoint(hs.min),Kt.expandByPoint(hs.max)}Kt.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)wt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(wt));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++){if(wt.fromBufferAttribute(a,l),o)Ii.fromBufferAttribute(e,l),wt.add(Ii);i=Math.max(i,n.distanceToSquared(wt))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new mt(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],o=[];for(let I=0;I<n.count;I++)a[I]=new L,o[I]=new L;let l=new L,h=new L,c=new L,d=new Oe,u=new Oe,m=new Oe,y=new L,v=new L;function f(I,H,S){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,H),c.fromBufferAttribute(n,S),d.fromBufferAttribute(s,I),u.fromBufferAttribute(s,H),m.fromBufferAttribute(s,S),h.sub(l),c.sub(l),u.sub(d),m.sub(d);let b=1/(u.x*m.y-m.x*u.y);if(!isFinite(b))return;y.copy(h).multiplyScalar(m.y).addScaledVector(c,-u.y).multiplyScalar(b),v.copy(c).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(b),a[I].add(y),a[H].add(y),a[S].add(y),o[I].add(v),o[H].add(v),o[S].add(v)}let p=this.groups;if(p.length===0)p=[{start:0,count:e.count}];for(let I=0,H=p.length;I<H;++I){let S=p[I],{start:b,count:C}=S;for(let W=b,Z=b+C;W<Z;W+=3)f(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let k=new L,x=new L,T=new L,D=new L;function E(I){T.fromBufferAttribute(i,I),D.copy(T);let H=a[I];k.copy(H),k.sub(T.multiplyScalar(T.dot(H))).normalize(),x.crossVectors(D,H);let b=x.dot(o[I])<0?-1:1;r.setXYZW(I,k.x,k.y,k.z,b)}for(let I=0,H=p.length;I<H;++I){let S=p[I],{start:b,count:C}=S;for(let W=b,Z=b+C;W<Z;W+=3)E(e.getX(W+0)),E(e.getX(W+1)),E(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new L,s=new L,r=new L,a=new L,o=new L,l=new L,h=new L,c=new L;if(e)for(let d=0,u=e.count;d<u;d+=3){let m=e.getX(d+0),y=e.getX(d+1),v=e.getX(d+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,v),h.subVectors(r,s),c.subVectors(i,s),h.cross(c),a.fromBufferAttribute(n,m),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,v),a.add(h),o.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,s),c.subVectors(i,s),h.cross(c),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wt.fromBufferAttribute(e,t),wt.normalize(),e.setXYZ(t,wt.x,wt.y,wt.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:h,normalized:c}=a,d=new l.constructor(o.length*h),u=0,m=0;for(let y=0,v=o.length;y<v;y++){if(a.isInterleavedBufferAttribute)u=o[y]*a.data.stride+a.offset;else u=o[y]*h;for(let f=0;f<h;f++)d[m++]=l[u++]}return new mt(d,h,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Jt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let h=0,c=l.length;h<c;h++){let d=l[h],u=e(d,n);o.push(u)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!=="")e.name=this.name;if(Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],h=[];for(let c=0,d=l.length;c<d;c++){let u=l[c];h.push(u.toJSON(e.data))}if(h.length>0)i[o]=h,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],c=s[l];for(let d=0,u=c.length;d<u;d++)h.push(c[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,h=r.length;l<h;l++){let c=r[l];this.addGroup(c.start,c.count,c.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Kl=new it,si=new qi,tr=new Ms,ql=new L,nr=new L,ir=new L,sr=new L,Ta=new L,rr=new L,Yl=new L,ar=new L;class Mt extends Ot{constructor(e=new Jt,t=new Yi){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){rr.set(0,0,0);for(let o=0,l=s.length;o<l;o++){let h=a[o],c=s[o];if(h===0)continue;if(Ta.fromBufferAttribute(c,e),r)rr.addScaledVector(Ta,h);else rr.addScaledVector(Ta.sub(t),h)}t.add(rr)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(tr.copy(n.boundingSphere),tr.applyMatrix4(s),si.copy(e.ray).recast(e.near),tr.containsPoint(si.origin)===!1){if(si.intersectSphere(tr,ql)===null)return;if(si.origin.distanceToSquared(ql)>(e.far-e.near)**2)return}if(Kl.copy(s).invert(),si.copy(e.ray).applyMatrix4(Kl),n.boundingBox!==null){if(si.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,si)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,c=s.attributes.normal,{groups:d,drawRange:u}=s;if(a!==null)if(Array.isArray(r))for(let m=0,y=d.length;m<y;m++){let v=d[m],f=r[v.materialIndex],p=Math.max(v.start,u.start),k=Math.min(a.count,Math.min(v.start+v.count,u.start+u.count));for(let x=p,T=k;x<T;x+=3){let D=a.getX(x),E=a.getX(x+1),I=a.getX(x+2);if(i=or(this,f,e,n,l,h,c,D,E,I),i)i.faceIndex=Math.floor(x/3),i.face.materialIndex=v.materialIndex,t.push(i)}}else{let m=Math.max(0,u.start),y=Math.min(a.count,u.start+u.count);for(let v=m,f=y;v<f;v+=3){let p=a.getX(v),k=a.getX(v+1),x=a.getX(v+2);if(i=or(this,r,e,n,l,h,c,p,k,x),i)i.faceIndex=Math.floor(v/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let m=0,y=d.length;m<y;m++){let v=d[m],f=r[v.materialIndex],p=Math.max(v.start,u.start),k=Math.min(o.count,Math.min(v.start+v.count,u.start+u.count));for(let x=p,T=k;x<T;x+=3){let D=x,E=x+1,I=x+2;if(i=or(this,f,e,n,l,h,c,D,E,I),i)i.faceIndex=Math.floor(x/3),i.face.materialIndex=v.materialIndex,t.push(i)}}else{let m=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);for(let v=m,f=y;v<f;v+=3){let p=v,k=v+1,x=v+2;if(i=or(this,r,e,n,l,h,c,p,k,x),i)i.faceIndex=Math.floor(v/3),t.push(i)}}}}function ku(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;ar.copy(o),ar.applyMatrix4(e.matrixWorld);let h=n.ray.origin.distanceTo(ar);if(h<n.near||h>n.far)return null;return{distance:h,point:ar.clone(),object:e}}function or(e,t,n,i,s,r,a,o,l,h){e.getVertexPosition(o,nr),e.getVertexPosition(l,ir),e.getVertexPosition(h,sr);let c=ku(e,t,n,i,nr,ir,sr,Yl);if(c){let d=new L;if(nn.getBarycoord(Yl,nr,ir,sr,d),s)c.uv=nn.getInterpolatedAttribute(s,o,l,h,d,new Oe);if(r)c.uv1=nn.getInterpolatedAttribute(r,o,l,h,d,new Oe);if(a){if(c.normal=nn.getInterpolatedAttribute(a,o,l,h,d,new L),c.normal.dot(i.direction)>0)c.normal.multiplyScalar(-1)}let u={a:o,b:l,c:h,normal:new L,materialIndex:0};nn.getNormal(nr,ir,sr,u.normal),c.face=u,c.barycoord=d}return c}class Ji extends Jt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],h=[],c=[],d=0,u=0;m("z","y","x",-1,-1,n,t,e,r,s,0),m("z","y","x",1,-1,n,t,-e,r,s,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new Cn(l,3)),this.setAttribute("normal",new Cn(h,3)),this.setAttribute("uv",new Cn(c,2));function m(y,v,f,p,k,x,T,D,E,I,H){let S=x/E,b=T/I,C=x/2,W=T/2,Z=D/2,F=E+1,Y=I+1,V=0,J=0,A=new L;for(let X=0;X<Y;X++){let G=X*b-W;for(let re=0;re<F;re++){let he=re*S-C;A[y]=he*p,A[v]=G*k,A[f]=Z,l.push(A.x,A.y,A.z),A[y]=0,A[v]=0,A[f]=D>0?1:-1,h.push(A.x,A.y,A.z),c.push(re/E),c.push(1-X/I),V+=1}}for(let X=0;X<I;X++)for(let G=0;G<E;G++){let re=d+G+F*X,he=d+G+F*(X+1),We=d+(G+1)+F*(X+1),ge=d+(G+1)+F*X;o.push(re,he,ge),o.push(he,We,ge),J+=6}a.addGroup(u,J,H),u+=J,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ji(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ci(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion))if(s.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))t[n][i]=s.slice();else t[n][i]=s}}return t}function It(e){let t={};for(let n=0;n<e.length;n++){let i=ci(e[n]);for(let s in i)t[s]=i[s]}return t}function Eu(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ko(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return qe.workingColorSpace}var nc={clone:ci,merge:It},Au=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ru=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class sn extends hi{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Au,this.fragmentShader=Ru,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ci(e.uniforms),this.uniformsGroups=Eu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}}class Er extends Ot{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var jn=new L,Jl=new Oe,$l=new Oe;class Ft extends Er{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=Ni*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cs*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return Ni*2*Math.atan(Math.tan(cs*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){jn.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(jn.x,jn.y).multiplyScalar(-e/jn.z),jn.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(jn.x,jn.y).multiplyScalar(-e/jn.z)}getViewSize(e,t){return this.getViewBounds(e,Jl,$l),t.subVectors($l,Jl)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cs*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}var zi=-90,Pi=1;class Eo extends Ot{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ft(zi,Pi,e,t);i.layers=this.layers,this.add(i);let s=new Ft(zi,Pi,e,t);s.layers=this.layers,this.add(s);let r=new Ft(zi,Pi,e,t);r.layers=this.layers,this.add(r);let a=new Ft(zi,Pi,e,t);a.layers=this.layers,this.add(a);let o=new Ft(zi,Pi,e,t);o.layers=this.layers,this.add(o);let l=new Ft(zi,Pi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,h]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,o),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(c,d,u),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Ar extends kt{constructor(e=[],t=301,n,i,s,r,a,o,l,h){super(e,t,n,i,s,r,a,o,l,h);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ao extends zn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ar(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ji(5,5,5),s=new sn({name:"CubemapFromEquirect",uniforms:ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let r=new Mt(i,s),a=t.minFilter;if(t.minFilter===1008)t.minFilter=1006;return new Eo(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class _n extends Ot{constructor(){super();this.isGroup=!0,this.type="Group"}}var Cu={type:"move"};class ks{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let y of e.hand.values()){let v=t.getJointPose(y,n),f=this._getHandJoint(l,y);if(v!==null)f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius;f.visible=v!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],d=h.position.distanceTo(c.position),u=0.02,m=0.005;if(l.inputState.pinching&&d>u+m)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&d<=u-m)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(Cu)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Es extends Ot{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){if(super.copy(e,t),e.background!==null)this.background=e.background.clone();if(e.environment!==null)this.environment=e.environment.clone();if(e.fog!==null)this.fog=e.fog.clone();if(this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null)this.overrideMaterial=e.overrideMaterial.clone();return this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)t.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)t.object.backgroundIntensity=this.backgroundIntensity;if(t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)t.object.environmentIntensity=this.environmentIntensity;return t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Rr extends kt{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,h=1003,c,d){super(null,r,a,o,l,h,i,s,c,d);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var ka=new L,Iu=new L,zu=new He;class cn{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ka.subVectors(n,t).cross(Iu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ka),i=this.normal.dot(n);if(i===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let s=-(e.start.dot(this.normal)+this.constant)/i;if(s<0||s>1)return null;return t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zu.getNormalMatrix(e),i=this.coplanarPoint(ka).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}var ri=new Ms,Pu=new Oe(0.5,0.5),lr=new L;class Cr{constructor(e=new cn,t=new cn,n=new cn,i=new cn,s=new cn,r=new cn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],c=s[5],d=s[6],u=s[7],m=s[8],y=s[9],v=s[10],f=s[11],p=s[12],k=s[13],x=s[14],T=s[15];if(i[0].setComponents(l-r,u-h,f-m,T-p).normalize(),i[1].setComponents(l+r,u+h,f+m,T+p).normalize(),i[2].setComponents(l+a,u+c,f+y,T+k).normalize(),i[3].setComponents(l-a,u-c,f-y,T-k).normalize(),n)i[4].setComponents(o,d,v,x).normalize(),i[5].setComponents(l-o,u-d,f-v,T-x).normalize();else if(i[4].setComponents(l-o,u-d,f-v,T-x).normalize(),t===2000)i[5].setComponents(l+o,u+d,f+v,T+x).normalize();else if(t===2001)i[5].setComponents(o,d,v,x).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(e){ri.center.set(0,0,0);let t=Pu.distanceTo(e.center);return ri.radius=0.7071067811865476+t,ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(lr.x=i.normal.x>0?e.max.x:e.min.x,lr.y=i.normal.y>0?e.max.y:e.min.y,lr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(lr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ir extends kt{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,h=1026,c=1){if(h!==1026&&h!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:c};super(d,i,s,r,a,o,h,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ss(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);if(this.compareFunction!==null)t.compareFunction=this.compareFunction;return t}}class zr extends kt{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class di extends Jt{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,h=o+1,c=e/a,d=t/o,u=[],m=[],y=[],v=[];for(let f=0;f<h;f++){let p=f*d-r;for(let k=0;k<l;k++){let x=k*c-s;m.push(x,-p,0),y.push(0,0,1),v.push(k/a),v.push(1-f/o)}}for(let f=0;f<o;f++)for(let p=0;p<a;p++){let k=p+l*f,x=p+l*(f+1),T=p+1+l*(f+1),D=p+1+l*f;u.push(k,x,D),u.push(x,T,D)}this.setIndex(u),this.setAttribute("position",new Cn(m,3)),this.setAttribute("normal",new Cn(y,3)),this.setAttribute("uv",new Cn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new di(e.width,e.height,e.widthSegments,e.heightSegments)}}class As extends hi{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ro extends hi{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Co extends hi{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function hr(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Du(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}class $i{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class Io extends $i{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,h=this._offsetPrev,c=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-t)/(i-t),y=m*m,v=y*m,f=-d*v+2*d*y-d*m,p=(1+d)*v+(-1.5-2*d)*y+(-0.5+d)*m+1,k=(-1-u)*v+(1.5+u)*y+0.5*m,x=u*v-u*y;for(let T=0;T!==a;++T)s[T]=f*r[h+T]+p*r[l+T]+k*r[o+T]+x*r[c+T];return s}}class zo extends $i{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,h=(n-t)/(i-t),c=1-h;for(let d=0;d!==a;++d)s[d]=r[l+d]*c+r[o+d]*h;return s}}class Po extends $i{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class rn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hr(t,this.TimeBufferType),this.values=hr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hr(e.times,Array),values:hr(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Io(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(Du(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(!i){let c=a*n,d=c-n,u=c+n;for(let m=0;m!==n;++m){let y=t[c+m];if(y!==t[d+m]||y!==t[u+m]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let c=a*n,d=r*n;for(let u=0;u!==n;++u)t[d+u]=t[c+u]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}rn.prototype.ValueTypeName="";rn.prototype.TimeBufferType=Float32Array;rn.prototype.ValueBufferType=Float32Array;rn.prototype.DefaultInterpolation=2301;class ui extends rn{constructor(e,t,n){super(e,t,n)}}ui.prototype.ValueTypeName="bool";ui.prototype.ValueBufferType=Array;ui.prototype.DefaultInterpolation=2300;ui.prototype.InterpolantFactoryMethodLinear=void 0;ui.prototype.InterpolantFactoryMethodSmooth=void 0;class Do extends rn{constructor(e,t,n,i){super(e,t,n,i)}}Do.prototype.ValueTypeName="color";class Lo extends rn{constructor(e,t,n,i){super(e,t,n,i)}}Lo.prototype.ValueTypeName="number";class Uo extends $i{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)fn.slerpFlat(s,0,r,l-a,r,l,o);return s}}class Pr extends rn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Uo(this.times,this.values,this.getValueSize(),e)}}Pr.prototype.ValueTypeName="quaternion";Pr.prototype.InterpolantFactoryMethodSmooth=void 0;class fi extends rn{constructor(e,t,n){super(e,t,n)}}fi.prototype.ValueTypeName="string";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=2300;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;class No extends rn{constructor(e,t,n,i){super(e,t,n,i)}}No.prototype.ValueTypeName="vector";var cr={enabled:!1,files:{},add:function(e,t){if(this.enabled===!1)return;this.files[e]=t},get:function(e){if(this.enabled===!1)return;return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};class Fo{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(h,r,a)}s=!0},this.itemEnd=function(h){if(r++,i.onProgress!==void 0)i.onProgress(h,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(h){if(i.onError!==void 0)i.onError(h)},this.resolveURL=function(h){if(o)return o(h);return h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);if(c!==-1)l.splice(c,2);return this},this.getHandler=function(h){for(let c=0,d=l.length;c<d;c+=2){let u=l[c],m=l[c+1];if(u.global)u.lastIndex=0;if(u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var ic=new Fo;class Rs{constructor(e){this.manager=e!==void 0?e:ic,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Rs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Di=new WeakMap;class Oo extends Rs{constructor(e){super(e)}load(e,t,n,i){if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=this,r=cr.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){if(t)t(r);s.manager.itemEnd(e)},0);else{let c=Di.get(r);if(c===void 0)c=[],Di.set(r,c);c.push({onLoad:t,onError:i})}return r}let a=Fi("img");function o(){if(h(),t)t(this);let c=Di.get(this)||[];for(let d=0;d<c.length;d++){let u=c[d];if(u.onLoad)u.onLoad(this)}Di.delete(this),s.manager.itemEnd(e)}function l(c){if(h(),i)i(c);cr.remove(`image:${e}`);let d=Di.get(this)||[];for(let u=0;u<d.length;u++){let m=d[u];if(m.onError)m.onError(c)}Di.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",o,!1),a.removeEventListener("error",l,!1)}if(a.addEventListener("load",o,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)a.crossOrigin=this.crossOrigin}return cr.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}}class Cs extends Rs{constructor(e){super(e)}load(e,t,n,i){let s=new kt,r=new Oo(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){if(s.image=a,s.needsUpdate=!0,t!==void 0)t(s)},n,i),s}}class Bo extends Ot{constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);if(t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0)t.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)t.object.distance=this.distance;if(this.angle!==void 0)t.object.angle=this.angle;if(this.decay!==void 0)t.object.decay=this.decay;if(this.penumbra!==void 0)t.object.penumbra=this.penumbra;if(this.shadow!==void 0)t.object.shadow=this.shadow.toJSON();if(this.target!==void 0)t.object.target=this.target.uuid;return t}}class Ho extends Er{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=h*this.view.offsetY,o=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Dr extends Bo{constructor(e,t){super(e,t);this.isAmbientLight=!0,this.type="AmbientLight"}}class Go extends Ft{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}var Wo="\\[\\]\\.:\\/",Lu=new RegExp("["+Wo+"]","g"),Vo="[^"+Wo+"]",Uu="[^"+Wo.replace("\\.","")+"]",Nu=/((?:WC+[\/:])*)/.source.replace("WC",Vo),Fu=/(WCOD+)?/.source.replace("WCOD",Uu),Ou=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vo),Bu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vo),Hu=new RegExp("^"+Nu+Fu+Ou+Bu+"$"),Gu=["material","materials","bones","map"];class sc{constructor(e,t,n){let i=n||Je.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Je{constructor(e,t,n){this.path=t,this.parsedPath=n||Je.parseTrackName(t),this.node=Je.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new Je(e,t,n);else return new Je.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Lu,"")}static parseTrackName(e){let t=Hu.exec(e);if(t===null)throw Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Gu.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=Je.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Je.Composite=sc;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var m_=new Float32Array(1);var Ql=new it;class Lr{constructor(e,t,n=0,i=1/0){this.ray=new qi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ts,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ql.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ql),this}intersectObject(e,t=!0,n=[]){return Ea(e,this,n,t),n.sort(eh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Ea(e[i],this,n,t);return n.sort(eh),n}}function eh(e,t){return e.distance-t.distance}function Ea(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let a=0,o=r.length;a<o;a++)Ea(r[a],t,n,!0)}}class Is{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ze(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){if(this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(e,n),this.phi=Math.acos(Ze(t/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class Ur extends In{constructor(e,t=null){super();this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}if(this.domElement!==null)this.disconnect();this.domElement=e}disconnect(){}dispose(){}update(){}}function jo(e,t,n,i){let s=Wu(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Wu(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="180";function Ac(){let e=null,t=!1,n=null,i=null;function s(r,a){n(r,a),i=e.requestAnimationFrame(s)}return{start:function(){if(t===!0)return;if(n===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Vu(e){let t=new WeakMap;function n(o,l){let{array:h,usage:c}=o,d=h.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,h,c),o.onUploadCallback();let m;if(h instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=e.HALF_FLOAT;else if(h instanceof Uint16Array)if(o.isFloat16BufferAttribute)m=e.HALF_FLOAT;else m=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=e.SHORT;else if(h instanceof Uint32Array)m=e.UNSIGNED_INT;else if(h instanceof Int32Array)m=e.INT;else if(h instanceof Int8Array)m=e.BYTE;else if(h instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,h){let{array:c,updateRanges:d}=l;if(e.bindBuffer(h,o),d.length===0)e.bufferSubData(h,0,c);else{d.sort((m,y)=>m.start-y.start);let u=0;for(let m=1;m<d.length;m++){let y=d[u],v=d[m];if(v.start<=y.start+y.count+1)y.count=Math.max(y.count,v.start+v.count-y.start);else++u,d[u]=v}d.length=u+1;for(let m=0,y=d.length;m<y;m++){let v=d[m];e.bufferSubData(h,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){if(o.isInterleavedBufferAttribute)o=o.data;return t.get(o)}function r(o){if(o.isInterleavedBufferAttribute)o=o.data;let l=t.get(o);if(l)e.deleteBuffer(l.buffer),t.delete(o)}function a(o,l){if(o.isInterleavedBufferAttribute)o=o.data;if(o.isGLBufferAttribute){let c=t.get(o);if(!c||c.version<o.version)t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,n(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var ju=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zu=`#ifdef USE_ALPHAHASH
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
#endif`,Ku=`#ifdef USE_ALPHAMAP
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
#endif`,Ju=`#ifdef USE_AOMAP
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
#endif`,$u=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qu=`#ifdef USE_BATCHING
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
#endif`,ef=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rf=`#ifdef USE_IRIDESCENCE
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
#endif`,af=`#ifdef USE_BUMPMAP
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
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,mf=`#define PI 3.141592653589793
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
} // validated`,gf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vf=`vec3 transformedNormal = objectNormal;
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
#endif`,_f=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sf="gl_FragColor = linearToOutputTexel( gl_FragColor );",wf=`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,Tf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kf=`#ifdef USE_ENVMAP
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
#endif`,If=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pf=`#ifdef USE_GRADIENTMAP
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
#endif`,Lf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nf=`uniform bool receiveShadow;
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
#endif`,Ff=`#ifdef USE_ENVMAP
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
#endif`,Of=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wf=`PhysicalMaterial material;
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
}`,jf=`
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
#endif`,Zf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$f=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ep=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tp=`#if defined( USE_POINTS_UV )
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
#endif`,np=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ip=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ap=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,op=`#ifdef USE_MORPHTARGETS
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
#endif`,lp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pp=`#ifdef USE_NORMALMAP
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
#endif`,mp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_p=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
#endif`,Sp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kp=`#ifdef USE_ROUGHNESSMAP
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
}`,Ip=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zp=`#ifdef USE_SKINNING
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
#endif`,Pp=`#ifdef USE_SKINNING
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
#endif`,Lp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Up=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Np=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Op=`#ifdef USE_TRANSMISSION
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
#endif`,Bp=`#ifdef USE_TRANSMISSION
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
#endif`,Hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zp=`uniform sampler2D t2D;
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
}`,Kp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jp=`#include <common>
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
}`,$p=`#if DEPTH_PACKING == 3200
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
}`,Qp=`#define DISTANCE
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
}`,em=`#define DISTANCE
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`uniform float scale;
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
}`,sm=`uniform vec3 diffuse;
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
}`,rm=`#include <common>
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
}`,am=`uniform vec3 diffuse;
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
}`,om=`#define LAMBERT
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
}`;var lm=`#define LAMBERT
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
}`,hm=`#define MATCAP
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
}`,cm=`#define MATCAP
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
}`,dm=`#define NORMAL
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
}`,um=`#define NORMAL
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
}`,fm=`#define PHONG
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
}`,pm=`#define PHONG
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
}`,mm=`#define STANDARD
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
}`,gm=`#define STANDARD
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
}`,vm=`#define TOON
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
}`,_m=`#define TOON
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
}`,ym=`uniform float size;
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
}`,bm=`uniform vec3 diffuse;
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
}`,Sm=`uniform vec3 color;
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
}`,wm=`uniform float rotation;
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
}`,Ve={alphahash_fragment:ju,alphahash_pars_fragment:Zu,alphamap_fragment:Xu,alphamap_pars_fragment:Ku,alphatest_fragment:qu,alphatest_pars_fragment:Yu,aomap_fragment:Ju,aomap_pars_fragment:$u,batching_pars_vertex:Qu,batching_vertex:ef,begin_vertex:tf,beginnormal_vertex:nf,bsdfs:sf,iridescence_fragment:rf,bumpmap_pars_fragment:af,clipping_planes_fragment:of,clipping_planes_pars_fragment:lf,clipping_planes_pars_vertex:hf,clipping_planes_vertex:cf,color_fragment:df,color_pars_fragment:uf,color_pars_vertex:ff,color_vertex:pf,common:mf,cube_uv_reflection_fragment:gf,defaultnormal_vertex:vf,displacementmap_pars_vertex:_f,displacementmap_vertex:yf,emissivemap_fragment:bf,emissivemap_pars_fragment:xf,colorspace_fragment:Sf,colorspace_pars_fragment:wf,envmap_fragment:Mf,envmap_common_pars_fragment:Tf,envmap_pars_fragment:kf,envmap_pars_vertex:Ef,envmap_physical_pars_fragment:Ff,envmap_vertex:Af,fog_vertex:Rf,fog_pars_vertex:Cf,fog_fragment:If,fog_pars_fragment:zf,gradientmap_pars_fragment:Pf,lightmap_pars_fragment:Df,lights_lambert_fragment:Lf,lights_lambert_pars_fragment:Uf,lights_pars_begin:Nf,lights_toon_fragment:Of,lights_toon_pars_fragment:Bf,lights_phong_fragment:Hf,lights_phong_pars_fragment:Gf,lights_physical_fragment:Wf,lights_physical_pars_fragment:Vf,lights_fragment_begin:jf,lights_fragment_maps:Zf,lights_fragment_end:Xf,logdepthbuf_fragment:Kf,logdepthbuf_pars_fragment:qf,logdepthbuf_pars_vertex:Yf,logdepthbuf_vertex:Jf,map_fragment:$f,map_pars_fragment:Qf,map_particle_fragment:ep,map_particle_pars_fragment:tp,metalnessmap_fragment:np,metalnessmap_pars_fragment:ip,morphinstance_vertex:sp,morphcolor_vertex:rp,morphnormal_vertex:ap,morphtarget_pars_vertex:op,morphtarget_vertex:lp,normal_fragment_begin:hp,normal_fragment_maps:cp,normal_pars_fragment:dp,normal_pars_vertex:up,normal_vertex:fp,normalmap_pars_fragment:pp,clearcoat_normal_fragment_begin:mp,clearcoat_normal_fragment_maps:gp,clearcoat_pars_fragment:vp,iridescence_pars_fragment:_p,opaque_fragment:yp,packing:bp,premultiplied_alpha_fragment:xp,project_vertex:Sp,dithering_fragment:wp,dithering_pars_fragment:Mp,roughnessmap_fragment:Tp,roughnessmap_pars_fragment:kp,shadowmap_pars_fragment:Ep,shadowmap_pars_vertex:Ap,shadowmap_vertex:Rp,shadowmask_pars_fragment:Cp,skinbase_vertex:Ip,skinning_pars_vertex:zp,skinning_vertex:Pp,skinnormal_vertex:Dp,specularmap_fragment:Lp,specularmap_pars_fragment:Up,tonemapping_fragment:Np,tonemapping_pars_fragment:Fp,transmission_fragment:Op,transmission_pars_fragment:Bp,uv_pars_fragment:Hp,uv_pars_vertex:Gp,uv_vertex:Wp,worldpos_vertex:Vp,background_vert:jp,background_frag:Zp,backgroundCube_vert:Xp,backgroundCube_frag:Kp,cube_vert:qp,cube_frag:Yp,depth_vert:Jp,depth_frag:$p,distanceRGBA_vert:Qp,distanceRGBA_frag:em,equirect_vert:tm,equirect_frag:nm,linedashed_vert:im,linedashed_frag:sm,meshbasic_vert:rm,meshbasic_frag:am,meshlambert_vert:om,meshlambert_frag:lm,meshmatcap_vert:hm,meshmatcap_frag:cm,meshnormal_vert:dm,meshnormal_frag:um,meshphong_vert:fm,meshphong_frag:pm,meshphysical_vert:mm,meshphysical_frag:gm,meshtoon_vert:vm,meshtoon_frag:_m,points_vert:ym,points_frag:bm,shadow_vert:xm,shadow_frag:Sm,sprite_vert:wm,sprite_frag:Mm},le={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new Oe(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Sn={basic:{uniforms:It([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:It([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:It([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:It([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:It([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:It([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:It([le.points,le.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:It([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:It([le.common,le.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:It([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:It([le.sprite,le.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:It([le.common,le.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:It([le.lights,le.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};Sn.physical={uniforms:It([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var Nr={r:0,b:0,g:0},pi=new dn,Tm=new it;function km(e,t,n,i,s,r,a){let o=new Ke(0),l=r===!0?0:1,h,c,d=null,u=0,m=null;function y(x){let T=x.isScene===!0?x.background:null;if(T&&T.isTexture)T=(x.backgroundBlurriness>0?n:t).get(T);return T}function v(x){let T=!1,D=y(x);if(D===null)p(o,l);else if(D&&D.isColor)p(D,1),T=!0;let E=e.xr.getEnvironmentBlendMode();if(E==="additive")i.buffers.color.setClear(0,0,0,1,a);else if(E==="alpha-blend")i.buffers.color.setClear(0,0,0,0,a);if(e.autoClear||T)i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function f(x,T){let D=y(T);if(D&&(D.isCubeTexture||D.mapping===ps)){if(c===void 0)c=new Mt(new Ji(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:ci(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,I,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c);if(pi.copy(T.backgroundRotation),pi.x*=-1,pi.y*=-1,pi.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1)pi.y*=-1,pi.z*=-1;if(c.material.uniforms.envMap.value=D,c.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Tm.makeRotationFromEuler(pi)),c.material.toneMapped=qe.getTransfer(D.colorSpace)!==st,d!==D||u!==D.version||m!==e.toneMapping)c.material.needsUpdate=!0,d=D,u=D.version,m=e.toneMapping;c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)}else if(D&&D.isTexture){if(h===void 0)h=new Mt(new di(2,2),new sn({name:"BackgroundMaterial",uniforms:ci(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h);if(h.material.uniforms.t2D.value=D,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.toneMapped=qe.getTransfer(D.colorSpace)!==st,D.matrixAutoUpdate===!0)D.updateMatrix();if(h.material.uniforms.uvTransform.value.copy(D.matrix),d!==D||u!==D.version||m!==e.toneMapping)h.material.needsUpdate=!0,d=D,u=D.version,m=e.toneMapping;h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)}}function p(x,T){x.getRGB(Nr,ko(e)),i.buffers.color.setClear(Nr.r,Nr.g,Nr.b,T,a)}function k(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(h!==void 0)h.geometry.dispose(),h.material.dispose(),h=void 0}return{getClearColor:function(){return o},setClearColor:function(x,T=1){o.set(x),l=T,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:v,addToRenderList:f,dispose:k}}function Em(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(b,C,W,Z,F){let Y=!1,V=d(Z,W,C);if(r!==V)r=V,h(r.object);if(Y=m(b,Z,W,F),Y)y(b,Z,W,F);if(F!==null)t.update(F,e.ELEMENT_ARRAY_BUFFER);if(Y||a){if(a=!1,T(b,C,W,Z),F!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(F).buffer)}}function l(){return e.createVertexArray()}function h(b){return e.bindVertexArray(b)}function c(b){return e.deleteVertexArray(b)}function d(b,C,W){let Z=W.wireframe===!0,F=i[b.id];if(F===void 0)F={},i[b.id]=F;let Y=F[C.id];if(Y===void 0)Y={},F[C.id]=Y;let V=Y[Z];if(V===void 0)V=u(l()),Y[Z]=V;return V}function u(b){let C=[],W=[],Z=[];for(let F=0;F<n;F++)C[F]=0,W[F]=0,Z[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:W,attributeDivisors:Z,object:b,attributes:{},index:null}}function m(b,C,W,Z){let F=r.attributes,Y=C.attributes,V=0,J=W.getAttributes();for(let A in J)if(J[A].location>=0){let G=F[A],re=Y[A];if(re===void 0){if(A==="instanceMatrix"&&b.instanceMatrix)re=b.instanceMatrix;if(A==="instanceColor"&&b.instanceColor)re=b.instanceColor}if(G===void 0)return!0;if(G.attribute!==re)return!0;if(re&&G.data!==re.data)return!0;V++}if(r.attributesNum!==V)return!0;if(r.index!==Z)return!0;return!1}function y(b,C,W,Z){let F={},Y=C.attributes,V=0,J=W.getAttributes();for(let A in J)if(J[A].location>=0){let G=Y[A];if(G===void 0){if(A==="instanceMatrix"&&b.instanceMatrix)G=b.instanceMatrix;if(A==="instanceColor"&&b.instanceColor)G=b.instanceColor}let re={};if(re.attribute=G,G&&G.data)re.data=G.data;F[A]=re,V++}r.attributes=F,r.attributesNum=V,r.index=Z}function v(){let b=r.newAttributes;for(let C=0,W=b.length;C<W;C++)b[C]=0}function f(b){p(b,0)}function p(b,C){let W=r.newAttributes,Z=r.enabledAttributes,F=r.attributeDivisors;if(W[b]=1,Z[b]===0)e.enableVertexAttribArray(b),Z[b]=1;if(F[b]!==C)e.vertexAttribDivisor(b,C),F[b]=C}function k(){let b=r.newAttributes,C=r.enabledAttributes;for(let W=0,Z=C.length;W<Z;W++)if(C[W]!==b[W])e.disableVertexAttribArray(W),C[W]=0}function x(b,C,W,Z,F,Y,V){if(V===!0)e.vertexAttribIPointer(b,C,W,F,Y);else e.vertexAttribPointer(b,C,W,Z,F,Y)}function T(b,C,W,Z){v();let F=Z.attributes,Y=W.getAttributes(),V=C.defaultAttributeValues;for(let J in Y){let A=Y[J];if(A.location>=0){let X=F[J];if(X===void 0){if(J==="instanceMatrix"&&b.instanceMatrix)X=b.instanceMatrix;if(J==="instanceColor"&&b.instanceColor)X=b.instanceColor}if(X!==void 0){let G=X.normalized,re=X.itemSize,he=t.get(X);if(he===void 0)continue;let{buffer:We,type:ge,bytesPerElement:B}=he,te=ge===e.INT||ge===e.UNSIGNED_INT||X.gpuType===Ua;if(X.isInterleavedBufferAttribute){let ee=X.data,pe=ee.stride,Ce=X.offset;if(ee.isInstancedInterleavedBuffer){for(let Pe=0;Pe<A.locationSize;Pe++)p(A.location+Pe,ee.meshPerAttribute);if(b.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0)Z._maxInstanceCount=ee.meshPerAttribute*ee.count}else for(let Pe=0;Pe<A.locationSize;Pe++)f(A.location+Pe);e.bindBuffer(e.ARRAY_BUFFER,We);for(let Pe=0;Pe<A.locationSize;Pe++)x(A.location+Pe,re/A.locationSize,ge,G,pe*B,(Ce+re/A.locationSize*Pe)*B,te)}else{if(X.isInstancedBufferAttribute){for(let ee=0;ee<A.locationSize;ee++)p(A.location+ee,X.meshPerAttribute);if(b.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0)Z._maxInstanceCount=X.meshPerAttribute*X.count}else for(let ee=0;ee<A.locationSize;ee++)f(A.location+ee);e.bindBuffer(e.ARRAY_BUFFER,We);for(let ee=0;ee<A.locationSize;ee++)x(A.location+ee,re/A.locationSize,ge,G,re*B,re/A.locationSize*ee*B,te)}}else if(V!==void 0){let G=V[J];if(G!==void 0)switch(G.length){case 2:e.vertexAttrib2fv(A.location,G);break;case 3:e.vertexAttrib3fv(A.location,G);break;case 4:e.vertexAttrib4fv(A.location,G);break;default:e.vertexAttrib1fv(A.location,G)}}}}k()}function D(){H();for(let b in i){let C=i[b];for(let W in C){let Z=C[W];for(let F in Z)c(Z[F].object),delete Z[F];delete C[W]}delete i[b]}}function E(b){if(i[b.id]===void 0)return;let C=i[b.id];for(let W in C){let Z=C[W];for(let F in Z)c(Z[F].object),delete Z[F];delete C[W]}delete i[b.id]}function I(b){for(let C in i){let W=i[C];if(W[b.id]===void 0)continue;let Z=W[b.id];for(let F in Z)c(Z[F].object),delete Z[F];delete W[b.id]}}function H(){if(S(),a=!0,r===s)return;r=s,h(r.object)}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:H,resetDefaultState:S,dispose:D,releaseStatesOfGeometry:E,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:f,disableUnusedAttributes:k}}function Am(e,t,n){let i;function s(h){i=h}function r(h,c){e.drawArrays(i,h,c),n.update(c,i,1)}function a(h,c,d){if(d===0)return;e.drawArraysInstanced(i,h,c,d),n.update(c,i,d)}function o(h,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,d);let m=0;for(let y=0;y<d;y++)m+=c[y];n.update(m,i,1)}function l(h,c,d,u){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let y=0;y<h.length;y++)a(h[y],c[y],u[y]);else{m.multiDrawArraysInstancedWEBGL(i,h,0,c,0,u,0,d);let y=0;for(let v=0;v<d;v++)y+=c[v]*u[v];n.update(y,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Rm(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){if(I!==Yt&&i.convert(I)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(I){let H=I===_s&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(I!==qn&&i.convert(I)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==xn&&!H)return!1;return!0}function l(I){if(I==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";I="mediump"}if(I==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let h=n.precision!==void 0?n.precision:"highp",c=l(h);if(c!==h)console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c;let d=n.logarithmicDepthBuffer===!0,u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),k=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),x=e.getParameter(e.MAX_VARYING_VECTORS),T=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),D=y>0,E=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:y,maxTextureSize:v,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:k,maxVaryings:x,maxFragmentUniforms:T,vertexTextures:D,maxSamples:E}}function Cm(e){let t=this,n=null,i=0,s=!1,r=!1,a=new cn,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||i!==0||s;return s=u,i=d.length,m},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=c(d,u,0)},this.setState=function(d,u,m){let{clippingPlanes:y,clipIntersection:v,clipShadows:f}=d,p=e.get(d);if(!s||y===null||y.length===0||r&&!f)if(r)c(null);else h();else{let k=r?0:i,x=k*4,T=p.clippingState||null;l.value=T,T=c(y,u,x,m);for(let D=0;D!==x;++D)T[D]=n[D];p.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=k}};function h(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function c(d,u,m,y){let v=d!==null?d.length:0,f=null;if(v!==0){if(f=l.value,y!==!0||f===null){let p=m+v*4,k=u.matrixWorldInverse;if(o.getNormalMatrix(k),f===null||f.length<p)f=new Float32Array(p);for(let x=0,T=m;x!==v;++x,T+=4)a.copy(d[x]).applyMatrix4(k,o),a.normal.toArray(f,T),f[T+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,f}}function Im(e){let t=new WeakMap;function n(a,o){if(o===Wi)a.mapping=Gi;else if(o===vr)a.mapping=oi;return a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Wi||o===vr)if(t.has(a)){let l=t.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new Ao(l.height);return h.fromEquirectangularTexture(e,a),t.set(a,h),a.addEventListener("dispose",s),n(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);if(l!==void 0)t.delete(o),l.dispose()}function r(){t=new WeakMap}return{get:i,dispose:r}}var es=4,rc=[0.125,0.215,0.35,0.446,0.526,0.582],vi=20,Zo=new Ho,ac=new Ke,Xo=null,Ko=0,qo=0,Yo=!1,gi=(1+Math.sqrt(5))/2,Qi=1/gi,oc=[new L(-gi,Qi,0),new L(gi,Qi,0),new L(-Qi,0,gi),new L(Qi,0,gi),new L(0,gi,-Qi),new L(0,gi,Qi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],zm=new L;class Ds{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=zm}=s;Xo=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let o=this._allocateTargets();if(o.depthBuffer=!0,this._sceneToCubeUV(e,n,i,o,a),t>0)this._blur(o,0,0,t);return this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=cc(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=hc(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xo,Ko,qo),this._renderer.xr.enabled=Yo,e.scissorTest=!1,Fr(e,0,0,e.width,e.height)}_fromTexture(e,t){if(e.mapping===Gi||e.mapping===oi)this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);Xo=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:_s,format:Yt,colorSpace:xs,depthBuffer:!1},i=lc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=lc(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Pm(s)),this._blurMaterial=Dm(s,e,t)}return i}_compileMaterial(e){let t=new Mt(this._lodPlanes[0],e);this._renderer.compile(t,Zo)}_sceneToCubeUV(e,t,n,i,s){let o=new Ft(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,{autoClear:d,toneMapping:u}=c;if(c.getClearColor(ac),c.toneMapping=un,c.autoClear=!1,c.state.buffers.depth.getReversed())c.setRenderTarget(i),c.clearDepth(),c.setRenderTarget(null);let y=new Yi({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1}),v=new Mt(new Ji,y),f=!1,p=e.background;if(p){if(p.isColor)y.color.copy(p),e.background=null,f=!0}else y.color.copy(ac),f=!0;for(let k=0;k<6;k++){let x=k%3;if(x===0)o.up.set(0,l[k],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x+h[k],s.y,s.z);else if(x===1)o.up.set(0,0,l[k]),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y+h[k],s.z);else o.up.set(0,l[k],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y,s.z+h[k]);let T=this._cubeSize;if(Fr(i,x*T,k>2?T:0,T,T),c.setRenderTarget(i),f)c.render(v,o);c.render(e,o)}v.geometry.dispose(),v.material.dispose(),c.toneMapping=u,c.autoClear=d,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Gi||e.mapping===oi;if(i){if(this._cubemapMaterial===null)this._cubemapMaterial=cc();this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=hc();let s=i?this._cubemapMaterial:this._equirectMaterial,r=new Mt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let o=this._cubeSize;Fr(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(r,Zo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=oc[(i-s-1)%oc.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,r,a){let o=this._renderer,l=this._blurMaterial;if(r!=="latitudinal"&&r!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let h=3,c=new Mt(this._lodPlanes[i],l),d=l.uniforms,u=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*vi-1),y=s/m,v=isFinite(s)?1+Math.floor(h*y):vi;if(v>vi)console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${vi}`);let f=[],p=0;for(let E=0;E<vi;++E){let I=E/y,H=Math.exp(-I*I/2);if(f.push(H),E===0)p+=H;else if(E<v)p+=2*H}for(let E=0;E<f.length;E++)f[E]=f[E]/p;if(d.envMap.value=e.texture,d.samples.value=v,d.weights.value=f,d.latitudinal.value=r==="latitudinal",a)d.poleAxis.value=a;let{_lodMax:k}=this;d.dTheta.value=m,d.mipInt.value=k-n;let x=this._sizeLods[i],T=3*x*(i>k-es?i-k+es:0),D=4*(this._cubeSize-x);Fr(t,T,D,3*x,2*x),o.setRenderTarget(t),o.render(c,Zo)}}function Pm(e){let t=[],n=[],i=[],s=e,r=e-es+1+rc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);n.push(o);let l=1/o;if(a>e-es)l=rc[a-e+es-1];else if(a===0)l=0;i.push(l);let h=1/(o-2),c=-h,d=1+h,u=[c,c,d,c,d,d,c,c,d,d,c,d],m=6,y=6,v=3,f=2,p=1,k=new Float32Array(v*y*m),x=new Float32Array(f*y*m),T=new Float32Array(p*y*m);for(let E=0;E<m;E++){let I=E%3*2/3-1,H=E>2?0:-1,S=[I,H,0,I+0.6666666666666666,H,0,I+0.6666666666666666,H+1,0,I,H,0,I+0.6666666666666666,H+1,0,I,H+1,0];k.set(S,v*y*E),x.set(u,f*y*E);let b=[E,E,E,E,E,E];T.set(b,p*y*E)}let D=new Jt;if(D.setAttribute("position",new mt(k,v)),D.setAttribute("uv",new mt(x,f)),D.setAttribute("faceIndex",new mt(T,p)),t.push(D),s>es)s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function lc(e,t,n){let i=new zn(e,t,n);return i.texture.mapping=ps,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Fr(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function Dm(e,t,n){let i=new Float32Array(vi),s=new L(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function hc(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function cc(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Qo(){return`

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
	`}function Lm(e){let t=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,h=l===Wi||l===vr,c=l===Gi||l===oi;if(h||c){let d=t.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u){if(n===null)n=new Ds(e);return d=h?n.fromEquirectangular(o,d):n.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture}else if(d!==void 0)return d.texture;else{let m=o.image;if(h&&m&&m.height>0||c&&m&&s(m)){if(n===null)n=new Ds(e);return d=h?n.fromEquirectangular(o):n.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let l=0,h=6;for(let c=0;c<h;c++)if(o[c]!==void 0)l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=t.get(l);if(h!==void 0)t.delete(l),h.dispose()}function a(){if(t=new WeakMap,n!==null)n.dispose(),n=null}return{get:i,dispose:a}}function Um(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Oi("THREE.WebGLRenderer: "+i+" extension not supported.");return s}}}function Nm(e,t,n,i){let s={},r=new WeakMap;function a(d){let u=d.target;if(u.index!==null)t.remove(u.index);for(let y in u.attributes)t.remove(u.attributes[y]);u.removeEventListener("dispose",a),delete s[u.id];let m=r.get(u);if(m)t.remove(m),r.delete(u);if(i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0)delete u._maxInstanceCount;n.memory.geometries--}function o(d,u){if(s[u.id]===!0)return u;return u.addEventListener("dispose",a),s[u.id]=!0,n.memory.geometries++,u}function l(d){let u=d.attributes;for(let m in u)t.update(u[m],e.ARRAY_BUFFER)}function h(d){let u=[],m=d.index,y=d.attributes.position,v=0;if(m!==null){let k=m.array;v=m.version;for(let x=0,T=k.length;x<T;x+=3){let D=k[x+0],E=k[x+1],I=k[x+2];u.push(D,E,E,I,I,D)}}else if(y!==void 0){let k=y.array;v=y.version;for(let x=0,T=k.length/3-1;x<T;x+=3){let D=x+0,E=x+1,I=x+2;u.push(D,E,E,I,I,D)}}else return;let f=new((wo(u))?kr:Tr)(u,1);f.version=v;let p=r.get(d);if(p)t.remove(p);r.set(d,f)}function c(d){let u=r.get(d);if(u){let m=d.index;if(m!==null){if(u.version<m.version)h(d)}}else h(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:c}}function Fm(e,t,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,m){e.drawElements(i,m,r,u*a),n.update(m,i,1)}function h(u,m,y){if(y===0)return;e.drawElementsInstanced(i,m,r,u*a,y),n.update(m,i,y)}function c(u,m,y){if(y===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,u,0,y);let f=0;for(let p=0;p<y;p++)f+=m[p];n.update(f,i,1)}function d(u,m,y,v){if(y===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<u.length;p++)h(u[p]/a,m[p],v[p]);else{f.multiDrawElementsInstancedWEBGL(i,m,0,r,u,0,v,0,y);let p=0;for(let k=0;k<y;k++)p+=m[k]*v[k];n.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function Om(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Bm(e,t,n){let i=new WeakMap,s=new ft;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,u=i.get(o);if(u===void 0||u.count!==d){let S=function(){I.dispose(),i.delete(o),o.removeEventListener("dispose",S)};if(u!==void 0)u.texture.dispose();let m=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],k=o.morphAttributes.color||[],x=0;if(m===!0)x=1;if(y===!0)x=2;if(v===!0)x=3;let T=o.attributes.position.count*x,D=1;if(T>t.maxTextureSize)D=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize;let E=new Float32Array(T*D*4*d),I=new Mr(E,T,D,d);I.type=xn,I.needsUpdate=!0;let H=x*4;for(let b=0;b<d;b++){let C=f[b],W=p[b],Z=k[b],F=T*D*4*b;for(let Y=0;Y<C.count;Y++){let V=Y*H;if(m===!0)s.fromBufferAttribute(C,Y),E[F+V+0]=s.x,E[F+V+1]=s.y,E[F+V+2]=s.z,E[F+V+3]=0;if(y===!0)s.fromBufferAttribute(W,Y),E[F+V+4]=s.x,E[F+V+5]=s.y,E[F+V+6]=s.z,E[F+V+7]=0;if(v===!0)s.fromBufferAttribute(Z,Y),E[F+V+8]=s.x,E[F+V+9]=s.y,E[F+V+10]=s.z,E[F+V+11]=Z.itemSize===4?s.w:1}}u={count:d,texture:I,size:new Oe(T,D)},i.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let m=0;for(let v=0;v<h.length;v++)m+=h[v];let y=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",y),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function Hm(e,t,n,i){let s=new WeakMap;function r(l){let h=i.render.frame,c=l.geometry,d=t.get(l,c);if(s.get(d)!==h)t.update(d),s.set(d,h);if(l.isInstancedMesh){if(l.hasEventListener("dispose",o)===!1)l.addEventListener("dispose",o);if(s.get(l)!==h){if(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null)n.update(l.instanceColor,e.ARRAY_BUFFER);s.set(l,h)}}if(l.isSkinnedMesh){let u=l.skeleton;if(s.get(u)!==h)u.update(),s.set(u,h)}return d}function a(){s=new WeakMap}function o(l){let h=l.target;if(h.removeEventListener("dispose",o),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:r,dispose:a}}var Rc=new kt,dc=new Ir(1,1),Cc=new Mr,Ic=new ws,zc=new Ar,uc=[],fc=[],pc=new Float32Array(16),mc=new Float32Array(9),gc=new Float32Array(4);function ts(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=uc[s];if(r===void 0)r=new Float32Array(s),uc[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function _t(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function yt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Br(e,t){let n=fc[t];if(n===void 0)n=new Int32Array(t),fc[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Gm(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function Wm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(_t(n,t))return;e.uniform2fv(this.addr,t),yt(n,t)}}function Vm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(_t(n,t))return;e.uniform3fv(this.addr,t),yt(n,t)}}function jm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(_t(n,t))return;e.uniform4fv(this.addr,t),yt(n,t)}}function Zm(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(_t(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),yt(n,t)}else{if(_t(n,i))return;gc.set(i),e.uniformMatrix2fv(this.addr,!1,gc),yt(n,i)}}function Xm(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(_t(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),yt(n,t)}else{if(_t(n,i))return;mc.set(i),e.uniformMatrix3fv(this.addr,!1,mc),yt(n,i)}}function Km(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(_t(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),yt(n,t)}else{if(_t(n,i))return;pc.set(i),e.uniformMatrix4fv(this.addr,!1,pc),yt(n,i)}}function qm(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function Ym(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(_t(n,t))return;e.uniform2iv(this.addr,t),yt(n,t)}}function Jm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(_t(n,t))return;e.uniform3iv(this.addr,t),yt(n,t)}}function $m(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(_t(n,t))return;e.uniform4iv(this.addr,t),yt(n,t)}}function Qm(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function eg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(_t(n,t))return;e.uniform2uiv(this.addr,t),yt(n,t)}}function tg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(_t(n,t))return;e.uniform3uiv(this.addr,t),yt(n,t)}}function ng(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(_t(n,t))return;e.uniform4uiv(this.addr,t),yt(n,t)}}function ig(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)dc.compareFunction=_o,r=dc;else r=Rc;n.setTexture2D(t||r,s)}function sg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Ic,s)}function rg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTextureCube(t||zc,s)}function ag(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||Cc,s)}function og(e){switch(e){case 5126:return Gm;case 35664:return Wm;case 35665:return Vm;case 35666:return jm;case 35674:return Zm;case 35675:return Xm;case 35676:return Km;case 5124:case 35670:return qm;case 35667:case 35671:return Ym;case 35668:case 35672:return Jm;case 35669:case 35673:return $m;case 5125:return Qm;case 36294:return eg;case 36295:return tg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return ag}}function lg(e,t){e.uniform1fv(this.addr,t)}function hg(e,t){let n=ts(t,this.size,2);e.uniform2fv(this.addr,n)}function cg(e,t){let n=ts(t,this.size,3);e.uniform3fv(this.addr,n)}function dg(e,t){let n=ts(t,this.size,4);e.uniform4fv(this.addr,n)}function ug(e,t){let n=ts(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function fg(e,t){let n=ts(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function pg(e,t){let n=ts(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function mg(e,t){e.uniform1iv(this.addr,t)}function gg(e,t){e.uniform2iv(this.addr,t)}function vg(e,t){e.uniform3iv(this.addr,t)}function _g(e,t){e.uniform4iv(this.addr,t)}function yg(e,t){e.uniform1uiv(this.addr,t)}function bg(e,t){e.uniform2uiv(this.addr,t)}function xg(e,t){e.uniform3uiv(this.addr,t)}function Sg(e,t){e.uniform4uiv(this.addr,t)}function wg(e,t,n){let i=this.cache,s=t.length,r=Br(n,s);if(!_t(i,r))e.uniform1iv(this.addr,r),yt(i,r);for(let a=0;a!==s;++a)n.setTexture2D(t[a]||Rc,r[a])}function Mg(e,t,n){let i=this.cache,s=t.length,r=Br(n,s);if(!_t(i,r))e.uniform1iv(this.addr,r),yt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Ic,r[a])}function Tg(e,t,n){let i=this.cache,s=t.length,r=Br(n,s);if(!_t(i,r))e.uniform1iv(this.addr,r),yt(i,r);for(let a=0;a!==s;++a)n.setTextureCube(t[a]||zc,r[a])}function kg(e,t,n){let i=this.cache,s=t.length,r=Br(n,s);if(!_t(i,r))e.uniform1iv(this.addr,r),yt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||Cc,r[a])}function Eg(e){switch(e){case 5126:return lg;case 35664:return hg;case 35665:return cg;case 35666:return dg;case 35674:return ug;case 35675:return fg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return vg;case 35669:case 35673:return _g;case 5125:return yg;case 36294:return bg;case 36295:return xg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Mg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return kg}}class Pc{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=og(t.type)}}class Dc{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Eg(t.type)}}class Lc{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var Jo=/(\w+)(\])?(\[|\.)?/g;function vc(e,t){e.seq.push(t),e.map[t.id]=t}function Ag(e,t,n){let i=e.name,s=i.length;Jo.lastIndex=0;while(!0){let r=Jo.exec(i),a=Jo.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l)o=o|0;if(h===void 0||h==="["&&a+2===s){vc(n,h===void 0?new Pc(o,e,t):new Dc(o,e,t));break}else{let d=n.map[o];if(d===void 0)d=new Lc(o),vc(n,d);n=d}}}class Ps{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);Ag(s,r,this)}}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function _c(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Rg=37297,Cg=0;function Ig(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var yc=new He;function zg(e){qe._getMatrix(yc,qe.workingColorSpace,e);let t=`mat3( ${yc.elements.map((n)=>n.toFixed(4))} )`;switch(qe.getTransfer(e)){case vo:return[t,"LinearTransferOETF"];case st:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function bc(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+Ig(e.getShaderSource(t),o)}else return r}function Pg(e,t){let n=zg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function Dg(e,t){let n;switch(t){case Th:n="Linear";break;case kh:n="Reinhard";break;case Eh:n="Cineon";break;case Ah:n="ACESFilmic";break;case Ch:n="AgX";break;case Ih:n="Neutral";break;case Rh:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Or=new L;function Lg(){qe.getLuminanceCoefficients(Or);let e=Or.x.toFixed(4),t=Or.y.toFixed(4),n=Or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Ug(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zs).join(`
`)}function Ng(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function Fg(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function zs(e){return e!==""}function xc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Sc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Og=/^[ \t]*#include +<([\w\d./]+)>/gm;function $o(e){return e.replace(Og,Hg)}var Bg=new Map;function Hg(e,t){let n=Ve[t];if(n===void 0){let i=Bg.get(t);if(i!==void 0)n=Ve[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw Error("Can not resolve #include <"+t+">")}return $o(n)}var Gg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wc(e){return e.replace(Gg,Wg)}function Wg(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mc(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}function Vg(e){let t="SHADOWMAP_TYPE_BASIC";if(e.shadowMapType===Ra)t="SHADOWMAP_TYPE_PCF";else if(e.shadowMapType===sh)t="SHADOWMAP_TYPE_PCF_SOFT";else if(e.shadowMapType===yn)t="SHADOWMAP_TYPE_VSM";return t}function jg(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Gi:case oi:t="ENVMAP_TYPE_CUBE";break;case ps:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Zg(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case oi:t="ENVMAP_MODE_REFRACTION";break}return t}function Xg(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Sh:t="ENVMAP_BLENDING_MULTIPLY";break;case wh:t="ENVMAP_BLENDING_MIX";break;case Mh:t="ENVMAP_BLENDING_ADD";break}return t}function Kg(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function qg(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=Vg(n),h=jg(n),c=Zg(n),d=Xg(n),u=Kg(n),m=Ug(n),y=Ng(r),v=s.createProgram(),f,p,k=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(zs).join(`
`),f.length>0)f+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(zs).join(`
`),p.length>0)p+=`
`}else f=[Mc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(zs).join(`
`),p=[Mc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==un?"#define TONE_MAPPING":"",n.toneMapping!==un?Ve.tonemapping_pars_fragment:"",n.toneMapping!==un?Dg("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,Pg("linearToOutputTexel",n.outputColorSpace),Lg(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(zs).join(`
`);if(a=$o(a),a=xc(a,n),a=Sc(a,n),o=$o(o),o=xc(o,n),o=Sc(o,n),a=wc(a),o=wc(o),n.isRawShaderMaterial!==!0)k=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,p=["#define varying in",n.glslVersion===yo?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===yo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let x=k+f+a,T=k+p+o,D=_c(s,s.VERTEX_SHADER,x),E=_c(s,s.FRAGMENT_SHADER,T);if(s.attachShader(v,D),s.attachShader(v,E),n.index0AttributeName!==void 0)s.bindAttribLocation(v,0,n.index0AttributeName);else if(n.morphTargets===!0)s.bindAttribLocation(v,0,"position");s.linkProgram(v);function I(C){if(e.debug.checkShaderErrors){let W=s.getProgramInfoLog(v)||"",Z=s.getShaderInfoLog(D)||"",F=s.getShaderInfoLog(E)||"",Y=W.trim(),V=Z.trim(),J=F.trim(),A=!0,X=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(A=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,v,D,E);else{let G=bc(s,D,"vertex"),re=bc(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+Y+`
`+G+`
`+re)}else if(Y!=="")console.warn("THREE.WebGLProgram: Program Info Log:",Y);else if(V===""||J==="")X=!1;if(X)C.diagnostics={runnable:A,programLog:Y,vertexShader:{log:V,prefix:f},fragmentShader:{log:J,prefix:p}}}s.deleteShader(D),s.deleteShader(E),H=new Ps(s,v),S=Fg(s,v)}let H;this.getUniforms=function(){if(H===void 0)I(this);return H};let S;this.getAttributes=function(){if(S===void 0)I(this);return S};let b=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(b===!1)b=s.getProgramParameter(v,Rg);return b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Cg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=E,this}var Yg=0;class Uc{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let{vertexShader:t,fragmentShader:n}=e,i=this._getShaderStage(t),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);if(r.has(i)===!1)r.add(i),i.usedTimes++;if(r.has(s)===!1)r.add(s),s.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Nc(e),t.set(e,n);return n}}class Nc{constructor(e){this.id=Yg++,this.code=e,this.usedTimes=0}}function Jg(e,t,n,i,s,r,a){let o=new Ts,l=new Uc,h=new Set,c=[],{logarithmicDepthBuffer:d,vertexTextures:u,precision:m}=s,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){if(h.add(S),S===0)return"uv";return`uv${S}`}function f(S,b,C,W,Z){let F=W.fog,Y=Z.geometry,V=S.isMeshStandardMaterial?W.environment:null,J=(S.isMeshStandardMaterial?n:t).get(S.envMap||V),A=!!J&&J.mapping===ps?J.image.height:null,X=y[S.type];if(S.precision!==null){if(m=s.getMaxPrecision(S.precision),m!==S.precision)console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead.")}let G=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,re=G!==void 0?G.length:0,he=0;if(Y.morphAttributes.position!==void 0)he=1;if(Y.morphAttributes.normal!==void 0)he=2;if(Y.morphAttributes.color!==void 0)he=3;let We,ge,B,te;if(X){let $e=Sn[X];We=$e.vertexShader,ge=$e.fragmentShader}else We=S.vertexShader,ge=S.fragmentShader,l.update(S),B=l.getVertexShaderID(S),te=l.getFragmentShaderID(S);let ee=e.getRenderTarget(),pe=e.state.buffers.depth.getReversed(),Ce=Z.isInstancedMesh===!0,Pe=Z.isBatchedMesh===!0,Be=!!S.map,M=!!S.matcap,Ge=!!J,De=!!S.aoMap,Le=!!S.lightMap,me=!!S.bumpMap,lt=!!S.normalMap,Ee=!!S.displacementMap,Ie=!!S.emissiveMap,Tt=!!S.metalnessMap,St=!!S.roughnessMap,pt=S.anisotropy>0,w=S.clearcoat>0,g=S.dispersion>0,U=S.iridescence>0,K=S.sheen>0,Q=S.transmission>0,j=pt&&!!S.anisotropyMap,_e=w&&!!S.clearcoatMap,ae=w&&!!S.clearcoatNormalMap,Me=w&&!!S.clearcoatRoughnessMap,Ue=U&&!!S.iridescenceMap,se=U&&!!S.iridescenceThicknessMap,ue=K&&!!S.sheenColorMap,Te=K&&!!S.sheenRoughnessMap,ke=!!S.specularMap,fe=!!S.specularColorMap,je=!!S.specularIntensityMap,R=Q&&!!S.transmissionMap,ce=Q&&!!S.thicknessMap,oe=!!S.gradientMap,ye=!!S.alphaMap,ne=S.alphaTest>0,q=!!S.alphaHash,we=!!S.extensions,Fe=un;if(S.toneMapped){if(ee===null||ee.isXRRenderTarget===!0)Fe=e.toneMapping}let tt={shaderID:X,shaderType:S.type,shaderName:S.name,vertexShader:We,fragmentShader:ge,defines:S.defines,customVertexShaderID:B,customFragmentShaderID:te,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:Pe,batchingColor:Pe&&Z._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&Z.instanceColor!==null,instancingMorph:Ce&&Z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:xs,alphaToCoverage:!!S.alphaToCoverage,map:Be,matcap:M,envMap:Ge,envMapMode:Ge&&J.mapping,envMapCubeUVHeight:A,aoMap:De,lightMap:Le,bumpMap:me,normalMap:lt,displacementMap:u&&Ee,emissiveMap:Ie,normalMapObjectSpace:lt&&S.normalMapType===jh,normalMapTangentSpace:lt&&S.normalMapType===Vh,metalnessMap:Tt,roughnessMap:St,anisotropy:pt,anisotropyMap:j,clearcoat:w,clearcoatMap:_e,clearcoatNormalMap:ae,clearcoatRoughnessMap:Me,dispersion:g,iridescence:U,iridescenceMap:Ue,iridescenceThicknessMap:se,sheen:K,sheenColorMap:ue,sheenRoughnessMap:Te,specularMap:ke,specularColorMap:fe,specularIntensityMap:je,transmission:Q,transmissionMap:R,thicknessMap:ce,gradientMap:oe,opaque:S.transparent===!1&&S.blending===us&&S.alphaToCoverage===!1,alphaMap:ye,alphaTest:ne,alphaHash:q,combine:S.combine,mapUv:Be&&v(S.map.channel),aoMapUv:De&&v(S.aoMap.channel),lightMapUv:Le&&v(S.lightMap.channel),bumpMapUv:me&&v(S.bumpMap.channel),normalMapUv:lt&&v(S.normalMap.channel),displacementMapUv:Ee&&v(S.displacementMap.channel),emissiveMapUv:Ie&&v(S.emissiveMap.channel),metalnessMapUv:Tt&&v(S.metalnessMap.channel),roughnessMapUv:St&&v(S.roughnessMap.channel),anisotropyMapUv:j&&v(S.anisotropyMap.channel),clearcoatMapUv:_e&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:ae&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:se&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Te&&v(S.sheenRoughnessMap.channel),specularMapUv:ke&&v(S.specularMap.channel),specularColorMapUv:fe&&v(S.specularColorMap.channel),specularIntensityMapUv:je&&v(S.specularIntensityMap.channel),transmissionMapUv:R&&v(S.transmissionMap.channel),thicknessMapUv:ce&&v(S.thicknessMap.channel),alphaMapUv:ye&&v(S.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(lt||pt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!Y.attributes.uv&&(Be||ye),fog:!!F,useFog:S.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pe,skinning:Z.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:he,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:Fe,decodeVideoTexture:Be&&S.map.isVideoTexture===!0&&qe.getTransfer(S.map.colorSpace)===st,decodeVideoTextureEmissive:Ie&&S.emissiveMap.isVideoTexture===!0&&qe.getTransfer(S.emissiveMap.colorSpace)===st,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Bt,flipSided:S.side===qt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:we&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&S.extensions.multiDraw===!0||Pe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return tt.vertexUv1s=h.has(1),tt.vertexUv2s=h.has(2),tt.vertexUv3s=h.has(3),h.clear(),tt}function p(S){let b=[];if(S.shaderID)b.push(S.shaderID);else b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID);if(S.defines!==void 0)for(let C in S.defines)b.push(C),b.push(S.defines[C]);if(S.isRawShaderMaterial===!1)k(b,S),x(b,S),b.push(e.outputColorSpace);return b.push(S.customProgramCacheKey),b.join()}function k(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function x(S,b){if(o.disableAll(),b.supportsVertexTextures)o.enable(0);if(b.instancing)o.enable(1);if(b.instancingColor)o.enable(2);if(b.instancingMorph)o.enable(3);if(b.matcap)o.enable(4);if(b.envMap)o.enable(5);if(b.normalMapObjectSpace)o.enable(6);if(b.normalMapTangentSpace)o.enable(7);if(b.clearcoat)o.enable(8);if(b.iridescence)o.enable(9);if(b.alphaTest)o.enable(10);if(b.vertexColors)o.enable(11);if(b.vertexAlphas)o.enable(12);if(b.vertexUv1s)o.enable(13);if(b.vertexUv2s)o.enable(14);if(b.vertexUv3s)o.enable(15);if(b.vertexTangents)o.enable(16);if(b.anisotropy)o.enable(17);if(b.alphaHash)o.enable(18);if(b.batching)o.enable(19);if(b.dispersion)o.enable(20);if(b.batchingColor)o.enable(21);if(b.gradientMap)o.enable(22);if(S.push(o.mask),o.disableAll(),b.fog)o.enable(0);if(b.useFog)o.enable(1);if(b.flatShading)o.enable(2);if(b.logarithmicDepthBuffer)o.enable(3);if(b.reversedDepthBuffer)o.enable(4);if(b.skinning)o.enable(5);if(b.morphTargets)o.enable(6);if(b.morphNormals)o.enable(7);if(b.morphColors)o.enable(8);if(b.premultipliedAlpha)o.enable(9);if(b.shadowMapEnabled)o.enable(10);if(b.doubleSided)o.enable(11);if(b.flipSided)o.enable(12);if(b.useDepthPacking)o.enable(13);if(b.dithering)o.enable(14);if(b.transmission)o.enable(15);if(b.sheen)o.enable(16);if(b.opaque)o.enable(17);if(b.pointsUvs)o.enable(18);if(b.decodeVideoTexture)o.enable(19);if(b.decodeVideoTextureEmissive)o.enable(20);if(b.alphaToCoverage)o.enable(21);S.push(o.mask)}function T(S){let b=y[S.type],C;if(b){let W=Sn[b];C=nc.clone(W.uniforms)}else C=S.uniforms;return C}function D(S,b){let C;for(let W=0,Z=c.length;W<Z;W++){let F=c[W];if(F.cacheKey===b){C=F,++C.usedTimes;break}}if(C===void 0)C=new qg(e,b,S,r),c.push(C);return C}function E(S){if(--S.usedTimes===0){let b=c.indexOf(S);c[b]=c[c.length-1],c.pop(),S.destroy()}}function I(S){l.remove(S)}function H(){l.dispose()}return{getParameters:f,getProgramCacheKey:p,getUniforms:T,acquireProgram:D,releaseProgram:E,releaseShaderCache:I,programs:c,dispose:H}}function $g(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Qg(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Tc(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function kc(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(d,u,m,y,v,f){let p=e[t];if(p===void 0)p={id:d.id,object:d,geometry:u,material:m,groupOrder:y,renderOrder:d.renderOrder,z:v,group:f},e[t]=p;else p.id=d.id,p.object=d,p.geometry=u,p.material=m,p.groupOrder=y,p.renderOrder=d.renderOrder,p.z=v,p.group=f;return t++,p}function o(d,u,m,y,v,f){let p=a(d,u,m,y,v,f);if(m.transmission>0)i.push(p);else if(m.transparent===!0)s.push(p);else n.push(p)}function l(d,u,m,y,v,f){let p=a(d,u,m,y,v,f);if(m.transmission>0)i.unshift(p);else if(m.transparent===!0)s.unshift(p);else n.unshift(p)}function h(d,u){if(n.length>1)n.sort(d||Qg);if(i.length>1)i.sort(u||Tc);if(s.length>1)s.sort(u||Tc)}function c(){for(let d=t,u=e.length;d<u;d++){let m=e[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:c,sort:h}}function ev(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new kc,e.set(i,[a]);else if(s>=r.length)a=new kc,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function tv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new L,color:new Ke};break;case"SpotLight":n={position:new L,direction:new L,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new L,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":n={direction:new L,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":n={color:new Ke,position:new L,halfWidth:new L,halfHeight:new L};break}return e[t.id]=n,n}}}function nv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var iv=0;function sv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function rv(e){let t=new tv,n=nv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new L);let s=new L,r=new it,a=new it;function o(h){let c=0,d=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let m=0,y=0,v=0,f=0,p=0,k=0,x=0,T=0,D=0,E=0,I=0;h.sort(sv);for(let S=0,b=h.length;S<b;S++){let C=h[S],{color:W,intensity:Z,distance:F}=C,Y=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)c+=W.r*Z,d+=W.g*Z,u+=W.b*Z;else if(C.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(C.sh.coefficients[V],Z);I++}else if(C.isDirectionalLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let J=C.shadow,A=n.get(C);A.shadowIntensity=J.intensity,A.shadowBias=J.bias,A.shadowNormalBias=J.normalBias,A.shadowRadius=J.radius,A.shadowMapSize=J.mapSize,i.directionalShadow[m]=A,i.directionalShadowMap[m]=Y,i.directionalShadowMatrix[m]=C.shadow.matrix,k++}i.directional[m]=V,m++}else if(C.isSpotLight){let V=t.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(W).multiplyScalar(Z),V.distance=F,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,i.spot[v]=V;let J=C.shadow;if(C.map){if(i.spotLightMap[D]=C.map,D++,J.updateMatrices(C),C.castShadow)E++}if(i.spotLightMatrix[v]=J.matrix,C.castShadow){let A=n.get(C);A.shadowIntensity=J.intensity,A.shadowBias=J.bias,A.shadowNormalBias=J.normalBias,A.shadowRadius=J.radius,A.shadowMapSize=J.mapSize,i.spotShadow[v]=A,i.spotShadowMap[v]=Y,T++}v++}else if(C.isRectAreaLight){let V=t.get(C);V.color.copy(W).multiplyScalar(Z),V.halfWidth.set(C.width*0.5,0,0),V.halfHeight.set(0,C.height*0.5,0),i.rectArea[f]=V,f++}else if(C.isPointLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let J=C.shadow,A=n.get(C);A.shadowIntensity=J.intensity,A.shadowBias=J.bias,A.shadowNormalBias=J.normalBias,A.shadowRadius=J.radius,A.shadowMapSize=J.mapSize,A.shadowCameraNear=J.camera.near,A.shadowCameraFar=J.camera.far,i.pointShadow[y]=A,i.pointShadowMap[y]=Y,i.pointShadowMatrix[y]=C.shadow.matrix,x++}i.point[y]=V,y++}else if(C.isHemisphereLight){let V=t.get(C);V.skyColor.copy(C.color).multiplyScalar(Z),V.groundColor.copy(C.groundColor).multiplyScalar(Z),i.hemi[p]=V,p++}}if(f>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=le.LTC_FLOAT_1,i.rectAreaLTC2=le.LTC_FLOAT_2;else i.rectAreaLTC1=le.LTC_HALF_1,i.rectAreaLTC2=le.LTC_HALF_2;i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=u;let H=i.hash;if(H.directionalLength!==m||H.pointLength!==y||H.spotLength!==v||H.rectAreaLength!==f||H.hemiLength!==p||H.numDirectionalShadows!==k||H.numPointShadows!==x||H.numSpotShadows!==T||H.numSpotMaps!==D||H.numLightProbes!==I)i.directional.length=m,i.spot.length=v,i.rectArea.length=f,i.point.length=y,i.hemi.length=p,i.directionalShadow.length=k,i.directionalShadowMap.length=k,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=k,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=T+D-E,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=I,H.directionalLength=m,H.pointLength=y,H.spotLength=v,H.rectAreaLength=f,H.hemiLength=p,H.numDirectionalShadows=k,H.numPointShadows=x,H.numSpotShadows=T,H.numSpotMaps=D,H.numLightProbes=I,i.version=iv++}function l(h,c){let d=0,u=0,m=0,y=0,v=0,f=c.matrixWorldInverse;for(let p=0,k=h.length;p<k;p++){let x=h[p];if(x.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),d++}else if(x.isSpotLight){let T=i.spot[m];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),m++}else if(x.isRectAreaLight){let T=i.rectArea[y];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(f),a.identity(),r.copy(x.matrixWorld),r.premultiply(f),a.extractRotation(r),T.halfWidth.set(x.width*0.5,0,0),T.halfHeight.set(0,x.height*0.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(x.isPointLight){let T=i.point[u];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(f),u++}else if(x.isHemisphereLight){let T=i.hemi[v];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(f),v++}}}return{setup:o,setupView:l,state:i}}function Ec(e){let t=new rv(e),n=[],i=[];function s(c){h.camera=c,n.length=0,i.length=0}function r(c){n.push(c)}function a(c){i.push(c)}function o(){t.setup(n)}function l(c){t.setupView(n,c)}let h={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function av(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new Ec(e),t.set(s,[o]);else if(r>=a.length)o=new Ec(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lv=`uniform sampler2D shadow_pass;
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
}`;function hv(e,t,n){let i=new Cr,s=new Oe,r=new Oe,a=new ft,o=new Ro({depthPacking:Wh}),l=new Co,h={},c=n.maxTextureSize,d={[ai]:qt,[qt]:ai,[Bt]:Bt},u=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:ov,fragmentShader:lv}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let y=new Jt;y.setAttribute("position",new mt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let v=new Mt(y,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ra;let p=this.type;this.render=function(E,I,H){if(f.enabled===!1)return;if(f.autoUpdate===!1&&f.needsUpdate===!1)return;if(E.length===0)return;let S=e.getRenderTarget(),b=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),W=e.state;if(W.setBlending(Kn),W.buffers.depth.getReversed()===!0)W.buffers.color.setClear(0,0,0,0);else W.buffers.color.setClear(1,1,1,1);W.buffers.depth.setTest(!0),W.setScissorTest(!1);let Z=p!==yn&&this.type===yn,F=p===yn&&this.type!==yn;for(let Y=0,V=E.length;Y<V;Y++){let J=E[Y],A=J.shadow;if(A===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);let X=A.getFrameExtents();if(s.multiply(X),r.copy(A.mapSize),s.x>c||s.y>c){if(s.x>c)r.x=Math.floor(c/X.x),s.x=r.x*X.x,A.mapSize.x=r.x;if(s.y>c)r.y=Math.floor(c/X.y),s.y=r.y*X.y,A.mapSize.y=r.y}if(A.map===null||Z===!0||F===!0){let re=this.type!==yn?{minFilter:Vi,magFilter:Vi}:{};if(A.map!==null)A.map.dispose();A.map=new zn(s.x,s.y,re),A.map.texture.name=J.name+".shadowMap",A.camera.updateProjectionMatrix()}e.setRenderTarget(A.map),e.clear();let G=A.getViewportCount();for(let re=0;re<G;re++){let he=A.getViewport(re);a.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),W.viewport(a),A.updateMatrices(J,re),i=A.getFrustum(),T(I,H,A.camera,J,this.type)}if(A.isPointLightShadow!==!0&&this.type===yn)k(A,H);A.needsUpdate=!1}p=this.type,f.needsUpdate=!1,e.setRenderTarget(S,b,C)};function k(E,I){let H=t.update(v);if(u.defines.VSM_SAMPLES!==E.blurSamples)u.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0;if(E.mapPass===null)E.mapPass=new zn(s.x,s.y);u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(I,null,H,u,v,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(I,null,H,m,v,null)}function x(E,I,H,S){let b=null,C=H.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)b=C;else if(b=H.isPointLight===!0?l:o,e.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let W=b.uuid,Z=I.uuid,F=h[W];if(F===void 0)F={},h[W]=F;let Y=F[Z];if(Y===void 0)Y=b.clone(),F[Z]=Y,I.addEventListener("dispose",D);b=Y}if(b.visible=I.visible,b.wireframe=I.wireframe,S===yn)b.side=I.shadowSide!==null?I.shadowSide:I.side;else b.side=I.shadowSide!==null?I.shadowSide:d[I.side];if(b.alphaMap=I.alphaMap,b.alphaTest=I.alphaToCoverage===!0?0.5:I.alphaTest,b.map=I.map,b.clipShadows=I.clipShadows,b.clippingPlanes=I.clippingPlanes,b.clipIntersection=I.clipIntersection,b.displacementMap=I.displacementMap,b.displacementScale=I.displacementScale,b.displacementBias=I.displacementBias,b.wireframeLinewidth=I.wireframeLinewidth,b.linewidth=I.linewidth,H.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let W=e.properties.get(b);W.light=H}return b}function T(E,I,H,S,b){if(E.visible===!1)return;if(E.layers.test(I.layers)&&(E.isMesh||E.isLine||E.isPoints)){if((E.castShadow||E.receiveShadow&&b===yn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld);let Z=t.update(E),F=E.material;if(Array.isArray(F)){let Y=Z.groups;for(let V=0,J=Y.length;V<J;V++){let A=Y[V],X=F[A.materialIndex];if(X&&X.visible){let G=x(E,X,S,b);E.onBeforeShadow(e,E,I,H,Z,G,A),e.renderBufferDirect(H,null,Z,G,E,A),E.onAfterShadow(e,E,I,H,Z,G,A)}}}else if(F.visible){let Y=x(E,F,S,b);E.onBeforeShadow(e,E,I,H,Z,Y,null),e.renderBufferDirect(H,null,Z,Y,E,null),E.onAfterShadow(e,E,I,H,Z,Y,null)}}}let W=E.children;for(let Z=0,F=W.length;Z<F;Z++)T(W[Z],I,H,S,b)}function D(E){E.target.removeEventListener("dispose",D);for(let H in h){let S=h[H],b=E.target.uuid;if(b in S)S[b].dispose(),delete S[b]}}}var cv={[dr]:ur,[fr]:Hi,[pr]:gr,[fs]:mr,[ur]:dr,[Hi]:fr,[gr]:pr,[mr]:fs};function dv(e,t){function n(){let R=!1,ce=new ft,oe=null,ye=new ft(0,0,0,0);return{setMask:function(ne){if(oe!==ne&&!R)e.colorMask(ne,ne,ne,ne),oe=ne},setLocked:function(ne){R=ne},setClear:function(ne,q,we,Fe,tt){if(tt===!0)ne*=Fe,q*=Fe,we*=Fe;if(ce.set(ne,q,we,Fe),ye.equals(ce)===!1)e.clearColor(ne,q,we,Fe),ye.copy(ce)},reset:function(){R=!1,oe=null,ye.set(-1,0,0,0)}}}function i(){let R=!1,ce=!1,oe=null,ye=null,ne=null;return{setReversed:function(q){if(ce!==q){let we=t.get("EXT_clip_control");if(q)we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT);else we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT);ce=q;let Fe=ne;ne=null,this.setClear(Fe)}},getReversed:function(){return ce},setTest:function(q){if(q)ee(e.DEPTH_TEST);else pe(e.DEPTH_TEST)},setMask:function(q){if(oe!==q&&!R)e.depthMask(q),oe=q},setFunc:function(q){if(ce)q=cv[q];if(ye!==q){switch(q){case dr:e.depthFunc(e.NEVER);break;case ur:e.depthFunc(e.ALWAYS);break;case fr:e.depthFunc(e.LESS);break;case fs:e.depthFunc(e.LEQUAL);break;case pr:e.depthFunc(e.EQUAL);break;case mr:e.depthFunc(e.GEQUAL);break;case Hi:e.depthFunc(e.GREATER);break;case gr:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ye=q}},setLocked:function(q){R=q},setClear:function(q){if(ne!==q){if(ce)q=1-q;e.clearDepth(q),ne=q}},reset:function(){R=!1,oe=null,ye=null,ne=null,ce=!1}}}function s(){let R=!1,ce=null,oe=null,ye=null,ne=null,q=null,we=null,Fe=null,tt=null;return{setTest:function($e){if(!R)if($e)ee(e.STENCIL_TEST);else pe(e.STENCIL_TEST)},setMask:function($e){if(ce!==$e&&!R)e.stencilMask($e),ce=$e},setFunc:function($e,gn,vn){if(oe!==$e||ye!==gn||ne!==vn)e.stencilFunc($e,gn,vn),oe=$e,ye=gn,ne=vn},setOp:function($e,gn,vn){if(q!==$e||we!==gn||Fe!==vn)e.stencilOp($e,gn,vn),q=$e,we=gn,Fe=vn},setLocked:function($e){R=$e},setClear:function($e){if(tt!==$e)e.clearStencil($e),tt=$e},reset:function(){R=!1,ce=null,oe=null,ye=null,ne=null,q=null,we=null,Fe=null,tt=null}}}let r=new n,a=new i,o=new s,l=new WeakMap,h=new WeakMap,c={},d={},u=new WeakMap,m=[],y=null,v=!1,f=null,p=null,k=null,x=null,T=null,D=null,E=null,I=new Ke(0,0,0),H=0,S=!1,b=null,C=null,W=null,Z=null,F=null,Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,J=0,A=e.getParameter(e.VERSION);if(A.indexOf("WebGL")!==-1)J=parseFloat(/^WebGL (\d)/.exec(A)[1]),V=J>=1;else if(A.indexOf("OpenGL ES")!==-1)J=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),V=J>=2;let X=null,G={},re=e.getParameter(e.SCISSOR_BOX),he=e.getParameter(e.VIEWPORT),We=new ft().fromArray(re),ge=new ft().fromArray(he);function B(R,ce,oe,ye){let ne=new Uint8Array(4),q=e.createTexture();e.bindTexture(R,q),e.texParameteri(R,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(R,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let we=0;we<oe;we++)if(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)e.texImage3D(ce,0,e.RGBA,1,1,ye,0,e.RGBA,e.UNSIGNED_BYTE,ne);else e.texImage2D(ce+we,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ne);return q}let te={};te[e.TEXTURE_2D]=B(e.TEXTURE_2D,e.TEXTURE_2D,1),te[e.TEXTURE_CUBE_MAP]=B(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[e.TEXTURE_2D_ARRAY]=B(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),te[e.TEXTURE_3D]=B(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(e.DEPTH_TEST),a.setFunc(fs),me(!1),lt(Aa),ee(e.CULL_FACE),De(Kn);function ee(R){if(c[R]!==!0)e.enable(R),c[R]=!0}function pe(R){if(c[R]!==!1)e.disable(R),c[R]=!1}function Ce(R,ce){if(d[R]!==ce){if(e.bindFramebuffer(R,ce),d[R]=ce,R===e.DRAW_FRAMEBUFFER)d[e.FRAMEBUFFER]=ce;if(R===e.FRAMEBUFFER)d[e.DRAW_FRAMEBUFFER]=ce;return!0}return!1}function Pe(R,ce){let oe=m,ye=!1;if(R){if(oe=u.get(ce),oe===void 0)oe=[],u.set(ce,oe);let ne=R.textures;if(oe.length!==ne.length||oe[0]!==e.COLOR_ATTACHMENT0){for(let q=0,we=ne.length;q<we;q++)oe[q]=e.COLOR_ATTACHMENT0+q;oe.length=ne.length,ye=!0}}else if(oe[0]!==e.BACK)oe[0]=e.BACK,ye=!0;if(ye)e.drawBuffers(oe)}function Be(R){if(y!==R)return e.useProgram(R),y=R,!0;return!1}let M={[Bi]:e.FUNC_ADD,[rh]:e.FUNC_SUBTRACT,[ah]:e.FUNC_REVERSE_SUBTRACT};M[oh]=e.MIN,M[lh]=e.MAX;let Ge={[hh]:e.ZERO,[Da]:e.ONE,[ch]:e.SRC_COLOR,[uh]:e.SRC_ALPHA,[vh]:e.SRC_ALPHA_SATURATE,[mh]:e.DST_COLOR,[fh]:e.DST_ALPHA,[dh]:e.ONE_MINUS_SRC_COLOR,[La]:e.ONE_MINUS_SRC_ALPHA,[gh]:e.ONE_MINUS_DST_COLOR,[ph]:e.ONE_MINUS_DST_ALPHA,[_h]:e.CONSTANT_COLOR,[yh]:e.ONE_MINUS_CONSTANT_COLOR,[bh]:e.CONSTANT_ALPHA,[xh]:e.ONE_MINUS_CONSTANT_ALPHA};function De(R,ce,oe,ye,ne,q,we,Fe,tt,$e){if(R===Kn){if(v===!0)pe(e.BLEND),v=!1;return}if(v===!1)ee(e.BLEND),v=!0;if(R!==Pa){if(R!==f||$e!==S){if(p!==Bi||T!==Bi)e.blendEquation(e.FUNC_ADD),p=Bi,T=Bi;if($e)switch(R){case us:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ca:e.blendFunc(e.ONE,e.ONE);break;case Ia:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case za:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case us:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ca:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Ia:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case za:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}k=null,x=null,D=null,E=null,I.set(0,0,0),H=0,f=R,S=$e}return}if(ne=ne||ce,q=q||oe,we=we||ye,ce!==p||ne!==T)e.blendEquationSeparate(M[ce],M[ne]),p=ce,T=ne;if(oe!==k||ye!==x||q!==D||we!==E)e.blendFuncSeparate(Ge[oe],Ge[ye],Ge[q],Ge[we]),k=oe,x=ye,D=q,E=we;if(Fe.equals(I)===!1||tt!==H)e.blendColor(Fe.r,Fe.g,Fe.b,tt),I.copy(Fe),H=tt;f=R,S=!1}function Le(R,ce){R.side===Bt?pe(e.CULL_FACE):ee(e.CULL_FACE);let oe=R.side===qt;if(ce)oe=!oe;me(oe),R.blending===us&&R.transparent===!1?De(Kn):De(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let ye=R.stencilWrite;if(o.setTest(ye),ye)o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass);Ie(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?ee(e.SAMPLE_ALPHA_TO_COVERAGE):pe(e.SAMPLE_ALPHA_TO_COVERAGE)}function me(R){if(b!==R){if(R)e.frontFace(e.CW);else e.frontFace(e.CCW);b=R}}function lt(R){if(R!==nh){if(ee(e.CULL_FACE),R!==C)if(R===Aa)e.cullFace(e.BACK);else if(R===ih)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else pe(e.CULL_FACE);C=R}function Ee(R){if(R!==W){if(V)e.lineWidth(R);W=R}}function Ie(R,ce,oe){if(R){if(ee(e.POLYGON_OFFSET_FILL),Z!==ce||F!==oe)e.polygonOffset(ce,oe),Z=ce,F=oe}else pe(e.POLYGON_OFFSET_FILL)}function Tt(R){if(R)ee(e.SCISSOR_TEST);else pe(e.SCISSOR_TEST)}function St(R){if(R===void 0)R=e.TEXTURE0+Y-1;if(X!==R)e.activeTexture(R),X=R}function pt(R,ce,oe){if(oe===void 0)if(X===null)oe=e.TEXTURE0+Y-1;else oe=X;let ye=G[oe];if(ye===void 0)ye={type:void 0,texture:void 0},G[oe]=ye;if(ye.type!==R||ye.texture!==ce){if(X!==oe)e.activeTexture(oe),X=oe;e.bindTexture(R,ce||te[R]),ye.type=R,ye.texture=ce}}function w(){let R=G[X];if(R!==void 0&&R.type!==void 0)e.bindTexture(R.type,null),R.type=void 0,R.texture=void 0}function g(){try{e.compressedTexImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function U(){try{e.compressedTexImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function K(){try{e.texSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Q(){try{e.texSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function j(){try{e.compressedTexSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function _e(){try{e.compressedTexSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ae(){try{e.texStorage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Me(){try{e.texStorage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ue(){try{e.texImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function se(){try{e.texImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ue(R){if(We.equals(R)===!1)e.scissor(R.x,R.y,R.z,R.w),We.copy(R)}function Te(R){if(ge.equals(R)===!1)e.viewport(R.x,R.y,R.z,R.w),ge.copy(R)}function ke(R,ce){let oe=h.get(ce);if(oe===void 0)oe=new WeakMap,h.set(ce,oe);let ye=oe.get(R);if(ye===void 0)ye=e.getUniformBlockIndex(ce,R.name),oe.set(R,ye)}function fe(R,ce){let ye=h.get(ce).get(R);if(l.get(ce)!==ye)e.uniformBlockBinding(ce,ye,R.__bindingPointIndex),l.set(ce,ye)}function je(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),c={},X=null,G={},d={},u=new WeakMap,m=[],y=null,v=!1,f=null,p=null,k=null,x=null,T=null,D=null,E=null,I=new Ke(0,0,0),H=0,S=!1,b=null,C=null,W=null,Z=null,F=null,We.set(0,0,e.canvas.width,e.canvas.height),ge.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ee,disable:pe,bindFramebuffer:Ce,drawBuffers:Pe,useProgram:Be,setBlending:De,setMaterial:Le,setFlipSided:me,setCullFace:lt,setLineWidth:Ee,setPolygonOffset:Ie,setScissorTest:Tt,activeTexture:St,bindTexture:pt,unbindTexture:w,compressedTexImage2D:g,compressedTexImage3D:U,texImage2D:Ue,texImage3D:se,updateUBOMapping:ke,uniformBlockBinding:fe,texStorage2D:ae,texStorage3D:Me,texSubImage2D:K,texSubImage3D:Q,compressedTexSubImage2D:j,compressedTexSubImage3D:_e,scissor:ue,viewport:Te,reset:je}}function uv(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Oe,c=new WeakMap,d,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(w){}function y(w,g){return m?new OffscreenCanvas(w,g):Fi("canvas")}function v(w,g,U){let K=1,Q=pt(w);if(Q.width>U||Q.height>U)K=U/Math.max(Q.width,Q.height);if(K<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let j=Math.floor(K*Q.width),_e=Math.floor(K*Q.height);if(d===void 0)d=y(j,_e);let ae=g?y(j,_e):d;return ae.width=j,ae.height=_e,ae.getContext("2d").drawImage(w,0,0,j,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+j+"x"+_e+")."),ae}else{if("data"in w)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+").");return w}return w}function f(w){return w.generateMipmaps}function p(w){e.generateMipmap(w)}function k(w){if(w.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(w.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function x(w,g,U,K,Q=!1){if(w!==null){if(e[w]!==void 0)return e[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let j=g;if(g===e.RED){if(U===e.FLOAT)j=e.R32F;if(U===e.HALF_FLOAT)j=e.R16F;if(U===e.UNSIGNED_BYTE)j=e.R8}if(g===e.RED_INTEGER){if(U===e.UNSIGNED_BYTE)j=e.R8UI;if(U===e.UNSIGNED_SHORT)j=e.R16UI;if(U===e.UNSIGNED_INT)j=e.R32UI;if(U===e.BYTE)j=e.R8I;if(U===e.SHORT)j=e.R16I;if(U===e.INT)j=e.R32I}if(g===e.RG){if(U===e.FLOAT)j=e.RG32F;if(U===e.HALF_FLOAT)j=e.RG16F;if(U===e.UNSIGNED_BYTE)j=e.RG8}if(g===e.RG_INTEGER){if(U===e.UNSIGNED_BYTE)j=e.RG8UI;if(U===e.UNSIGNED_SHORT)j=e.RG16UI;if(U===e.UNSIGNED_INT)j=e.RG32UI;if(U===e.BYTE)j=e.RG8I;if(U===e.SHORT)j=e.RG16I;if(U===e.INT)j=e.RG32I}if(g===e.RGB_INTEGER){if(U===e.UNSIGNED_BYTE)j=e.RGB8UI;if(U===e.UNSIGNED_SHORT)j=e.RGB16UI;if(U===e.UNSIGNED_INT)j=e.RGB32UI;if(U===e.BYTE)j=e.RGB8I;if(U===e.SHORT)j=e.RGB16I;if(U===e.INT)j=e.RGB32I}if(g===e.RGBA_INTEGER){if(U===e.UNSIGNED_BYTE)j=e.RGBA8UI;if(U===e.UNSIGNED_SHORT)j=e.RGBA16UI;if(U===e.UNSIGNED_INT)j=e.RGBA32UI;if(U===e.BYTE)j=e.RGBA8I;if(U===e.SHORT)j=e.RGBA16I;if(U===e.INT)j=e.RGBA32I}if(g===e.RGB){if(U===e.UNSIGNED_INT_5_9_9_9_REV)j=e.RGB9_E5;if(U===e.UNSIGNED_INT_10F_11F_11F_REV)j=e.R11F_G11F_B10F}if(g===e.RGBA){let _e=Q?vo:qe.getTransfer(K);if(U===e.FLOAT)j=e.RGBA32F;if(U===e.HALF_FLOAT)j=e.RGBA16F;if(U===e.UNSIGNED_BYTE)j=_e===st?e.SRGB8_ALPHA8:e.RGBA8;if(U===e.UNSIGNED_SHORT_4_4_4_4)j=e.RGBA4;if(U===e.UNSIGNED_SHORT_5_5_5_1)j=e.RGB5_A1}if(j===e.R16F||j===e.R32F||j===e.RG16F||j===e.RG32F||j===e.RGBA16F||j===e.RGBA32F)t.get("EXT_color_buffer_float");return j}function T(w,g){let U;if(w){if(g===null||g===Zi||g===Xi)U=e.DEPTH24_STENCIL8;else if(g===xn)U=e.DEPTH32F_STENCIL8;else if(g===vs)U=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(g===null||g===Zi||g===Xi)U=e.DEPTH_COMPONENT24;else if(g===xn)U=e.DEPTH_COMPONENT32F;else if(g===vs)U=e.DEPTH_COMPONENT16;return U}function D(w,g){if(f(w)===!0||w.isFramebufferTexture&&w.minFilter!==Vi&&w.minFilter!==bn)return Math.log2(Math.max(g.width,g.height))+1;else if(w.mipmaps!==void 0&&w.mipmaps.length>0)return w.mipmaps.length;else if(w.isCompressedTexture&&Array.isArray(w.image))return g.mipmaps.length;else return 1}function E(w){let g=w.target;if(g.removeEventListener("dispose",E),H(g),g.isVideoTexture)c.delete(g)}function I(w){let g=w.target;g.removeEventListener("dispose",I),b(g)}function H(w){let g=i.get(w);if(g.__webglInit===void 0)return;let U=w.source,K=u.get(U);if(K){let Q=K[g.__cacheKey];if(Q.usedTimes--,Q.usedTimes===0)S(w);if(Object.keys(K).length===0)u.delete(U)}i.remove(w)}function S(w){let g=i.get(w);e.deleteTexture(g.__webglTexture);let U=w.source,K=u.get(U);delete K[g.__cacheKey],a.memory.textures--}function b(w){let g=i.get(w);if(w.depthTexture)w.depthTexture.dispose(),i.remove(w.depthTexture);if(w.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(g.__webglFramebuffer[K]))for(let Q=0;Q<g.__webglFramebuffer[K].length;Q++)e.deleteFramebuffer(g.__webglFramebuffer[K][Q]);else e.deleteFramebuffer(g.__webglFramebuffer[K]);if(g.__webglDepthbuffer)e.deleteRenderbuffer(g.__webglDepthbuffer[K])}else{if(Array.isArray(g.__webglFramebuffer))for(let K=0;K<g.__webglFramebuffer.length;K++)e.deleteFramebuffer(g.__webglFramebuffer[K]);else e.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer)e.deleteRenderbuffer(g.__webglDepthbuffer);if(g.__webglMultisampledFramebuffer)e.deleteFramebuffer(g.__webglMultisampledFramebuffer);if(g.__webglColorRenderbuffer){for(let K=0;K<g.__webglColorRenderbuffer.length;K++)if(g.__webglColorRenderbuffer[K])e.deleteRenderbuffer(g.__webglColorRenderbuffer[K])}if(g.__webglDepthRenderbuffer)e.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let U=w.textures;for(let K=0,Q=U.length;K<Q;K++){let j=i.get(U[K]);if(j.__webglTexture)e.deleteTexture(j.__webglTexture),a.memory.textures--;i.remove(U[K])}i.remove(w)}let C=0;function W(){C=0}function Z(){let w=C;if(w>=s.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures);return C+=1,w}function F(w){let g=[];return g.push(w.wrapS),g.push(w.wrapT),g.push(w.wrapR||0),g.push(w.magFilter),g.push(w.minFilter),g.push(w.anisotropy),g.push(w.internalFormat),g.push(w.format),g.push(w.type),g.push(w.generateMipmaps),g.push(w.premultiplyAlpha),g.push(w.flipY),g.push(w.unpackAlignment),g.push(w.colorSpace),g.join()}function Y(w,g){let U=i.get(w);if(w.isVideoTexture)Tt(w);if(w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&U.__version!==w.version){let K=w.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(U,w,g);return}}else if(w.isExternalTexture)U.__webglTexture=w.sourceTexture?w.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,U.__webglTexture,e.TEXTURE0+g)}function V(w,g){let U=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&U.__version!==w.version){te(U,w,g);return}n.bindTexture(e.TEXTURE_2D_ARRAY,U.__webglTexture,e.TEXTURE0+g)}function J(w,g){let U=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&U.__version!==w.version){te(U,w,g);return}n.bindTexture(e.TEXTURE_3D,U.__webglTexture,e.TEXTURE0+g)}function A(w,g){let U=i.get(w);if(w.version>0&&U.__version!==w.version){ee(U,w,g);return}n.bindTexture(e.TEXTURE_CUBE_MAP,U.__webglTexture,e.TEXTURE0+g)}let X={[ms]:e.REPEAT,[zh]:e.CLAMP_TO_EDGE,[Ph]:e.MIRRORED_REPEAT},G={[Vi]:e.NEAREST,[Dh]:e.NEAREST_MIPMAP_NEAREST,[gs]:e.NEAREST_MIPMAP_LINEAR,[bn]:e.LINEAR,[_r]:e.LINEAR_MIPMAP_NEAREST,[ji]:e.LINEAR_MIPMAP_LINEAR},re={[Zh]:e.NEVER,[$h]:e.ALWAYS,[Xh]:e.LESS,[_o]:e.LEQUAL,[Kh]:e.EQUAL,[Jh]:e.GEQUAL,[qh]:e.GREATER,[Yh]:e.NOTEQUAL};function he(w,g){if(g.type===xn&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===bn||g.magFilter===_r||g.magFilter===gs||g.magFilter===ji||g.minFilter===bn||g.minFilter===_r||g.minFilter===gs||g.minFilter===ji))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(w,e.TEXTURE_WRAP_S,X[g.wrapS]),e.texParameteri(w,e.TEXTURE_WRAP_T,X[g.wrapT]),w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY)e.texParameteri(w,e.TEXTURE_WRAP_R,X[g.wrapR]);if(e.texParameteri(w,e.TEXTURE_MAG_FILTER,G[g.magFilter]),e.texParameteri(w,e.TEXTURE_MIN_FILTER,G[g.minFilter]),g.compareFunction)e.texParameteri(w,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(w,e.TEXTURE_COMPARE_FUNC,re[g.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Vi)return;if(g.minFilter!==gs&&g.minFilter!==ji)return;if(g.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||i.get(g).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");e.texParameterf(w,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),i.get(g).__currentAnisotropy=g.anisotropy}}}function We(w,g){let U=!1;if(w.__webglInit===void 0)w.__webglInit=!0,g.addEventListener("dispose",E);let K=g.source,Q=u.get(K);if(Q===void 0)Q={},u.set(K,Q);let j=F(g);if(j!==w.__cacheKey){if(Q[j]===void 0)Q[j]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,U=!0;Q[j].usedTimes++;let _e=Q[w.__cacheKey];if(_e!==void 0){if(Q[w.__cacheKey].usedTimes--,_e.usedTimes===0)S(g)}w.__cacheKey=j,w.__webglTexture=Q[j].texture}return U}function ge(w,g,U){return Math.floor(Math.floor(w/U)/g)}function B(w,g,U,K){let j=w.updateRanges;if(j.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,g.width,g.height,U,K,g.data);else{j.sort((se,ue)=>se.start-ue.start);let _e=0;for(let se=1;se<j.length;se++){let ue=j[_e],Te=j[se],ke=ue.start+ue.count,fe=ge(Te.start,g.width,4),je=ge(ue.start,g.width,4);if(Te.start<=ke+1&&fe===je&&ge(Te.start+Te.count-1,g.width,4)===fe)ue.count=Math.max(ue.count,Te.start+Te.count-ue.start);else++_e,j[_e]=Te}j.length=_e+1;let ae=e.getParameter(e.UNPACK_ROW_LENGTH),Me=e.getParameter(e.UNPACK_SKIP_PIXELS),Ue=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,g.width);for(let se=0,ue=j.length;se<ue;se++){let Te=j[se],ke=Math.floor(Te.start/4),fe=Math.ceil(Te.count/4),je=ke%g.width,R=Math.floor(ke/g.width),ce=fe,oe=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,je),e.pixelStorei(e.UNPACK_SKIP_ROWS,R),n.texSubImage2D(e.TEXTURE_2D,0,je,R,ce,1,U,K,g.data)}w.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ae),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Me),e.pixelStorei(e.UNPACK_SKIP_ROWS,Ue)}}function te(w,g,U){let K=e.TEXTURE_2D;if(g.isDataArrayTexture||g.isCompressedArrayTexture)K=e.TEXTURE_2D_ARRAY;if(g.isData3DTexture)K=e.TEXTURE_3D;let Q=We(w,g),j=g.source;n.bindTexture(K,w.__webglTexture,e.TEXTURE0+U);let _e=i.get(j);if(j.version!==_e.__version||Q===!0){n.activeTexture(e.TEXTURE0+U);let ae=qe.getPrimaries(qe.workingColorSpace),Me=g.colorSpace===li?null:qe.getPrimaries(g.colorSpace),Ue=g.colorSpace===li||ae===Me?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let se=v(g.image,!1,s.maxTextureSize);se=St(g,se);let ue=r.convert(g.format,g.colorSpace),Te=r.convert(g.type),ke=x(g.internalFormat,ue,Te,g.colorSpace,g.isVideoTexture);he(K,g);let fe,je=g.mipmaps,R=g.isVideoTexture!==!0,ce=_e.__version===void 0||Q===!0,oe=j.dataReady,ye=D(g,se);if(g.isDepthTexture){if(ke=T(g.format===ys,g.type),ce)if(R)n.texStorage2D(e.TEXTURE_2D,1,ke,se.width,se.height);else n.texImage2D(e.TEXTURE_2D,0,ke,se.width,se.height,0,ue,Te,null)}else if(g.isDataTexture)if(je.length>0){if(R&&ce)n.texStorage2D(e.TEXTURE_2D,ye,ke,je[0].width,je[0].height);for(let ne=0,q=je.length;ne<q;ne++)if(fe=je[ne],R){if(oe)n.texSubImage2D(e.TEXTURE_2D,ne,0,0,fe.width,fe.height,ue,Te,fe.data)}else n.texImage2D(e.TEXTURE_2D,ne,ke,fe.width,fe.height,0,ue,Te,fe.data);g.generateMipmaps=!1}else if(R){if(ce)n.texStorage2D(e.TEXTURE_2D,ye,ke,se.width,se.height);if(oe)B(g,se,ue,Te)}else n.texImage2D(e.TEXTURE_2D,0,ke,se.width,se.height,0,ue,Te,se.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){if(R&&ce)n.texStorage3D(e.TEXTURE_2D_ARRAY,ye,ke,je[0].width,je[0].height,se.depth);for(let ne=0,q=je.length;ne<q;ne++)if(fe=je[ne],g.format!==Yt)if(ue!==null)if(R){if(oe)if(g.layerUpdates.size>0){let we=jo(fe.width,fe.height,g.format,g.type);for(let Fe of g.layerUpdates){let tt=fe.data.subarray(Fe*we/fe.data.BYTES_PER_ELEMENT,(Fe+1)*we/fe.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,Fe,fe.width,fe.height,1,ue,tt)}g.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,0,fe.width,fe.height,se.depth,ue,fe.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ne,ke,fe.width,fe.height,se.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(R){if(oe)n.texSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,0,fe.width,fe.height,se.depth,ue,Te,fe.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,ne,ke,fe.width,fe.height,se.depth,0,ue,Te,fe.data)}else{if(R&&ce)n.texStorage2D(e.TEXTURE_2D,ye,ke,je[0].width,je[0].height);for(let ne=0,q=je.length;ne<q;ne++)if(fe=je[ne],g.format!==Yt)if(ue!==null)if(R){if(oe)n.compressedTexSubImage2D(e.TEXTURE_2D,ne,0,0,fe.width,fe.height,ue,fe.data)}else n.compressedTexImage2D(e.TEXTURE_2D,ne,ke,fe.width,fe.height,0,fe.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(R){if(oe)n.texSubImage2D(e.TEXTURE_2D,ne,0,0,fe.width,fe.height,ue,Te,fe.data)}else n.texImage2D(e.TEXTURE_2D,ne,ke,fe.width,fe.height,0,ue,Te,fe.data)}else if(g.isDataArrayTexture)if(R){if(ce)n.texStorage3D(e.TEXTURE_2D_ARRAY,ye,ke,se.width,se.height,se.depth);if(oe)if(g.layerUpdates.size>0){let ne=jo(se.width,se.height,g.format,g.type);for(let q of g.layerUpdates){let we=se.data.subarray(q*ne/se.data.BYTES_PER_ELEMENT,(q+1)*ne/se.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,q,se.width,se.height,1,ue,Te,we)}g.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ue,Te,se.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,ke,se.width,se.height,se.depth,0,ue,Te,se.data);else if(g.isData3DTexture)if(R){if(ce)n.texStorage3D(e.TEXTURE_3D,ye,ke,se.width,se.height,se.depth);if(oe)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ue,Te,se.data)}else n.texImage3D(e.TEXTURE_3D,0,ke,se.width,se.height,se.depth,0,ue,Te,se.data);else if(g.isFramebufferTexture){if(ce)if(R)n.texStorage2D(e.TEXTURE_2D,ye,ke,se.width,se.height);else{let ne=se.width,q=se.height;for(let we=0;we<ye;we++)n.texImage2D(e.TEXTURE_2D,we,ke,ne,q,0,ue,Te,null),ne>>=1,q>>=1}}else if(je.length>0){if(R&&ce){let ne=pt(je[0]);n.texStorage2D(e.TEXTURE_2D,ye,ke,ne.width,ne.height)}for(let ne=0,q=je.length;ne<q;ne++)if(fe=je[ne],R){if(oe)n.texSubImage2D(e.TEXTURE_2D,ne,0,0,ue,Te,fe)}else n.texImage2D(e.TEXTURE_2D,ne,ke,ue,Te,fe);g.generateMipmaps=!1}else if(R){if(ce){let ne=pt(se);n.texStorage2D(e.TEXTURE_2D,ye,ke,ne.width,ne.height)}if(oe)n.texSubImage2D(e.TEXTURE_2D,0,0,0,ue,Te,se)}else n.texImage2D(e.TEXTURE_2D,0,ke,ue,Te,se);if(f(g))p(K);if(_e.__version=j.version,g.onUpdate)g.onUpdate(g)}w.__version=g.version}function ee(w,g,U){if(g.image.length!==6)return;let K=We(w,g),Q=g.source;n.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+U);let j=i.get(Q);if(Q.version!==j.__version||K===!0){n.activeTexture(e.TEXTURE0+U);let _e=qe.getPrimaries(qe.workingColorSpace),ae=g.colorSpace===li?null:qe.getPrimaries(g.colorSpace),Me=g.colorSpace===li||_e===ae?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let Ue=g.isCompressedTexture||g.image[0].isCompressedTexture,se=g.image[0]&&g.image[0].isDataTexture,ue=[];for(let q=0;q<6;q++){if(!Ue&&!se)ue[q]=v(g.image[q],!0,s.maxCubemapSize);else ue[q]=se?g.image[q].image:g.image[q];ue[q]=St(g,ue[q])}let Te=ue[0],ke=r.convert(g.format,g.colorSpace),fe=r.convert(g.type),je=x(g.internalFormat,ke,fe,g.colorSpace),R=g.isVideoTexture!==!0,ce=j.__version===void 0||K===!0,oe=Q.dataReady,ye=D(g,Te);he(e.TEXTURE_CUBE_MAP,g);let ne;if(Ue){if(R&&ce)n.texStorage2D(e.TEXTURE_CUBE_MAP,ye,je,Te.width,Te.height);for(let q=0;q<6;q++){ne=ue[q].mipmaps;for(let we=0;we<ne.length;we++){let Fe=ne[we];if(g.format!==Yt)if(ke!==null)if(R){if(oe)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,we,0,0,Fe.width,Fe.height,ke,Fe.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,we,je,Fe.width,Fe.height,0,Fe.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(R){if(oe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,we,0,0,Fe.width,Fe.height,ke,fe,Fe.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,we,je,Fe.width,Fe.height,0,ke,fe,Fe.data)}}}else{if(ne=g.mipmaps,R&&ce){if(ne.length>0)ye++;let q=pt(ue[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,ye,je,q.width,q.height)}for(let q=0;q<6;q++)if(se){if(R){if(oe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,ue[q].width,ue[q].height,ke,fe,ue[q].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,je,ue[q].width,ue[q].height,0,ke,fe,ue[q].data);for(let we=0;we<ne.length;we++){let tt=ne[we].image[q].image;if(R){if(oe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,we+1,0,0,tt.width,tt.height,ke,fe,tt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,we+1,je,tt.width,tt.height,0,ke,fe,tt.data)}}else{if(R){if(oe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,ke,fe,ue[q])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,je,ke,fe,ue[q]);for(let we=0;we<ne.length;we++){let Fe=ne[we];if(R){if(oe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,we+1,0,0,ke,fe,Fe.image[q])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,we+1,je,ke,fe,Fe.image[q])}}}if(f(g))p(e.TEXTURE_CUBE_MAP);if(j.__version=Q.version,g.onUpdate)g.onUpdate(g)}w.__version=g.version}function pe(w,g,U,K,Q,j){let _e=r.convert(U.format,U.colorSpace),ae=r.convert(U.type),Me=x(U.internalFormat,_e,ae,U.colorSpace),Ue=i.get(g),se=i.get(U);if(se.__renderTarget=g,!Ue.__hasExternalTextures){let ue=Math.max(1,g.width>>j),Te=Math.max(1,g.height>>j);if(Q===e.TEXTURE_3D||Q===e.TEXTURE_2D_ARRAY)n.texImage3D(Q,j,Me,ue,Te,g.depth,0,_e,ae,null);else n.texImage2D(Q,j,Me,ue,Te,0,_e,ae,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,w),Ie(g))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,K,Q,se.__webglTexture,0,Ee(g));else if(Q===e.TEXTURE_2D||Q>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,K,Q,se.__webglTexture,j);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ce(w,g,U){if(e.bindRenderbuffer(e.RENDERBUFFER,w),g.depthBuffer){let K=g.depthTexture,Q=K&&K.isDepthTexture?K.type:null,j=T(g.stencilBuffer,Q),_e=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ae=Ee(g);if(Ie(g))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ae,j,g.width,g.height);else if(U)e.renderbufferStorageMultisample(e.RENDERBUFFER,ae,j,g.width,g.height);else e.renderbufferStorage(e.RENDERBUFFER,j,g.width,g.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,_e,e.RENDERBUFFER,w)}else{let K=g.textures;for(let Q=0;Q<K.length;Q++){let j=K[Q],_e=r.convert(j.format,j.colorSpace),ae=r.convert(j.type),Me=x(j.internalFormat,_e,ae,j.colorSpace),Ue=Ee(g);if(U&&Ie(g)===!1)e.renderbufferStorageMultisample(e.RENDERBUFFER,Ue,Me,g.width,g.height);else if(Ie(g))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ue,Me,g.width,g.height);else e.renderbufferStorage(e.RENDERBUFFER,Me,g.width,g.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Pe(w,g){if(g&&g.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,w),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(g.depthTexture);if(K.__renderTarget=g,!K.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0;Y(g.depthTexture,0);let Q=K.__webglTexture,j=Ee(g);if(g.depthTexture.format===yr)if(Ie(g))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Q,0,j);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Q,0);else if(g.depthTexture.format===ys)if(Ie(g))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Q,0,j);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Q,0);else throw Error("Unknown depthTexture format")}function Be(w){let g=i.get(w),U=w.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==w.depthTexture){let K=w.depthTexture;if(g.__depthDisposeCallback)g.__depthDisposeCallback();if(K){let Q=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),g.__depthDisposeCallback=Q}g.__boundDepthTexture=K}if(w.depthTexture&&!g.__autoAllocateDepthBuffer){if(U)throw Error("target.depthTexture not supported in Cube render targets");let K=w.texture.mipmaps;if(K&&K.length>0)Pe(g.__webglFramebuffer[0],w);else Pe(g.__webglFramebuffer,w)}else if(U){g.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[K]),g.__webglDepthbuffer[K]===void 0)g.__webglDepthbuffer[K]=e.createRenderbuffer(),Ce(g.__webglDepthbuffer[K],w,!1);else{let Q=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,j=g.__webglDepthbuffer[K];e.bindRenderbuffer(e.RENDERBUFFER,j),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,j)}}else{let K=w.texture.mipmaps;if(K&&K.length>0)n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer);if(g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=e.createRenderbuffer(),Ce(g.__webglDepthbuffer,w,!1);else{let Q=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,j=g.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,j),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,j)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function M(w,g,U){let K=i.get(w);if(g!==void 0)pe(K.__webglFramebuffer,w,w.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(U!==void 0)Be(w)}function Ge(w){let g=w.texture,U=i.get(w),K=i.get(g);w.addEventListener("dispose",I);let Q=w.textures,j=w.isWebGLCubeRenderTarget===!0,_e=Q.length>1;if(!_e){if(K.__webglTexture===void 0)K.__webglTexture=e.createTexture();K.__version=g.version,a.memory.textures++}if(j){U.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer[ae]=[];for(let Me=0;Me<g.mipmaps.length;Me++)U.__webglFramebuffer[ae][Me]=e.createFramebuffer()}else U.__webglFramebuffer[ae]=e.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer=[];for(let ae=0;ae<g.mipmaps.length;ae++)U.__webglFramebuffer[ae]=e.createFramebuffer()}else U.__webglFramebuffer=e.createFramebuffer();if(_e)for(let ae=0,Me=Q.length;ae<Me;ae++){let Ue=i.get(Q[ae]);if(Ue.__webglTexture===void 0)Ue.__webglTexture=e.createTexture(),a.memory.textures++}if(w.samples>0&&Ie(w)===!1){U.__webglMultisampledFramebuffer=e.createFramebuffer(),U.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let ae=0;ae<Q.length;ae++){let Me=Q[ae];U.__webglColorRenderbuffer[ae]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,U.__webglColorRenderbuffer[ae]);let Ue=r.convert(Me.format,Me.colorSpace),se=r.convert(Me.type),ue=x(Me.internalFormat,Ue,se,Me.colorSpace,w.isXRRenderTarget===!0),Te=Ee(w);e.renderbufferStorageMultisample(e.RENDERBUFFER,Te,ue,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.RENDERBUFFER,U.__webglColorRenderbuffer[ae])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),w.depthBuffer)U.__webglDepthRenderbuffer=e.createRenderbuffer(),Ce(U.__webglDepthRenderbuffer,w,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(j){n.bindTexture(e.TEXTURE_CUBE_MAP,K.__webglTexture),he(e.TEXTURE_CUBE_MAP,g);for(let ae=0;ae<6;ae++)if(g.mipmaps&&g.mipmaps.length>0)for(let Me=0;Me<g.mipmaps.length;Me++)pe(U.__webglFramebuffer[ae][Me],w,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Me);else pe(U.__webglFramebuffer[ae],w,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);if(f(g))p(e.TEXTURE_CUBE_MAP);n.unbindTexture()}else if(_e){for(let ae=0,Me=Q.length;ae<Me;ae++){let Ue=Q[ae],se=i.get(Ue),ue=e.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)ue=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(ue,se.__webglTexture),he(ue,Ue),pe(U.__webglFramebuffer,w,Ue,e.COLOR_ATTACHMENT0+ae,ue,0),f(Ue))p(ue)}n.unbindTexture()}else{let ae=e.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)ae=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(ae,K.__webglTexture),he(ae,g),g.mipmaps&&g.mipmaps.length>0)for(let Me=0;Me<g.mipmaps.length;Me++)pe(U.__webglFramebuffer[Me],w,g,e.COLOR_ATTACHMENT0,ae,Me);else pe(U.__webglFramebuffer,w,g,e.COLOR_ATTACHMENT0,ae,0);if(f(g))p(ae);n.unbindTexture()}if(w.depthBuffer)Be(w)}function De(w){let g=w.textures;for(let U=0,K=g.length;U<K;U++){let Q=g[U];if(f(Q)){let j=k(w),_e=i.get(Q).__webglTexture;n.bindTexture(j,_e),p(j),n.unbindTexture()}}}let Le=[],me=[];function lt(w){if(w.samples>0){if(Ie(w)===!1){let{textures:g,width:U,height:K}=w,Q=e.COLOR_BUFFER_BIT,j=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,_e=i.get(w),ae=g.length>1;if(ae)for(let Ue=0;Ue<g.length;Ue++)n.bindFramebuffer(e.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ue,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,_e.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ue,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);let Me=w.texture.mipmaps;if(Me&&Me.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Ue=0;Ue<g.length;Ue++){if(w.resolveDepthBuffer){if(w.depthBuffer)Q|=e.DEPTH_BUFFER_BIT;if(w.stencilBuffer&&w.resolveStencilBuffer)Q|=e.STENCIL_BUFFER_BIT}if(ae){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,_e.__webglColorRenderbuffer[Ue]);let se=i.get(g[Ue]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,se,0)}if(e.blitFramebuffer(0,0,U,K,0,0,U,K,Q,e.NEAREST),l===!0){if(Le.length=0,me.length=0,Le.push(e.COLOR_ATTACHMENT0+Ue),w.depthBuffer&&w.resolveDepthBuffer===!1)Le.push(j),me.push(j),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,me);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Le)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ae)for(let Ue=0;Ue<g.length;Ue++){n.bindFramebuffer(e.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ue,e.RENDERBUFFER,_e.__webglColorRenderbuffer[Ue]);let se=i.get(g[Ue]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,_e.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ue,e.TEXTURE_2D,se,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let g=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[g])}}}function Ee(w){return Math.min(s.maxSamples,w.samples)}function Ie(w){let g=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Tt(w){let g=a.render.frame;if(c.get(w)!==g)c.set(w,g),w.update()}function St(w,g){let{colorSpace:U,format:K,type:Q}=w;if(w.isCompressedTexture===!0||w.isVideoTexture===!0)return g;if(U!==xs&&U!==li)if(qe.getTransfer(U)===st){if(K!==Yt||Q!==qn)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",U);return g}function pt(w){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement)h.width=w.naturalWidth||w.width,h.height=w.naturalHeight||w.height;else if(typeof VideoFrame<"u"&&w instanceof VideoFrame)h.width=w.displayWidth,h.height=w.displayHeight;else h.width=w.width,h.height=w.height;return h}this.allocateTextureUnit=Z,this.resetTextureUnits=W,this.setTexture2D=Y,this.setTexture2DArray=V,this.setTexture3D=J,this.setTextureCube=A,this.rebindTextures=M,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Ie}function fv(e,t){function n(i,s=li){let r,a=qe.getTransfer(s);if(i===qn)return e.UNSIGNED_BYTE;if(i===Na)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Fa)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Nh)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Fh)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Lh)return e.BYTE;if(i===Uh)return e.SHORT;if(i===vs)return e.UNSIGNED_SHORT;if(i===Ua)return e.INT;if(i===Zi)return e.UNSIGNED_INT;if(i===xn)return e.FLOAT;if(i===_s)return e.HALF_FLOAT;if(i===Oh)return e.ALPHA;if(i===Bh)return e.RGB;if(i===Yt)return e.RGBA;if(i===yr)return e.DEPTH_COMPONENT;if(i===ys)return e.DEPTH_STENCIL;if(i===Hh)return e.RED;if(i===Oa)return e.RED_INTEGER;if(i===Gh)return e.RG;if(i===Ba)return e.RG_INTEGER;if(i===Ha)return e.RGBA_INTEGER;if(i===br||i===xr||i===Sr||i===wr)if(a===st)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ga||i===Wa||i===Va||i===ja)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Va)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Za||i===Xa||i===Ka)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Za||i===Xa)return a===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ka)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===qa||i===Ya||i===Ja||i===$a||i===Qa||i===eo||i===to||i===no||i===io||i===so||i===ro||i===ao||i===oo||i===lo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===qa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ya)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ja)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$a)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===eo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===to)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===no)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===io)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===so)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ro)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ao)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===oo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===lo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ho||i===co||i===uo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ho)return a===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===co)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===uo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fo||i===po||i===mo||i===go)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===fo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===po)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===go)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Xi)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mv=`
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

}`;class Fc{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new zr(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new sn({vertexShader:pv,fragmentShader:mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new di(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Oc extends In{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,h=null,c=null,d=null,u=null,m=null,y=typeof XRWebGLBinding<"u",v=new Fc,f={},p=t.getContextAttributes(),k=null,x=null,T=[],D=[],E=new Oe,I=null,H=new Ft;H.viewport=new ft;let S=new Ft;S.viewport=new ft;let b=[H,S],C=new Go,W=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let te=T[B];if(te===void 0)te=new ks,T[B]=te;return te.getTargetRaySpace()},this.getControllerGrip=function(B){let te=T[B];if(te===void 0)te=new ks,T[B]=te;return te.getGripSpace()},this.getHand=function(B){let te=T[B];if(te===void 0)te=new ks,T[B]=te;return te.getHandSpace()};function F(B){let te=D.indexOf(B.inputSource);if(te===-1)return;let ee=T[te];if(ee!==void 0)ee.update(B.inputSource,B.frame,l||r),ee.dispatchEvent({type:B.type,data:B.inputSource})}function Y(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",V);for(let B=0;B<T.length;B++){let te=D[B];if(te===null)continue;D[B]=null,T[B].disconnect(te)}W=null,Z=null,v.reset();for(let B in f)delete f[B];e.setRenderTarget(k),u=null,d=null,c=null,i=null,x=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){if(s=B,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){if(a=B,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(c===null&&y)c=new XRWebGLBinding(i,t);return c},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(B){if(i=B,i!==null){if(k=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",V),p.xrCompatible!==!0)await t.makeXRCompatible();if(I=e.getPixelRatio(),e.getSize(E),!(y&&("createProjectionLayer"in XRWebGLBinding.prototype))){let ee={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new zn(u.framebufferWidth,u.framebufferHeight,{format:Yt,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let ee=null,pe=null,Ce=null;if(p.depth)Ce=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=p.stencil?ys:yr,pe=p.stencil?Xi:Zi;let Pe={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:s};c=this.getBinding(),d=c.createProjectionLayer(Pe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new zn(d.textureWidth,d.textureHeight,{format:Yt,type:qn,depthTexture:new Ir(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),ge.setContext(i),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(B){for(let te=0;te<B.removed.length;te++){let ee=B.removed[te],pe=D.indexOf(ee);if(pe>=0)D[pe]=null,T[pe].disconnect(ee)}for(let te=0;te<B.added.length;te++){let ee=B.added[te],pe=D.indexOf(ee);if(pe===-1){for(let Pe=0;Pe<T.length;Pe++)if(Pe>=D.length){D.push(ee),pe=Pe;break}else if(D[Pe]===null){D[Pe]=ee,pe=Pe;break}if(pe===-1)break}let Ce=T[pe];if(Ce)Ce.connect(ee)}}let J=new L,A=new L;function X(B,te,ee){J.setFromMatrixPosition(te.matrixWorld),A.setFromMatrixPosition(ee.matrixWorld);let pe=J.distanceTo(A),Ce=te.projectionMatrix.elements,Pe=ee.projectionMatrix.elements,Be=Ce[14]/(Ce[10]-1),M=Ce[14]/(Ce[10]+1),Ge=(Ce[9]+1)/Ce[5],De=(Ce[9]-1)/Ce[5],Le=(Ce[8]-1)/Ce[0],me=(Pe[8]+1)/Pe[0],lt=Be*Le,Ee=Be*me,Ie=pe/(-Le+me),Tt=Ie*-Le;if(te.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(Tt),B.translateZ(Ie),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),Ce[10]===-1)B.projectionMatrix.copy(te.projectionMatrix),B.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let St=Be+Ie,pt=M+Ie,w=lt-Tt,g=Ee+(pe-Tt),U=Ge*M/pt*St,K=De*M/pt*St;B.projectionMatrix.makePerspective(w,g,U,K,St,pt),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function G(B,te){if(te===null)B.matrixWorld.copy(B.matrix);else B.matrixWorld.multiplyMatrices(te.matrixWorld,B.matrix);B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(i===null)return;let{near:te,far:ee}=B;if(v.texture!==null){if(v.depthNear>0)te=v.depthNear;if(v.depthFar>0)ee=v.depthFar}if(C.near=S.near=H.near=te,C.far=S.far=H.far=ee,W!==C.near||Z!==C.far)i.updateRenderState({depthNear:C.near,depthFar:C.far}),W=C.near,Z=C.far;C.layers.mask=B.layers.mask|6,H.layers.mask=C.layers.mask&3,S.layers.mask=C.layers.mask&5;let pe=B.parent,Ce=C.cameras;G(C,pe);for(let Pe=0;Pe<Ce.length;Pe++)G(Ce[Pe],pe);if(Ce.length===2)X(C,H,S);else C.projectionMatrix.copy(H.projectionMatrix);re(B,C,pe)};function re(B,te,ee){if(ee===null)B.matrix.copy(te.matrixWorld);else B.matrix.copy(ee.matrixWorld),B.matrix.invert(),B.matrix.multiply(te.matrixWorld);if(B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(te.projectionMatrix),B.projectionMatrixInverse.copy(te.projectionMatrixInverse),B.isPerspectiveCamera)B.fov=Ni*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1}this.getCamera=function(){return C},this.getFoveation=function(){if(d===null&&u===null)return;return o},this.setFoveation=function(B){if(o=B,d!==null)d.fixedFoveation=B;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=B},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(C)},this.getCameraTexture=function(B){return f[B]};let he=null;function We(B,te){if(h=te.getViewerPose(l||r),m=te,h!==null){let ee=h.views;if(u!==null)e.setRenderTargetFramebuffer(x,u.framebuffer),e.setRenderTarget(x);let pe=!1;if(ee.length!==C.cameras.length)C.cameras.length=0,pe=!0;for(let M=0;M<ee.length;M++){let Ge=ee[M],De=null;if(u!==null)De=u.getViewport(Ge);else{let me=c.getViewSubImage(d,Ge);if(De=me.viewport,M===0)e.setRenderTargetTextures(x,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(x)}let Le=b[M];if(Le===void 0)Le=new Ft,Le.layers.enable(M),Le.viewport=new ft,b[M]=Le;if(Le.matrix.fromArray(Ge.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(Ge.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(De.x,De.y,De.width,De.height),M===0)C.matrix.copy(Le.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale);if(pe===!0)C.cameras.push(Le)}let Ce=i.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){c=n.getBinding();let M=c.getDepthInformation(ee[0]);if(M&&M.isValid&&M.texture)v.init(M,i.renderState)}if(Ce&&Ce.includes("camera-access")&&y){e.state.unbindTexture(),c=n.getBinding();for(let M=0;M<ee.length;M++){let Ge=ee[M].camera;if(Ge){let De=f[Ge];if(!De)De=new zr,f[Ge]=De;let Le=c.getCameraImage(Ge);De.sourceTexture=Le}}}}for(let ee=0;ee<T.length;ee++){let pe=D[ee],Ce=T[ee];if(pe!==null&&Ce!==void 0)Ce.update(pe,te,l||r)}if(he)he(B,te);if(te.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:te});m=null}let ge=new Ac;ge.setAnimationLoop(We),this.setAnimationLoop=function(B){he=B},this.dispose=function(){}}}var mi=new dn,gv=new it;function vv(e,t){function n(f,p){if(f.matrixAutoUpdate===!0)f.updateMatrix();p.value.copy(f.matrix)}function i(f,p){if(p.color.getRGB(f.fogColor.value,ko(e)),p.isFog)f.fogNear.value=p.near,f.fogFar.value=p.far;else if(p.isFogExp2)f.fogDensity.value=p.density}function s(f,p,k,x,T){if(p.isMeshBasicMaterial)r(f,p);else if(p.isMeshLambertMaterial)r(f,p);else if(p.isMeshToonMaterial)r(f,p),d(f,p);else if(p.isMeshPhongMaterial)r(f,p),c(f,p);else if(p.isMeshStandardMaterial){if(r(f,p),u(f,p),p.isMeshPhysicalMaterial)m(f,p,T)}else if(p.isMeshMatcapMaterial)r(f,p),y(f,p);else if(p.isMeshDepthMaterial)r(f,p);else if(p.isMeshDistanceMaterial)r(f,p),v(f,p);else if(p.isMeshNormalMaterial)r(f,p);else if(p.isLineBasicMaterial){if(a(f,p),p.isLineDashedMaterial)o(f,p)}else if(p.isPointsMaterial)l(f,p,k,x);else if(p.isSpriteMaterial)h(f,p);else if(p.isShadowMaterial)f.color.value.copy(p.color),f.opacity.value=p.opacity;else if(p.isShaderMaterial)p.uniformsNeedUpdate=!1}function r(f,p){if(f.opacity.value=p.opacity,p.color)f.diffuse.value.copy(p.color);if(p.emissive)f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity);if(p.map)f.map.value=p.map,n(p.map,f.mapTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.bumpMap){if(f.bumpMap.value=p.bumpMap,n(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===qt)f.bumpScale.value*=-1}if(p.normalMap){if(f.normalMap.value=p.normalMap,n(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===qt)f.normalScale.value.negate()}if(p.displacementMap)f.displacementMap.value=p.displacementMap,n(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias;if(p.emissiveMap)f.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,f.emissiveMapTransform);if(p.specularMap)f.specularMap.value=p.specularMap,n(p.specularMap,f.specularMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest;let k=t.get(p),{envMap:x,envMapRotation:T}=k;if(x){if(f.envMap.value=x,mi.copy(T),mi.x*=-1,mi.y*=-1,mi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1)mi.y*=-1,mi.z*=-1;f.envMapRotation.value.setFromMatrix4(gv.makeRotationFromEuler(mi)),f.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio}if(p.lightMap)f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,f.lightMapTransform);if(p.aoMap)f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,f.aoMapTransform)}function a(f,p){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map)f.map.value=p.map,n(p.map,f.mapTransform)}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,k,x){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*k,f.scale.value=x*0.5,p.map)f.map.value=p.map,n(p.map,f.uvTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest}function h(f,p){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map)f.map.value=p.map,n(p.map,f.mapTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest}function c(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,0.0001)}function d(f,p){if(p.gradientMap)f.gradientMap.value=p.gradientMap}function u(f,p){if(f.metalness.value=p.metalness,p.metalnessMap)f.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,f.metalnessMapTransform);if(f.roughness.value=p.roughness,p.roughnessMap)f.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,f.roughnessMapTransform);if(p.envMap)f.envMapIntensity.value=p.envMapIntensity}function m(f,p,k){if(f.ior.value=p.ior,p.sheen>0){if(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap)f.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,f.sheenColorMapTransform);if(p.sheenRoughnessMap)f.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,f.sheenRoughnessMapTransform)}if(p.clearcoat>0){if(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap)f.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,f.clearcoatMapTransform);if(p.clearcoatRoughnessMap)f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform);if(p.clearcoatNormalMap){if(f.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qt)f.clearcoatNormalScale.value.negate()}}if(p.dispersion>0)f.dispersion.value=p.dispersion;if(p.iridescence>0){if(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap)f.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,f.iridescenceMapTransform);if(p.iridescenceThicknessMap)f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform)}if(p.transmission>0){if(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=k.texture,f.transmissionSamplerSize.value.set(k.width,k.height),p.transmissionMap)f.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,f.transmissionMapTransform);if(f.thickness.value=p.thickness,p.thicknessMap)f.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,f.thicknessMapTransform);f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)}if(p.anisotropy>0){if(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap)f.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,f.anisotropyMapTransform)}if(f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap)f.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,f.specularColorMapTransform);if(p.specularIntensityMap)f.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,f.specularIntensityMapTransform)}function y(f,p){if(p.matcap)f.matcap.value=p.matcap}function v(f,p){let k=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(k.matrixWorld),f.nearDistance.value=k.shadow.camera.near,f.farDistance.value=k.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function _v(e,t,n,i){let s={},r={},a=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(k,x){let T=x.program;i.uniformBlockBinding(k,T)}function h(k,x){let T=s[k.id];if(T===void 0)y(k),T=c(k),s[k.id]=T,k.addEventListener("dispose",f);let D=x.program;i.updateUBOMapping(k,D);let E=t.render.frame;if(r[k.id]!==E)u(k),r[k.id]=E}function c(k){let x=d();k.__bindingPointIndex=x;let T=e.createBuffer(),{__size:D,usage:E}=k;return e.bindBuffer(e.UNIFORM_BUFFER,T),e.bufferData(e.UNIFORM_BUFFER,D,E),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,x,T),T}function d(){for(let k=0;k<o;k++)if(a.indexOf(k)===-1)return a.push(k),k;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(k){let x=s[k.id],{uniforms:T,__cache:D}=k;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let E=0,I=T.length;E<I;E++){let H=Array.isArray(T[E])?T[E]:[T[E]];for(let S=0,b=H.length;S<b;S++){let C=H[S];if(m(C,E,S,D)===!0){let W=C.__offset,Z=Array.isArray(C.value)?C.value:[C.value],F=0;for(let Y=0;Y<Z.length;Y++){let V=Z[Y],J=v(V);if(typeof V==="number"||typeof V==="boolean")C.__data[0]=V,e.bufferSubData(e.UNIFORM_BUFFER,W+F,C.__data);else if(V.isMatrix3)C.__data[0]=V.elements[0],C.__data[1]=V.elements[1],C.__data[2]=V.elements[2],C.__data[3]=0,C.__data[4]=V.elements[3],C.__data[5]=V.elements[4],C.__data[6]=V.elements[5],C.__data[7]=0,C.__data[8]=V.elements[6],C.__data[9]=V.elements[7],C.__data[10]=V.elements[8],C.__data[11]=0;else V.toArray(C.__data,F),F+=J.storage/Float32Array.BYTES_PER_ELEMENT}e.bufferSubData(e.UNIFORM_BUFFER,W,C.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(k,x,T,D){let E=k.value,I=x+"_"+T;if(D[I]===void 0){if(typeof E==="number"||typeof E==="boolean")D[I]=E;else D[I]=E.clone();return!0}else{let H=D[I];if(typeof E==="number"||typeof E==="boolean"){if(H!==E)return D[I]=E,!0}else if(H.equals(E)===!1)return H.copy(E),!0}return!1}function y(k){let x=k.uniforms,T=0,D=16;for(let I=0,H=x.length;I<H;I++){let S=Array.isArray(x[I])?x[I]:[x[I]];for(let b=0,C=S.length;b<C;b++){let W=S[b],Z=Array.isArray(W.value)?W.value:[W.value];for(let F=0,Y=Z.length;F<Y;F++){let V=Z[F],J=v(V),A=T%D,X=A%J.boundary,G=A+X;if(T+=X,G!==0&&D-G<J.storage)T+=D-G;W.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=T,T+=J.storage}}}let E=T%D;if(E>0)T+=D-E;return k.__size=T,k.__cache={},this}function v(k){let x={boundary:0,storage:0};if(typeof k==="number"||typeof k==="boolean")x.boundary=4,x.storage=4;else if(k.isVector2)x.boundary=8,x.storage=8;else if(k.isVector3||k.isColor)x.boundary=16,x.storage=12;else if(k.isVector4)x.boundary=16,x.storage=16;else if(k.isMatrix3)x.boundary=48,x.storage=48;else if(k.isMatrix4)x.boundary=64,x.storage=64;else if(k.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",k);return x}function f(k){let x=k.target;x.removeEventListener("dispose",f);let T=a.indexOf(x.__bindingPointIndex);a.splice(T,1),e.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let k in s)e.deleteBuffer(s[k]);a=[],s={},r={}}return{bind:l,update:h,dispose:p}}class el{constructor(e={}){let{canvas:t=Qh(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;let m=new Uint32Array(4),y=new Int32Array(4),v=null,f=null,p=[],k=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,T=!1;this._outputColorSpace=bs;let D=0,E=0,I=null,H=-1,S=null,b=new ft,C=new ft,W=null,Z=new Ke(0),F=0,{width:Y,height:V}=t,J=1,A=null,X=null,G=new ft(0,0,Y,V),re=new ft(0,0,Y,V),he=!1,We=new Cr,ge=!1,B=!1,te=new it,ee=new L,pe=new ft,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function Be(){return I===null?J:1}let M=n;function Ge(_,z){return t.getContext(_,z)}try{let _={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${th}`);if(t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",oe,!1),t.addEventListener("webglcontextcreationerror",ye,!1),M===null){if(M=Ge("webgl2",_),M===null)if(Ge("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let De,Le,me,lt,Ee,Ie,Tt,St,pt,w,g,U,K,Q,j,_e,ae,Me,Ue,se,ue,Te,ke,fe;function je(){if(De=new Um(M),De.init(),Te=new fv(M,De),Le=new Rm(M,De,e,Te),me=new dv(M,De),Le.reversedDepthBuffer&&d)me.buffers.depth.setReversed(!0);lt=new Om(M),Ee=new $g,Ie=new uv(M,De,me,Ee,Le,Te,lt),Tt=new Im(x),St=new Lm(x),pt=new Vu(M),ke=new Em(M,pt),w=new Nm(M,pt,lt,ke),g=new Hm(M,w,pt,lt),Ue=new Bm(M,Le,Ie),_e=new Cm(Ee),U=new Jg(x,Tt,St,De,Le,ke,_e),K=new vv(x,Ee),Q=new ev,j=new av(De),Me=new km(x,Tt,St,me,g,u,o),ae=new hv(x,g,Le),fe=new _v(M,lt,Le,me),se=new Am(M,De,lt),ue=new Fm(M,De,lt),lt.programs=U.programs,x.capabilities=Le,x.extensions=De,x.properties=Ee,x.renderLists=Q,x.shadowMap=ae,x.state=me,x.info=lt}je();let R=new Oc(x,M);this.xr=R,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let _=De.get("WEBGL_lose_context");if(_)_.loseContext()},this.forceContextRestore=function(){let _=De.get("WEBGL_lose_context");if(_)_.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(_){if(_===void 0)return;J=_,this.setSize(Y,V,!1)},this.getSize=function(_){return _.set(Y,V)},this.setSize=function(_,z,N=!0){if(R.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(Y=_,V=z,t.width=Math.floor(_*J),t.height=Math.floor(z*J),N===!0)t.style.width=_+"px",t.style.height=z+"px";this.setViewport(0,0,_,z)},this.getDrawingBufferSize=function(_){return _.set(Y*J,V*J).floor()},this.setDrawingBufferSize=function(_,z,N){Y=_,V=z,J=N,t.width=Math.floor(_*N),t.height=Math.floor(z*N),this.setViewport(0,0,_,z)},this.getCurrentViewport=function(_){return _.copy(b)},this.getViewport=function(_){return _.copy(G)},this.setViewport=function(_,z,N,O){if(_.isVector4)G.set(_.x,_.y,_.z,_.w);else G.set(_,z,N,O);me.viewport(b.copy(G).multiplyScalar(J).round())},this.getScissor=function(_){return _.copy(re)},this.setScissor=function(_,z,N,O){if(_.isVector4)re.set(_.x,_.y,_.z,_.w);else re.set(_,z,N,O);me.scissor(C.copy(re).multiplyScalar(J).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(_){me.setScissorTest(he=_)},this.setOpaqueSort=function(_){A=_},this.setTransparentSort=function(_){X=_},this.getClearColor=function(_){return _.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(_=!0,z=!0,N=!0){let O=0;if(_){let P=!1;if(I!==null){let ie=I.texture.format;P=ie===Ha||ie===Ba||ie===Oa}if(P){let ie=I.texture.type,de=ie===qn||ie===Zi||ie===vs||ie===Xi||ie===Na||ie===Fa,xe=Me.getClearColor(),ve=Me.getClearAlpha(),{r:ze,g:Ne,b:Ae}=xe;if(de)m[0]=ze,m[1]=Ne,m[2]=Ae,m[3]=ve,M.clearBufferuiv(M.COLOR,0,m);else y[0]=ze,y[1]=Ne,y[2]=Ae,y[3]=ve,M.clearBufferiv(M.COLOR,0,y)}else O|=M.COLOR_BUFFER_BIT}if(z)O|=M.DEPTH_BUFFER_BIT;if(N)O|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);M.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",oe,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Me.dispose(),Q.dispose(),j.dispose(),Ee.dispose(),Tt.dispose(),St.dispose(),g.dispose(),ke.dispose(),fe.dispose(),U.dispose(),R.dispose(),R.removeEventListener("sessionstart",gn),R.removeEventListener("sessionend",vn),ei.stop()};function ce(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function oe(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let _=lt.autoReset,z=ae.enabled,N=ae.autoUpdate,O=ae.needsUpdate,P=ae.type;je(),lt.autoReset=_,ae.enabled=z,ae.autoUpdate=N,ae.needsUpdate=O,ae.type=P}function ye(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function ne(_){let z=_.target;z.removeEventListener("dispose",ne),q(z)}function q(_){we(_),Ee.remove(_)}function we(_){let z=Ee.get(_).programs;if(z!==void 0){if(z.forEach(function(N){U.releaseProgram(N)}),_.isShaderMaterial)U.releaseShaderCache(_)}}this.renderBufferDirect=function(_,z,N,O,P,ie){if(z===null)z=Ce;let de=P.isMesh&&P.matrixWorld.determinant()<0,xe=jd(_,z,N,O,P);me.setMaterial(O,de);let ve=N.index,ze=1;if(O.wireframe===!0){if(ve=w.getWireframeAttribute(N),ve===void 0)return;ze=2}let Ne=N.drawRange,Ae=N.attributes.position,Xe=Ne.start*ze,Qe=(Ne.start+Ne.count)*ze;if(ie!==null)Xe=Math.max(Xe,ie.start*ze),Qe=Math.min(Qe,(ie.start+ie.count)*ze);if(ve!==null)Xe=Math.max(Xe,0),Qe=Math.min(Qe,ve.count);else if(Ae!==void 0&&Ae!==null)Xe=Math.max(Xe,0),Qe=Math.min(Qe,Ae.count);let ut=Qe-Xe;if(ut<0||ut===1/0)return;ke.setup(P,O,xe,N,ve);let rt,nt=se;if(ve!==null)rt=pt.get(ve),nt=ue,nt.setIndex(rt);if(P.isMesh)if(O.wireframe===!0)me.setLineWidth(O.wireframeLinewidth*Be()),nt.setMode(M.LINES);else nt.setMode(M.TRIANGLES);else if(P.isLine){let Re=O.linewidth;if(Re===void 0)Re=1;if(me.setLineWidth(Re*Be()),P.isLineSegments)nt.setMode(M.LINES);else if(P.isLineLoop)nt.setMode(M.LINE_LOOP);else nt.setMode(M.LINE_STRIP)}else if(P.isPoints)nt.setMode(M.POINTS);else if(P.isSprite)nt.setMode(M.TRIANGLES);if(P.isBatchedMesh)if(P._multiDrawInstances!==null)Oi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),nt.renderMultiDrawInstances(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount,P._multiDrawInstances);else if(!De.get("WEBGL_multi_draw")){let{_multiDrawStarts:Re,_multiDrawCounts:ht,_multiDrawCount:Ye}=P,jt=ve?pt.get(ve).bytesPerElement:1,xi=Ee.get(O).currentProgram.getUniforms();for(let Zt=0;Zt<Ye;Zt++)xi.setValue(M,"_gl_DrawID",Zt),nt.render(Re[Zt]/jt,ht[Zt])}else nt.renderMultiDraw(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount);else if(P.isInstancedMesh)nt.renderInstances(Xe,ut,P.count);else if(N.isInstancedBufferGeometry){let Re=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,ht=Math.min(N.instanceCount,Re);nt.renderInstances(Xe,ut,ht)}else nt.render(Xe,ut)};function Fe(_,z,N){if(_.transparent===!0&&_.side===Bt&&_.forceSinglePass===!1)_.side=qt,_.needsUpdate=!0,js(_,z,N),_.side=ai,_.needsUpdate=!0,js(_,z,N),_.side=Bt;else js(_,z,N)}this.compile=function(_,z,N=null){if(N===null)N=_;if(f=j.get(N),f.init(z),k.push(f),N.traverseVisible(function(P){if(P.isLight&&P.layers.test(z.layers)){if(f.pushLight(P),P.castShadow)f.pushShadow(P)}}),_!==N)_.traverseVisible(function(P){if(P.isLight&&P.layers.test(z.layers)){if(f.pushLight(P),P.castShadow)f.pushShadow(P)}});f.setupLights();let O=new Set;return _.traverse(function(P){if(!(P.isMesh||P.isPoints||P.isLine||P.isSprite))return;let ie=P.material;if(ie)if(Array.isArray(ie))for(let de=0;de<ie.length;de++){let xe=ie[de];Fe(xe,N,P),O.add(xe)}else Fe(ie,N,P),O.add(ie)}),f=k.pop(),O},this.compileAsync=function(_,z,N=null){let O=this.compile(_,z,N);return new Promise((P)=>{function ie(){if(O.forEach(function(de){if(Ee.get(de).currentProgram.isReady())O.delete(de)}),O.size===0){P(_);return}setTimeout(ie,10)}if(De.get("KHR_parallel_shader_compile")!==null)ie();else setTimeout(ie,10)})};let tt=null;function $e(_){if(tt)tt(_)}function gn(){ei.stop()}function vn(){ei.start()}let ei=new Ac;if(ei.setAnimationLoop($e),typeof self<"u")ei.setContext(self);this.setAnimationLoop=function(_){tt=_,R.setAnimationLoop(_),_===null?ei.stop():ei.start()},R.addEventListener("sessionstart",gn),R.addEventListener("sessionend",vn),this.render=function(_,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(_.matrixWorldAutoUpdate===!0)_.updateMatrixWorld();if(z.parent===null&&z.matrixWorldAutoUpdate===!0)z.updateMatrixWorld();if(R.enabled===!0&&R.isPresenting===!0){if(R.cameraAutoUpdate===!0)R.updateCamera(z);z=R.getCamera()}if(_.isScene===!0)_.onBeforeRender(x,_,z,I);if(f=j.get(_,k.length),f.init(z),k.push(f),te.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),We.setFromProjectionMatrix(te,bo,z.reversedDepth),B=this.localClippingEnabled,ge=_e.init(this.clippingPlanes,B),v=Q.get(_,p.length),v.init(),p.push(v),R.enabled===!0&&R.isPresenting===!0){let ie=x.xr.getDepthSensingMesh();if(ie!==null)sa(ie,z,-1/0,x.sortObjects)}if(sa(_,z,0,x.sortObjects),v.finish(),x.sortObjects===!0)v.sort(A,X);if(Pe=R.enabled===!1||R.isPresenting===!1||R.hasDepthSensing()===!1,Pe)Me.addToRenderList(v,_);if(this.info.render.frame++,ge===!0)_e.beginShadows();let N=f.state.shadowsArray;if(ae.render(N,_,z),ge===!0)_e.endShadows();if(this.info.autoReset===!0)this.info.reset();let O=v.opaque,P=v.transmissive;if(f.setupLights(),z.isArrayCamera){let ie=z.cameras;if(P.length>0)for(let de=0,xe=ie.length;de<xe;de++){let ve=ie[de];Il(O,P,_,ve)}if(Pe)Me.render(_);for(let de=0,xe=ie.length;de<xe;de++){let ve=ie[de];Cl(v,_,ve,ve.viewport)}}else{if(P.length>0)Il(O,P,_,z);if(Pe)Me.render(_);Cl(v,_,z)}if(I!==null&&E===0)Ie.updateMultisampleRenderTarget(I),Ie.updateRenderTargetMipmap(I);if(_.isScene===!0)_.onAfterRender(x,_,z);if(ke.resetDefaultState(),H=-1,S=null,k.pop(),k.length>0){if(f=k[k.length-1],ge===!0)_e.setGlobalState(x.clippingPlanes,f.state.camera)}else f=null;if(p.pop(),p.length>0)v=p[p.length-1];else v=null};function sa(_,z,N,O){if(_.visible===!1)return;if(_.layers.test(z.layers)){if(_.isGroup)N=_.renderOrder;else if(_.isLOD){if(_.autoUpdate===!0)_.update(z)}else if(_.isLight){if(f.pushLight(_),_.castShadow)f.pushShadow(_)}else if(_.isSprite){if(!_.frustumCulled||We.intersectsSprite(_)){if(O)pe.setFromMatrixPosition(_.matrixWorld).applyMatrix4(te);let de=g.update(_),xe=_.material;if(xe.visible)v.push(_,de,xe,N,pe.z,null)}}else if(_.isMesh||_.isLine||_.isPoints){if(!_.frustumCulled||We.intersectsObject(_)){let de=g.update(_),xe=_.material;if(O){if(_.boundingSphere!==void 0){if(_.boundingSphere===null)_.computeBoundingSphere();pe.copy(_.boundingSphere.center)}else{if(de.boundingSphere===null)de.computeBoundingSphere();pe.copy(de.boundingSphere.center)}pe.applyMatrix4(_.matrixWorld).applyMatrix4(te)}if(Array.isArray(xe)){let ve=de.groups;for(let ze=0,Ne=ve.length;ze<Ne;ze++){let Ae=ve[ze],Xe=xe[Ae.materialIndex];if(Xe&&Xe.visible)v.push(_,de,Xe,N,pe.z,Ae)}}else if(xe.visible)v.push(_,de,xe,N,pe.z,null)}}}let ie=_.children;for(let de=0,xe=ie.length;de<xe;de++)sa(ie[de],z,N,O)}function Cl(_,z,N,O){let{opaque:P,transmissive:ie,transparent:de}=_;if(f.setupLightsView(N),ge===!0)_e.setGlobalState(x.clippingPlanes,N);if(O)me.viewport(b.copy(O));if(P.length>0)Vs(P,z,N);if(ie.length>0)Vs(ie,z,N);if(de.length>0)Vs(de,z,N);me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Il(_,z,N,O){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;if(f.state.transmissionRenderTarget[O.id]===void 0)f.state.transmissionRenderTarget[O.id]=new zn(1,1,{generateMipmaps:!0,type:De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float")?_s:qn,minFilter:ji,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace});let ie=f.state.transmissionRenderTarget[O.id],de=O.viewport||b;ie.setSize(de.z*x.transmissionResolutionScale,de.w*x.transmissionResolutionScale);let xe=x.getRenderTarget(),ve=x.getActiveCubeFace(),ze=x.getActiveMipmapLevel();if(x.setRenderTarget(ie),x.getClearColor(Z),F=x.getClearAlpha(),F<1)x.setClearColor(16777215,0.5);if(x.clear(),Pe)Me.render(N);let Ne=x.toneMapping;x.toneMapping=un;let Ae=O.viewport;if(O.viewport!==void 0)O.viewport=void 0;if(f.setupLightsView(O),ge===!0)_e.setGlobalState(x.clippingPlanes,O);if(Vs(_,N,O),Ie.updateMultisampleRenderTarget(ie),Ie.updateRenderTargetMipmap(ie),De.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Qe=0,ut=z.length;Qe<ut;Qe++){let rt=z[Qe],{object:nt,geometry:Re,material:ht,group:Ye}=rt;if(ht.side===Bt&&nt.layers.test(O.layers)){let jt=ht.side;ht.side=qt,ht.needsUpdate=!0,zl(nt,N,O,Re,ht,Ye),ht.side=jt,ht.needsUpdate=!0,Xe=!0}}if(Xe===!0)Ie.updateMultisampleRenderTarget(ie),Ie.updateRenderTargetMipmap(ie)}if(x.setRenderTarget(xe,ve,ze),x.setClearColor(Z,F),Ae!==void 0)O.viewport=Ae;x.toneMapping=Ne}function Vs(_,z,N){let O=z.isScene===!0?z.overrideMaterial:null;for(let P=0,ie=_.length;P<ie;P++){let de=_[P],{object:xe,geometry:ve,group:ze,material:Ne}=de;if(Ne.allowOverride===!0&&O!==null)Ne=O;if(xe.layers.test(N.layers))zl(xe,z,N,ve,Ne,ze)}}function zl(_,z,N,O,P,ie){if(_.onBeforeRender(x,z,N,O,P,ie),_.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),P.onBeforeRender(x,z,N,O,_,ie),P.transparent===!0&&P.side===Bt&&P.forceSinglePass===!1)P.side=qt,P.needsUpdate=!0,x.renderBufferDirect(N,z,O,P,_,ie),P.side=ai,P.needsUpdate=!0,x.renderBufferDirect(N,z,O,P,_,ie),P.side=Bt;else x.renderBufferDirect(N,z,O,P,_,ie);_.onAfterRender(x,z,N,O,P,ie)}function js(_,z,N){if(z.isScene!==!0)z=Ce;let O=Ee.get(_),P=f.state.lights,ie=f.state.shadowsArray,de=P.state.version,xe=U.getParameters(_,P.state,ie,z,N),ve=U.getProgramCacheKey(xe),ze=O.programs;if(O.environment=_.isMeshStandardMaterial?z.environment:null,O.fog=z.fog,O.envMap=(_.isMeshStandardMaterial?St:Tt).get(_.envMap||O.environment),O.envMapRotation=O.environment!==null&&_.envMap===null?z.environmentRotation:_.envMapRotation,ze===void 0)_.addEventListener("dispose",ne),ze=new Map,O.programs=ze;let Ne=ze.get(ve);if(Ne!==void 0){if(O.currentProgram===Ne&&O.lightsStateVersion===de)return Dl(_,xe),Ne}else xe.uniforms=U.getUniforms(_),_.onBeforeCompile(xe,x),Ne=U.acquireProgram(xe,ve),ze.set(ve,Ne),O.uniforms=xe.uniforms;let Ae=O.uniforms;if(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)Ae.clippingPlanes=_e.uniform;if(Dl(_,xe),O.needsLights=Xd(_),O.lightsStateVersion=de,O.needsLights)Ae.ambientLightColor.value=P.state.ambient,Ae.lightProbe.value=P.state.probe,Ae.directionalLights.value=P.state.directional,Ae.directionalLightShadows.value=P.state.directionalShadow,Ae.spotLights.value=P.state.spot,Ae.spotLightShadows.value=P.state.spotShadow,Ae.rectAreaLights.value=P.state.rectArea,Ae.ltc_1.value=P.state.rectAreaLTC1,Ae.ltc_2.value=P.state.rectAreaLTC2,Ae.pointLights.value=P.state.point,Ae.pointLightShadows.value=P.state.pointShadow,Ae.hemisphereLights.value=P.state.hemi,Ae.directionalShadowMap.value=P.state.directionalShadowMap,Ae.directionalShadowMatrix.value=P.state.directionalShadowMatrix,Ae.spotShadowMap.value=P.state.spotShadowMap,Ae.spotLightMatrix.value=P.state.spotLightMatrix,Ae.spotLightMap.value=P.state.spotLightMap,Ae.pointShadowMap.value=P.state.pointShadowMap,Ae.pointShadowMatrix.value=P.state.pointShadowMatrix;return O.currentProgram=Ne,O.uniformsList=null,Ne}function Pl(_){if(_.uniformsList===null){let z=_.currentProgram.getUniforms();_.uniformsList=Ps.seqWithValue(z.seq,_.uniforms)}return _.uniformsList}function Dl(_,z){let N=Ee.get(_);N.outputColorSpace=z.outputColorSpace,N.batching=z.batching,N.batchingColor=z.batchingColor,N.instancing=z.instancing,N.instancingColor=z.instancingColor,N.instancingMorph=z.instancingMorph,N.skinning=z.skinning,N.morphTargets=z.morphTargets,N.morphNormals=z.morphNormals,N.morphColors=z.morphColors,N.morphTargetsCount=z.morphTargetsCount,N.numClippingPlanes=z.numClippingPlanes,N.numIntersection=z.numClipIntersection,N.vertexAlphas=z.vertexAlphas,N.vertexTangents=z.vertexTangents,N.toneMapping=z.toneMapping}function jd(_,z,N,O,P){if(z.isScene!==!0)z=Ce;Ie.resetTextureUnits();let ie=z.fog,de=O.isMeshStandardMaterial?z.environment:null,xe=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:xs,ve=(O.isMeshStandardMaterial?St:Tt).get(O.envMap||de),ze=O.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,Ne=!!N.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Ae=!!N.morphAttributes.position,Xe=!!N.morphAttributes.normal,Qe=!!N.morphAttributes.color,ut=un;if(O.toneMapped){if(I===null||I.isXRRenderTarget===!0)ut=x.toneMapping}let rt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,nt=rt!==void 0?rt.length:0,Re=Ee.get(O),ht=f.state.lights;if(ge===!0){if(B===!0||_!==S){let Ut=_===S&&O.id===H;_e.setState(O,_,Ut)}}let Ye=!1;if(O.version===Re.__version){if(Re.needsLights&&Re.lightsStateVersion!==ht.state.version)Ye=!0;else if(Re.outputColorSpace!==xe)Ye=!0;else if(P.isBatchedMesh&&Re.batching===!1)Ye=!0;else if(!P.isBatchedMesh&&Re.batching===!0)Ye=!0;else if(P.isBatchedMesh&&Re.batchingColor===!0&&P.colorTexture===null)Ye=!0;else if(P.isBatchedMesh&&Re.batchingColor===!1&&P.colorTexture!==null)Ye=!0;else if(P.isInstancedMesh&&Re.instancing===!1)Ye=!0;else if(!P.isInstancedMesh&&Re.instancing===!0)Ye=!0;else if(P.isSkinnedMesh&&Re.skinning===!1)Ye=!0;else if(!P.isSkinnedMesh&&Re.skinning===!0)Ye=!0;else if(P.isInstancedMesh&&Re.instancingColor===!0&&P.instanceColor===null)Ye=!0;else if(P.isInstancedMesh&&Re.instancingColor===!1&&P.instanceColor!==null)Ye=!0;else if(P.isInstancedMesh&&Re.instancingMorph===!0&&P.morphTexture===null)Ye=!0;else if(P.isInstancedMesh&&Re.instancingMorph===!1&&P.morphTexture!==null)Ye=!0;else if(Re.envMap!==ve)Ye=!0;else if(O.fog===!0&&Re.fog!==ie)Ye=!0;else if(Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==_e.numPlanes||Re.numIntersection!==_e.numIntersection))Ye=!0;else if(Re.vertexAlphas!==ze)Ye=!0;else if(Re.vertexTangents!==Ne)Ye=!0;else if(Re.morphTargets!==Ae)Ye=!0;else if(Re.morphNormals!==Xe)Ye=!0;else if(Re.morphColors!==Qe)Ye=!0;else if(Re.toneMapping!==ut)Ye=!0;else if(Re.morphTargetsCount!==nt)Ye=!0}else Ye=!0,Re.__version=O.version;let jt=Re.currentProgram;if(Ye===!0)jt=js(O,z,P);let xi=!1,Zt=!1,rs=!1,ct=jt.getUniforms(),Qt=Re.uniforms;if(me.useProgram(jt.program))xi=!0,Zt=!0,rs=!0;if(O.id!==H)H=O.id,Zt=!0;if(xi||S!==_){if(me.buffers.depth.getReversed()&&_.reversedDepth!==!0)_._reversedDepth=!0,_.updateProjectionMatrix();ct.setValue(M,"projectionMatrix",_.projectionMatrix),ct.setValue(M,"viewMatrix",_.matrixWorldInverse);let Gt=ct.map.cameraPosition;if(Gt!==void 0)Gt.setValue(M,ee.setFromMatrixPosition(_.matrixWorld));if(Le.logarithmicDepthBuffer)ct.setValue(M,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2));if(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)ct.setValue(M,"isOrthographic",_.isOrthographicCamera===!0);if(S!==_)S=_,Zt=!0,rs=!0}if(P.isSkinnedMesh){ct.setOptional(M,P,"bindMatrix"),ct.setOptional(M,P,"bindMatrixInverse");let Ut=P.skeleton;if(Ut){if(Ut.boneTexture===null)Ut.computeBoneTexture();ct.setValue(M,"boneTexture",Ut.boneTexture,Ie)}}if(P.isBatchedMesh){if(ct.setOptional(M,P,"batchingTexture"),ct.setValue(M,"batchingTexture",P._matricesTexture,Ie),ct.setOptional(M,P,"batchingIdTexture"),ct.setValue(M,"batchingIdTexture",P._indirectTexture,Ie),ct.setOptional(M,P,"batchingColorTexture"),P._colorsTexture!==null)ct.setValue(M,"batchingColorTexture",P._colorsTexture,Ie)}let en=N.morphAttributes;if(en.position!==void 0||en.normal!==void 0||en.color!==void 0)Ue.update(P,N,jt);if(Zt||Re.receiveShadow!==P.receiveShadow)Re.receiveShadow=P.receiveShadow,ct.setValue(M,"receiveShadow",P.receiveShadow);if(O.isMeshGouraudMaterial&&O.envMap!==null)Qt.envMap.value=ve,Qt.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1;if(O.isMeshStandardMaterial&&O.envMap===null&&z.environment!==null)Qt.envMapIntensity.value=z.environmentIntensity;if(Zt){if(ct.setValue(M,"toneMappingExposure",x.toneMappingExposure),Re.needsLights)Zd(Qt,rs);if(ie&&O.fog===!0)K.refreshFogUniforms(Qt,ie);K.refreshMaterialUniforms(Qt,O,J,V,f.state.transmissionRenderTarget[_.id]),Ps.upload(M,Pl(Re),Qt,Ie)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0)Ps.upload(M,Pl(Re),Qt,Ie),O.uniformsNeedUpdate=!1;if(O.isSpriteMaterial)ct.setValue(M,"center",P.center);if(ct.setValue(M,"modelViewMatrix",P.modelViewMatrix),ct.setValue(M,"normalMatrix",P.normalMatrix),ct.setValue(M,"modelMatrix",P.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){let Ut=O.uniformsGroups;for(let Gt=0,ra=Ut.length;Gt<ra;Gt++){let ti=Ut[Gt];fe.update(ti,jt),fe.bind(ti,jt)}}return jt}function Zd(_,z){_.ambientLightColor.needsUpdate=z,_.lightProbe.needsUpdate=z,_.directionalLights.needsUpdate=z,_.directionalLightShadows.needsUpdate=z,_.pointLights.needsUpdate=z,_.pointLightShadows.needsUpdate=z,_.spotLights.needsUpdate=z,_.spotLightShadows.needsUpdate=z,_.rectAreaLights.needsUpdate=z,_.hemisphereLights.needsUpdate=z}function Xd(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(_,z,N){let O=Ee.get(_);if(O.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1)O.__useRenderToTexture=!1;Ee.get(_.texture).__webglTexture=z,Ee.get(_.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:N,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,z){let N=Ee.get(_);N.__webglFramebuffer=z,N.__useDefaultFramebuffer=z===void 0};let Kd=M.createFramebuffer();this.setRenderTarget=function(_,z=0,N=0){I=_,D=z,E=N;let O=!0,P=null,ie=!1,de=!1;if(_){let ve=Ee.get(_);if(ve.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(M.FRAMEBUFFER,null),O=!1;else if(ve.__webglFramebuffer===void 0)Ie.setupRenderTarget(_);else if(ve.__hasExternalTextures)Ie.rebindTextures(_,Ee.get(_.texture).__webglTexture,Ee.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Ae=_.depthTexture;if(ve.__boundDepthTexture!==Ae){if(Ae!==null&&Ee.has(Ae)&&(_.width!==Ae.image.width||_.height!==Ae.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(_)}}let ze=_.texture;if(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)de=!0;let Ne=Ee.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget){if(Array.isArray(Ne[z]))P=Ne[z][N];else P=Ne[z];ie=!0}else if(_.samples>0&&Ie.useMultisampledRTT(_)===!1)P=Ee.get(_).__webglMultisampledFramebuffer;else if(Array.isArray(Ne))P=Ne[N];else P=Ne;b.copy(_.viewport),C.copy(_.scissor),W=_.scissorTest}else b.copy(G).multiplyScalar(J).floor(),C.copy(re).multiplyScalar(J).floor(),W=he;if(N!==0)P=Kd;if(me.bindFramebuffer(M.FRAMEBUFFER,P)&&O)me.drawBuffers(_,P);if(me.viewport(b),me.scissor(C),me.setScissorTest(W),ie){let ve=Ee.get(_.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+z,ve.__webglTexture,N)}else if(de){let ve=z;for(let ze=0;ze<_.textures.length;ze++){let Ne=Ee.get(_.textures[ze]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+ze,Ne.__webglTexture,N,ve)}}else if(_!==null&&N!==0){let ve=Ee.get(_.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,ve.__webglTexture,N)}H=-1},this.readRenderTargetPixels=function(_,z,N,O,P,ie,de,xe=0){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Ee.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&de!==void 0)ve=ve[de];if(ve){me.bindFramebuffer(M.FRAMEBUFFER,ve);try{let ze=_.textures[xe],{format:Ne,type:Ae}=ze;if(!Le.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(z>=0&&z<=_.width-O&&(N>=0&&N<=_.height-P)){if(_.textures.length>1)M.readBuffer(M.COLOR_ATTACHMENT0+xe);M.readPixels(z,N,O,P,Te.convert(Ne),Te.convert(Ae),ie)}}finally{let ze=I!==null?Ee.get(I).__webglFramebuffer:null;me.bindFramebuffer(M.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(_,z,N,O,P,ie,de,xe=0){if(!(_&&_.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Ee.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&de!==void 0)ve=ve[de];if(ve)if(z>=0&&z<=_.width-O&&(N>=0&&N<=_.height-P)){me.bindFramebuffer(M.FRAMEBUFFER,ve);let ze=_.textures[xe],{format:Ne,type:Ae}=ze;if(!Le.textureFormatReadable(Ne))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(Ae))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=M.createBuffer();if(M.bindBuffer(M.PIXEL_PACK_BUFFER,Xe),M.bufferData(M.PIXEL_PACK_BUFFER,ie.byteLength,M.STREAM_READ),_.textures.length>1)M.readBuffer(M.COLOR_ATTACHMENT0+xe);M.readPixels(z,N,O,P,Te.convert(Ne),Te.convert(Ae),0);let Qe=I!==null?Ee.get(I).__webglFramebuffer:null;me.bindFramebuffer(M.FRAMEBUFFER,Qe);let ut=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await ec(M,ut,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,Xe),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,ie),M.deleteBuffer(Xe),M.deleteSync(ut),ie}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,z=null,N=0){let O=Math.pow(2,-N),P=Math.floor(_.image.width*O),ie=Math.floor(_.image.height*O),de=z!==null?z.x:0,xe=z!==null?z.y:0;Ie.setTexture2D(_,0),M.copyTexSubImage2D(M.TEXTURE_2D,N,0,0,de,xe,P,ie),me.unbindTexture()};let qd=M.createFramebuffer(),Yd=M.createFramebuffer();if(this.copyTextureToTexture=function(_,z,N=null,O=null,P=0,ie=null){if(ie===null)if(P!==0)Oi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=P,P=0;else ie=0;let de,xe,ve,ze,Ne,Ae,Xe,Qe,ut,rt=_.isCompressedTexture?_.mipmaps[ie]:_.image;if(N!==null)de=N.max.x-N.min.x,xe=N.max.y-N.min.y,ve=N.isBox3?N.max.z-N.min.z:1,ze=N.min.x,Ne=N.min.y,Ae=N.isBox3?N.min.z:0;else{let en=Math.pow(2,-P);if(de=Math.floor(rt.width*en),xe=Math.floor(rt.height*en),_.isDataArrayTexture)ve=rt.depth;else if(_.isData3DTexture)ve=Math.floor(rt.depth*en);else ve=1;ze=0,Ne=0,Ae=0}if(O!==null)Xe=O.x,Qe=O.y,ut=O.z;else Xe=0,Qe=0,ut=0;let nt=Te.convert(z.format),Re=Te.convert(z.type),ht;if(z.isData3DTexture)Ie.setTexture3D(z,0),ht=M.TEXTURE_3D;else if(z.isDataArrayTexture||z.isCompressedArrayTexture)Ie.setTexture2DArray(z,0),ht=M.TEXTURE_2D_ARRAY;else Ie.setTexture2D(z,0),ht=M.TEXTURE_2D;M.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,z.flipY),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),M.pixelStorei(M.UNPACK_ALIGNMENT,z.unpackAlignment);let Ye=M.getParameter(M.UNPACK_ROW_LENGTH),jt=M.getParameter(M.UNPACK_IMAGE_HEIGHT),xi=M.getParameter(M.UNPACK_SKIP_PIXELS),Zt=M.getParameter(M.UNPACK_SKIP_ROWS),rs=M.getParameter(M.UNPACK_SKIP_IMAGES);M.pixelStorei(M.UNPACK_ROW_LENGTH,rt.width),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,rt.height),M.pixelStorei(M.UNPACK_SKIP_PIXELS,ze),M.pixelStorei(M.UNPACK_SKIP_ROWS,Ne),M.pixelStorei(M.UNPACK_SKIP_IMAGES,Ae);let ct=_.isDataArrayTexture||_.isData3DTexture,Qt=z.isDataArrayTexture||z.isData3DTexture;if(_.isDepthTexture){let en=Ee.get(_),Ut=Ee.get(z),Gt=Ee.get(en.__renderTarget),ra=Ee.get(Ut.__renderTarget);me.bindFramebuffer(M.READ_FRAMEBUFFER,Gt.__webglFramebuffer),me.bindFramebuffer(M.DRAW_FRAMEBUFFER,ra.__webglFramebuffer);for(let ti=0;ti<ve;ti++){if(ct)M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Ee.get(_).__webglTexture,P,Ae+ti),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Ee.get(z).__webglTexture,ie,ut+ti);M.blitFramebuffer(ze,Ne,de,xe,Xe,Qe,de,xe,M.DEPTH_BUFFER_BIT,M.NEAREST)}me.bindFramebuffer(M.READ_FRAMEBUFFER,null),me.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(P!==0||_.isRenderTargetTexture||Ee.has(_)){let en=Ee.get(_),Ut=Ee.get(z);me.bindFramebuffer(M.READ_FRAMEBUFFER,qd),me.bindFramebuffer(M.DRAW_FRAMEBUFFER,Yd);for(let Gt=0;Gt<ve;Gt++){if(ct)M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,en.__webglTexture,P,Ae+Gt);else M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,en.__webglTexture,P);if(Qt)M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Ut.__webglTexture,ie,ut+Gt);else M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,Ut.__webglTexture,ie);if(P!==0)M.blitFramebuffer(ze,Ne,de,xe,Xe,Qe,de,xe,M.COLOR_BUFFER_BIT,M.NEAREST);else if(Qt)M.copyTexSubImage3D(ht,ie,Xe,Qe,ut+Gt,ze,Ne,de,xe);else M.copyTexSubImage2D(ht,ie,Xe,Qe,ze,Ne,de,xe)}me.bindFramebuffer(M.READ_FRAMEBUFFER,null),me.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(Qt)if(_.isDataTexture||_.isData3DTexture)M.texSubImage3D(ht,ie,Xe,Qe,ut,de,xe,ve,nt,Re,rt.data);else if(z.isCompressedArrayTexture)M.compressedTexSubImage3D(ht,ie,Xe,Qe,ut,de,xe,ve,nt,rt.data);else M.texSubImage3D(ht,ie,Xe,Qe,ut,de,xe,ve,nt,Re,rt);else if(_.isDataTexture)M.texSubImage2D(M.TEXTURE_2D,ie,Xe,Qe,de,xe,nt,Re,rt.data);else if(_.isCompressedTexture)M.compressedTexSubImage2D(M.TEXTURE_2D,ie,Xe,Qe,rt.width,rt.height,nt,rt.data);else M.texSubImage2D(M.TEXTURE_2D,ie,Xe,Qe,de,xe,nt,Re,rt);if(M.pixelStorei(M.UNPACK_ROW_LENGTH,Ye),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,jt),M.pixelStorei(M.UNPACK_SKIP_PIXELS,xi),M.pixelStorei(M.UNPACK_SKIP_ROWS,Zt),M.pixelStorei(M.UNPACK_SKIP_IMAGES,rs),ie===0&&z.generateMipmaps)M.generateMipmap(ht);me.unbindTexture()},this.initRenderTarget=function(_){if(Ee.get(_).__webglFramebuffer===void 0)Ie.setupRenderTarget(_)},this.initTexture=function(_){if(_.isCubeTexture)Ie.setTextureCube(_,0);else if(_.isData3DTexture)Ie.setTexture3D(_,0);else if(_.isDataArrayTexture||_.isCompressedArrayTexture)Ie.setTexture2DArray(_,0);else Ie.setTexture2D(_,0);me.unbindTexture()},this.resetState=function(){D=0,E=0,I=null,me.reset(),ke.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bo}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}}var Bc={type:"change"},nl={type:"start"},Gc={type:"end"},Gr=new qi,Hc=new cn,yv=Math.cos(70*So.DEG2RAD),bt=new L,Wt=2*Math.PI,et={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},tl=0.000001;class il extends Ur{constructor(e,t=null){super(e,t);if(this.state=et.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Zn.ROTATE,MIDDLE:Zn.DOLLY,RIGHT:Zn.PAN},this.touches={ONE:Xn.ROTATE,TWO:Xn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new fn,this._lastTargetPosition=new L,this._quat=new fn().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Is,this._sphericalDelta=new Is,this._scale=1,this._panOffset=new L,this._rotateStart=new Oe,this._rotateEnd=new Oe,this._rotateDelta=new Oe,this._panStart=new Oe,this._panEnd=new Oe,this._panDelta=new Oe,this._dollyStart=new Oe,this._dollyEnd=new Oe,this._dollyDelta=new Oe,this._dollyDirection=new L,this._mouse=new Oe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=xv.bind(this),this._onPointerDown=bv.bind(this),this._onPointerUp=Sv.bind(this),this._onContextMenu=Rv.bind(this),this._onMouseWheel=Tv.bind(this),this._onKeyDown=kv.bind(this),this._onTouchStart=Ev.bind(this),this._onTouchMove=Av.bind(this),this._onMouseDown=wv.bind(this),this._onMouseMove=Mv.bind(this),this._interceptControlDown=Cv.bind(this),this._interceptControlUp=Iv.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Bc),this.update(),this.state=et.NONE}update(e=null){let t=this.object.position;if(bt.copy(t).sub(this.target),bt.applyQuaternion(this._quat),this._spherical.setFromVector3(bt),this.autoRotate&&this.state===et.NONE)this._rotateLeft(this._getAutoRotationAngle(e));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;if(isFinite(n)&&isFinite(i)){if(n<-Math.PI)n+=Wt;else if(n>Math.PI)n-=Wt;if(i<-Math.PI)i+=Wt;else if(i>Math.PI)i-=Wt;if(n<=i)this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(bt.setFromSpherical(this._spherical),bt.applyQuaternion(this._quatInverse),t.copy(this.target).add(bt),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let a=bt.length();r=this._clampDistance(a*this._scale);let o=a-r;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),s=!!o}else if(this.object.isOrthographicCamera){let a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=o!==this.object.zoom;let l=new L(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),r=bt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(r!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position);else if(Gr.origin.copy(this.object.position),Gr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Gr.direction))<yv)this.object.lookAt(this.target);else Hc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Gr.intersectPlane(Hc,this.target)}else if(this.object.isOrthographicCamera){let r=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom)this.object.updateProjectionMatrix(),s=!0}if(this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>tl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>tl||this._lastTargetPosition.distanceToSquared(this.target)>tl)return this.dispatchEvent(Bc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(e){if(e!==null)return Wt/60*this.autoRotateSpeed*e;else return Wt/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*0.01);return Math.pow(0.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){bt.setFromMatrixColumn(t,0),bt.multiplyScalar(-e),this._panOffset.add(bt)}_panUp(e,t){if(this.screenSpacePanning===!0)bt.setFromMatrixColumn(t,1);else bt.setFromMatrixColumn(t,0),bt.crossVectors(this.object.up,bt);bt.multiplyScalar(e),this._panOffset.add(bt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;bt.copy(i).sub(this.target);let s=bt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,s=t-n.top,{width:r,height:a}=n;this._mouse.x=i/r*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Wt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Wt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){if(this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){if(this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0)this._dollyIn(this._getZoomScale(e.deltaY));else if(e.deltaY>0)this._dollyOut(this._getZoomScale(e.deltaY));this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(Wt*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);t=!0;break;case this.keys.BOTTOM:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(-Wt*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);t=!0;break;case this.keys.LEFT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(Wt*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);t=!0;break;case this.keys.RIGHT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(-Wt*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);t=!0;break}if(t)e.preventDefault(),this.update()}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enablePan)this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enableRotate)this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=0.5*(e.pageX+n.x),s=0.5*(e.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Wt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Wt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*0.5,a=(e.pageY+t.y)*0.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enablePan)this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enableRotate)this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];if(t===void 0)t=new Oe,this._pointerPositions[e.pointerId]=t;t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}if(e.ctrlKey&&!this._controlActive)n.deltaY*=10;return n}}function bv(e){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(e))return;if(this._addPointer(e),e.pointerType==="touch")this._onTouchStart(e);else this._onMouseDown(e)}function xv(e){if(this.enabled===!1)return;if(e.pointerType==="touch")this._onTouchMove(e);else this._onMouseMove(e)}function Sv(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Gc),this.state=et.NONE;break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function wv(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Zn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=et.DOLLY;break;case Zn.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=et.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=et.ROTATE}break;case Zn.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=et.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=et.PAN}break;default:this.state=et.NONE}if(this.state!==et.NONE)this.dispatchEvent(nl)}function Mv(e){switch(this.state){case et.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case et.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case et.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function Tv(e){if(this.enabled===!1||this.enableZoom===!1||this.state!==et.NONE)return;e.preventDefault(),this.dispatchEvent(nl),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Gc)}function kv(e){if(this.enabled===!1)return;this._handleKeyDown(e)}function Ev(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case Xn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=et.TOUCH_ROTATE;break;case Xn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=et.TOUCH_PAN;break;default:this.state=et.NONE}break;case 2:switch(this.touches.TWO){case Xn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=et.TOUCH_DOLLY_PAN;break;case Xn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=et.TOUCH_DOLLY_ROTATE;break;default:this.state=et.NONE}break;default:this.state=et.NONE}if(this.state!==et.NONE)this.dispatchEvent(nl)}function Av(e){switch(this._trackPointer(e),this.state){case et.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case et.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case et.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case et.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=et.NONE}}function Rv(e){if(this.enabled===!1)return;e.preventDefault()}function Cv(e){if(e.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function Iv(e){if(e.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function rl(e,t,n){let i=e.length,s=new Uint32Array(2*i),r=new Float32Array(6*i),a=[];return e.forEach(([o,l,h],c)=>{let d=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let u=o;u<o+l;u++)for(let m=0,y=3*(n?n[u]:u);m<3;m++){let v=t[y+m];if(v<d[m])d[m]=v;if(v>d[m+3])d[m+3]=v}s[2*c]=o,s[2*c+1]=l,r.set(d,6*c),a.push(h)}),{n:i,at:s,box:r,id:a}}var sl=new it,Wc=new Oe,_i=new Lr,Dn=new L,zt=new L,Wr=new L;function zv(e,t,n){let i=0,s=n;for(let r=0;r<3;r++){let a=r?r===1?Dn.y:Dn.z:Dn.x,o=r?r===1?zt.y:zt.z:zt.x,l=e[6*t+r]-0.000001,h=e[6*t+r+3]+0.000001;if(Math.abs(o)<0.000000000001){if(a<l||a>h)return 1/0;continue}let c=(l-a)/o,d=(h-a)/o;if(c<d){if(c>i)i=c;if(d<s)s=d}else{if(d>i)i=d;if(c<s)s=c}if(i>s)return 1/0}return i}function Vr(e,t,n,i,s){let r=e[t],a=e[t+1],o=e[t+2],l=e[n]-r,h=e[n+1]-a,c=e[n+2]-o,d=e[i]-r,u=e[i+1]-a,m=e[i+2]-o,y=zt.y*m-zt.z*u,v=zt.z*d-zt.x*m,f=zt.x*u-zt.y*d,p=l*y+h*v+c*f;if(s?Math.abs(p)<0.00000000000000000001:p<0.00000000000000000001)return 1/0;let k=Dn.x-r,x=Dn.y-a,T=Dn.z-o,D=(k*y+x*v+T*f)/p;if(D<0||D>1)return 1/0;let E=x*c-T*h,I=T*l-k*c,H=k*h-x*l,S=(zt.x*E+zt.y*I+zt.z*H)/p;if(S<0||D+S>1)return 1/0;return(d*E+u*I+m*H)/p}function Vc({ren:e,cam:t,orb:n,roots:i,seen:s=()=>!0,front:r=()=>null,text:a,wide:o=()=>!1,redraw:l,tip:h}){let c=e.domElement,d=new Map,u=new Map,m=new Map,y=null,v=0,f=0,p=0,k=0,x=null,T=!1,D=null,E=(A)=>{for(let X=A;X;X=X.parent)if(!X.visible)return!1;return!0},I=()=>D||=i.flatMap((A)=>{let X=[];return A.traverse((G)=>{if(G.isMesh&&!G.userData.over&&!G.userData.mute)X.push(G)}),X});function H(A,X){t.updateMatrixWorld();for(let B of i)B.updateMatrixWorld();let G=c.getBoundingClientRect();Wc.set((A-G.left)/G.width*2-1,1-(X-G.top)/G.height*2),_i.setFromCamera(Wc,t);let re=1/0,he=null;for(let B of I()){if(B.material.transparent||!E(B))continue;let te=B.geometry,ee=te.attributes.position.array,pe=B.userData.parts,Ce=B.material.side===Bt;sl.copy(B.matrixWorld).invert(),Dn.copy(_i.ray.origin).applyMatrix4(sl);{let Be=sl.elements,M=_i.ray.direction;zt.set(Be[0]*M.x+Be[4]*M.y+Be[8]*M.z,Be[1]*M.x+Be[5]*M.y+Be[9]*M.z,Be[2]*M.x+Be[6]*M.y+Be[10]*M.z)}let Pe=(Be,M)=>{if(Be>t.near&&Be<re&&s(B,Wr.copy(_i.ray.direction).multiplyScalar(Be).add(_i.ray.origin)))re=Be,he={m:B,who:M}};if(pe){let Be=te.index?.array;for(let M=0;M<pe.n;M++)if(zv(pe.box,M,re)<re)for(let Ge=pe.at[2*M],De=Ge+pe.at[2*M+1];Ge<De;Ge+=3)Pe(Be?Vr(ee,3*Be[Ge],3*Be[Ge+1],3*Be[Ge+2],Ce):Vr(ee,3*Ge,3*Ge+3,3*Ge+6,Ce),pe.id[M])}else{if(!te.boundingSphere)te.computeBoundingSphere();let Be=te.boundingSphere,M=Wr.copy(Be.center).sub(Dn).dot(zt)/zt.lengthSq();if(Wr.copy(zt).multiplyScalar(M).add(Dn).distanceToSquared(Be.center)>Be.radius**2)continue;let Ge=te.index?.array,De=te.drawRange,Le=Math.min(Ge?Ge.length:ee.length/3,De.start+De.count);for(let me=De.start;me+2<Le;me+=3)Pe(Ge?Vr(ee,3*Ge[me],3*Ge[me+1],3*Ge[me+2],Ce):Vr(ee,3*me,3*me+3,3*me+6,Ce),null)}}if(!he)return null;let We=he.who??S(he.m),ge=r(We,Wr.copy(_i.ray.direction).multiplyScalar(re).add(_i.ray.origin),t.position);return ge?{m:he.m,who:ge,id:ge}:{...he,id:We}}let S=(A)=>A.userData.help||A.userData.layer;function b(A,X){let G=new Jt;for(let B in A.geometry.attributes)if(B==="position")G.setAttribute(B,A.geometry.attributes[B]);if(G.setIndex(A.geometry.index),!X)G.setDrawRange(A.geometry.drawRange.start,A.geometry.drawRange.count);G.boundingSphere=A.geometry.boundingSphere||(A.geometry.computeBoundingSphere(),A.geometry.boundingSphere);let re=A.material.clippingPlanes||null,he=A.material.side,We=he+"|"+(re?re.length:0);if(!d.has(We))d.set(We,new Yi({color:16757575,transparent:!0,opacity:0.3,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4,clippingPlanes:re,side:he,toneMapped:!1}));for(let[B,te]of X||[])G.addGroup(B,te,0);let ge=new Mt(G,X?[d.get(We)]:d.get(We));if(ge.userData.over=!0,ge.renderOrder=5,ge.visible=!1,ge.frustumCulled=A.frustumCulled,A.parent.add(ge),!A.matrixAutoUpdate)ge.matrixAutoUpdate=!1,ge.matrix.copy(A.matrix);else ge.position.copy(A.position),ge.quaternion.copy(A.quaternion),ge.scale.copy(A.scale);return ge}function C(A){if(o(A.id))return[];let X=A.who===null?A.m.uuid:A.id;if(m.has(X))return m.get(X);let G=[];if(A.who===null)G.push(b(A.m,null));else for(let re of I()){let he=re.userData.parts,We=[];if(!he)continue;for(let ge=0;ge<he.n;ge++)if(he.id[ge]===A.id){let B=he.at[2*ge],te=he.at[2*ge+1],ee=We.at(-1);if(ee&&ee[0]+ee[1]===B)ee[1]+=te;else We.push([B,te])}if(We.length)G.push(b(re,We))}return m.set(X,G),G}function W(A,X,G){let{offsetWidth:re,offsetHeight:he}=h,ge=c.getBoundingClientRect(),B=Math.min(innerWidth,Math.max(ge.right,re+16))-8,te=innerHeight-8,ee=G?A-re/2:A+16,pe=G?X-he-22:X+20;if(ee+re>B&&!G)ee=A-re-12;if(ee=Math.max(8,Math.min(ee,B-re)),pe+he>te)pe=X-he-14;if(pe<8)pe=Math.min(X+22,te-he);h.style.transform=`translate(${Math.round(ee)}px,${Math.round(pe)}px)`}function Z(A){h.replaceChildren();let X=document.createElement("b");X.textContent=A[0],h.append(X);for(let[G,re]of[[1,"veta"],[2,"jistota"]])if(A[G]){let he=document.createElement("span");he.className=re,he.textContent=A[G],h.append(he)}h.hidden=!1}function F(){if(clearTimeout(v),h.dataset.kind)delete h.dataset.kind,h.hidden=!0;if(y){for(let A of y.l)A.visible=!1;y=null,l()}}function Y(A,X,G){let re=performance.now(),he=H(A,X),We=he&&a(he.id);if(k=performance.now(),J.ms=k-re,!We)return F();let ge=he.who===null?he.m.uuid:he.id;if(y?.own!==ge){F();let B=C(he);for(let te of B)te.visible=!0;y={own:ge,l:B,id:he.id},Z(We),h.dataset.kind="cast",l()}W(A,X,G)}c.addEventListener("pointermove",(A)=>{if(A.pointerType==="touch"||T||A.buttons)return;f=A.clientX,p=A.clientY,clearTimeout(v),v=setTimeout(Y,y?Math.max(0,50-(performance.now()-k)):160,f,p)}),c.addEventListener("pointerleave",F),c.addEventListener("wheel",F,{passive:!0}),c.addEventListener("pointerdown",(A)=>{x=[A.clientX,A.clientY,A.pointerType],clearTimeout(v)}),n.addEventListener("start",()=>T=!0),n.addEventListener("end",()=>T=!1),n.addEventListener("change",()=>{if(T)F()}),c.addEventListener("click",(A)=>{if(!x||Math.hypot(A.clientX-x[0],A.clientY-x[1])>6)return;let X=x[2]!=="mouse";if(Y(A.clientX,A.clientY,X),X&&y)v=setTimeout(F,9000)}),addEventListener("keydown",(A)=>{if(A.key==="Escape")F()}),addEventListener("blur",F),addEventListener("pointerdown",(A)=>{if(A.target!==c)F()},!0);function V(A){let X=()=>{F(),Z([A.getAttribute("aria-label")]),h.dataset.kind="tlacitko";let G=A.getBoundingClientRect(),{offsetWidth:re,offsetHeight:he}=h;h.style.transform=`translate(${Math.round(Math.min(Math.max(8,G.left+G.width/2-re/2),innerWidth-re-8))}px,${Math.round(G.bottom+he+14>innerHeight?G.top-he-8:G.bottom+8)}px)`};A.addEventListener("pointerenter",(G)=>{if(G.pointerType==="mouse"&&!A.disabled)clearTimeout(v),v=setTimeout(X,350)}),A.addEventListener("focus",()=>{if(A.matches(":focus-visible"))X()});for(let G of["pointerleave","blur","click"])A.addEventListener(G,F)}let J={pick:H,show:Y,hide:F,button:V,ms:0,roots(A){if(F(),i=A,D=null,!u.has(A[0]))u.set(A[0],new Map);m=u.get(A[0])},get id(){return y?.id??null},get count(){return I().length}};return J}var jc={title:["Barokní orloj v olomoucké radnici","The Baroque clock of the Olomouc town hall","Die barocke Uhr am Olmützer Rathaus"],back:["Všechny podoby orloje","All versions of the clock","Alle Fassungen der Uhr"],name1747:["Tereziánský orloj, 1747","The clock under Maria Theresa, 1747","Die Uhr unter Maria Theresia, 1747"],name1811:["Briegelův orloj, 1811","Briegel’s clock, 1811","Briegels Uhr, 1811"],over:["Orloj v olomoucké radnici","The clock of the Olomouc town hall","Die Uhr am Olmützer Rathaus"],states:["Podoba orloje","State of the clock","Zustand der Uhr"],loading:["Načítám model…","Loading the model…","Modell wird geladen…"],failed:["Model se nepodařilo načíst. Zkuste stránku obnovit.","The model could not be loaded. Please reload the page.","Das Modell konnte nicht geladen werden. Bitte die Seite neu laden."],ruler:["Vládce dne","Ruler of the day","Tagesregent"],sunin:["Slunce ve znamení","Sun in the sign of","Sonne im Zeichen"],age:["Stáří Měsíce","Age of the Moon","Mondalter"],controls:["Ovládání","Controls","Steuerung"],close:["Zavřít ovládání","Close the controls","Steuerung schließen"],parts:["Části ovládání","Parts of the controls","Teile der Steuerung"],theme:["Světlý nebo tmavý vzhled","Light or dark appearance","Helles oder dunkles Aussehen"],full:["Celá obrazovka","Full screen","Vollbild"],help:["Nápověda","Help","Hilfe"],tour:["Prohlídka","Tour","Rundgang"],stops:["Zastávky prohlídky","Stops of the tour","Stationen des Rundgangs"],prev:["Předchozí zastávka","Previous stop","Vorige Station"],next:["Další zastávka","Next stop","Nächste Station"],nth:["Zastávka {0} z {1}","Stop {0} of {1}","Station {0} von {1}"],pause:["Pozastavit","Pause","Anhalten"],start:["Spustit","Start","Starten"],speed:["Rychlost času","Speed of time","Geschwindigkeit der Zeit"],perday:["den/s","day/s","Tag/s"],note:["Polohy ručiček jsou dnešní výpočet, ne doklad o chodu původního stroje.","The positions of the hands are computed today; they are no evidence of how the original movement ran.","Die Stellungen der Zeiger sind heute berechnet und kein Beleg für den Gang des ursprünglichen Werks."],tabTime:["Čas","Time","Zeit"],tabModel:["O modelu","About the model","Zum Modell"],when:["Datum a hodina","Date and hour","Datum und Stunde"],date:["Datum","Date","Datum"],hour:["Sluneční čas","Solar time","Sonnenzeit"],m30:["−30 dnů","−30 days","−30 Tage"],m1:["−1 den","−1 day","−1 Tag"],p1:["+1 den","+1 day","+1 Tag"],p30:["+30 dnů","+30 days","+30 Tage"],today:["Dnešní den a hodina","Today and now","Heute und jetzt"],own1747:["26. srpen 1747","26 August 1747","26. August 1747"],own1811:["30. červenec 1811","30 July 1811","30. Juli 1811"],solar:["Hodiny ukazují pravý sluneční čas v Olomouci: ve dvanáct je Slunce nejvýš. Od dnešních hodinek se liší až o půl hodiny, v létě o další hodinu.","The dials show the true solar time of Olomouc: at twelve the Sun is highest. It differs from the watch by up to half an hour, in summer by one hour more.","Die Zifferblätter zeigen die wahre Sonnenzeit von Olmütz: Um zwölf steht die Sonne am höchsten. Sie weicht von der heutigen Uhr um bis zu einer halben Stunde ab, im Sommer um eine weitere Stunde."],shows:["Co orloj právě ukazuje","What the clock shows now","Was die Uhr gerade zeigt"],rHour:["Hodina na astrolábu","Hour on the astrolabe","Stunde am Astrolabium"],rThird1747:["Naposledy odbilo","Last struck","Zuletzt geschlagen"],rThird1811:["Sekundy","Seconds","Sekunden"],rDay:["Den v kalendáři","Day in the calendar","Tag im Kalender"],rMoon:["Fáze Měsíce","Phase of the Moon","Mondphase"],whatis:["Co model ukazuje","What the model shows","Was das Modell zeigt"],moves:["Co se hýbe a co ne","What moves and what does not","Was sich bewegt und was nicht"],moves1:["Ručky, síť hvězd, kalendář, kotouč vládců dnů a Měsíc se otáčejí tak, jak to popisují prameny nebo jak plyne z dochovaných kusů. Kde se smysl nebo krok nezachoval, je zvolený dnes: kotouč vládců dnů například přeskakuje o půlnoci.","The hands, the net of stars, the calendar, the disc of the rulers of the days and the Moon turn as the sources describe or as follows from the surviving pieces. Where the sense or the step is not recorded it is a present-day choice: the disc of the rulers, for example, jumps at midnight.","Zeiger, Sternennetz, Kalender, Scheibe der Tagesregenten und Mond drehen sich so, wie es die Quellen beschreiben oder wie es aus den erhaltenen Stücken folgt. Wo Drehsinn oder Schritt nicht überliefert sind, ist es eine heutige Wahl: Die Scheibe der Regenten springt zum Beispiel um Mitternacht."],moves2:["Figury, andělé, zvonky a měsíční koule stojí. Prameny píšou, že se hýbaly, ale ne jak.","The figures, the angels, the bells and the Moon ball stand still. The sources say that they moved, but not how.","Figuren, Engel, Glocken und Mondkugel stehen still. Die Quellen schreiben, dass sie sich bewegten, aber nicht wie."],later:["Stav v roce 1863","The state in 1863","Der Zustand 1863"],credits:["Autor a použitá díla","Author and works used","Urheber und verwendete Werke"],author:["© 2026 David Knespl. Prameny: Vlastivědné muzeum v Olomouci (dochované kusy a fotografie orloje z roku 1863), popisy z let 1746 a 1813, akvarel J. V. Fischera z roku 1805.","© 2026 David Knespl. Sources: Regional Museum in Olomouc (surviving pieces and the photograph of the clock from 1863), descriptions of 1746 and 1813, a watercolour by J. V. Fischer of 1805.","© 2026 David Knespl. Quellen: Heimatkundliches Museum in Olmütz (erhaltene Stücke und die Fotografie der Uhr von 1863), Beschreibungen von 1746 und 1813, ein Aquarell von J. V. Fischer von 1805."],lib:["Prostor vykresluje knihovna three.js (licence MIT). Písmo na ciferníku vládců dnů je Yfrak od Yannise Haralambouse (licence SIL OFL 1.1).","The scene is drawn by the three.js library (MIT licence). The lettering on the dial of the rulers of the days is Yfrak by Yannis Haralambous (SIL OFL 1.1 licence).","Den Raum zeichnet die Bibliothek three.js (MIT-Lizenz). Die Schrift auf dem Zifferblatt der Tagesregenten ist Yfrak von Yannis Haralambous (Lizenz SIL OFL 1.1)."],hDrag:["Tažení","Dragging","Ziehen"],hDragT:["otáčí pohledem, dvěma prsty nebo pravým tlačítkem ho posunete","turns the view; two fingers or the right button move it","dreht die Ansicht, mit zwei Fingern oder der rechten Taste verschieben Sie sie"],hWheel:["Kolečko","Wheel","Mausrad"],hWheelT:["přiblíží a oddálí","zooms in and out","vergrößert und verkleinert"],hOver:["Najetí myší","Pointing","Zeigen"],hOverT:["po chvilce řekne, co část ukazuje nebo koho představuje, na telefonu klepněte","after a moment tells what a part shows or whom it represents; on a phone, tap","sagt nach einem Augenblick, was ein Teil zeigt oder wen er darstellt, auf dem Telefon tippen"],hSpace:["Mezerník","Space","Leertaste"],hSpaceT:["zastaví a pustí čas","stops and starts time","hält die Zeit an und startet sie"],hArrows:["předchozí a další zastávka","previous and next stop","vorige und nächste Station"],hO:["ovládání","controls","Steuerung"],hF:["celá obrazovka","full screen","Vollbild"],hP:["přepne podobu 1747 a 1811","switches between 1747 and 1811","wechselt zwischen 1747 und 1811"],done:["Zavřít","Close","Schließen"],aHour:["Hodina za minutu","An hour a minute","Eine Stunde pro Minute"],aStrike:["Na celou hodinu","To the full hour","Zur vollen Stunde"],aMidnight:["Ukázat půlnoc","Show midnight","Mitternacht zeigen"],aDay:["Den za minutu","A day a minute","Ein Tag pro Minute"],aMonth:["O 30 dnů dál","30 days on","30 Tage weiter"],aMoon:["Den za sekundu","A day a second","Ein Tag pro Sekunde"],aWall:["Protější stěna","Opposite wall","Gegenüberliegende Wand"],aNow:["Dnešní den a hodina","Today and now","Heute und jetzt"]};var Pv="back over loading failed controls close parts theme full help tour stops prev next nth pause start speed perday tabTime tabModel when date m30 m1 p1 p30 today shows whatis moves credits hDrag hDragT hWheel hWheelT hOver hOverT hSpace hSpaceT hArrows hO hF done aHour aDay aMoon aMonth aNow".split(" "),Zc={...Object.fromEntries(Pv.map((e)=>[e,jc[e]])),hour:["Hodina","Time","Uhrzeit"],hideNotice:["Skrýt upozornění","Hide the notice","Hinweis ausblenden"],lib:["Prostor vykresluje knihovna three.js (licence MIT).","The scene is drawn by the three.js library (MIT licence).","Den Raum zeichnet die Bibliothek three.js (MIT-Lizenz)."]};var al=Math.PI/180,Xc=17.25;var at=(e,t)=>(e%t+t)%t;var an=(e,t,n,i=0)=>(Date.UTC(2000,t-1,n)+(Date.UTC(e,t-1,n)-Date.UTC(2000,t-1,n))-Date.UTC(2000,0,1))/86400000+i/24,jr=(e)=>new Date(Date.UTC(2000,0,1)+Math.floor(e)*86400000);var Dv=async(e)=>new Uint8Array(await new Response(e.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer());async function Kc(e){let t=await fetch(e);if(!t.ok)throw Error(e+" "+t.status);let n=await Dv(t),i=new DataView(n.buffer).getUint32(0,!0);return[JSON.parse(new TextDecoder().decode(n.subarray(4,4+i))),n.subarray(4+i)]}function qc(e,t,n){let i=0;for(let s of e){let r=3*s.t,a=s.v,o=new Uint32Array(r),l=new Float32Array(3*a),h=new Int8Array(4*a),c=(u,m=0)=>{let y=0;for(let v=0;v<a;v++)y=y+(t[i+v]|t[i+a+v]<<8)&65535,u(v,y+m);i+=2*a};for(let u=0,m=0;u<r;u++){let y=t[i+u]|t[i+r+u]<<8|t[i+2*r+u]<<16;if(o[u]=m-y,!y)m++}i+=3*r,c((u,m)=>l[3*u]=s.lo[0]+m*s.st),c((u,m)=>l[3*u+2]=-(s.lo[1]+m*s.st)),c((u,m)=>l[3*u+1]=s.lo[2]+m*s.st);for(let u=0,m=0,y=0;u<a;u++){m=m+t[i+u]&255,y=y+t[i+a+u]&255;let v=m/127-1,f=y/127-1,p=1-Math.abs(v)-Math.abs(f);if(p<0){let x=v;v=(1-Math.abs(f))*(x<0?-1:1),f=(1-Math.abs(x))*(f<0?-1:1)}let k=127/Math.hypot(v,f,p);h[4*u]=Math.round(v*k),h[4*u+1]=Math.round(p*k),h[4*u+2]=Math.round(-f*k)}i+=2*a;let d=null;if(s.uv)d=new Float32Array(2*a),c((u,m)=>d[2*u]=(m+s.uv[0])/8192),c((u,m)=>d[2*u+1]=(m+s.uv[1])/8192);n.push({I:o,P:l,N:h,U:d,v:a})}return i}var Yn={nater:(e)=>({tone:[-0.1,0.08],mid:0.035,flow:0.09+0.14*e,fc:"#4b4236",dust:0.22+0.3*e,dc:"#948a78",bare:[0.885-0.115*e,0.8],bc:"#a28b6d",dirt:0.34+0.3*e,rough:[0.4,0.56,0.25]}),malba:(e)=>({tone:[-0.1,0.08],mid:0.035,flow:0.08+0.12*e,fc:"#4b4236",dust:0.22+0.3*e,dc:"#948a78",bare:[0.91-0.115*e,0.14],bc:"#a28b6d",dirt:0.34+0.3*e,rough:[0.62,0.78,0.25]}),freska:(e)=>({tone:[-0.1,0.07],mid:0.05,flow:0.07+0.12*e,fc:"#6f6452",dust:0.1,dc:"#d9d3c3",bare:[0.88-0.11*e,0.2],bc:"#cfc6b1",dirt:0.45,rough:[0.88,0.94,0]}),omitka:(e)=>({tone:[-0.13,0.08],mid:0.05,flow:0.09+0.12*e,fc:"#7d7260",dust:0.45,dc:"#7d7668",bare:[0.84-0.05*e,0.5],bc:"#a99a80",dirt:0.45,rough:[0.87,0.93,0]}),zlato:(e)=>({tone:[-0.12,0.1],mid:0.02,flow:0,fc:"#000000",dust:0.2,dc:"#857a66",bare:[0.86-0.08*e,0.55],bc:"#7a3b22",dirt:0.55,rough:[0.24,0.42,0.2]}),zelezo:(e)=>({tone:[-0.12,0.1],mid:0.05,flow:0,fc:"#000000",dust:0.2,dc:"#857a66",bare:[0.74-0.03*e,0.6],bc:"#6d4630",dirt:0.55,rough:[0.55,0.74,0.1]}),socha:(e)=>({tone:[-0.03,0.03],mid:0.05,flow:0,fc:"#000000",dust:0.1+0.22*e,dc:"#948a78",bare:[0.9-0.08*e,0.5],bc:"#b0a188",dirt:0.4+0.25*e,rough:null}),tma:()=>({tone:[0,0],mid:0,flow:0,fc:"#000000",dust:0,dc:"#000000",bare:[2,0],bc:"#000000",dirt:0,rough:[0.95,0.95,0]}),sklo:()=>({tone:[0,0],mid:0,flow:0,fc:"#000000",dust:0,dc:"#000000",bare:[2,0],bc:"#000000",dirt:0,rough:[0.08,0.08,0]})};Yn.tabule=()=>({...Yn.sklo(),rough:[0.02,0.02,0]});var ol=0.08,Lv=0.22;Yn.dlazba=Yn.omitka;Yn.zed=(e)=>({...Yn.omitka(e),tone:[-0.07,0.05],mid:0.03,dust:0.14});Yn.taska=(e)=>({...Yn.omitka(e),tone:[-0.22,0.16],dust:0.08});var ll=(e)=>Number(e).toFixed(4),sx=`{
#define VIEW(x) texture(prevod, clamp((log2(max(x, 1e-5)) + 8.) / 14., 0., 1.) * RANGE + HALF).rgb
vec3 m = ${ll(ol*Lv)} * gl_FragColor.rgb, a = VIEW(vec3(.02)), b = VIEW(vec3(.3)), c = VIEW(m + ${ll(1-ol)} * .02), d = VIEW(m + ${ll(1-ol)} * .3); float k = clamp(dot((d - c) / (b - a), vec3(1. / 3.)), 0., 1.); gl_FragColor = vec4(max(c - k * a, 0.), 1. - k); }`;function Yc(e,t,n){let i=e**3,s=new Uint8Array(4*i).fill(255);for(let a=0;a<3;a++,n+=i)for(let o=0,l=0;o<i;o++)s[4*o+a]=l=l+t[n+o]&255;let r=new ws(s,e,e,e);return r.format=Yt,r.minFilter=r.magFilter=bn,r.unpackAlignment=1,r.needsUpdate=!0,r}function Jc(e){let t=new Float32Array(32768);for(let i=0;i<64;i++)for(let s=0;s<128;s++)t.set([...e[128*i+(s+32)%128],1],4*(128*i+s));let n=new Rr(t,128,64,Yt,xn);return n.mapping=Wi,n.magFilter=n.minFilter=bn,n.needsUpdate=!0,n}var $c=(e)=>Number(e).toFixed(4);function Uv(e,t,n){return e.onBeforeCompile=(i)=>{if(Object.assign(i.uniforms,t),n)i.uniforms.podle={value:n.light},i.uniforms.stred={value:n.lit};i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSky; ${n?"uniform vec3 podle[16], stred;":"attribute vec3 svetlo; uniform float jas, zpredu;"}`).replace("#include <color_vertex>",`#include <color_vertex>
#ifdef USE_COLOR_ALPHA
vColor.rgb *= vColor.rgb;
#endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(n?"{ vec3 n = normalize(mat3(modelMatrix) * normal), p = (modelMatrix * vec4(position, 1.)).xyz - stred; vSky = max(podle[0] + podle[1] * n.x + podle[2] * n.y + podle[3] * n.z + podle[4] * n.x * n.y + podle[5] * n.y * n.z + podle[6] * n.x * n.z + podle[7] * (n.x * n.x - n.z * n.z) + podle[8] * (3. * n.y * n.y - 1.) + podle[9] * p.x + podle[10] * p.y + podle[11] * p.z + podle[12] * p.x * p.x + podle[13] * p.z * p.z + podle[14] * p.z * n.z + podle[15] * p.x * n.x, vec3(.002)); }":"{ float l = svetlo.x * svetlo.x * jas, r = svetlo.y * 255. / 31.5, b = svetlo.z * 255. / 31.5; vSky = l * vec3(r, (1. - .2126 * r - .0722 * b) / .7152, b) + zpredu * (.35 + .65 * max(normal.z, 0.)); }"));let s=t.prevod.value.image.width;i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform highp sampler3D prevod; varying vec3 vSky;`).replace("#include <lights_fragment_maps>",`#if defined(USE_ENVMAP) && defined(RE_IndirectSpecular)
radiance += getIBLRadiance(geometryViewDir, geometryNormal, material.roughness);
#endif`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= vSky; reflectedLight.indirectSpecular *= mix(.06, 1., clamp(vSky.g * 1.8, 0., 1.));").replace("#include <tonemapping_fragment>",`gl_FragColor.rgb = texture(prevod, clamp((log2(max(gl_FragColor.rgb, 1e-5)) + 8.) / 14., 0., 1.) * ${$c((s-1)/s)} + ${$c(0.5/s)}).rgb;`).replace("#include <colorspace_fragment>","")},e.customProgramCacheKey=()=>n?"toci":"stoji",e}function Qc({base:e,mark:t,small:n,redraw:i}){let s=new Map,r=new Cs;return(a,o)=>{if(!s.has(a))s.set(a,new Promise((l)=>r.load(`${e}${a}${n?"_m":""}.webp?v=${t}`,(h)=>{if(h.colorSpace=bs,h.anisotropy=8,o)h.wrapS=h.wrapT=ms;l(h),i()},null,()=>l(null))));return s.get(a)}}async function ed(e,t,n,i=()=>!1){let[s,r]=await Kc(e),a=[],o=qc(s.g,r,a),l={prevod:{value:Yc(s.cube,r,o)},jas:{value:s.light},zpredu:{value:0}};o+=3*s.cube**3;let h=new _n,c={},d=new Map,u=[];s.rows.forEach(([y,v,f,p,k,x,T="",D=1],E)=>{let I=a[E],H={s:I,col:v,other:x||v,name:s.names[y],L:null};if(!k){H.L=new Uint8Array(3*I.v);for(let b=0;b<3;b++,o+=I.v)for(let C=0,W=0;C<I.v;C++)H.L[3*C+b]=W=W+r[o+C]&255}let S=[k,f,p,T,D,i(H.name)?1:""].join("|");if(!d.has(S))d.set(S,[]);d.get(S).push(H)});for(let y in s.turn){let v=c[y]=new _n,f=s.turn[y];v.matrixAutoUpdate=!1,v.userData={at:new L(...f.at),axis:new L(...f.axis),lit:new L(...f.lit||f.at),light:Array.from({length:16},(p,k)=>new L(...f.light.slice(3*k,3*k+3)))},h.add(v)}for(let[y,v]of d){let[f,p,k,x,T,D]=y.split("|"),E=v.reduce((G,re)=>G+re.s.v,0),I=v.reduce((G,re)=>G+re.s.I.length,0),H=new Float32Array(3*E),S=new Int8Array(4*E),b=new Uint8Array(4*E),C=new Uint8Array(4*E),W=f?null:new Uint8Array(3*E),Z=x?new Float32Array(2*E):null,F=new Uint32Array(I),Y=[],V=0,J=0;for(let G of v){if(H.set(G.s.P,3*V),S.set(G.s.N,4*V),W)W.set(G.L,3*V);if(Z)Z.set(G.s.U,2*V);for(let[re,he]of[[b,G.col],[C,G.other]]){let We=[...he.map((ge)=>Math.round(255*Math.sqrt(ge))),255];for(let ge=0;ge<G.s.v;ge++)re.set(We,4*(V+ge))}for(let re=0;re<G.s.I.length;re++)F[J+re]=G.s.I[re]+V;Y.push([J,G.s.I.length,t(G.name)]),V+=G.s.v,J+=G.s.I.length}let A=new Jt;if(A.setAttribute("position",new mt(H,3)),A.setAttribute("normal",new mt(S,4,!0)),Z)A.setAttribute("uv",new mt(Z,2));else A.setAttribute("color",new mt(b,4,!0));if(W)A.setAttribute("svetlo",new mt(W,3,!0));A.setIndex(new mt(F,1));let X=new Mt(A,Uv(new As({metalness:+k,roughness:+p,side:Bt,vertexColors:!x}),l,f&&c[f].userData));if(X.userData.parts=rl(Y,H,F),X.userData.around=!!D,(f?c[f]:h).add(X),x)X.material.color.setRGB(...v[0].col),n(x,Z.some((G)=>G>1.02)).then((G)=>{if(G)X.material.map=G,X.material.color.setScalar(+T),X.material.needsUpdate=!0});else u.push([X,new mt(C,4,!0),A.attributes.color,+k])}return{root:h,turn:c,colours:(y)=>{for(let[v,f,p,k]of u)v.geometry.setAttribute("color",y?f:p),v.material.metalness=y?0:k},front:(y)=>{l.zpredu.value=y},mirror:Jc(s.okoli),tri:a.reduce((y,v)=>y+v.I.length/3,0)}}var Ls=1,Zr=0.9661016949152542,nd=-(Zr-Ls)*59/6,id=-nd*6/30,td=Ls-id*3/73,hl={vlozeny:-12.543,obezne:-4.774,zverokruh:1.762},cl=0,Nv=400,Fv=["Nevíme, nakolik tento řez zachycuje stroj po Briegelově opravě a nakolik Leowillův návrh obnovy. Hloubky všech dílů jsou odhad, výkres je jen čelní pohled.","We do not know how far this section records the movement after Briegel’s repair and how far it is Leowille’s proposal for a renewal. The depths of all parts are an estimate, as the drawing shows only a front view.","Wir wissen nicht, wie weit dieser Schnitt das Werk nach Briegels Reparatur zeigt und wie weit Leowilles Vorschlag zur Erneuerung. Die Tiefen aller Teile sind geschätzt, denn die Zeichnung zeigt nur die Vorderansicht."],Ln=["Tato část stojí, výkres neuvádí počty zubů.","This part stands still; the drawing gives no numbers of teeth.","Dieser Teil steht still, die Zeichnung nennt keine Zähnezahlen."],sd={id:"1832",fov:20,speeds:[1,60,1440,8640,86400],speed:1440,carried:{vlozeny:"slunce",obezne:"slunce"},name:["Leowillův řez strojem, 1832","Leowille’s section drawing, 1832","Leowilles Schnittzeichnung, 1832"],notice:Fv,about:["Rekonstrukce na základě textových a obrazových pramenů, především řezu, který 28. září 1832 podepsal olomoucký hodinář Ludwig Leowille. Výkres má u částí jen čísla, jejich názvy jsou náš výklad podle polohy a podle Jurendova popisu orloje z roku 1813. Měřítko je odvozené ze šířky výklenku a souhlasí s dochovanými koly. Odhadnuté jsou hloubky a tloušťky, zadní polovina rámů, materiály, barvy i rozmístění kolíků na válci zvonkohry. Líc v modelu není. Otevřené zůstává, zda řez kreslí stroj, jak ho Leowille našel, nebo jak ho chtěl postavit.","A reconstruction based on written and pictorial sources, above all the section signed by the Olomouc clockmaker Ludwig Leowille on 28 September 1832. The drawing labels the parts only with numbers; their names are our interpretation from their position and from Jurende’s description of the clock of 1813. The scale is derived from the width of the niche and agrees with the surviving wheels. Depths and thicknesses, the rear half of the frames, materials, colours and the arrangement of the pins on the barrel of the carillon are estimates. The front is not in the model. It remains open whether the section shows the movement as Leowille found it or as he wanted to build it.","Eine Rekonstruktion auf der Grundlage schriftlicher und bildlicher Quellen, vor allem des Schnitts, den der Olmützer Uhrmacher Ludwig Leowille am 28. September 1832 unterzeichnete. Die Zeichnung bezeichnet die Teile nur mit Nummern; ihre Namen sind unsere Deutung nach der Lage und nach Jurendes Beschreibung der Uhr von 1813. Der Maßstab ist aus der Breite der Nische abgeleitet und stimmt mit den erhaltenen Rädern überein. Tiefen und Stärken, die hintere Hälfte der Rahmen, Materialien, Farben und die Verteilung der Stifte auf der Walze des Glockenspiels sind geschätzt. Die Schauseite ist nicht im Modell. Offen bleibt, ob der Schnitt das Werk zeigt, wie Leowille es vorfand, oder wie er es bauen wollte."],moves:["Točí se jen dochovaná kola ukazovacího stroje, protože jen u nich známe počty zubů: 114, 118, 73, 59 a 30. Sluneční kolo se otočí jednou za den, měsíční 0,9661krát a kolo zvěrokruhu 1,0027krát. Pastorky se šesti a třemi zuby se nedochovaly, jejich počty jsou dopočtené.","Only the surviving wheels of the indicating work turn, because only for them do we know the numbers of teeth: 114, 118, 73, 59 and 30. The Sun wheel turns once a day, the Moon wheel 0.9661 times and the zodiac wheel 1.0027 times. The pinions of six and three have not survived; their numbers are calculated.","Es drehen sich nur die erhaltenen Räder des Zeigerwerks, denn nur bei ihnen kennen wir die Zähnezahlen: 114, 118, 73, 59 und 30. Das Sonnenrad dreht sich einmal am Tag, das Mondrad 0,9661-mal und das Tierkreisrad 1,0027-mal. Die Triebe mit sechs und drei Zähnen sind nicht erhalten, ihre Zahlen sind berechnet."],stands:["Ostatní kola, bití, zvonkohra, figury i závaží stojí. Výkres u nich zuby neuvádí a neříká, jak rychle se pohybovaly. Chybí i to, co nezakreslil: kyvadlo hlavního stroje, závaží bicího stroje a zvonkohry a záběr, kterým hlavní stroj poháněl ukazovací.","The other wheels, the striking, the carillon, the figures and the weights stand still. The drawing gives no teeth for them and does not say how fast they moved. What it does not show is missing here too: the pendulum of the main movement, the weights of the striking and the carillon, and the gear through which the main movement drove the indicating work.","Die übrigen Räder, Schlagwerk, Glockenspiel, Figuren und Gewichte stehen still. Die Zeichnung nennt bei ihnen keine Zähne und sagt nicht, wie schnell sie sich bewegten. Auch was sie nicht zeigt, fehlt hier: das Pendel des Hauptwerks, die Gewichte von Schlagwerk und Glockenspiel und der Eingriff, über den das Hauptwerk das Zeigerwerk trieb."],credits:["Model © 2026 David Knespl. Prameny: L. Leowille, výkres stroje z 28. září 1832, Státní okresní archiv Olomouc, Archiv města Olomouce, M1-1, inv. č. 318; Jurende’s Mährischer Wanderer, 1813; D. Knespl a Šimek, 2019; Vacková, bakalářská práce, Univerzita Palackého, 2023.","Model © 2026 David Knespl. Sources: L. Leowille, drawing of the movement, 28 September 1832, State District Archives Olomouc, Olomouc city archives, M1-1, inv. no. 318; Jurende’s Mährischer Wanderer, 1813; D. Knespl and Šimek, 2019; Vacková, bachelor’s thesis, Palacký University, 2023.","Modell © 2026 David Knespl. Quellen: L. Leowille, Zeichnung des Werks vom 28. September 1832, Staatliches Bezirksarchiv Olmütz, Stadtarchiv Olmütz, M1-1, Inv.-Nr. 318; Jurende’s Mährischer Wanderer, 1813; D. Knespl und Šimek, 2019; Vacková, Bachelorarbeit, Palacký-Universität, 2023."],status:["Točí se jen dochovaná kola ukazovacího stroje.","Only the surviving wheels of the indicating work turn.","Es drehen sich nur die erhaltenen Räder des Zeigerwerks."],TX:{aWheels:["Pustit den za deset sekund","Run a day in ten seconds","Einen Tag in zehn Sekunden laufen lassen"],shows:["Otáčky kol od začátku","Turns of the wheels since the start","Umdrehungen der Räder seit dem Start"]},acts:(e)=>({aWheels:()=>{e.speeds(8640),e.play(!0)}}),time:{low:cl,high:Nv,own:cl,start:()=>cl,plain:(e,{nr:t,say:n})=>{let i=Math.floor(e*24+0.000001);return n(["{d} d {h} h","{d} d {h} h","{d} T {h} Std."]).replace("{d}",Math.floor(i/24)).replace("{h}",i%24)}},side:{1832:{far:45,box:[[-3,0,-2.5],[3,13,1.5]]}},colours:{h:["Barvy dílů","Colours of the parts","Farben der Teile"],b:[["Podle materiálu","By material","Nach Material"],["Podle pramene","By source","Nach Quelle"]],list:[["#d59a3c",["Dochované kolo, průměr a počet zubů podle literatury","Surviving wheel, diameter and number of teeth from the literature","Erhaltenes Rad, Durchmesser und Zähnezahl nach der Literatur"]],["#3d79a8",["Funkci zná literatura, hlavně Jurende 1813, tvar je z výkresu","Function known from the literature, mainly Jurende 1813, shape from the drawing","Funktion aus der Literatur bekannt, vor allem Jurende 1813, Form aus der Zeichnung"]],["#a3a3a3",["Známe jen z výkresu","Known only from the drawing","Nur aus der Zeichnung bekannt"]],["#9c4038",["Doplněné nebo odhadnuté, výkres to neurčuje","Added or estimated, not determined by the drawing","Ergänzt oder geschätzt, durch die Zeichnung nicht bestimmt"]]]},pose:(e)=>({turn:{slunce:360*Ls*e,mesic:360*Zr*e,zverokruh:360*td*e+hl.zverokruh,vlozeny:360*nd*e+hl.vlozeny,obezne:360*id*e+hl.obezne}}),shows:(e,{say:t,nr:n})=>[[t(["Sluneční kolo, 114 zubů","Sun wheel, 114 teeth","Sonnenrad, 114 Zähne"]),n(Ls*e,2)],[t(["Měsíční kolo, 118 zubů","Moon wheel, 118 teeth","Mondrad, 118 Zähne"]),n(Zr*e,2)],[t(["Kolo zvěrokruhu, 73 zubů","Zodiac wheel, 73 teeth","Tierkreisrad, 73 Zähne"]),n(td*e,2)],[t(["Měsíc za Sluncem","Moon behind the Sun","Mond hinter der Sonne"]),Math.floor(at(360*(Ls-Zr)*e,360))+"°"]],stops:{celek:{b:["Celý stroj","Whole movement","Ganzes Werk"],h:["Stroj podle Leowillova řezu","The movement on Leowille’s section","Das Werk nach Leowilles Schnitt"],view:[[0,6.42,-0.8],[5.2,13.2],[0,0,1]],t:["Podle literatury se orloj zastavil roku 1823. Když ho chtěl magistrát obnovit, nakreslil mu hodinář Ludwig Leowille řez strojem. Díly označil jen čísly a jeho popis se zatím nenašel, názvy na této stránce jsou proto náš výklad.","According to the literature the clock stopped in 1823. When the town council wanted to renew it, the clockmaker Ludwig Leowille drew a section of the movement. He marked the parts only with numbers and his description has not been found yet, so the names on this page are our interpretation.","Nach der Literatur blieb die Uhr 1823 stehen. Als der Magistrat sie erneuern wollte, zeichnete ihm der Uhrmacher Ludwig Leowille einen Schnitt durch das Werk. Die Teile bezeichnete er nur mit Nummern, und seine Beschreibung ist bisher nicht gefunden; die Namen auf dieser Seite sind daher unsere Deutung."]},ukazovaci:{b:["Ukazovací stroj","Indicating work","Zeigerwerk"],h:["Ukazovací stroj","The indicating work","Das Zeigerwerk"],view:[[-0.12,5.12,-0.2],[2.3,1.35],[-0.3,0.1,1]],act:"aWheels",t:["Číslo VII na výkresu. Velká kola souhlasí rozměrem s koly dochovanými v muzeu, proto se v modelu točí. Kolo se 114 zuby neslo Slunce, kolo se 118 zuby Měsíc a kolo se 73 zuby zvěrokruh.","Number VII on the drawing. The large wheels agree in size with those that survive in the museum, so they turn in the model. The wheel with 114 teeth carried the Sun, the one with 118 teeth the Moon and the one with 73 teeth the zodiac.","Nummer VII der Zeichnung. Die großen Räder stimmen in der Größe mit den im Museum erhaltenen überein, deshalb drehen sie sich im Modell. Das Rad mit 114 Zähnen trug die Sonne, das mit 118 Zähnen den Mond und das mit 73 Zähnen den Tierkreis."]},hlavni:{b:["Hlavní stroj","Main movement","Hauptwerk"],h:["Hlavní stroj","The main movement","Das Hauptwerk"],view:[[-1.13,9.55,-1.1],[1.7,2.1],[-0.5,0.14,1]],status:Ln,t:["Číslo I: tři kola nad sebou, kotva a závaží na kladce. Svislý hřídel z něj vede nahoru k Měsíci a dolů k ukazovacímu stroji. Kyvadlo Leowille nenakreslil, v modelu proto chybí.","Number I: three wheels one above the other, an anchor and a weight on a pulley. A vertical arbor leads from it up to the Moon and down to the indicating work. Leowille did not draw a pendulum, so the model has none.","Nummer I: drei Räder übereinander, ein Anker und ein Gewicht an einer Rolle. Eine senkrechte Welle führt von ihm hinauf zum Mond und hinunter zum Zeigerwerk. Ein Pendel zeichnete Leowille nicht, daher fehlt es im Modell."]},mesic:{b:["Měsíc","Moon","Mond"],h:["Kotouč Měsíce","The Moon disc","Die Mondscheibe"],view:[[-0.35,10.42,-0.4],[2.5,1.9],[-0.35,0.06,1]],status:Ln,t:["Číslo XII je kotouč o průměru asi 1,4 m se dvěma terči. Podle Jurendeho ho poháněl hlavní stroj. Jak se pohyb z vodorovného hřídele na kotouč přenášel, výkres neukazuje.","Number XII is a disc about 1.4 m across with two roundels. According to Jurende it was driven by the main movement. The drawing does not show how the horizontal arbor turned the disc.","Nummer XII ist eine Scheibe von etwa 1,4 m Durchmesser mit zwei Kreisflächen. Nach Jurende trieb sie das Hauptwerk an. Wie die waagerechte Welle die Scheibe drehte, zeigt die Zeichnung nicht."]},biti:{b:["Bicí stroj","Striking movement","Schlagwerk"],h:["Bicí stroj","The striking movement","Das Schlagwerk"],view:[[1.6,9.65,-1.2],[1.6,2],[0.5,0.14,1]],status:Ln,t:["Číslo II má dvě kola, páky a táhlo vedoucí vzhůru. Zda odbíjelo hodiny, nebo čtvrti, z výkresu nepoznáme. Kruh nahoře může být zvon i kotouč. Závaží na výkresu chybí.","Number II has two wheels, levers and a rod leading upwards. The drawing does not reveal whether it struck the hours or the quarters. The circle at the top may be a bell or a disc. The weight is missing from the drawing.","Nummer II hat zwei Räder, Hebel und eine nach oben führende Zugstange. Ob es die Stunden oder die Viertel schlug, lässt die Zeichnung nicht erkennen. Der Kreis oben kann eine Glocke oder eine Scheibe sein. Das Gewicht fehlt auf der Zeichnung."]},zvonkohra:{b:["Zvonkohra","Carillon","Glockenspiel"],h:["Zvonkohra","The carillon","Das Glockenspiel"],view:[[0.25,6.82,-0.6],[2.2,1.25],[-0.22,0.26,1]],status:Ln,t:["Vlevo je válec s kolíky a zvonky, číslo VI, vpravo jeho vlastní stroj, číslo IIII. Výkres má asi 19 zvonků, Jurende napočítal 11. Skladby neznáme, kolíky jsou proto rozmístěné náhodně.","On the left is the pinned barrel with the bells, number VI, on the right its own movement, number IIII. The drawing has about 19 bells, while Jurende counted 11. The tunes are unknown, so the pins are placed at random.","Links ist die Stiftwalze mit den Glocken, Nummer VI, rechts ihr eigenes Werk, Nummer IIII. Die Zeichnung hat etwa 19 Glocken, Jurende zählte 11. Die Melodien sind unbekannt, die Stifte daher zufällig verteilt."]},figury:{b:["Figury","Figures","Figuren"],h:["Pohon figur","The drive of the figures","Der Antrieb der Figuren"],view:[[0,7.08,-0.62],[4.7,2.1],[0,0.2,1]],status:Ln,t:["Dva kolotoče, číslo XI, nosily figury. Podle Jurendeho to byli Tři králové a zvířata a poháněl je stroj zvonkohry. Pohyb na druhou stranu přenášel vodorovný hřídel, číslo III. Figury na výkresu nejsou.","Two carousels, number XI, carried figures. According to Jurende these were the Three Kings and the animals, driven by the movement of the carillon. A horizontal arbor, number III, took the motion to the other side. The drawing shows no figures.","Zwei Karusselle, Nummer XI, trugen Figuren. Nach Jurende waren es die Heiligen Drei Könige und die Tiere, angetrieben vom Werk des Glockenspiels. Eine waagerechte Welle, Nummer III, übertrug die Bewegung auf die andere Seite. Figuren zeigt die Zeichnung nicht."]},hodiny:{b:["Hodiny a čtvrti","Hours and quarters","Stunden und Viertel"],h:["Hodiny a čtvrti","Hours and quarters","Stunden und Viertel"],view:[[-1.6,5.08,-0.15],[1.5,1.8],[-0.35,0.1,1]],status:Ln,t:["Kola pod číslem IX leží přesně za dvěma malými ciferníky, které Leowille nakreslil na jiném listu. Horní ukazoval čtvrti, dolní hodiny. Poháněl je hlavní stroj.","The wheels under number IX lie exactly behind two small dials that Leowille drew on another sheet. The upper one showed the quarters, the lower one the hours. They were driven by the main movement.","Die Räder unter Nummer IX liegen genau hinter zwei kleinen Zifferblättern, die Leowille auf einem anderen Blatt zeichnete. Das obere zeigte die Viertel, das untere die Stunden. Angetrieben wurden sie vom Hauptwerk."]},tyden:{b:["Dny v týdnu","Days of the week","Wochentage"],h:["Týdenní kotouč","The weekly disc","Die Wochenscheibe"],view:[[1.55,5.5,-0.1],[2.1,1.5],[0.28,0.05,1]],status:Ln,t:["Číslo X je kotouč se sedmi poli, každý den ho o jedno posunula páka. Na výkresu jsou v polích vládci dnů se znaky planet, model je nemá.","Number X is a disc with seven fields; every day a lever moved it on by one. On the drawing the fields contain the rulers of the days with the signs of the planets, which the model leaves out.","Nummer X ist eine Scheibe mit sieben Feldern, die ein Hebel täglich um eines weiterschob. Auf der Zeichnung stehen darin die Tagesherrscher mit den Planetenzeichen, im Modell fehlen sie."]},sekundy:{b:["Sekundový stroj","Seconds movement","Sekundenwerk"],h:["Hodiny za sekundovým ciferníkem","The clock behind the seconds dial","Die Uhr hinter dem Sekundenzifferblatt"],view:[[1.9,3.1,-0.45],[1.3,4.1],[-0.4,0.08,1]],status:Ln,t:["Číslo V jsou samostatné hodiny s kyvadlem a závažím. Jurende přitom napsal, že sekundovou ručku pohání hlavní stroj. Buď se mýlil, nebo tyto hodiny někdo přidal později, anebo je navrhl teprve Leowille.","Number V is a separate clock with a pendulum and a weight. Yet Jurende wrote that the main movement drove the seconds hand. Either he was mistaken, or someone added this clock later, or it was Leowille’s own proposal.","Nummer V ist eine eigene Uhr mit Pendel und Gewicht. Jurende schrieb jedoch, das Hauptwerk treibe den Sekundenzeiger. Entweder irrte er, oder jemand fügte diese Uhr später hinzu, oder erst Leowille schlug sie vor."]},kalendar:{b:["Kalendář","Calendar","Kalender"],h:["Kalendářní deska","The calendar plate","Die Kalenderscheibe"],view:[[0,3.25,-0.1],[2,3.1],[0.28,0.08,1]],status:Ln,t:["Číslo VIII je otočná deska o průměru asi 1,55 m, model na ní žádné údaje nemá. Tyč nad ní vede k ukazovacímu stroji. Jak jím byla deska poháněná, výkres neukazuje.","Number VIII is a turning plate about 1.55 m across; the model shows no data on it. The rod above it leads to the indicating work. The drawing does not show how the plate was driven from there.","Nummer VIII ist eine drehbare Scheibe von etwa 1,55 m Durchmesser, im Modell ohne Angaben. Die Stange darüber führt zum Zeigerwerk. Wie die Scheibe von dort angetrieben wurde, zeigt die Zeichnung nicht."]}},sure:{v:["Dochovalo se v muzeu.","It survives in the museum.","Im Museum erhalten."],j:["Tuto část stroje zmiňuje Jurende roku 1813, tvar je z výkresu a hloubka je odhad.","Jurende mentions this part of the movement in 1813; the shape is from the drawing, the depth is an estimate.","Diesen Teil des Werks erwähnt Jurende 1813, die Form ist aus der Zeichnung, die Tiefe geschätzt."],k:["Funkce je podle Knespla a Šimka (2019), tvar je z výkresu. Jurende tu roku 1813 popisuje jiný ukazatel.","The function follows Knespl and Šimek (2019), the shape is from the drawing. In 1813 Jurende describes a different indicator here.","Die Funktion nach Knespl und Šimek (2019), die Form aus der Zeichnung. Jurende beschreibt hier 1813 eine andere Anzeige."],h:["Tloušťka i poloha jsou odhad.","Its thickness and place are an estimate.","Stärke und Lage sind geschätzt."],d:["Známe jen z výkresu, hloubka je odhad.","Known only from the drawing; the depth is an estimate.","Nur aus der Zeichnung bekannt, die Tiefe ist geschätzt."],q:["Výkres to neukazuje, díl je doplněný.","The drawing does not show it; the part is added.","Die Zeichnung zeigt es nicht, das Teil ist ergänzt."],o:["Nedochoval se, počet zubů je dopočtený.","It has not survived; the number of teeth is calculated.","Nicht erhalten, die Zähnezahl ist berechnet."],e:["Je to domněnka podle polohy.","This is an assumption from its position.","Das ist eine Vermutung nach der Lage."]},wide:new Set(["podlaha","stojka","nosnik"]),keys:[[/^VII_(slunecni)/,"k114"],[/^VII_mesicni/,"k118"],[/^VII_vnitrni/,"k59"],[/^VII_zverokruh/,"k73"],[/^VII_obezne/,"k30"],[/^VII_pastorek_6/,"k6"],[/^VII_pastorek_3/,"k3"],[/^VII_cep/,"cep"],[/^VII_osa/,"osa"],[/^VII_(mezikolo|hridel_mezikola)/,"mezikolo"],[/^VII_(hnaci|hridel_hnaciho)/,"hnaci"],[/^VIII_deska/,"deska"],[/^VIII_osa/,"osadesky"],[/^VIII_/,"tyc"],[/^VI_valec|^VI_hridel|^VI_celo/,"valec"],[/^VI_kolik/,"koliky"],[/^VI_zvonek/,"zvonky"],[/^VI_(paka|klaviatura)/,"klaviatura"],[/^VI_/,"stojanVI"],[/^I_kolo|^I_hridel/,"kolaI"],[/^I_(kotva)/,"kotvaI"],[/^I_svisly/,"svisly"],[/^I_druhy/,"druhy"],[/^I_(odber|venec)/,"odber"],[/^I_pastorek/,"pastorkyI"],[/^I_buben/,"bubenI"],[/^I_(zavazi|kladka|hak|lano)/,"zavaziI"],[/^I_/,"ramI"],[/^II_kolo|^II_hridel/,"kolaII"],[/^II_kotouc|^II_tahlo_kotouce/,"kruhII"],[/^II_(kladivo|paka_kladiva|tahlo_vzhuru)/,"kladivo"],[/^II_(paka|tahlo)/,"pakyII"],[/^II_/,"ramII"],[/^III_(cevnik|hridel_cevniku)/,"cevnik"],[/^III_/,"hridelIII"],[/^XI_kolo/,"kolotoc"],[/^XI_(hridel_[lp]|cep)/,"hridelXI"],[/^XI_/,"cevnikXI"],[/^IIII_vetrnik|^IIII_(hridel|pastorek)_vetrniku/,"vetrnik"],[/^IIII_(buben|lano)/,"bubenIIII"],[/^IIII_paka/,"pakaIIII"],[/^IIII_(kolo|pastorek|hridel)/,"kolaIIII"],[/^IIII_spojka/,"spojka"],[/^IIII_/,"ramIIII"],[/^V_(paka|vodorovne|uhlova)/,"vypousteni"],[/^V_snura/,"snury"],[/^V_kyvadlo/,"kyvadlo"],[/^V_(kolo|hridel)/,"kolaV"],[/^V_kotva/,"kotvaV"],[/^V_pastorek/,"pastorkyV"],[/^V_buben/,"bubenV"],[/^V_(zavazi|kladka|hak|lano)/,"zavaziV"],[/^V_/,"ramV"],[/^IX_(kolo_dolni|dolni_osa)/,"hodinyIX"],[/^IX_(kolo_horni|horni_osa)/,"ctvrtiIX"],[/^IX_/,"prevodIX"],[/^X_(kotouc|osa)/,"tyden"],[/^X_paprsek/,"paprsek"],[/^X_pero/,"pero"],[/^X_/,"pakaX"],[/^XII_mesic/,"terce"],[/^XII_(kotouc|pole|osa)/,"kotouc"],[/^XII_/,"prevodXII"],[/^podlaha/,"podlaha"],[/^stojka/,"stojka"],[/^nosnik/,"nosnik"],[/^(podstavec|konzola)/,"podstavec"]],help:{k114:["v",["Sluneční kolo, 114 zubů","Otočí se jednou za den a nese s sebou oběžné kolo. Průměr má 93 cm."],["Sun wheel, 114 teeth","It turns once a day and carries the planet wheel with it. It is 93 cm across."],["Sonnenrad, 114 Zähne","Es dreht sich einmal am Tag und trägt das Umlaufrad mit. Sein Durchmesser beträgt 93 cm."]],k118:["v",["Měsíční kolo, 118 zubů","Má o čtyři zuby víc než sluneční, proto se za ním denně opozdí o 12 stupňů."],["Moon wheel, 118 teeth","It has four teeth more than the Sun wheel, so it falls 12 degrees behind it every day."],["Mondrad, 118 Zähne","Es hat vier Zähne mehr als das Sonnenrad und bleibt daher täglich um 12 Grad hinter ihm zurück."]],k59:["v",["Vnitřní kolo, 59 zubů","Je spojené s měsíčním kolem a pohání vložený pastorek."],["Inner wheel, 59 teeth","It is joined to the Moon wheel and drives the inserted pinion."],["Inneres Rad, 59 Zähne","Es ist mit dem Mondrad verbunden und treibt den eingesetzten Trieb."]],k73:["v",["Kolo zvěrokruhu, 73 zubů","Za rok udělá o jednu otáčku víc než Slunce."],["Zodiac wheel, 73 teeth","In a year it makes one turn more than the Sun."],["Tierkreisrad, 73 Zähne","In einem Jahr macht es eine Umdrehung mehr als die Sonne."]],k30:["v",["Oběžné kolo, 30 zubů","Obíhá se slunečním kolem a vůči němu se otočí za 15 dní."],["Planet wheel, 30 teeth","It goes round with the Sun wheel and turns against it in 15 days."],["Umlaufrad, 30 Zähne","Es läuft mit dem Sonnenrad um und dreht sich ihm gegenüber in 15 Tagen einmal."]],k6:["o",["Vložený pastorek, 6 zubů","Přenáší pohyb z kola s 59 zuby na oběžné kolo. Na výkresu je to malý kroužek mezi nimi."],["Inserted pinion, 6 teeth","It passes the motion from the wheel with 59 teeth to the planet wheel. On the drawing it is a small circle between them."],["Eingesetzter Trieb, 6 Zähne","Er überträgt die Bewegung vom Rad mit 59 Zähnen auf das Umlaufrad. Auf der Zeichnung ist er ein kleiner Kreis dazwischen."]],k3:["o",["Pastorek, 3 zuby","Sedí na ose oběžného kola a posouvá zvěrokruh proti Slunci o jednu otáčku za rok."],["Pinion, 3 teeth","It sits on the axis of the planet wheel and moves the zodiac against the Sun by one turn a year."],["Trieb, 3 Zähne","Er sitzt auf der Achse des Umlaufrads und verschiebt den Tierkreis gegen die Sonne um eine Umdrehung im Jahr."]],cep:["q",["Čep oběžného kola","Nese ho sluneční kolo."],["Stud of the planet wheel","It is carried by the Sun wheel."],["Zapfen des Umlaufrads","Ihn trägt das Sonnenrad."]],osa:["q",["Osa ukazovacího stroje","Společná osa kol Slunce, Měsíce a zvěrokruhu."],["Axis of the indicating work","The common axis of the wheels of the Sun, the Moon and the zodiac."],["Achse des Zeigerwerks","Die gemeinsame Achse der Räder von Sonne, Mond und Tierkreis."]],mezikolo:["j",["Mezilehlé kolo","Mělo pohánět sluneční i měsíční kolo. Na výkresu je větší než dochovaný kus a zuby nemá, proto stojí."],["Intermediate wheel","It was to drive both the Sun wheel and the Moon wheel. On the drawing it is larger than the surviving piece and has no teeth, so it stands still."],["Zwischenrad","Es sollte Sonnen- und Mondrad treiben. Auf der Zeichnung ist es größer als das erhaltene Stück und hat keine Zähne, deshalb steht es still."]],hnaci:["j",["Hnací kolo","Sem měl přicházet pohyb od hlavního stroje. Záběr se svislým hřídelem Leowille nezakreslil."],["Driving wheel","Here the motion was to arrive from the main movement. Leowille did not draw how it meshed with the vertical arbor."],["Antriebsrad","Hier sollte die Bewegung vom Hauptwerk ankommen. Den Eingriff mit der senkrechten Welle zeichnete Leowille nicht."]],deska:["j",["Kalendářní deska","Otočná deska kalendáře. Její údaje model nemá."],["Calendar plate","The turning plate of the calendar. The model leaves out its data."],["Kalenderscheibe","Die drehbare Scheibe des Kalenders. Ihre Angaben fehlen im Modell."]],osadesky:["q",["Osa kalendářní desky","Deska se na ní otáčela."],["Axis of the calendar plate","The plate turned on it."],["Achse der Kalenderscheibe","Auf ihr drehte sich die Scheibe."]],tyc:["j",["Tyč ke kalendáři","Vede od ukazovacího stroje k desce. Jak s ní hýbala, výkres neukazuje."],["Rod to the calendar","It leads from the indicating work to the plate. The drawing does not show how it moved the plate."],["Stange zum Kalender","Sie führt vom Zeigerwerk zur Scheibe. Wie sie diese bewegte, zeigt die Zeichnung nicht."]],valec:["j",["Válec zvonkohry","Dřevěný válec o průměru asi 44 cm, kolíky na něm zvedají páky ke zvonkům."],["Barrel of the carillon","A wooden barrel about 44 cm across; its pins lift the levers to the bells."],["Walze des Glockenspiels","Eine Holzwalze von etwa 44 cm Durchmesser, ihre Stifte heben die Hebel zu den Glocken."]],koliky:["q",["Kolíky na válci","Určovaly melodii. Skladby neznáme, jejich rozmístění je proto náhodné."],["Pins on the barrel","They determined the tune. The tunes are unknown, so the pins are placed at random."],["Stifte auf der Walze","Sie bestimmten die Melodie. Die Melodien sind unbekannt, die Verteilung ist daher zufällig."]],zvonky:["j",["Zvonky","Výkres jich má asi 19, Jurende roku 1813 napočítal 11. Velikost a rozestupy jsou odhad."],["Bells","The drawing has about 19; in 1813 Jurende counted 11. Their size and spacing are an estimate."],["Glocken","Die Zeichnung hat etwa 19, Jurende zählte 1813 elf. Größe und Abstände sind geschätzt."]],klaviatura:["j",["Klaviatura","Páky, které kolíky zvedají a které tlučou do zvonků."],["Keyboard","Levers that are lifted by the pins and strike the bells."],["Klaviatur","Hebel, die von den Stiften gehoben werden und die Glocken anschlagen."]],stojanVI:["j",["Stojan zvonkohry","Nese válec, páky i zvonky."],["Stand of the carillon","It carries the barrel, the levers and the bells."],["Gestell des Glockenspiels","Es trägt Walze, Hebel und Glocken."]],kolaI:["j",["Kola hlavního stroje","Tři kola nad sebou, největší má průměr asi 49 cm. Počty zubů neznáme, věnce jsou proto hladké."],["Wheels of the main movement","Three wheels one above the other, the largest about 49 cm across. We do not know the numbers of teeth, so the rims are smooth."],["Räder des Hauptwerks","Drei Räder übereinander, das größte mit etwa 49 cm Durchmesser. Die Zähnezahlen sind unbekannt, die Kränze daher glatt."]],kotvaI:["j",["Kotva hlavního stroje","Řídila chod stroje. Kyvadlo k ní Leowille nenakreslil."],["Anchor of the main movement","It controlled the going of the movement. Leowille did not draw its pendulum."],["Anker des Hauptwerks","Er regelte den Gang des Werks. Das Pendel dazu zeichnete Leowille nicht."]],svisly:["j",["Svislý hřídel","Přenáší pohyb hlavního stroje nahoru k Měsíci a dolů k ukazovacímu stroji."],["Vertical arbor","It takes the motion of the main movement up to the Moon and down to the indicating work."],["Senkrechte Welle","Sie überträgt die Bewegung des Hauptwerks hinauf zum Mond und hinunter zum Zeigerwerk."]],druhy:["d",["Druhý svislý hřídel","K čemu sloužil, výkres neukazuje."],["Second vertical arbor","The drawing does not show what it was for."],["Zweite senkrechte Welle","Wozu sie diente, zeigt die Zeichnung nicht."]],odber:["j",["Odběr pohybu","Malé kolo na hřídeli velkého kola pohání věnce na svislých hřídelích."],["Take-off of the motion","A small wheel on the arbor of the great wheel drives the rims on the vertical arbors."],["Abnahme der Bewegung","Ein kleines Rad auf der Welle des Bodenrads treibt die Kränze auf den senkrechten Wellen."]],pastorkyI:["q",["Pastorky hlavního stroje","Spojují kola mezi sebou."],["Pinions of the main movement","They connect the wheels with one another."],["Triebe des Hauptwerks","Sie verbinden die Räder miteinander."]],bubenI:["q",["Buben hlavního stroje","Navíjí se na něj lano závaží."],["Drum of the main movement","The rope of the weight is wound on it."],["Trommel des Hauptwerks","Auf sie wird das Seil des Gewichts gewickelt."]],zavaziI:["j",["Závaží hlavního stroje","Visí na kladce a dvou pramenech lana. V modelu stojí."],["Weight of the main movement","It hangs from a pulley on two lengths of rope. In the model it stands still."],["Gewicht des Hauptwerks","Es hängt an einer Rolle und zwei Seilsträngen. Im Modell steht es still."]],ramI:["j",["Rám hlavního stroje","Asi 55 cm široký a 105 cm vysoký. Přední strana je z výkresu, zadní je doplněná."],["Frame of the main movement","About 55 cm wide and 105 cm high. The front is from the drawing, the rear is added."],["Rahmen des Hauptwerks","Etwa 55 cm breit und 105 cm hoch. Die Vorderseite ist aus der Zeichnung, die hintere ergänzt."]],kolaII:["d",["Kola bicího stroje","Dvě kola o průměru asi 33 a 28 cm."],["Wheels of the striking movement","Two wheels about 33 and 28 cm across."],["Räder des Schlagwerks","Zwei Räder von etwa 33 und 28 cm Durchmesser."]],kruhII:["e",["Kruh nad bicím strojem","Může to být zvon i kotouč, výkres to nerozlišuje."],["Circle above the striking movement","It may be a bell or a disc; the drawing does not tell."],["Kreis über dem Schlagwerk","Er kann eine Glocke oder eine Scheibe sein, die Zeichnung lässt es offen."]],kladivo:["e",["Táhlo vzhůru","Vede do klenby, nejspíš ke kladivu u zvonu. Kde končilo, výkres neukazuje."],["Rod leading upwards","It goes into the vault, probably to the hammer of a bell. The drawing does not show where it ended."],["Zugstange nach oben","Sie führt ins Gewölbe, wahrscheinlich zum Hammer einer Glocke. Wo sie endete, zeigt die Zeichnung nicht."]],pakyII:["e",["Páky bicího stroje","Nejspíš vypouštěly a zastavovaly bití."],["Levers of the striking movement","They probably released and stopped the striking."],["Hebel des Schlagwerks","Sie lösten das Schlagen wahrscheinlich aus und hielten es an."]],ramII:["d",["Rám bicího stroje","Přední strana je z výkresu, zadní je doplněná."],["Frame of the striking movement","The front is from the drawing, the rear is added."],["Rahmen des Schlagwerks","Die Vorderseite ist aus der Zeichnung, die hintere ergänzt."]],cevnik:["j",["Cévový pastorek","Přenáší pohyb z vodorovného hřídele na kolotoč figur."],["Lantern pinion","It passes the motion from the horizontal arbor to the carousel of figures."],["Hohltrieb","Er überträgt die Bewegung von der waagerechten Welle auf das Figurenkarussell."]],hridelIII:["j",["Vodorovný hřídel","Spojuje oba kolotoče, aby se točily zároveň."],["Horizontal arbor","It links the two carousels so that they turn together."],["Waagerechte Welle","Sie verbindet beide Karusselle, damit sie sich gemeinsam drehen."]],kolotoc:["j",["Kolotoč figur","Podle Jurendeho tu jezdili Tři králové a zvířata. Figury na výkresu nejsou."],["Carousel of figures","According to Jurende the Three Kings and the animals rode here. The drawing shows no figures."],["Figurenkarussell","Nach Jurende fuhren hier die Heiligen Drei Könige und die Tiere. Figuren zeigt die Zeichnung nicht."]],hridelXI:["j",["Hřídel kolotoče","Nese dolní a horní kolo."],["Arbor of the carousel","It carries the lower and the upper wheel."],["Welle des Karussells","Sie trägt das untere und das obere Rad."]],cevnikXI:["j",["Pohon kolotoče","Kuželová kola a cévový pastorek berou pohyb od stroje zvonkohry."],["Drive of the carousel","Bevel wheels and a lantern pinion take the motion from the movement of the carillon."],["Antrieb des Karussells","Kegelräder und ein Hohltrieb nehmen die Bewegung vom Werk des Glockenspiels ab."]],vetrnik:["j",["Větrník","Brzdí stroj zvonkohry, aby hrál rovnoměrně."],["Fly","It slows the movement of the carillon so that it plays evenly."],["Windfang","Er bremst das Werk des Glockenspiels, damit es gleichmäßig spielt."]],bubenIIII:["j",["Buben a lano zvonkohry","Lano vede vzhůru. Závaží na výkresu není, proto chybí i v modelu."],["Drum and rope of the carillon","The rope leads upwards. The weight is not on the drawing, so it is missing from the model too."],["Trommel und Seil des Glockenspiels","Das Seil führt nach oben. Das Gewicht fehlt auf der Zeichnung und daher auch im Modell."]],pakaIIII:["j",["Vypouštěcí páka","Drží stroj zvonkohry, dokud ho hlavní stroj nevypustí."],["Release lever","It holds the movement of the carillon until the main movement releases it."],["Auslösehebel","Er hält das Werk des Glockenspiels, bis das Hauptwerk es auslöst."]],kolaIIII:["j",["Kola stroje zvonkohry","Otáčela válcem i kolotoči figur. Počty zubů neznáme."],["Wheels of the carillon movement","They turned the barrel and the carousels of figures. The numbers of teeth are unknown."],["Räder des Glockenspielwerks","Sie drehten die Walze und die Figurenkarusselle. Die Zähnezahlen sind unbekannt."]],spojka:["j",["Spojka","Spojuje stroj s válcem zvonkohry a s pohonem kolotočů."],["Coupling","It connects the movement with the barrel of the carillon and the drive of the carousels."],["Kupplung","Sie verbindet das Werk mit der Walze des Glockenspiels und dem Antrieb der Karusselle."]],ramIIII:["j",["Rám stroje zvonkohry","Přední strana je z výkresu, zadní je doplněná."],["Frame of the carillon movement","The front is from the drawing, the rear is added."],["Rahmen des Glockenspielwerks","Die Vorderseite ist aus der Zeichnung, die hintere ergänzt."]],vypousteni:["e",["Páky vypouštění","Nejspíš předávaly povel mezi stroji, například ke spuštění zvonkohry."],["Release levers","They probably passed a signal between the movements, for example to start the carillon."],["Hebel der Auslösung","Sie gaben wahrscheinlich ein Signal zwischen den Werken weiter, etwa zum Start des Glockenspiels."]],snury:["d",["Šňůry","Patří k vypouštění. Odkud vedou tři šňůry vlevo nahoře, výkres neukazuje."],["Cords","They belong to the release. The drawing does not show where the three cords at the top left come from."],["Schnüre","Sie gehören zur Auslösung. Woher die drei Schnüre links oben kommen, zeigt die Zeichnung nicht."]],kyvadlo:["d",["Kyvadlo","Na výkresu je dlouhé asi 1,8 m, sekundové by mělo zhruba jeden metr. Zda je nakreslené v měřítku, nevíme."],["Pendulum","On the drawing it is about 1.8 m long; a seconds pendulum would be about one metre. We do not know whether it is drawn to scale."],["Pendel","Auf der Zeichnung ist es etwa 1,8 m lang, ein Sekundenpendel hätte rund einen Meter. Ob es maßstäblich gezeichnet ist, wissen wir nicht."]],kolaV:["d",["Kola sekundového stroje","Tři kola, horní leží přesně za středem sekundového ciferníku."],["Wheels of the seconds movement","Three wheels; the upper one lies exactly behind the centre of the seconds dial."],["Räder des Sekundenwerks","Drei Räder, das obere liegt genau hinter der Mitte des Sekundenzifferblatts."]],kotvaV:["d",["Kotva sekundového stroje","Propouští horní kolo po zubech podle kyvadla."],["Anchor of the seconds movement","It lets the upper wheel pass tooth by tooth in time with the pendulum."],["Anker des Sekundenwerks","Er lässt das obere Rad im Takt des Pendels Zahn um Zahn weiter."]],pastorkyV:["q",["Pastorky sekundového stroje","Spojují kola mezi sebou."],["Pinions of the seconds movement","They connect the wheels with one another."],["Triebe des Sekundenwerks","Sie verbinden die Räder miteinander."]],bubenV:["q",["Buben sekundového stroje","Jeho velikost je odvozená z rozteče lan."],["Drum of the seconds movement","Its size is derived from the distance between the ropes."],["Trommel des Sekundenwerks","Ihre Größe ist aus dem Abstand der Seile abgeleitet."]],zavaziV:["d",["Závaží sekundového stroje","Visí na kladce. V modelu stojí."],["Weight of the seconds movement","It hangs from a pulley. In the model it stands still."],["Gewicht des Sekundenwerks","Es hängt an einer Rolle. Im Modell steht es still."]],ramV:["d",["Rám sekundového stroje","Přední strana je z výkresu, zadní je doplněná."],["Frame of the seconds movement","The front is from the drawing, the rear is added."],["Rahmen des Sekundenwerks","Die Vorderseite ist aus der Zeichnung, die hintere ergänzt."]],hodinyIX:["j",["Kolo hodinové ručky","Leží za malým ciferníkem hodin."],["Wheel of the hour hand","It lies behind the small dial of the hours."],["Rad des Stundenzeigers","Es liegt hinter dem kleinen Zifferblatt der Stunden."]],ctvrtiIX:["j",["Kolo čtvrťové ručky","Leží za malým ciferníkem čtvrtí."],["Wheel of the quarter hand","It lies behind the small dial of the quarters."],["Rad des Viertelzeigers","Es liegt hinter dem kleinen Zifferblatt der Viertel."]],prevodIX:["j",["Převod k malým ciferníkům","Šikmý a svislý hřídel s kuželovými koly přivádějí pohyb hlavního stroje."],["Drive to the small dials","An inclined and a vertical arbor with bevel wheels bring the motion of the main movement."],["Antrieb der kleinen Zifferblätter","Eine schräge und eine senkrechte Welle mit Kegelrädern bringen die Bewegung des Hauptwerks."]],tyden:["k",["Týdenní kotouč","Každý den se posune o jedno ze sedmi polí."],["Weekly disc","Every day it moves on by one of its seven fields."],["Wochenscheibe","Jeden Tag rückt sie um eines ihrer sieben Felder weiter."]],paprsek:["d",["Hranice polí","Dělí kotouč na sedm dní. Vládce dnů, které v polích nakreslil Leowille, model nemá."],["Edge of a field","The lines divide the disc into seven days. The model leaves out the rulers of the days that Leowille drew in the fields."],["Grenze der Felder","Die Linien teilen die Scheibe in sieben Tage. Die Tagesherrscher, die Leowille in die Felder zeichnete, fehlen im Modell."]],pero:["d",["Pero západky","Přitlačuje západku ke kotouči."],["Spring of the click","It presses the click against the disc."],["Feder der Sperrklinke","Sie drückt die Klinke an die Scheibe."]],pakaX:["k",["Páka týdenního kotouče","Jednou za den posune kotouč, západka ho pak drží na místě."],["Lever of the weekly disc","Once a day it moves the disc on, and the click then holds it in place."],["Hebel der Wochenscheibe","Einmal am Tag schiebt er die Scheibe weiter, die Klinke hält sie dann fest."]],terce:["j",["Terč Měsíce","Dva terče na kotouči znázorňují Měsíc."],["Roundel of the Moon","The two roundels on the disc represent the Moon."],["Mondfläche","Die beiden Kreisflächen auf der Scheibe stellen den Mond dar."]],kotouc:["j",["Kotouč Měsíce","Měl ukazovat proměny Měsíce. V modelu stojí."],["Moon disc","It was to show the changes of the Moon. In the model it stands still."],["Mondscheibe","Sie sollte den Wandel des Mondes zeigen. Im Modell steht sie still."]],prevodXII:["j",["Převod k Měsíci","Kuželová kola a vodorovný hřídel od hlavního stroje. Jak otáčely kotoučem, výkres neukazuje."],["Drive to the Moon","Bevel wheels and a horizontal arbor from the main movement. The drawing does not show how they turned the disc."],["Antrieb des Mondes","Kegelräder und eine waagerechte Welle vom Hauptwerk. Wie sie die Scheibe drehten, zeigt die Zeichnung nicht."]],podlaha:["d",["Podlaha","Stroj stál ve třech patrech nad sebou."],["Floor","The movement stood on three floors one above the other."],["Boden","Das Werk stand auf drei Böden übereinander."]],stojka:["h",["Stojka","Svislý trám na okraji výklenku."],["Post","A vertical beam at the edge of the niche."],["Pfosten","Ein senkrechter Balken am Rand der Nische."]],nosnik:["d",["Trám","Nese desku kalendáře nebo kotouč Měsíce."],["Beam","It carries the calendar plate or the Moon disc."],["Balken","Er trägt die Kalenderscheibe oder die Mondscheibe."]],podstavec:["d",["Podstavec","Nese jeden ze strojů."],["Base","It carries one of the movements."],["Sockel","Er trägt eines der Werke."]]}};var Ov=an(1955,5,9,12),rd=()=>{let e=Object.fromEntries(new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Prague",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23"}).formatToParts(new Date).map((t)=>[t.type,+t.value]));return an(e.year,e.month,e.day,e.hour+e.minute/60+e.second/3600)},yi={merkur:[87.969,252.251],venuse:[224.701,181.98],zeme:[365.257,100.466],mars:[686.96,355.433],jupiter:[4332.59,34.352],saturn:[10757.7,50.077]},Bv=Object.fromEntries("merkur venuse zeme mars jupiter saturn".split(" ").map((e,t)=>[e,360*(0.08+t*0.171)])),Hv=(e,t)=>at(270-yi[e][1]-360/yi[e][0]*(t-0.5),360),is=(e)=>{let t=(at(e,1)-0.5)*1440;return t>=-0.000001&&t<6?Math.max(0,t):null},Us=(e,t,n)=>Math.min(1,Math.max(0,(e-t)/(n-t))),dl=(e)=>e===null?{l:0,p:0}:{l:0.5*Us(e,2.5,3)+0.5*Us(e,4,5),p:0.5*Us(e,2,2.5)+Us(e,3,4)+0.5*Us(e,4,5)},Gv=[["kováři odbíjejí poledne","the smiths strike noon","die Schmiede schlagen Mittag"],["varhanová pastorále","an organ pastorale","eine Orgelpastorale"],["Za Náměšťó na kopečko, krátce pravá točna, pak levá","the song Za Náměšťó na kopečko, first the right turntable, then the left","das Lied Za Náměšťó na kopečko, erst die rechte Drehscheibe, dann die linke"],["Daleká, šeroká je cesta po Holomóc, pravá točna","the song Daleká, šeroká je cesta po Holomóc, the right turntable","das Lied Daleká, šeroká je cesta po Holomóc, die rechte Drehscheibe"],["Vrbe se nám zelenajó, obě točny proti sobě","the song Vrbe se nám zelenajó, both turntables against each other","das Lied Vrbe se nám zelenajó, beide Drehscheiben gegeneinander"],["kohout zakokrhá","the cock crows","der Hahn kräht"]],ad=["Polední hra","The noon play","Das Mittagsspiel"],Ns=(e)=>new Date(Date.UTC(2000,0,1)+Math.floor(e)*86400000).getUTCFullYear(),Wv={hands:["Délka a tvar ručky jsou domněnka, oběžná doba ne.","The length and shape of the hand are conjecture, its period is not.","Länge und Form des Zeigers sind eine Vermutung, die Umlaufzeit nicht."]},ns=(e,t,n)=>["r",e,t,n],ot={id:"1955",fov:20,speeds:[1,10,60,1440,86400],name:["Dnešní orloj, 1955","Today’s clock, 1955","Die heutige Uhr, 1955"],notice:["Mozaiku, figury a kresby na ciferníkách model záměrně nezobrazuje, protože dílo Karla Svolinského a Marie Svolinské je chráněné autorským právem. Místo nich jsou jen jednobarevné plochy a jednoduché tvary.","The model deliberately leaves out the mosaic, the figures and the drawings on the dials, because the work of Karel Svolinský and Marie Svolinská is protected by copyright. In their place there are only plain surfaces and simple shapes.","Mosaik, Figuren und Zeichnungen auf den Zifferblättern zeigt das Modell absichtlich nicht, weil das Werk von Karel Svolinský und Marie Svolinská urheberrechtlich geschützt ist. An ihrer Stelle stehen nur einfarbige Flächen und einfache Formen."],about:["Líc orloje, který stojí na olomoucké radnici a byl odhalen 9. května 1955. Navrhl ho Karel Svolinský, sochařské předlohy figur vytvořila Marie Svolinská, hodinářem byl Konrád Schuster. Míry stavby a ciferníků jsou odečtené z fotografií. Radnice je ze společného modelu pro všechny podoby orloje a má stav z let 1863 až 1881. Jednobarevná stěna a jednoduché tvary nejsou podoba orloje.","The front of the clock that stands on the Olomouc town hall and was unveiled on 9 May 1955. It was designed by Karel Svolinský, Marie Svolinská made the sculptor’s models for the figures, and the clockmaker was Konrád Schuster. The measurements of the building and the dials are read from photographs. The town hall comes from the model shared by all versions of the clock and shows its state between 1863 and 1881. The plain wall and the simple shapes are not what the clock looks like.","Die Schauseite der Uhr, die am Olmützer Rathaus steht und am 9. Mai 1955 enthüllt wurde. Entworfen hat sie Karel Svolinský, die bildhauerischen Modelle der Figuren schuf Marie Svolinská, Uhrmacher war Konrád Schuster. Die Maße des Baus und der Zifferblätter sind aus Fotografien abgelesen. Das Rathaus stammt aus dem gemeinsamen Modell für alle Fassungen der Uhr und zeigt den Zustand zwischen 1863 und 1881. Die einfarbige Wand und die einfachen Formen sind nicht das Aussehen der Uhr."],moves:["Hodinová a minutová ručka ukazují nastavený čas, letopočet se přepne o silvestrovské půlnoci. Ručky planet obíhají proti směru hodin skutečnými oběžnými dobami a rovnoměrně, jejich postavení je dnešní výpočet. Od polohy na obloze se proto mohou lišit, nejvíc Merkur, asi o 20°. V poledne se otáčejí točny s figurami: pořadí a směr odpovídají orloji, rychlost a stejná délka částí jsou zvolené.","The hour and minute hands show the time that is set; the year changes at midnight on New Year’s Eve. The hands of the planets run counterclockwise with the true orbital periods and at a uniform speed; their positions are computed today. They may therefore differ from the real places of the planets, Mercury the most, by about 20°. At noon the turntables with the figures revolve: the order and the direction are those of the clock, the speed and the equal length of the parts are chosen.","Stunden- und Minutenzeiger zeigen die eingestellte Zeit, die Jahreszahl springt in der Silvesternacht um. Die Planetenzeiger laufen gegen den Uhrzeigersinn mit den wahren Umlaufzeiten und gleichmäßig, ihre Stellung ist heute berechnet. Von den wirklichen Örtern können sie deshalb abweichen, am meisten Merkur, um etwa 20°. Mittags drehen sich die Scheiben mit den Figuren: Reihenfolge und Drehsinn entsprechen der Uhr, Geschwindigkeit und gleiche Länge der Teile sind gewählt."],stands:["Čtyřiadvacetihodinová ručka, hvězdná mapa, kalendář s malými ciferníky a měsíční koule stojí, protože nevíme, jaký převod nebo krok je pohání. Kováři, hudebníci a kohout stojí také, model jejich podobu nezobrazuje.","The twenty-four-hour hand, the star map, the calendar with its small dials and the Moon ball stand still, because we do not know what gearing or step drives them. The smiths, the musicians and the cock stand still too; the model does not show what they look like.","Der Vierundzwanzigstundenzeiger, die Sternkarte, der Kalender mit seinen kleinen Zifferblättern und die Mondkugel stehen still, weil wir nicht wissen, welche Übersetzung oder welcher Schritt sie antreibt. Auch Schmiede, Musiker und Hahn stehen still, ihr Aussehen zeigt das Modell nicht."],credits:["Autoři orloje: Karel Svolinský, Marie Svolinská, hodinář Konrád Schuster; stojí na olomoucké radnici. Model © 2026 David Knespl. Prameny: A. Drábek, Olomoucký orloj, 1957; P. Zatloukal, Olomoucký orloj Karla Svolinského, 2001; D. Knespl, Chyba planetního číselníku olomouckého orloje, 2021.","Authors of the clock: Karel Svolinský, Marie Svolinská, clockmaker Konrád Schuster; it stands on the Olomouc town hall. Model © 2026 David Knespl. Sources: A. Drábek, Olomoucký orloj, 1957; P. Zatloukal, Olomoucký orloj Karla Svolinského, 2001; D. Knespl, Chyba planetního číselníku olomouckého orloje, 2021.","Urheber der Uhr: Karel Svolinský, Marie Svolinská, Uhrmacher Konrád Schuster; sie steht am Olmützer Rathaus. Modell © 2026 David Knespl. Quellen: A. Drábek, Olomoucký orloj, 1957; P. Zatloukal, Olomoucký orloj Karla Svolinského, 2001; D. Knespl, Chyba planetního číselníku olomouckého orloje, 2021."],status:["Postavení planet je dnešní výpočet.","The positions of the planets are computed today.","Die Stellung der Planeten ist heute berechnet."],TX:{aNoon:["Pustit polední hru","Start the noon play","Mittagsspiel starten"],aYear:["Ukázat Nový rok","Show New Year","Neujahr zeigen"]},time:{low:an(1955,5,9),high:an(2101,1,1)-0.000001,own:Ov,now:rd,start:rd,ownName:["Odhalení 9. 5. 1955","Unveiling, 9 May 1955","Enthüllung 9. 5. 1955"],explain:["Po otevření ukazuje orloj dnešní datum a středoevropský čas.","When opened, the clock shows today’s date and Central European time.","Beim Öffnen zeigt die Uhr das heutige Datum und die mitteleuropäische Zeit."]},acts:(e)=>({aNoon:()=>{e.go(Math.floor(e.D)+0.5),e.speeds(10),e.play(!0)},aYear:()=>{let t=Ns(e.D);e.go(an(t+1,1,1)-0.00003472222222222222),e.speeds(1),e.play(!0)}}),side:{1955:{turn:1.25,far:75,ground:0.3,box:[[-24,0.3,-2],[30,34,4]]}},pose(e){let t=at(e,1)*1440,n=dl(is(e)),i=String(Ns(e)),s={minuty:t*6-297/Math.PI,hodiny:t/2-570.6/Math.PI,tocna_l:360*n.l,tocna_p:-360*n.p};for(let r in yi)s[r]=Hv(r,e)-Bv[r];return{turn:s,hide:(r)=>r.startsWith("rok")&&r[4]!==i[r[3]]}},caption:(e)=>{let t=is(e);return t===null?null:[0,1,2].map((n)=>`${ad[n]} ${Math.floor(t)+1}/6: ${Gv[Math.floor(t)][n]}`)},shows:(e,{say:t,hm:n,day:i})=>[[t(["Hodiny a minuty","Hours and minutes","Stunden und Minuten"]),n],[t(["Datum na ručce Země","Date on the Earth hand","Datum am Erdzeiger"]),i({day:"numeric",month:"long"})],[t(["Letopočet","Year","Jahreszahl"]),String(Ns(e))],[t(ad),is(e)===null?t(["ve 12 hodin","at 12 o’clock","um 12 Uhr"]):`${Math.floor(is(e))+1}/6`]],stops:{celek:{b:["Čelně","Front","Vorn"],h:["Dnešní orloj","Today’s clock","Die heutige Uhr"],view:[[0,7.05,0],[6.8,14.9],[0,0,1]],act:"aNoon",t:["Orloj Karla Svolinského ukazuje čas, postavení planet, kalendář a hvězdnou oblohu. V poledne hraje šest minut a v otvorech se objevují postavy řemesel a povolání.","Karel Svolinský’s clock shows the time, the positions of the planets, a calendar and the starry sky. At noon it plays for six minutes, and figures of trades and professions appear in the openings.","Die Uhr von Karel Svolinský zeigt die Zeit, die Stellung der Planeten, einen Kalender und den Sternenhimmel. Mittags spielt sie sechs Minuten lang, und in den Öffnungen erscheinen Figuren von Handwerken und Berufen."]},portal:{b:["Portál","Portal","Portal"],h:["Portál na radnici","The portal on the town hall","Das Portal am Rathaus"],view:[[0,10.5,1],[8.8,21.4],[-0.05,-0.08,1]],t:["Starý portál se zbořil a na jeho místě vznikla po roce 1950 kopie, postavená hlavně podle fotografií. Od starého portálu se liší: pilíře jsou v celé výšce rovné, ovály na nich sedí výš a oblouk je asi o 20 centimetrů vyšší.","The old portal was pulled down, and after 1950 a copy was built in its place, mainly from photographs. It differs from the old portal: the piers are flat over their whole height, the ovals on them sit higher and the arch is about 20 centimetres taller.","Das alte Portal wurde abgetragen, an seiner Stelle entstand nach 1950 eine Kopie, gebaut vor allem nach Fotografien. Vom alten Portal weicht sie ab: Die Pfeiler sind über die ganze Höhe gerade, die Ovale sitzen höher, und der Bogen ist etwa 20 Zentimeter höher."]},radnice:{b:["Radnice","Town hall","Rathaus"],h:["Radnice bez pozdějších úprav","The town hall without its later changes","Das Rathaus ohne spätere Umbauten"],view:[[4,11.5,0],[50,27],[-0.22,-0.09,1]],t:["Radnice je v modelu společná pro všechny podoby orloje a ukazuje stav z let 1863 až 1881. Pozdější přestavby jí chybějí, třeba obloukové výklady vlevo a zděné přízemí s terasou vpravo od portálu.","The town hall is shared by all versions of the clock and shows its state between 1863 and 1881. Later alterations are missing, such as the arched shop windows on the left and the masonry ground floor with a terrace to the right of the portal.","Das Rathaus ist allen Fassungen der Uhr gemeinsam und zeigt den Zustand zwischen 1863 und 1881. Spätere Umbauten fehlen, etwa die Bogenschaufenster links und das gemauerte Erdgeschoss mit Terrasse rechts vom Portal."]},cas:{b:["Hodiny a minuty","Hours and minutes","Stunden und Minuten"],h:["Levé ciferníky","The left dials","Die linken Zifferblätter"],view:[[-1.87,5.05,0],[1.65,2.65],[0.1,-0.05,1]],act:"aHour",t:["Nahoře minuty, dole hodiny, každé na vlastním ciferníku. Tak to má olomoucký orloj už od baroka.","Minutes above, hours below, each on a dial of its own. The Olomouc clock has been arranged this way since the Baroque.","Oben die Minuten, unten die Stunden, jeweils auf einem eigenen Zifferblatt. So hält es die Olmützer Uhr seit dem Barock."]},vpravo:{b:["24 hodin a hvězdy","24 hours and stars","24 Stunden und Sterne"],h:["Pravé ciferníky","The right dials","Die rechten Zifferblätter"],view:[[1.87,5.05,0],[1.65,2.65],[-0.1,-0.05,1]],t:["Nahoře ciferník s 24 hodinami, dole otočná mapa hvězd s drátěným obzorem. Oba stojí: nevíme, jestli horní ukazuje občanský, nebo hvězdný čas ani jakým převodem se mapa otáčí.","Above, a dial with 24 hours; below, a revolving map of the stars with a wire horizon. Both stand still: we do not know whether the upper one shows civil or sidereal time, nor what gearing turns the map.","Oben ein Zifferblatt mit 24 Stunden, unten eine drehbare Sternkarte mit einem Horizont aus Draht. Beide stehen still: Wir wissen nicht, ob das obere bürgerliche Zeit oder Sternzeit zeigt und mit welcher Übersetzung sich die Karte dreht."]},planety:{b:["Planety","Planets","Planeten"],h:["Planetární ciferník","The planetary dial","Das Planetenzifferblatt"],view:[[0,5.05,0],[2.55,2.55],[0.08,-0.05,1]],act:"aMoon",t:["Ve středu je Slunce a kolem něj obíhá šest ruček od Merkuru po Saturn. Datum ukazuje protizávaží ručky Země. Na skutečné desce jsou znamení zvěrokruhu proti kalendáři posunutá o jedno pole.","The Sun is in the centre, and six hands from Mercury to Saturn move around it. The counterweight of the Earth hand shows the date. On the real plate the signs of the zodiac are one field out of step with the calendar.","In der Mitte steht die Sonne, um sie laufen sechs Zeiger von Merkur bis Saturn. Das Datum zeigt das Gegengewicht des Erdzeigers. Auf der wirklichen Tafel sind die Tierkreiszeichen gegenüber dem Kalender um ein Feld verschoben."]},kalendar:{b:["Kalendář","Calendar","Kalender"],h:["Kalendář a letopočet","Calendar and year","Kalender und Jahreszahl"],view:[[-0.02,2.3,0],[2.65,2.95],[-0.06,0.03,1]],act:"aYear",t:["Deska má 365 polí a den na ní ukazuje pevná šipka vlevo. Uvnitř je den v týdnu, měsíc, den v měsíci a měsíční koule. Pod kalendářem je letopočet, který se přepíná na Nový rok.","The plate has 365 fields, and a fixed arrow on the left points to the day. Inside are the day of the week, the month, the day of the month and the Moon ball. Below the calendar is the year, which changes on New Year’s Day.","Die Tafel hat 365 Felder, den Tag zeigt ein fester Pfeil links. Innen stehen Wochentag, Monat, Monatstag und die Mondkugel. Unter dem Kalender steht die Jahreszahl, die zu Neujahr umspringt."]},figury:{b:["Figury","Figures","Figuren"],h:["Figury a kohout","The figures and the cock","Die Figuren und der Hahn"],view:[[0,7.12,0],[5.45,2.55],[0,-0.06,1]],act:"aNoon",t:["Nahoře stojí dva kováři a dva hudebníci, dole se na dvou točnách střídá dvanáct postav, uprostřed je kohout. V modelu jsou místo nich jen jednoduché tvary.","Above stand two smiths and two musicians; below, twelve figures take turns on two turntables, with a cock in the middle. In the model there are only simple shapes in their place.","Oben stehen zwei Schmiede und zwei Musiker, unten wechseln sich auf zwei Drehscheiben zwölf Gestalten ab, in der Mitte ist der Hahn. Im Modell stehen an ihrer Stelle nur einfache Formen."]},mozaika:{b:["Mozaika","Mosaic","Mosaik"],h:["Stěna bez mozaiky","The wall without the mosaic","Die Wand ohne Mosaik"],view:[[-1.2,7.05,0.3],[5.75,14.75],[0.62,-0.02,1]],t:["Skutečnou stěnu pokrývá skleněná mozaika s hanáckými zvyky, na bocích jsou v medailonech měsíce roku. Model ukazuje jen jejich místa: dělicí čáry a obrysy medailonů.","The real wall is covered with a glass mosaic of folk customs of the Haná region; on the sides, medallions hold the months of the year. The model shows only their places: the dividing lines and the outlines of the medallions.","Die wirkliche Wand bedeckt ein Glasmosaik mit Volksbräuchen der Hanna, an den Seiten stehen in Medaillons die Monate des Jahres. Das Modell zeigt nur ihre Plätze: die Trennlinien und die Umrisse der Medaillons."]}},sure:{r:Wv.hands,o:["Míry odečtené z fotografií.","Measurements read from photographs.","Maße aus Fotografien abgelesen."],d:["Rozměr je doložený.","The size is documented.","Die Größe ist belegt."],h:["Tvar a poloha jsou domněnka.","Its shape and place are conjecture.","Form und Lage sind eine Vermutung."],n:["Dnešní doplněk.","A present-day addition.","Heutige Ergänzung."],m:["Podoba z let 1863 až 1881, pozdější úpravy model nemá.","As it was between 1863 and 1881; the model leaves out later changes.","Zustand zwischen 1863 und 1881, spätere Umbauten fehlen im Modell."],x:["Zástupný tvar, skutečnou podobu model záměrně nezobrazuje.","A placeholder; the model deliberately does not show the real look.","Ein Platzhalter; das wirkliche Aussehen zeigt das Modell absichtlich nicht."]},wide:new Set(["stena","boky","namesti","portal","stitu","radnice","vez","okno","strecha"]),keys:[[/^Rucka_minuty|^(Deska|Lem|Kruznice|Deleni|Cislice)_minuty/,"minuty"],[/^Rucka_hodiny|^(Deska|Lem|Kruznice|Deleni|Cislice)_hodiny/,"hodiny"],[/_24_O$|_24_D$/,"h24"],[/hvezd/,"hvezdy"],[/^Rucka_Merkur/,"merkur"],[/^Rucka_Venuse/,"venuse"],[/^Rucka_Zeme/,"zeme"],[/^Rucka_Mars/,"mars"],[/^Rucka_Jupiter/,"jupiter"],[/^Rucka_Saturn/,"saturn"],[/^Slunce/,"slunce"],[/^Dvanact/,"pole"],[/^Deska_planetaria/,"deska"],[/planetaria/,"ram"],[/den_v_tydnu/,"tyden"],[/mesic_v_roce/,"mesic"],[/den_v_mesici/,"den"],[/^Mesicni_koule/,"koule"],[/^Pevna_sipka/,"sipka"],[/^(Ram|Zaves)_kalendare/,"ram"],[/^(Deska_kalendare|Deleni_365|Vnitrni_kruh)/,"kalendar"],[/^Ukazatel_roku|^Cislice_letopoctu/,"rok"],[/^Kovar_|^Kovadlina/,"kovari"],[/^Klarinet|^Trubac|^Pult/,"hudebnici"],[/^Kolotoc_L_[A-Z]/,"tocna"],[/^Kolotoc_P_[A-Z]/,"tocna"],...["tkadlena","reznik","bednar","matka","urednik","diskar","rolnice","kovar","zahradnik","hazenkarka","kopac","zednik"].map((e)=>[new RegExp(`^Kolotoc_._\\d_${e}`),e]),[/^Komora_kohouta|^Mriz_kohouta/,"mrizkohouta"],[/^Kohout/,"kohout"],[/^Komora/,"komora"],[/^Mriz_bez/,"mriz"],[/^Zadni_stena/,"stena"],[/^Bocni_steny/,"boky"],[/^Delici/,"cary"],[/^Obrys_medailonu/,"medailon"],[/^Podlaha/,"podlaha"],[/^Portal_(oval_stitu|ram_ovalu)/,"ovalstit"],[/^Oval_na/,"oval"],[/^Pokracovani_rad/,"strecha"],[/^(Stit_za|Portal_(stit|svitek|fronton|jehlan|podstavec|vaza|krytina_f|lem_stitu|lista_stitu|pas_stitu|pata_stitu|rimsa_frontonu|telo_rimsy_stitu))/,"stitu"],[/^(Celni|Lem_oblouku|Pilir|Rimsa|Bok_portalu|Spara|Zaklop|Portal)/,"portal"],[/^rad_cifernik/,"veznihodiny"],[/^rad_(vezicka|zvonicka|helma|krajka|ochoz|okno_veze|chrlic)/,"vez"],[/^rad_(okno|okenka|sklo|vikyr)/,"okno"],[/^rad_(tasky|hreben|uzlabi|vetrak|bedneni|podbiti|zlab)/,"strecha"],[/^rad_zem|^zem_/,"namesti"],[/^rad_/,"radnice"]],help:{minuty:["d",["Minuty","Ručka oběhne ciferník jednou za hodinu, stupnice má po pěti minutách číslice 5 až 60."],["Minutes","The hand goes round once an hour; the scale is numbered every five minutes from 5 to 60."],["Minuten","Der Zeiger läuft einmal in der Stunde um, die Skala trägt alle fünf Minuten die Ziffern 5 bis 60."]],hodiny:["d",["Hodiny","Ručka oběhne dvanáct hodin dvakrát za den."],["Hours","The hand goes round the twelve hours twice a day."],["Stunden","Der Zeiger umläuft die zwölf Stunden zweimal am Tag."]],h24:["d",["Ciferník s 24 hodinami","Ručka tu stojí: nevíme, jestli ukazuje občanský, nebo hvězdný čas."],["Dial with 24 hours","The hand stands still here: we do not know whether it shows civil or sidereal time."],["Zifferblatt mit 24 Stunden","Der Zeiger steht hier still: Wir wissen nicht, ob er bürgerliche Zeit oder Sternzeit zeigt."]],hvezdy:["x",["Hvězdná mapa","Otočná deska s oblohou, zlacený drát vyznačuje obzor. Převod neznáme, proto stojí."],["Star map","A revolving plate with the sky; a gilt wire marks the horizon. We do not know its gearing, so it stands still."],["Sternkarte","Eine drehbare Tafel mit dem Himmel, ein vergoldeter Draht bezeichnet den Horizont. Die Übersetzung kennen wir nicht, daher steht sie still."]],merkur:ns(["Ručka Merkuru","Oběhne Slunce za 88 dní."],["Mercury hand","It goes round the Sun in 88 days."],["Merkurzeiger","Er umläuft die Sonne in 88 Tagen."]),venuse:ns(["Ručka Venuše","Oběhne Slunce za 225 dní."],["Venus hand","It goes round the Sun in 225 days."],["Venuszeiger","Er umläuft die Sonne in 225 Tagen."]),zeme:ns(["Ručka Země","Oběhne Slunce za rok. Na orloji nese glóbus s Měsícem a její protizávaží ukazuje datum."],["Earth hand","It goes round the Sun in a year. On the clock it carries a globe with the Moon, and its counterweight shows the date."],["Erdzeiger","Er umläuft die Sonne in einem Jahr. An der Uhr trägt er einen Globus mit dem Mond, sein Gegengewicht zeigt das Datum."]),mars:ns(["Ručka Marsu","Oběhne Slunce za 687 dní."],["Mars hand","It goes round the Sun in 687 days."],["Marszeiger","Er umläuft die Sonne in 687 Tagen."]),jupiter:ns(["Ručka Jupiteru","Oběhne Slunce za necelých dvanáct let."],["Jupiter hand","It goes round the Sun in just under twelve years."],["Jupiterzeiger","Er umläuft die Sonne in knapp zwölf Jahren."]),saturn:ns(["Ručka Saturnu","Oběhne Slunce za dvacet devět a půl roku."],["Saturn hand","It goes round the Sun in twenty-nine and a half years."],["Saturnzeiger","Er umläuft die Sonne in neunundzwanzigeinhalb Jahren."]),slunce:["h",["Slunce","Stojí ve středu planetárního ciferníku."],["The Sun","It stands in the centre of the planetary dial."],["Die Sonne","Sie steht in der Mitte des Planetenzifferblatts."]],pole:["x",["Dvanáct polí zvěrokruhu","Na orloji jsou v nich znamení. Proti kalendáři jsou posunutá o jedno pole."],["Twelve fields of the zodiac","On the clock they hold the signs, which are one field out of step with the calendar."],["Zwölf Felder des Tierkreises","An der Uhr stehen darin die Zeichen. Gegenüber dem Kalender sind sie um ein Feld verschoben."]],deska:["x",["Deska planetárního ciferníku","Na orloji ji pokrývá malba s ročními dobami a prstencem měsíců."],["Plate of the planetary dial","On the clock it carries a painting with the seasons and a ring of the months."],["Tafel des Planetenzifferblatts","An der Uhr trägt sie eine Malerei mit den Jahreszeiten und einen Ring der Monate."]],ram:["o",["Rám velkého ciferníku","Rám z tombaku se sklem je nahoře zavěšený na pantu."],["Frame of the large dial","The tombac frame with its glass hangs on a hinge at the top."],["Rahmen des großen Zifferblatts","Der Tombakrahmen mit dem Glas hängt oben an einem Scharnier."]],kalendar:["x",["Kalendářní deska","Má 365 polí, den ukazuje pevná šipka vlevo. Smysl otáčení neznáme, proto deska stojí."],["Calendar plate","It has 365 fields; the fixed arrow on the left points to the day. We do not know which way it turns, so it stands still."],["Kalendertafel","Sie hat 365 Felder, den Tag zeigt der feste Pfeil links. Den Drehsinn kennen wir nicht, daher steht sie still."]],sipka:["h",["Pevná šipka","Ukazuje na kalendářní desce dnešní den."],["Fixed arrow","It points to the current day on the calendar plate."],["Fester Pfeil","Er zeigt auf der Kalendertafel den heutigen Tag."]],tyden:["h",["Den v týdnu","Malý ciferník se sedmi poli. Stojí, protože uspořádání neznáme."],["Day of the week","A small dial with seven fields. It stands still because we do not know its arrangement."],["Wochentag","Ein kleines Zifferblatt mit sieben Feldern. Es steht still, weil wir die Anordnung nicht kennen."]],mesic:["h",["Měsíc v roce","Malý ciferník s dvanácti poli. Stojí, protože uspořádání neznáme."],["Month","A small dial with twelve fields. It stands still because we do not know its arrangement."],["Monat","Ein kleines Zifferblatt mit zwölf Feldern. Es steht still, weil wir die Anordnung nicht kennen."]],den:["h",["Den v měsíci","Malý ciferník s 31 poli. Stojí, protože uspořádání neznáme."],["Day of the month","A small dial with 31 fields. It stands still because we do not know its arrangement."],["Monatstag","Ein kleines Zifferblatt mit 31 Feldern. Es steht still, weil wir die Anordnung nicht kennen."]],koule:["o",["Měsíční koule","Otáčením ukazuje, jak Měsíc dorůstá a ubývá. V modelu stojí."],["Moon ball","By turning it shows how the Moon waxes and wanes. In the model it stands still."],["Mondkugel","Durch ihre Drehung zeigt sie, wie der Mond zu- und abnimmt. Im Modell steht sie still."]],rok:["o",["Letopočet","Čtyři prstence s číslicemi se přepnou o půlnoci na Nový rok."],["Year","Four rings with figures change at midnight on New Year’s Day."],["Jahreszahl","Vier Ringe mit Ziffern springen zu Neujahr um Mitternacht um."]],kovari:["x",["Kováři u kovadliny","Odbíjejí čtvrti a celé hodiny."],["Smiths at the anvil","They strike the quarters and the hours."],["Schmiede am Amboss","Sie schlagen die Viertel und die vollen Stunden."]],hudebnici:["x",["Klarinetista a trumpetista","V poledne zvednou nástroje, když hraje pastorále."],["Clarinettist and trumpeter","At noon they raise their instruments while the pastorale plays."],["Klarinettist und Trompeter","Mittags heben sie die Instrumente, während die Pastorale spielt."]],tocna:["h",["Točna","V poledne na ní před otvory projíždí šest postav, levá zleva doprava, pravá zprava doleva."],["Turntable","At noon it carries six figures past the openings, the left one from left to right, the right one from right to left."],["Drehscheibe","Mittags trägt sie sechs Gestalten an den Öffnungen vorbei, die linke von links nach rechts, die rechte von rechts nach links."]],kohout:["x",["Kohout","Polední hru ukončí zakokrháním a mávnutím křídel."],["The cock","It ends the noon play by crowing and flapping its wings."],["Der Hahn","Er beendet das Mittagsspiel mit Krähen und Flügelschlag."]],mrizkohouta:["o",["Kruhová mříž","Za mříží stojí kohout."],["Round grille","Behind the grille stands the cock."],["Rundes Gitter","Hinter dem Gitter steht der Hahn."]],komora:["h",["Otvor s figurami","Komora ve zdi, ve které stojí postavy."],["Opening with figures","A chamber in the wall where the figures stand."],["Öffnung mit Figuren","Eine Kammer in der Wand, in der die Figuren stehen."]],mriz:["o",["Mříž před orlojem","Nízká kovaná mříž s brankou uprostřed. Její ozdoby model nemá."],["Railing before the clock","A low wrought-iron railing with a gate in the middle. The model leaves out its ornaments."],["Gitter vor der Uhr","Ein niedriges Schmiedegitter mit einer Pforte in der Mitte. Seine Verzierungen lässt das Modell weg."]],stena:["x",["Zadní stěna","Na orloji ji celou pokrývá skleněná mozaika."],["Back wall","On the clock a glass mosaic covers all of it."],["Rückwand","An der Uhr bedeckt sie ganz ein Glasmosaik."]],boky:["x",["Boky a klenba výklenku","I tady je na orloji mozaika."],["Sides and vault of the niche","On the clock the mosaic continues here."],["Seiten und Gewölbe der Nische","Auch hier trägt die Uhr das Mosaik."]],cary:["o",["Dělicí čára mozaiky","Odděluje pásy obrazů nad sebou."],["Dividing line of the mosaic","It separates the bands of pictures."],["Trennlinie des Mosaiks","Sie trennt die übereinanderliegenden Bildstreifen."]],medailon:["x",["Obrys medailonu","V medailonech na bocích jsou na orloji měsíce roku."],["Outline of a medallion","On the clock the medallions on the sides hold the months of the year."],["Umriss eines Medaillons","In den Medaillons an den Seiten stehen an der Uhr die Monate des Jahres."]],ovalstit:["x",["Ovál ve štítu","Na radnici je v něm orlice."],["Oval in the gable","On the town hall it holds an eagle."],["Oval im Giebel","Am Rathaus steht darin ein Adler."]],oval:["o",["Ovál na pilíři","Kamenný rám na líci pilíře."],["Oval on the pier","A stone frame on the face of the pier."],["Oval am Pfeiler","Ein steinerner Rahmen an der Stirn des Pfeilers."]],portal:["o",["Portál","Kopie starého portálu, postavená po roce 1950 hlavně podle fotografií."],["Portal","A copy of the old portal, built after 1950, mainly from photographs."],["Portal","Eine nach 1950 vor allem nach Fotografien gebaute Kopie des alten Portals."]],podlaha:["o",["Podlaha výklenku","Nízký stupeň, na kterém stojí mříž."],["Floor of the niche","A low step on which the railing stands."],["Boden der Nische","Eine niedrige Stufe, auf der das Gitter steht."]],stitu:["o",["Štít portálu","Stojí nad hlavní římsou, na bocích má voluty a jehlany."],["Gable of the portal","It stands above the main cornice, with volutes and obelisks at its sides."],["Giebel des Portals","Er steht über dem Hauptgesims, an den Seiten hat er Voluten und Obelisken."]],vez:["m",["Radniční věž a zvonička","Věž stojí vlevo od výklenku, vížka na bloku za štítem."],["Town hall tower and bell turret","The tower stands to the left of the niche, the turret on the block behind the gable."],["Rathausturm und Glockentürmchen","Der Turm steht links von der Nische, das Türmchen auf dem Block hinter dem Giebel."]],veznihodiny:["m",["Věžní hodiny","Ciferník na radniční věži, k orloji nepatří."],["Tower clock","A dial on the town hall tower; it does not belong to the astronomical clock."],["Turmuhr","Ein Zifferblatt am Rathausturm, es gehört nicht zur Kunstuhr."]],okno:["m",["Okno radnice","Vpravo od portálu byla okna později přestavěná a dnes sedí výš."],["Window of the town hall","To the right of the portal the windows were later rebuilt and now sit higher."],["Fenster des Rathauses","Rechts vom Portal wurden die Fenster später umgebaut und sitzen heute höher."]],strecha:["m",["Střecha radnice","Za štítem portálu je nízká, výš začíná blok s vlastním štítem."],["Roof of the town hall","Behind the gable of the portal it is low; higher up begins a block with a gable of its own."],["Dach des Rathauses","Hinter dem Giebel des Portals ist es niedrig, darüber beginnt ein Block mit eigenem Giebel."]],radnice:["m",["Radnice","Severní průčelí do náměstí."],["Town hall","The north front facing the square."],["Rathaus","Die Nordfront zum Platz."]],namesti:["",["Náměstí","Jen kulisa pod modelem."],["The square","Only a backdrop under the model."],["Der Platz","Nur Kulisse unter dem Modell."]],...Object.fromEntries(Object.entries({tkadlena:["Tkadlena","Weaver","Weberin"],reznik:["Řezník","Butcher","Fleischer"],bednar:["Bednář","Cooper","Böttcher"],matka:["Matka s dítětem","Mother with a child","Mutter mit Kind"],urednik:["Úředník","Clerk","Beamter"],diskar:["Diskař","Discus thrower","Diskuswerfer"],rolnice:["Selka","Farmer’s wife","Bäuerin"],kovar:["Kovář","Smith","Schmied"],zahradnik:["Zahradník","Gardener","Gärtner"],hazenkarka:["Házenkářka","Handball player","Handballspielerin"],kopac:["Kopáč","Digger","Erdarbeiter"],zednik:["Zedník","Bricklayer","Maurer"]}).map(([e,t])=>[e,["x",[t[0],"V poledne projíždí na točně před otvory."],[t[1],"At noon the figure passes the openings on the turntable."],[t[2],"Mittags fährt die Gestalt auf der Drehscheibe an den Öffnungen vorbei."]]]))}};var Bs=an(1866,6,10,12),qr=-0.671875,cd=-qr*17/10,od=-cd*16/11,dd={A:1,W:qr,EF:cd,GM:od,T:-qr*247/331,S:-qr*256/344,M:-od*148/509},Os=(e)=>2*dd[e],ud=Bs-0.5,fd=at(280.46+0.9856474*ud,360),Vv=at(218.316+13.176396*ud,360),ml=(e,t)=>(n)=>at(t+360*Os(e)*(n-Bs),360),ul=ml("S",0),jv=ml("T",fd),fl=ml("M",at(fd-Vv,360)),Un={slunce:270,mesic:191.5,zverokruh:209.2},ld={hodiny:304,minuty:48},pl=0.27276,hd=0.49366,Xr=(e)=>{let t=pl*Math.cos(e*Math.PI/180);return t+Math.sqrt(t*t-pl*pl+hd*hd)},Zv=(e)=>{let t=at(e,1);return e-t-(Bs-0.5)-1+Math.min(1,t*80)},Xv=["Rozměr i poloha jsou odhad.","Its size and place are an estimate.","Größe und Lage sind geschätzt."],Kv="1866",Kr="1866-soukoli",Fs="1866-stroj",qv=(e,t)=>t(e,4).replace(/0+$/,"").replace(/[.,]$/,""),pd={id:"1866",fov:20,speeds:[1,60,600,3600,86400],name:["První Holubův projekt, 1866","Holub’s first project, 1866","Holubs erstes Projekt, 1866"],notice:["Tento orloj nikdy nestál. Barvy, hloubka výklenku i ciferník ve štítu jsou odhad a sokl je o 0,90 m vyšší, než je nakreslený. Sochy, listoví, medailony a část nápisů jsou jen naznačené.","This clock was never built. The colours, the depth of the niche and the dial in the gable are estimates, and the plinth is 0.90 m higher than drawn. The statues, foliage, medallions and some of the inscriptions are only hinted at.","Diese Uhr wurde nie gebaut. Farben, Tiefe der Nische und das Zifferblatt im Giebel sind geschätzt, der Sockel ist 0,90 m höher als gezeichnet. Figuren, Laubwerk, Medaillons und ein Teil der Inschriften sind nur angedeutet."],about:["Rekonstrukce neprovedeného návrhu na základě textových a obrazových pramenů. Stroj navrhl Jan Holub, astronomické soukolí spočítal Gustav Schmidt a líc nakreslil malíř Bedřich Wachsmann. Rozměry líce jsou odečtené z výkresu asi na 5 cm, soukolí má Schmidtovy počty zubů. Hlavní stroj, měsíční koule a převody kalendáře v modelu nejsou, protože se jejich popis nedochoval. Výšky líce a soukolí spolu nesouhlasí a prameny neříkají, kde měly stroje stát, proto jsou oba stroje zvlášť.","A reconstruction of an unrealised design, based on written and pictorial sources. Jan Holub designed the movement, Gustav Schmidt calculated the astronomical gearing and the painter Bedřich Wachsmann drew the front. The measurements of the front are read from the drawing to within about 5 cm; the gearing has Schmidt’s numbers of teeth. The main movement, the Moon ball and the gearing of the calendar are missing from the model, because no description of them survives. The heights of the front and the gearing do not agree, and the sources do not say where the movements were to stand, so both are shown separately.","Eine Rekonstruktion eines nicht ausgeführten Entwurfs auf der Grundlage schriftlicher und bildlicher Quellen. Das Uhrwerk entwarf Jan Holub, das astronomische Räderwerk berechnete Gustav Schmidt, die Schauseite zeichnete der Maler Bedřich Wachsmann. Die Maße der Schauseite sind auf etwa 5 cm genau aus der Zeichnung abgelesen, das Räderwerk hat Schmidts Zähnezahlen. Hauptwerk, Mondkugel und Kalendergetriebe fehlen im Modell, weil ihre Beschreibung nicht erhalten ist. Die Höhen von Schauseite und Räderwerk passen nicht zusammen, und die Quellen sagen nicht, wo die Werke stehen sollten; deshalb sind beide für sich gezeigt."],moves:["Hodiny ve štítu ukazují nastavený čas. Sluneční ručka astrolábu oběhne jednou za den, měsíční 0,9661krát a zvěrokruh 1,0027krát, přesně podle počtů zubů ve Schmidtově soukolí. Znamení Slunce a Měsíce se posouvají po ručkách tak, aby zůstala na pásu zvěrokruhu, jak to popsal Schmidt. Postavení ruček a zvěrokruhu na začátku je dnešní výpočet. Kalendář se každou půlnoc pootočí o jeden z 365 dílků. Tento posun je domněnka podle pražského orloje. Že se otáčí celý světlý věnec, je výklad autora modelu, prameny to výslovně neuvádějí. U normálního stroje se točí jen jicí soukolí: poměr otáček určují počty zubů, rychlost je zvolená.","The clock in the gable shows the time that is set. The Sun hand of the astrolabe goes round once a day, the Moon hand 0.9661 times and the zodiac 1.0027 times, exactly as the numbers of teeth in Schmidt’s gearing require. The signs of the Sun and the Moon slide along their hands so that they stay on the band of the zodiac, as Schmidt described. The starting position of the hands and the zodiac is computed today. At every midnight the calendar moves on by one of its 365 divisions. This movement is conjectured from the Prague clock. That the whole light ring turns is the interpretation of the author of the model; the sources do not say so explicitly. In the normal movement only the going train turns: the ratio of the turns follows from the numbers of teeth, the speed is chosen.","Die Uhr im Giebel zeigt die eingestellte Zeit. Der Sonnenzeiger des Astrolabiums läuft einmal am Tag um, der Mondzeiger 0,9661-mal und der Tierkreis 1,0027-mal, genau nach den Zähnezahlen in Schmidts Räderwerk. Die Zeichen von Sonne und Mond gleiten an ihren Zeigern entlang, sodass sie auf dem Band des Tierkreises bleiben, wie es Schmidt beschrieb. Die Ausgangsstellung von Zeigern und Tierkreis ist heute berechnet. Jede Mitternacht rückt der Kalender um einen seiner 365 Teile weiter. Diese Bewegung ist nach der Prager Uhr vermutet. Dass sich der ganze helle Ring dreht, ist eine Deutung des Modellautors, die Quellen sagen es nicht ausdrücklich. Im Normaluhrwerk dreht sich nur das Gehwerk: Das Verhältnis der Drehungen folgt aus den Zähnezahlen, die Geschwindigkeit ist gewählt."],stands:["Měsíční koule se neotáčí, fázi tedy neukazuje. U normálního stroje stojí obě bicí soukolí, stavěcí kotouč, krok i kyvadlo: jak na sebe navazovaly, z popisu nevíme a model ověřuje jen záběr kol.","The Moon ball does not turn, so it does not show the phase. In the normal movement both striking trains, the setting disc, the escapement and the pendulum stand still: the description does not tell us how they worked together, and the model checks only that the wheels mesh.","Die Mondkugel dreht sich nicht und zeigt daher keine Phase. Im Normaluhrwerk stehen beide Schlagwerke, die Stellscheibe, die Hemmung und das Pendel still: Wie sie zusammenwirkten, geht aus der Beschreibung nicht hervor, und das Modell prüft nur den Eingriff der Räder."],credits:["Model © 2026 David Knespl. Prameny: J. Holub, nabídka z 10. června 1866, a snímek Wachsmannova výkresu, oboje Archiv města Olomouce, inv. č. 675; G. Schmidt, Ueber astronomische Uhren, 1868.","Model © 2026 David Knespl. Sources: J. Holub, offer of 10 June 1866, and a photograph of Wachsmann’s drawing, both in the Olomouc city archives, inv. no. 675; G. Schmidt, Ueber astronomische Uhren, 1868.","Modell © 2026 David Knespl. Quellen: J. Holub, Angebot vom 10. Juni 1866, und eine Aufnahme von Wachsmanns Zeichnung, beide im Stadtarchiv Olmütz, Inv.-Nr. 675; G. Schmidt, Ueber astronomische Uhren, 1868."],status:["Neprovedený návrh, rekonstrukce.","An unrealised design, a reconstruction.","Nicht ausgeführter Entwurf, Rekonstruktion."],TX:{aWork:["Pustit jicí soukolí","Start the going train","Gehwerk starten"],aSky:["Pustit den za minutu","Run a day in a minute","Ein Tag pro Minute"]},acts:(e)=>({aWork:()=>{e.speeds(60),e.play(!0)},aSky:()=>{e.speeds(1440),e.play(!0)}}),time:{low:an(1866,1,1),high:an(2101,1,1)-0.000001,own:Bs,now:ot.time.now,start:ot.time.now,ownName:["Nabídka 10. 6. 1866","The offer, 10 June 1866","Angebot, 10. 6. 1866"],explain:["Po otevření ukazují hodiny dnešní datum a středoevropský čas.","When opened, the clock shows today’s date and Central European time.","Beim Öffnen zeigt die Uhr das heutige Datum und die mitteleuropäische Zeit."]},side:{[Kv]:{turn:1.25,far:75,ground:0.3,box:[[-24,0.3,-2],[30,34,4]]},[Kr]:{far:14},[Fs]:{far:16}},along:{znakSlunce:[-1,0,0],znakMesice:[Math.sin(Un.mesic*Math.PI/180),Math.cos(Un.mesic*Math.PI/180),0]},pose(e,t,n=0){if(t===Kr)return{turn:Object.fromEntries(Object.keys(dd).map((o)=>[o,360*Os(o)*(e-Bs)]))};if(t===Fs){let o=n*360/5760;return{turn:{J_a:-o,J_b:12*o,J_c:-144*o}}}let i=at(e,1)*1440,s=jv(e)-90,r=ul(e)-Un.slunce,a=fl(e)-Un.mesic;return{turn:{hodiny:i/2-ld.hodiny,minuty:6*i-ld.minuty,slunce:r,znakSlunce:r,mesic:a,znakMesice:a,zverokruh:s-Un.zverokruh,kalendar:-Zv(e)*360/365},shift:{znakSlunce:Xr(ul(e)-s)-Xr(Un.slunce-Un.zverokruh),znakMesice:Xr(fl(e)-s)-Xr(Un.mesic-Un.zverokruh)}}},shows:(e,{say:t,nr:n,hm:i,scene:s})=>s===Fs?[[t(["Hlavní kolo","Great wheel","Bodenrad"]),"1"],[t(["Střední kolo","Centre wheel","Mittelrad"]),"12"],[t(["Krokové kolo","Escape wheel","Steigrad"]),"144"]]:s===Kr?[["A",2],["S",Os("S")],["T",Os("T")],["M",Os("M")]].map(([r,a])=>[t({A:["Hodinová ručka","Hour hand","Stundenzeiger"],S:["Slunce","Sun","Sonne"],T:["Zvěrokruh","Zodiac","Tierkreis"],M:["Měsíc","Moon","Mond"]}[r]),t(["{}× za den","{}× a day","{}× am Tag"]).replace("{}",qv(a,n))]):[[t(["Hodiny ve štítu","Clock in the gable","Uhr im Giebel"]),i],[t(["Stáří Měsíce na astrolábu","Age of the Moon on the astrolabe","Mondalter am Astrolabium"]),t(["{} dne","{} days","{} Tage"]).replace("{}",n(at(ul(e)-fl(e),360)/360*29.5306))]],stops:{celek:{b:["Čelně","Front","Vorn"],h:["První Holubův projekt","Holub’s first project","Holubs erstes Projekt"],view:[[0,9.6,0],[8.6,20.2],[0,0,1]],t:["Novogotická skříň měla v obnoveném výklenku nést jen astroláb a kalendář, podle vzoru pražského orloje. Provedení překazila válka s Pruskem v létě 1866.","A neo-Gothic case in the restored niche was to carry only an astrolabe and a calendar, on the model of the Prague clock. The war with Prussia in the summer of 1866 prevented its construction.","Ein neugotisches Gehäuse in der erneuerten Nische sollte nur Astrolabium und Kalender tragen, nach dem Vorbild der Prager Uhr. Der Krieg mit Preußen im Sommer 1866 verhinderte die Ausführung."]},skrin:{b:["Skříň","Case","Gehäuse"],h:["Wachsmannova skříň","Wachsmann’s case","Wachsmanns Gehäuse"],view:[[0,6,0],[6,10.6],[-0.42,0.02,1]],t:["Malíř Bedřich Wachsmann nakreslil dvě skříně nad sebou, po stranách fiály a křídla s lomenými okny. Vlevo je stařec s holí, vpravo zahalená postava s kosou, nejspíš Smrt. Místo soch jsou v modelu jen hrubé tvary.","The painter Bedřich Wachsmann drew two cases one above the other, with pinnacles and wings with pointed windows at the sides. On the left is an old man with a staff, on the right a shrouded figure with a scythe, probably Death. In the model there are only rough shapes in place of the statues.","Der Maler Bedřich Wachsmann zeichnete zwei Gehäuse übereinander, an den Seiten Fialen und Flügel mit Spitzbogenfenstern. Links steht ein Greis mit Stab, rechts eine verhüllte Gestalt mit Sense, wahrscheinlich der Tod. An der Stelle der Figuren hat das Modell nur grobe Formen."]},astrolab:{b:["Astroláb","Astrolabe","Astrolabium"],h:["Astroláb","The astrolabe","Das Astrolabium"],view:[[0,7.63,0],[2.9,2.9],[0.12,-0.04,1]],turn:0.62,act:"aSky",t:["Ručky Slunce a Měsíce ukazují na kruh s číslicemi dvakrát od 1 do 12. Jejich znamení sedí na výstředném zvěrokruhu, proto po ručkách kloužou. Otáčky vycházejí ze Schmidtova soukolí, vzhled znamení je odhad.","The hands of the Sun and the Moon point to a circle numbered twice from 1 to 12. Their signs sit on the eccentric zodiac, so they slide along the hands. The turns follow from Schmidt’s gearing; the look of the signs is an estimate.","Die Zeiger von Sonne und Mond weisen auf einen Kreis mit den Ziffern zweimal 1 bis 12. Ihre Zeichen sitzen auf dem exzentrischen Tierkreis und gleiten deshalb an den Zeigern entlang. Die Drehungen folgen aus Schmidts Räderwerk, das Aussehen der Zeichen ist geschätzt."]},kalendar:{b:["Kalendář","Calendar","Kalender"],h:["Kalendář","The calendar","Der Kalender"],view:[[0,4.87,0],[3,3],[-0.12,0.03,1]],turn:0.62,act:"aMonth",t:["Dolní deska měla být kalendář s medailony. Holub ho v nabídce chválil jako nový a původní, jeho popis se ale nedochoval. V modelu se každou půlnoc pootočí o jeden z 365 dílků, ukazatel vlevo stojí. Tento posun je domněnka podle pražského orloje.","The lower plate was to be a calendar with medallions. In his offer Holub praised it as new and original, but its description is lost. In the model it moves on by one of 365 divisions at every midnight, while the pointer on the left stands still. This movement is conjectured from the Prague clock.","Die untere Tafel sollte ein Kalender mit Medaillons sein. Holub lobte ihn in seinem Angebot als neu und originell, doch die Beschreibung ist verloren. Im Modell rückt er jede Mitternacht um einen von 365 Teilen weiter, der Zeiger links steht still. Diese Bewegung ist nach der Prager Uhr vermutet."]},stit:{b:["Hodiny ve štítu","Clock in the gable","Uhr im Giebel"],h:["Normální hodiny","The normal clock","Die Normaluhr"],view:[[0,16.79,1.4],[6.4,6.2],[0.1,-0.22,1]],act:"aHour",t:["Komise v červnu 1866 zapsala, že na štít přijdou normální hodiny pro město s průsvitným ciferníkem. Jejich přesné místo, velikost a římské číslice jsou odhad.","In June 1866 the commission recorded that a normal clock for the town, with a translucent dial, would be placed on the gable. Its exact position, its size and the Roman numerals are an estimate.","Im Juni 1866 hielt die Kommission fest, dass am Giebel eine Normaluhr für die Stadt mit transparentem Zifferblatt angebracht werde. Ihre genaue Lage, die Größe und die römischen Ziffern sind geschätzt."]},radnice:{b:["Radnice","Town hall","Rathaus"],h:["Radnice kolem roku 1866","The town hall around 1866","Das Rathaus um 1866"],view:[[4,11.5,0],[50,27],[-0.22,-0.09,1]],t:["Výklenek s portálem stál na severní straně radnice mezi krámky. Radnice a portál jsou postavené podle fotografií z šedesátých let 19. století, stejně jako u dalších podob orloje.","The niche with its portal stood on the north side of the town hall between the shops. The town hall and the portal are built from photographs of the 1860s, as in the other versions of the clock.","Die Nische mit ihrem Portal stand an der Nordseite des Rathauses zwischen den Läden. Rathaus und Portal sind nach Fotografien der 1860er Jahre gebaut, wie bei den anderen Fassungen der Uhr."]},soukoli:{scene:Kr,b:["Astronomické soukolí","Astronomical gearing","Astronomisches Räderwerk"],h:["Schmidtovo soukolí","Schmidt’s gearing","Schmidts Räderwerk"],view:[[0,0.5,0.25],[1.9,2.5],[-0.42,0.2,1]],act:"aSky",notice:["Soukolí je ukázané zvlášť: prameny neříkají, kde mělo za lícem stát. Počty zubů a poloměry velkých kol jsou z pramene, rám a hřídele jsou odhad.","The gearing is shown on its own: the sources do not say where behind the front it was to stand. The numbers of teeth and the radii of the large wheels come from the source; the frame and the arbors are an estimate.","Das Räderwerk ist für sich gezeigt: Die Quellen sagen nicht, wo es hinter der Schauseite stehen sollte. Zähnezahlen und Radien der großen Räder stammen aus der Quelle, Rahmen und Wellen sind geschätzt."],status:["Rychlost kol vychází z nastaveného času a počtů zubů.","The speed of the wheels follows from the time that is set and the numbers of teeth.","Die Geschwindigkeit der Räder folgt aus der eingestellten Zeit und den Zähnezahlen."],t:["Profesor Gustav Schmidt spočítal pro Slunce, Měsíc a zvěrokruh tři velká kola s 344, 509 a 331 zuby. Podle jeho výpočtu by se postavení Slunce muselo opravit až za 1 100 let a Měsíce za 18 000 let.","Professor Gustav Schmidt calculated three large wheels with 344, 509 and 331 teeth for the Sun, the Moon and the zodiac. By his reckoning the position of the Sun would need correcting only after 1,100 years, that of the Moon after 18,000 years.","Professor Gustav Schmidt berechnete für Sonne, Mond und Tierkreis drei große Räder mit 344, 509 und 331 Zähnen. Nach seiner Rechnung müsste die Stellung der Sonne erst nach 1100 Jahren berichtigt werden, die des Mondes nach 18 000 Jahren."]},stroj:{scene:Fs,b:["Normální stroj","Normal movement","Normaluhrwerk"],h:["Holubův normální stroj","Holub’s normal movement","Holubs Normaluhrwerk"],view:[[0,-0.55,0.1],[1.7,3],[-0.4,0.12,1]],act:"aWork",notice:["Pozor, všechny rozměry a polohy tohoto stroje jsou odhad. Holub v nabídce vyjmenoval díly a počty zubů, výkresy Tab. I a II se ale nedochovaly. Prameny neříkají ani to, kde měl stroj stát.","Please note: all sizes and positions in this movement are an estimate. In his offer Holub listed the parts and the numbers of teeth, but the drawings, plates I and II, are lost. Nor do the sources say where the movement was to stand.","Achtung: Alle Maße und Lagen dieses Werks sind geschätzt. Holub nannte in seinem Angebot die Teile und die Zähnezahlen, die Zeichnungen, Tafel I und II, sind aber verloren. Auch wo das Werk stehen sollte, sagen die Quellen nicht."],status:["Rozměry a polohy jsou odhad, rychlost kol je zvolená.","Sizes and positions are an estimate, the speed of the wheels is chosen.","Maße und Lagen sind geschätzt, die Geschwindigkeit der Räder ist gewählt."],t:["Stroj s kyvadlem měl pohánět hodiny pro město a nejspíš řídit i celý orloj. Vlevo jsou čtvrti, uprostřed jicí soukolí a vpravo hodinové bití. Točí se jen jicí soukolí: na jednu otáčku hlavního kola připadá 144 otáček krokového.","This movement with a pendulum was to drive the clock for the town and probably also to control the whole astronomical clock. On the left are the quarters, in the middle the going train, on the right the hour striking. Only the going train turns: the escape wheel makes 144 turns to one of the great wheel.","Dieses Werk mit Pendel sollte die Uhr für die Stadt antreiben und wahrscheinlich auch die ganze Kunstuhr steuern. Links ist das Viertelschlagwerk, in der Mitte das Gehwerk, rechts das Stundenschlagwerk. Es dreht sich nur das Gehwerk: Auf eine Umdrehung des Bodenrads kommen 144 des Steigrads."]},jici:{scene:Fs,b:["Jicí soukolí","Going train","Gehwerk"],h:["Jicí soukolí","The going train","Das Gehwerk"],view:[[0,-0.05,0.1],[0.62,0.8],[-0.3,0.16,1]],act:"aWork",notice:["Pozor, všechny rozměry a polohy tohoto stroje jsou odhad. Holub v nabídce vyjmenoval díly a počty zubů, výkresy Tab. I a II se ale nedochovaly.","Please note: all sizes and positions in this movement are an estimate. In his offer Holub listed the parts and the numbers of teeth, but the drawings, plates I and II, are lost.","Achtung: Alle Maße und Lagen dieses Werks sind geschätzt. Holub nannte in seinem Angebot die Teile und die Zähnezahlen, die Zeichnungen, Tafel I und II, sind aber verloren."],status:["Rozměry a polohy jsou odhad, rychlost kol je zvolená.","Sizes and positions are an estimate, the speed of the wheels is chosen.","Maße und Lagen sind geschätzt, die Geschwindigkeit der Räder ist gewählt."],t:["Dvě kola se 120 zuby zabírají do pastorků s deseti zuby, krokové kolo má zubů dvacet. Holub krok popsal jako svůj vynález, volný kotvový krok poháněný závažím. Jeho tvar neznáme, proto kotva stojí.","Two wheels with 120 teeth drive pinions of ten; the escape wheel has twenty. Holub described the escapement as his own invention, a free anchor escapement driven by a weight. We do not know its shape, so the anchor stands still.","Zwei Räder mit 120 Zähnen greifen in Triebe mit zehn Zähnen, das Steigrad hat zwanzig. Holub beschrieb die Hemmung als seine Erfindung, eine freie Ankerhemmung mit Gewichtsantrieb. Ihre Form kennen wir nicht, daher steht der Anker still."]}},sure:{r:["Pořadí ruček a jejich ohnuté konce popisuje Schmidt, rozměry jsou odhad.","Schmidt describes the order of the hands and their bent ends; the sizes are an estimate.","Die Reihenfolge der Zeiger und ihre gebogenen Enden beschreibt Schmidt, die Maße sind geschätzt."],p:["Průběh je dopočítaný podle výkresu.","The course of the lines is calculated from the drawing.","Der Verlauf ist nach der Zeichnung berechnet."],n:["Na snímku výkresu je čitelná jen část, zbytek je doplněný.","Only part can be read in the photograph of the drawing, the rest is supplied.","Auf der Aufnahme der Zeichnung ist nur ein Teil lesbar, der Rest ist ergänzt."],k:["Počet dílků i posun jsou domněnka podle pražského orloje, otáčení věnce je výklad autora modelu.","The number of divisions and the movement are conjectured from the Prague clock; the turning of the ring is the interpretation of the author of the model.","Zahl der Teile und Bewegung sind nach der Prager Uhr vermutet, die Drehung des Rings ist eine Deutung des Modellautors."],d:["Rozměr je odečtený z výkresu.","The size is read from the drawing.","Die Größe ist aus der Zeichnung abgelesen."],o:Xv,v:["Počet zubů uvádí pramen.","The number of teeth is given in the source.","Die Zähnezahl steht in der Quelle."],j:["Díl jmenuje Holub, rozměr a poloha jsou odhad.","Holub names this part; its size and place are an estimate.","Holub nennt dieses Teil, Größe und Lage sind geschätzt."],z:["Počet zubů uvádí Holub, rozměr a poloha jsou odhad.","Holub gives the number of teeth; the size and place are an estimate.","Holub nennt die Zähnezahl, Größe und Lage sind geschätzt."],x:["Jen naznačený tvar.","Only a hint of the shape.","Nur angedeutete Form."],q:["Tvar je doplněný, pramen ho nepopisuje.","The shape is added; the source does not describe it.","Die Form ist ergänzt, die Quelle beschreibt sie nicht."],f:["Podle fotografií z 19. století.","After photographs of the 19th century.","Nach Fotografien des 19. Jahrhunderts."]},wide:new Set(["stena","boky","radnice","namesti","strecha","kram","okno","vez","portal","stitu","podlaha"]),keys:[[/^normalni_hodiny_rucka/,"ruckahodin"],[/^normalni_hodiny/,"hodiny"],[/^w_astrolab_rucka_slunce/,"slunce"],[/^w_astrolab_rucka_mesice/,"mesic"],[/^w_astrolab_slunce/,"znakSlunce"],[/^w_astrolab_mesic_/,"znakMesice"],[/^w_astrolab_(ekliptika|hvezda)/,"zverokruh"],[/^w_astrolab_(hodinovy|cislice)/,"kruh24"],[/^w_astrolab_nestejne/,"nestejne"],[/^w_astrolab_obzor/,"obzor"],[/^w_astrolab_zeme/,"zeme"],[/^w_astrolab_napisy/,"napisy"],[/^w_astrolab_obratniky/,"obratniky"],[/^w_astrolab_(deska|ram)/,"deska"],[/^w_kalendar_medailon_/,"rohy"],[/^w_kalendar_(medailony|kotouc)/,"medailony"],[/^w_kalendar_(mesice|dilky)/,"mesice"],[/^w_kalendar_ukazatel/,"ukazatel"],[/^w_kalendar_(deska|venec|ram|obloucky|listovi)/,"kalendar"],[/^w_(astrolab|kalendar)_skrin|^w_rimsa_mezi/,"skrin"],[/^w_(osli|vrchol)/,"osli"],[/^w_galerie/,"galerie"],[/^w_fiala/,"fiala"],[/^w_socha_starec/,"starec"],[/^w_socha_s_kosou/,"smrt"],[/^w_baldachyn/,"baldachyn"],[/^w_sloup/,"sloup"],[/^w_pilir/,"pilir"],[/^w_erb/,"erb"],[/^w_kridlo/,"kridlo"],[/^(w_sokl|podezdivka)/,"sokl"],[/^w_podstavec/,"podstavec"],[/^w_oblouk/,"vlys"],[/^zadni_stena/,"stena"],[/^(bok_v|klenba)/,"boky"],[/^(zidka|deska_zidky|dno)/,"podlaha"],[/^rad_(cifernik)/,"veznihodiny"],[/^rad_(vezicka|zvonicka|helma|krajka|ochoz|okno_veze|chrlic)/,"vez"],[/^rad_(kram|napis|pilir|bok_kramu|okenice|poprsen|terasa|orel)/,"kram"],[/^rad_(okno|okenka|sklo|vikyr)/,"okno"],[/^rad_(tasky|hreben|uzlabi|vetrak|bedneni|podbiti|zlab)/,"strecha"],[/^rad_zem|^zem_/,"namesti"],[/^rad_/,"radnice"],[/^(stit|svitek|fronton|jehlan|podstavec_|koule_|vaza|krytina_f|lem_stitu|lista_stitu|pas_stitu|pata_stitu|rimsa_frontonu|telo_rimsy_stitu)/,"stitu"],[/^(bedneni|hlava|kapka|kartus|krakorec|lista|nos|odstupek|oval|pas_pilire|patni|pilir|ram_|rimsa|stena_nad|tasky|telo)/,"portal"],[/^A_/,"A"],[/^B_/,"B"],[/^C_kolo_64/,"C"],[/^W_/,"W"],[/^T_pastorek/,"Tp"],[/^S_pastorek/,"Sp"],[/^M_pastorek|^GM_/,"Mp"],[/^[DEFG]F?_/,"D"],[/^T_kolo/,"Tk"],[/^S_kolo/,"Sk"],[/^M_kolo/,"Mk"],[/^(T_hridel|S_trubka|M_trubka)/,"trubky"],[/^(deska_zadni|deska_predni|sloupek_[lp]|podstavec$|lozisko)/,"ram"],[/^(deska_a|sloupek_\d)/,"ramA"],[/^kamenny/,"nosnik"],[/^zavesny/,"zaves"],[/^kyvadlo/,"kyvadlo"],[/^[CJH]_(valec|sroubovy|rohatka|hridel_a)/,"valec"],[/^[CJH]_(drat_zavazi|kladka|zavazi)/,"zavazi"],[/^J_kolo_a/,"Ja"],[/^J_(kolo_b|pastorek_b|hridel_b)/,"Jb"],[/^J_(krokove|pastorek_10|hridel_c)/,"Jc"],[/^J_vetrnik/,"Jv"],[/^J_(kotva|hridel_kotvy|vidlice)/,"kotva"],[/^J_(remont|cep)/,"remontoar"],[/^f_/,"f"],[/^tyc_/,"tyc"],[/^C_(kolo|pastorek|hridel_b|hridel_vetrnik|vetrnik|zdvihaci)/,"ctvrti"],[/^H_(pastorek_d|zapadaci|cep)/,"pocitadlo"],[/^H_(kolo|pastorek|hridel_b|hridel_vetrnik|vetrnik|zdvihaci)/,"hodinybici"],[/_(zdvih_kladiva|hridel_kladiva|drat_ke)/,"kladivo"],[/^[CH]_/,"paky"]],help:{ruckahodin:["o",["Ručky normálních hodin","Ukazují nastavený čas."],["Hands of the normal clock","They show the time that is set."],["Zeiger der Normaluhr","Sie zeigen die eingestellte Zeit."]],hodiny:["o",["Normální hodiny ve štítu","Průsvitný ciferník na štítu dokládá zpráva komise z června 1866, jeho vzhled ne."],["Normal clock in the gable","The commission’s report of June 1866 records a translucent dial on the gable, but not what it looked like."],["Normaluhr im Giebel","Ein transparentes Zifferblatt am Giebel belegt der Kommissionsbericht vom Juni 1866, sein Aussehen nicht."]],slunce:["r",["Sluneční ručka","Oběhne jednou za den."],["Sun hand","It goes round once a day."],["Sonnenzeiger","Er läuft einmal am Tag um."]],znakSlunce:["o",["Znamení Slunce","Drží se pásu zvěrokruhu a po ručce se posouvá, v létě je od středu dál než v zimě."],["Sign of the Sun","It keeps to the band of the zodiac and slides along the hand, farther from the centre in summer than in winter."],["Sonnenzeichen","Es bleibt auf dem Band des Tierkreises und gleitet am Zeiger entlang, im Sommer weiter von der Mitte entfernt als im Winter."]],mesic:["r",["Měsíční ručka","Oběhne za 24 hodin a 50 minut."],["Moon hand","It goes round in 24 hours and 50 minutes."],["Mondzeiger","Er läuft in 24 Stunden und 50 Minuten um."]],znakMesice:["o",["Měsíční koule","Drží se pásu zvěrokruhu a po ručce se posouvá. Měla ukazovat i fázi, v modelu se ale neotáčí."],["Moon ball","It keeps to the band of the zodiac and slides along the hand. It was also to show the phase, but in the model it does not turn."],["Mondkugel","Sie bleibt auf dem Band des Tierkreises und gleitet am Zeiger entlang. Sie sollte auch die Phase zeigen, im Modell dreht sie sich aber nicht."]],zverokruh:["d",["Zvěrokruh","Výstředný kruh na dvou zkřížených tyčích oběhne za 23 hodin a 56 minut. Dvanáct znamení na něm model nemá."],["Zodiac","The eccentric ring on two crossed bars goes round in 23 hours and 56 minutes. The model leaves out its twelve signs."],["Tierkreis","Der exzentrische Ring auf zwei gekreuzten Stäben läuft in 23 Stunden und 56 Minuten um. Seine zwölf Zeichen fehlen im Modell."]],kruh24:["d",["Hodinový kruh","Číslice jdou dvakrát od jedné do dvanácti, poledne je nahoře."],["Hour circle","The numerals run twice from one to twelve, with noon at the top."],["Stundenkreis","Die Ziffern laufen zweimal von eins bis zwölf, Mittag ist oben."]],obratniky:["d",["Rovník a obratník","Větší kruh je rovník, menší obratník Kozoroha. Obratník Raka tvoří vnitřní okraj hodinového kruhu."],["Equator and tropic","The larger circle is the equator, the smaller one the tropic of Capricorn. The tropic of Cancer forms the inner edge of the hour circle."],["Äquator und Wendekreis","Der größere Kreis ist der Äquator, der kleinere der Wendekreis des Steinbocks. Der Wendekreis des Krebses bildet den inneren Rand des Stundenkreises."]],nestejne:["p",["Oblouky nestejných hodin","Dělí dobu od východu do západu Slunce na dvanáct stejných dílů."],["Arcs of the unequal hours","They divide the time from sunrise to sunset into twelve equal parts."],["Bögen der ungleichen Stunden","Sie teilen die Zeit von Sonnenaufgang bis Sonnenuntergang in zwölf gleiche Teile."]],obzor:["p",["Obzor","Když znamení Slunce přejde přes tento silnější oblouk, Slunce vychází nebo zapadá."],["Horizon","When the sign of the Sun crosses this stronger arc, the Sun rises or sets."],["Horizont","Wenn das Sonnenzeichen diesen stärkeren Bogen überquert, geht die Sonne auf oder unter."]],zeme:["x",["Zemský kotouč","Uprostřed astrolábu stojí Země. Kresbu na kotouči model nahrazuje jednoduchou sítí."],["Disc of the Earth","The Earth stands in the middle of the astrolabe. The model replaces the drawing on the disc with a simple grid."],["Erdscheibe","In der Mitte des Astrolabiums steht die Erde. Die Zeichnung auf der Scheibe ersetzt das Modell durch ein einfaches Netz."]],napisy:["n",["Nápisy na kruzích","Německy jmenují rovník a oba obratníky."],["Inscriptions on the circles","They name the equator and the two tropics in German."],["Inschriften auf den Kreisen","Sie nennen den Äquator und die beiden Wendekreise."]],deska:["d",["Deska a rám astrolábu","Průměr vnějšího věnce je 2,36 m."],["Plate and frame of the astrolabe","The outer ring is 2.36 m across."],["Tafel und Rahmen des Astrolabiums","Der äußere Ring misst 2,36 m im Durchmesser."]],rohy:["x",["Medailon v rohu","Čtyři kruhové medailony lemují kalendář."],["Medallion in the corner","Four round medallions surround the calendar."],["Medaillon in der Ecke","Vier runde Medaillons umgeben den Kalender."]],medailony:["d",["Kalendářní kotouč s medailony","Dvanáct větších a dvanáct menších medailonů. Výkres v nich má figury a hlavy, model jen hladké kotouče."],["Calendar disc with medallions","Twelve larger and twelve smaller medallions. The drawing has figures and heads in them, the model only smooth discs."],["Kalenderscheibe mit Medaillons","Zwölf größere und zwölf kleinere Medaillons. Die Zeichnung zeigt darin Figuren und Köpfe, das Modell nur glatte Scheiben."]],mesice:["k",["Věnec s denními dílky","Každou půlnoc se i s kotoučem pootočí o jeden z 365 dílků."],["Ring with the days","At every midnight it moves on with the disc by one of its 365 divisions."],["Ring mit den Tagen","Jede Mitternacht rückt er mit der Scheibe um einen seiner 365 Teile weiter."]],ukazatel:["d",["Ukazatel kalendáře","Stojí vlevo a míří na denní dílky."],["Pointer of the calendar","It stands still on the left and points to the divisions of the days."],["Zeiger des Kalenders","Er steht links fest und weist auf die Tagesteile."]],kalendar:["d",["Rám kalendáře","Vnější věnec měří v průměru 2,49 m a uvnitř ho zdobí dvanáct obloučků s listovím."],["Frame of the calendar","The outer rim is 2.49 m across and is decorated inside with twelve small arches with foliage."],["Rahmen des Kalenders","Der äußere Kranz misst 2,49 m im Durchmesser, innen schmücken ihn zwölf kleine Bögen mit Laubwerk."]],skrin:["d",["Skříň","Dvě skříně nad sebou jsou široké 2,70 m, nahoře je astroláb a dole kalendář."],["Case","The two cases, one above the other, are 2.70 m wide: the astrolabe above, the calendar below."],["Gehäuse","Die beiden Gehäuse übereinander sind 2,70 m breit, oben das Astrolabium, unten der Kalender."]],osli:["d",["Oslí oblouk s křížkem","Prohnutý oblouk nad astrolábem končí kamenným křížkem."],["Ogee arch with a cross","The curved arch above the astrolabe ends in a stone cross."],["Eselsrücken mit Kreuz","Der geschweifte Bogen über dem Astrolabium endet in einem steinernen Kreuz."]],galerie:["d",["Galerie","Řada šesti lomených oblouků na stěně za skříní."],["Gallery","A row of six pointed arches on the wall behind the case."],["Galerie","Eine Reihe von sechs Spitzbogen an der Wand hinter dem Gehäuse."]],fiala:["d",["Fiála","Štíhlá gotická věžička s kraby."],["Pinnacle","A slender Gothic turret with crockets."],["Fiale","Ein schlankes gotisches Türmchen mit Krabben."]],starec:["x",["Stařec s holí","Má klobouk a brašnu. Koho představuje, z výkresu nevíme."],["Old man with a staff","He has a hat and a bag. The drawing does not tell us whom he represents."],["Greis mit Stab","Er trägt Hut und Tasche. Wen er darstellt, geht aus der Zeichnung nicht hervor."]],smrt:["x",["Postava s kosou","Zahalená postava, nejspíš Smrt."],["Figure with a scythe","A shrouded figure, probably Death."],["Gestalt mit Sense","Eine verhüllte Gestalt, wahrscheinlich der Tod."]],baldachyn:["d",["Baldachýn","Šestiboká stříška nad sochou."],["Canopy","A six-sided canopy above the statue."],["Baldachin","Ein sechsseitiges Dach über der Figur."]],sloup:["d",["Sloupek sochy","Nese sochu po straně skříně, má hlavici a točenou patku."],["Column of the statue","It carries the statue beside the case and has a capital and a twisted foot."],["Säule der Figur","Sie trägt die Figur neben dem Gehäuse und hat ein Kapitell und einen gedrehten Fuß."]],pilir:["d",["Pilíř skříně","Lemuje skříň a nese velkou fiálu."],["Pier of the case","It frames the case and carries the large pinnacle."],["Pfeiler des Gehäuses","Er rahmt das Gehäuse und trägt die große Fiale."]],erb:["d",["Erb","Štít na zadní stěně výklenku. Výkres má na pravém orlici, v modelu jsou oba hladké."],["Coat of arms","A shield on the back wall of the niche. In the drawing the right one bears an eagle; in the model both are plain."],["Wappen","Ein Schild an der Rückwand der Nische. In der Zeichnung trägt der rechte einen Adler, im Modell sind beide glatt."]],kridlo:["d",["Boční křídlo","Dvě lomená okna s mříží vyplňují místo mezi skříní a stěnou."],["Side wing","Two pointed windows with lattices fill the space between the case and the wall."],["Seitenflügel","Zwei Spitzbogenfenster mit Gitter füllen den Raum zwischen Gehäuse und Wand."]],podstavec:["d",["Podstavec skříně","Podstavec s orámovaným polem a římsou."],["Base of the case","A base with a framed panel and a cornice."],["Unterbau des Gehäuses","Ein Unterbau mit gerahmtem Feld und Gesims."]],sokl:["",["Zvýšený sokl","Tuto část Wachsmann nekreslí. Výkres počítá s nižším výklenkem, model proto stojí o 0,90 m výš."],["Raised plinth","Wachsmann does not draw this part. The drawing assumes a lower niche, so the model stands 0.90 m higher."],["Erhöhter Sockel","Diesen Teil zeichnet Wachsmann nicht. Die Zeichnung rechnet mit einer niedrigeren Nische, daher steht das Modell 0,90 m höher."]],vlys:["d",["Vlys pod obloukem","Zdobí hranu výklenku. Jeho drobné tvary jsou jen naznačené."],["Frieze under the arch","It decorates the edge of the niche. Its small forms are only hinted at."],["Fries unter dem Bogen","Er schmückt die Kante der Nische. Seine kleinen Formen sind nur angedeutet."]],stena:["f",["Zadní stěna výklenku","Hladká stěna za skříní."],["Back wall of the niche","The plain wall behind the case."],["Rückwand der Nische","Die glatte Wand hinter dem Gehäuse."]],boky:["f",["Boky a klenba výklenku","Šířka výklenku je 5,78 m, hloubka je odhad."],["Sides and vault of the niche","The niche is 5.78 m wide; its depth is an estimate."],["Seiten und Gewölbe der Nische","Die Nische ist 5,78 m breit, ihre Tiefe ist geschätzt."]],podlaha:["f",["Zídka a podlaha výklenku","Zídka uzavírá výklenek nad dlažbou."],["Low wall and floor of the niche","The low wall closes the niche above the paving."],["Brüstung und Boden der Nische","Die niedrige Mauer schließt die Nische über dem Pflaster ab."]],portal:["f",["Portál výklenku","Pilíře, oblouk a římsa kolem výklenku, tak jak stály v šedesátých letech 19. století."],["Portal of the niche","The piers, arch and cornice around the niche as they stood in the 1860s."],["Portal der Nische","Pfeiler, Bogen und Gesims um die Nische, wie sie in den 1860er Jahren standen."]],stitu:["f",["Štít portálu","Nese hodiny pro město. Ovál, který v něm byl, model nahrazuje ciferníkem."],["Gable of the portal","It carries the clock for the town. In the model the dial replaces the oval that was there."],["Giebel des Portals","Er trägt die Uhr für die Stadt. Das Oval, das dort war, ersetzt im Modell das Zifferblatt."]],vez:["f",["Radniční věž a zvonička","Věž stojí vlevo od výklenku, vížka na bloku za štítem."],["Town hall tower and bell turret","The tower stands to the left of the niche, the turret on the block behind the gable."],["Rathausturm und Glockentürmchen","Der Turm steht links von der Nische, das Türmchen auf dem Block hinter dem Giebel."]],veznihodiny:["f",["Věžní hodiny","Ciferník na radniční věži, k orloji nepatří."],["Tower clock","A dial on the town hall tower; it does not belong to the astronomical clock."],["Turmuhr","Ein Zifferblatt am Rathausturm, es gehört nicht zur Kunstuhr."]],kram:["f",["Krámky","Řada obchodů s terasou před přízemím radnice. Vývěsky a zboží jsou jen kulisa."],["Shops","A row of shops with a terrace in front of the ground floor of the town hall. Signs and goods are only a backdrop."],["Läden","Eine Reihe von Läden mit Terrasse vor dem Erdgeschoss des Rathauses. Schilder und Waren sind nur Kulisse."]],okno:["f",["Okno radnice","Nad krámky jsou dvě řady oken."],["Window of the town hall","Above the shops are two rows of windows."],["Fenster des Rathauses","Über den Läden liegen zwei Fensterreihen."]],strecha:["f",["Střecha radnice","Za štítem portálu je nízká, výš začíná blok s vlastním štítem."],["Roof of the town hall","Behind the gable of the portal it is low; higher up begins a block with a gable of its own."],["Dach des Rathauses","Hinter dem Giebel des Portals ist es niedrig, darüber beginnt ein Block mit eigenem Giebel."]],radnice:["f",["Radnice","Severní průčelí do náměstí."],["Town hall","The north front facing the square."],["Rathaus","Die Nordfront zum Platz."]],namesti:["",["Náměstí","Jen kulisa pod modelem."],["The square","Only a backdrop under the model."],["Der Platz","Nur Kulisse unter dem Modell."]],A:["o",["Hřídel hodinové ručky A","Dvě otáčky za den, odtud se pohání celý astroláb. Co ho točí, se nedochovalo."],["Arbor A of the hour hand","Two turns a day; it drives the whole astrolabe. What turned it is not recorded."],["Welle A des Stundenzeigers","Zwei Umdrehungen am Tag, von hier wird das ganze Astrolabium angetrieben. Was sie dreht, ist nicht überliefert."]],B:["v",["Kolo B, 43 zubů","Předává pohyb kolu se 64 zuby."],["Wheel B, 43 teeth","It passes the motion to the wheel with 64 teeth."],["Rad B, 43 Zähne","Es gibt die Bewegung an das Rad mit 64 Zähnen weiter."]],C:["v",["Kolo C, 64 zubů","Točí hřídelí W, která nese pastorky všech tří velkých kol."],["Wheel C, 64 teeth","It turns the arbor W, which carries the pinions of all three large wheels."],["Rad C, 64 Zähne","Es dreht die Welle W, die die Triebe aller drei großen Räder trägt."]],W:["o",["Hřídel W","Udělá 43 otáček za 32 dní."],["Arbor W","It makes 43 turns in 32 days."],["Welle W","Sie macht 43 Umdrehungen in 32 Tagen."]],Tp:["v",["Pastorek T, 247 zubů","Pohání kolo zvěrokruhu."],["Pinion T, 247 teeth","It drives the wheel of the zodiac."],["Trieb T, 247 Zähne","Er treibt das Rad des Tierkreises."]],Sp:["v",["Pastorek S, 256 zubů","Pohání sluneční kolo."],["Pinion S, 256 teeth","It drives the Sun wheel."],["Trieb S, 256 Zähne","Er treibt das Sonnenrad."]],Mp:["v",["Pastorek M, 148 zubů","Pohání měsíční kolo a sám se točí přes předlohu."],["Pinion M, 148 teeth","It drives the Moon wheel and is itself driven through the intermediate gearing."],["Trieb M, 148 Zähne","Er treibt das Mondrad und wird selbst über das Vorgelege gedreht."]],D:["v",["Předloha 17 : 10 a 16 : 11","Čtyři malá kola D, E, F a G upravují rychlost Měsíce."],["Intermediate gearing 17 : 10 and 16 : 11","The four small wheels D, E, F and G adjust the speed of the Moon."],["Vorgelege 17 : 10 und 16 : 11","Die vier kleinen Räder D, E, F und G stellen die Geschwindigkeit des Mondes ein."]],Tk:["v",["Kolo zvěrokruhu, 331 zubů","Jedna otáčka za hvězdný den."],["Zodiac wheel, 331 teeth","One turn in a sidereal day."],["Tierkreisrad, 331 Zähne","Eine Umdrehung in einem Sterntag."]],Sk:["v",["Sluneční kolo, 344 zubů","Jedna otáčka za den."],["Sun wheel, 344 teeth","One turn a day."],["Sonnenrad, 344 Zähne","Eine Umdrehung am Tag."]],Mk:["v",["Měsíční kolo, 509 zubů","Průměr má 1,35 m. V Praze mělo 379 zubů."],["Moon wheel, 509 teeth","It is 1.35 m across. In Prague it had 379 teeth."],["Mondrad, 509 Zähne","Es misst 1,35 m im Durchmesser. In Prag hatte es 379 Zähne."]],trubky:["o",["Trubky k ručkám","Do sebe zasunuté trubky a hřídel vedou k ciferníku: uvnitř zvěrokruh, pak Slunce, vně Měsíc."],["Tubes to the hands","Nested tubes and an arbor lead to the dial: the zodiac inside, then the Sun, the Moon outermost."],["Rohre zu den Zeigern","Ineinandersteckende Rohre und eine Welle führen zum Zifferblatt: innen der Tierkreis, dann die Sonne, außen der Mond."]],ram:["o",["Rám soukolí","Dvě desky se sloupky na podstavci. Jejich vzdálenost je ze Schmidtova náčrtu."],["Frame of the gearing","Two plates with pillars on a base. The distance between them comes from Schmidt’s sketch."],["Rahmen des Räderwerks","Zwei Platinen mit Pfeilern auf einem Sockel. Ihr Abstand stammt aus Schmidts Skizze."]],ramA:["j",["Rám stroje","Dvě litinové desky spojené sloupky."],["Frame of the movement","Two cast-iron plates joined by pillars."],["Rahmen des Werks","Zwei gusseiserne Platinen, durch Pfeiler verbunden."]],nosnik:["j",["Kamenný nosník","Dva nosníky zazděné ve stěně nesou celý stroj."],["Stone corbel","Two corbels built into the wall carry the whole movement."],["Steinerner Träger","Zwei in die Mauer eingelassene Träger tragen das ganze Werk."]],zaves:["j",["Kloben pro závěs kyvadla","Je na zadní desce rámu."],["Cock for the pendulum suspension","It is on the rear plate of the frame."],["Kloben für die Pendelaufhängung","Er sitzt an der hinteren Platine."]],kyvadlo:["o",["Kyvadlo","Sekundová délka je zvolená, Holub ji neuvádí. Protože krok neznáme, kyvadlo stojí."],["Pendulum","The seconds length is chosen; Holub does not state it. As the escapement is unknown, the pendulum stands still."],["Pendel","Die Sekundenlänge ist gewählt, Holub nennt sie nicht. Weil die Hemmung unbekannt ist, steht das Pendel still."]],valec:["j",["Válec na šňůru","Tři stejné válce mají šroubový chod, do kterého se ukládá drátěná šňůra."],["Cord barrel","The three equal barrels have a screw groove in which the wire cord lies."],["Schnurwalze","Die drei gleichen Walzen haben einen Schraubengang, in den sich die Drahtschnur legt."]],zavazi:["j",["Závaží na kladce","Každé soukolí má vlastní litinové závaží. V modelu visí stále stejně vysoko."],["Weight on a pulley","Each train has its own cast-iron weight. In the model it always hangs at the same height."],["Gewicht an der Rolle","Jedes Werk hat ein eigenes gusseisernes Gewicht. Im Modell hängt es immer gleich hoch."]],Ja:["z",["Hlavní kolo, 120 zubů","Sedí na válci, který točí závaží."],["Great wheel, 120 teeth","It sits on the barrel turned by the weight."],["Bodenrad, 120 Zähne","Es sitzt auf der Walze, die das Gewicht dreht."]],Jb:["z",["Střední kolo, 120 zubů","S pastorkem o deseti zubech se točí dvanáctkrát rychleji než hlavní kolo."],["Centre wheel, 120 teeth","With its pinion of ten it turns twelve times as fast as the great wheel."],["Mittelrad, 120 Zähne","Mit seinem Trieb von zehn Zähnen dreht es sich zwölfmal so schnell wie das Bodenrad."]],Jc:["z",["Krokové kolo, 20 zubů","Udělá 144 otáček za jednu otáčku hlavního kola. V modelu se točí plynule."],["Escape wheel, 20 teeth","It makes 144 turns for one turn of the great wheel. In the model it turns smoothly."],["Steigrad, 20 Zähne","Es macht 144 Umdrehungen auf eine des Bodenrads. Im Modell dreht es sich gleichmäßig."]],Jv:["j",["Větrník jicího soukolí","Je na hřídeli krokového kola. Nejspíš brzdil soukolí při zvedání malého závaží kroku."],["Fly of the going train","It is on the arbor of the escape wheel. It probably slowed the train while the small weight of the escapement was being lifted."],["Windfang des Gehwerks","Er sitzt auf der Welle des Steigrads. Wahrscheinlich bremste er das Werk, während das kleine Gewicht der Hemmung gehoben wurde."]],kotva:["q",["Kotva","Holub ji jen jmenuje. Protože tvar kroku neznáme, stojí."],["Anchor","Holub only names it. As we do not know the shape of the escapement, it stands still."],["Anker","Holub nennt ihn nur. Weil wir die Form der Hemmung nicht kennen, steht er still."]],remontoar:["q",["Remontoár","Malé závaží, které mělo pohánět krok a které soukolí pravidelně zvedalo. Holub jmenuje závaží, páka je doplněná."],["Remontoire","A small weight that was to drive the escapement and was regularly lifted by the train. Holub names the weight; the lever is added."],["Remontoir","Ein kleines Gewicht, das die Hemmung antreiben sollte und vom Werk regelmäßig gehoben wurde. Holub nennt das Gewicht, der Hebel ist ergänzt."]],f:["z",["Stavěcí kotouč, 120 zářezů","Sloužil k nastavení ruček a jeho osm kolíků vypouštělo bití. Jak se točil, popis neříká, proto stojí."],["Setting disc, 120 notches","It served to set the hands, and its eight pins released the striking. The description does not say how it was turned, so it stands still."],["Zeigerstellscheibe, 120 Kerben","Sie diente zum Stellen der Zeiger, ihre acht Stifte lösten das Schlagwerk aus. Wie sie gedreht wurde, sagt die Beschreibung nicht, daher steht sie still."]],tyc:["j",["Svislá tyč k ručkám","Měla přenášet pohyb k ciferníku, nejspíš do štítu."],["Vertical rod to the hands","It was to carry the motion to the dial, probably in the gable."],["Senkrechte Stange zu den Zeigern","Sie sollte die Bewegung zum Zifferblatt übertragen, wahrscheinlich in den Giebel."]],ctvrti:["z",["Čtvrťové bití","Dvacet kolíků na hlavním kole zvedá kladiva. V modelu stojí."],["Quarter striking","Twenty pins on the great wheel lift the hammers. In the model it stands still."],["Viertelschlagwerk","Zwanzig Stifte am Bodenrad heben die Hämmer. Im Modell steht es still."]],hodinybici:["z",["Hodinové bití","Dvanáct kolíků na hlavním kole zvedá kladivo. V modelu stojí."],["Hour striking","Twelve pins on the great wheel lift the hammer. In the model it stands still."],["Stundenschlagwerk","Zwölf Stifte am Bodenrad heben den Hammer. Im Modell steht es still."]],pocitadlo:["z",["Počítací kolo, 78 zubů","Jeho zářezy určují počet úderů: od jedné do dvanácti je jich dohromady 78."],["Count wheel, 78 teeth","Its notches determine the number of strokes: from one to twelve they add up to 78."],["Schlossrad, 78 Zähne","Seine Einschnitte bestimmen die Zahl der Schläge: Von eins bis zwölf sind es zusammen 78."]],kladivo:["q",["Zdvih kladiva","Páka na hřídeli táhne drátem za kladivo u zvonu."],["Hammer lift","A lever on the arbor pulls the hammer at the bell by a wire."],["Hammerzug","Ein Hebel auf der Welle zieht mit einem Draht am Hammer der Glocke."]],paky:["q",["Páky a kotouče bití","Vypouštějí a zastavují bicí soukolí."],["Levers and discs of the striking","They release and stop the striking trains."],["Hebel und Scheiben des Schlagwerks","Sie lösen das Schlagwerk aus und halten es an."]]}};var gd="1955-stroj",md=["Kola stroje se nepohybují, převody ani krok model neřeší. Místo stroje za lícem je odvozené, strojovna zaměřená není.","The wheels of the movement stand still: the model covers neither the gearing nor the escapement. Its place behind the front is inferred; the clock room has not been measured.","Die Räder des Werks stehen still, denn das Modell bildet weder die Übersetzungen noch die Hemmung nach. Seine Lage hinter der Schauseite ist erschlossen, die Uhrenkammer ist nicht vermessen."],vd={["1955-stroj"]:(e)=>/^(Zed|Deska|Lem|Ram)_/.test(e)},_d={["1955-stroj"]:{mid:Math.PI,turn:1.45,far:13,ground:1.6,box:[[-2.3,2.3,-3.2],[2.4,6.3,-0.2]]}},yd={stroj:{through:"1955-stroj",notice:md,b:["Stroj za lícem","Movement","Uhrwerk"],h:["Stroj za lícem","The movement behind the front","Das Werk hinter der Schauseite"],view:[[0,4.3,-0.6],[5.3,4.7],[0,0,1]],t:["Líc je tu průhledný. Stojí za ním stroj Eduarda Korfhageho z roku 1898, který Konrád Schuster v letech 1946 až 1955 opravil a doplnil. Kola planet leží v ose velkého ciferníku. Tyče vedou k minutám a hodinám vlevo a ke kalendáři dole.","Here you see through the front. Behind it stands the movement by Eduard Korfhage of 1898, which Konrád Schuster repaired and extended between 1946 and 1955. The wheels of the planets lie on the axis of the large dial. Rods lead to the minutes and hours on the left and to the calendar below.","Hier ist die Schauseite durchsichtig. Dahinter steht das Werk von Eduard Korfhage aus dem Jahr 1898, das Konrád Schuster zwischen 1946 und 1955 instand setzte und ergänzte. Die Planetenräder liegen in der Achse des großen Zifferblatts. Stangen führen links zu Minuten und Stunden und unten zum Kalender."]},strojovna:{scene:"1955-stroj",notice:md,b:["Ze strojovny","Clock room","Uhrenkammer"],h:["Pohled ze strojovny","Seen from the clock room","Blick aus der Uhrenkammer"],view:[[-0.4,4.2,-1.2],[5.4,4.05],[-3,1.5,-5.6]],t:["Na stole stojí litinové rámy strojů, za nimi hrací válec zvonkohry a u zdi kola planet. Tvary jsou odečtené z fotografií z let 1955 až 2019. Závaží a zvonky chybí, protože jejich místo neznáme. Neznáme ani pohon 24hodinového ciferníku a hvězdné mapy.","Cast-iron frames stand on the table, behind them the playing drum of the carillon and, by the wall, the wheels of the planets. The shapes are read from photographs of 1955 to 2019. The weights and the bells are left out because we do not know their place. Nor do we know what drives the 24-hour dial and the star map.","Auf dem Tisch stehen die gusseisernen Gestelle, dahinter die Spielwalze des Glockenspiels und an der Wand die Planetenräder. Die Formen sind aus Fotografien von 1955 bis 2019 abgelesen. Gewichte und Glocken fehlen, weil wir ihren Platz nicht kennen. Auch der Antrieb des 24-Stunden-Zifferblatts und der Sternkarte ist unbekannt."]}},Yr=["Za lícem dál pracuje stroj Eduarda Korfhageho z roku 1898, který Konrád Schuster v letech 1946 až 1955 opravil a doplnil. Jeho model vznikl na základě textových a obrazových pramenů a je odečtený z fotografií skutečného stroje. Místo za lícem je odvozené: osa kol planet leží v ose velkého ciferníku, strojovna zaměřená není. Domněnka jsou kola na koncích tyčí u ciferníků, dolní konec tyče ke kalendáři, čočka a závěs kyvadla a rozsah podlahy. Obě pravé nohy stolu a jeho pravá zadní vzpěra jsou závěr, ne fotografie. Zvonky a závaží chybí, protože jejich místo neznáme.","Behind the front the movement by Eduard Korfhage of 1898 is still at work; Konrád Schuster repaired and extended it between 1946 and 1955. Its model is based on written and pictorial sources and read from photographs of the real movement. Its place behind the front is inferred: the axis of the planetary wheels lies on the axis of the large dial, and the clock room has not been measured. The wheels at the ends of the rods by the dials, the lower end of the rod to the calendar, the bob and the suspension of the pendulum and the extent of the floor are conjecture. Both right legs of the table and its right rear brace are an inference, not taken from a photograph. The bells and the weights are left out because we do not know their place.","Hinter der Schauseite arbeitet weiterhin das Werk von Eduard Korfhage aus dem Jahr 1898, das Konrád Schuster zwischen 1946 und 1955 instand setzte und ergänzte. Sein Modell beruht auf Text- und Bildquellen und ist aus Fotografien des wirklichen Werks abgelesen. Die Lage hinter der Schauseite ist erschlossen: Die Achse der Planetenräder liegt in der Achse des großen Zifferblatts, die Uhrenkammer ist nicht vermessen. Vermutung sind die Räder an den Stangenenden bei den Zifferblättern, das untere Ende der Stange zum Kalender, Linse und Aufhängung des Pendels und die Ausdehnung des Bodens. Beide rechten Tischbeine und die rechte hintere Strebe sind erschlossen, nicht nach einer Aufnahme gezeichnet. Glocken und Gewichte fehlen, weil wir ihren Platz nicht kennen."],Jr=["Stojí i celý stroj, protože jeho převody ani krok model neřeší.","The whole movement stands still as well, because the model covers neither its gearing nor its escapement.","Auch das ganze Werk steht still, weil das Modell weder seine Übersetzungen noch die Hemmung nachbildet."],bd={s:["Odečteno z fotografií skutečného stroje.","Read from photographs of the real movement.","Aus Fotografien des wirklichen Werks abgelesen."],w:["Jejich tvar je závěr.","Their shape is an inference.","Ihre Form ist erschlossen."],z:["Závěr z několika snímků, přímo to vidět není.","Concluded from several photographs; it is not seen directly.","Aus mehreren Aufnahmen erschlossen, direkt zu sehen ist es nicht."]},xd=[[/^Zed_strojovny/,"zed"],[/^Podlaha_1_patra/,"podlahastroj"],[/^podlaha_sterbina/,"sterbina"],[/^strop_/,"strop"],[/^stul_deska_zadni/,"stulzadni"],[/^stul_(noha_prava|vzpera_prava_zadni)/,"stulpravy"],[/^stul_(noha|vzpera)/,"stulnohy"],[/^stul_/,"stul"],[/^(ram|rozpera|stojan_leva)_/,"ramy"],[/^nastavec_/,"nastavce"],[/^hridel_drzak/,"tycnastavcu"],[/^kyvadlo_zaves/,"zaveskyvadla"],[/^kyvadlo_tyc/,"tyckyvadla"],[/^kyvadlo_/,"cocka"],[/^natahovani_prevod/,"prevodnatahovani"],[/^natahovani_/,"natahovani"],[/^klika_/,"klika"],[/^rohatka_/,"rohatky"],[/^pastorek_kola_bubnu/,"pastorekbubnu"],[/^(buben|kolo_bubnu)_/,"bubny"],[/^lano_druhe/,"lanonavic"],[/^lano_/,"lana"],[/^kolo_kolikove|^kotouc_u_kolik/,"kolikove"],[/^(kolo|kotouc|pouzdro)_/,"kola"],[/^(paka|cep)_/,"paky"],[/^vetrnik/,"vetrnik"],[/^hridel_/,"hridel"],[/^(tyc_k_planetariu|planetarium_(kolo_hnaci|konzola))/,"tycplanet"],[/^planetarium_|^Hridel_planet/,"kolaplanet"],[/^(Kolo_tyce_k_minutam|Tyc_minuty_O|Hridel_minuty)/,"tycminuty"],[/^(Tyc_hodiny_O|Hridel_hodiny)/,"tychodiny"],[/^Tyc_(minuty|hodiny)_kola/,"kolatyci"],[/^(Kolo_kotoucove|Tyc_ke_kalendari)/,"tyckalendar"],[/^hraci_valec/,"valec"],[/^valec_paky/,"pakyvalce"],[/^valec_/,"podstavecvalce"],[/^draty_ke/,"dratky"]],Sd={zed:["h",["Zeď s ciferníky zezadu","Ze strojovny je omítnutá. Boční stěny v modelu nejsou, místnost nikdo nezaměřil."],["Wall with the dials, from behind","On the side of the clock room it is plastered. The side walls are not in the model, because the room has not been measured."],["Wand mit den Zifferblättern von hinten","Zur Uhrenkammer hin ist sie verputzt. Die Seitenwände fehlen im Modell, der Raum ist nicht vermessen."]],podlahastroj:["h",["Podlaha strojovny","Kulatým otvorem vedou dolů schody. Otvor je na dnešním snímku, rozsah podlahy je domněnka."],["Floor of the clock room","Stairs lead down through the round hole. The hole is on a present-day photograph; the extent of the floor is conjecture."],["Boden der Uhrenkammer","Durch die runde Öffnung führt eine Treppe hinunter. Die Öffnung zeigt eine heutige Aufnahme, die Ausdehnung des Bodens ist eine Vermutung."]],sterbina:["s",["Štěrbina pro kyvadlo","Podlahou jí prochází kyvadlová tyč."],["Slot for the pendulum","The pendulum rod passes through it to the floor below."],["Schlitz für das Pendel","Durch ihn geht die Pendelstange durch den Boden."]],strop:["s",["Strop strojovny","Jen prkna se štěrbinami, kterými procházejí lana závaží a dráty zvonkohry."],["Ceiling of the clock room","Only the boards with the slots for the ropes of the weights and the wires of the carillon."],["Decke der Uhrenkammer","Nur die Bretter mit den Schlitzen für die Gewichtsseile und die Drähte des Glockenspiels."]],stul:["s",["Stůl stroje","Nese litinové rámy se soukolím."],["Table of the movement","It carries the cast-iron frames with the wheels."],["Werktisch","Er trägt die gusseisernen Gestelle mit dem Räderwerk."]],stulzadni:["h",["Stůl stroje","Zadní hranu stolu snímky neukazují."],["Table of the movement","Photographs do not show the rear edge of the table."],["Werktisch","Die hintere Kante des Tisches zeigt keine Aufnahme."]],stulnohy:["s",["Nohy a vzpěry stolu","Litinové nohy se prohýbají napříč stolem, vzpěry jsou ploché pásy. Levá zadní noha je na snímku jen zčásti."],["Legs and braces of the table","The cast-iron legs curve across the table; the braces are flat bars. The left rear leg is only partly seen on the photograph."],["Beine und Streben des Tisches","Die gusseisernen Beine sind quer zum Tisch geschwungen, die Streben sind flache Bänder. Das linke hintere Bein ist auf der Aufnahme nur zum Teil zu sehen."]],stulpravy:["w",["Pravá strana stolu","Obě nohy a zadní vzpěra. Snímky je neukazují."],["Right side of the table","Both legs and the rear brace. Photographs do not show them."],["Rechte Seite des Tisches","Beide Beine und die hintere Strebe. Die Aufnahmen zeigen sie nicht."]],ramy:["s",["Litinové rámy","Nesou hřídele a kola jednotlivých strojů. Který rám patří kterému stroji, ze snímků nevíme."],["Cast-iron frames","They carry the arbors and wheels of the separate trains. Photographs do not tell which frame belongs to which."],["Gusseiserne Gestelle","Sie tragen Wellen und Räder der einzelnen Werke. Welches Gestell zu welchem Werk gehört, verraten die Aufnahmen nicht."]],nastavce:["s",["Litinové nástavce","Dva nízké nástavce stojí na středním rámu, vpředu a vzadu. Leží na nich vodorovná tyč."],["Cast-iron brackets","Two low brackets stand on the middle frame, at the front and at the back. A horizontal bar lies on them."],["Gusseiserne Aufsätze","Zwei niedrige Aufsätze stehen auf dem mittleren Gestell, vorn und hinten. Auf ihnen liegt eine waagerechte Stange."]],tycnastavcu:["s",["Tyč nad středním rámem","Leží na dvou litinových nástavcích. Na jejím zadním konci nejspíš visí kyvadlo, štěrbina v podlaze je přímo pod ním."],["Bar over the middle frame","It lies on two cast-iron brackets. The pendulum probably hangs from its rear end: the slot in the floor is directly below."],["Stange über dem mittleren Gestell","Sie liegt auf zwei gusseisernen Aufsätzen. An ihrem hinteren Ende hängt wahrscheinlich das Pendel, der Schlitz im Boden liegt direkt darunter."]],zaveskyvadla:["h",["Závěs kyvadla","Je na zadním konci tyče nad středním rámem. Snímky ho zřetelně neukazují."],["Pendulum suspension","It is at the rear end of the bar over the middle frame. Photographs do not show it clearly."],["Pendelaufhängung","Sie sitzt am hinteren Ende der Stange über dem mittleren Gestell. Auf den Aufnahmen ist sie nicht deutlich zu sehen."]],tyckyvadla:["z",["Kyvadlová tyč","Je z jasanu. Podle V. Vackové (2023) kyvadlo udělá 35 kyvů za minutu, z toho vychází délka asi 2,9 m."],["Pendulum rod","It is made of ash. According to V. Vacková (2023) the pendulum makes 35 swings a minute, which gives a length of about 2.9 m."],["Pendelstange","Sie ist aus Eschenholz. Nach V. Vacková (2023) macht das Pendel 35 Schwingungen in der Minute, daraus ergibt sich eine Länge von etwa 2,9 m."]],cocka:["h",["Kyvadlová čočka","Kývá až pod podlahou strojovny. Podle zprávy z roku 1899 váží 50 kg, její tvar neznáme."],["Pendulum bob","It swings below the floor of the clock room. A report of 1899 gives its weight as 50 kg; its shape is not known."],["Pendellinse","Sie schwingt erst unter dem Boden der Uhrenkammer. Nach einem Bericht von 1899 wiegt sie 50 kg, ihre Form ist unbekannt."]],natahovani:["s",["Natahovací hřídel","Je jich osm, sedm v řadě a jeden výš. Stejný je i počet závaží."],["Winding arbor","There are eight, seven in a row and one higher up. The number of weights is the same."],["Aufzugswelle","Es gibt acht, sieben in einer Reihe und eine höher. Ebenso viele Gewichte hat das Werk."]],prevodnatahovani:["s",["Převod k natahování","Pastorek na hřídeli s čtyřhranem otáčí větším kolem. Počet jeho zubů je závěr."],["Winding gear","A pinion on the squared arbor turns a larger wheel. The number of its teeth is an inference."],["Aufzugsgetriebe","Ein Trieb auf der Welle mit Vierkant dreht ein größeres Rad. Die Zahl seiner Zähne ist erschlossen."]],klika:["s",["Klika s těžkým kotoučem","Je před svislým hřídelem. K čemu slouží, nevíme, její čep je domněnka."],["Crank with a heavy disc","It is in front of the vertical shaft. We do not know its purpose; its pivot is conjecture."],["Kurbel mit schwerer Scheibe","Sie sitzt vor der senkrechten Welle. Ihren Zweck kennen wir nicht, ihr Zapfen ist eine Vermutung."]],rohatky:["s",["Rohatka","Je na bubnu mezi lanem a velkým kolem. Sklon zubů je závěr, západky v modelu nejsou."],["Ratchet wheel","It sits on the drum between the rope and the great wheel. The slant of its teeth is an inference; the clicks are not in the model."],["Sperrrad","Es sitzt auf der Trommel zwischen Seil und großem Rad. Die Richtung der Zähne ist erschlossen, die Sperrklinken fehlen im Modell."]],pastorekbubnu:["s",["Pastorek nad kolem bubnu","Leží nad velkým kolem horního bubnu. Počet zubů je domněnka."],["Pinion above the drum wheel","It lies above the great wheel of the upper drum. The number of its teeth is conjecture."],["Trieb über dem Trommelrad","Er liegt über dem großen Rad der oberen Trommel. Die Zahl der Zähne ist eine Vermutung."]],bubny:["s",["Lanový buben","Navíjí se na něj lano závaží."],["Rope drum","The rope of a weight winds onto it."],["Seiltrommel","Auf sie wickelt sich das Seil eines Gewichts."]],lana:["s",["Lana závaží","Osm lan mizí ve štěrbinách stropu. Kudy vedou dál, nevíme, závaží proto v modelu nejsou."],["Ropes of the weights","Eight ropes disappear into slots in the ceiling. We do not know where they go from there, so the weights are not in the model."],["Gewichtsseile","Acht Seile verschwinden in Schlitzen der Decke. Ihren weiteren Weg kennen wir nicht, deshalb fehlen die Gewichte im Modell."]],lanonavic:["s",["Deváté lano","Vede stejnou štěrbinou jako jedno z lan závaží. K čemu slouží, nevíme."],["The ninth rope","It passes through the same slot as one of the ropes of the weights. We do not know its purpose."],["Das neunte Seil","Es läuft durch denselben Schlitz wie eines der Gewichtsseile. Seinen Zweck kennen wir nicht."]],kolikove:["s",["Kolo s kolíky","Kolíky má po obou stranách věnce. K čemu slouží, ze snímků neplyne."],["Wheel with pins","It has pins on both sides of the rim. Photographs do not show what they are for."],["Rad mit Stiften","Es trägt Stifte auf beiden Seiten des Kranzes. Wozu sie dienen, zeigen die Aufnahmen nicht."]],kola:["s",["Kola stroje","V modelu jsou jen kola, která ukazují fotografie. Převody mezi nimi model neřeší, proto stojí."],["Wheels of the movement","The model has only the wheels seen in photographs. It does not cover the gearing between them, so they stand still."],["Räder des Werks","Das Modell hat nur die Räder, die auf Fotografien zu sehen sind. Ihre Übersetzungen bildet es nicht nach, deshalb stehen sie still."]],paky:["s",["Páky","Vedou podél předních rámů. Co spouštějí, ze snímků nevíme."],["Levers","They run along the front frames. Photographs do not tell what they release."],["Hebel","Sie laufen an den vorderen Gestellen entlang. Was sie auslösen, zeigen die Aufnahmen nicht."]],vetrnik:["s",["Větrník","Lopatky brzdí o vzduch, aby stroj po spuštění neběžel příliš rychle."],["Fly","Its blades brake against the air, so that the train does not run too fast once released."],["Windfang","Seine Flügel bremsen an der Luft, damit das Werk nach dem Auslösen nicht zu schnell läuft."]],hridel:["s",["Svislý hřídel k ciferníkům","Kuželová kola převádějí jeho otáčení na tyč, která vede ke zdi."],["Vertical shaft to the dials","Bevel wheels pass its motion on to the rod that leads to the wall."],["Senkrechte Welle zu den Zifferblättern","Kegelräder übertragen ihre Drehung auf die Stange, die zur Wand führt."]],tycplanet:["s",["Tyč ke kolům planet","Vede od svislého hřídele nad stolem až ke zdi s ciferníky."],["Rod to the wheels of the planets","It runs from the vertical shaft over the table to the wall with the dials."],["Stange zu den Planetenrädern","Sie läuft von der senkrechten Welle über den Tisch zur Wand mit den Zifferblättern."]],kolaplanet:["s",["Kola planet","Pohánějí ručky velkého ciferníku. Které kolo patří které planetě, nevíme."],["Wheels of the planets","They drive the hands of the large dial. We do not know which wheel belongs to which planet."],["Planetenräder","Sie treiben die Zeiger des großen Zifferblatts. Welches Rad zu welchem Planeten gehört, wissen wir nicht."]],tycminuty:["s",["Tyč k minutám","Vede od kol planet k ciferníku minut."],["Rod to the minutes","It leads from the wheels of the planets to the minute dial."],["Stange zu den Minuten","Sie führt von den Planetenrädern zum Minutenzifferblatt."]],tychodiny:["s",["Tyč k hodinám","Vede od kol planet k ciferníku hodin."],["Rod to the hours","It leads from the wheels of the planets to the hour dial."],["Stange zu den Stunden","Sie führt von den Planetenrädern zum Stundenzifferblatt."]],kolatyci:["h",["Kola na konci tyče","Převádějí otáčení tyče na hřídel ručky. Snímky je neukazují."],["Wheels at the end of the rod","They pass the motion of the rod on to the arbor of the hand. Photographs do not show them."],["Räder am Ende der Stange","Sie übertragen die Drehung der Stange auf die Zeigerwelle. Aufnahmen zeigen sie nicht."]],tyckalendar:["s",["Tyč ke kalendáři","Prochází podlahou dolů. Kde a jak na kalendář navazuje, nevíme."],["Rod to the calendar","It goes down through the floor. We do not know where and how it joins the calendar."],["Stange zum Kalender","Sie geht durch den Boden nach unten. Wo und wie sie an den Kalender anschließt, wissen wir nicht."]],valec:["s",["Hrací válec zvonkohry","Do otvorů se zasazují kolíky, které zvedají páky zvonků. Je novější než stroj, vyměnil se po roce 1953."],["Playing drum of the carillon","Pins set in its holes lift the levers of the bells. It is newer than the movement and was replaced after 1953."],["Spielwalze des Glockenspiels","In die Löcher werden Stifte gesetzt, die die Hebel der Glocken heben. Sie ist jünger als das Werk und wurde nach 1953 ausgetauscht."]],pakyvalce:["h",["Páky u válce","Kolíky je zvedají a dráty táhnou kladívka zvonků. Na snímcích je zakrývá válec."],["Levers by the drum","The pins lift them and the wires pull the hammers of the bells. In the photographs the drum hides them."],["Hebel an der Walze","Die Stifte heben sie, und die Drähte ziehen die Hämmer der Glocken. Auf den Aufnahmen verdeckt sie die Walze."]],podstavecvalce:["h",["Podstavec válce","Snímky ukazují jen jeho část, zbytek a uložení válce jsou doplněné."],["Stand of the drum","Photographs show only a part of it; the rest and the bearings of the drum are filled in."],["Gestell der Walze","Die Aufnahmen zeigen nur einen Teil, der Rest und die Lagerung der Walze sind ergänzt."]],dratky:["s",["Dráty ke zvonkům","Štěrbinou ve stropě vedou ke kladívkům šestnácti zvonků. Zvonky v modelu nejsou, protože jejich místo neznáme."],["Wires to the bells","Through a slot in the ceiling they lead to the hammers of sixteen bells. The bells are not in the model, because we do not know their place."],["Drähte zu den Glocken","Durch einen Schlitz in der Decke führen sie zu den Hämmern von sechzehn Glocken. Die Glocken fehlen im Modell, weil wir ihren Platz nicht kennen."]]};var $r={minuty:168,hodiny:104.01,zeme:10,saturn:55,merkur:63,jupiter:165,mars:205,venuse:261,mapa:313.8},wd=(e,t)=>yi[e][1]+360/yi[e][0]*(t-0.5),Jv=(e,t)=>at(300-wd(e,t),360),$v=[["Beran","Aries","Widder"],["Býk","Taurus","Stier"],["Blíženci","Gemini","Zwillinge"],["Rak","Cancer","Krebs"],["Lev","Leo","Löwe"],["Panna","Virgo","Jungfrau"],["Váhy","Libra","Waage"],["Štír","Scorpio","Skorpion"],["Střelec","Sagittarius","Schütze"],["Kozoroh","Capricorn","Steinbock"],["Vodnář","Aquarius","Wassermann"],["Ryby","Pisces","Fische"]],Qv=(e)=>$v[Math.floor(at(wd("zeme",e)+180,360)/30)],e_=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Prague",hour:"numeric",hourCycle:"h23"}),t_=(e)=>{let t=new Date(Date.UTC(2000,0,1)+(e-0.041666666666666664)*86400000);return at(+e_.format(t)-t.getUTCHours(),24)},n_=(e)=>at(280.4606+360.98564737*(e-t_(e)/24-0.5)+Xc,360),Qr=["Karel Svolinský (mozaika a výzdoba), Marie Svolinská (předlohy figur): olomoucký orloj, 1955, Horní náměstí, Olomouc.","Karel Svolinský (mosaic and decoration), Marie Svolinská (sculptor’s models for the figures): the Olomouc clock, 1955, Horní náměstí, Olomouc.","Karel Svolinský (Mosaik und Ausschmückung), Marie Svolinská (bildhauerische Modelle der Figuren): die Olmützer Kunstuhr, 1955, Horní náměstí, Olomouc."],{x:_x,r:yx,...i_}=ot.sure,{medailon:bx,...s_}=ot.help,vl=(e,t,n,i)=>["o",...[t,n,i].map((s,r)=>[ot.help[e][r+1][0],ot.help[e][r+1][1]+" "+s])],gl=(e)=>vl(e,"Poznali jsme ji podle zlacené značky a podle postavení na fotografiích z let 2011 až 2017.","We identified it by its gilt sign and by its position in photographs of 2011 to 2017.","Erkannt haben wir ihn am vergoldeten Zeichen und an seiner Stellung auf Fotografien von 2011 bis 2017."),r_={f:["Snímek ukazuje figuru zepředu.","The photograph shows the figure from the front.","Das Foto zeigt die Figur von vorn."],s:["Snímek ukazuje figuru ze strany.","The photograph shows the figure from the side.","Das Foto zeigt die Figur von der Seite."],b:["Snímek ukazuje figuru jen zezadu, obličej a předek jsou domyšlené.","The photograph shows the figure only from behind; the face and the front are invented.","Das Foto zeigt die Figur nur von hinten, Gesicht und Vorderseite sind ergänzt."],u:["Snímek ukazuje figuru jen zespodu, tvar je nejistý.","The photograph shows the figure only from below, so its shape is uncertain.","Das Foto zeigt die Figur nur von unten, die Form ist unsicher."]},a_=["V poledne projíždí na točně před otvory.","At noon the figure passes the openings on the turntable.","Mittags fährt die Gestalt auf der Drehscheibe an den Öffnungen vorbei."],Pt=(e,t,n=a_)=>["g",...[0,1,2].map((i)=>[e[i],`${n[i]} ${r_[t][i]}`])],o_=({namesti:e,...t})=>Object.fromEntries(Object.entries(t).flatMap((n)=>n[0]==="radnice"?[n,["namesti",e]]:[n])),_l={...ot,notice:["Tvar postav vytvořil generativní model, každé podle jediné fotografie. Doložená je jen strana, kterou snímek ukazuje, ostatní je domyšlené.","The shape of the human figures was made by a generative model, each from a single photograph. Only the side seen in the photograph is documented; the rest is invented.","Die Form der Menschenfiguren hat ein generatives Modell erzeugt, jede nach einer einzigen Fotografie. Belegt ist nur die Seite, die das Foto zeigt, der Rest ist ergänzt."],status:Qr,about:["Líc orloje, který stojí na olomoucké radnici a byl odhalen 9. května 1955. Navrhl ho Karel Svolinský, sochařské předlohy figur vytvořila Marie Svolinská. Mozaika a desky ciferníků jsou složené z fotografií z let 2006 až 2021, místa zakrytá ručkami, mříží a figurami jsou doplněná. Deska kalendáře, hvězdná mapa a nápis pod letopočtem jsou podle fotografií nakreslené znovu. Tvar postav vytvořil z fotografií generativní model TRELLIS.2, kohout je vymodelovaný ručně. Míry stavby jsou odečtené z fotografií. Orloj má barvy z dnešních fotografií, odstíny z roku 1955 doložené nejsou. Portál, radnice a náměstí ukazují všední den kolem let 1955 až 1958 podle černobílých snímků, jejich barvy z té doby neznáme. Lidé, auta, kašna a sloup Nejsvětější Trojice v modelu nejsou. "+Yr[0],"The front of the clock that stands on the Olomouc town hall and was unveiled on 9 May 1955. It was designed by Karel Svolinský, and Marie Svolinská made the sculptor’s models for the figures. The mosaic and the plates of the dials are put together from photographs of 2006 to 2021; places hidden by the hands, the railing and the figures are filled in. The calendar plate, the star map and the inscription below the year are drawn anew after photographs. The shape of the human figures was made from photographs by the generative model TRELLIS.2; the cock is modelled by hand. The measurements of the building are read from photographs. The clock has the colours of present-day photographs; its shades in 1955 are not documented. The portal, the town hall and the square show an ordinary day around 1955 to 1958 after black-and-white photographs; their colours at that time are not known. People, cars, the fountain and the Holy Trinity Column are not in the model. "+Yr[1],"Die Schauseite der Uhr, die am Olmützer Rathaus steht und am 9. Mai 1955 enthüllt wurde. Entworfen hat sie Karel Svolinský, die bildhauerischen Modelle der Figuren schuf Marie Svolinská. Das Mosaik und die Tafeln der Zifferblätter sind aus Fotografien von 2006 bis 2021 zusammengesetzt, von Zeigern, Gitter und Figuren verdeckte Stellen sind ergänzt. Kalendertafel, Sternkarte und die Inschrift unter der Jahreszahl sind nach Fotografien neu gezeichnet. Die Form der Menschenfiguren hat das generative Modell TRELLIS.2 aus Fotografien erzeugt, der Hahn ist von Hand modelliert. Die Maße des Baus sind aus Fotografien abgelesen. Die Uhr hat die Farben heutiger Fotografien, die Farbtöne von 1955 sind nicht belegt. Portal, Rathaus und Platz zeigen einen Alltag um 1955 bis 1958 nach Schwarzweißaufnahmen, ihre damaligen Farben kennen wir nicht. Menschen, Autos, der Brunnen und die Dreifaltigkeitssäule fehlen im Modell. "+Yr[2]],moves:["Hodinová a minutová ručka ukazují nastavený čas, letopočet se přepne o silvestrovské půlnoci. Ručky planet obíhají proti směru hodin skutečnými oběžnými dobami a rovnoměrně, jejich postavení je dnešní výpočet. Od polohy na obloze se proto mohou lišit, nejvíc Merkur, asi o 20°. Seřízené jsou podle znamení, jak je ukazují fotografie z let 2011 až 2017. Hvězdná mapa se otáčí podle hvězdného času, jak její chod popsal A. Drábek. Její natočení je také dnešní výpočet: na fotografiích z let 2015 a 2017 mapa skutečnou oblohu neukazovala a kudy vede její pohon, nevíme. V poledne se otáčejí točny s figurami: pořadí a směr odpovídají orloji, rychlost a stejná délka částí jsou zvolené.","The hour and minute hands show the time that is set; the year changes at midnight on New Year’s Eve. The hands of the planets run counterclockwise with the true orbital periods and at a uniform speed; their positions are computed today. They may therefore differ from the real places of the planets, Mercury the most, by about 20°. They are set by the signs, as photographs of 2011 to 2017 show them. The star map turns with sidereal time, as A. Drábek described it. Its position is computed today as well: in photographs of 2015 and 2017 the map did not show the real sky, and we do not know how it is driven. At noon the turntables with the figures revolve: the order and the direction are those of the clock, the speed and the equal length of the parts are chosen.","Stunden- und Minutenzeiger zeigen die eingestellte Zeit, die Jahreszahl springt in der Silvesternacht um. Die Planetenzeiger laufen gegen den Uhrzeigersinn mit den wahren Umlaufzeiten und gleichmäßig, ihre Stellung ist heute berechnet. Von den wirklichen Örtern können sie deshalb abweichen, am meisten Merkur, um etwa 20°. Eingestellt sind sie nach den Zeichen, wie Fotografien von 2011 bis 2017 sie zeigen. Die Sternkarte dreht sich nach der Sternzeit, wie A. Drábek ihren Gang beschrieb. Auch ihre Stellung ist heute berechnet: Auf Fotografien von 2015 und 2017 zeigte die Karte nicht den wirklichen Himmel, und wie sie angetrieben wird, wissen wir nicht. Mittags drehen sich die Scheiben mit den Figuren: Reihenfolge und Drehsinn entsprechen der Uhr, Geschwindigkeit und gleiche Länge der Teile sind gewählt."],stands:["Čtyřiadvacetihodinová ručka stojí, protože nevíme, který čas ukazuje ani co ji pohání. Šipka u hvězdné mapy je na každé fotografii jinde a její pohyb neznáme. Kalendář s malými ciferníky stojí na neděli 10. července a s ním i měsíční koule. Prstenec dnů se na orloji posune jednou za den, v modelu ale samostatným dílem není. Kováři, hudebníci a kohout stojí také: na orloji hýbou jen pažemi, nástroji a křídly, a ty model samostatné nemá. "+Jr[0],"The twenty-four-hour hand stands still because we do not know which time it shows or what drives it. The pointer at the star map is in a different place in every photograph, and we do not know how it moves. The calendar with its small dials stands at Sunday 10 July, and the Moon ball stands still with it. On the clock the ring of the days moves on once a day, but in the model it is not a separate part. The smiths, the musicians and the cock stand still too: on the clock they move only their arms, instruments and wings, which are not separate parts in the model. "+Jr[1],"Der Vierundzwanzigstundenzeiger steht still, weil wir nicht wissen, welche Zeit er zeigt und was ihn antreibt. Der Pfeil an der Sternkarte steht auf jeder Fotografie anders, seine Bewegung kennen wir nicht. Der Kalender mit seinen kleinen Zifferblättern steht auf Sonntag, dem 10. Juli, und mit ihm die Mondkugel. An der Uhr rückt der Ring der Tage einmal am Tag weiter, im Modell ist er aber kein eigenes Teil. Auch Schmiede, Musiker und Hahn stehen still: An der Uhr bewegen sie nur Arme, Instrumente und Flügel, und die sind im Modell keine eigenen Teile. "+Jr[2]],credits:["Dílo: "+Qr[0]+" Stroj Eduard Korfhage, 1898, hodinář Konrád Schuster. Model © 2026 David Knespl. Prameny: A. Drábek, Olomoucký orloj, 1957; P. Zatloukal, Olomoucký orloj Karla Svolinského, 2001; Svolinského olomoucký orloj odhalen před 60 lety, antik-hovorka.cz, 10. 11. 2015; D. Knespl, Chyba planetního číselníku olomouckého orloje, 2021; V. Vacková, Olomoucký orloj, bakalářská práce, Univerzita Palackého, 2023. Hvězdná mapa: hvězdy z katalogu Hipparcos (ESA, 1997), část spojnic souhvězdí z programu Stellarium (CC BY-SA 4.0).","The work: "+Qr[1]+" Movement by Eduard Korfhage, 1898; clockmaker Konrád Schuster. Model © 2026 David Knespl. Sources: A. Drábek, Olomoucký orloj, 1957; P. Zatloukal, Olomoucký orloj Karla Svolinského, 2001; Svolinského olomoucký orloj odhalen před 60 lety, antik-hovorka.cz, 10. 11. 2015; D. Knespl, Chyba planetního číselníku olomouckého orloje, 2021; V. Vacková, Olomoucký orloj, bachelor’s thesis, Palacký University, 2023. Star map: stars from the Hipparcos catalogue (ESA, 1997), some of the constellation lines from the program Stellarium (CC BY-SA 4.0).","Das Werk: "+Qr[2]+" Uhrwerk von Eduard Korfhage, 1898; Uhrmacher Konrád Schuster. Modell © 2026 David Knespl. Quellen: A. Drábek, Olomoucký orloj, 1957; P. Zatloukal, Olomoucký orloj Karla Svolinského, 2001; Svolinského olomoucký orloj odhalen před 60 lety, antik-hovorka.cz, 10. 11. 2015; D. Knespl, Chyba planetního číselníku olomouckého orloje, 2021; V. Vacková, Olomoucký orloj, Bachelorarbeit, Palacký-Universität, 2023. Sternkarte: Sterne aus dem Hipparcos-Katalog (ESA, 1997), ein Teil der Sternbildlinien aus dem Programm Stellarium (CC BY-SA 4.0)."],photos:{head:["Fotografie a podklady, ze kterých jsou obrazy","Photographs and other sources of the pictures","Fotografien und andere Vorlagen der Bilder"],note:["Snímky jsou narovnané, složené a upravené. Obrazy mozaiky, desek, figur a omítky věže a kresba hvězdné mapy se smějí šířit jen pod licencí CC BY-SA 4.0 a se jmény všech těchto autorů. Licence se týká fotografií a spojnic souhvězdí, ne díla Karla a Marie Svolinských.","The photographs have been straightened, combined and retouched. The pictures of the mosaic, the plates, the figures and the plaster of the tower and the drawing of the star map may be passed on only under CC BY-SA 4.0 and with the names of all these authors. The licence concerns the photographs and the constellation lines, not the work of Karel and Marie Svolinský.","Die Aufnahmen sind entzerrt, zusammengesetzt und bearbeitet. Die Bilder des Mosaiks, der Tafeln, der Figuren und des Turmputzes und die Zeichnung der Sternkarte dürfen nur unter CC BY-SA 4.0 und mit den Namen aller dieser Urheber weitergegeben werden. Die Lizenz betrifft die Fotografien und die Sternbildlinien, nicht das Werk von Karel und Marie Svolinský."],list:[["Donald Judge","8.8.17 2 Olomouc 091 (36494634785).jpg","by/2.0"],["ŠJů","Olomouc, orloj, figury.jpg","by/4.0"],["ŠJů","Olomouc, orloj.jpg","by/4.0"],["Scotch Mist","Olomouc 07.jpg","by-sa/4.0"],["Scotch Mist","Olomouc 08 - Astrological Clock.jpg","by-sa/4.0"],["Scotch Mist","Olomouc 09.jpg","by-sa/4.0"],["Jan Jeništa","Olomoucky orloj 2021.jpg","by-sa/4.0"],["Michal Maňas","Orloj in Olomouc detail.jpg","by/4.0"],["Gyöngyi (Fortepan)","Olomouc 1958, Orloj. Fortepan 7764.jpg","by-sa/3.0"],["Mister No","Magistrát města Olomouce - panoramio (1).jpg","by/3.0"],["David Knespl",["vlastní snímek","own photograph","eigene Aufnahme"],""],["Stellarium’s team",["spojnice souhvězdí na hvězdné mapě (sky culture Modern)","constellation lines on the star map (sky culture Modern)","Sternbildlinien auf der Sternkarte (sky culture Modern)"],"by-sa/4.0","https://github.com/Stellarium/stellarium/tree/master/skycultures/modern"],["ESA",["hvězdy na mapě, katalog Hipparcos, 1997","stars on the map, Hipparcos catalogue, 1997","Sterne auf der Karte, Hipparcos-Katalog, 1997"],""]]},pose(e,t){if(t===gd)return{};let n=at(e,1)*1440,i=dl(is(e)),s=String(Ns(e)),r={minuty:n*6-$r.minuty,hodiny:n/2-$r.hodiny,tocna_l:360*i.l,tocna_p:-360*i.p,mapa:180-n_(e)-$r.mapa};for(let a in yi)r[a]=Jv(a,e)-$r[a];return{turn:r,hide:(a)=>a.startsWith("rok")&&a[4]!==s[a[3]]}},caption:(e)=>{let t=ot.caption(e);return t&&t.map((n,i)=>n+[". Dílo: Karel Svolinský, Marie Svolinská, 1955.",". The work: Karel Svolinský, Marie Svolinská, 1955.",". Das Werk: Karel Svolinský, Marie Svolinská, 1955."][i])},shows:(e,t)=>{let n=ot.shows(e,t);return n[1]=[t.say(["Protizávaží Země","Counterweight of the Earth","Gegengewicht der Erde"]),t.say(Qv(e))],n},side:{1955:{...ot.side[1955],box:[[-42,0.3,-8],[34,34,14]]},..._d},around:vd,stops:o_({...ot.stops,portal:{...ot.stops.portal,t:ot.stops.portal.t.map((e,t)=>e+[" Povrch má jako na snímcích z let 1955 až 1958, jednotný světlý kámen se spárami kvádrů. Odstín z černobílých fotografií neznáme."," Its surface is that of photographs of 1955 to 1958, one light stone with the joints of the blocks. Black-and-white photographs do not tell the shade."," Die Oberfläche folgt Aufnahmen von 1955 bis 1958: einheitlich heller Stein mit den Fugen der Quader. Den Farbton verraten die Schwarzweißfotos nicht."][t])},radnice:{...ot.stops.radnice,h:["Radnice v roce 1955","The town hall in 1955","Das Rathaus im Jahr 1955"],t:["Severní průčelí s velkými okny a štítem s balkonem je z přestavby z počátku 20. století, podloubí s terasou nahradilo krámky až roku 1947. Model odpovídá snímkům z let 1955 až 1958, barvy omítky z té doby neznáme.","The north front with its large windows and the gable with a balcony dates from a rebuilding at the start of the 20th century; the arcade with a terrace replaced the shops only in 1947. The model follows photographs of 1955 to 1958; the colours of the plaster at that time are not known.","Die Nordfront mit den großen Fenstern und dem Giebel mit Balkon stammt von einem Umbau zu Beginn des 20. Jahrhunderts, die Lauben mit der Terrasse ersetzten die Läden erst 1947. Das Modell folgt Aufnahmen von 1955 bis 1958, die damaligen Putzfarben kennen wir nicht."]},vpravo:{...ot.stops.vpravo,act:"aDay",t:["Nahoře ciferník s 24 hodinami, dole otočná mapa hvězd na modrém skle s drátěným obzorem. Mapa se tu točí podle hvězdného času, je to ale výpočet: na fotografiích z let 2015 a 2017 skutečnou oblohu neukazovala. Z fotografií je přečtených 394 hvězd a 190 spojnic, zbytek je doplněný. Horní ručka stojí, nevíme, jestli ukazuje občanský, nebo hvězdný čas.","Above, a dial with 24 hours; below, a revolving map of the stars on blue glass with a wire horizon. Here the map turns with sidereal time, but that is a computation: in photographs of 2015 and 2017 it did not show the real sky. From the photographs 394 stars and 190 lines were read; the rest is filled in. The upper hand stands still, as we do not know whether it shows civil or sidereal time.","Oben ein Zifferblatt mit 24 Stunden, unten eine drehbare Sternkarte auf blauem Glas mit einem Horizont aus Draht. Hier dreht sich die Karte nach der Sternzeit, das ist aber berechnet: Auf Fotografien von 2015 und 2017 zeigte sie nicht den wirklichen Himmel. Aus den Fotografien sind 394 Sterne und 190 Linien abgelesen, der Rest ist ergänzt. Der obere Zeiger steht still: Wir wissen nicht, ob er bürgerliche Zeit oder Sternzeit zeigt."]},planety:{...ot.stops.planety,t:["Ve středu je Slunce a kolem něj obíhá šest ruček od Merkuru po Saturn, Země je modrá koule. Znamení jsou na desce proti kalendáři posunutá o jedno pole. Na fotografiích z let 2011 až 2017 jsou ručky seřízené podle znamení, datum na protizávaží Země tak vychází asi o měsíc pozadu. Každá ručka má zlacenou značku své planety, jen u Venuše je její místo domněnka.","The Sun is in the centre, and six hands from Mercury to Saturn move around it; the Earth is the blue ball. On the plate the signs are one field out of step with the calendar. In photographs of 2011 to 2017 the hands are set by the signs, so the date at the counterweight of the Earth comes out about a month late. Each hand carries the gilt sign of its planet; only the place of the sign of Venus is conjecture.","In der Mitte steht die Sonne, um sie laufen sechs Zeiger von Merkur bis Saturn, die Erde ist die blaue Kugel. Auf der Tafel sind die Zeichen gegenüber dem Kalender um ein Feld verschoben. Auf Fotografien von 2011 bis 2017 sind die Zeiger nach den Zeichen eingestellt, das Datum am Gegengewicht der Erde hinkt daher etwa einen Monat nach. Jeder Zeiger trägt das vergoldete Zeichen seines Planeten, nur bei der Venus ist dessen Platz eine Vermutung."]},kalendar:{...ot.stops.kalendar,t:["Kolem desky jsou čísla a jména 365 dnů, den na ní ukazuje pevná šipka vlevo. Červená pole patří svátkům a výročím z doby vzniku orloje. Jména jsou přečtená z fotografie z roku 2015, u 113 dnů na ní vidět nejsou a pole zůstala prázdná. Uvnitř je den v týdnu, měsíc, den v měsíci a měsíční koule. Deska v modelu stojí na 10. červenci, letopočet pod ní se přepíná na Nový rok.","Around the plate run the numbers and names of 365 days, and a fixed arrow on the left points to the day. The red fields hold holidays and anniversaries of the time when the clock was made. The names are read from a photograph of 2015; for 113 days it does not show them, and those fields are left empty. Inside are the day of the week, the month, the day of the month and the Moon ball. In the model the plate stands at 10 July; the year below it changes on New Year’s Day.","Um die Tafel laufen die Nummern und Namen von 365 Tagen, den Tag zeigt ein fester Pfeil links. Die roten Felder gehören Feiertagen und Jahrestagen aus der Entstehungszeit der Uhr. Die Namen sind von einer Fotografie aus dem Jahr 2015 abgelesen, bei 113 Tagen zeigt sie keinen, diese Felder blieben leer. Innen stehen Wochentag, Monat, Monatstag und die Mondkugel. Im Modell steht die Tafel auf dem 10. Juli, die Jahreszahl darunter springt zu Neujahr um."]},figury:{...ot.stops.figury,t:["Nahoře vlevo kovají dva kováři, vpravo hrají klarinetista a trumpetista. Dole se na dvou točnách střídá dvanáct postav řemesel a povolání, uprostřed za kruhovou mříží stojí zlacený kohout.","At the top left two smiths are forging, on the right play a clarinettist and a trumpeter. Below, twelve figures of trades and professions take turns on two turntables; in the middle, behind a round grille, stands a gilt cock.","Oben links schmieden zwei Schmiede, rechts spielen ein Klarinettist und ein Trompeter. Unten wechseln sich auf zwei Drehscheiben zwölf Gestalten von Handwerken und Berufen ab, in der Mitte steht hinter einem runden Gitter der vergoldete Hahn."]},mozaika:{...ot.stops.mozaika,h:["Skleněná mozaika","The glass mosaic","Das Glasmosaik"],t:["Nahoře je hanácké honění krále, pod ním průvod královniček, dole po stranách kalendáře dělník a výzkumník. Na bocích a v klenbě je v medailonech dvanáct měsíců s pracemi roku. Obraz je složený z fotografií, dolní konce za mříží jsou doplněné.","At the top is the chase of the king, a Haná custom on horseback, below it a procession of girls called královničky, and at the bottom, on either side of the calendar, a worker and a researcher. Medallions on the sides and in the vault hold the twelve months with the work of the year. The picture is put together from photographs; the lower ends behind the railing are filled in.","Oben die Königsjagd zu Pferde, ein Brauch der Hanna, darunter ein Umzug der Mädchen, královničky genannt, unten zu beiden Seiten des Kalenders ein Arbeiter und ein Forscher. Medaillons an den Seiten und im Gewölbe zeigen die zwölf Monate mit den Arbeiten des Jahres. Das Bild ist aus Fotografien zusammengesetzt, die unteren Enden hinter dem Gitter sind ergänzt."]},namesti:{b:["Náměstí","Square","Platz"],h:["Náměstí v padesátých letech","The square in the fifties","Der Platz in den fünfziger Jahren"],view:[[4,7.5,0],[31,19],[0.24,-0.02,1]],t:["Všední den kolem let 1955 až 1958: lampa se dvěma rameny, na terase podloubí stožáry a vlajka, na jeho rohu tlampače, po východní straně tramvajové koleje. Každou z těch věcí ukazuje některý dobový snímek, barvy jsou většinou zvolené. Lidé, auta, kašna ani sloup v modelu nejsou.","An ordinary day around 1955 to 1958: a lamp with two arms, flag poles and a flag on the terrace of the arcade, loudspeakers on its corner, tram tracks along the east side. Each of these things is seen on a period photograph; most of the colours are chosen. People, cars, the fountain and the column are not in the model.","Ein Alltag um 1955 bis 1958: eine Lampe mit zwei Armen, auf der Terrasse der Lauben Masten und eine Fahne, an ihrer Ecke Lautsprecher, an der Ostseite Straßenbahngleise. Jedes dieser Dinge zeigt eine zeitgenössische Aufnahme, die Farben sind meist gewählt. Menschen, Autos, Brunnen und Säule fehlen im Modell."]},...yd}),sure:{...i_,...bd,f:["Obraz je složený z fotografií, zakrytá místa jsou doplněná.","The picture is put together from photographs; hidden places are filled in.","Das Bild ist aus Fotografien zusammengesetzt, verdeckte Stellen sind ergänzt."],k:["Nakreslené znovu podle fotografií.","Drawn anew after photographs.","Nach Fotografien neu gezeichnet."],g:["Tvar vytvořil generativní model z jediné fotografie.","A generative model made the shape from a single photograph.","Die Form erzeugte ein generatives Modell aus einer einzigen Fotografie."],m:["Z modelu radnice v letech 1863 až 1881, pro rok 1955 neověřené.","From the model of the town hall between 1863 and 1881, not verified for 1955.","Aus dem Modell des Rathauses zwischen 1863 und 1881, für 1955 nicht überprüft."],v:["Tvar podle fotografií z let 1955 až 1958 a pozdějších.","Shape after photographs of 1955 to 1958 and later.","Form nach Fotografien von 1955 bis 1958 und späteren."]},wide:new Set([...ot.wide,"pruceli","vychod","podloubi","kridlo","strecha55","chodnik","dlazba","omitkavez","koleje","draty","zed","podlahastroj"]),keys:[...xd,[/^Vez_severni_zed/,"omitkavez"],[/^Lampa/,"lampa"],[/^Draty/,"draty"],[/^Koleje/,"koleje"],[/^Stozary/,"stozary"],[/^Vlajka/,"vlajka"],[/^Tlampace/,"tlampace"],[/^(Truhlik|Kvetiny)/,"kvetiny"],[/^(Tabulka|Cedule|Papiry)/,"cedule"],[/^Tabule/,"tabule"],[/^Znacka_(O|terc)/,"znacka"],[/^Kos_/,"kos"],[/^Zeme_O|^(Rucka|Znacka)_zeme/,"zeme"],...["saturn","merkur","jupiter","mars","venuse"].map((e)=>[new RegExp(`^(Rucka|Hvezdice|Znacka)_${e}`),e]),[/^(Slunce|Paprsky_slunce)/,"slunce"],[/^(Deska|Lem|Rucka)_24/,"h24"],[/^Rucka_dne_v_tydnu/,"tyden"],[/^Rucka_dne_v_mesici/,"den"],[/^Rucka_mesice/,"mesic"],[/^Hvezdna_mapa/,"hvezdy"],[/^(Obzor|Drzak_obzoru)/,"obzor"],[/^(Prstenec_hvezdne|Pismeno)/,"strany"],[/^Sipka_hvezdne/,"sipkamapy"],[/^Lista_ciselniku_dny_v_tydnu/,"tyden"],[/^Lista_ciselniku_dny_v_mesici/,"den"],[/^Lista_ciselniku_mesice/,"mesic"],[/^Lista_ciselniku_luna/,"koule"],[/^(Lista_|Rimsicka_uprostred)/,"kalendar"],[/^Napis_autora/,"napis"],[/^Kovar_levy|^Podstavec_kovar_levy|^Velke_kladivo|^Topurko_velkeho/,"kovarlevy"],[/^Kovar_pravy|^Podstavec_kovar_pravy|^Kleste|^Male_kladivo|^Topurko_maleho/,"kovarpravy"],[/^(Kovadlina|Spalek|Podstavec_spalku)/,"kovadlina"],[/^(Podstavec_k|K)larinetista/,"klarinetista"],[/^(Podstavec_t|T)rubac/,"trubac"],[/pultu|^Noty/,"pult"],[/^Kolotoc_(naboj|ramena)|^Podstavec_(reznik|rolnice)/,"tocna"],...["tkadlena","reznik","bednar","matka","urednik","diskar","rolnice","kovar","zahradnik","hazenkarka","kopac","zednik"].map((e)=>[new RegExp(`^${e[0].toUpperCase()}${e.slice(1)}_D`),e]),[/^(Drevena_stena|Prkno_v_otvoru|Komora_(dolni|horni))/,"komora"],[/^(Komora_kohouta|Tma_za|Mriz_kohouta)/,"mrizkohouta"],[/^(Kohout|Drzak_kohouta)/,"kohout"],[/^Orlice_v_mrizi|^Mriz_zlaceny/,"orlice"],[/^(Mriz_|Zamek)/,"mriz"],[/^(Kamenny_sokl|Rimsa_soklu)/,"sokl"],[/^(Znak_Moravy|Ram_znaku)/,"ovalstit"],[/^(Hladky_pruh|Pole_pod|Deska_na_piliri)/,"portal"],[/^Podloubi/,"podloubi"],[/^(Chodnik|Obrubnik)/,"chodnik"],[/^(Dlazba|Namesti)/,"dlazba"],[/^Kridlo/,"kridlo"],[/^Vez_|^Rimsa_veze/,"dvirka"],[/^(Strecha|Sanktusnik|Zlab_ost)/,"strecha55"],[/^(Vychod|Vikyr_vychod)/,"vychod"],[/^(Pruceli|Celni_zed_O|Stit_O|Stit_vyklenek|Arkyr|Kordon|Hlavni_rimsa|Svody|Za_okny)/,"pruceli"],...ot.keys],help:{...Sd,...Object.fromEntries(Object.entries(s_).filter(([e])=>!["kovari","hudebnici","cary","pole","okno"].includes(e))),zeme:["o",["Ručka Země","Oběhne Slunce za rok, Země je modrá koule."],["Earth hand","It goes round the Sun in a year; the Earth is the blue ball."],["Erdzeiger","Er umläuft die Sonne in einem Jahr, die Erde ist die blaue Kugel."]],mars:gl("mars"),jupiter:gl("jupiter"),saturn:gl("saturn"),merkur:vl("merkur","Poznali jsme ji podle zlacené značky na fotografii z roku 2015, její tehdejší postavení ale výpočtu neodpovídá.","We identified it by its gilt sign in a photograph of 2015, but its position then does not agree with the computation.","Erkannt haben wir ihn am vergoldeten Zeichen auf einer Fotografie von 2015, seine damalige Stellung stimmt aber nicht mit der Berechnung überein."),venuse:vl("venuse","Zbyla jako poslední, její značku žádná fotografie neukazuje.","It was the last one left; no photograph shows its sign.","Er blieb als letzter übrig, sein Zeichen zeigt keine Fotografie."),slunce:["o",...ot.help.slunce.slice(1)],hvezdy:["k",["Hvězdná mapa","Otočné sklo se severním pólem uprostřed. Točí se podle hvězdného času, její natočení je dnešní výpočet. Co ji pohání, nevíme."],["Star map","A revolving glass with the north pole in the centre. It turns with sidereal time; its position is computed today. We do not know what drives it."],["Sternkarte","Ein drehbares Glas mit dem Nordpol in der Mitte. Es dreht sich nach der Sternzeit, seine Stellung ist heute berechnet. Was es antreibt, wissen wir nicht."]],obzor:["o",["Drát obzoru","Ohraničuje hvězdy, které mají být nad obzorem. Je větší, než by odpovídalo Olomouci."],["Wire of the horizon","It encloses the stars that should be above the horizon. It is larger than it should be for Olomouc."],["Draht des Horizonts","Er umschließt die Sterne, die über dem Horizont stehen sollen. Für Olmütz ist er zu groß."]],strany:["o",["Prstenec se světovými stranami","Písmena S, V, J a Z znamenají sever, východ, jih a západ. Na fotografiích z nich zbyly jen části."],["Ring with the points of the compass","The letters S, V, J and Z stand for north, east, south and west in Czech. Only parts of them are left in the photographs."],["Ring mit den Himmelsrichtungen","Die Buchstaben S, V, J und Z stehen tschechisch für Norden, Osten, Süden und Westen. Auf den Fotografien sind nur Teile davon erhalten."]],sipkamapy:["o",["Šipka u hvězdné mapy","Na každé fotografii je jinde. Její pohyb neznáme, proto stojí."],["Pointer at the star map","It is in a different place in every photograph. We do not know how it moves, so it stands still."],["Pfeil an der Sternkarte","Er steht auf jeder Fotografie anders. Seine Bewegung kennen wir nicht, daher steht er still."]],deska:["f",["Deska planetárního ciferníku","Uprostřed čtyři roční doby, na kraji dvanáct znamení zvěrokruhu. Proti kalendáři jsou posunutá o jedno pole."],["Plate of the planetary dial","The four seasons in the middle, the twelve signs of the zodiac at the rim. The signs are one field out of step with the calendar."],["Tafel des Planetenzifferblatts","In der Mitte die vier Jahreszeiten, am Rand die zwölf Tierkreiszeichen. Gegenüber dem Kalender sind sie um ein Feld verschoben."]],kalendar:["k",["Deska kalendáře","Kolem má čísla a jména 365 dnů, den ukazuje šipka vlevo. Prázdná pole jsou dny, jejichž jméno fotografie neukazuje. V modelu deska stojí."],["Calendar plate","Around it run the numbers and names of 365 days; the arrow on the left points to the day. Empty fields are days whose names the photograph does not show. In the model the plate stands still."],["Kalendertafel","Rundum stehen die Nummern und Namen von 365 Tagen, den Tag zeigt der Pfeil links. Leere Felder sind Tage, deren Namen die Fotografie nicht zeigt. Im Modell steht die Tafel still."]],sipka:["o",["Pevná šipka","Ukazuje na desce kalendáře den. V modelu míří na 10. července."],["Fixed arrow","It points to the day on the calendar plate. In the model it points to 10 July."],["Fester Pfeil","Er zeigt den Tag auf der Kalendertafel. Im Modell weist er auf den 10. Juli."]],tyden:["k",["Den v týdnu","Sedm dnů od pondělí do neděle. Ručka v modelu stojí na neděli."],["Day of the week","Seven days from Monday to Sunday. In the model the hand stands at Sunday."],["Wochentag","Sieben Tage von Montag bis Sonntag. Im Modell steht der Zeiger auf Sonntag."]],mesic:["k",["Měsíc v roce","Dvanáct měsíců s římskými číslicemi. Ručka v modelu stojí na červenci."],["Month","Twelve months with Roman numerals. In the model the hand stands at July."],["Monat","Zwölf Monate mit römischen Ziffern. Im Modell steht der Zeiger auf Juli."]],den:["k",["Den v měsíci","Čísla od 1 do 31. Ručka v modelu stojí na desítce."],["Day of the month","Numbers from 1 to 31. In the model the hand stands at the tenth."],["Monatstag","Zahlen von 1 bis 31. Im Modell steht der Zeiger auf der Zehn."]],rok:["o",["Letopočet","Číslice se přepnou o půlnoci na Nový rok. Vystouplé a patkové jsou podle fotografie z roku 2015, písmo je jen podobné."],["Year","The figures change at midnight on New Year’s Day. They are raised and have serifs as in a photograph of 2015; the typeface is only similar."],["Jahreszahl","Die Ziffern springen zu Neujahr um Mitternacht um. Erhaben und mit Serifen sind sie nach einer Fotografie von 2015, die Schrift ist nur ähnlich."]],napis:["k",["Nápis v mozaice","Karel Svolinský, Česká mosaika Praha 1953. Znění a místo jsou podle fotografie, jednotlivé kamínky jsou doplněné."],["Inscription in the mosaic","Karel Svolinský, Česká mosaika Praha 1953. The wording and the place follow a photograph; the single tesserae are filled in."],["Inschrift im Mosaik","Karel Svolinský, Česká mosaika Praha 1953. Wortlaut und Platz folgen einer Fotografie, die einzelnen Steinchen sind ergänzt."]],kovarlevy:Pt(["Kovář s velkým kladivem","Smith with a large hammer","Schmied mit großem Hammer"],"s",["Odbíjí čtvrti i celé hodiny. Kladivo je domodelované.","He strikes the quarters and the hours. The hammer is modelled by hand.","Er schlägt die Viertel und die vollen Stunden. Der Hammer ist von Hand modelliert."]),kovarpravy:Pt(["Kovář s kleštěmi","Smith with tongs","Schmied mit Zange"],"s",["Bije jen čtvrti. Kleště a kladívko jsou domodelované.","He strikes only the quarters. The tongs and the small hammer are modelled by hand.","Er schlägt nur die Viertel. Zange und kleiner Hammer sind von Hand modelliert."]),kovadlina:["o",["Kovadlina","Stojí na dřevěném špalku mezi oběma kováři."],["Anvil","It stands on a wooden block between the two smiths."],["Amboss","Er steht auf einem Holzklotz zwischen den beiden Schmieden."]],klarinetista:Pt(["Klarinetista","Clarinettist","Klarinettist"],"f",["V poledne zvedne nástroj, když hraje pastorále.","At noon he raises his instrument while the pastorale plays.","Mittags hebt er das Instrument, während die Pastorale spielt."]),trubac:Pt(["Trumpetista","Trumpeter","Trompeter"],"f",["V poledne zvedne nástroj, když hraje pastorále.","At noon he raises his instrument while the pastorale plays.","Mittags hebt er das Instrument, während die Pastorale spielt."]),pult:["o",["Notový pult","Stojí mezi klarinetistou a trumpetistou."],["Music stand","It stands between the clarinettist and the trumpeter."],["Notenpult","Es steht zwischen Klarinettist und Trompeter."]],tocna:ot.help.tocna,reznik:Pt(["Řezník","Butcher","Fleischer"],"f"),tkadlena:Pt(["Tkadlena","Weaver","Weberin"],"s"),diskar:Pt(["Diskař","Discus thrower","Diskuswerfer"],"f"),urednik:Pt(["Úředník","Clerk","Beamter"],"f"),matka:Pt(["Matka s dítětem","Mother with a child","Mutter mit Kind"],"s"),bednar:Pt(["Bednář","Cooper","Böttcher"],"b"),zahradnik:Pt(["Zahradník","Gardener","Gärtner"],"f"),hazenkarka:Pt(["Házenkářka","Handball player","Handballspielerin"],"s"),kopac:Pt(["Kopáč","Digger","Erdarbeiter"],"f"),zednik:Pt(["Zedník","Bricklayer","Maurer"],"u"),rolnice:Pt(["Selka","Farmer’s wife","Bäuerin"],"b"),kovar:Pt(["Kovář","Smith","Schmied"],"s"),kohout:["o",["Kohout","Polední hru ukončí zakokrháním a mávnutím křídel. Je vymodelovaný ručně podle fotografií, tloušťka těla a počet per jsou domněnka."],["The cock","It ends the noon play by crowing and flapping its wings. It is modelled by hand after photographs; the thickness of the body and the number of feathers are conjecture."],["Der Hahn","Er beendet das Mittagsspiel mit Krähen und Flügelschlag. Er ist nach Fotografien von Hand modelliert, die Dicke des Körpers und die Zahl der Federn sind eine Vermutung."]],mriz:["o",["Mříž před orlojem","Nízká kovaná mříž s brankou uprostřed."],["Railing before the clock","A low wrought-iron railing with a gate in the middle."],["Gitter vor der Uhr","Ein niedriges Schmiedegitter mit einer Pforte in der Mitte."]],orlice:["o",["Orlice v brance","Zlacená orlice v kruhu uprostřed mříže."],["Eagle in the gate","A gilt eagle in a circle in the middle of the railing."],["Adler in der Pforte","Ein vergoldeter Adler in einem Kreis in der Mitte des Gitters."]],stena:["f",["Mozaika na stěně","Nahoře honění krále, pod ním průvod královniček, dole dělník a výzkumník."],["Mosaic on the wall","At the top the chase of the king, below it the procession of the královničky, at the bottom a worker and a researcher."],["Mosaik an der Wand","Oben die Königsjagd, darunter der Umzug der královničky, unten ein Arbeiter und ein Forscher."]],boky:["f",["Mozaika na bocích a v klenbě","Dvanáct medailonů s měsíci roku a jejich pracemi."],["Mosaic on the sides and in the vault","Twelve medallions with the months of the year and their work."],["Mosaik an den Seiten und im Gewölbe","Zwölf Medaillons mit den Monaten und ihren Arbeiten."]],ovalstit:["f",["Moravská orlice","Znak v oválu štítu podle snímku z roku 2021."],["The Moravian eagle","The arms in the oval of the gable, after a photograph of 2021."],["Der mährische Adler","Das Wappen im Oval des Giebels nach einer Aufnahme von 2021."]],sokl:["o",["Kamenný sokl","Pás pod mozaikou."],["Stone foot","A strip below the mosaic."],["Steinsockel","Ein Streifen unter dem Mosaik."]],podloubi:["v",["Podloubí","Šest oblouků s terasou, otevřené roku 1947 na místě krámků. Výkladce za oblouky jsou domněnka."],["Arcade","Six arches with a terrace, opened in 1947 in place of the shops. The shop windows behind the arches are conjecture."],["Lauben","Sechs Bögen mit Terrasse, 1947 anstelle der Läden geöffnet. Die Schaufenster hinter den Bögen sind eine Vermutung."]],pruceli:["v",["Severní průčelí","Okna, štít s balkonem a pásy s vížkami jsou z přestavby z počátku 20. století."],["North front","The windows, the gable with its balcony and the strips with turrets date from a rebuilding at the start of the 20th century."],["Nordfront","Fenster, Giebel mit Balkon und die Streifen mit Türmchen stammen von einem Umbau zu Beginn des 20. Jahrhunderts."]],vychod:["v",["Východní strana radnice","Okna a vikýř u nároží jsou podle snímku z roku 1958, dál od nároží je jejich podoba domněnka."],["East side of the town hall","The windows and the dormer near the corner follow a photograph of 1958; farther from the corner their shape is conjecture."],["Ostseite des Rathauses","Fenster und Gaube nahe der Ecke folgen einer Aufnahme von 1958, weiter weg von der Ecke ist ihre Form eine Vermutung."]],kridlo:["v",["Levé křídlo radnice","V přízemí má dva obloukové výklady."],["Left wing of the town hall","It has two arched shop windows on the ground floor."],["Linker Rathausflügel","Im Erdgeschoss hat er zwei Bogenschaufenster."]],dvirka:["v",["Pata radniční věže","Nízká dvířka s kamenným ostěním a okénko s mříží."],["Foot of the town hall tower","A low door with a stone frame and a small barred window."],["Fuß des Rathausturms","Eine niedrige Tür mit Steinrahmen und ein vergittertes Fensterchen."]],strecha55:["v",["Střecha radnice","Nad středem průčelí je vyšší než po stranách."],["Roof of the town hall","It is higher over the middle of the front than at the sides."],["Dach des Rathauses","Über der Mitte der Front ist es höher als an den Seiten."]],chodnik:["v",["Chodník","Podlouhlé kamenné desky s nízkým obrubníkem, který neběží rovnoběžně s průčelím."],["Pavement","Long stone slabs with a low kerb that does not run parallel to the front."],["Gehweg","Längliche Steinplatten mit einem niedrigen Bordstein, der nicht parallel zur Front läuft."]],omitkavez:["v",["Omítka radniční věže","Skvrny a oprýskaná místa jsou přenesené z fotografie z roku 1958."],["Plaster of the town hall tower","The stains and the flaked patches are taken over from a photograph of 1958."],["Putz des Rathausturms","Flecken und abgeplatzte Stellen sind aus einer Fotografie von 1958 übernommen."]],lampa:["v",["Pouliční lampa","Sloup se dvěma rameny a zvonovými svítidly. Barva sloupu je zvolená."],["Street lamp","A post with two arms and bell-shaped lamps. The colour of the post is chosen."],["Straßenlampe","Ein Mast mit zwei Armen und glockenförmigen Leuchten. Die Farbe des Mastes ist gewählt."]],draty:["v",["Dráty mezi sloupy","Snímek ukazuje nejméně tři. Kde končily, nevíme."],["Wires between the posts","The photograph shows at least three. We do not know where they ended."],["Drähte zwischen den Masten","Die Aufnahme zeigt mindestens drei. Wo sie endeten, wissen wir nicht."]],koleje:["v",["Tramvajová trať","Dvě koleje po východní straně radnice podle snímku z roku 1958. Dál na náměstí je jejich průběh domněnka."],["Tram track","Two tracks along the east side of the town hall, after a photograph of 1958. Farther out on the square their course is conjecture."],["Straßenbahngleise","Zwei Gleise an der Ostseite des Rathauses nach einer Aufnahme von 1958. Weiter draußen auf dem Platz ist ihr Verlauf eine Vermutung."]],stozary:["v",["Stožár na vlajku","Na terase podloubí jich v den odhalení orloje stálo šest."],["Flag pole","Six of them stood on the terrace of the arcade on the day the clock was unveiled."],["Fahnenmast","Am Tag der Enthüllung der Uhr standen sechs davon auf der Terrasse der Lauben."]],vlajka:["v",["Vlajka","Československá vlajka na prvním stožáru je na snímku z roku 1958. Její záhyby jsou domodelované."],["Flag","The Czechoslovak flag on the first pole is on a photograph of 1958. Its folds are modelled freely."],["Fahne","Die tschechoslowakische Fahne am ersten Mast zeigt eine Aufnahme von 1958. Ihre Falten sind frei modelliert."]],tlampace:["v",["Tlampače","Dva na rohu podloubí, podle snímku z roku 1958."],["Loudspeakers","Two on the corner of the arcade, after a photograph of 1958."],["Lautsprecher","Zwei an der Ecke der Lauben, nach einer Aufnahme von 1958."]],kvetiny:["v",["Květiny v okně","Na snímku z roku 1958 jsou ve dvou oknech. Druh ani barvu neznáme."],["Flowers in the window","A photograph of 1958 shows them in two windows. Neither the kind nor the colour is known."],["Blumen im Fenster","Eine Aufnahme von 1958 zeigt sie in zwei Fenstern. Art und Farbe kennen wir nicht."]],cedule:["v",["Cedule na levém křídle","Text na dobovém snímku nejde přečíst, proto je prázdná."],["Sign on the left wing","Its text cannot be read on the period photograph, so it is left blank."],["Schild am linken Flügel","Der Text ist auf der zeitgenössischen Aufnahme nicht lesbar, deshalb bleibt es leer."]],tabule:["v",["Vývěsní tabule","Text na dobovém snímku nejde přečíst, poloha je přibližná."],["Notice board","Its text cannot be read on the period photograph; its place is approximate."],["Anschlagtafel","Der Text ist auf der zeitgenössischen Aufnahme nicht lesbar, der Standort ist ungefähr."]],znacka:["v",["Kulatá značka","Je na snímku z roku 1958, její význam neznáme."],["Round sign","It is on a photograph of 1958; its meaning is not known."],["Rundes Schild","Es ist auf einer Aufnahme von 1958 zu sehen, seine Bedeutung kennen wir nicht."]],kos:["v",["Odpadkový koš","Je na snímku z roku 1958."],["Litter bin","It is on a photograph of 1958."],["Abfallkorb","Er ist auf einer Aufnahme von 1958 zu sehen."]],dlazba:["v",["Dlažba náměstí","Velké kamenné kostky v řadách kolmých k obrubníku. Dál od radnice je vzor domněnka."],["Paving of the square","Large stone setts in rows at right angles to the kerb. Farther from the town hall the pattern is conjecture."],["Pflaster des Platzes","Große Steinwürfel in Reihen senkrecht zum Bordstein. Weiter weg vom Rathaus ist das Muster eine Vermutung."]]}};var{base:Cd,version:l_,pictures:h_}=window.MODEL,Se=(e)=>document.querySelector(e),$t=(e)=>[...document.querySelectorAll(e)],wl=(e,t,n)=>Math.min(n,Math.max(t,e)),be={1832:sd,1866:pd,1955:_l}[document.documentElement.dataset.model],Id={cs:0,en:1,de:2},bl={cs:"cs-CZ",en:"en-GB",de:"de-DE"},zd=Math.min(screen.width,screen.height)<700,Ht="cs",Ml=(e)=>Ht==="cs"?e.replace(/(^|[\s(„])([kosuvzaiKOSUVZAI]) /g,"$1$2 "):e,xt=(e)=>Ml(e[Id[Ht]]),On=(e,...t)=>xt(be.TX&&be.TX[e]||Zc[e]).replace(/\{(\d)\}/g,(n,i)=>t[i]),Md=(e,t=1)=>e.toFixed(t).replace(".",Ht==="en"?".":","),Dt=new el({antialias:!0,alpha:!0});Dt.setPixelRatio(Math.min(devicePixelRatio,zd?1.75:2));Dt.toneMapping=un;Se("#scena").prepend(Dt.domElement);var Nn=new Es,dt=new Ft(be.fov||22,1,0.1,200),gt=new il(dt,Dt.domElement);gt.enableDamping=!0;gt.dampingFactor=0.12;gt.minDistance=0.3;gt.maxPolarAngle=2.7;var c_=new Ds(Dt);Nn.add(new Dr(16777215,Math.PI));var Tl=be.time.low,Hs=be.time.high,Lt=be.time.start?be.time.start():be.time.own,bi=!matchMedia("(prefers-reduced-motion: reduce)").matches,xl=1,Pd=0,At=!0,Gs=!1,Et={},Jn=Object.keys(be.stops),mn=Jn[0],wn=be.stops[mn].scene||be.id,Ws="",d_=(e)=>(be.keys.find(([n])=>n.test(e))||[])[1]||e,Qn=Vc({ren:Dt,cam:dt,orb:gt,roots:[],tip:Se("#nazev"),wide:(e)=>be.wide.has(e),redraw:()=>At=!0,text:(e)=>{let t=be.help[e];return t&&[...t[1+Id[Ht]],t[0]&&xt(be.sure[t[0]])].filter(Boolean).map(Ml)}});$t(".ikona, #predchozi, #dalsi, #jazyk button, #pozor button").forEach(Qn.button);var Sl=new it,Td=(e,{at:t,axis:n},i)=>e.makeTranslation(t).multiply(Sl.makeRotationAxis(n,i*al)).multiply(Sl.makeTranslation(-t.x,-t.y,-t.z)),u_=new it;function kl(){let e=Et[wn];if(!e)return;let{turn:t={},shift:n={},hide:i}=be.pose(Lt,wn,Pd);for(let s in e.turn){let r=e.turn[s],a=at(t[s]||0,360),o=be.carried?.[s],l=o?at(t[o],360):0,h=n[s]||0,c=!i?.(s);if(r.visible!==c)r.visible=c,At=!0;if(r.userData.w===a&&r.userData.wb===l&&r.userData.s===h)continue;if(Object.assign(r.userData,{w:a,wb:l,s:h}),Td(r.matrix,r.userData,a),h)r.matrix.multiply(Sl.makeTranslation(...be.along[s].map((d)=>d*h)));if(o)r.matrix.premultiply(Td(u_,e.turn[o].userData,l));r.matrixWorldNeedsUpdate=!0,At=!0}}var f_=Qc({base:Cd+"obr/",mark:h_,small:zd,redraw:()=>At=!0}),yl=0;async function Dd(e,t=""){let n=e===wn&&Et[e];wn=e,Ws="";let i=++yl,s=Se("#nacitam");Qn.hide();for(let r in Et)Et[r].root.visible=n&&r===e;At=!0;for(let r of[e,t])if(r&&!Et[r]){s.hidden=!1,s.textContent=On("loading");let a;try{a=await ed(`${Cd}${r}.bin?v=${l_[r]}`,d_,f_,be.around?.[r])}catch(o){if(console.error(o),i===yl)s.textContent=On("failed");return}if(Et[r])continue;a.root.visible=!1,Nn.add(a.root),a.light=c_.fromEquirectangular(a.mirror).texture,a.mirror.dispose(),a.colours(Gs),Et[r]=a}if(i!==yl)return;s.hidden=!0,Ws=t,Nn.environment=Et[e].light;for(let r of[e,t])if(r)Et[r].root.visible=!0,Et[r].root.traverse((a)=>{if(a.userData.around)a.visible=r!==t});Qn.roots([Et[t||e].root]),kl(),At=!0}var Ld=new Mt(new di(2,2),new sn({vertexShader:"void main() { gl_Position = vec4(position.xy, .99999, 1.); }",fragmentShader:"void main() { gl_FragColor = vec4(vec3(.93, .92, .89) * .62, .62); }",transparent:!0,premultipliedAlpha:!0,depthWrite:!1,depthFunc:Hi,toneMapped:!1})),Ud=new Es;Ld.frustumCulled=!1;Ud.add(Ld);function p_(){let e=Et[wn],t=Ws&&Et[Ws];if(!t)return Dt.render(Nn,dt);t.root.visible=!1,Dt.render(Nn,dt),Dt.autoClear=!1,Dt.render(Ud,dt),Dt.clearDepth(),e.root.visible=!1,t.root.visible=!0,Nn.environment=t.light,t.front(0.6),Dt.render(Nn,dt),t.front(0),Dt.autoClear=!0,e.root.visible=!0,Nn.environment=e.light}var Vt=null,El=!0,Nd=(e)=>e.width<800?0:Math.min(Se("#nahore").getBoundingClientRect().right-e.left,0.45*e.width);function Fd(e,t){let n=be.stops[e],[i,[s,r],a]=n.view,o=Se("#scena").getBoundingClientRect(),l=Math.tan(dt.fov/2*al),h=(o.width-Nd(o))/o.height,c=new L(...i),d=new L(...a).normalize(),u=o.width<800?0.2:0,m=Math.max(r/(1-u),s/h)/(2*l)*1.05,y=be.side?.[n.scene||be.id]||{},v=y.mid||0,f=n.turn||y.turn||1/0;c.y+=m*l*u;let p=c.clone().addScaledVector(d,m);gt.minAzimuthAngle=v-f,gt.maxAzimuthAngle=v+f,gt.maxDistance=y.far||40;let k=t||matchMedia("(prefers-reduced-motion: reduce)").matches;if(Vt=k?null:{a:dt.position.clone(),b:p,ta:gt.target.clone(),tb:c,u:0},k)dt.position.copy(p),gt.target.copy(c),gt.update();At=!0}var Od=!1;function Al(){let e=be.stops[mn],t=Jn.indexOf(mn),n=Se("#zast-akce"),i=Se("#zastavky"),s=Se(`#zastavky [data-view=${mn}]`),r=Se("#pozor");if(Se("#zast-poradi").textContent=On("nth",t+1,Jn.length),Se("#zast-nazev").textContent=xt(e.h),Se("#zast-text").textContent=xt(e.t),Se("#zast-text").scrollTop=0,n.hidden=!e.act,e.act)n.textContent=On(e.act);r.hidden=Od===(e.notice||be.notice),r.querySelector("p").textContent=xt(e.notice||be.notice);for(let a of $t("#zastavky button"))a.setAttribute("aria-pressed",a.dataset.view===mn),a.textContent=xt(be.stops[a.dataset.view].b);Se("#predchozi").disabled=!t,Se("#dalsi").disabled=t===Jn.length-1,i.scrollTo({left:s.offsetLeft-(i.clientWidth-s.offsetWidth)/2})}function Rl(e,t){Qn.hide(),mn=e;let n=be.stops[e].scene||be.id,i=be.stops[e].through||"",s=n!==wn;if(s||i!==Ws)Dd(n,i);Al(),Fd(e,t||s),na(!0)}var ta=(e)=>Rl(Jn[wl(Jn.indexOf(mn)+e,0,Jn.length-1)]);for(let e of Jn){let t=document.createElement("button");t.dataset.view=e,t.onclick=()=>Rl(e),Se("#zastavky").append(t)}Se("#predchozi").onclick=()=>ta(-1);Se("#dalsi").onclick=()=>ta(1);Se("#pozor button").onclick=()=>{Od=be.stops[mn].notice||be.notice,Al()};var pn=(e)=>{bi=e,Se("#hrat").textContent=On(bi?"pause":"start")},Fn=(e)=>{xl=e;for(let t of $t("[data-speed]"))t.setAttribute("aria-pressed",+t.dataset.speed===e)};for(let e of be.speeds){let t=document.createElement("button");t.dataset.speed=e,t.onclick=()=>{Fn(e),pn(!0)},Se("#rychlost").append(t)}var $n=(e)=>{Lt=wl(e,Tl,Hs),kl(),na(!0)},Bd={aNow:()=>{$n(be.time.now()),Fn(1),pn(!0)},aHour:()=>{Fn(60),pn(!0)},aDay:()=>{Fn(1440),pn(!0)},aMoon:()=>{Fn(86400),pn(!0)},aMonth:()=>$n(Lt+30),...be.acts?.({go:$n,speeds:Fn,play:pn,get D(){return Lt}})};Se("#zast-akce").onclick=()=>Bd[be.stops[mn].act]?.();Se("#hrat").onclick=()=>pn(!bi);Se("#dnes").onclick=Bd.aNow;Se("#puvodni").onclick=()=>{$n(be.time.own),Fn(1)};$t("[data-add]").forEach((e)=>e.onclick=()=>$n(Lt+ +e.dataset.add));Se("#kdy").hidden=!!be.time.plain;Se("#datum").min=jr(Tl).toISOString().slice(0,10);Se("#datum").max=jr(Hs-1).toISOString().slice(0,10);Se("#datum").oninput=(e)=>{let[t,n,i]=e.target.value.split("-").map(Number),s=n&&i?an(t,n,i):NaN;if(s>=Math.floor(Tl)&&s<Hs)$n(s+at(Lt,1))};Se("#hodiny").oninput=(e)=>{let[t,n]=e.target.value.split(":").map(Number);if(n>=0)$n(Math.floor(Lt)+(t*60+n)/1440)};var kd=0;function na(e){let t=performance.now();if(!e&&t-kd<120)return;kd=t;let n=jr(Lt),i=Math.floor(at(Lt,1)*86400+0.001),s=(c)=>String(c).padStart(2,"0"),r=(c,d)=>{if(c.textContent!==d)c.textContent=d},a=(c)=>n.toLocaleDateString(bl[Ht],{...c,timeZone:"UTC"}),o=`${Math.floor(i/3600)}:${s(Math.floor(i/60)%60)}`;if(be.time.plain)r(Se("#cas"),be.time.plain(Lt,{nr:Md,say:xt}));else{if(r(Se("#h-datum"),a({weekday:"long",day:"numeric",month:"long",year:"numeric"})),r(Se("#cas"),`${o}:${s(i%60)}`),document.activeElement!==Se("#datum"))Se("#datum").value=n.toISOString().slice(0,10);if(document.activeElement!==Se("#hodiny"))Se("#hodiny").value=`${s(Math.floor(i/3600))}:${s(Math.floor(i/60)%60)}`}let l=be.shows(Lt,{say:xt,nr:Md,hm:o,day:a,scene:wn}),h=Se("#udaje");if(h.children.length!==2*l.length)h.replaceChildren(...l.flatMap(()=>[document.createElement("dt"),document.createElement("dd")]));l.forEach(([c,d],u)=>{r(h.children[2*u],Ml(c)),r(h.children[2*u+1],d)}),r(Se("#stav"),xt(be.caption?.(Lt)||be.stops[mn].status||be.status))}function ia(){document.documentElement.lang=Ht,document.title=xt(be.name)+" – "+On("over"),Se("#jmeno").textContent=xt(be.name);for(let e of $t("[data-t]"))e.textContent=On(e.dataset.t);for(let e of $t("[data-l]"))e.setAttribute("aria-label",On(e.dataset.l));for(let e of $t("[data-speed]"))e.textContent=+e.dataset.speed===86400?On("perday"):e.dataset.speed+"×";for(let[e,t]of[["zverejneni",be.about],["hyba",be.moves],["stoji",be.stands],["autor",be.credits],["puvodni",be.time.ownName],["vysvetleni",be.time.explain]])if(t)Se("#"+e).textContent=xt(t);if(be.photos){let e=Se("#fotky"),t=(n,i)=>{let s=document.createElement("a");return s.href=i,s.textContent=n,s.target="_blank",s.rel="noopener",s};e.hidden=!1,e.querySelector("b").textContent=xt(be.photos.head),e.querySelector("p").textContent=xt(be.photos.note),e.querySelector("ul").replaceChildren(...be.photos.list.map(([n,i,s,r])=>{let a=document.createElement("li");if(s)a.append(n+", ",r?t(xt(i),r):t(i,"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(i.replace(/ /g,"_"))),", ",t("CC "+s.replace("/"," ").toUpperCase(),`https://creativecommons.org/licenses/${s}/`));else a.textContent=n+", "+xt(i);return a}))}if(be.colours)Se("#podle").hidden=!1,Se("#barvy-nadpis").textContent=xt(be.colours.h),$t("#barvy button").forEach((e,t)=>{e.textContent=xt(be.colours.b[t]),e.setAttribute("aria-pressed",!!t===Gs)}),Se("#legenda").hidden=!Gs,Se("#legenda").replaceChildren(...be.colours.list.map(([e,t])=>{let n=document.createElement("li"),i=document.createElement("i");return i.style.background=e,n.append(i,xt(t)),n}));Se("#zpet").href="../"+(Ht==="cs"?"":Ht+"/")+"#v"+be.id;for(let e of $t("#jazyk button"))e.setAttribute("aria-pressed",e.lang===Ht);pn(bi),Al(),na(!0)}$t("#barvy button").forEach((e,t)=>e.onclick=()=>{Gs=!!t;for(let n in Et)Et[n].colours(Gs);At=!0,ia()});var ss=Se("#panel-btn"),Ed=$t("[data-tab]"),Hd=matchMedia("(max-width: 800px)"),Gd=()=>{if(Hd.matches)Se("#prohlidka").prepend(Se("#pozor"));else Se("#nahore").append(Se("#pozor"))};Gd();Hd.addEventListener("change",Gd);ss.onclick=()=>{let e=document.body.classList.toggle("bez-panelu");ss.setAttribute("aria-expanded",!e)};Se("#lab-zavrit").onclick=()=>{ss.click(),ss.focus()};Ed.forEach((e)=>e.onclick=()=>{for(let t of Ed)t.setAttribute("aria-selected",t===e);for(let t of $t("[data-panel]"))t.hidden=t.dataset.panel!==e.dataset.tab});Se("#vzhled").onclick=()=>{let e=document.documentElement.dataset.vzhled==="tmavy"?"svetly":"tmavy";document.documentElement.dataset.vzhled=e;try{localStorage.vzhled=e}catch{}};Se("#cela").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();Se("#napoveda-btn").onclick=()=>Se("#napoveda").showModal();addEventListener("keydown",(e)=>{if(e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)||Se("#napoveda").open)return;let t=e.key.toLowerCase();if(e.code==="Space"&&document.activeElement.tagName!=="BUTTON")pn(!bi);else if(e.key==="ArrowRight")ta(1);else if(e.key==="ArrowLeft")ta(-1);else if(t==="o")ss.click();else if(t==="f")Se("#cela").click();else return;e.preventDefault()});var Wd=()=>{let e=location.hash.slice(1);try{if(!bl[e])e=localStorage.jazyk}catch{}return bl[e]?e:"cs"};$t("#jazyk button").forEach((e)=>e.onclick=()=>{Qn.hide(),Ht=e.lang,ia(),history.replaceState(null,"",Ht==="cs"?location.pathname+location.search:"#"+Ht);try{localStorage.jazyk=Ht}catch{}});addEventListener("hashchange",()=>{Qn.hide(),Ht=Wd(),ia()});function Vd(){let e=Se("#scena").getBoundingClientRect();if(!e.width||!e.height)return;Dt.setSize(e.width,e.height),dt.aspect=e.width/e.height;let t=Nd(e);if(t)dt.setViewOffset(e.width,e.height,-t/2,0,e.width,e.height);else dt.clearViewOffset();if(dt.updateProjectionMatrix(),El)Fd(mn,!0);At=!0}if(innerWidth<1100)ss.click();Ht=Wd();Fn(be.speed||1);ia();new ResizeObserver(Vd).observe(Se("#scena"));Vd();gt.addEventListener("start",()=>{El=!1,Vt=null});Dd(wn);var Ad=performance.now(),ea=new Pn,Rd=new L;Dt.setAnimationLoop((e)=>{let t=Math.min(1,(e-Ad)/1000),n=be.side?.[wn]||{};if(Ad=e,bi){if(Lt+=t*xl/86400,Pd+=t*(xl>1?6:1),Lt>Hs)Lt=Hs,pn(!1);kl()}if(Vt){El=!1,Qn.hide(),Vt.u=Math.min(1,Vt.u+t/0.7);let i=Vt.u*Vt.u*(3-2*Vt.u);if(dt.position.lerpVectors(Vt.a,Vt.b,i),gt.target.lerpVectors(Vt.ta,Vt.tb,i),Vt.u===1)Vt=null;At=!0}else if(n.box){if(ea.min.set(...n.box[0]),ea.max.set(...n.box[1]),!ea.containsPoint(gt.target))Rd.copy(gt.target),ea.clampPoint(gt.target,gt.target),dt.position.add(gt.target).sub(Rd),At=!0}if(gt.update())At=!0;if(n.ground!==void 0&&dt.position.y<n.ground)dt.position.y=n.ground,At=!0;{let i=wl(dt.position.distanceTo(gt.target)*0.05,0.03,1);if(Math.abs(i-dt.near)>0.1*dt.near)dt.near=i,dt.updateProjectionMatrix(),At=!0}if(At&&Et[wn])p_(),At=!1;if(bi)na()});window.__model={C:be,help:Qn,M:Et,ren:Dt,cam:dt,orb:gt,sc:Nn,view:Rl,go:$n,play:pn,speeds:Fn,get D(){return Lt},draw:()=>{At=!0}};
