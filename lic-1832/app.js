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
var dh="180",Kn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Jn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},uh=0,Na=1,fh=2;var Fa=1,ph=2,Mn=3,$n=0,tn=1,Pt=2,Qn=0,gs=1,Oa=2,Ba=3,Ha=4,ur=5,Vi=100,mh=101,gh=102,vh=103,_h=104,yh=200,fr=201,bh=202,xh=203,Sh=204,pr=205,wh=206,Mh=207,Th=208,Eh=209,Ah=210,kh=211,Rh=212,Ch=213,Ih=214,mr=0,gr=1,vr=2,vs=3,_r=4,yr=5,Wi=6,br=7,Ph=0,Dh=1,zh=2,vn=0,Lh=1,Uh=2,Nh=3,Fh=4,Oh=5,Bh=6,Hh=7;var ji=301,ci=302,Xi=303,xr=304,_s=306,Zi=1000,Gh=1001,Vh=1002,qi=1003,Wh=1004;var ys=1005;var Tn=1006,Sr=1007;var Yi=1008;var ei=1009,jh=1010,Xh=1011,bs=1012,Ga=1013,Ki=1014,En=1015,xs=1016,Va=1017,Wa=1018,Ji=1020,Zh=35902,qh=35899,Yh=1021,Kh=1022,nn=1023,wr=1026,Ss=1027,Jh=1028,ja=1029,$h=1030,Xa=1031;var Za=1033,Mr=33776,Tr=33777,Er=33778,Ar=33779,qa=35840,Ya=35841,Ka=35842,Ja=35843,$a=36196,Qa=37492,eo=37496,to=37808,no=37809,io=37810,so=37811,ro=37812,ao=37813,oo=37814,lo=37815,ho=37816,co=37817,uo=37818,fo=37819,po=37820,mo=37821,go=36492,vo=36494,_o=36495,yo=36283,bo=36284,xo=36285,So=36286;var Qh=3201;var ec=0,tc=1,di="",ws="srgb",Ms="srgb-linear",wo="linear",dt="srgb";var nc=512,ic=513,sc=514,Mo=515,rc=516,ac=517,oc=518,lc=519;var To="300 es",Eo=2000;class Nn{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jl=1234567,ps=Math.PI/180,Bi=180/Math.PI;function $i(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ct[e&255]+Ct[e>>8&255]+Ct[e>>16&255]+Ct[e>>24&255]+"-"+Ct[t&255]+Ct[t>>8&255]+"-"+Ct[t>>16&15|64]+Ct[t>>24&255]+"-"+Ct[n&63|128]+Ct[n>>8&255]+"-"+Ct[n>>16&255]+Ct[n>>24&255]+Ct[i&255]+Ct[i>>8&255]+Ct[i>>16&255]+Ct[i>>24&255]).toLowerCase()}function Ze(e,t,n){return Math.max(t,Math.min(n,e))}function Ao(e,t){return(e%t+t)%t}function Zd(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function qd(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function ms(e,t,n){return(1-n)*e+n*t}function Yd(e,t,n,i){return ms(e,t,1-Math.exp(-n*i))}function Kd(e,t=1){return t-Math.abs(Ao(e,t*2)-t)}function Jd(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function $d(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function Qd(e,t){return e+Math.floor(Math.random()*(t-e+1))}function eu(e,t){return e+Math.random()*(t-e)}function tu(e){return e*(0.5-Math.random())}function nu(e){if(e!==void 0)jl=e;let t=jl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function iu(e){return e*ps}function su(e){return e*Bi}function ru(e){return(e&e-1)===0&&e!==0}function au(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function ou(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function lu(e,t,n,i,s){let{cos:r,sin:o}=Math,a=r(n/2),l=o(n/2),h=r((t+i)/2),c=o((t+i)/2),d=r((t-i)/2),u=o((t-i)/2),m=r((i-t)/2),y=o((i-t)/2);switch(s){case"XYX":e.set(a*c,l*d,l*u,a*h);break;case"YZY":e.set(l*u,a*c,l*d,a*h);break;case"ZXZ":e.set(l*d,l*u,a*c,a*h);break;case"XZX":e.set(a*c,l*y,l*m,a*h);break;case"YXY":e.set(l*m,a*c,l*y,a*h);break;case"ZYZ":e.set(l*y,l*m,a*c,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fi(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error("Invalid component type.")}}function Ft(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error("Invalid component type.")}}var ko={DEG2RAD:ps,RAD2DEG:Bi,generateUUID:$i,clamp:Ze,euclideanModulo:Ao,mapLinear:Zd,inverseLerp:qd,lerp:ms,damp:Yd,pingpong:Kd,smoothstep:Jd,smootherstep:$d,randInt:Qd,randFloat:eu,randFloatSpread:tu,seededRandom:nu,degToRad:iu,radToDeg:su,isPowerOfTwo:ru,ceilPowerOfTwo:au,floorPowerOfTwo:ou,setQuaternionFromProperEuler:lu,normalize:Ft,denormalize:Fi};class Ge{constructor(e=0,t=0){Ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _n{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,o){let a=n[i+0],l=n[i+1],h=n[i+2],c=n[i+3],d=s[r+0],u=s[r+1],m=s[r+2],y=s[r+3];if(o===0){e[t+0]=a,e[t+1]=l,e[t+2]=h,e[t+3]=c;return}if(o===1){e[t+0]=d,e[t+1]=u,e[t+2]=m,e[t+3]=y;return}if(c!==y||a!==d||l!==u||h!==m){let _=1-o,p=a*d+l*u+h*m+c*y,f=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){let T=Math.sqrt(E),P=Math.atan2(T,p*f);_=Math.sin(_*P)/T,o=Math.sin(o*P)/T}let b=o*f;if(a=a*_+d*b,l=l*_+u*b,h=h*_+m*b,c=c*_+y*b,_===1-o){let T=1/Math.sqrt(a*a+l*l+h*h+c*c);a*=T,l*=T,h*=T,c*=T}}e[t]=a,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,i,s,r){let o=n[i],a=n[i+1],l=n[i+2],h=n[i+3],c=s[r],d=s[r+1],u=s[r+2],m=s[r+3];return e[t]=o*m+h*c+a*u-l*d,e[t+1]=a*m+h*d+l*c-o*u,e[t+2]=l*m+h*u+o*d-a*c,e[t+3]=h*m-o*c-a*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:o,sin:a}=Math,l=o(n/2),h=o(i/2),c=o(s/2),d=a(n/2),u=a(i/2),m=a(s/2);switch(r){case"XYZ":this._x=d*h*c+l*u*m,this._y=l*u*c-d*h*m,this._z=l*h*m+d*u*c,this._w=l*h*c-d*u*m;break;case"YXZ":this._x=d*h*c+l*u*m,this._y=l*u*c-d*h*m,this._z=l*h*m-d*u*c,this._w=l*h*c+d*u*m;break;case"ZXY":this._x=d*h*c-l*u*m,this._y=l*u*c+d*h*m,this._z=l*h*m+d*u*c,this._w=l*h*c-d*u*m;break;case"ZYX":this._x=d*h*c-l*u*m,this._y=l*u*c+d*h*m,this._z=l*h*m-d*u*c,this._w=l*h*c+d*u*m;break;case"YZX":this._x=d*h*c+l*u*m,this._y=l*u*c+d*h*m,this._z=l*h*m-d*u*c,this._w=l*h*c-d*u*m;break;case"XZY":this._x=d*h*c-l*u*m,this._y=l*u*c-d*h*m,this._z=l*h*m+d*u*c,this._w=l*h*c+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],h=t[6],c=t[10],d=n+o+c;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(h-a)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>o&&n>c){let u=2*Math.sqrt(1+n-o-c);this._w=(h-a)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(o>c){let u=2*Math.sqrt(1+o-n-c);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(a+h)/u}else{let u=2*Math.sqrt(1+c-n-o);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(a+h)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:o,_y:a,_z:l,_w:h}=t;return this._x=n*h+r*o+i*l-s*a,this._y=i*h+r*a+s*o-n*l,this._z=s*h+r*l+n*a-i*o,this._w=r*h-n*o-i*a-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,r=this._w,o=r*e._w+n*e._x+i*e._y+s*e._z;if(o<0)this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o;else this.copy(e);if(o>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let a=1-o*o;if(a<=Number.EPSILON){let u=1-t;return this._w=u*r+t*this._w,this._x=u*n+t*this._x,this._y=u*i+t*this._y,this._z=u*s+t*this._z,this.normalize(),this}let l=Math.sqrt(a),h=Math.atan2(l,o),c=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=r*c+this._w*d,this._x=n*c+this._x*d,this._y=i*c+this._y*d,this._z=s*c+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:o,w:a}=e,l=2*(r*i-o*n),h=2*(o*t-s*i),c=2*(s*n-r*t);return this.x=t+a*l+r*c-o*h,this.y=n+a*h+o*l-s*c,this.z=i+a*c+s*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:o,z:a}=t;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ma.copy(this).projectOnVector(e),this.sub(ma)}reflect(e){return this.sub(ma.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var ma=new D,Xl=new _n;class Ve{constructor(e,t,n,i,s,r,o,a,l){if(Ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,a,l)}set(e,t,n,i,s,r,o,a,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=a,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[3],a=n[6],l=n[1],h=n[4],c=n[7],d=n[2],u=n[5],m=n[8],y=i[0],_=i[3],p=i[6],f=i[1],E=i[4],b=i[7],T=i[2],P=i[5],k=i[8];return s[0]=r*y+o*f+a*T,s[3]=r*_+o*E+a*P,s[6]=r*p+o*b+a*k,s[1]=l*y+h*f+c*T,s[4]=l*_+h*E+c*P,s[7]=l*p+h*b+c*k,s[2]=d*y+u*f+m*T,s[5]=d*_+u*E+m*P,s[8]=d*p+u*b+m*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],h=e[8];return t*r*h-t*o*l-n*s*h+n*o*a+i*s*l-i*r*a}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],h=e[8],c=h*r-o*l,d=o*a-h*s,u=l*s-r*a,m=t*c+n*d+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=c*y,e[1]=(i*l-h*n)*y,e[2]=(o*n-i*r)*y,e[3]=d*y,e[4]=(h*t-i*a)*y,e[5]=(i*s-o*t)*y,e[6]=u*y,e[7]=(n*a-l*t)*y,e[8]=(r*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*r+l*o)+r+e,-i*l,i*a,-i*(-l*r+a*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ga.makeScale(e,t)),this}rotate(e){return this.premultiply(ga.makeRotation(-e)),this}translate(e,t){return this.premultiply(ga.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var ga=new Ve;function Ro(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Hi(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function hc(){let e=Hi("canvas");return e.style.display="block",e}var Zl={};function Gi(e){if(e in Zl)return;Zl[e]=!0,console.warn(e)}function cc(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var ql=new Ve().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Yl=new Ve().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function hu(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,o){if(this.enabled===!1||r===o||!r||!o)return s;if(this.spaces[r].transfer==="srgb")s.r=Ln(s.r),s.g=Ln(s.g),s.b=Ln(s.b);if(this.spaces[r].primaries!==this.spaces[o].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ);if(this.spaces[o].transfer==="srgb")s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Gi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Gi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,r)}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:ql,fromXYZ:Yl,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:ql,fromXYZ:Yl,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var Ke=hu();function Ln(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Oi(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Ti;class Co{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Ti===void 0)Ti=Hi("canvas");Ti.width=e.width,Ti.height=e.height;let i=Ti.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Ti}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Hi("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Ln(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Ln(t[n]/255)*255);else t[n]=Ln(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var cu=0;class Ts{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=$i(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(t instanceof VideoFrame)e.set(t.displayHeight,t.displayWidth,0);else if(t!==null)e.set(t.width,t.height,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)if(i[r].isDataTexture)s.push(va(i[r].image));else s.push(va(i[r]))}else s=va(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function va(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return Co.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var du=0,_a=new D;class kt extends Nn{constructor(e=kt.DEFAULT_IMAGE,t=kt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,o=1023,a=1009,l=kt.DEFAULT_ANISOTROPY,h=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=$i(),this.name="",this.source=new Ts(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(_a).x}get height(){return this.source.getSize(_a).y}get depth(){return this.source.getSize(_a).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=300;kt.DEFAULT_ANISOTROPY=1;class _t{constructor(e=0,t=0,n=0,i=1){_t.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);if(t<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/t,this.y=e.y/t,this.z=e.z/t;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,o=0.1,a=e.elements,l=a[0],h=a[4],c=a[8],d=a[1],u=a[5],m=a[9],y=a[2],_=a[6],p=a[10];if(Math.abs(h-d)<0.01&&Math.abs(c-y)<0.01&&Math.abs(m-_)<0.01){if(Math.abs(h+d)<0.1&&Math.abs(c+y)<0.1&&Math.abs(m+_)<0.1&&Math.abs(l+u+p-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,b=(u+1)/2,T=(p+1)/2,P=(h+d)/4,k=(c+y)/4,I=(m+_)/4;if(E>b&&E>T)if(E<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(E),i=P/n,s=k/n;else if(b>T)if(b<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(b),n=P/i,s=I/i;else if(T<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(T),n=k/s,i=I/s;return this.set(n,i,s,t),this}let f=Math.sqrt((_-m)*(_-m)+(c-y)*(c-y)+(d-h)*(d-h));if(Math.abs(f)<0.001)f=1;return this.x=(_-m)/f,this.y=(c-y)/f,this.z=(d-h)/f,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Io extends Nn{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new kt(i);this.textures=[];let r=n.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(e!==null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ts(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null)this.depthTexture=e.depthTexture.clone();return this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fn extends Io{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class kr extends kt{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Es extends kt{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class An{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=un.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++){if(e.isMesh===!0)e.getVertexPosition(r,un);else un.fromBufferAttribute(s,r);un.applyMatrix4(e.matrixWorld),this.expandByPoint(un)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Zs.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Zs.copy(n.boundingBox)}Zs.applyMatrix4(e.matrixWorld),this.union(Zs)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,un),un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cs),qs.subVectors(this.max,cs),Ei.subVectors(e.a,cs),Ai.subVectors(e.b,cs),ki.subVectors(e.c,cs),Wn.subVectors(Ai,Ei),jn.subVectors(ki,Ai),ai.subVectors(Ei,ki);let t=[0,-Wn.z,Wn.y,0,-jn.z,jn.y,0,-ai.z,ai.y,Wn.z,0,-Wn.x,jn.z,0,-jn.x,ai.z,0,-ai.x,-Wn.y,Wn.x,0,-jn.y,jn.x,0,-ai.y,ai.x,0];if(!ya(t,Ei,Ai,ki,qs))return!1;if(t=[1,0,0,0,1,0,0,0,1],!ya(t,Ei,Ai,ki,qs))return!1;return Ys.crossVectors(Wn,jn),t=[Ys.x,Ys.y,Ys.z],ya(t,Ei,Ai,ki,qs)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,un).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(un).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cn),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Cn=[new D,new D,new D,new D,new D,new D,new D,new D],un=new D,Zs=new An,Ei=new D,Ai=new D,ki=new D,Wn=new D,jn=new D,ai=new D,cs=new D,qs=new D,Ys=new D,oi=new D;function ya(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){oi.fromArray(e,r);let a=s.x*Math.abs(oi.x)+s.y*Math.abs(oi.y)+s.z*Math.abs(oi.z),l=t.dot(oi),h=n.dot(oi),c=i.dot(oi);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var uu=new An,ds=new D,ba=new D;class As{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else uu.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ds.subVectors(e,this.center);let t=ds.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(ds,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else ba.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ds.copy(e.center).add(ba)),this.expandByPoint(ds.copy(e.center).sub(ba));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var In=new D,xa=new D,Ks=new D,Xn=new D,Sa=new D,Js=new D,wa=new D;class Qi{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=In.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){xa.copy(e).add(t).multiplyScalar(0.5),Ks.copy(t).sub(e).normalize(),Xn.copy(this.origin).sub(xa);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(Ks),o=Xn.dot(this.direction),a=-Xn.dot(Ks),l=Xn.lengthSq(),h=Math.abs(1-r*r),c,d,u,m;if(h>0)if(c=r*a-o,d=r*o-a,m=s*h,c>=0)if(d>=-m)if(d<=m){let y=1/h;c*=y,d*=y,u=c*(c+r*d+2*o)+d*(r*c+d+2*a)+l}else d=s,c=Math.max(0,-(r*d+o)),u=-c*c+d*(d+2*a)+l;else d=-s,c=Math.max(0,-(r*d+o)),u=-c*c+d*(d+2*a)+l;else if(d<=-m)c=Math.max(0,-(-r*s+o)),d=c>0?-s:Math.min(Math.max(-s,-a),s),u=-c*c+d*(d+2*a)+l;else if(d<=m)c=0,d=Math.min(Math.max(-s,-a),s),u=d*(d+2*a)+l;else c=Math.max(0,-(r*s+o)),d=c>0?s:Math.min(Math.max(-s,-a),s),u=-c*c+d*(d+2*a)+l;else d=r>0?-s:s,c=Math.max(0,-(r*d+o)),u=-c*c+d*(d+2*a)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,c);if(i)i.copy(xa).addScaledVector(Ks,d);return u}intersectSphere(e,t){In.subVectors(e.center,this.origin);let n=In.dot(this.direction),i=In.dot(In)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,a=n+r;if(a<0)return null;if(o<0)return this.at(a,t);return this.at(o,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,o,a,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,d=this.origin;if(l>=0)n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l;else n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l;if(h>=0)s=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h;else s=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(c>=0)o=(e.min.z-d.z)*c,a=(e.max.z-d.z)*c;else o=(e.max.z-d.z)*c,a=(e.min.z-d.z)*c;if(n>a||o>i)return null;if(o>n||n!==n)n=o;if(a<i||i!==i)i=a;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,n,i,s){Sa.subVectors(t,e),Js.subVectors(n,e),wa.crossVectors(Sa,Js);let r=this.direction.dot(wa),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Xn.subVectors(this.origin,e);let a=o*this.direction.dot(Js.crossVectors(Xn,Js));if(a<0)return null;let l=o*this.direction.dot(Sa.cross(Xn));if(l<0)return null;if(a+l>r)return null;let h=-o*Xn.dot(wa);if(h<0)return null;return this.at(h/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ct{constructor(e,t,n,i,s,r,o,a,l,h,c,d,u,m,y,_){if(ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,a,l,h,c,d,u,m,y,_)}set(e,t,n,i,s,r,o,a,l,h,c,d,u,m,y,_){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=o,p[13]=a,p[2]=l,p[6]=h,p[10]=c,p[14]=d,p[3]=u,p[7]=m,p[11]=y,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ct().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ri.setFromMatrixColumn(e,0).length(),s=1/Ri.setFromMatrixColumn(e,1).length(),r=1/Ri.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),l=Math.sin(i),h=Math.cos(s),c=Math.sin(s);if(e.order==="XYZ"){let d=r*h,u=r*c,m=o*h,y=o*c;t[0]=a*h,t[4]=-a*c,t[8]=l,t[1]=u+m*l,t[5]=d-y*l,t[9]=-o*a,t[2]=y-d*l,t[6]=m+u*l,t[10]=r*a}else if(e.order==="YXZ"){let d=a*h,u=a*c,m=l*h,y=l*c;t[0]=d+y*o,t[4]=m*o-u,t[8]=r*l,t[1]=r*c,t[5]=r*h,t[9]=-o,t[2]=u*o-m,t[6]=y+d*o,t[10]=r*a}else if(e.order==="ZXY"){let d=a*h,u=a*c,m=l*h,y=l*c;t[0]=d-y*o,t[4]=-r*c,t[8]=m+u*o,t[1]=u+m*o,t[5]=r*h,t[9]=y-d*o,t[2]=-r*l,t[6]=o,t[10]=r*a}else if(e.order==="ZYX"){let d=r*h,u=r*c,m=o*h,y=o*c;t[0]=a*h,t[4]=m*l-u,t[8]=d*l+y,t[1]=a*c,t[5]=y*l+d,t[9]=u*l-m,t[2]=-l,t[6]=o*a,t[10]=r*a}else if(e.order==="YZX"){let d=r*a,u=r*l,m=o*a,y=o*l;t[0]=a*h,t[4]=y-d*c,t[8]=m*c+u,t[1]=c,t[5]=r*h,t[9]=-o*h,t[2]=-l*h,t[6]=u*c+m,t[10]=d-y*c}else if(e.order==="XZY"){let d=r*a,u=r*l,m=o*a,y=o*l;t[0]=a*h,t[4]=-c,t[8]=l*h,t[1]=d*c+y,t[5]=r*h,t[9]=u*c-m,t[2]=m*c-u,t[6]=o*h,t[10]=y*c+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fu,e,pu)}lookAt(e,t,n){let i=this.elements;if(Qt.subVectors(e,t),Qt.lengthSq()===0)Qt.z=1;if(Qt.normalize(),Zn.crossVectors(n,Qt),Zn.lengthSq()===0){if(Math.abs(n.z)===1)Qt.x+=0.0001;else Qt.z+=0.0001;Qt.normalize(),Zn.crossVectors(n,Qt)}return Zn.normalize(),$s.crossVectors(Qt,Zn),i[0]=Zn.x,i[4]=$s.x,i[8]=Qt.x,i[1]=Zn.y,i[5]=$s.y,i[9]=Qt.y,i[2]=Zn.z,i[6]=$s.z,i[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[4],a=n[8],l=n[12],h=n[1],c=n[5],d=n[9],u=n[13],m=n[2],y=n[6],_=n[10],p=n[14],f=n[3],E=n[7],b=n[11],T=n[15],P=i[0],k=i[4],I=i[8],O=i[12],S=i[1],x=i[5],R=i[9],B=i[13],V=i[2],N=i[6],Y=i[10],W=i[14],te=i[3],A=i[7],q=i[11],X=i[15];return s[0]=r*P+o*S+a*V+l*te,s[4]=r*k+o*x+a*N+l*A,s[8]=r*I+o*R+a*Y+l*q,s[12]=r*O+o*B+a*W+l*X,s[1]=h*P+c*S+d*V+u*te,s[5]=h*k+c*x+d*N+u*A,s[9]=h*I+c*R+d*Y+u*q,s[13]=h*O+c*B+d*W+u*X,s[2]=m*P+y*S+_*V+p*te,s[6]=m*k+y*x+_*N+p*A,s[10]=m*I+y*R+_*Y+p*q,s[14]=m*O+y*B+_*W+p*X,s[3]=f*P+E*S+b*V+T*te,s[7]=f*k+E*x+b*N+T*A,s[11]=f*I+E*R+b*Y+T*q,s[15]=f*O+E*B+b*W+T*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],a=e[9],l=e[13],h=e[2],c=e[6],d=e[10],u=e[14],m=e[3],y=e[7],_=e[11],p=e[15];return m*(+s*a*c-i*l*c-s*o*d+n*l*d+i*o*u-n*a*u)+y*(+t*a*u-t*l*d+s*r*d-i*r*u+i*l*h-s*a*h)+_*(+t*l*c-t*o*u-s*r*c+n*r*u+s*o*h-n*l*h)+p*(-i*o*h-t*a*c+t*o*d+i*r*c-n*r*d+n*a*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],h=e[8],c=e[9],d=e[10],u=e[11],m=e[12],y=e[13],_=e[14],p=e[15],f=c*_*l-y*d*l+y*a*u-o*_*u-c*a*p+o*d*p,E=m*d*l-h*_*l-m*a*u+r*_*u+h*a*p-r*d*p,b=h*y*l-m*c*l+m*o*u-r*y*u-h*o*p+r*c*p,T=m*c*a-h*y*a-m*o*d+r*y*d+h*o*_-r*c*_,P=t*f+n*E+i*b+s*T;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/P;return e[0]=f*k,e[1]=(y*d*s-c*_*s-y*i*u+n*_*u+c*i*p-n*d*p)*k,e[2]=(o*_*s-y*a*s+y*i*l-n*_*l-o*i*p+n*a*p)*k,e[3]=(c*a*s-o*d*s-c*i*l+n*d*l+o*i*u-n*a*u)*k,e[4]=E*k,e[5]=(h*_*s-m*d*s+m*i*u-t*_*u-h*i*p+t*d*p)*k,e[6]=(m*a*s-r*_*s-m*i*l+t*_*l+r*i*p-t*a*p)*k,e[7]=(r*d*s-h*a*s+h*i*l-t*d*l-r*i*u+t*a*u)*k,e[8]=b*k,e[9]=(m*c*s-h*y*s-m*n*u+t*y*u+h*n*p-t*c*p)*k,e[10]=(r*y*s-m*o*s+m*n*l-t*y*l-r*n*p+t*o*p)*k,e[11]=(h*o*s-r*c*s-h*n*l+t*c*l+r*n*u-t*o*u)*k,e[12]=T*k,e[13]=(h*y*i-m*c*i+m*n*d-t*y*d-h*n*_+t*c*_)*k,e[14]=(m*o*i-r*y*i-m*n*a+t*y*a+r*n*_-t*o*_)*k,e[15]=(r*c*i-h*o*i+h*n*a-t*c*a-r*n*d+t*o*d)*k,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:o,z:a}=e,l=s*r,h=s*o;return this.set(l*r+n,l*o-i*a,l*a+i*o,0,l*o+i*a,h*o+n,h*a-i*r,0,l*a-i*o,h*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:o,_w:a}=t,l=s+s,h=r+r,c=o+o,d=s*l,u=s*h,m=s*c,y=r*h,_=r*c,p=o*c,f=a*l,E=a*h,b=a*c,{x:T,y:P,z:k}=n;return i[0]=(1-(y+p))*T,i[1]=(u+b)*T,i[2]=(m-E)*T,i[3]=0,i[4]=(u-b)*P,i[5]=(1-(d+p))*P,i[6]=(_+f)*P,i[7]=0,i[8]=(m+E)*k,i[9]=(_-f)*k,i[10]=(1-(d+y))*k,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Ri.set(i[0],i[1],i[2]).length(),r=Ri.set(i[4],i[5],i[6]).length(),o=Ri.set(i[8],i[9],i[10]).length();if(this.determinant()<0)s=-s;e.x=i[12],e.y=i[13],e.z=i[14],fn.copy(this);let l=1/s,h=1/r,c=1/o;return fn.elements[0]*=l,fn.elements[1]*=l,fn.elements[2]*=l,fn.elements[4]*=h,fn.elements[5]*=h,fn.elements[6]*=h,fn.elements[8]*=c,fn.elements[9]*=c,fn.elements[10]*=c,t.setFromRotationMatrix(fn),n.x=s,n.y=r,n.z=o,this}makePerspective(e,t,n,i,s,r,o=2000,a=!1){let l=this.elements,h=2*s/(t-e),c=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),m,y;if(a)m=s/(r-s),y=r*s/(r-s);else if(o===2000)m=-(r+s)/(r-s),y=-2*r*s/(r-s);else if(o===2001)m=-r/(r-s),y=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,o=2000,a=!1){let l=this.elements,h=2/(t-e),c=2/(n-i),d=-(t+e)/(t-e),u=-(n+i)/(n-i),m,y;if(a)m=1/(r-s),y=r/(r-s);else if(o===2000)m=-2/(r-s),y=-(r+s)/(r-s);else if(o===2001)m=-1/(r-s),y=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=c,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Ri=new D,fn=new ct,fu=new D(0,0,0),pu=new D(1,1,1),Zn=new D,$s=new D,Qt=new D,Kl=new ct,Jl=new _n;class gn{constructor(e=0,t=0,n=0,i=gn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],h=i[9],c=i[2],d=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<0.9999999)this._y=Math.atan2(o,u),this._z=Math.atan2(a,l);else this._y=Math.atan2(-c,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-c,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(a,s);break;case"ZYX":if(this._y=Math.asin(-Ze(c,-1,1)),Math.abs(c)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(a,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(Ze(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-h,l),this._y=Math.atan2(-c,s);else this._x=0,this._y=Math.atan2(o,u);break;case"XZY":if(this._z=Math.asin(-Ze(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(o,s);else this._x=Math.atan2(-h,u),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Kl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jl.setFromEuler(this),this.setFromQuaternion(Jl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gn.DEFAULT_ORDER="XYZ";class ks{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var mu=0,$l=new D,Ci=new _n,Pn=new ct,Qs=new D,us=new D,gu=new D,vu=new _n,Ql=new D(1,0,0),eh=new D(0,1,0),th=new D(0,0,1),nh={type:"added"},_u={type:"removed"},Ii={type:"childadded",child:null},Ma={type:"childremoved",child:null};class Bt extends Nn{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bt.DEFAULT_UP.clone();let e=new D,t=new gn,n=new _n,i=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ct},normalMatrix:{value:new Ve}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=Bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.premultiply(Ci),this}rotateX(e){return this.rotateOnAxis(Ql,e)}rotateY(e){return this.rotateOnAxis(eh,e)}rotateZ(e){return this.rotateOnAxis(th,e)}translateOnAxis(e,t){return $l.copy(e).applyQuaternion(this.quaternion),this.position.add($l.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ql,e)}translateY(e){return this.translateOnAxis(eh,e)}translateZ(e){return this.translateOnAxis(th,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)Qs.copy(e);else Qs.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Pn.lookAt(us,Qs,this.up);else Pn.lookAt(Qs,us,this.up);if(this.quaternion.setFromRotationMatrix(Pn),i)Pn.extractRotation(i.matrixWorld),Ci.setFromRotationMatrix(Pn),this.quaternion.premultiply(Ci.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nh),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(_u),Ma.child=e,this.dispatchEvent(Ma),Ma.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Pn.multiply(e.parent.matrixWorld);return e.applyMatrix4(Pn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nh),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,e,gu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,vu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null)n.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(t===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,this.name!=="")i.name=this.name;if(this.castShadow===!0)i.castShadow=!0;if(this.receiveShadow===!0)i.receiveShadow=!0;if(this.visible===!1)i.visible=!1;if(this.frustumCulled===!1)i.frustumCulled=!1;if(this.renderOrder!==0)i.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1)i.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((o)=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((o)=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(o,a){if(o[a.uuid]===void 0)o[a.uuid]=a.toJSON(e);return a.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,h=a.length;l<h;l++){let c=a[l];s(e.shapes,c)}else s(e.shapes,a)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(e.materials,this.material[a]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(e.animations,a))}}if(t){let o=r(e.geometries),a=r(e.materials),l=r(e.textures),h=r(e.images),c=r(e.shapes),d=r(e.skeletons),u=r(e.animations),m=r(e.nodes);if(o.length>0)n.geometries=o;if(a.length>0)n.materials=a;if(l.length>0)n.textures=l;if(h.length>0)n.images=h;if(c.length>0)n.shapes=c;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(m.length>0)n.nodes=m}return n.object=i,n;function r(o){let a=[];for(let l in o){let h=o[l];delete h.metadata,a.push(h)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}}Bt.DEFAULT_UP=new D(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=new D,Dn=new D,Ta=new D,zn=new D,Pi=new D,Di=new D,ih=new D,Ea=new D,Aa=new D,ka=new D,Ra=new _t,Ca=new _t,Ia=new _t;class on{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),pn.subVectors(e,t),i.cross(pn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){pn.subVectors(i,t),Dn.subVectors(n,t),Ta.subVectors(e,t);let r=pn.dot(pn),o=pn.dot(Dn),a=pn.dot(Ta),l=Dn.dot(Dn),h=Dn.dot(Ta),c=r*l-o*o;if(c===0)return s.set(0,0,0),null;let d=1/c,u=(l*a-o*h)*d,m=(r*h-o*a)*d;return s.set(1-u-m,m,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,zn)===null)return!1;return zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,i,s,r,o,a){if(this.getBarycoord(e,t,n,i,zn)===null){if(a.x=0,a.y=0,"z"in a)a.z=0;if("w"in a)a.w=0;return null}return a.setScalar(0),a.addScaledVector(s,zn.x),a.addScaledVector(r,zn.y),a.addScaledVector(o,zn.z),a}static getInterpolatedAttribute(e,t,n,i,s,r){return Ra.setScalar(0),Ca.setScalar(0),Ia.setScalar(0),Ra.fromBufferAttribute(e,t),Ca.fromBufferAttribute(e,n),Ia.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Ra,s.x),r.addScaledVector(Ca,s.y),r.addScaledVector(Ia,s.z),r}static isFrontFacing(e,t,n,i){return pn.subVectors(n,t),Dn.subVectors(e,t),pn.cross(Dn).dot(i)<0?!0:!1}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),pn.cross(Dn).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return on.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return on.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return on.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return on.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return on.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,o;Pi.subVectors(i,n),Di.subVectors(s,n),Ea.subVectors(e,n);let a=Pi.dot(Ea),l=Di.dot(Ea);if(a<=0&&l<=0)return t.copy(n);Aa.subVectors(e,i);let h=Pi.dot(Aa),c=Di.dot(Aa);if(h>=0&&c<=h)return t.copy(i);let d=a*c-h*l;if(d<=0&&a>=0&&h<=0)return r=a/(a-h),t.copy(n).addScaledVector(Pi,r);ka.subVectors(e,s);let u=Pi.dot(ka),m=Di.dot(ka);if(m>=0&&u<=m)return t.copy(s);let y=u*l-a*m;if(y<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Di,o);let _=h*m-u*c;if(_<=0&&c-h>=0&&u-m>=0)return ih.subVectors(s,i),o=(c-h)/(c-h+(u-m)),t.copy(i).addScaledVector(ih,o);let p=1/(_+y+d);return r=y*p,o=d*p,t.copy(n).addScaledVector(Pi,r).addScaledVector(Di,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}var dc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},er={h:0,s:0,l:0};function Pa(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class qe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ke.workingColorSpace){if(e=Ao(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Pa(r,s,e+0.3333333333333333),this.g=Pa(r,s,e),this.b=Pa(r,s,e-0.3333333333333333)}return Ke.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=dc[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else console.warn("THREE.Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ln(e.r),this.g=Ln(e.g),this.b=Ln(e.b),this}copyLinearToSRGB(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return Ke.workingToColorSpace(It.copy(this),e),Math.round(Ze(It.r*255,0,255))*65536+Math.round(Ze(It.g*255,0,255))*256+Math.round(Ze(It.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(It.copy(this),t);let{r:n,g:i,b:s}=It,r=Math.max(n,i,s),o=Math.min(n,i,s),a,l,h=(o+r)/2;if(o===r)a=0,l=0;else{let c=r-o;switch(l=h<=0.5?c/(r+o):c/(2-r-o),r){case n:a=(i-s)/c+(i<s?6:0);break;case i:a=(s-n)/c+2;break;case s:a=(n-i)/c+4;break}a/=6}return e.h=a,e.s=l,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(It.copy(this),t),e.r=It.r,e.g=It.g,e.b=It.b,e}getStyle(e="srgb"){Ke.workingToColorSpace(It.copy(this),e);let{r:t,g:n,b:i}=It;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(qn),this.setHSL(qn.h+e,qn.s+t,qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qn),e.getHSL(er);let n=ms(qn.h,er.h,t),i=ms(qn.s,er.s,t),s=ms(qn.l,er.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var It=new qe;qe.NAMES=dc;var yu=0;class ui extends Nn{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!=="")n.name=this.name;if(this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)n.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.shadowSide!==null)n.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)n.blending=this.blending;if(this.side!==0)n.side=this.side;if(this.vertexColors===!0)n.vertexColors=!0;if(this.opacity<1)n.opacity=this.opacity;if(this.transparent===!0)n.transparent=!0;if(this.blendSrc!==204)n.blendSrc=this.blendSrc;if(this.blendDst!==205)n.blendDst=this.blendDst;if(this.blendEquation!==100)n.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)n.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)n.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)n.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)n.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)n.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)n.depthFunc=this.depthFunc;if(this.depthTest===!1)n.depthTest=this.depthTest;if(this.depthWrite===!1)n.depthWrite=this.depthWrite;if(this.colorWrite===!1)n.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)n.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)n.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)n.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)n.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)n.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)n.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)n.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)n.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)n.rotation=this.rotation;if(this.polygonOffset===!0)n.polygonOffset=!0;if(this.polygonOffsetFactor!==0)n.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)n.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)n.linewidth=this.linewidth;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.dithering===!0)n.dithering=!0;if(this.alphaTest>0)n.alphaTest=this.alphaTest;if(this.alphaHash===!0)n.alphaHash=!0;if(this.alphaToCoverage===!0)n.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)n.premultipliedAlpha=!0;if(this.forceSinglePass===!0)n.forceSinglePass=!0;if(this.wireframe===!0)n.wireframe=!0;if(this.wireframeLinewidth>1)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)n.flatShading=!0;if(this.visible===!1)n.visible=!1;if(this.toneMapped===!1)n.toneMapped=!1;if(this.fog===!1)n.fog=!1;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}class es extends ui{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var bt=new D,tr=new Ge,bu=0;class st{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)tr.fromBufferAttribute(this,t),tr.applyMatrix3(e),this.setXY(t,tr.x,tr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=Fi(n,this.array);return n}setComponent(e,t,n){if(this.normalized)n=Ft(n,this.array);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=Fi(t,this.array);return t}setX(e,t){if(this.normalized)t=Ft(t,this.array);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=Fi(t,this.array);return t}setY(e,t){if(this.normalized)t=Ft(t,this.array);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=Fi(t,this.array);return t}setZ(e,t){if(this.normalized)t=Ft(t,this.array);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=Fi(t,this.array);return t}setW(e,t){if(this.normalized)t=Ft(t,this.array);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=Ft(t,this.array),n=Ft(n,this.array);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=Ft(t,this.array),n=Ft(n,this.array),i=Ft(i,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=Ft(t,this.array),n=Ft(n,this.array),i=Ft(i,this.array),s=Ft(s,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")e.name=this.name;if(this.usage!==35044)e.usage=this.usage;return e}}class Rr extends st{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Cr extends st{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Un extends st{constructor(e,t,n){super(new Float32Array(e),t,n)}}var xu=0,an=new ct,Da=new Bt,zi=new D,en=new An,fs=new An,Et=new D;class Zt extends Nn{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((Ro(e))?Cr:Rr)(e,1);else this.index=e;return this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Ve().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return Da.lookAt(e),Da.updateMatrix(),this.applyMatrix4(Da.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Un(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new An;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(en.setFromBufferAttribute(s),this.morphTargetsRelative)Et.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Et);else this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new As;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];if(fs.setFromBufferAttribute(o),this.morphTargetsRelative)Et.addVectors(en.min,fs.min),en.expandByPoint(Et),Et.addVectors(en.max,fs.max),en.expandByPoint(Et);else en.expandByPoint(fs.min),en.expandByPoint(fs.max)}en.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Et.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Et));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],a=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++){if(Et.fromBufferAttribute(o,l),a)zi.fromBufferAttribute(e,l),Et.add(zi);i=Math.max(i,n.distanceToSquared(Et))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new st(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),o=[],a=[];for(let I=0;I<n.count;I++)o[I]=new D,a[I]=new D;let l=new D,h=new D,c=new D,d=new Ge,u=new Ge,m=new Ge,y=new D,_=new D;function p(I,O,S){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,O),c.fromBufferAttribute(n,S),d.fromBufferAttribute(s,I),u.fromBufferAttribute(s,O),m.fromBufferAttribute(s,S),h.sub(l),c.sub(l),u.sub(d),m.sub(d);let x=1/(u.x*m.y-m.x*u.y);if(!isFinite(x))return;y.copy(h).multiplyScalar(m.y).addScaledVector(c,-u.y).multiplyScalar(x),_.copy(c).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(x),o[I].add(y),o[O].add(y),o[S].add(y),a[I].add(_),a[O].add(_),a[S].add(_)}let f=this.groups;if(f.length===0)f=[{start:0,count:e.count}];for(let I=0,O=f.length;I<O;++I){let S=f[I],{start:x,count:R}=S;for(let B=x,V=x+R;B<V;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let E=new D,b=new D,T=new D,P=new D;function k(I){T.fromBufferAttribute(i,I),P.copy(T);let O=o[I];E.copy(O),E.sub(T.multiplyScalar(T.dot(O))).normalize(),b.crossVectors(P,O);let x=b.dot(a[I])<0?-1:1;r.setXYZW(I,E.x,E.y,E.z,x)}for(let I=0,O=f.length;I<O;++I){let S=f[I],{start:x,count:R}=S;for(let B=x,V=x+R;B<V;B+=3)k(e.getX(B+0)),k(e.getX(B+1)),k(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new st(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new D,s=new D,r=new D,o=new D,a=new D,l=new D,h=new D,c=new D;if(e)for(let d=0,u=e.count;d<u;d+=3){let m=e.getX(d+0),y=e.getX(d+1),_=e.getX(d+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,_),h.subVectors(r,s),c.subVectors(i,s),h.cross(c),o.fromBufferAttribute(n,m),a.fromBufferAttribute(n,y),l.fromBufferAttribute(n,_),o.add(h),a.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,s),c.subVectors(i,s),h.cross(c),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(o,a){let{array:l,itemSize:h,normalized:c}=o,d=new l.constructor(a.length*h),u=0,m=0;for(let y=0,_=a.length;y<_;y++){if(o.isInterleavedBufferAttribute)u=a[y]*o.data.stride+o.offset;else u=a[y]*h;for(let p=0;p<h;p++)d[m++]=l[u++]}return new st(d,h,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Zt,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=e(a,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let h=0,c=l.length;h<c;h++){let d=l[h],u=e(d,n);a.push(u)}t.morphAttributes[o]=a}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!=="")e.name=this.name;if(Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0){let a=this.parameters;for(let l in a)if(a[l]!==void 0)e[l]=a[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let a in n){let l=n[a];e.data.attributes[a]=l.toJSON(e.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],h=[];for(let c=0,d=l.length;c<d;c++){let u=l[c];h.push(u.toJSON(e.data))}if(h.length>0)i[a]=h,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)e.data.boundingSphere=o.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],c=s[l];for(let d=0,u=c.length;d<u;d++)h.push(c[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,h=r.length;l<h;l++){let c=r[l];this.addGroup(c.start,c.count,c.materialIndex)}let o=e.boundingBox;if(o!==null)this.boundingBox=o.clone();let a=e.boundingSphere;if(a!==null)this.boundingSphere=a.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var sh=new ct,li=new Qi,nr=new As,rh=new D,ir=new D,sr=new D,rr=new D,za=new D,ar=new D,ah=new D,or=new D;class xt extends Bt{constructor(e=new Zt,t=new es){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){ar.set(0,0,0);for(let a=0,l=s.length;a<l;a++){let h=o[a],c=s[a];if(h===0)continue;if(za.fromBufferAttribute(c,e),r)ar.addScaledVector(za,h);else ar.addScaledVector(za.sub(t),h)}t.add(ar)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(nr.copy(n.boundingSphere),nr.applyMatrix4(s),li.copy(e.ray).recast(e.near),nr.containsPoint(li.origin)===!1){if(li.intersectSphere(nr,rh)===null)return;if(li.origin.distanceToSquared(rh)>(e.far-e.near)**2)return}if(sh.copy(s).invert(),li.copy(e.ray).applyMatrix4(sh),n.boundingBox!==null){if(li.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,li)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,c=s.attributes.normal,{groups:d,drawRange:u}=s;if(o!==null)if(Array.isArray(r))for(let m=0,y=d.length;m<y;m++){let _=d[m],p=r[_.materialIndex],f=Math.max(_.start,u.start),E=Math.min(o.count,Math.min(_.start+_.count,u.start+u.count));for(let b=f,T=E;b<T;b+=3){let P=o.getX(b),k=o.getX(b+1),I=o.getX(b+2);if(i=lr(this,p,e,n,l,h,c,P,k,I),i)i.faceIndex=Math.floor(b/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let m=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);for(let _=m,p=y;_<p;_+=3){let f=o.getX(_),E=o.getX(_+1),b=o.getX(_+2);if(i=lr(this,r,e,n,l,h,c,f,E,b),i)i.faceIndex=Math.floor(_/3),t.push(i)}}else if(a!==void 0)if(Array.isArray(r))for(let m=0,y=d.length;m<y;m++){let _=d[m],p=r[_.materialIndex],f=Math.max(_.start,u.start),E=Math.min(a.count,Math.min(_.start+_.count,u.start+u.count));for(let b=f,T=E;b<T;b+=3){let P=b,k=b+1,I=b+2;if(i=lr(this,p,e,n,l,h,c,P,k,I),i)i.faceIndex=Math.floor(b/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let m=Math.max(0,u.start),y=Math.min(a.count,u.start+u.count);for(let _=m,p=y;_<p;_+=3){let f=_,E=_+1,b=_+2;if(i=lr(this,r,e,n,l,h,c,f,E,b),i)i.faceIndex=Math.floor(_/3),t.push(i)}}}}function Su(e,t,n,i,s,r,o,a){let l;if(t.side===1)l=i.intersectTriangle(o,r,s,!0,a);else l=i.intersectTriangle(s,r,o,t.side===0,a);if(l===null)return null;or.copy(a),or.applyMatrix4(e.matrixWorld);let h=n.ray.origin.distanceTo(or);if(h<n.near||h>n.far)return null;return{distance:h,point:or.clone(),object:e}}function lr(e,t,n,i,s,r,o,a,l,h){e.getVertexPosition(a,ir),e.getVertexPosition(l,sr),e.getVertexPosition(h,rr);let c=Su(e,t,n,i,ir,sr,rr,ah);if(c){let d=new D;if(on.getBarycoord(ah,ir,sr,rr,d),s)c.uv=on.getInterpolatedAttribute(s,a,l,h,d,new Ge);if(r)c.uv1=on.getInterpolatedAttribute(r,a,l,h,d,new Ge);if(o){if(c.normal=on.getInterpolatedAttribute(o,a,l,h,d,new D),c.normal.dot(i.direction)>0)c.normal.multiplyScalar(-1)}let u={a,b:l,c:h,normal:new D,materialIndex:0};on.getNormal(ir,sr,rr,u.normal),c.face=u,c.barycoord=d}return c}class ts extends Zt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],h=[],c=[],d=0,u=0;m("z","y","x",-1,-1,n,t,e,r,s,0),m("z","y","x",1,-1,n,t,-e,r,s,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new Un(l,3)),this.setAttribute("normal",new Un(h,3)),this.setAttribute("uv",new Un(c,2));function m(y,_,p,f,E,b,T,P,k,I,O){let S=b/k,x=T/I,R=b/2,B=T/2,V=P/2,N=k+1,Y=I+1,W=0,te=0,A=new D;for(let q=0;q<Y;q++){let X=q*x-B;for(let re=0;re<N;re++){let ie=re*S-R;A[y]=ie*f,A[_]=X*E,A[p]=V,l.push(A.x,A.y,A.z),A[y]=0,A[_]=0,A[p]=P>0?1:-1,h.push(A.x,A.y,A.z),c.push(re/k),c.push(1-q/I),W+=1}}for(let q=0;q<I;q++)for(let X=0;X<k;X++){let re=d+X+N*q,ie=d+X+N*(q+1),Re=d+(X+1)+N*(q+1),ue=d+(X+1)+N*q;a.push(re,ie,ue),a.push(ie,Re,ue),te+=6}o.addGroup(u,te,O),u+=te,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ts(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function fi(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion))if(s.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))t[n][i]=s.slice();else t[n][i]=s}}return t}function Dt(e){let t={};for(let n=0;n<e.length;n++){let i=fi(e[n]);for(let s in i)t[s]=i[s]}return t}function wu(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Po(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return Ke.workingColorSpace}var uc={clone:fi,merge:Dt},Mu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hn extends ui{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mu,this.fragmentShader=Tu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fi(e.uniforms),this.uniformsGroups=wu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}}class Ir extends Bt{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var Yn=new D,oh=new Ge,lh=new Ge;class Ot extends Ir{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=Bi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ps*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return Bi*2*Math.atan(Math.tan(ps*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yn.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yn.x,Yn.y).multiplyScalar(-e/Yn.z),Yn.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-e/Yn.z)}getViewSize(e,t){return this.getViewBounds(e,oh,lh),t.subVectors(lh,oh)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ps*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:a,fullHeight:l}=r;s+=r.offsetX*i/a,t-=r.offsetY*n/l,i*=r.width/a,n*=r.height/l}let o=this.filmOffset;if(o!==0)s+=e*o/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}var Li=-90,Ui=1;class Do extends Bt{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ot(Li,Ui,e,t);i.layers=this.layers,this.add(i);let s=new Ot(Li,Ui,e,t);s.layers=this.layers,this.add(s);let r=new Ot(Li,Ui,e,t);r.layers=this.layers,this.add(r);let o=new Ot(Li,Ui,e,t);o.layers=this.layers,this.add(o);let a=new Ot(Li,Ui,e,t);a.layers=this.layers,this.add(a);let l=new Ot(Li,Ui,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,o,a]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,o,a,l,h]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,a),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(c,d,u),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Pr extends kt{constructor(e=[],t=301,n,i,s,r,o,a,l,h){super(e,t,n,i,s,r,o,a,l,h);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class zo extends Fn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Pr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ts(5,5,5),s=new hn({name:"CubemapFromEquirect",uniforms:fi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let r=new xt(i,s),o=t.minFilter;if(t.minFilter===1008)t.minFilter=1006;return new Do(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class ln extends Bt{constructor(){super();this.isGroup=!0,this.type="Group"}}var Eu={type:"move"};class Rs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let y of e.hand.values()){let _=t.getJointPose(y,n),p=this._getHandJoint(l,y);if(_!==null)p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius;p.visible=_!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],d=h.position.distanceTo(c.position),u=0.02,m=0.005;if(l.inputState.pinching&&d>u+m)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&d<=u-m)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(a!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity);else a.hasLinearVelocity=!1;if(s.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity);else a.hasAngularVelocity=!1}}if(o!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity);else o.hasLinearVelocity=!1;if(i.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(Eu)}}}if(o!==null)o.visible=i!==null;if(a!==null)a.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ln;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Cs extends Bt{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){if(super.copy(e,t),e.background!==null)this.background=e.background.clone();if(e.environment!==null)this.environment=e.environment.clone();if(e.fog!==null)this.fog=e.fog.clone();if(this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null)this.overrideMaterial=e.overrideMaterial.clone();return this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)t.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)t.object.backgroundIntensity=this.backgroundIntensity;if(t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)t.object.environmentIntensity=this.environmentIntensity;return t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Dr extends kt{constructor(e=null,t=1,n=1,i,s,r,o,a,l=1003,h=1003,c,d){super(null,r,o,a,l,h,i,s,c,d);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var La=new D,Au=new D,ku=new Ve;class mn{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=La.subVectors(n,t).cross(Au.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(La),i=this.normal.dot(n);if(i===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let s=-(e.start.dot(this.normal)+this.constant)/i;if(s<0||s>1)return null;return t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ku.getNormalMatrix(e),i=this.coplanarPoint(La).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}var hi=new As,Ru=new Ge(0.5,0.5),hr=new D;class zr{constructor(e=new mn,t=new mn,n=new mn,i=new mn,s=new mn,r=new mn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],c=s[5],d=s[6],u=s[7],m=s[8],y=s[9],_=s[10],p=s[11],f=s[12],E=s[13],b=s[14],T=s[15];if(i[0].setComponents(l-r,u-h,p-m,T-f).normalize(),i[1].setComponents(l+r,u+h,p+m,T+f).normalize(),i[2].setComponents(l+o,u+c,p+y,T+E).normalize(),i[3].setComponents(l-o,u-c,p-y,T-E).normalize(),n)i[4].setComponents(a,d,_,b).normalize(),i[5].setComponents(l-a,u-d,p-_,T-b).normalize();else if(i[4].setComponents(l-a,u-d,p-_,T-b).normalize(),t===2000)i[5].setComponents(l+a,u+d,p+_,T+b).normalize();else if(t===2001)i[5].setComponents(a,d,_,b).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hi)}intersectsSprite(e){hi.center.set(0,0,0);let t=Ru.distanceTo(e.center);return hi.radius=0.7071067811865476+t,hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(hi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(hr.x=i.normal.x>0?e.max.x:e.min.x,hr.y=i.normal.y>0?e.max.y:e.min.y,hr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(hr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Lr extends kt{constructor(e,t,n=1014,i,s,r,o=1003,a=1003,l,h=1026,c=1){if(h!==1026&&h!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:c};super(d,i,s,r,o,a,h,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ts(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);if(this.compareFunction!==null)t.compareFunction=this.compareFunction;return t}}class Ur extends kt{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class pi extends Zt{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,o=Math.floor(n),a=Math.floor(i),l=o+1,h=a+1,c=e/o,d=t/a,u=[],m=[],y=[],_=[];for(let p=0;p<h;p++){let f=p*d-r;for(let E=0;E<l;E++){let b=E*c-s;m.push(b,-f,0),y.push(0,0,1),_.push(E/o),_.push(1-p/a)}}for(let p=0;p<a;p++)for(let f=0;f<o;f++){let E=f+l*p,b=f+l*(p+1),T=f+1+l*(p+1),P=f+1+l*p;u.push(E,b,P),u.push(b,T,P)}this.setIndex(u),this.setAttribute("position",new Un(m,3)),this.setAttribute("normal",new Un(y,3)),this.setAttribute("uv",new Un(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pi(e.width,e.height,e.widthSegments,e.heightSegments)}}class ns extends ui{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Lo extends ui{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Uo extends ui{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function cr(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Cu(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}class is{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let o=t[1];if(e<o)n=2,s=o;for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let o=n+r>>>1;if(e<t[o])r=o;else n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class No extends is{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,o=2*t-n;break;case 2402:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,a=2*n-t;break;case 2402:r=1,a=n+i[1]-i[0];break;default:r=e-1,a=t}let l=(n-t)*0.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(a-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,h=this._offsetPrev,c=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-t)/(i-t),y=m*m,_=y*m,p=-d*_+2*d*y-d*m,f=(1+d)*_+(-1.5-2*d)*y+(-0.5+d)*m+1,E=(-1-u)*_+(1.5+u)*y+0.5*m,b=u*_-u*y;for(let T=0;T!==o;++T)s[T]=p*r[h+T]+f*r[l+T]+E*r[a+T]+b*r[c+T];return s}}class Fo extends is{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,h=(n-t)/(i-t),c=1-h;for(let d=0;d!==o;++d)s[d]=r[l+d]*c+r[a+d]*h;return s}}class Oo extends is{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class cn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cr(t,this.TimeBufferType),this.values=cr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cr(e.times,Array),values:cr(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new No(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a==="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(r!==null&&r>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,a,r),e=!1;break}r=a}if(i!==void 0){if(Cu(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(!i){let c=o*n,d=c-n,u=c+n;for(let m=0;m!==n;++m){let y=t[c+m];if(y!==t[d+m]||y!==t[u+m]){a=!0;break}}}else a=!0;if(a){if(o!==r){e[r]=e[o];let c=o*n,d=r*n;for(let u=0;u!==n;++u)t[d+u]=t[c+u]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,a=r*n,l=0;l!==n;++l)t[a+l]=t[o+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}cn.prototype.ValueTypeName="";cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=2301;class mi extends cn{constructor(e,t,n){super(e,t,n)}}mi.prototype.ValueTypeName="bool";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=2300;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;class Bo extends cn{constructor(e,t,n,i){super(e,t,n,i)}}Bo.prototype.ValueTypeName="color";class Ho extends cn{constructor(e,t,n,i){super(e,t,n,i)}}Ho.prototype.ValueTypeName="number";class Go extends is{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)_n.slerpFlat(s,0,r,l-o,r,l,a);return s}}class Nr extends cn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Go(this.times,this.values,this.getValueSize(),e)}}Nr.prototype.ValueTypeName="quaternion";Nr.prototype.InterpolantFactoryMethodSmooth=void 0;class gi extends cn{constructor(e,t,n){super(e,t,n)}}gi.prototype.ValueTypeName="string";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=2300;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;class Vo extends cn{constructor(e,t,n,i){super(e,t,n,i)}}Vo.prototype.ValueTypeName="vector";var dr={enabled:!1,files:{},add:function(e,t){if(this.enabled===!1)return;this.files[e]=t},get:function(e){if(this.enabled===!1)return;return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};class Wo{constructor(e,t,n){let i=this,s=!1,r=0,o=0,a=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){if(o++,s===!1){if(i.onStart!==void 0)i.onStart(h,r,o)}s=!0},this.itemEnd=function(h){if(r++,i.onProgress!==void 0)i.onProgress(h,r,o);if(r===o){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(h){if(i.onError!==void 0)i.onError(h)},this.resolveURL=function(h){if(a)return a(h);return h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);if(c!==-1)l.splice(c,2);return this},this.getHandler=function(h){for(let c=0,d=l.length;c<d;c+=2){let u=l[c],m=l[c+1];if(u.global)u.lastIndex=0;if(u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var fc=new Wo;class Is{constructor(e){this.manager=e!==void 0?e:fc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Is.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ni=new WeakMap;class jo extends Is{constructor(e){super(e)}load(e,t,n,i){if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=this,r=dr.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){if(t)t(r);s.manager.itemEnd(e)},0);else{let c=Ni.get(r);if(c===void 0)c=[],Ni.set(r,c);c.push({onLoad:t,onError:i})}return r}let o=Hi("img");function a(){if(h(),t)t(this);let c=Ni.get(this)||[];for(let d=0;d<c.length;d++){let u=c[d];if(u.onLoad)u.onLoad(this)}Ni.delete(this),s.manager.itemEnd(e)}function l(c){if(h(),i)i(c);dr.remove(`image:${e}`);let d=Ni.get(this)||[];for(let u=0;u<d.length;u++){let m=d[u];if(m.onError)m.onError(c)}Ni.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",a,!1),o.removeEventListener("error",l,!1)}if(o.addEventListener("load",a,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)o.crossOrigin=this.crossOrigin}return dr.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class Ps extends Is{constructor(e){super(e)}load(e,t,n,i){let s=new kt,r=new jo(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){if(s.image=o,s.needsUpdate=!0,t!==void 0)t(s)},n,i),s}}class Xo extends Bt{constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);if(t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0)t.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)t.object.distance=this.distance;if(this.angle!==void 0)t.object.angle=this.angle;if(this.decay!==void 0)t.object.decay=this.decay;if(this.penumbra!==void 0)t.object.penumbra=this.penumbra;if(this.shadow!==void 0)t.object.shadow=this.shadow.toJSON();if(this.target!==void 0)t.object.target=this.target.uuid;return t}}class Zo extends Ir{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,o=i+t,a=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=h*this.view.offsetY,a=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Fr extends Xo{constructor(e,t){super(e,t);this.isAmbientLight=!0,this.type="AmbientLight"}}class qo extends Ot{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}var Yo="\\[\\]\\.:\\/",Iu=new RegExp("["+Yo+"]","g"),Ko="[^"+Yo+"]",Pu="[^"+Yo.replace("\\.","")+"]",Du=/((?:WC+[\/:])*)/.source.replace("WC",Ko),zu=/(WCOD+)?/.source.replace("WCOD",Pu),Lu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ko),Uu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ko),Nu=new RegExp("^"+Du+zu+Lu+Uu+"$"),Fu=["material","materials","bones","map"];class pc{constructor(e,t,n){let i=n||it.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class it{constructor(e,t,n){this.path=t,this.parsedPath=n||it.parseTrackName(t),this.node=it.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new it(e,t,n);else return new it.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Iu,"")}static parseTrackName(e){let t=Nu.exec(e);if(t===null)throw Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Fu.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let a=n(o.children);if(a)return a}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=it.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)o=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)o=this.Versioning.MatrixWorldNeedsUpdate;let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)a=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))a=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}it.Composite=pc;it.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};it.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};it.prototype.GetterByBindingType=[it.prototype._getValue_direct,it.prototype._getValue_array,it.prototype._getValue_arrayElement,it.prototype._getValue_toArray];it.prototype.SetterByBindingTypeAndVersioning=[[it.prototype._setValue_direct,it.prototype._setValue_direct_setNeedsUpdate,it.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[it.prototype._setValue_array,it.prototype._setValue_array_setNeedsUpdate,it.prototype._setValue_array_setMatrixWorldNeedsUpdate],[it.prototype._setValue_arrayElement,it.prototype._setValue_arrayElement_setNeedsUpdate,it.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[it.prototype._setValue_fromArray,it.prototype._setValue_fromArray_setNeedsUpdate,it.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var f_=new Float32Array(1);var hh=new ct;class Or{constructor(e,t,n=0,i=1/0){this.ray=new Qi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ks,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return hh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hh),this}intersectObject(e,t=!0,n=[]){return Ua(e,this,n,t),n.sort(ch),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Ua(e[i],this,n,t);return n.sort(ch),n}}function ch(e,t){return e.distance-t.distance}function Ua(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let o=0,a=r.length;o<a;o++)Ua(r[o],t,n,!0)}}class Ds{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ze(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){if(this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(e,n),this.phi=Math.acos(Ze(t/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class Br extends Nn{constructor(e,t=null){super();this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}if(this.domElement!==null)this.disconnect();this.domElement=e}disconnect(){}dispose(){}update(){}}function Jo(e,t,n,i){let s=Ou(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Ou(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="180";function Fc(){let e=null,t=!1,n=null,i=null;function s(r,o){n(r,o),i=e.requestAnimationFrame(s)}return{start:function(){if(t===!0)return;if(n===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Bu(e){let t=new WeakMap;function n(a,l){let{array:h,usage:c}=a,d=h.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,h,c),a.onUploadCallback();let m;if(h instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=e.HALF_FLOAT;else if(h instanceof Uint16Array)if(a.isFloat16BufferAttribute)m=e.HALF_FLOAT;else m=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=e.SHORT;else if(h instanceof Uint32Array)m=e.UNSIGNED_INT;else if(h instanceof Int32Array)m=e.INT;else if(h instanceof Int8Array)m=e.BYTE;else if(h instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,h){let{array:c,updateRanges:d}=l;if(e.bindBuffer(h,a),d.length===0)e.bufferSubData(h,0,c);else{d.sort((m,y)=>m.start-y.start);let u=0;for(let m=1;m<d.length;m++){let y=d[u],_=d[m];if(_.start<=y.start+y.count+1)y.count=Math.max(y.count,_.start+_.count-y.start);else++u,d[u]=_}d.length=u+1;for(let m=0,y=d.length;m<y;m++){let _=d[m];e.bufferSubData(h,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){if(a.isInterleavedBufferAttribute)a=a.data;return t.get(a)}function r(a){if(a.isInterleavedBufferAttribute)a=a.data;let l=t.get(a);if(l)e.deleteBuffer(l.buffer),t.delete(a)}function o(a,l){if(a.isInterleavedBufferAttribute)a=a.data;if(a.isGLBufferAttribute){let c=t.get(a);if(!c||c.version<a.version)t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,n(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}var Hu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gu=`#ifdef USE_ALPHAHASH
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
#endif`,Vu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ju=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zu=`#ifdef USE_AOMAP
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
#endif`,qu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yu=`#ifdef USE_BATCHING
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
#endif`,Ku=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ju=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$u=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ef=`#ifdef USE_IRIDESCENCE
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
#endif`,tf=`#ifdef USE_BUMPMAP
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
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,of=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,df=`#define PI 3.141592653589793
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
} // validated`,uf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ff=`vec3 transformedNormal = objectNormal;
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
#endif`,pf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_f="gl_FragColor = linearToOutputTexel( gl_FragColor );",yf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bf=`#ifdef USE_ENVMAP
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
#endif`,xf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sf=`#ifdef USE_ENVMAP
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
#endif`,wf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mf=`#ifdef USE_ENVMAP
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
#endif`,Tf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ef=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Af=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rf=`#ifdef USE_GRADIENTMAP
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
}`,Cf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,If=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Df=`uniform bool receiveShadow;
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
#endif`,zf=`#ifdef USE_ENVMAP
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
#endif`,Lf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Of=`PhysicalMaterial material;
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
#endif`,Bf=`struct PhysicalMaterial {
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
}`,Hf=`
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
#endif`,Gf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jf=`#if defined( USE_POINTS_UV )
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
#endif`,$f=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ep=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,np=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ip=`#ifdef USE_MORPHTARGETS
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
#endif`,sp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ap=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cp=`#ifdef USE_NORMALMAP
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
#endif`,dp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,up=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_p=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ep=`float getShadowMask() {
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
}`,Ap=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kp=`#ifdef USE_SKINNING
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
#endif`,Rp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cp=`#ifdef USE_SKINNING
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
#endif`,Ip=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lp=`#ifdef USE_TRANSMISSION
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
#endif`,Up=`#ifdef USE_TRANSMISSION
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
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gp=`uniform sampler2D t2D;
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
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zp=`#include <common>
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
}`,qp=`#if DEPTH_PACKING == 3200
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
}`,Yp=`#define DISTANCE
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
}`,Kp=`#define DISTANCE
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
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$p=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qp=`uniform float scale;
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
}`,em=`uniform vec3 diffuse;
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
}`,tm=`#include <common>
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
}`,nm=`uniform vec3 diffuse;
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
}`,im=`#define LAMBERT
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
}`;var sm=`#define LAMBERT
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
}`,rm=`#define MATCAP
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
}`,am=`#define MATCAP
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
}`,om=`#define NORMAL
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
}`,lm=`#define NORMAL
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
}`,hm=`#define PHONG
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
}`,cm=`#define PHONG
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
}`,dm=`#define STANDARD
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
}`,um=`#define STANDARD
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
}`,fm=`#define TOON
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
}`,pm=`#define TOON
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
}`,mm=`uniform float size;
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
}`,gm=`uniform vec3 diffuse;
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
}`,vm=`#include <common>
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
}`,_m=`uniform vec3 color;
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
}`,ym=`uniform float rotation;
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
}`,bm=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:Hu,alphahash_pars_fragment:Gu,alphamap_fragment:Vu,alphamap_pars_fragment:Wu,alphatest_fragment:ju,alphatest_pars_fragment:Xu,aomap_fragment:Zu,aomap_pars_fragment:qu,batching_pars_vertex:Yu,batching_vertex:Ku,begin_vertex:Ju,beginnormal_vertex:$u,bsdfs:Qu,iridescence_fragment:ef,bumpmap_pars_fragment:tf,clipping_planes_fragment:nf,clipping_planes_pars_fragment:sf,clipping_planes_pars_vertex:rf,clipping_planes_vertex:af,color_fragment:of,color_pars_fragment:lf,color_pars_vertex:hf,color_vertex:cf,common:df,cube_uv_reflection_fragment:uf,defaultnormal_vertex:ff,displacementmap_pars_vertex:pf,displacementmap_vertex:mf,emissivemap_fragment:gf,emissivemap_pars_fragment:vf,colorspace_fragment:_f,colorspace_pars_fragment:yf,envmap_fragment:bf,envmap_common_pars_fragment:xf,envmap_pars_fragment:Sf,envmap_pars_vertex:wf,envmap_physical_pars_fragment:zf,envmap_vertex:Mf,fog_vertex:Tf,fog_pars_vertex:Ef,fog_fragment:Af,fog_pars_fragment:kf,gradientmap_pars_fragment:Rf,lightmap_pars_fragment:Cf,lights_lambert_fragment:If,lights_lambert_pars_fragment:Pf,lights_pars_begin:Df,lights_toon_fragment:Lf,lights_toon_pars_fragment:Uf,lights_phong_fragment:Nf,lights_phong_pars_fragment:Ff,lights_physical_fragment:Of,lights_physical_pars_fragment:Bf,lights_fragment_begin:Hf,lights_fragment_maps:Gf,lights_fragment_end:Vf,logdepthbuf_fragment:Wf,logdepthbuf_pars_fragment:jf,logdepthbuf_pars_vertex:Xf,logdepthbuf_vertex:Zf,map_fragment:qf,map_pars_fragment:Yf,map_particle_fragment:Kf,map_particle_pars_fragment:Jf,metalnessmap_fragment:$f,metalnessmap_pars_fragment:Qf,morphinstance_vertex:ep,morphcolor_vertex:tp,morphnormal_vertex:np,morphtarget_pars_vertex:ip,morphtarget_vertex:sp,normal_fragment_begin:rp,normal_fragment_maps:ap,normal_pars_fragment:op,normal_pars_vertex:lp,normal_vertex:hp,normalmap_pars_fragment:cp,clearcoat_normal_fragment_begin:dp,clearcoat_normal_fragment_maps:up,clearcoat_pars_fragment:fp,iridescence_pars_fragment:pp,opaque_fragment:mp,packing:gp,premultiplied_alpha_fragment:vp,project_vertex:_p,dithering_fragment:yp,dithering_pars_fragment:bp,roughnessmap_fragment:xp,roughnessmap_pars_fragment:Sp,shadowmap_pars_fragment:wp,shadowmap_pars_vertex:Mp,shadowmap_vertex:Tp,shadowmask_pars_fragment:Ep,skinbase_vertex:Ap,skinning_pars_vertex:kp,skinning_vertex:Rp,skinnormal_vertex:Cp,specularmap_fragment:Ip,specularmap_pars_fragment:Pp,tonemapping_fragment:Dp,tonemapping_pars_fragment:zp,transmission_fragment:Lp,transmission_pars_fragment:Up,uv_pars_fragment:Np,uv_pars_vertex:Fp,uv_vertex:Op,worldpos_vertex:Bp,background_vert:Hp,background_frag:Gp,backgroundCube_vert:Vp,backgroundCube_frag:Wp,cube_vert:jp,cube_frag:Xp,depth_vert:Zp,depth_frag:qp,distanceRGBA_vert:Yp,distanceRGBA_frag:Kp,equirect_vert:Jp,equirect_frag:$p,linedashed_vert:Qp,linedashed_frag:em,meshbasic_vert:tm,meshbasic_frag:nm,meshlambert_vert:im,meshlambert_frag:sm,meshmatcap_vert:rm,meshmatcap_frag:am,meshnormal_vert:om,meshnormal_frag:lm,meshphong_vert:hm,meshphong_frag:cm,meshphysical_vert:dm,meshphysical_frag:um,meshtoon_vert:fm,meshtoon_frag:pm,points_vert:mm,points_frag:gm,shadow_vert:vm,shadow_frag:_m,sprite_vert:ym,sprite_frag:bm},pe={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Ge(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},kn={basic:{uniforms:Dt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Dt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new qe(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Dt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Dt([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Dt([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new qe(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Dt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Dt([pe.points,pe.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Dt([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Dt([pe.common,pe.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Dt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Dt([pe.sprite,pe.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Dt([pe.common,pe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Dt([pe.lights,pe.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};kn.physical={uniforms:Dt([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var Hr={r:0,b:0,g:0},vi=new gn,xm=new ct;function Sm(e,t,n,i,s,r,o){let a=new qe(0),l=r===!0?0:1,h,c,d=null,u=0,m=null;function y(b){let T=b.isScene===!0?b.background:null;if(T&&T.isTexture)T=(b.backgroundBlurriness>0?n:t).get(T);return T}function _(b){let T=!1,P=y(b);if(P===null)f(a,l);else if(P&&P.isColor)f(P,1),T=!0;let k=e.xr.getEnvironmentBlendMode();if(k==="additive")i.buffers.color.setClear(0,0,0,1,o);else if(k==="alpha-blend")i.buffers.color.setClear(0,0,0,0,o);if(e.autoClear||T)i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function p(b,T){let P=y(T);if(P&&(P.isCubeTexture||P.mapping===_s)){if(c===void 0)c=new xt(new ts(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:fi(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(k,I,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c);if(vi.copy(T.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1)vi.y*=-1,vi.z*=-1;if(c.material.uniforms.envMap.value=P,c.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xm.makeRotationFromEuler(vi)),c.material.toneMapped=Ke.getTransfer(P.colorSpace)!==dt,d!==P||u!==P.version||m!==e.toneMapping)c.material.needsUpdate=!0,d=P,u=P.version,m=e.toneMapping;c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)}else if(P&&P.isTexture){if(h===void 0)h=new xt(new pi(2,2),new hn({name:"BackgroundMaterial",uniforms:fi(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h);if(h.material.uniforms.t2D.value=P,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.toneMapped=Ke.getTransfer(P.colorSpace)!==dt,P.matrixAutoUpdate===!0)P.updateMatrix();if(h.material.uniforms.uvTransform.value.copy(P.matrix),d!==P||u!==P.version||m!==e.toneMapping)h.material.needsUpdate=!0,d=P,u=P.version,m=e.toneMapping;h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)}}function f(b,T){b.getRGB(Hr,Po(e)),i.buffers.color.setClear(Hr.r,Hr.g,Hr.b,T,o)}function E(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(h!==void 0)h.geometry.dispose(),h.material.dispose(),h=void 0}return{getClearColor:function(){return a},setClearColor:function(b,T=1){a.set(b),l=T,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,f(a,l)},render:_,addToRenderList:p,dispose:E}}function wm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(x,R,B,V,N){let Y=!1,W=d(V,B,R);if(r!==W)r=W,h(r.object);if(Y=m(x,V,B,N),Y)y(x,V,B,N);if(N!==null)t.update(N,e.ELEMENT_ARRAY_BUFFER);if(Y||o){if(o=!1,T(x,R,B,V),N!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(N).buffer)}}function l(){return e.createVertexArray()}function h(x){return e.bindVertexArray(x)}function c(x){return e.deleteVertexArray(x)}function d(x,R,B){let V=B.wireframe===!0,N=i[x.id];if(N===void 0)N={},i[x.id]=N;let Y=N[R.id];if(Y===void 0)Y={},N[R.id]=Y;let W=Y[V];if(W===void 0)W=u(l()),Y[V]=W;return W}function u(x){let R=[],B=[],V=[];for(let N=0;N<n;N++)R[N]=0,B[N]=0,V[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:B,attributeDivisors:V,object:x,attributes:{},index:null}}function m(x,R,B,V){let N=r.attributes,Y=R.attributes,W=0,te=B.getAttributes();for(let A in te)if(te[A].location>=0){let X=N[A],re=Y[A];if(re===void 0){if(A==="instanceMatrix"&&x.instanceMatrix)re=x.instanceMatrix;if(A==="instanceColor"&&x.instanceColor)re=x.instanceColor}if(X===void 0)return!0;if(X.attribute!==re)return!0;if(re&&X.data!==re.data)return!0;W++}if(r.attributesNum!==W)return!0;if(r.index!==V)return!0;return!1}function y(x,R,B,V){let N={},Y=R.attributes,W=0,te=B.getAttributes();for(let A in te)if(te[A].location>=0){let X=Y[A];if(X===void 0){if(A==="instanceMatrix"&&x.instanceMatrix)X=x.instanceMatrix;if(A==="instanceColor"&&x.instanceColor)X=x.instanceColor}let re={};if(re.attribute=X,X&&X.data)re.data=X.data;N[A]=re,W++}r.attributes=N,r.attributesNum=W,r.index=V}function _(){let x=r.newAttributes;for(let R=0,B=x.length;R<B;R++)x[R]=0}function p(x){f(x,0)}function f(x,R){let B=r.newAttributes,V=r.enabledAttributes,N=r.attributeDivisors;if(B[x]=1,V[x]===0)e.enableVertexAttribArray(x),V[x]=1;if(N[x]!==R)e.vertexAttribDivisor(x,R),N[x]=R}function E(){let x=r.newAttributes,R=r.enabledAttributes;for(let B=0,V=R.length;B<V;B++)if(R[B]!==x[B])e.disableVertexAttribArray(B),R[B]=0}function b(x,R,B,V,N,Y,W){if(W===!0)e.vertexAttribIPointer(x,R,B,N,Y);else e.vertexAttribPointer(x,R,B,V,N,Y)}function T(x,R,B,V){_();let N=V.attributes,Y=B.getAttributes(),W=R.defaultAttributeValues;for(let te in Y){let A=Y[te];if(A.location>=0){let q=N[te];if(q===void 0){if(te==="instanceMatrix"&&x.instanceMatrix)q=x.instanceMatrix;if(te==="instanceColor"&&x.instanceColor)q=x.instanceColor}if(q!==void 0){let X=q.normalized,re=q.itemSize,ie=t.get(q);if(ie===void 0)continue;let{buffer:Re,type:ue,bytesPerElement:F}=ie,J=ue===e.INT||ue===e.UNSIGNED_INT||q.gpuType===Ga;if(q.isInterleavedBufferAttribute){let Q=q.data,fe=Q.stride,Ae=q.offset;if(Q.isInstancedInterleavedBuffer){for(let ke=0;ke<A.locationSize;ke++)f(A.location+ke,Q.meshPerAttribute);if(x.isInstancedMesh!==!0&&V._maxInstanceCount===void 0)V._maxInstanceCount=Q.meshPerAttribute*Q.count}else for(let ke=0;ke<A.locationSize;ke++)p(A.location+ke);e.bindBuffer(e.ARRAY_BUFFER,Re);for(let ke=0;ke<A.locationSize;ke++)b(A.location+ke,re/A.locationSize,ue,X,fe*F,(Ae+re/A.locationSize*ke)*F,J)}else{if(q.isInstancedBufferAttribute){for(let Q=0;Q<A.locationSize;Q++)f(A.location+Q,q.meshPerAttribute);if(x.isInstancedMesh!==!0&&V._maxInstanceCount===void 0)V._maxInstanceCount=q.meshPerAttribute*q.count}else for(let Q=0;Q<A.locationSize;Q++)p(A.location+Q);e.bindBuffer(e.ARRAY_BUFFER,Re);for(let Q=0;Q<A.locationSize;Q++)b(A.location+Q,re/A.locationSize,ue,X,re*F,re/A.locationSize*Q*F,J)}}else if(W!==void 0){let X=W[te];if(X!==void 0)switch(X.length){case 2:e.vertexAttrib2fv(A.location,X);break;case 3:e.vertexAttrib3fv(A.location,X);break;case 4:e.vertexAttrib4fv(A.location,X);break;default:e.vertexAttrib1fv(A.location,X)}}}}E()}function P(){O();for(let x in i){let R=i[x];for(let B in R){let V=R[B];for(let N in V)c(V[N].object),delete V[N];delete R[B]}delete i[x]}}function k(x){if(i[x.id]===void 0)return;let R=i[x.id];for(let B in R){let V=R[B];for(let N in V)c(V[N].object),delete V[N];delete R[B]}delete i[x.id]}function I(x){for(let R in i){let B=i[R];if(B[x.id]===void 0)continue;let V=B[x.id];for(let N in V)c(V[N].object),delete V[N];delete B[x.id]}}function O(){if(S(),o=!0,r===s)return;r=s,h(r.object)}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:k,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:p,disableUnusedAttributes:E}}function Mm(e,t,n){let i;function s(h){i=h}function r(h,c){e.drawArrays(i,h,c),n.update(c,i,1)}function o(h,c,d){if(d===0)return;e.drawArraysInstanced(i,h,c,d),n.update(c,i,d)}function a(h,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,d);let m=0;for(let y=0;y<d;y++)m+=c[y];n.update(m,i,1)}function l(h,c,d,u){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let y=0;y<h.length;y++)o(h[y],c[y],u[y]);else{m.multiDrawArraysInstancedWEBGL(i,h,0,c,0,u,0,d);let y=0;for(let _=0;_<d;_++)y+=c[_]*u[_];n.update(y,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Tm(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){if(I!==nn&&i.convert(I)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function a(I){let O=I===xs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(I!==ei&&i.convert(I)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==En&&!O)return!1;return!0}function l(I){if(I==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";I="mediump"}if(I==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let h=n.precision!==void 0?n.precision:"highp",c=l(h);if(c!==h)console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c;let d=n.logarithmicDepthBuffer===!0,u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),E=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),T=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),P=y>0,k=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:y,maxTextureSize:_,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:E,maxVaryings:b,maxFragmentUniforms:T,vertexTextures:P,maxSamples:k}}function Em(e){let t=this,n=null,i=0,s=!1,r=!1,o=new mn,a=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||i!==0||s;return s=u,i=d.length,m},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=c(d,u,0)},this.setState=function(d,u,m){let{clippingPlanes:y,clipIntersection:_,clipShadows:p}=d,f=e.get(d);if(!s||y===null||y.length===0||r&&!p)if(r)c(null);else h();else{let E=r?0:i,b=E*4,T=f.clippingState||null;l.value=T,T=c(y,u,b,m);for(let P=0;P!==b;++P)T[P]=n[P];f.clippingState=T,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function h(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function c(d,u,m,y){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=l.value,y!==!0||p===null){let f=m+_*4,E=u.matrixWorldInverse;if(a.getNormalMatrix(E),p===null||p.length<f)p=new Float32Array(f);for(let b=0,T=m;b!==_;++b,T+=4)o.copy(d[b]).applyMatrix4(E,a),o.normal.toArray(p,T),p[T+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function Am(e){let t=new WeakMap;function n(o,a){if(a===Xi)o.mapping=ji;else if(a===xr)o.mapping=ci;return o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Xi||a===xr)if(t.has(o)){let l=t.get(o).texture;return n(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new zo(l.height);return h.fromEquirectangularTexture(e,o),t.set(o,h),o.addEventListener("dispose",s),n(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);if(l!==void 0)t.delete(a),l.dispose()}function r(){t=new WeakMap}return{get:i,dispose:r}}var rs=4,mc=[0.125,0.215,0.35,0.446,0.526,0.582],bi=20,$o=new Zo,gc=new qe,Qo=null,el=0,tl=0,nl=!1,yi=(1+Math.sqrt(5))/2,ss=1/yi,vc=[new D(-yi,ss,0),new D(yi,ss,0),new D(-ss,0,yi),new D(ss,0,yi),new D(0,yi,-ss),new D(0,yi,ss),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],km=new D;class Us{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:o=km}=s;Qo=this._renderer.getRenderTarget(),el=this._renderer.getActiveCubeFace(),tl=this._renderer.getActiveMipmapLevel(),nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let a=this._allocateTargets();if(a.depthBuffer=!0,this._sceneToCubeUV(e,n,i,a,o),t>0)this._blur(a,0,0,t);return this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=bc(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=yc(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qo,el,tl),this._renderer.xr.enabled=nl,e.scissorTest=!1,Gr(e,0,0,e.width,e.height)}_fromTexture(e,t){if(e.mapping===ji||e.mapping===ci)this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);Qo=this._renderer.getRenderTarget(),el=this._renderer.getActiveCubeFace(),tl=this._renderer.getActiveMipmapLevel(),nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:xs,format:nn,colorSpace:Ms,depthBuffer:!1},i=_c(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=_c(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rm(s)),this._blurMaterial=Cm(s,e,t)}return i}_compileMaterial(e){let t=new xt(this._lodPlanes[0],e);this._renderer.compile(t,$o)}_sceneToCubeUV(e,t,n,i,s){let a=new Ot(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,{autoClear:d,toneMapping:u}=c;if(c.getClearColor(gc),c.toneMapping=vn,c.autoClear=!1,c.state.buffers.depth.getReversed())c.setRenderTarget(i),c.clearDepth(),c.setRenderTarget(null);let y=new es({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),_=new xt(new ts,y),p=!1,f=e.background;if(f){if(f.isColor)y.color.copy(f),e.background=null,p=!0}else y.color.copy(gc),p=!0;for(let E=0;E<6;E++){let b=E%3;if(b===0)a.up.set(0,l[E],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+h[E],s.y,s.z);else if(b===1)a.up.set(0,0,l[E]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+h[E],s.z);else a.up.set(0,l[E],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+h[E]);let T=this._cubeSize;if(Gr(i,b*T,E>2?T:0,T,T),c.setRenderTarget(i),p)c.render(_,a);c.render(e,a)}_.geometry.dispose(),_.material.dispose(),c.toneMapping=u,c.autoClear=d,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ji||e.mapping===ci;if(i){if(this._cubemapMaterial===null)this._cubemapMaterial=bc();this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=yc();let s=i?this._cubemapMaterial:this._equirectMaterial,r=new xt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let a=this._cubeSize;Gr(t,0,0,3*a,2*a),n.setRenderTarget(t),n.render(r,$o)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=vc[(i-s-1)%vc.length];this._blur(e,s-1,s,r,o)}t.autoClear=n}_blur(e,t,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,r,o){let a=this._renderer,l=this._blurMaterial;if(r!=="latitudinal"&&r!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let h=3,c=new xt(this._lodPlanes[i],l),d=l.uniforms,u=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*bi-1),y=s/m,_=isFinite(s)?1+Math.floor(h*y):bi;if(_>bi)console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${bi}`);let p=[],f=0;for(let k=0;k<bi;++k){let I=k/y,O=Math.exp(-I*I/2);if(p.push(O),k===0)f+=O;else if(k<_)f+=2*O}for(let k=0;k<p.length;k++)p[k]=p[k]/f;if(d.envMap.value=e.texture,d.samples.value=_,d.weights.value=p,d.latitudinal.value=r==="latitudinal",o)d.poleAxis.value=o;let{_lodMax:E}=this;d.dTheta.value=m,d.mipInt.value=E-n;let b=this._sizeLods[i],T=3*b*(i>E-rs?i-E+rs:0),P=4*(this._cubeSize-b);Gr(t,T,P,3*b,2*b),a.setRenderTarget(t),a.render(c,$o)}}function Rm(e){let t=[],n=[],i=[],s=e,r=e-rs+1+mc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);n.push(a);let l=1/a;if(o>e-rs)l=mc[o-e+rs-1];else if(o===0)l=0;i.push(l);let h=1/(a-2),c=-h,d=1+h,u=[c,c,d,c,d,d,c,c,d,d,c,d],m=6,y=6,_=3,p=2,f=1,E=new Float32Array(_*y*m),b=new Float32Array(p*y*m),T=new Float32Array(f*y*m);for(let k=0;k<m;k++){let I=k%3*2/3-1,O=k>2?0:-1,S=[I,O,0,I+0.6666666666666666,O,0,I+0.6666666666666666,O+1,0,I,O,0,I+0.6666666666666666,O+1,0,I,O+1,0];E.set(S,_*y*k),b.set(u,p*y*k);let x=[k,k,k,k,k,k];T.set(x,f*y*k)}let P=new Zt;if(P.setAttribute("position",new st(E,_)),P.setAttribute("uv",new st(b,p)),P.setAttribute("faceIndex",new st(T,f)),t.push(P),s>rs)s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function _c(e,t,n){let i=new Fn(e,t,n);return i.texture.mapping=_s,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Gr(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function Cm(e,t,n){let i=new Float32Array(bi),s=new D(0,1,0);return new hn({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rl(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function yc(){return new hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rl(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function bc(){return new hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function rl(){return`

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
	`}function Im(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){let l=a.mapping,h=l===Xi||l===xr,c=l===ji||l===ci;if(h||c){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u){if(n===null)n=new Us(e);return d=h?n.fromEquirectangular(a,d):n.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture}else if(d!==void 0)return d.texture;else{let m=a.image;if(h&&m&&m.height>0||c&&m&&s(m)){if(n===null)n=new Us(e);return d=h?n.fromEquirectangular(a):n.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let l=0,h=6;for(let c=0;c<h;c++)if(a[c]!==void 0)l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=t.get(l);if(h!==void 0)t.delete(l),h.dispose()}function o(){if(t=new WeakMap,n!==null)n.dispose(),n=null}return{get:i,dispose:o}}function Pm(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Gi("THREE.WebGLRenderer: "+i+" extension not supported.");return s}}}function Dm(e,t,n,i){let s={},r=new WeakMap;function o(d){let u=d.target;if(u.index!==null)t.remove(u.index);for(let y in u.attributes)t.remove(u.attributes[y]);u.removeEventListener("dispose",o),delete s[u.id];let m=r.get(u);if(m)t.remove(m),r.delete(u);if(i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0)delete u._maxInstanceCount;n.memory.geometries--}function a(d,u){if(s[u.id]===!0)return u;return u.addEventListener("dispose",o),s[u.id]=!0,n.memory.geometries++,u}function l(d){let u=d.attributes;for(let m in u)t.update(u[m],e.ARRAY_BUFFER)}function h(d){let u=[],m=d.index,y=d.attributes.position,_=0;if(m!==null){let E=m.array;_=m.version;for(let b=0,T=E.length;b<T;b+=3){let P=E[b+0],k=E[b+1],I=E[b+2];u.push(P,k,k,I,I,P)}}else if(y!==void 0){let E=y.array;_=y.version;for(let b=0,T=E.length/3-1;b<T;b+=3){let P=b+0,k=b+1,I=b+2;u.push(P,k,k,I,I,P)}}else return;let p=new((Ro(u))?Cr:Rr)(u,1);p.version=_;let f=r.get(d);if(f)t.remove(f);r.set(d,p)}function c(d){let u=r.get(d);if(u){let m=d.index;if(m!==null){if(u.version<m.version)h(d)}}else h(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:c}}function zm(e,t,n){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,m){e.drawElements(i,m,r,u*o),n.update(m,i,1)}function h(u,m,y){if(y===0)return;e.drawElementsInstanced(i,m,r,u*o,y),n.update(m,i,y)}function c(u,m,y){if(y===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,u,0,y);let p=0;for(let f=0;f<y;f++)p+=m[f];n.update(p,i,1)}function d(u,m,y,_){if(y===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<u.length;f++)h(u[f]/o,m[f],_[f]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,r,u,0,_,0,y);let f=0;for(let E=0;E<y;E++)f+=m[E]*_[E];n.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function Lm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Um(e,t,n){let i=new WeakMap,s=new _t;function r(o,a,l){let h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=c!==void 0?c.length:0,u=i.get(a);if(u===void 0||u.count!==d){let S=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",S)};if(u!==void 0)u.texture.dispose();let m=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],b=0;if(m===!0)b=1;if(y===!0)b=2;if(_===!0)b=3;let T=a.attributes.position.count*b,P=1;if(T>t.maxTextureSize)P=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize;let k=new Float32Array(T*P*4*d),I=new kr(k,T,P,d);I.type=En,I.needsUpdate=!0;let O=b*4;for(let x=0;x<d;x++){let R=p[x],B=f[x],V=E[x],N=T*P*4*x;for(let Y=0;Y<R.count;Y++){let W=Y*O;if(m===!0)s.fromBufferAttribute(R,Y),k[N+W+0]=s.x,k[N+W+1]=s.y,k[N+W+2]=s.z,k[N+W+3]=0;if(y===!0)s.fromBufferAttribute(B,Y),k[N+W+4]=s.x,k[N+W+5]=s.y,k[N+W+6]=s.z,k[N+W+7]=0;if(_===!0)s.fromBufferAttribute(V,Y),k[N+W+8]=s.x,k[N+W+9]=s.y,k[N+W+10]=s.z,k[N+W+11]=V.itemSize===4?s.w:1}}u={count:d,texture:I,size:new Ge(T,P)},i.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let m=0;for(let _=0;_<h.length;_++)m+=h[_];let y=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",y),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function Nm(e,t,n,i){let s=new WeakMap;function r(l){let h=i.render.frame,c=l.geometry,d=t.get(l,c);if(s.get(d)!==h)t.update(d),s.set(d,h);if(l.isInstancedMesh){if(l.hasEventListener("dispose",a)===!1)l.addEventListener("dispose",a);if(s.get(l)!==h){if(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null)n.update(l.instanceColor,e.ARRAY_BUFFER);s.set(l,h)}}if(l.isSkinnedMesh){let u=l.skeleton;if(s.get(u)!==h)u.update(),s.set(u,h)}return d}function o(){s=new WeakMap}function a(l){let h=l.target;if(h.removeEventListener("dispose",a),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:r,dispose:o}}var Oc=new kt,xc=new Lr(1,1),Bc=new kr,Hc=new Es,Gc=new Pr,Sc=[],wc=[],Mc=new Float32Array(16),Tc=new Float32Array(9),Ec=new Float32Array(4);function as(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Sc[s];if(r===void 0)r=new Float32Array(s),Sc[s]=r;if(t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function St(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function wt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Wr(e,t){let n=wc[t];if(n===void 0)n=new Int32Array(t),wc[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Fm(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function Om(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(St(n,t))return;e.uniform2fv(this.addr,t),wt(n,t)}}function Bm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(St(n,t))return;e.uniform3fv(this.addr,t),wt(n,t)}}function Hm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(St(n,t))return;e.uniform4fv(this.addr,t),wt(n,t)}}function Gm(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(St(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),wt(n,t)}else{if(St(n,i))return;Ec.set(i),e.uniformMatrix2fv(this.addr,!1,Ec),wt(n,i)}}function Vm(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(St(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),wt(n,t)}else{if(St(n,i))return;Tc.set(i),e.uniformMatrix3fv(this.addr,!1,Tc),wt(n,i)}}function Wm(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(St(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),wt(n,t)}else{if(St(n,i))return;Mc.set(i),e.uniformMatrix4fv(this.addr,!1,Mc),wt(n,i)}}function jm(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function Xm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(St(n,t))return;e.uniform2iv(this.addr,t),wt(n,t)}}function Zm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(St(n,t))return;e.uniform3iv(this.addr,t),wt(n,t)}}function qm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(St(n,t))return;e.uniform4iv(this.addr,t),wt(n,t)}}function Ym(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function Km(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(St(n,t))return;e.uniform2uiv(this.addr,t),wt(n,t)}}function Jm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(St(n,t))return;e.uniform3uiv(this.addr,t),wt(n,t)}}function $m(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(St(n,t))return;e.uniform4uiv(this.addr,t),wt(n,t)}}function Qm(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)xc.compareFunction=Mo,r=xc;else r=Oc;n.setTexture2D(t||r,s)}function eg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Hc,s)}function tg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTextureCube(t||Gc,s)}function ng(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||Bc,s)}function ig(e){switch(e){case 5126:return Fm;case 35664:return Om;case 35665:return Bm;case 35666:return Hm;case 35674:return Gm;case 35675:return Vm;case 35676:return Wm;case 5124:case 35670:return jm;case 35667:case 35671:return Xm;case 35668:case 35672:return Zm;case 35669:case 35673:return qm;case 5125:return Ym;case 36294:return Km;case 36295:return Jm;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return Qm;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return ng}}function sg(e,t){e.uniform1fv(this.addr,t)}function rg(e,t){let n=as(t,this.size,2);e.uniform2fv(this.addr,n)}function ag(e,t){let n=as(t,this.size,3);e.uniform3fv(this.addr,n)}function og(e,t){let n=as(t,this.size,4);e.uniform4fv(this.addr,n)}function lg(e,t){let n=as(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function hg(e,t){let n=as(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function cg(e,t){let n=as(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function dg(e,t){e.uniform1iv(this.addr,t)}function ug(e,t){e.uniform2iv(this.addr,t)}function fg(e,t){e.uniform3iv(this.addr,t)}function pg(e,t){e.uniform4iv(this.addr,t)}function mg(e,t){e.uniform1uiv(this.addr,t)}function gg(e,t){e.uniform2uiv(this.addr,t)}function vg(e,t){e.uniform3uiv(this.addr,t)}function _g(e,t){e.uniform4uiv(this.addr,t)}function yg(e,t,n){let i=this.cache,s=t.length,r=Wr(n,s);if(!St(i,r))e.uniform1iv(this.addr,r),wt(i,r);for(let o=0;o!==s;++o)n.setTexture2D(t[o]||Oc,r[o])}function bg(e,t,n){let i=this.cache,s=t.length,r=Wr(n,s);if(!St(i,r))e.uniform1iv(this.addr,r),wt(i,r);for(let o=0;o!==s;++o)n.setTexture3D(t[o]||Hc,r[o])}function xg(e,t,n){let i=this.cache,s=t.length,r=Wr(n,s);if(!St(i,r))e.uniform1iv(this.addr,r),wt(i,r);for(let o=0;o!==s;++o)n.setTextureCube(t[o]||Gc,r[o])}function Sg(e,t,n){let i=this.cache,s=t.length,r=Wr(n,s);if(!St(i,r))e.uniform1iv(this.addr,r),wt(i,r);for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||Bc,r[o])}function wg(e){switch(e){case 5126:return sg;case 35664:return rg;case 35665:return ag;case 35666:return og;case 35674:return lg;case 35675:return hg;case 35676:return cg;case 5124:case 35670:return dg;case 35667:case 35671:return ug;case 35668:case 35672:return fg;case 35669:case 35673:return pg;case 5125:return mg;case 36294:return gg;case 36295:return vg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return xg;case 36289:case 36303:case 36311:case 36292:return Sg}}class Vc{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ig(t.type)}}class Wc{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wg(t.type)}}class jc{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,t[o.id],n)}}}var il=/(\w+)(\])?(\[|\.)?/g;function Ac(e,t){e.seq.push(t),e.map[t.id]=t}function Mg(e,t,n){let i=e.name,s=i.length;il.lastIndex=0;while(!0){let r=il.exec(i),o=il.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l)a=a|0;if(h===void 0||h==="["&&o+2===s){Ac(n,h===void 0?new Vc(a,e,t):new Wc(a,e,t));break}else{let d=n.map[a];if(d===void 0)d=new jc(a),Ac(n,d);n=d}}}class Ls{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);Mg(s,r,this)}}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let o=t[s],a=n[o.id];if(a.needsUpdate!==!1)o.setValue(e,a.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function kc(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Tg=37297,Eg=0;function Ag(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var Rc=new Ve;function kg(e){Ke._getMatrix(Rc,Ke.workingColorSpace,e);let t=`mat3( ${Rc.elements.map((n)=>n.toFixed(4))} )`;switch(Ke.getTransfer(e)){case wo:return[t,"LinearTransferOETF"];case dt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Cc(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+Ag(e.getShaderSource(t),a)}else return r}function Rg(e,t){let n=kg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function Cg(e,t){let n;switch(t){case Lh:n="Linear";break;case Uh:n="Reinhard";break;case Nh:n="Cineon";break;case Fh:n="ACESFilmic";break;case Bh:n="AgX";break;case Hh:n="Neutral";break;case Oh:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Vr=new D;function Ig(){Ke.getLuminanceCoefficients(Vr);let e=Vr.x.toFixed(4),t=Vr.y.toFixed(4),n=Vr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Pg(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zs).join(`
`)}function Dg(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function zg(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),o=r.name,a=1;if(r.type===e.FLOAT_MAT2)a=2;if(r.type===e.FLOAT_MAT3)a=3;if(r.type===e.FLOAT_MAT4)a=4;n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function zs(e){return e!==""}function Ic(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Pc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function sl(e){return e.replace(Lg,Ng)}var Ug=new Map;function Ng(e,t){let n=We[t];if(n===void 0){let i=Ug.get(t);if(i!==void 0)n=We[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw Error("Can not resolve #include <"+t+">")}return sl(n)}var Fg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dc(e){return e.replace(Fg,Og)}function Og(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zc(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}function Bg(e){let t="SHADOWMAP_TYPE_BASIC";if(e.shadowMapType===Fa)t="SHADOWMAP_TYPE_PCF";else if(e.shadowMapType===ph)t="SHADOWMAP_TYPE_PCF_SOFT";else if(e.shadowMapType===Mn)t="SHADOWMAP_TYPE_VSM";return t}function Hg(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case ji:case ci:t="ENVMAP_TYPE_CUBE";break;case _s:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Gg(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case ci:t="ENVMAP_MODE_REFRACTION";break}return t}function Vg(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Ph:t="ENVMAP_BLENDING_MULTIPLY";break;case Dh:t="ENVMAP_BLENDING_MIX";break;case zh:t="ENVMAP_BLENDING_ADD";break}return t}function Wg(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function jg(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:o,fragmentShader:a}=n,l=Bg(n),h=Hg(n),c=Gg(n),d=Vg(n),u=Wg(n),m=Pg(n),y=Dg(r),_=s.createProgram(),p,f,E=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(zs).join(`
`),p.length>0)p+=`
`;if(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(zs).join(`
`),f.length>0)f+=`
`}else p=[zc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(zs).join(`
`),f=[zc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==vn?"#define TONE_MAPPING":"",n.toneMapping!==vn?We.tonemapping_pars_fragment:"",n.toneMapping!==vn?Cg("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,Rg("linearToOutputTexel",n.outputColorSpace),Ig(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(zs).join(`
`);if(o=sl(o),o=Ic(o,n),o=Pc(o,n),a=sl(a),a=Ic(a,n),a=Pc(a,n),o=Dc(o),a=Dc(a),n.isRawShaderMaterial!==!0)E=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",n.glslVersion===To?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===To?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f;let b=E+p+o,T=E+f+a,P=kc(s,s.VERTEX_SHADER,b),k=kc(s,s.FRAGMENT_SHADER,T);if(s.attachShader(_,P),s.attachShader(_,k),n.index0AttributeName!==void 0)s.bindAttribLocation(_,0,n.index0AttributeName);else if(n.morphTargets===!0)s.bindAttribLocation(_,0,"position");s.linkProgram(_);function I(R){if(e.debug.checkShaderErrors){let B=s.getProgramInfoLog(_)||"",V=s.getShaderInfoLog(P)||"",N=s.getShaderInfoLog(k)||"",Y=B.trim(),W=V.trim(),te=N.trim(),A=!0,q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(A=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,_,P,k);else{let X=Cc(s,P,"vertex"),re=Cc(s,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+Y+`
`+X+`
`+re)}else if(Y!=="")console.warn("THREE.WebGLProgram: Program Info Log:",Y);else if(W===""||te==="")q=!1;if(q)R.diagnostics={runnable:A,programLog:Y,vertexShader:{log:W,prefix:p},fragmentShader:{log:te,prefix:f}}}s.deleteShader(P),s.deleteShader(k),O=new Ls(s,_),S=zg(s,_)}let O;this.getUniforms=function(){if(O===void 0)I(this);return O};let S;this.getAttributes=function(){if(S===void 0)I(this);return S};let x=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(x===!1)x=s.getProgramParameter(_,Tg);return x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Eg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=k,this}var Xg=0;class Xc{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let{vertexShader:t,fragmentShader:n}=e,i=this._getShaderStage(t),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);if(r.has(i)===!1)r.add(i),i.usedTimes++;if(r.has(s)===!1)r.add(s),s.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Zc(e),t.set(e,n);return n}}class Zc{constructor(e){this.id=Xg++,this.code=e,this.usedTimes=0}}function Zg(e,t,n,i,s,r,o){let a=new ks,l=new Xc,h=new Set,c=[],{logarithmicDepthBuffer:d,vertexTextures:u,precision:m}=s,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){if(h.add(S),S===0)return"uv";return`uv${S}`}function p(S,x,R,B,V){let N=B.fog,Y=V.geometry,W=S.isMeshStandardMaterial?B.environment:null,te=(S.isMeshStandardMaterial?n:t).get(S.envMap||W),A=!!te&&te.mapping===_s?te.image.height:null,q=y[S.type];if(S.precision!==null){if(m=s.getMaxPrecision(S.precision),m!==S.precision)console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead.")}let X=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,re=X!==void 0?X.length:0,ie=0;if(Y.morphAttributes.position!==void 0)ie=1;if(Y.morphAttributes.normal!==void 0)ie=2;if(Y.morphAttributes.color!==void 0)ie=3;let Re,ue,F,J;if(q){let rt=kn[q];Re=rt.vertexShader,ue=rt.fragmentShader}else Re=S.vertexShader,ue=S.fragmentShader,l.update(S),F=l.getVertexShaderID(S),J=l.getFragmentShaderID(S);let Q=e.getRenderTarget(),fe=e.state.buffers.depth.getReversed(),Ae=V.isInstancedMesh===!0,ke=V.isBatchedMesh===!0,le=!!S.map,M=!!S.matcap,Se=!!te,Pe=!!S.aoMap,ze=!!S.lightMap,me=!!S.bumpMap,et=!!S.normalMap,j=!!S.displacementMap,ne=!!S.emissiveMap,Le=!!S.metalnessMap,je=!!S.roughnessMap,$e=S.anisotropy>0,w=S.clearcoat>0,g=S.dispersion>0,U=S.iridescence>0,K=S.sheen>0,se=S.transmission>0,Z=$e&&!!S.anisotropyMap,be=w&&!!S.clearcoatMap,ce=w&&!!S.clearcoatNormalMap,Ee=w&&!!S.clearcoatRoughnessMap,Fe=U&&!!S.iridescenceMap,he=U&&!!S.iridescenceThicknessMap,_e=K&&!!S.sheenColorMap,Ce=K&&!!S.sheenRoughnessMap,Ie=!!S.specularMap,ye=!!S.specularColorMap,Xe=!!S.specularIntensityMap,C=se&&!!S.transmissionMap,ge=se&&!!S.thicknessMap,de=!!S.gradientMap,we=!!S.alphaMap,ae=S.alphaTest>0,ee=!!S.alphaHash,Te=!!S.extensions,He=vn;if(S.toneMapped){if(Q===null||Q.isXRRenderTarget===!0)He=e.toneMapping}let lt={shaderID:q,shaderType:S.type,shaderName:S.name,vertexShader:Re,fragmentShader:ue,defines:S.defines,customVertexShaderID:F,customFragmentShaderID:J,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:ke,batchingColor:ke&&V._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&V.instanceColor!==null,instancingMorph:Ae&&V.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Q===null?e.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ms,alphaToCoverage:!!S.alphaToCoverage,map:le,matcap:M,envMap:Se,envMapMode:Se&&te.mapping,envMapCubeUVHeight:A,aoMap:Pe,lightMap:ze,bumpMap:me,normalMap:et,displacementMap:u&&j,emissiveMap:ne,normalMapObjectSpace:et&&S.normalMapType===tc,normalMapTangentSpace:et&&S.normalMapType===ec,metalnessMap:Le,roughnessMap:je,anisotropy:$e,anisotropyMap:Z,clearcoat:w,clearcoatMap:be,clearcoatNormalMap:ce,clearcoatRoughnessMap:Ee,dispersion:g,iridescence:U,iridescenceMap:Fe,iridescenceThicknessMap:he,sheen:K,sheenColorMap:_e,sheenRoughnessMap:Ce,specularMap:Ie,specularColorMap:ye,specularIntensityMap:Xe,transmission:se,transmissionMap:C,thicknessMap:ge,gradientMap:de,opaque:S.transparent===!1&&S.blending===gs&&S.alphaToCoverage===!1,alphaMap:we,alphaTest:ae,alphaHash:ee,combine:S.combine,mapUv:le&&_(S.map.channel),aoMapUv:Pe&&_(S.aoMap.channel),lightMapUv:ze&&_(S.lightMap.channel),bumpMapUv:me&&_(S.bumpMap.channel),normalMapUv:et&&_(S.normalMap.channel),displacementMapUv:j&&_(S.displacementMap.channel),emissiveMapUv:ne&&_(S.emissiveMap.channel),metalnessMapUv:Le&&_(S.metalnessMap.channel),roughnessMapUv:je&&_(S.roughnessMap.channel),anisotropyMapUv:Z&&_(S.anisotropyMap.channel),clearcoatMapUv:be&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:ce&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:he&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&_(S.sheenRoughnessMap.channel),specularMapUv:Ie&&_(S.specularMap.channel),specularColorMapUv:ye&&_(S.specularColorMap.channel),specularIntensityMapUv:Xe&&_(S.specularIntensityMap.channel),transmissionMapUv:C&&_(S.transmissionMap.channel),thicknessMapUv:ge&&_(S.thicknessMap.channel),alphaMapUv:we&&_(S.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(et||$e),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!Y.attributes.uv&&(le||we),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:fe,skinning:V.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:ie,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:He,decodeVideoTexture:le&&S.map.isVideoTexture===!0&&Ke.getTransfer(S.map.colorSpace)===dt,decodeVideoTextureEmissive:ne&&S.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(S.emissiveMap.colorSpace)===dt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Pt,flipSided:S.side===tn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Te&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&S.extensions.multiDraw===!0||ke)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return lt.vertexUv1s=h.has(1),lt.vertexUv2s=h.has(2),lt.vertexUv3s=h.has(3),h.clear(),lt}function f(S){let x=[];if(S.shaderID)x.push(S.shaderID);else x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID);if(S.defines!==void 0)for(let R in S.defines)x.push(R),x.push(S.defines[R]);if(S.isRawShaderMaterial===!1)E(x,S),b(x,S),x.push(e.outputColorSpace);return x.push(S.customProgramCacheKey),x.join()}function E(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function b(S,x){if(a.disableAll(),x.supportsVertexTextures)a.enable(0);if(x.instancing)a.enable(1);if(x.instancingColor)a.enable(2);if(x.instancingMorph)a.enable(3);if(x.matcap)a.enable(4);if(x.envMap)a.enable(5);if(x.normalMapObjectSpace)a.enable(6);if(x.normalMapTangentSpace)a.enable(7);if(x.clearcoat)a.enable(8);if(x.iridescence)a.enable(9);if(x.alphaTest)a.enable(10);if(x.vertexColors)a.enable(11);if(x.vertexAlphas)a.enable(12);if(x.vertexUv1s)a.enable(13);if(x.vertexUv2s)a.enable(14);if(x.vertexUv3s)a.enable(15);if(x.vertexTangents)a.enable(16);if(x.anisotropy)a.enable(17);if(x.alphaHash)a.enable(18);if(x.batching)a.enable(19);if(x.dispersion)a.enable(20);if(x.batchingColor)a.enable(21);if(x.gradientMap)a.enable(22);if(S.push(a.mask),a.disableAll(),x.fog)a.enable(0);if(x.useFog)a.enable(1);if(x.flatShading)a.enable(2);if(x.logarithmicDepthBuffer)a.enable(3);if(x.reversedDepthBuffer)a.enable(4);if(x.skinning)a.enable(5);if(x.morphTargets)a.enable(6);if(x.morphNormals)a.enable(7);if(x.morphColors)a.enable(8);if(x.premultipliedAlpha)a.enable(9);if(x.shadowMapEnabled)a.enable(10);if(x.doubleSided)a.enable(11);if(x.flipSided)a.enable(12);if(x.useDepthPacking)a.enable(13);if(x.dithering)a.enable(14);if(x.transmission)a.enable(15);if(x.sheen)a.enable(16);if(x.opaque)a.enable(17);if(x.pointsUvs)a.enable(18);if(x.decodeVideoTexture)a.enable(19);if(x.decodeVideoTextureEmissive)a.enable(20);if(x.alphaToCoverage)a.enable(21);S.push(a.mask)}function T(S){let x=y[S.type],R;if(x){let B=kn[x];R=uc.clone(B.uniforms)}else R=S.uniforms;return R}function P(S,x){let R;for(let B=0,V=c.length;B<V;B++){let N=c[B];if(N.cacheKey===x){R=N,++R.usedTimes;break}}if(R===void 0)R=new jg(e,x,S,r),c.push(R);return R}function k(S){if(--S.usedTimes===0){let x=c.indexOf(S);c[x]=c[c.length-1],c.pop(),S.destroy()}}function I(S){l.remove(S)}function O(){l.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:T,acquireProgram:P,releaseProgram:k,releaseShaderCache:I,programs:c,dispose:O}}function qg(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);if(a===void 0)a={},e.set(o,a);return a}function i(o){e.delete(o)}function s(o,a,l){e.get(o)[a]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Yg(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Lc(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function Uc(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(d,u,m,y,_,p){let f=e[t];if(f===void 0)f={id:d.id,object:d,geometry:u,material:m,groupOrder:y,renderOrder:d.renderOrder,z:_,group:p},e[t]=f;else f.id=d.id,f.object=d,f.geometry=u,f.material=m,f.groupOrder=y,f.renderOrder=d.renderOrder,f.z=_,f.group=p;return t++,f}function a(d,u,m,y,_,p){let f=o(d,u,m,y,_,p);if(m.transmission>0)i.push(f);else if(m.transparent===!0)s.push(f);else n.push(f)}function l(d,u,m,y,_,p){let f=o(d,u,m,y,_,p);if(m.transmission>0)i.unshift(f);else if(m.transparent===!0)s.unshift(f);else n.unshift(f)}function h(d,u){if(n.length>1)n.sort(d||Yg);if(i.length>1)i.sort(u||Lc);if(s.length>1)s.sort(u||Lc)}function c(){for(let d=t,u=e.length;d<u;d++){let m=e[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:c,sort:h}}function Kg(){let e=new WeakMap;function t(i,s){let r=e.get(i),o;if(r===void 0)o=new Uc,e.set(i,[o]);else if(s>=r.length)o=new Uc,r.push(o);else o=r[s];return o}function n(){e=new WeakMap}return{get:t,dispose:n}}function Jg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new D,color:new qe};break;case"SpotLight":n={position:new D,direction:new D,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new D,color:new qe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new D,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":n={color:new qe,position:new D,halfWidth:new D,halfHeight:new D};break}return e[t.id]=n,n}}}function $g(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var Qg=0;function ev(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function tv(e){let t=new Jg,n=$g(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new D);let s=new D,r=new ct,o=new ct;function a(h){let c=0,d=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let m=0,y=0,_=0,p=0,f=0,E=0,b=0,T=0,P=0,k=0,I=0;h.sort(ev);for(let S=0,x=h.length;S<x;S++){let R=h[S],{color:B,intensity:V,distance:N}=R,Y=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)c+=B.r*V,d+=B.g*V,u+=B.b*V;else if(R.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(R.sh.coefficients[W],V);I++}else if(R.isDirectionalLight){let W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let te=R.shadow,A=n.get(R);A.shadowIntensity=te.intensity,A.shadowBias=te.bias,A.shadowNormalBias=te.normalBias,A.shadowRadius=te.radius,A.shadowMapSize=te.mapSize,i.directionalShadow[m]=A,i.directionalShadowMap[m]=Y,i.directionalShadowMatrix[m]=R.shadow.matrix,E++}i.directional[m]=W,m++}else if(R.isSpotLight){let W=t.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(B).multiplyScalar(V),W.distance=N,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,i.spot[_]=W;let te=R.shadow;if(R.map){if(i.spotLightMap[P]=R.map,P++,te.updateMatrices(R),R.castShadow)k++}if(i.spotLightMatrix[_]=te.matrix,R.castShadow){let A=n.get(R);A.shadowIntensity=te.intensity,A.shadowBias=te.bias,A.shadowNormalBias=te.normalBias,A.shadowRadius=te.radius,A.shadowMapSize=te.mapSize,i.spotShadow[_]=A,i.spotShadowMap[_]=Y,T++}_++}else if(R.isRectAreaLight){let W=t.get(R);W.color.copy(B).multiplyScalar(V),W.halfWidth.set(R.width*0.5,0,0),W.halfHeight.set(0,R.height*0.5,0),i.rectArea[p]=W,p++}else if(R.isPointLight){let W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){let te=R.shadow,A=n.get(R);A.shadowIntensity=te.intensity,A.shadowBias=te.bias,A.shadowNormalBias=te.normalBias,A.shadowRadius=te.radius,A.shadowMapSize=te.mapSize,A.shadowCameraNear=te.camera.near,A.shadowCameraFar=te.camera.far,i.pointShadow[y]=A,i.pointShadowMap[y]=Y,i.pointShadowMatrix[y]=R.shadow.matrix,b++}i.point[y]=W,y++}else if(R.isHemisphereLight){let W=t.get(R);W.skyColor.copy(R.color).multiplyScalar(V),W.groundColor.copy(R.groundColor).multiplyScalar(V),i.hemi[f]=W,f++}}if(p>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2;else i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2;i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=u;let O=i.hash;if(O.directionalLength!==m||O.pointLength!==y||O.spotLength!==_||O.rectAreaLength!==p||O.hemiLength!==f||O.numDirectionalShadows!==E||O.numPointShadows!==b||O.numSpotShadows!==T||O.numSpotMaps!==P||O.numLightProbes!==I)i.directional.length=m,i.spot.length=_,i.rectArea.length=p,i.point.length=y,i.hemi.length=f,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=T+P-k,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=k,i.numLightProbes=I,O.directionalLength=m,O.pointLength=y,O.spotLength=_,O.rectAreaLength=p,O.hemiLength=f,O.numDirectionalShadows=E,O.numPointShadows=b,O.numSpotShadows=T,O.numSpotMaps=P,O.numLightProbes=I,i.version=Qg++}function l(h,c){let d=0,u=0,m=0,y=0,_=0,p=c.matrixWorldInverse;for(let f=0,E=h.length;f<E;f++){let b=h[f];if(b.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),d++}else if(b.isSpotLight){let T=i.spot[m];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),m++}else if(b.isRectAreaLight){let T=i.rectArea[y];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),o.identity(),r.copy(b.matrixWorld),r.premultiply(p),o.extractRotation(r),T.halfWidth.set(b.width*0.5,0,0),T.halfHeight.set(0,b.height*0.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),y++}else if(b.isPointLight){let T=i.point[u];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),u++}else if(b.isHemisphereLight){let T=i.hemi[_];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:i}}function Nc(e){let t=new tv(e),n=[],i=[];function s(c){h.camera=c,n.length=0,i.length=0}function r(c){n.push(c)}function o(c){i.push(c)}function a(){t.setup(n)}function l(c){t.setupView(n,c)}let h={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function nv(e){let t=new WeakMap;function n(s,r=0){let o=t.get(s),a;if(o===void 0)a=new Nc(e),t.set(s,[a]);else if(r>=o.length)a=new Nc(e),o.push(a);else a=o[r];return a}function i(){t=new WeakMap}return{get:n,dispose:i}}var iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sv=`uniform sampler2D shadow_pass;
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
}`;function rv(e,t,n){let i=new zr,s=new Ge,r=new Ge,o=new _t,a=new Lo({depthPacking:Qh}),l=new Uo,h={},c=n.maxTextureSize,d={[$n]:tn,[tn]:$n,[Pt]:Pt},u=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:iv,fragmentShader:sv}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let y=new Zt;y.setAttribute("position",new st(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let _=new xt(y,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fa;let f=this.type;this.render=function(k,I,O){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(k.length===0)return;let S=e.getRenderTarget(),x=e.getActiveCubeFace(),R=e.getActiveMipmapLevel(),B=e.state;if(B.setBlending(Qn),B.buffers.depth.getReversed()===!0)B.buffers.color.setClear(0,0,0,0);else B.buffers.color.setClear(1,1,1,1);B.buffers.depth.setTest(!0),B.setScissorTest(!1);let V=f!==Mn&&this.type===Mn,N=f===Mn&&this.type!==Mn;for(let Y=0,W=k.length;Y<W;Y++){let te=k[Y],A=te.shadow;if(A===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);let q=A.getFrameExtents();if(s.multiply(q),r.copy(A.mapSize),s.x>c||s.y>c){if(s.x>c)r.x=Math.floor(c/q.x),s.x=r.x*q.x,A.mapSize.x=r.x;if(s.y>c)r.y=Math.floor(c/q.y),s.y=r.y*q.y,A.mapSize.y=r.y}if(A.map===null||V===!0||N===!0){let re=this.type!==Mn?{minFilter:qi,magFilter:qi}:{};if(A.map!==null)A.map.dispose();A.map=new Fn(s.x,s.y,re),A.map.texture.name=te.name+".shadowMap",A.camera.updateProjectionMatrix()}e.setRenderTarget(A.map),e.clear();let X=A.getViewportCount();for(let re=0;re<X;re++){let ie=A.getViewport(re);o.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),B.viewport(o),A.updateMatrices(te,re),i=A.getFrustum(),T(I,O,A.camera,te,this.type)}if(A.isPointLightShadow!==!0&&this.type===Mn)E(A,O);A.needsUpdate=!1}f=this.type,p.needsUpdate=!1,e.setRenderTarget(S,x,R)};function E(k,I){let O=t.update(_);if(u.defines.VSM_SAMPLES!==k.blurSamples)u.defines.VSM_SAMPLES=k.blurSamples,m.defines.VSM_SAMPLES=k.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0;if(k.mapPass===null)k.mapPass=new Fn(s.x,s.y);u.uniforms.shadow_pass.value=k.map.texture,u.uniforms.resolution.value=k.mapSize,u.uniforms.radius.value=k.radius,e.setRenderTarget(k.mapPass),e.clear(),e.renderBufferDirect(I,null,O,u,_,null),m.uniforms.shadow_pass.value=k.mapPass.texture,m.uniforms.resolution.value=k.mapSize,m.uniforms.radius.value=k.radius,e.setRenderTarget(k.map),e.clear(),e.renderBufferDirect(I,null,O,m,_,null)}function b(k,I,O,S){let x=null,R=O.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(R!==void 0)x=R;else if(x=O.isPointLight===!0?l:a,e.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let B=x.uuid,V=I.uuid,N=h[B];if(N===void 0)N={},h[B]=N;let Y=N[V];if(Y===void 0)Y=x.clone(),N[V]=Y,I.addEventListener("dispose",P);x=Y}if(x.visible=I.visible,x.wireframe=I.wireframe,S===Mn)x.side=I.shadowSide!==null?I.shadowSide:I.side;else x.side=I.shadowSide!==null?I.shadowSide:d[I.side];if(x.alphaMap=I.alphaMap,x.alphaTest=I.alphaToCoverage===!0?0.5:I.alphaTest,x.map=I.map,x.clipShadows=I.clipShadows,x.clippingPlanes=I.clippingPlanes,x.clipIntersection=I.clipIntersection,x.displacementMap=I.displacementMap,x.displacementScale=I.displacementScale,x.displacementBias=I.displacementBias,x.wireframeLinewidth=I.wireframeLinewidth,x.linewidth=I.linewidth,O.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let B=e.properties.get(x);B.light=O}return x}function T(k,I,O,S,x){if(k.visible===!1)return;if(k.layers.test(I.layers)&&(k.isMesh||k.isLine||k.isPoints)){if((k.castShadow||k.receiveShadow&&x===Mn)&&(!k.frustumCulled||i.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,k.matrixWorld);let V=t.update(k),N=k.material;if(Array.isArray(N)){let Y=V.groups;for(let W=0,te=Y.length;W<te;W++){let A=Y[W],q=N[A.materialIndex];if(q&&q.visible){let X=b(k,q,S,x);k.onBeforeShadow(e,k,I,O,V,X,A),e.renderBufferDirect(O,null,V,X,k,A),k.onAfterShadow(e,k,I,O,V,X,A)}}}else if(N.visible){let Y=b(k,N,S,x);k.onBeforeShadow(e,k,I,O,V,Y,null),e.renderBufferDirect(O,null,V,Y,k,null),k.onAfterShadow(e,k,I,O,V,Y,null)}}}let B=k.children;for(let V=0,N=B.length;V<N;V++)T(B[V],I,O,S,x)}function P(k){k.target.removeEventListener("dispose",P);for(let O in h){let S=h[O],x=k.target.uuid;if(x in S)S[x].dispose(),delete S[x]}}}var av={[mr]:gr,[vr]:Wi,[_r]:br,[vs]:yr,[gr]:mr,[Wi]:vr,[br]:_r,[yr]:vs};function ov(e,t){function n(){let C=!1,ge=new _t,de=null,we=new _t(0,0,0,0);return{setMask:function(ae){if(de!==ae&&!C)e.colorMask(ae,ae,ae,ae),de=ae},setLocked:function(ae){C=ae},setClear:function(ae,ee,Te,He,lt){if(lt===!0)ae*=He,ee*=He,Te*=He;if(ge.set(ae,ee,Te,He),we.equals(ge)===!1)e.clearColor(ae,ee,Te,He),we.copy(ge)},reset:function(){C=!1,de=null,we.set(-1,0,0,0)}}}function i(){let C=!1,ge=!1,de=null,we=null,ae=null;return{setReversed:function(ee){if(ge!==ee){let Te=t.get("EXT_clip_control");if(ee)Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT);else Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT);ge=ee;let He=ae;ae=null,this.setClear(He)}},getReversed:function(){return ge},setTest:function(ee){if(ee)Q(e.DEPTH_TEST);else fe(e.DEPTH_TEST)},setMask:function(ee){if(de!==ee&&!C)e.depthMask(ee),de=ee},setFunc:function(ee){if(ge)ee=av[ee];if(we!==ee){switch(ee){case mr:e.depthFunc(e.NEVER);break;case gr:e.depthFunc(e.ALWAYS);break;case vr:e.depthFunc(e.LESS);break;case vs:e.depthFunc(e.LEQUAL);break;case _r:e.depthFunc(e.EQUAL);break;case yr:e.depthFunc(e.GEQUAL);break;case Wi:e.depthFunc(e.GREATER);break;case br:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}we=ee}},setLocked:function(ee){C=ee},setClear:function(ee){if(ae!==ee){if(ge)ee=1-ee;e.clearDepth(ee),ae=ee}},reset:function(){C=!1,de=null,we=null,ae=null,ge=!1}}}function s(){let C=!1,ge=null,de=null,we=null,ae=null,ee=null,Te=null,He=null,lt=null;return{setTest:function(rt){if(!C)if(rt)Q(e.STENCIL_TEST);else fe(e.STENCIL_TEST)},setMask:function(rt){if(ge!==rt&&!C)e.stencilMask(rt),ge=rt},setFunc:function(rt,Sn,wn){if(de!==rt||we!==Sn||ae!==wn)e.stencilFunc(rt,Sn,wn),de=rt,we=Sn,ae=wn},setOp:function(rt,Sn,wn){if(ee!==rt||Te!==Sn||He!==wn)e.stencilOp(rt,Sn,wn),ee=rt,Te=Sn,He=wn},setLocked:function(rt){C=rt},setClear:function(rt){if(lt!==rt)e.clearStencil(rt),lt=rt},reset:function(){C=!1,ge=null,de=null,we=null,ae=null,ee=null,Te=null,He=null,lt=null}}}let r=new n,o=new i,a=new s,l=new WeakMap,h=new WeakMap,c={},d={},u=new WeakMap,m=[],y=null,_=!1,p=null,f=null,E=null,b=null,T=null,P=null,k=null,I=new qe(0,0,0),O=0,S=!1,x=null,R=null,B=null,V=null,N=null,Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,te=0,A=e.getParameter(e.VERSION);if(A.indexOf("WebGL")!==-1)te=parseFloat(/^WebGL (\d)/.exec(A)[1]),W=te>=1;else if(A.indexOf("OpenGL ES")!==-1)te=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),W=te>=2;let q=null,X={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),Re=new _t().fromArray(re),ue=new _t().fromArray(ie);function F(C,ge,de,we){let ae=new Uint8Array(4),ee=e.createTexture();e.bindTexture(C,ee),e.texParameteri(C,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(C,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Te=0;Te<de;Te++)if(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)e.texImage3D(ge,0,e.RGBA,1,1,we,0,e.RGBA,e.UNSIGNED_BYTE,ae);else e.texImage2D(ge+Te,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ae);return ee}let J={};J[e.TEXTURE_2D]=F(e.TEXTURE_2D,e.TEXTURE_2D,1),J[e.TEXTURE_CUBE_MAP]=F(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[e.TEXTURE_2D_ARRAY]=F(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),J[e.TEXTURE_3D]=F(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(e.DEPTH_TEST),o.setFunc(vs),me(!1),et(Na),Q(e.CULL_FACE),Pe(Qn);function Q(C){if(c[C]!==!0)e.enable(C),c[C]=!0}function fe(C){if(c[C]!==!1)e.disable(C),c[C]=!1}function Ae(C,ge){if(d[C]!==ge){if(e.bindFramebuffer(C,ge),d[C]=ge,C===e.DRAW_FRAMEBUFFER)d[e.FRAMEBUFFER]=ge;if(C===e.FRAMEBUFFER)d[e.DRAW_FRAMEBUFFER]=ge;return!0}return!1}function ke(C,ge){let de=m,we=!1;if(C){if(de=u.get(ge),de===void 0)de=[],u.set(ge,de);let ae=C.textures;if(de.length!==ae.length||de[0]!==e.COLOR_ATTACHMENT0){for(let ee=0,Te=ae.length;ee<Te;ee++)de[ee]=e.COLOR_ATTACHMENT0+ee;de.length=ae.length,we=!0}}else if(de[0]!==e.BACK)de[0]=e.BACK,we=!0;if(we)e.drawBuffers(de)}function le(C){if(y!==C)return e.useProgram(C),y=C,!0;return!1}let M={[Vi]:e.FUNC_ADD,[mh]:e.FUNC_SUBTRACT,[gh]:e.FUNC_REVERSE_SUBTRACT};M[vh]=e.MIN,M[_h]=e.MAX;let Se={[yh]:e.ZERO,[fr]:e.ONE,[bh]:e.SRC_COLOR,[Sh]:e.SRC_ALPHA,[Ah]:e.SRC_ALPHA_SATURATE,[Th]:e.DST_COLOR,[wh]:e.DST_ALPHA,[xh]:e.ONE_MINUS_SRC_COLOR,[pr]:e.ONE_MINUS_SRC_ALPHA,[Eh]:e.ONE_MINUS_DST_COLOR,[Mh]:e.ONE_MINUS_DST_ALPHA,[kh]:e.CONSTANT_COLOR,[Rh]:e.ONE_MINUS_CONSTANT_COLOR,[Ch]:e.CONSTANT_ALPHA,[Ih]:e.ONE_MINUS_CONSTANT_ALPHA};function Pe(C,ge,de,we,ae,ee,Te,He,lt,rt){if(C===Qn){if(_===!0)fe(e.BLEND),_=!1;return}if(_===!1)Q(e.BLEND),_=!0;if(C!==ur){if(C!==p||rt!==S){if(f!==Vi||T!==Vi)e.blendEquation(e.FUNC_ADD),f=Vi,T=Vi;if(rt)switch(C){case gs:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Oa:e.blendFunc(e.ONE,e.ONE);break;case Ba:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ha:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case gs:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Oa:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Ba:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ha:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}E=null,b=null,P=null,k=null,I.set(0,0,0),O=0,p=C,S=rt}return}if(ae=ae||ge,ee=ee||de,Te=Te||we,ge!==f||ae!==T)e.blendEquationSeparate(M[ge],M[ae]),f=ge,T=ae;if(de!==E||we!==b||ee!==P||Te!==k)e.blendFuncSeparate(Se[de],Se[we],Se[ee],Se[Te]),E=de,b=we,P=ee,k=Te;if(He.equals(I)===!1||lt!==O)e.blendColor(He.r,He.g,He.b,lt),I.copy(He),O=lt;p=C,S=!1}function ze(C,ge){C.side===Pt?fe(e.CULL_FACE):Q(e.CULL_FACE);let de=C.side===tn;if(ge)de=!de;me(de),C.blending===gs&&C.transparent===!1?Pe(Qn):Pe(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let we=C.stencilWrite;if(a.setTest(we),we)a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass);ne(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?Q(e.SAMPLE_ALPHA_TO_COVERAGE):fe(e.SAMPLE_ALPHA_TO_COVERAGE)}function me(C){if(x!==C){if(C)e.frontFace(e.CW);else e.frontFace(e.CCW);x=C}}function et(C){if(C!==uh){if(Q(e.CULL_FACE),C!==R)if(C===Na)e.cullFace(e.BACK);else if(C===fh)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else fe(e.CULL_FACE);R=C}function j(C){if(C!==B){if(W)e.lineWidth(C);B=C}}function ne(C,ge,de){if(C){if(Q(e.POLYGON_OFFSET_FILL),V!==ge||N!==de)e.polygonOffset(ge,de),V=ge,N=de}else fe(e.POLYGON_OFFSET_FILL)}function Le(C){if(C)Q(e.SCISSOR_TEST);else fe(e.SCISSOR_TEST)}function je(C){if(C===void 0)C=e.TEXTURE0+Y-1;if(q!==C)e.activeTexture(C),q=C}function $e(C,ge,de){if(de===void 0)if(q===null)de=e.TEXTURE0+Y-1;else de=q;let we=X[de];if(we===void 0)we={type:void 0,texture:void 0},X[de]=we;if(we.type!==C||we.texture!==ge){if(q!==de)e.activeTexture(de),q=de;e.bindTexture(C,ge||J[C]),we.type=C,we.texture=ge}}function w(){let C=X[q];if(C!==void 0&&C.type!==void 0)e.bindTexture(C.type,null),C.type=void 0,C.texture=void 0}function g(){try{e.compressedTexImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function U(){try{e.compressedTexImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function K(){try{e.texSubImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function se(){try{e.texSubImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Z(){try{e.compressedTexSubImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function be(){try{e.compressedTexSubImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ce(){try{e.texStorage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Ee(){try{e.texStorage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Fe(){try{e.texImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function he(){try{e.texImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function _e(C){if(Re.equals(C)===!1)e.scissor(C.x,C.y,C.z,C.w),Re.copy(C)}function Ce(C){if(ue.equals(C)===!1)e.viewport(C.x,C.y,C.z,C.w),ue.copy(C)}function Ie(C,ge){let de=h.get(ge);if(de===void 0)de=new WeakMap,h.set(ge,de);let we=de.get(C);if(we===void 0)we=e.getUniformBlockIndex(ge,C.name),de.set(C,we)}function ye(C,ge){let we=h.get(ge).get(C);if(l.get(ge)!==we)e.uniformBlockBinding(ge,we,C.__bindingPointIndex),l.set(ge,we)}function Xe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),c={},q=null,X={},d={},u=new WeakMap,m=[],y=null,_=!1,p=null,f=null,E=null,b=null,T=null,P=null,k=null,I=new qe(0,0,0),O=0,S=!1,x=null,R=null,B=null,V=null,N=null,Re.set(0,0,e.canvas.width,e.canvas.height),ue.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:fe,bindFramebuffer:Ae,drawBuffers:ke,useProgram:le,setBlending:Pe,setMaterial:ze,setFlipSided:me,setCullFace:et,setLineWidth:j,setPolygonOffset:ne,setScissorTest:Le,activeTexture:je,bindTexture:$e,unbindTexture:w,compressedTexImage2D:g,compressedTexImage3D:U,texImage2D:Fe,texImage3D:he,updateUBOMapping:Ie,uniformBlockBinding:ye,texStorage2D:ce,texStorage3D:Ee,texSubImage2D:K,texSubImage3D:se,compressedTexSubImage2D:Z,compressedTexSubImage3D:be,scissor:_e,viewport:Ce,reset:Xe}}function lv(e,t,n,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ge,c=new WeakMap,d,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(w){}function y(w,g){return m?new OffscreenCanvas(w,g):Hi("canvas")}function _(w,g,U){let K=1,se=$e(w);if(se.width>U||se.height>U)K=U/Math.max(se.width,se.height);if(K<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let Z=Math.floor(K*se.width),be=Math.floor(K*se.height);if(d===void 0)d=y(Z,be);let ce=g?y(Z,be):d;return ce.width=Z,ce.height=be,ce.getContext("2d").drawImage(w,0,0,Z,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Z+"x"+be+")."),ce}else{if("data"in w)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+").");return w}return w}function p(w){return w.generateMipmaps}function f(w){e.generateMipmap(w)}function E(w){if(w.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(w.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function b(w,g,U,K,se=!1){if(w!==null){if(e[w]!==void 0)return e[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Z=g;if(g===e.RED){if(U===e.FLOAT)Z=e.R32F;if(U===e.HALF_FLOAT)Z=e.R16F;if(U===e.UNSIGNED_BYTE)Z=e.R8}if(g===e.RED_INTEGER){if(U===e.UNSIGNED_BYTE)Z=e.R8UI;if(U===e.UNSIGNED_SHORT)Z=e.R16UI;if(U===e.UNSIGNED_INT)Z=e.R32UI;if(U===e.BYTE)Z=e.R8I;if(U===e.SHORT)Z=e.R16I;if(U===e.INT)Z=e.R32I}if(g===e.RG){if(U===e.FLOAT)Z=e.RG32F;if(U===e.HALF_FLOAT)Z=e.RG16F;if(U===e.UNSIGNED_BYTE)Z=e.RG8}if(g===e.RG_INTEGER){if(U===e.UNSIGNED_BYTE)Z=e.RG8UI;if(U===e.UNSIGNED_SHORT)Z=e.RG16UI;if(U===e.UNSIGNED_INT)Z=e.RG32UI;if(U===e.BYTE)Z=e.RG8I;if(U===e.SHORT)Z=e.RG16I;if(U===e.INT)Z=e.RG32I}if(g===e.RGB_INTEGER){if(U===e.UNSIGNED_BYTE)Z=e.RGB8UI;if(U===e.UNSIGNED_SHORT)Z=e.RGB16UI;if(U===e.UNSIGNED_INT)Z=e.RGB32UI;if(U===e.BYTE)Z=e.RGB8I;if(U===e.SHORT)Z=e.RGB16I;if(U===e.INT)Z=e.RGB32I}if(g===e.RGBA_INTEGER){if(U===e.UNSIGNED_BYTE)Z=e.RGBA8UI;if(U===e.UNSIGNED_SHORT)Z=e.RGBA16UI;if(U===e.UNSIGNED_INT)Z=e.RGBA32UI;if(U===e.BYTE)Z=e.RGBA8I;if(U===e.SHORT)Z=e.RGBA16I;if(U===e.INT)Z=e.RGBA32I}if(g===e.RGB){if(U===e.UNSIGNED_INT_5_9_9_9_REV)Z=e.RGB9_E5;if(U===e.UNSIGNED_INT_10F_11F_11F_REV)Z=e.R11F_G11F_B10F}if(g===e.RGBA){let be=se?wo:Ke.getTransfer(K);if(U===e.FLOAT)Z=e.RGBA32F;if(U===e.HALF_FLOAT)Z=e.RGBA16F;if(U===e.UNSIGNED_BYTE)Z=be===dt?e.SRGB8_ALPHA8:e.RGBA8;if(U===e.UNSIGNED_SHORT_4_4_4_4)Z=e.RGBA4;if(U===e.UNSIGNED_SHORT_5_5_5_1)Z=e.RGB5_A1}if(Z===e.R16F||Z===e.R32F||Z===e.RG16F||Z===e.RG32F||Z===e.RGBA16F||Z===e.RGBA32F)t.get("EXT_color_buffer_float");return Z}function T(w,g){let U;if(w){if(g===null||g===Ki||g===Ji)U=e.DEPTH24_STENCIL8;else if(g===En)U=e.DEPTH32F_STENCIL8;else if(g===bs)U=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(g===null||g===Ki||g===Ji)U=e.DEPTH_COMPONENT24;else if(g===En)U=e.DEPTH_COMPONENT32F;else if(g===bs)U=e.DEPTH_COMPONENT16;return U}function P(w,g){if(p(w)===!0||w.isFramebufferTexture&&w.minFilter!==qi&&w.minFilter!==Tn)return Math.log2(Math.max(g.width,g.height))+1;else if(w.mipmaps!==void 0&&w.mipmaps.length>0)return w.mipmaps.length;else if(w.isCompressedTexture&&Array.isArray(w.image))return g.mipmaps.length;else return 1}function k(w){let g=w.target;if(g.removeEventListener("dispose",k),O(g),g.isVideoTexture)c.delete(g)}function I(w){let g=w.target;g.removeEventListener("dispose",I),x(g)}function O(w){let g=i.get(w);if(g.__webglInit===void 0)return;let U=w.source,K=u.get(U);if(K){let se=K[g.__cacheKey];if(se.usedTimes--,se.usedTimes===0)S(w);if(Object.keys(K).length===0)u.delete(U)}i.remove(w)}function S(w){let g=i.get(w);e.deleteTexture(g.__webglTexture);let U=w.source,K=u.get(U);delete K[g.__cacheKey],o.memory.textures--}function x(w){let g=i.get(w);if(w.depthTexture)w.depthTexture.dispose(),i.remove(w.depthTexture);if(w.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(g.__webglFramebuffer[K]))for(let se=0;se<g.__webglFramebuffer[K].length;se++)e.deleteFramebuffer(g.__webglFramebuffer[K][se]);else e.deleteFramebuffer(g.__webglFramebuffer[K]);if(g.__webglDepthbuffer)e.deleteRenderbuffer(g.__webglDepthbuffer[K])}else{if(Array.isArray(g.__webglFramebuffer))for(let K=0;K<g.__webglFramebuffer.length;K++)e.deleteFramebuffer(g.__webglFramebuffer[K]);else e.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer)e.deleteRenderbuffer(g.__webglDepthbuffer);if(g.__webglMultisampledFramebuffer)e.deleteFramebuffer(g.__webglMultisampledFramebuffer);if(g.__webglColorRenderbuffer){for(let K=0;K<g.__webglColorRenderbuffer.length;K++)if(g.__webglColorRenderbuffer[K])e.deleteRenderbuffer(g.__webglColorRenderbuffer[K])}if(g.__webglDepthRenderbuffer)e.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let U=w.textures;for(let K=0,se=U.length;K<se;K++){let Z=i.get(U[K]);if(Z.__webglTexture)e.deleteTexture(Z.__webglTexture),o.memory.textures--;i.remove(U[K])}i.remove(w)}let R=0;function B(){R=0}function V(){let w=R;if(w>=s.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures);return R+=1,w}function N(w){let g=[];return g.push(w.wrapS),g.push(w.wrapT),g.push(w.wrapR||0),g.push(w.magFilter),g.push(w.minFilter),g.push(w.anisotropy),g.push(w.internalFormat),g.push(w.format),g.push(w.type),g.push(w.generateMipmaps),g.push(w.premultiplyAlpha),g.push(w.flipY),g.push(w.unpackAlignment),g.push(w.colorSpace),g.join()}function Y(w,g){let U=i.get(w);if(w.isVideoTexture)Le(w);if(w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&U.__version!==w.version){let K=w.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(U,w,g);return}}else if(w.isExternalTexture)U.__webglTexture=w.sourceTexture?w.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,U.__webglTexture,e.TEXTURE0+g)}function W(w,g){let U=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&U.__version!==w.version){J(U,w,g);return}n.bindTexture(e.TEXTURE_2D_ARRAY,U.__webglTexture,e.TEXTURE0+g)}function te(w,g){let U=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&U.__version!==w.version){J(U,w,g);return}n.bindTexture(e.TEXTURE_3D,U.__webglTexture,e.TEXTURE0+g)}function A(w,g){let U=i.get(w);if(w.version>0&&U.__version!==w.version){Q(U,w,g);return}n.bindTexture(e.TEXTURE_CUBE_MAP,U.__webglTexture,e.TEXTURE0+g)}let q={[Zi]:e.REPEAT,[Gh]:e.CLAMP_TO_EDGE,[Vh]:e.MIRRORED_REPEAT},X={[qi]:e.NEAREST,[Wh]:e.NEAREST_MIPMAP_NEAREST,[ys]:e.NEAREST_MIPMAP_LINEAR,[Tn]:e.LINEAR,[Sr]:e.LINEAR_MIPMAP_NEAREST,[Yi]:e.LINEAR_MIPMAP_LINEAR},re={[nc]:e.NEVER,[lc]:e.ALWAYS,[ic]:e.LESS,[Mo]:e.LEQUAL,[sc]:e.EQUAL,[oc]:e.GEQUAL,[rc]:e.GREATER,[ac]:e.NOTEQUAL};function ie(w,g){if(g.type===En&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===Tn||g.magFilter===Sr||g.magFilter===ys||g.magFilter===Yi||g.minFilter===Tn||g.minFilter===Sr||g.minFilter===ys||g.minFilter===Yi))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(w,e.TEXTURE_WRAP_S,q[g.wrapS]),e.texParameteri(w,e.TEXTURE_WRAP_T,q[g.wrapT]),w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY)e.texParameteri(w,e.TEXTURE_WRAP_R,q[g.wrapR]);if(e.texParameteri(w,e.TEXTURE_MAG_FILTER,X[g.magFilter]),e.texParameteri(w,e.TEXTURE_MIN_FILTER,X[g.minFilter]),g.compareFunction)e.texParameteri(w,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(w,e.TEXTURE_COMPARE_FUNC,re[g.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===qi)return;if(g.minFilter!==ys&&g.minFilter!==Yi)return;if(g.type===En&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||i.get(g).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");e.texParameterf(w,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),i.get(g).__currentAnisotropy=g.anisotropy}}}function Re(w,g){let U=!1;if(w.__webglInit===void 0)w.__webglInit=!0,g.addEventListener("dispose",k);let K=g.source,se=u.get(K);if(se===void 0)se={},u.set(K,se);let Z=N(g);if(Z!==w.__cacheKey){if(se[Z]===void 0)se[Z]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,U=!0;se[Z].usedTimes++;let be=se[w.__cacheKey];if(be!==void 0){if(se[w.__cacheKey].usedTimes--,be.usedTimes===0)S(g)}w.__cacheKey=Z,w.__webglTexture=se[Z].texture}return U}function ue(w,g,U){return Math.floor(Math.floor(w/U)/g)}function F(w,g,U,K){let Z=w.updateRanges;if(Z.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,g.width,g.height,U,K,g.data);else{Z.sort((he,_e)=>he.start-_e.start);let be=0;for(let he=1;he<Z.length;he++){let _e=Z[be],Ce=Z[he],Ie=_e.start+_e.count,ye=ue(Ce.start,g.width,4),Xe=ue(_e.start,g.width,4);if(Ce.start<=Ie+1&&ye===Xe&&ue(Ce.start+Ce.count-1,g.width,4)===ye)_e.count=Math.max(_e.count,Ce.start+Ce.count-_e.start);else++be,Z[be]=Ce}Z.length=be+1;let ce=e.getParameter(e.UNPACK_ROW_LENGTH),Ee=e.getParameter(e.UNPACK_SKIP_PIXELS),Fe=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,g.width);for(let he=0,_e=Z.length;he<_e;he++){let Ce=Z[he],Ie=Math.floor(Ce.start/4),ye=Math.ceil(Ce.count/4),Xe=Ie%g.width,C=Math.floor(Ie/g.width),ge=ye,de=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Xe),e.pixelStorei(e.UNPACK_SKIP_ROWS,C),n.texSubImage2D(e.TEXTURE_2D,0,Xe,C,ge,1,U,K,g.data)}w.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ce),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ee),e.pixelStorei(e.UNPACK_SKIP_ROWS,Fe)}}function J(w,g,U){let K=e.TEXTURE_2D;if(g.isDataArrayTexture||g.isCompressedArrayTexture)K=e.TEXTURE_2D_ARRAY;if(g.isData3DTexture)K=e.TEXTURE_3D;let se=Re(w,g),Z=g.source;n.bindTexture(K,w.__webglTexture,e.TEXTURE0+U);let be=i.get(Z);if(Z.version!==be.__version||se===!0){n.activeTexture(e.TEXTURE0+U);let ce=Ke.getPrimaries(Ke.workingColorSpace),Ee=g.colorSpace===di?null:Ke.getPrimaries(g.colorSpace),Fe=g.colorSpace===di||ce===Ee?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let he=_(g.image,!1,s.maxTextureSize);he=je(g,he);let _e=r.convert(g.format,g.colorSpace),Ce=r.convert(g.type),Ie=b(g.internalFormat,_e,Ce,g.colorSpace,g.isVideoTexture);ie(K,g);let ye,Xe=g.mipmaps,C=g.isVideoTexture!==!0,ge=be.__version===void 0||se===!0,de=Z.dataReady,we=P(g,he);if(g.isDepthTexture){if(Ie=T(g.format===Ss,g.type),ge)if(C)n.texStorage2D(e.TEXTURE_2D,1,Ie,he.width,he.height);else n.texImage2D(e.TEXTURE_2D,0,Ie,he.width,he.height,0,_e,Ce,null)}else if(g.isDataTexture)if(Xe.length>0){if(C&&ge)n.texStorage2D(e.TEXTURE_2D,we,Ie,Xe[0].width,Xe[0].height);for(let ae=0,ee=Xe.length;ae<ee;ae++)if(ye=Xe[ae],C){if(de)n.texSubImage2D(e.TEXTURE_2D,ae,0,0,ye.width,ye.height,_e,Ce,ye.data)}else n.texImage2D(e.TEXTURE_2D,ae,Ie,ye.width,ye.height,0,_e,Ce,ye.data);g.generateMipmaps=!1}else if(C){if(ge)n.texStorage2D(e.TEXTURE_2D,we,Ie,he.width,he.height);if(de)F(g,he,_e,Ce)}else n.texImage2D(e.TEXTURE_2D,0,Ie,he.width,he.height,0,_e,Ce,he.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){if(C&&ge)n.texStorage3D(e.TEXTURE_2D_ARRAY,we,Ie,Xe[0].width,Xe[0].height,he.depth);for(let ae=0,ee=Xe.length;ae<ee;ae++)if(ye=Xe[ae],g.format!==nn)if(_e!==null)if(C){if(de)if(g.layerUpdates.size>0){let Te=Jo(ye.width,ye.height,g.format,g.type);for(let He of g.layerUpdates){let lt=ye.data.subarray(He*Te/ye.data.BYTES_PER_ELEMENT,(He+1)*Te/ye.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ae,0,0,He,ye.width,ye.height,1,_e,lt)}g.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ae,0,0,0,ye.width,ye.height,he.depth,_e,ye.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ae,Ie,ye.width,ye.height,he.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(C){if(de)n.texSubImage3D(e.TEXTURE_2D_ARRAY,ae,0,0,0,ye.width,ye.height,he.depth,_e,Ce,ye.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,ae,Ie,ye.width,ye.height,he.depth,0,_e,Ce,ye.data)}else{if(C&&ge)n.texStorage2D(e.TEXTURE_2D,we,Ie,Xe[0].width,Xe[0].height);for(let ae=0,ee=Xe.length;ae<ee;ae++)if(ye=Xe[ae],g.format!==nn)if(_e!==null)if(C){if(de)n.compressedTexSubImage2D(e.TEXTURE_2D,ae,0,0,ye.width,ye.height,_e,ye.data)}else n.compressedTexImage2D(e.TEXTURE_2D,ae,Ie,ye.width,ye.height,0,ye.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(C){if(de)n.texSubImage2D(e.TEXTURE_2D,ae,0,0,ye.width,ye.height,_e,Ce,ye.data)}else n.texImage2D(e.TEXTURE_2D,ae,Ie,ye.width,ye.height,0,_e,Ce,ye.data)}else if(g.isDataArrayTexture)if(C){if(ge)n.texStorage3D(e.TEXTURE_2D_ARRAY,we,Ie,he.width,he.height,he.depth);if(de)if(g.layerUpdates.size>0){let ae=Jo(he.width,he.height,g.format,g.type);for(let ee of g.layerUpdates){let Te=he.data.subarray(ee*ae/he.data.BYTES_PER_ELEMENT,(ee+1)*ae/he.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ee,he.width,he.height,1,_e,Ce,Te)}g.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,_e,Ce,he.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Ie,he.width,he.height,he.depth,0,_e,Ce,he.data);else if(g.isData3DTexture)if(C){if(ge)n.texStorage3D(e.TEXTURE_3D,we,Ie,he.width,he.height,he.depth);if(de)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,_e,Ce,he.data)}else n.texImage3D(e.TEXTURE_3D,0,Ie,he.width,he.height,he.depth,0,_e,Ce,he.data);else if(g.isFramebufferTexture){if(ge)if(C)n.texStorage2D(e.TEXTURE_2D,we,Ie,he.width,he.height);else{let ae=he.width,ee=he.height;for(let Te=0;Te<we;Te++)n.texImage2D(e.TEXTURE_2D,Te,Ie,ae,ee,0,_e,Ce,null),ae>>=1,ee>>=1}}else if(Xe.length>0){if(C&&ge){let ae=$e(Xe[0]);n.texStorage2D(e.TEXTURE_2D,we,Ie,ae.width,ae.height)}for(let ae=0,ee=Xe.length;ae<ee;ae++)if(ye=Xe[ae],C){if(de)n.texSubImage2D(e.TEXTURE_2D,ae,0,0,_e,Ce,ye)}else n.texImage2D(e.TEXTURE_2D,ae,Ie,_e,Ce,ye);g.generateMipmaps=!1}else if(C){if(ge){let ae=$e(he);n.texStorage2D(e.TEXTURE_2D,we,Ie,ae.width,ae.height)}if(de)n.texSubImage2D(e.TEXTURE_2D,0,0,0,_e,Ce,he)}else n.texImage2D(e.TEXTURE_2D,0,Ie,_e,Ce,he);if(p(g))f(K);if(be.__version=Z.version,g.onUpdate)g.onUpdate(g)}w.__version=g.version}function Q(w,g,U){if(g.image.length!==6)return;let K=Re(w,g),se=g.source;n.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+U);let Z=i.get(se);if(se.version!==Z.__version||K===!0){n.activeTexture(e.TEXTURE0+U);let be=Ke.getPrimaries(Ke.workingColorSpace),ce=g.colorSpace===di?null:Ke.getPrimaries(g.colorSpace),Ee=g.colorSpace===di||be===ce?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Fe=g.isCompressedTexture||g.image[0].isCompressedTexture,he=g.image[0]&&g.image[0].isDataTexture,_e=[];for(let ee=0;ee<6;ee++){if(!Fe&&!he)_e[ee]=_(g.image[ee],!0,s.maxCubemapSize);else _e[ee]=he?g.image[ee].image:g.image[ee];_e[ee]=je(g,_e[ee])}let Ce=_e[0],Ie=r.convert(g.format,g.colorSpace),ye=r.convert(g.type),Xe=b(g.internalFormat,Ie,ye,g.colorSpace),C=g.isVideoTexture!==!0,ge=Z.__version===void 0||K===!0,de=se.dataReady,we=P(g,Ce);ie(e.TEXTURE_CUBE_MAP,g);let ae;if(Fe){if(C&&ge)n.texStorage2D(e.TEXTURE_CUBE_MAP,we,Xe,Ce.width,Ce.height);for(let ee=0;ee<6;ee++){ae=_e[ee].mipmaps;for(let Te=0;Te<ae.length;Te++){let He=ae[Te];if(g.format!==nn)if(Ie!==null)if(C){if(de)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,0,0,He.width,He.height,Ie,He.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,Xe,He.width,He.height,0,He.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(C){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,0,0,He.width,He.height,Ie,ye,He.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,Xe,He.width,He.height,0,Ie,ye,He.data)}}}else{if(ae=g.mipmaps,C&&ge){if(ae.length>0)we++;let ee=$e(_e[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,we,Xe,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(he){if(C){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,_e[ee].width,_e[ee].height,Ie,ye,_e[ee].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Xe,_e[ee].width,_e[ee].height,0,Ie,ye,_e[ee].data);for(let Te=0;Te<ae.length;Te++){let lt=ae[Te].image[ee].image;if(C){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,0,0,lt.width,lt.height,Ie,ye,lt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,Xe,lt.width,lt.height,0,Ie,ye,lt.data)}}else{if(C){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ie,ye,_e[ee])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Xe,Ie,ye,_e[ee]);for(let Te=0;Te<ae.length;Te++){let He=ae[Te];if(C){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,0,0,Ie,ye,He.image[ee])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,Xe,Ie,ye,He.image[ee])}}}if(p(g))f(e.TEXTURE_CUBE_MAP);if(Z.__version=se.version,g.onUpdate)g.onUpdate(g)}w.__version=g.version}function fe(w,g,U,K,se,Z){let be=r.convert(U.format,U.colorSpace),ce=r.convert(U.type),Ee=b(U.internalFormat,be,ce,U.colorSpace),Fe=i.get(g),he=i.get(U);if(he.__renderTarget=g,!Fe.__hasExternalTextures){let _e=Math.max(1,g.width>>Z),Ce=Math.max(1,g.height>>Z);if(se===e.TEXTURE_3D||se===e.TEXTURE_2D_ARRAY)n.texImage3D(se,Z,Ee,_e,Ce,g.depth,0,be,ce,null);else n.texImage2D(se,Z,Ee,_e,Ce,0,be,ce,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,w),ne(g))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,K,se,he.__webglTexture,0,j(g));else if(se===e.TEXTURE_2D||se>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,K,se,he.__webglTexture,Z);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ae(w,g,U){if(e.bindRenderbuffer(e.RENDERBUFFER,w),g.depthBuffer){let K=g.depthTexture,se=K&&K.isDepthTexture?K.type:null,Z=T(g.stencilBuffer,se),be=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ce=j(g);if(ne(g))a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ce,Z,g.width,g.height);else if(U)e.renderbufferStorageMultisample(e.RENDERBUFFER,ce,Z,g.width,g.height);else e.renderbufferStorage(e.RENDERBUFFER,Z,g.width,g.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,be,e.RENDERBUFFER,w)}else{let K=g.textures;for(let se=0;se<K.length;se++){let Z=K[se],be=r.convert(Z.format,Z.colorSpace),ce=r.convert(Z.type),Ee=b(Z.internalFormat,be,ce,Z.colorSpace),Fe=j(g);if(U&&ne(g)===!1)e.renderbufferStorageMultisample(e.RENDERBUFFER,Fe,Ee,g.width,g.height);else if(ne(g))a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Fe,Ee,g.width,g.height);else e.renderbufferStorage(e.RENDERBUFFER,Ee,g.width,g.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ke(w,g){if(g&&g.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,w),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(g.depthTexture);if(K.__renderTarget=g,!K.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0;Y(g.depthTexture,0);let se=K.__webglTexture,Z=j(g);if(g.depthTexture.format===wr)if(ne(g))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,se,0,Z);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,se,0);else if(g.depthTexture.format===Ss)if(ne(g))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,se,0,Z);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,se,0);else throw Error("Unknown depthTexture format")}function le(w){let g=i.get(w),U=w.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==w.depthTexture){let K=w.depthTexture;if(g.__depthDisposeCallback)g.__depthDisposeCallback();if(K){let se=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,K.removeEventListener("dispose",se)};K.addEventListener("dispose",se),g.__depthDisposeCallback=se}g.__boundDepthTexture=K}if(w.depthTexture&&!g.__autoAllocateDepthBuffer){if(U)throw Error("target.depthTexture not supported in Cube render targets");let K=w.texture.mipmaps;if(K&&K.length>0)ke(g.__webglFramebuffer[0],w);else ke(g.__webglFramebuffer,w)}else if(U){g.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[K]),g.__webglDepthbuffer[K]===void 0)g.__webglDepthbuffer[K]=e.createRenderbuffer(),Ae(g.__webglDepthbuffer[K],w,!1);else{let se=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Z=g.__webglDepthbuffer[K];e.bindRenderbuffer(e.RENDERBUFFER,Z),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,Z)}}else{let K=w.texture.mipmaps;if(K&&K.length>0)n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer);if(g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=e.createRenderbuffer(),Ae(g.__webglDepthbuffer,w,!1);else{let se=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Z=g.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Z),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,Z)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function M(w,g,U){let K=i.get(w);if(g!==void 0)fe(K.__webglFramebuffer,w,w.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(U!==void 0)le(w)}function Se(w){let g=w.texture,U=i.get(w),K=i.get(g);w.addEventListener("dispose",I);let se=w.textures,Z=w.isWebGLCubeRenderTarget===!0,be=se.length>1;if(!be){if(K.__webglTexture===void 0)K.__webglTexture=e.createTexture();K.__version=g.version,o.memory.textures++}if(Z){U.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer[ce]=[];for(let Ee=0;Ee<g.mipmaps.length;Ee++)U.__webglFramebuffer[ce][Ee]=e.createFramebuffer()}else U.__webglFramebuffer[ce]=e.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer=[];for(let ce=0;ce<g.mipmaps.length;ce++)U.__webglFramebuffer[ce]=e.createFramebuffer()}else U.__webglFramebuffer=e.createFramebuffer();if(be)for(let ce=0,Ee=se.length;ce<Ee;ce++){let Fe=i.get(se[ce]);if(Fe.__webglTexture===void 0)Fe.__webglTexture=e.createTexture(),o.memory.textures++}if(w.samples>0&&ne(w)===!1){U.__webglMultisampledFramebuffer=e.createFramebuffer(),U.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let ce=0;ce<se.length;ce++){let Ee=se[ce];U.__webglColorRenderbuffer[ce]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,U.__webglColorRenderbuffer[ce]);let Fe=r.convert(Ee.format,Ee.colorSpace),he=r.convert(Ee.type),_e=b(Ee.internalFormat,Fe,he,Ee.colorSpace,w.isXRRenderTarget===!0),Ce=j(w);e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce,_e,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.RENDERBUFFER,U.__webglColorRenderbuffer[ce])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),w.depthBuffer)U.__webglDepthRenderbuffer=e.createRenderbuffer(),Ae(U.__webglDepthRenderbuffer,w,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Z){n.bindTexture(e.TEXTURE_CUBE_MAP,K.__webglTexture),ie(e.TEXTURE_CUBE_MAP,g);for(let ce=0;ce<6;ce++)if(g.mipmaps&&g.mipmaps.length>0)for(let Ee=0;Ee<g.mipmaps.length;Ee++)fe(U.__webglFramebuffer[ce][Ee],w,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ee);else fe(U.__webglFramebuffer[ce],w,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);if(p(g))f(e.TEXTURE_CUBE_MAP);n.unbindTexture()}else if(be){for(let ce=0,Ee=se.length;ce<Ee;ce++){let Fe=se[ce],he=i.get(Fe),_e=e.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)_e=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(_e,he.__webglTexture),ie(_e,Fe),fe(U.__webglFramebuffer,w,Fe,e.COLOR_ATTACHMENT0+ce,_e,0),p(Fe))f(_e)}n.unbindTexture()}else{let ce=e.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)ce=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(ce,K.__webglTexture),ie(ce,g),g.mipmaps&&g.mipmaps.length>0)for(let Ee=0;Ee<g.mipmaps.length;Ee++)fe(U.__webglFramebuffer[Ee],w,g,e.COLOR_ATTACHMENT0,ce,Ee);else fe(U.__webglFramebuffer,w,g,e.COLOR_ATTACHMENT0,ce,0);if(p(g))f(ce);n.unbindTexture()}if(w.depthBuffer)le(w)}function Pe(w){let g=w.textures;for(let U=0,K=g.length;U<K;U++){let se=g[U];if(p(se)){let Z=E(w),be=i.get(se).__webglTexture;n.bindTexture(Z,be),f(Z),n.unbindTexture()}}}let ze=[],me=[];function et(w){if(w.samples>0){if(ne(w)===!1){let{textures:g,width:U,height:K}=w,se=e.COLOR_BUFFER_BIT,Z=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,be=i.get(w),ce=g.length>1;if(ce)for(let Fe=0;Fe<g.length;Fe++)n.bindFramebuffer(e.FRAMEBUFFER,be.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Fe,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,be.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Fe,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer);let Ee=w.texture.mipmaps;if(Ee&&Ee.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Fe=0;Fe<g.length;Fe++){if(w.resolveDepthBuffer){if(w.depthBuffer)se|=e.DEPTH_BUFFER_BIT;if(w.stencilBuffer&&w.resolveStencilBuffer)se|=e.STENCIL_BUFFER_BIT}if(ce){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,be.__webglColorRenderbuffer[Fe]);let he=i.get(g[Fe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,he,0)}if(e.blitFramebuffer(0,0,U,K,0,0,U,K,se,e.NEAREST),l===!0){if(ze.length=0,me.length=0,ze.push(e.COLOR_ATTACHMENT0+Fe),w.depthBuffer&&w.resolveDepthBuffer===!1)ze.push(Z),me.push(Z),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,me);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ze)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ce)for(let Fe=0;Fe<g.length;Fe++){n.bindFramebuffer(e.FRAMEBUFFER,be.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Fe,e.RENDERBUFFER,be.__webglColorRenderbuffer[Fe]);let he=i.get(g[Fe]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,be.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Fe,e.TEXTURE_2D,he,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let g=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[g])}}}function j(w){return Math.min(s.maxSamples,w.samples)}function ne(w){let g=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Le(w){let g=o.render.frame;if(c.get(w)!==g)c.set(w,g),w.update()}function je(w,g){let{colorSpace:U,format:K,type:se}=w;if(w.isCompressedTexture===!0||w.isVideoTexture===!0)return g;if(U!==Ms&&U!==di)if(Ke.getTransfer(U)===dt){if(K!==nn||se!==ei)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",U);return g}function $e(w){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement)h.width=w.naturalWidth||w.width,h.height=w.naturalHeight||w.height;else if(typeof VideoFrame<"u"&&w instanceof VideoFrame)h.width=w.displayWidth,h.height=w.displayHeight;else h.width=w.width,h.height=w.height;return h}this.allocateTextureUnit=V,this.resetTextureUnits=B,this.setTexture2D=Y,this.setTexture2DArray=W,this.setTexture3D=te,this.setTextureCube=A,this.rebindTextures=M,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=Pe,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ne}function hv(e,t){function n(i,s=di){let r,o=Ke.getTransfer(s);if(i===ei)return e.UNSIGNED_BYTE;if(i===Va)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Wa)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Zh)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===qh)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===jh)return e.BYTE;if(i===Xh)return e.SHORT;if(i===bs)return e.UNSIGNED_SHORT;if(i===Ga)return e.INT;if(i===Ki)return e.UNSIGNED_INT;if(i===En)return e.FLOAT;if(i===xs)return e.HALF_FLOAT;if(i===Yh)return e.ALPHA;if(i===Kh)return e.RGB;if(i===nn)return e.RGBA;if(i===wr)return e.DEPTH_COMPONENT;if(i===Ss)return e.DEPTH_STENCIL;if(i===Jh)return e.RED;if(i===ja)return e.RED_INTEGER;if(i===$h)return e.RG;if(i===Xa)return e.RG_INTEGER;if(i===Za)return e.RGBA_INTEGER;if(i===Mr||i===Tr||i===Er||i===Ar)if(o===dt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Er)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qa||i===Ya||i===Ka||i===Ja)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$a||i===Qa||i===eo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$a||i===Qa)return o===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===eo)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===to||i===no||i===io||i===so||i===ro||i===ao||i===oo||i===lo||i===ho||i===co||i===uo||i===fo||i===po||i===mo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===to)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===no)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===io)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===so)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ro)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ao)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===oo)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===lo)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ho)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===co)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===uo)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fo)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===po)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===mo)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===go||i===vo||i===_o)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===go)return o===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_o)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yo||i===bo||i===xo||i===So)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===yo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===bo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===So)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Ji)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dv=`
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

}`;class qc{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ur(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new hn({vertexShader:cv,fragmentShader:dv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new pi(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Yc extends Nn{constructor(e,t){super();let n=this,i=null,s=1,r=null,o="local-floor",a=1,l=null,h=null,c=null,d=null,u=null,m=null,y=typeof XRWebGLBinding<"u",_=new qc,p={},f=t.getContextAttributes(),E=null,b=null,T=[],P=[],k=new Ge,I=null,O=new Ot;O.viewport=new _t;let S=new Ot;S.viewport=new _t;let x=[O,S],R=new qo,B=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let J=T[F];if(J===void 0)J=new Rs,T[F]=J;return J.getTargetRaySpace()},this.getControllerGrip=function(F){let J=T[F];if(J===void 0)J=new Rs,T[F]=J;return J.getGripSpace()},this.getHand=function(F){let J=T[F];if(J===void 0)J=new Rs,T[F]=J;return J.getHandSpace()};function N(F){let J=P.indexOf(F.inputSource);if(J===-1)return;let Q=T[J];if(Q!==void 0)Q.update(F.inputSource,F.frame,l||r),Q.dispatchEvent({type:F.type,data:F.inputSource})}function Y(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",W);for(let F=0;F<T.length;F++){let J=P[F];if(J===null)continue;P[F]=null,T[F].disconnect(J)}B=null,V=null,_.reset();for(let F in p)delete p[F];e.setRenderTarget(E),u=null,d=null,c=null,i=null,b=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(k.width,k.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){if(s=F,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){if(o=F,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(c===null&&y)c=new XRWebGLBinding(i,t);return c},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(F){if(i=F,i!==null){if(E=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",W),f.xrCompatible!==!0)await t.makeXRCompatible();if(I=e.getPixelRatio(),e.getSize(k),!(y&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Q={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,Q),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new Fn(u.framebufferWidth,u.framebufferHeight,{format:nn,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let Q=null,fe=null,Ae=null;if(f.depth)Ae=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=f.stencil?Ss:wr,fe=f.stencil?Ji:Ki;let ke={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:s};c=this.getBinding(),d=c.createProjectionLayer(ke),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Fn(d.textureWidth,d.textureHeight,{format:nn,type:ei,depthTexture:new Lr(d.textureWidth,d.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),ue.setContext(i),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(F){for(let J=0;J<F.removed.length;J++){let Q=F.removed[J],fe=P.indexOf(Q);if(fe>=0)P[fe]=null,T[fe].disconnect(Q)}for(let J=0;J<F.added.length;J++){let Q=F.added[J],fe=P.indexOf(Q);if(fe===-1){for(let ke=0;ke<T.length;ke++)if(ke>=P.length){P.push(Q),fe=ke;break}else if(P[ke]===null){P[ke]=Q,fe=ke;break}if(fe===-1)break}let Ae=T[fe];if(Ae)Ae.connect(Q)}}let te=new D,A=new D;function q(F,J,Q){te.setFromMatrixPosition(J.matrixWorld),A.setFromMatrixPosition(Q.matrixWorld);let fe=te.distanceTo(A),Ae=J.projectionMatrix.elements,ke=Q.projectionMatrix.elements,le=Ae[14]/(Ae[10]-1),M=Ae[14]/(Ae[10]+1),Se=(Ae[9]+1)/Ae[5],Pe=(Ae[9]-1)/Ae[5],ze=(Ae[8]-1)/Ae[0],me=(ke[8]+1)/ke[0],et=le*ze,j=le*me,ne=fe/(-ze+me),Le=ne*-ze;if(J.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(Le),F.translateZ(ne),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),Ae[10]===-1)F.projectionMatrix.copy(J.projectionMatrix),F.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let je=le+ne,$e=M+ne,w=et-Le,g=j+(fe-Le),U=Se*M/$e*je,K=Pe*M/$e*je;F.projectionMatrix.makePerspective(w,g,U,K,je,$e),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function X(F,J){if(J===null)F.matrixWorld.copy(F.matrix);else F.matrixWorld.multiplyMatrices(J.matrixWorld,F.matrix);F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(i===null)return;let{near:J,far:Q}=F;if(_.texture!==null){if(_.depthNear>0)J=_.depthNear;if(_.depthFar>0)Q=_.depthFar}if(R.near=S.near=O.near=J,R.far=S.far=O.far=Q,B!==R.near||V!==R.far)i.updateRenderState({depthNear:R.near,depthFar:R.far}),B=R.near,V=R.far;R.layers.mask=F.layers.mask|6,O.layers.mask=R.layers.mask&3,S.layers.mask=R.layers.mask&5;let fe=F.parent,Ae=R.cameras;X(R,fe);for(let ke=0;ke<Ae.length;ke++)X(Ae[ke],fe);if(Ae.length===2)q(R,O,S);else R.projectionMatrix.copy(O.projectionMatrix);re(F,R,fe)};function re(F,J,Q){if(Q===null)F.matrix.copy(J.matrixWorld);else F.matrix.copy(Q.matrixWorld),F.matrix.invert(),F.matrix.multiply(J.matrixWorld);if(F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(J.projectionMatrix),F.projectionMatrixInverse.copy(J.projectionMatrixInverse),F.isPerspectiveCamera)F.fov=Bi*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1}this.getCamera=function(){return R},this.getFoveation=function(){if(d===null&&u===null)return;return a},this.setFoveation=function(F){if(a=F,d!==null)d.fixedFoveation=F;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=F},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(R)},this.getCameraTexture=function(F){return p[F]};let ie=null;function Re(F,J){if(h=J.getViewerPose(l||r),m=J,h!==null){let Q=h.views;if(u!==null)e.setRenderTargetFramebuffer(b,u.framebuffer),e.setRenderTarget(b);let fe=!1;if(Q.length!==R.cameras.length)R.cameras.length=0,fe=!0;for(let M=0;M<Q.length;M++){let Se=Q[M],Pe=null;if(u!==null)Pe=u.getViewport(Se);else{let me=c.getViewSubImage(d,Se);if(Pe=me.viewport,M===0)e.setRenderTargetTextures(b,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(b)}let ze=x[M];if(ze===void 0)ze=new Ot,ze.layers.enable(M),ze.viewport=new _t,x[M]=ze;if(ze.matrix.fromArray(Se.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Se.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),M===0)R.matrix.copy(ze.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale);if(fe===!0)R.cameras.push(ze)}let Ae=i.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){c=n.getBinding();let M=c.getDepthInformation(Q[0]);if(M&&M.isValid&&M.texture)_.init(M,i.renderState)}if(Ae&&Ae.includes("camera-access")&&y){e.state.unbindTexture(),c=n.getBinding();for(let M=0;M<Q.length;M++){let Se=Q[M].camera;if(Se){let Pe=p[Se];if(!Pe)Pe=new Ur,p[Se]=Pe;let ze=c.getCameraImage(Se);Pe.sourceTexture=ze}}}}for(let Q=0;Q<T.length;Q++){let fe=P[Q],Ae=T[Q];if(fe!==null&&Ae!==void 0)Ae.update(fe,J,l||r)}if(ie)ie(F,J);if(J.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:J});m=null}let ue=new Fc;ue.setAnimationLoop(Re),this.setAnimationLoop=function(F){ie=F},this.dispose=function(){}}}var _i=new gn,uv=new ct;function fv(e,t){function n(p,f){if(p.matrixAutoUpdate===!0)p.updateMatrix();f.value.copy(p.matrix)}function i(p,f){if(f.color.getRGB(p.fogColor.value,Po(e)),f.isFog)p.fogNear.value=f.near,p.fogFar.value=f.far;else if(f.isFogExp2)p.fogDensity.value=f.density}function s(p,f,E,b,T){if(f.isMeshBasicMaterial)r(p,f);else if(f.isMeshLambertMaterial)r(p,f);else if(f.isMeshToonMaterial)r(p,f),d(p,f);else if(f.isMeshPhongMaterial)r(p,f),c(p,f);else if(f.isMeshStandardMaterial){if(r(p,f),u(p,f),f.isMeshPhysicalMaterial)m(p,f,T)}else if(f.isMeshMatcapMaterial)r(p,f),y(p,f);else if(f.isMeshDepthMaterial)r(p,f);else if(f.isMeshDistanceMaterial)r(p,f),_(p,f);else if(f.isMeshNormalMaterial)r(p,f);else if(f.isLineBasicMaterial){if(o(p,f),f.isLineDashedMaterial)a(p,f)}else if(f.isPointsMaterial)l(p,f,E,b);else if(f.isSpriteMaterial)h(p,f);else if(f.isShadowMaterial)p.color.value.copy(f.color),p.opacity.value=f.opacity;else if(f.isShaderMaterial)f.uniformsNeedUpdate=!1}function r(p,f){if(p.opacity.value=f.opacity,f.color)p.diffuse.value.copy(f.color);if(f.emissive)p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity);if(f.map)p.map.value=f.map,n(f.map,p.mapTransform);if(f.alphaMap)p.alphaMap.value=f.alphaMap,n(f.alphaMap,p.alphaMapTransform);if(f.bumpMap){if(p.bumpMap.value=f.bumpMap,n(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===tn)p.bumpScale.value*=-1}if(f.normalMap){if(p.normalMap.value=f.normalMap,n(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===tn)p.normalScale.value.negate()}if(f.displacementMap)p.displacementMap.value=f.displacementMap,n(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias;if(f.emissiveMap)p.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,p.emissiveMapTransform);if(f.specularMap)p.specularMap.value=f.specularMap,n(f.specularMap,p.specularMapTransform);if(f.alphaTest>0)p.alphaTest.value=f.alphaTest;let E=t.get(f),{envMap:b,envMapRotation:T}=E;if(b){if(p.envMap.value=b,_i.copy(T),_i.x*=-1,_i.y*=-1,_i.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1)_i.y*=-1,_i.z*=-1;p.envMapRotation.value.setFromMatrix4(uv.makeRotationFromEuler(_i)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio}if(f.lightMap)p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,p.lightMapTransform);if(f.aoMap)p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,p.aoMapTransform)}function o(p,f){if(p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map)p.map.value=f.map,n(f.map,p.mapTransform)}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,E,b){if(p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*E,p.scale.value=b*0.5,f.map)p.map.value=f.map,n(f.map,p.uvTransform);if(f.alphaMap)p.alphaMap.value=f.alphaMap,n(f.alphaMap,p.alphaMapTransform);if(f.alphaTest>0)p.alphaTest.value=f.alphaTest}function h(p,f){if(p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map)p.map.value=f.map,n(f.map,p.mapTransform);if(f.alphaMap)p.alphaMap.value=f.alphaMap,n(f.alphaMap,p.alphaMapTransform);if(f.alphaTest>0)p.alphaTest.value=f.alphaTest}function c(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,0.0001)}function d(p,f){if(f.gradientMap)p.gradientMap.value=f.gradientMap}function u(p,f){if(p.metalness.value=f.metalness,f.metalnessMap)p.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=f.roughness,f.roughnessMap)p.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,p.roughnessMapTransform);if(f.envMap)p.envMapIntensity.value=f.envMapIntensity}function m(p,f,E){if(p.ior.value=f.ior,f.sheen>0){if(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap)p.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,p.sheenColorMapTransform);if(f.sheenRoughnessMap)p.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(f.clearcoat>0){if(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap)p.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,p.clearcoatMapTransform);if(f.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(f.clearcoatNormalMap){if(p.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===tn)p.clearcoatNormalScale.value.negate()}}if(f.dispersion>0)p.dispersion.value=f.dispersion;if(f.iridescence>0){if(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap)p.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,p.iridescenceMapTransform);if(f.iridescenceThicknessMap)p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(f.transmission>0){if(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap)p.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=f.thickness,f.thicknessMap)p.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)}if(f.anisotropy>0){if(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap)p.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap)p.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,p.specularColorMapTransform);if(f.specularIntensityMap)p.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,p.specularIntensityMapTransform)}function y(p,f){if(f.matcap)p.matcap.value=f.matcap}function _(p,f){let E=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function pv(e,t,n,i){let s={},r={},o=[],a=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,b){let T=b.program;i.uniformBlockBinding(E,T)}function h(E,b){let T=s[E.id];if(T===void 0)y(E),T=c(E),s[E.id]=T,E.addEventListener("dispose",p);let P=b.program;i.updateUBOMapping(E,P);let k=t.render.frame;if(r[E.id]!==k)u(E),r[E.id]=k}function c(E){let b=d();E.__bindingPointIndex=b;let T=e.createBuffer(),{__size:P,usage:k}=E;return e.bindBuffer(e.UNIFORM_BUFFER,T),e.bufferData(e.UNIFORM_BUFFER,P,k),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,b,T),T}function d(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(E){let b=s[E.id],{uniforms:T,__cache:P}=E;e.bindBuffer(e.UNIFORM_BUFFER,b);for(let k=0,I=T.length;k<I;k++){let O=Array.isArray(T[k])?T[k]:[T[k]];for(let S=0,x=O.length;S<x;S++){let R=O[S];if(m(R,k,S,P)===!0){let B=R.__offset,V=Array.isArray(R.value)?R.value:[R.value],N=0;for(let Y=0;Y<V.length;Y++){let W=V[Y],te=_(W);if(typeof W==="number"||typeof W==="boolean")R.__data[0]=W,e.bufferSubData(e.UNIFORM_BUFFER,B+N,R.__data);else if(W.isMatrix3)R.__data[0]=W.elements[0],R.__data[1]=W.elements[1],R.__data[2]=W.elements[2],R.__data[3]=0,R.__data[4]=W.elements[3],R.__data[5]=W.elements[4],R.__data[6]=W.elements[5],R.__data[7]=0,R.__data[8]=W.elements[6],R.__data[9]=W.elements[7],R.__data[10]=W.elements[8],R.__data[11]=0;else W.toArray(R.__data,N),N+=te.storage/Float32Array.BYTES_PER_ELEMENT}e.bufferSubData(e.UNIFORM_BUFFER,B,R.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(E,b,T,P){let k=E.value,I=b+"_"+T;if(P[I]===void 0){if(typeof k==="number"||typeof k==="boolean")P[I]=k;else P[I]=k.clone();return!0}else{let O=P[I];if(typeof k==="number"||typeof k==="boolean"){if(O!==k)return P[I]=k,!0}else if(O.equals(k)===!1)return O.copy(k),!0}return!1}function y(E){let b=E.uniforms,T=0,P=16;for(let I=0,O=b.length;I<O;I++){let S=Array.isArray(b[I])?b[I]:[b[I]];for(let x=0,R=S.length;x<R;x++){let B=S[x],V=Array.isArray(B.value)?B.value:[B.value];for(let N=0,Y=V.length;N<Y;N++){let W=V[N],te=_(W),A=T%P,q=A%te.boundary,X=A+q;if(T+=q,X!==0&&P-X<te.storage)T+=P-X;B.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=T,T+=te.storage}}}let k=T%P;if(k>0)T+=P-k;return E.__size=T,E.__cache={},this}function _(E){let b={boundary:0,storage:0};if(typeof E==="number"||typeof E==="boolean")b.boundary=4,b.storage=4;else if(E.isVector2)b.boundary=8,b.storage=8;else if(E.isVector3||E.isColor)b.boundary=16,b.storage=12;else if(E.isVector4)b.boundary=16,b.storage=16;else if(E.isMatrix3)b.boundary=48,b.storage=48;else if(E.isMatrix4)b.boundary=64,b.storage=64;else if(E.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E);return b}function p(E){let b=E.target;b.removeEventListener("dispose",p);let T=o.indexOf(b.__bindingPointIndex);o.splice(T,1),e.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let E in s)e.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:h,dispose:f}}class al{constructor(e={}){let{canvas:t=hc(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;let m=new Uint32Array(4),y=new Int32Array(4),_=null,p=null,f=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,T=!1;this._outputColorSpace=ws;let P=0,k=0,I=null,O=-1,S=null,x=new _t,R=new _t,B=null,V=new qe(0),N=0,{width:Y,height:W}=t,te=1,A=null,q=null,X=new _t(0,0,Y,W),re=new _t(0,0,Y,W),ie=!1,Re=new zr,ue=!1,F=!1,J=new ct,Q=new D,fe=new _t,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function le(){return I===null?te:1}let M=n;function Se(v,z){return t.getContext(v,z)}try{let v={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${dh}`);if(t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",we,!1),M===null){if(M=Se("webgl2",v),M===null)if(Se("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let Pe,ze,me,et,j,ne,Le,je,$e,w,g,U,K,se,Z,be,ce,Ee,Fe,he,_e,Ce,Ie,ye;function Xe(){if(Pe=new Pm(M),Pe.init(),Ce=new hv(M,Pe),ze=new Tm(M,Pe,e,Ce),me=new ov(M,Pe),ze.reversedDepthBuffer&&d)me.buffers.depth.setReversed(!0);et=new Lm(M),j=new qg,ne=new lv(M,Pe,me,j,ze,Ce,et),Le=new Am(b),je=new Im(b),$e=new Bu(M),Ie=new wm(M,$e),w=new Dm(M,$e,et,Ie),g=new Nm(M,w,$e,et),Fe=new Um(M,ze,ne),be=new Em(j),U=new Zg(b,Le,je,Pe,ze,Ie,be),K=new fv(b,j),se=new Kg,Z=new nv(Pe),Ee=new Sm(b,Le,je,me,g,u,a),ce=new rv(b,g,ze),ye=new pv(M,et,ze,me),he=new Mm(M,Pe,et),_e=new zm(M,Pe,et),et.programs=U.programs,b.capabilities=ze,b.extensions=Pe,b.properties=j,b.renderLists=se,b.shadowMap=ce,b.state=me,b.info=et}Xe();let C=new Yc(b,M);this.xr=C,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let v=Pe.get("WEBGL_lose_context");if(v)v.loseContext()},this.forceContextRestore=function(){let v=Pe.get("WEBGL_lose_context");if(v)v.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(v){if(v===void 0)return;te=v,this.setSize(Y,W,!1)},this.getSize=function(v){return v.set(Y,W)},this.setSize=function(v,z,H=!0){if(C.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(Y=v,W=z,t.width=Math.floor(v*te),t.height=Math.floor(z*te),H===!0)t.style.width=v+"px",t.style.height=z+"px";this.setViewport(0,0,v,z)},this.getDrawingBufferSize=function(v){return v.set(Y*te,W*te).floor()},this.setDrawingBufferSize=function(v,z,H){Y=v,W=z,te=H,t.width=Math.floor(v*H),t.height=Math.floor(z*H),this.setViewport(0,0,v,z)},this.getCurrentViewport=function(v){return v.copy(x)},this.getViewport=function(v){return v.copy(X)},this.setViewport=function(v,z,H,G){if(v.isVector4)X.set(v.x,v.y,v.z,v.w);else X.set(v,z,H,G);me.viewport(x.copy(X).multiplyScalar(te).round())},this.getScissor=function(v){return v.copy(re)},this.setScissor=function(v,z,H,G){if(v.isVector4)re.set(v.x,v.y,v.z,v.w);else re.set(v,z,H,G);me.scissor(R.copy(re).multiplyScalar(te).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(v){me.setScissorTest(ie=v)},this.setOpaqueSort=function(v){A=v},this.setTransparentSort=function(v){q=v},this.getClearColor=function(v){return v.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(v=!0,z=!0,H=!0){let G=0;if(v){let L=!1;if(I!==null){let oe=I.texture.format;L=oe===Za||oe===Xa||oe===ja}if(L){let oe=I.texture.type,ve=oe===ei||oe===Ki||oe===bs||oe===Ji||oe===Va||oe===Wa,Me=Ee.getClearColor(),xe=Ee.getClearAlpha(),{r:Ne,g:Oe,b:De}=Me;if(ve)m[0]=Ne,m[1]=Oe,m[2]=De,m[3]=xe,M.clearBufferuiv(M.COLOR,0,m);else y[0]=Ne,y[1]=Oe,y[2]=De,y[3]=xe,M.clearBufferiv(M.COLOR,0,y)}else G|=M.COLOR_BUFFER_BIT}if(z)G|=M.DEPTH_BUFFER_BIT;if(H)G|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);M.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Ee.dispose(),se.dispose(),Z.dispose(),j.dispose(),Le.dispose(),je.dispose(),g.dispose(),Ie.dispose(),ye.dispose(),U.dispose(),C.dispose(),C.removeEventListener("sessionstart",Sn),C.removeEventListener("sessionend",wn),si.stop()};function ge(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let v=et.autoReset,z=ce.enabled,H=ce.autoUpdate,G=ce.needsUpdate,L=ce.type;Xe(),et.autoReset=v,ce.enabled=z,ce.autoUpdate=H,ce.needsUpdate=G,ce.type=L}function we(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function ae(v){let z=v.target;z.removeEventListener("dispose",ae),ee(z)}function ee(v){Te(v),j.remove(v)}function Te(v){let z=j.get(v).programs;if(z!==void 0){if(z.forEach(function(H){U.releaseProgram(H)}),v.isShaderMaterial)U.releaseShaderCache(v)}}this.renderBufferDirect=function(v,z,H,G,L,oe){if(z===null)z=Ae;let ve=L.isMesh&&L.matrixWorld.determinant()<0,Me=Hd(v,z,H,G,L);me.setMaterial(G,ve);let xe=H.index,Ne=1;if(G.wireframe===!0){if(xe=w.getWireframeAttribute(H),xe===void 0)return;Ne=2}let Oe=H.drawRange,De=H.attributes.position,Ye=Oe.start*Ne,at=(Oe.start+Oe.count)*Ne;if(oe!==null)Ye=Math.max(Ye,oe.start*Ne),at=Math.min(at,(oe.start+oe.count)*Ne);if(xe!==null)Ye=Math.max(Ye,0),at=Math.min(at,xe.count);else if(De!==void 0&&De!==null)Ye=Math.max(Ye,0),at=Math.min(at,De.count);let vt=at-Ye;if(vt<0||vt===1/0)return;Ie.setup(L,G,Me,H,xe);let ut,ht=he;if(xe!==null)ut=$e.get(xe),ht=_e,ht.setIndex(ut);if(L.isMesh)if(G.wireframe===!0)me.setLineWidth(G.wireframeLinewidth*le()),ht.setMode(M.LINES);else ht.setMode(M.TRIANGLES);else if(L.isLine){let Ue=G.linewidth;if(Ue===void 0)Ue=1;if(me.setLineWidth(Ue*le()),L.isLineSegments)ht.setMode(M.LINES);else if(L.isLineLoop)ht.setMode(M.LINE_LOOP);else ht.setMode(M.LINE_STRIP)}else if(L.isPoints)ht.setMode(M.POINTS);else if(L.isSprite)ht.setMode(M.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)Gi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(!Pe.get("WEBGL_multi_draw")){let{_multiDrawStarts:Ue,_multiDrawCounts:pt,_multiDrawCount:Je}=L,Jt=xe?$e.get(xe).bytesPerElement:1,Mi=j.get(G).currentProgram.getUniforms();for(let $t=0;$t<Je;$t++)Mi.setValue(M,"_gl_DrawID",$t),ht.render(Ue[$t]/Jt,pt[$t])}else ht.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else if(L.isInstancedMesh)ht.renderInstances(Ye,vt,L.count);else if(H.isInstancedBufferGeometry){let Ue=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,pt=Math.min(H.instanceCount,Ue);ht.renderInstances(Ye,vt,pt)}else ht.render(Ye,vt)};function He(v,z,H){if(v.transparent===!0&&v.side===Pt&&v.forceSinglePass===!1)v.side=tn,v.needsUpdate=!0,Xs(v,z,H),v.side=$n,v.needsUpdate=!0,Xs(v,z,H),v.side=Pt;else Xs(v,z,H)}this.compile=function(v,z,H=null){if(H===null)H=v;if(p=Z.get(H),p.init(z),E.push(p),H.traverseVisible(function(L){if(L.isLight&&L.layers.test(z.layers)){if(p.pushLight(L),L.castShadow)p.pushShadow(L)}}),v!==H)v.traverseVisible(function(L){if(L.isLight&&L.layers.test(z.layers)){if(p.pushLight(L),L.castShadow)p.pushShadow(L)}});p.setupLights();let G=new Set;return v.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let oe=L.material;if(oe)if(Array.isArray(oe))for(let ve=0;ve<oe.length;ve++){let Me=oe[ve];He(Me,H,L),G.add(Me)}else He(oe,H,L),G.add(oe)}),p=E.pop(),G},this.compileAsync=function(v,z,H=null){let G=this.compile(v,z,H);return new Promise((L)=>{function oe(){if(G.forEach(function(ve){if(j.get(ve).currentProgram.isReady())G.delete(ve)}),G.size===0){L(v);return}setTimeout(oe,10)}if(Pe.get("KHR_parallel_shader_compile")!==null)oe();else setTimeout(oe,10)})};let lt=null;function rt(v){if(lt)lt(v)}function Sn(){si.stop()}function wn(){si.start()}let si=new Fc;if(si.setAnimationLoop(rt),typeof self<"u")si.setContext(self);this.setAnimationLoop=function(v){lt=v,C.setAnimationLoop(v),v===null?si.stop():si.start()},C.addEventListener("sessionstart",Sn),C.addEventListener("sessionend",wn),this.render=function(v,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(v.matrixWorldAutoUpdate===!0)v.updateMatrixWorld();if(z.parent===null&&z.matrixWorldAutoUpdate===!0)z.updateMatrixWorld();if(C.enabled===!0&&C.isPresenting===!0){if(C.cameraAutoUpdate===!0)C.updateCamera(z);z=C.getCamera()}if(v.isScene===!0)v.onBeforeRender(b,v,z,I);if(p=Z.get(v,E.length),p.init(z),E.push(p),J.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Re.setFromProjectionMatrix(J,Eo,z.reversedDepth),F=this.localClippingEnabled,ue=be.init(this.clippingPlanes,F),_=se.get(v,f.length),_.init(),f.push(_),C.enabled===!0&&C.isPresenting===!0){let oe=b.xr.getDepthSensingMesh();if(oe!==null)fa(oe,z,-1/0,b.sortObjects)}if(fa(v,z,0,b.sortObjects),_.finish(),b.sortObjects===!0)_.sort(A,q);if(ke=C.enabled===!1||C.isPresenting===!1||C.hasDepthSensing()===!1,ke)Ee.addToRenderList(_,v);if(this.info.render.frame++,ue===!0)be.beginShadows();let H=p.state.shadowsArray;if(ce.render(H,v,z),ue===!0)be.endShadows();if(this.info.autoReset===!0)this.info.reset();let G=_.opaque,L=_.transmissive;if(p.setupLights(),z.isArrayCamera){let oe=z.cameras;if(L.length>0)for(let ve=0,Me=oe.length;ve<Me;ve++){let xe=oe[ve];Hl(G,L,v,xe)}if(ke)Ee.render(v);for(let ve=0,Me=oe.length;ve<Me;ve++){let xe=oe[ve];Bl(_,v,xe,xe.viewport)}}else{if(L.length>0)Hl(G,L,v,z);if(ke)Ee.render(v);Bl(_,v,z)}if(I!==null&&k===0)ne.updateMultisampleRenderTarget(I),ne.updateRenderTargetMipmap(I);if(v.isScene===!0)v.onAfterRender(b,v,z);if(Ie.resetDefaultState(),O=-1,S=null,E.pop(),E.length>0){if(p=E[E.length-1],ue===!0)be.setGlobalState(b.clippingPlanes,p.state.camera)}else p=null;if(f.pop(),f.length>0)_=f[f.length-1];else _=null};function fa(v,z,H,G){if(v.visible===!1)return;if(v.layers.test(z.layers)){if(v.isGroup)H=v.renderOrder;else if(v.isLOD){if(v.autoUpdate===!0)v.update(z)}else if(v.isLight){if(p.pushLight(v),v.castShadow)p.pushShadow(v)}else if(v.isSprite){if(!v.frustumCulled||Re.intersectsSprite(v)){if(G)fe.setFromMatrixPosition(v.matrixWorld).applyMatrix4(J);let ve=g.update(v),Me=v.material;if(Me.visible)_.push(v,ve,Me,H,fe.z,null)}}else if(v.isMesh||v.isLine||v.isPoints){if(!v.frustumCulled||Re.intersectsObject(v)){let ve=g.update(v),Me=v.material;if(G){if(v.boundingSphere!==void 0){if(v.boundingSphere===null)v.computeBoundingSphere();fe.copy(v.boundingSphere.center)}else{if(ve.boundingSphere===null)ve.computeBoundingSphere();fe.copy(ve.boundingSphere.center)}fe.applyMatrix4(v.matrixWorld).applyMatrix4(J)}if(Array.isArray(Me)){let xe=ve.groups;for(let Ne=0,Oe=xe.length;Ne<Oe;Ne++){let De=xe[Ne],Ye=Me[De.materialIndex];if(Ye&&Ye.visible)_.push(v,ve,Ye,H,fe.z,De)}}else if(Me.visible)_.push(v,ve,Me,H,fe.z,null)}}}let oe=v.children;for(let ve=0,Me=oe.length;ve<Me;ve++)fa(oe[ve],z,H,G)}function Bl(v,z,H,G){let{opaque:L,transmissive:oe,transparent:ve}=v;if(p.setupLightsView(H),ue===!0)be.setGlobalState(b.clippingPlanes,H);if(G)me.viewport(x.copy(G));if(L.length>0)js(L,z,H);if(oe.length>0)js(oe,z,H);if(ve.length>0)js(ve,z,H);me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Hl(v,z,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(p.state.transmissionRenderTarget[G.id]===void 0)p.state.transmissionRenderTarget[G.id]=new Fn(1,1,{generateMipmaps:!0,type:Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float")?xs:ei,minFilter:Yi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace});let oe=p.state.transmissionRenderTarget[G.id],ve=G.viewport||x;oe.setSize(ve.z*b.transmissionResolutionScale,ve.w*b.transmissionResolutionScale);let Me=b.getRenderTarget(),xe=b.getActiveCubeFace(),Ne=b.getActiveMipmapLevel();if(b.setRenderTarget(oe),b.getClearColor(V),N=b.getClearAlpha(),N<1)b.setClearColor(16777215,0.5);if(b.clear(),ke)Ee.render(H);let Oe=b.toneMapping;b.toneMapping=vn;let De=G.viewport;if(G.viewport!==void 0)G.viewport=void 0;if(p.setupLightsView(G),ue===!0)be.setGlobalState(b.clippingPlanes,G);if(js(v,H,G),ne.updateMultisampleRenderTarget(oe),ne.updateRenderTargetMipmap(oe),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let at=0,vt=z.length;at<vt;at++){let ut=z[at],{object:ht,geometry:Ue,material:pt,group:Je}=ut;if(pt.side===Pt&&ht.layers.test(G.layers)){let Jt=pt.side;pt.side=tn,pt.needsUpdate=!0,Gl(ht,H,G,Ue,pt,Je),pt.side=Jt,pt.needsUpdate=!0,Ye=!0}}if(Ye===!0)ne.updateMultisampleRenderTarget(oe),ne.updateRenderTargetMipmap(oe)}if(b.setRenderTarget(Me,xe,Ne),b.setClearColor(V,N),De!==void 0)G.viewport=De;b.toneMapping=Oe}function js(v,z,H){let G=z.isScene===!0?z.overrideMaterial:null;for(let L=0,oe=v.length;L<oe;L++){let ve=v[L],{object:Me,geometry:xe,group:Ne,material:Oe}=ve;if(Oe.allowOverride===!0&&G!==null)Oe=G;if(Me.layers.test(H.layers))Gl(Me,z,H,xe,Oe,Ne)}}function Gl(v,z,H,G,L,oe){if(v.onBeforeRender(b,z,H,G,L,oe),v.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),L.onBeforeRender(b,z,H,G,v,oe),L.transparent===!0&&L.side===Pt&&L.forceSinglePass===!1)L.side=tn,L.needsUpdate=!0,b.renderBufferDirect(H,z,G,L,v,oe),L.side=$n,L.needsUpdate=!0,b.renderBufferDirect(H,z,G,L,v,oe),L.side=Pt;else b.renderBufferDirect(H,z,G,L,v,oe);v.onAfterRender(b,z,H,G,L,oe)}function Xs(v,z,H){if(z.isScene!==!0)z=Ae;let G=j.get(v),L=p.state.lights,oe=p.state.shadowsArray,ve=L.state.version,Me=U.getParameters(v,L.state,oe,z,H),xe=U.getProgramCacheKey(Me),Ne=G.programs;if(G.environment=v.isMeshStandardMaterial?z.environment:null,G.fog=z.fog,G.envMap=(v.isMeshStandardMaterial?je:Le).get(v.envMap||G.environment),G.envMapRotation=G.environment!==null&&v.envMap===null?z.environmentRotation:v.envMapRotation,Ne===void 0)v.addEventListener("dispose",ae),Ne=new Map,G.programs=Ne;let Oe=Ne.get(xe);if(Oe!==void 0){if(G.currentProgram===Oe&&G.lightsStateVersion===ve)return Wl(v,Me),Oe}else Me.uniforms=U.getUniforms(v),v.onBeforeCompile(Me,b),Oe=U.acquireProgram(Me,xe),Ne.set(xe,Oe),G.uniforms=Me.uniforms;let De=G.uniforms;if(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)De.clippingPlanes=be.uniform;if(Wl(v,Me),G.needsLights=Vd(v),G.lightsStateVersion=ve,G.needsLights)De.ambientLightColor.value=L.state.ambient,De.lightProbe.value=L.state.probe,De.directionalLights.value=L.state.directional,De.directionalLightShadows.value=L.state.directionalShadow,De.spotLights.value=L.state.spot,De.spotLightShadows.value=L.state.spotShadow,De.rectAreaLights.value=L.state.rectArea,De.ltc_1.value=L.state.rectAreaLTC1,De.ltc_2.value=L.state.rectAreaLTC2,De.pointLights.value=L.state.point,De.pointLightShadows.value=L.state.pointShadow,De.hemisphereLights.value=L.state.hemi,De.directionalShadowMap.value=L.state.directionalShadowMap,De.directionalShadowMatrix.value=L.state.directionalShadowMatrix,De.spotShadowMap.value=L.state.spotShadowMap,De.spotLightMatrix.value=L.state.spotLightMatrix,De.spotLightMap.value=L.state.spotLightMap,De.pointShadowMap.value=L.state.pointShadowMap,De.pointShadowMatrix.value=L.state.pointShadowMatrix;return G.currentProgram=Oe,G.uniformsList=null,Oe}function Vl(v){if(v.uniformsList===null){let z=v.currentProgram.getUniforms();v.uniformsList=Ls.seqWithValue(z.seq,v.uniforms)}return v.uniformsList}function Wl(v,z){let H=j.get(v);H.outputColorSpace=z.outputColorSpace,H.batching=z.batching,H.batchingColor=z.batchingColor,H.instancing=z.instancing,H.instancingColor=z.instancingColor,H.instancingMorph=z.instancingMorph,H.skinning=z.skinning,H.morphTargets=z.morphTargets,H.morphNormals=z.morphNormals,H.morphColors=z.morphColors,H.morphTargetsCount=z.morphTargetsCount,H.numClippingPlanes=z.numClippingPlanes,H.numIntersection=z.numClipIntersection,H.vertexAlphas=z.vertexAlphas,H.vertexTangents=z.vertexTangents,H.toneMapping=z.toneMapping}function Hd(v,z,H,G,L){if(z.isScene!==!0)z=Ae;ne.resetTextureUnits();let oe=z.fog,ve=G.isMeshStandardMaterial?z.environment:null,Me=I===null?b.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ms,xe=(G.isMeshStandardMaterial?je:Le).get(G.envMap||ve),Ne=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Oe=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),De=!!H.morphAttributes.position,Ye=!!H.morphAttributes.normal,at=!!H.morphAttributes.color,vt=vn;if(G.toneMapped){if(I===null||I.isXRRenderTarget===!0)vt=b.toneMapping}let ut=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ht=ut!==void 0?ut.length:0,Ue=j.get(G),pt=p.state.lights;if(ue===!0){if(F===!0||v!==S){let Nt=v===S&&G.id===O;be.setState(G,v,Nt)}}let Je=!1;if(G.version===Ue.__version){if(Ue.needsLights&&Ue.lightsStateVersion!==pt.state.version)Je=!0;else if(Ue.outputColorSpace!==Me)Je=!0;else if(L.isBatchedMesh&&Ue.batching===!1)Je=!0;else if(!L.isBatchedMesh&&Ue.batching===!0)Je=!0;else if(L.isBatchedMesh&&Ue.batchingColor===!0&&L.colorTexture===null)Je=!0;else if(L.isBatchedMesh&&Ue.batchingColor===!1&&L.colorTexture!==null)Je=!0;else if(L.isInstancedMesh&&Ue.instancing===!1)Je=!0;else if(!L.isInstancedMesh&&Ue.instancing===!0)Je=!0;else if(L.isSkinnedMesh&&Ue.skinning===!1)Je=!0;else if(!L.isSkinnedMesh&&Ue.skinning===!0)Je=!0;else if(L.isInstancedMesh&&Ue.instancingColor===!0&&L.instanceColor===null)Je=!0;else if(L.isInstancedMesh&&Ue.instancingColor===!1&&L.instanceColor!==null)Je=!0;else if(L.isInstancedMesh&&Ue.instancingMorph===!0&&L.morphTexture===null)Je=!0;else if(L.isInstancedMesh&&Ue.instancingMorph===!1&&L.morphTexture!==null)Je=!0;else if(Ue.envMap!==xe)Je=!0;else if(G.fog===!0&&Ue.fog!==oe)Je=!0;else if(Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==be.numPlanes||Ue.numIntersection!==be.numIntersection))Je=!0;else if(Ue.vertexAlphas!==Ne)Je=!0;else if(Ue.vertexTangents!==Oe)Je=!0;else if(Ue.morphTargets!==De)Je=!0;else if(Ue.morphNormals!==Ye)Je=!0;else if(Ue.morphColors!==at)Je=!0;else if(Ue.toneMapping!==vt)Je=!0;else if(Ue.morphTargetsCount!==ht)Je=!0}else Je=!0,Ue.__version=G.version;let Jt=Ue.currentProgram;if(Je===!0)Jt=Xs(G,z,L);let Mi=!1,$t=!1,hs=!1,mt=Jt.getUniforms(),sn=Ue.uniforms;if(me.useProgram(Jt.program))Mi=!0,$t=!0,hs=!0;if(G.id!==O)O=G.id,$t=!0;if(Mi||S!==v){if(me.buffers.depth.getReversed()&&v.reversedDepth!==!0)v._reversedDepth=!0,v.updateProjectionMatrix();mt.setValue(M,"projectionMatrix",v.projectionMatrix),mt.setValue(M,"viewMatrix",v.matrixWorldInverse);let Xt=mt.map.cameraPosition;if(Xt!==void 0)Xt.setValue(M,Q.setFromMatrixPosition(v.matrixWorld));if(ze.logarithmicDepthBuffer)mt.setValue(M,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2));if(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)mt.setValue(M,"isOrthographic",v.isOrthographicCamera===!0);if(S!==v)S=v,$t=!0,hs=!0}if(L.isSkinnedMesh){mt.setOptional(M,L,"bindMatrix"),mt.setOptional(M,L,"bindMatrixInverse");let Nt=L.skeleton;if(Nt){if(Nt.boneTexture===null)Nt.computeBoneTexture();mt.setValue(M,"boneTexture",Nt.boneTexture,ne)}}if(L.isBatchedMesh){if(mt.setOptional(M,L,"batchingTexture"),mt.setValue(M,"batchingTexture",L._matricesTexture,ne),mt.setOptional(M,L,"batchingIdTexture"),mt.setValue(M,"batchingIdTexture",L._indirectTexture,ne),mt.setOptional(M,L,"batchingColorTexture"),L._colorsTexture!==null)mt.setValue(M,"batchingColorTexture",L._colorsTexture,ne)}let rn=H.morphAttributes;if(rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)Fe.update(L,H,Jt);if($t||Ue.receiveShadow!==L.receiveShadow)Ue.receiveShadow=L.receiveShadow,mt.setValue(M,"receiveShadow",L.receiveShadow);if(G.isMeshGouraudMaterial&&G.envMap!==null)sn.envMap.value=xe,sn.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1;if(G.isMeshStandardMaterial&&G.envMap===null&&z.environment!==null)sn.envMapIntensity.value=z.environmentIntensity;if($t){if(mt.setValue(M,"toneMappingExposure",b.toneMappingExposure),Ue.needsLights)Gd(sn,hs);if(oe&&G.fog===!0)K.refreshFogUniforms(sn,oe);K.refreshMaterialUniforms(sn,G,te,W,p.state.transmissionRenderTarget[v.id]),Ls.upload(M,Vl(Ue),sn,ne)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0)Ls.upload(M,Vl(Ue),sn,ne),G.uniformsNeedUpdate=!1;if(G.isSpriteMaterial)mt.setValue(M,"center",L.center);if(mt.setValue(M,"modelViewMatrix",L.modelViewMatrix),mt.setValue(M,"normalMatrix",L.normalMatrix),mt.setValue(M,"modelMatrix",L.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Nt=G.uniformsGroups;for(let Xt=0,pa=Nt.length;Xt<pa;Xt++){let ri=Nt[Xt];ye.update(ri,Jt),ye.bind(ri,Jt)}}return Jt}function Gd(v,z){v.ambientLightColor.needsUpdate=z,v.lightProbe.needsUpdate=z,v.directionalLights.needsUpdate=z,v.directionalLightShadows.needsUpdate=z,v.pointLights.needsUpdate=z,v.pointLightShadows.needsUpdate=z,v.spotLights.needsUpdate=z,v.spotLightShadows.needsUpdate=z,v.rectAreaLights.needsUpdate=z,v.hemisphereLights.needsUpdate=z}function Vd(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(v,z,H){let G=j.get(v);if(G.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1)G.__useRenderToTexture=!1;j.get(v.texture).__webglTexture=z,j.get(v.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:H,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,z){let H=j.get(v);H.__webglFramebuffer=z,H.__useDefaultFramebuffer=z===void 0};let Wd=M.createFramebuffer();this.setRenderTarget=function(v,z=0,H=0){I=v,P=z,k=H;let G=!0,L=null,oe=!1,ve=!1;if(v){let xe=j.get(v);if(xe.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(M.FRAMEBUFFER,null),G=!1;else if(xe.__webglFramebuffer===void 0)ne.setupRenderTarget(v);else if(xe.__hasExternalTextures)ne.rebindTextures(v,j.get(v.texture).__webglTexture,j.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let De=v.depthTexture;if(xe.__boundDepthTexture!==De){if(De!==null&&j.has(De)&&(v.width!==De.image.width||v.height!==De.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(v)}}let Ne=v.texture;if(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)ve=!0;let Oe=j.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget){if(Array.isArray(Oe[z]))L=Oe[z][H];else L=Oe[z];oe=!0}else if(v.samples>0&&ne.useMultisampledRTT(v)===!1)L=j.get(v).__webglMultisampledFramebuffer;else if(Array.isArray(Oe))L=Oe[H];else L=Oe;x.copy(v.viewport),R.copy(v.scissor),B=v.scissorTest}else x.copy(X).multiplyScalar(te).floor(),R.copy(re).multiplyScalar(te).floor(),B=ie;if(H!==0)L=Wd;if(me.bindFramebuffer(M.FRAMEBUFFER,L)&&G)me.drawBuffers(v,L);if(me.viewport(x),me.scissor(R),me.setScissorTest(B),oe){let xe=j.get(v.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+z,xe.__webglTexture,H)}else if(ve){let xe=z;for(let Ne=0;Ne<v.textures.length;Ne++){let Oe=j.get(v.textures[Ne]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+Ne,Oe.__webglTexture,H,xe)}}else if(v!==null&&H!==0){let xe=j.get(v.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,xe.__webglTexture,H)}O=-1},this.readRenderTargetPixels=function(v,z,H,G,L,oe,ve,Me=0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=j.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ve!==void 0)xe=xe[ve];if(xe){me.bindFramebuffer(M.FRAMEBUFFER,xe);try{let Ne=v.textures[Me],{format:Oe,type:De}=Ne;if(!ze.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ze.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(z>=0&&z<=v.width-G&&(H>=0&&H<=v.height-L)){if(v.textures.length>1)M.readBuffer(M.COLOR_ATTACHMENT0+Me);M.readPixels(z,H,G,L,Ce.convert(Oe),Ce.convert(De),oe)}}finally{let Ne=I!==null?j.get(I).__webglFramebuffer:null;me.bindFramebuffer(M.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(v,z,H,G,L,oe,ve,Me=0){if(!(v&&v.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=j.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ve!==void 0)xe=xe[ve];if(xe)if(z>=0&&z<=v.width-G&&(H>=0&&H<=v.height-L)){me.bindFramebuffer(M.FRAMEBUFFER,xe);let Ne=v.textures[Me],{format:Oe,type:De}=Ne;if(!ze.textureFormatReadable(Oe))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ze.textureTypeReadable(De))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=M.createBuffer();if(M.bindBuffer(M.PIXEL_PACK_BUFFER,Ye),M.bufferData(M.PIXEL_PACK_BUFFER,oe.byteLength,M.STREAM_READ),v.textures.length>1)M.readBuffer(M.COLOR_ATTACHMENT0+Me);M.readPixels(z,H,G,L,Ce.convert(Oe),Ce.convert(De),0);let at=I!==null?j.get(I).__webglFramebuffer:null;me.bindFramebuffer(M.FRAMEBUFFER,at);let vt=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await cc(M,vt,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,Ye),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,oe),M.deleteBuffer(Ye),M.deleteSync(vt),oe}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,z=null,H=0){let G=Math.pow(2,-H),L=Math.floor(v.image.width*G),oe=Math.floor(v.image.height*G),ve=z!==null?z.x:0,Me=z!==null?z.y:0;ne.setTexture2D(v,0),M.copyTexSubImage2D(M.TEXTURE_2D,H,0,0,ve,Me,L,oe),me.unbindTexture()};let jd=M.createFramebuffer(),Xd=M.createFramebuffer();if(this.copyTextureToTexture=function(v,z,H=null,G=null,L=0,oe=null){if(oe===null)if(L!==0)Gi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=L,L=0;else oe=0;let ve,Me,xe,Ne,Oe,De,Ye,at,vt,ut=v.isCompressedTexture?v.mipmaps[oe]:v.image;if(H!==null)ve=H.max.x-H.min.x,Me=H.max.y-H.min.y,xe=H.isBox3?H.max.z-H.min.z:1,Ne=H.min.x,Oe=H.min.y,De=H.isBox3?H.min.z:0;else{let rn=Math.pow(2,-L);if(ve=Math.floor(ut.width*rn),Me=Math.floor(ut.height*rn),v.isDataArrayTexture)xe=ut.depth;else if(v.isData3DTexture)xe=Math.floor(ut.depth*rn);else xe=1;Ne=0,Oe=0,De=0}if(G!==null)Ye=G.x,at=G.y,vt=G.z;else Ye=0,at=0,vt=0;let ht=Ce.convert(z.format),Ue=Ce.convert(z.type),pt;if(z.isData3DTexture)ne.setTexture3D(z,0),pt=M.TEXTURE_3D;else if(z.isDataArrayTexture||z.isCompressedArrayTexture)ne.setTexture2DArray(z,0),pt=M.TEXTURE_2D_ARRAY;else ne.setTexture2D(z,0),pt=M.TEXTURE_2D;M.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,z.flipY),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),M.pixelStorei(M.UNPACK_ALIGNMENT,z.unpackAlignment);let Je=M.getParameter(M.UNPACK_ROW_LENGTH),Jt=M.getParameter(M.UNPACK_IMAGE_HEIGHT),Mi=M.getParameter(M.UNPACK_SKIP_PIXELS),$t=M.getParameter(M.UNPACK_SKIP_ROWS),hs=M.getParameter(M.UNPACK_SKIP_IMAGES);M.pixelStorei(M.UNPACK_ROW_LENGTH,ut.width),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,ut.height),M.pixelStorei(M.UNPACK_SKIP_PIXELS,Ne),M.pixelStorei(M.UNPACK_SKIP_ROWS,Oe),M.pixelStorei(M.UNPACK_SKIP_IMAGES,De);let mt=v.isDataArrayTexture||v.isData3DTexture,sn=z.isDataArrayTexture||z.isData3DTexture;if(v.isDepthTexture){let rn=j.get(v),Nt=j.get(z),Xt=j.get(rn.__renderTarget),pa=j.get(Nt.__renderTarget);me.bindFramebuffer(M.READ_FRAMEBUFFER,Xt.__webglFramebuffer),me.bindFramebuffer(M.DRAW_FRAMEBUFFER,pa.__webglFramebuffer);for(let ri=0;ri<xe;ri++){if(mt)M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,j.get(v).__webglTexture,L,De+ri),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,j.get(z).__webglTexture,oe,vt+ri);M.blitFramebuffer(Ne,Oe,ve,Me,Ye,at,ve,Me,M.DEPTH_BUFFER_BIT,M.NEAREST)}me.bindFramebuffer(M.READ_FRAMEBUFFER,null),me.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(L!==0||v.isRenderTargetTexture||j.has(v)){let rn=j.get(v),Nt=j.get(z);me.bindFramebuffer(M.READ_FRAMEBUFFER,jd),me.bindFramebuffer(M.DRAW_FRAMEBUFFER,Xd);for(let Xt=0;Xt<xe;Xt++){if(mt)M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,rn.__webglTexture,L,De+Xt);else M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,rn.__webglTexture,L);if(sn)M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Nt.__webglTexture,oe,vt+Xt);else M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,Nt.__webglTexture,oe);if(L!==0)M.blitFramebuffer(Ne,Oe,ve,Me,Ye,at,ve,Me,M.COLOR_BUFFER_BIT,M.NEAREST);else if(sn)M.copyTexSubImage3D(pt,oe,Ye,at,vt+Xt,Ne,Oe,ve,Me);else M.copyTexSubImage2D(pt,oe,Ye,at,Ne,Oe,ve,Me)}me.bindFramebuffer(M.READ_FRAMEBUFFER,null),me.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(sn)if(v.isDataTexture||v.isData3DTexture)M.texSubImage3D(pt,oe,Ye,at,vt,ve,Me,xe,ht,Ue,ut.data);else if(z.isCompressedArrayTexture)M.compressedTexSubImage3D(pt,oe,Ye,at,vt,ve,Me,xe,ht,ut.data);else M.texSubImage3D(pt,oe,Ye,at,vt,ve,Me,xe,ht,Ue,ut);else if(v.isDataTexture)M.texSubImage2D(M.TEXTURE_2D,oe,Ye,at,ve,Me,ht,Ue,ut.data);else if(v.isCompressedTexture)M.compressedTexSubImage2D(M.TEXTURE_2D,oe,Ye,at,ut.width,ut.height,ht,ut.data);else M.texSubImage2D(M.TEXTURE_2D,oe,Ye,at,ve,Me,ht,Ue,ut);if(M.pixelStorei(M.UNPACK_ROW_LENGTH,Je),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,Jt),M.pixelStorei(M.UNPACK_SKIP_PIXELS,Mi),M.pixelStorei(M.UNPACK_SKIP_ROWS,$t),M.pixelStorei(M.UNPACK_SKIP_IMAGES,hs),oe===0&&z.generateMipmaps)M.generateMipmap(pt);me.unbindTexture()},this.initRenderTarget=function(v){if(j.get(v).__webglFramebuffer===void 0)ne.setupRenderTarget(v)},this.initTexture=function(v){if(v.isCubeTexture)ne.setTextureCube(v,0);else if(v.isData3DTexture)ne.setTexture3D(v,0);else if(v.isDataArrayTexture||v.isCompressedArrayTexture)ne.setTexture2DArray(v,0);else ne.setTexture2D(v,0);me.unbindTexture()},this.resetState=function(){P=0,k=0,I=null,me.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Eo}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}var Kc={type:"change"},ll={type:"start"},$c={type:"end"},Xr=new Qi,Jc=new mn,mv=Math.cos(70*ko.DEG2RAD),Mt=new D,qt=2*Math.PI,ot={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ol=0.000001;class hl extends Br{constructor(e,t=null){super(e,t);if(this.state=ot.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Kn.ROTATE,MIDDLE:Kn.DOLLY,RIGHT:Kn.PAN},this.touches={ONE:Jn.ROTATE,TWO:Jn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new _n,this._lastTargetPosition=new D,this._quat=new _n().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ds,this._sphericalDelta=new Ds,this._scale=1,this._panOffset=new D,this._rotateStart=new Ge,this._rotateEnd=new Ge,this._rotateDelta=new Ge,this._panStart=new Ge,this._panEnd=new Ge,this._panDelta=new Ge,this._dollyStart=new Ge,this._dollyEnd=new Ge,this._dollyDelta=new Ge,this._dollyDirection=new D,this._mouse=new Ge,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=vv.bind(this),this._onPointerDown=gv.bind(this),this._onPointerUp=_v.bind(this),this._onContextMenu=Tv.bind(this),this._onMouseWheel=xv.bind(this),this._onKeyDown=Sv.bind(this),this._onTouchStart=wv.bind(this),this._onTouchMove=Mv.bind(this),this._onMouseDown=yv.bind(this),this._onMouseMove=bv.bind(this),this._interceptControlDown=Ev.bind(this),this._interceptControlUp=Av.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Kc),this.update(),this.state=ot.NONE}update(e=null){let t=this.object.position;if(Mt.copy(t).sub(this.target),Mt.applyQuaternion(this._quat),this._spherical.setFromVector3(Mt),this.autoRotate&&this.state===ot.NONE)this._rotateLeft(this._getAutoRotationAngle(e));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;if(isFinite(n)&&isFinite(i)){if(n<-Math.PI)n+=qt;else if(n>Math.PI)n-=qt;if(i<-Math.PI)i+=qt;else if(i>Math.PI)i-=qt;if(n<=i)this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(Mt.setFromSpherical(this._spherical),Mt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Mt),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=Mt.length();r=this._clampDistance(o*this._scale);let a=o-r;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),s=!!a}else if(this.object.isOrthographicCamera){let o=new D(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=a!==this.object.zoom;let l=new D(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),r=Mt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(r!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position);else if(Xr.origin.copy(this.object.position),Xr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Xr.direction))<mv)this.object.lookAt(this.target);else Jc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Xr.intersectPlane(Jc,this.target)}else if(this.object.isOrthographicCamera){let r=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom)this.object.updateProjectionMatrix(),s=!0}if(this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>ol||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ol||this._lastTargetPosition.distanceToSquared(this.target)>ol)return this.dispatchEvent(Kc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(e){if(e!==null)return qt/60*this.autoRotateSpeed*e;else return qt/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*0.01);return Math.pow(0.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Mt.setFromMatrixColumn(t,0),Mt.multiplyScalar(-e),this._panOffset.add(Mt)}_panUp(e,t){if(this.screenSpacePanning===!0)Mt.setFromMatrixColumn(t,1);else Mt.setFromMatrixColumn(t,0),Mt.crossVectors(this.object.up,Mt);Mt.multiplyScalar(e),this._panOffset.add(Mt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Mt.copy(i).sub(this.target);let s=Mt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,s=t-n.top,{width:r,height:o}=n;this._mouse.x=i/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(qt*this._rotateDelta.x/t.clientHeight),this._rotateUp(qt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){if(this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){if(this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0)this._dollyIn(this._getZoomScale(e.deltaY));else if(e.deltaY>0)this._dollyOut(this._getZoomScale(e.deltaY));this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(qt*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);t=!0;break;case this.keys.BOTTOM:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(-qt*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);t=!0;break;case this.keys.LEFT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(qt*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);t=!0;break;case this.keys.RIGHT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(-qt*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);t=!0;break}if(t)e.preventDefault(),this.update()}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enablePan)this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enableRotate)this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=0.5*(e.pageX+n.x),s=0.5*(e.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(qt*this._rotateDelta.x/t.clientHeight),this._rotateUp(qt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*0.5,o=(e.pageY+t.y)*0.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enablePan)this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enableRotate)this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];if(t===void 0)t=new Ge,this._pointerPositions[e.pointerId]=t;t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}if(e.ctrlKey&&!this._controlActive)n.deltaY*=10;return n}}function gv(e){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(e))return;if(this._addPointer(e),e.pointerType==="touch")this._onTouchStart(e);else this._onMouseDown(e)}function vv(e){if(this.enabled===!1)return;if(e.pointerType==="touch")this._onTouchMove(e);else this._onMouseMove(e)}function _v(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent($c),this.state=ot.NONE;break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function yv(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Kn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=ot.DOLLY;break;case Kn.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=ot.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=ot.ROTATE}break;case Kn.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=ot.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=ot.PAN}break;default:this.state=ot.NONE}if(this.state!==ot.NONE)this.dispatchEvent(ll)}function bv(e){switch(this.state){case ot.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case ot.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case ot.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function xv(e){if(this.enabled===!1||this.enableZoom===!1||this.state!==ot.NONE)return;e.preventDefault(),this.dispatchEvent(ll),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent($c)}function Sv(e){if(this.enabled===!1)return;this._handleKeyDown(e)}function wv(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case Jn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=ot.TOUCH_ROTATE;break;case Jn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=ot.TOUCH_PAN;break;default:this.state=ot.NONE}break;case 2:switch(this.touches.TWO){case Jn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=ot.TOUCH_DOLLY_PAN;break;case Jn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=ot.TOUCH_DOLLY_ROTATE;break;default:this.state=ot.NONE}break;default:this.state=ot.NONE}if(this.state!==ot.NONE)this.dispatchEvent(ll)}function Mv(e){switch(this._trackPointer(e),this.state){case ot.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case ot.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case ot.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case ot.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=ot.NONE}}function Tv(e){if(this.enabled===!1)return;e.preventDefault()}function Ev(e){if(e.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function Av(e){if(e.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function Yr(e,t,n){let i=e.length,s=new Uint32Array(2*i),r=new Float32Array(6*i),o=[];return e.forEach(([a,l,h],c)=>{let d=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let u=a;u<a+l;u++)for(let m=0,y=3*(n?n[u]:u);m<3;m++){let _=t[y+m];if(_<d[m])d[m]=_;if(_>d[m+3])d[m+3]=_}s[2*c]=a,s[2*c+1]=l,r.set(d,6*c),o.push(h)}),{n:i,at:s,box:r,id:o}}var cl=new ct,Qc=new Ge,xi=new Or,On=new D,zt=new D,Zr=new D;function kv(e,t,n){let i=0,s=n;for(let r=0;r<3;r++){let o=r?r===1?On.y:On.z:On.x,a=r?r===1?zt.y:zt.z:zt.x,l=e[6*t+r]-0.000001,h=e[6*t+r+3]+0.000001;if(Math.abs(a)<0.000000000001){if(o<l||o>h)return 1/0;continue}let c=(l-o)/a,d=(h-o)/a;if(c<d){if(c>i)i=c;if(d<s)s=d}else{if(d>i)i=d;if(c<s)s=c}if(i>s)return 1/0}return i}function qr(e,t,n,i,s){let r=e[t],o=e[t+1],a=e[t+2],l=e[n]-r,h=e[n+1]-o,c=e[n+2]-a,d=e[i]-r,u=e[i+1]-o,m=e[i+2]-a,y=zt.y*m-zt.z*u,_=zt.z*d-zt.x*m,p=zt.x*u-zt.y*d,f=l*y+h*_+c*p;if(s?Math.abs(f)<0.00000000000000000001:f<0.00000000000000000001)return 1/0;let E=On.x-r,b=On.y-o,T=On.z-a,P=(E*y+b*_+T*p)/f;if(P<0||P>1)return 1/0;let k=b*c-T*h,I=T*l-E*c,O=E*h-b*l,S=(zt.x*k+zt.y*I+zt.z*O)/f;if(S<0||P+S>1)return 1/0;return(d*k+u*I+m*O)/f}function ed({ren:e,cam:t,orb:n,roots:i,seen:s=()=>!0,front:r=()=>null,text:o,wide:a=()=>!1,redraw:l,tip:h}){let c=e.domElement,d=new Map,u=new Map,m=new Map,y=null,_=0,p=0,f=0,E=0,b=null,T=!1,P=null,k=(A)=>{for(let q=A;q;q=q.parent)if(!q.visible)return!1;return!0},I=()=>P||=i.flatMap((A)=>{let q=[];return A.traverse((X)=>{if(X.isMesh&&!X.userData.over&&!X.userData.mute)q.push(X)}),q});function O(A,q){t.updateMatrixWorld();for(let F of i)F.updateMatrixWorld();let X=c.getBoundingClientRect();Qc.set((A-X.left)/X.width*2-1,1-(q-X.top)/X.height*2),xi.setFromCamera(Qc,t);let re=1/0,ie=null;for(let F of I()){if(F.material.transparent||!k(F))continue;let J=F.geometry,Q=J.attributes.position.array,fe=F.userData.parts,Ae=F.material.side===Pt;cl.copy(F.matrixWorld).invert(),On.copy(xi.ray.origin).applyMatrix4(cl);{let le=cl.elements,M=xi.ray.direction;zt.set(le[0]*M.x+le[4]*M.y+le[8]*M.z,le[1]*M.x+le[5]*M.y+le[9]*M.z,le[2]*M.x+le[6]*M.y+le[10]*M.z)}let ke=(le,M)=>{if(le>t.near&&le<re&&s(F,Zr.copy(xi.ray.direction).multiplyScalar(le).add(xi.ray.origin)))re=le,ie={m:F,who:M}};if(fe){let le=J.index?.array;for(let M=0;M<fe.n;M++)if(kv(fe.box,M,re)<re)for(let Se=fe.at[2*M],Pe=Se+fe.at[2*M+1];Se<Pe;Se+=3)ke(le?qr(Q,3*le[Se],3*le[Se+1],3*le[Se+2],Ae):qr(Q,3*Se,3*Se+3,3*Se+6,Ae),fe.id[M])}else{if(!J.boundingSphere)J.computeBoundingSphere();let le=J.boundingSphere,M=Zr.copy(le.center).sub(On).dot(zt)/zt.lengthSq();if(Zr.copy(zt).multiplyScalar(M).add(On).distanceToSquared(le.center)>le.radius**2)continue;let Se=J.index?.array,Pe=J.drawRange,ze=Math.min(Se?Se.length:Q.length/3,Pe.start+Pe.count);for(let me=Pe.start;me+2<ze;me+=3)ke(Se?qr(Q,3*Se[me],3*Se[me+1],3*Se[me+2],Ae):qr(Q,3*me,3*me+3,3*me+6,Ae),null)}}if(!ie)return null;let Re=ie.who??S(ie.m),ue=r(Re,Zr.copy(xi.ray.direction).multiplyScalar(re).add(xi.ray.origin),t.position);return ue?{m:ie.m,who:ue,id:ue}:{...ie,id:Re}}let S=(A)=>A.userData.help||A.userData.layer;function x(A,q){let X=new Zt;for(let F in A.geometry.attributes)if(F==="position")X.setAttribute(F,A.geometry.attributes[F]);if(X.setIndex(A.geometry.index),!q)X.setDrawRange(A.geometry.drawRange.start,A.geometry.drawRange.count);X.boundingSphere=A.geometry.boundingSphere||(A.geometry.computeBoundingSphere(),A.geometry.boundingSphere);let re=A.material.clippingPlanes||null,ie=A.material.side,Re=ie+"|"+(re?re.length:0);if(!d.has(Re))d.set(Re,new es({color:16757575,transparent:!0,opacity:0.3,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4,clippingPlanes:re,side:ie,toneMapped:!1}));for(let[F,J]of q||[])X.addGroup(F,J,0);let ue=new xt(X,q?[d.get(Re)]:d.get(Re));if(ue.userData.over=!0,ue.renderOrder=5,ue.visible=!1,ue.frustumCulled=A.frustumCulled,A.parent.add(ue),!A.matrixAutoUpdate)ue.matrixAutoUpdate=!1,ue.matrix.copy(A.matrix);else ue.position.copy(A.position),ue.quaternion.copy(A.quaternion),ue.scale.copy(A.scale);return ue}function R(A){if(a(A.id))return[];let q=A.who===null?A.m.uuid:A.id;if(m.has(q))return m.get(q);let X=[];if(A.who===null)X.push(x(A.m,null));else for(let re of I()){let ie=re.userData.parts,Re=[];if(!ie)continue;for(let ue=0;ue<ie.n;ue++)if(ie.id[ue]===A.id){let F=ie.at[2*ue],J=ie.at[2*ue+1],Q=Re.at(-1);if(Q&&Q[0]+Q[1]===F)Q[1]+=J;else Re.push([F,J])}if(Re.length)X.push(x(re,Re))}return m.set(q,X),X}function B(A,q,X){let{offsetWidth:re,offsetHeight:ie}=h,ue=c.getBoundingClientRect(),F=Math.min(innerWidth,Math.max(ue.right,re+16))-8,J=innerHeight-8,Q=X?A-re/2:A+16,fe=X?q-ie-22:q+20;if(Q+re>F&&!X)Q=A-re-12;if(Q=Math.max(8,Math.min(Q,F-re)),fe+ie>J)fe=q-ie-14;if(fe<8)fe=Math.min(q+22,J-ie);h.style.transform=`translate(${Math.round(Q)}px,${Math.round(fe)}px)`}function V(A){h.replaceChildren();let q=document.createElement("b");q.textContent=A[0],h.append(q);for(let[X,re]of[[1,"veta"],[2,"jistota"]])if(A[X]){let ie=document.createElement("span");ie.className=re,ie.textContent=A[X],h.append(ie)}h.hidden=!1}function N(){if(clearTimeout(_),h.dataset.kind)delete h.dataset.kind,h.hidden=!0;if(y){for(let A of y.l)A.visible=!1;y=null,l()}}function Y(A,q,X){let re=performance.now(),ie=O(A,q),Re=ie&&o(ie.id);if(E=performance.now(),te.ms=E-re,!Re)return N();let ue=ie.who===null?ie.m.uuid:ie.id;if(y?.own!==ue){N();let F=R(ie);for(let J of F)J.visible=!0;y={own:ue,l:F,id:ie.id},V(Re),h.dataset.kind="cast",l()}B(A,q,X)}c.addEventListener("pointermove",(A)=>{if(A.pointerType==="touch"||T||A.buttons)return;p=A.clientX,f=A.clientY,clearTimeout(_),_=setTimeout(Y,y?Math.max(0,50-(performance.now()-E)):160,p,f)}),c.addEventListener("pointerleave",N),c.addEventListener("wheel",N,{passive:!0}),c.addEventListener("pointerdown",(A)=>{b=[A.clientX,A.clientY,A.pointerType],clearTimeout(_)}),n.addEventListener("start",()=>T=!0),n.addEventListener("end",()=>T=!1),n.addEventListener("change",()=>{if(T)N()}),c.addEventListener("click",(A)=>{if(!b||Math.hypot(A.clientX-b[0],A.clientY-b[1])>6)return;let q=b[2]!=="mouse";if(Y(A.clientX,A.clientY,q),q&&y)_=setTimeout(N,9000)}),addEventListener("keydown",(A)=>{if(A.key==="Escape")N()}),addEventListener("blur",N),addEventListener("pointerdown",(A)=>{if(A.target!==c)N()},!0);function W(A){let q=()=>{N(),V([A.getAttribute("aria-label")]),h.dataset.kind="tlacitko";let X=A.getBoundingClientRect(),{offsetWidth:re,offsetHeight:ie}=h;h.style.transform=`translate(${Math.round(Math.min(Math.max(8,X.left+X.width/2-re/2),innerWidth-re-8))}px,${Math.round(X.bottom+ie+14>innerHeight?X.top-ie-8:X.bottom+8)}px)`};A.addEventListener("pointerenter",(X)=>{if(X.pointerType==="mouse"&&!A.disabled)clearTimeout(_),_=setTimeout(q,350)}),A.addEventListener("focus",()=>{if(A.matches(":focus-visible"))q()});for(let X of["pointerleave","blur","click"])A.addEventListener(X,N)}let te={pick:O,show:Y,hide:N,button:W,ms:0,roots(A){if(N(),i=A,P=null,!u.has(A[0]))u.set(A[0],new Map);m=u.get(A[0])},get id(){return y?.id??null},get count(){return I().length}};return te}var Rv=[1,60,1440,86400];var Cv={cs:"cs-CZ",en:"en-GB",de:"de-DE"},ti={pause:["Pozastavit","Pause","Anhalten"],start:["Spustit","Start","Starten"],speed:["Rychlost času","Speed of time","Geschwindigkeit der Zeit"],perday:["den/s","day/s","Tag/s"],moments:["Nastavit čas","Set the time","Zeit einstellen"],now:["Aktuální čas","Current time","Aktuelle Zeit"],service:["Uvedení do provozu","Put into service","Inbetriebnahme"],design:["Datum návrhu","Date of the design","Datum des Entwurfs"],when:["Datum a hodina","Date and time","Datum und Uhrzeit"],date:["Datum","Date","Datum"],hour:["Hodina","Time","Uhrzeit"],kind:["Druh času","Kind of time","Art der Zeit"],m30:["−30 dnů","−30 days","−30 Tage"],m1:["−1 den","−1 day","−1 Tag"],p1:["+1 den","+1 day","+1 Tag"],p30:["+30 dnů","+30 days","+30 Tage"],help:["Nápověda","Help","Hilfe"],done:["Zavřít","Close","Schließen"],hNow:["nastaví dnešní den a hodinu, čas pak běží dál","sets today’s date and time, and time runs on","stellt den heutigen Tag und die Uhrzeit ein, die Zeit läuft dann weiter"],hService:["nastaví den, kdy orloj začal sloužit; co o něm víme, je v ovládání","sets the day the clock came into use; the controls tell what is known about it","stellt den Tag ein, an dem die Uhr in Dienst ging; was darüber bekannt ist, steht in der Steuerung"],hDesign:["nastaví den, ke kterému se návrh váže; orloj podle něj nevznikl","sets the day connected with the design; the clock was never built to it","stellt den Tag ein, mit dem der Entwurf verbunden ist; gebaut wurde die Uhr danach nie"],hDrag:["Tažení","Dragging","Ziehen"],hDragT:["otáčí pohledem, dvěma prsty nebo pravým tlačítkem ho posunete","turns the view; two fingers or the right button move it","dreht die Ansicht, mit zwei Fingern oder der rechten Taste verschieben Sie sie"],hWheel:["Kolečko","Wheel","Mausrad"],hWheelT:["přiblíží a oddálí","zooms in and out","vergrößert und verkleinert"],hOver:["Najetí myší","Pointing","Zeigen"],hOverT:["po chvilce řekne, co část ukazuje nebo koho představuje, na telefonu klepněte","after a moment tells what a part shows or whom it represents; on a phone, tap","sagt nach einem Augenblick, was ein Teil zeigt oder wen er darstellt, auf dem Telefon tippen"],hSpace:["Mezerník","Space","Leertaste"],hSpaceT:["zastaví a pustí čas","stops and starts time","hält die Zeit an und startet sie"],hArrows:["předchozí a další zastávka","previous and next stop","vorige und nächste Station"],hO:["ovládání","controls","Steuerung"],hF:["celá obrazovka","full screen","Vollbild"]},td={solar:[["Pravý sluneční čas, od hodinek se liší.","True solar time, it differs from your watch.","Wahre Sonnenzeit, sie weicht von Ihrer Uhr ab."],["Hodiny ukazují pravý sluneční čas v Olomouci: ve dvanáct je Slunce nejvýš. Od dnešních hodinek se liší až o půl hodiny, v létě o další hodinu.","The dials show the true solar time of Olomouc: at twelve the Sun is highest. It differs from the watch by up to half an hour, in summer by one hour more.","Die Zifferblätter zeigen die wahre Sonnenzeit von Olmütz: Um zwölf steht die Sonne am höchsten. Sie weicht von der heutigen Uhr um bis zu einer halben Stunde ab, im Sommer um eine weitere Stunde."]],zone:[["Středoevropský čas bez letního posunu.","Central European Time without summer time.","Mitteleuropäische Zeit ohne Sommerzeit."],["Který čas orloj ukazoval, prameny nepíšou. Model počítá se středoevropským časem bez letního posunu, v létě je proto o hodinu pozadu za dnešními hodinkami.","The sources do not say which time the clock kept. The model uses Central European Time without summer time, so in summer it is an hour behind today’s watches.","Welche Zeit die Uhr zeigte, sagen die Quellen nicht. Das Modell rechnet mit mitteleuropäischer Zeit ohne Sommerzeit, im Sommer geht es daher eine Stunde hinter heutigen Uhren."]],watch:[["Čas dnešních hodinek v Olomouci.","The time of today’s watches in Olomouc.","Die Zeit heutiger Uhren in Olmütz."],["Model jde podle dnešních hodinek v Olomouci: středoevropský čas, v létě letní.","The model follows today’s watches in Olomouc: Central European Time, in summer summer time.","Das Modell folgt den heutigen Uhren in Olmütz: mitteleuropäische Zeit, im Sommer Sommerzeit."]],mean:[["Místní střední čas, nastavený podle dnešních hodinek.","Local mean time, set by today’s watches.","Mittlere Ortszeit, nach heutigen Uhren gestellt."],["Návrh počítá s místním středním časem olomouckým. Aktuální čas jen přebírá údaj dnešních hodinek v Olomouci. Skutečný místní čas by byl v zimě o 9 minut napřed, v létě o 51 minut pozadu.","The design reckons with the local mean time of Olomouc. The current time merely takes over what today’s watches in Olomouc show. The real local time would be 9 minutes ahead in winter and 51 minutes behind in summer.","Der Entwurf rechnet mit der mittleren Ortszeit von Olmütz. Die aktuelle Zeit übernimmt nur, was heutige Uhren in Olmütz zeigen. Die wirkliche Ortszeit ginge im Winter 9 Minuten vor und im Sommer 51 Minuten nach."]],local:[["Místní střední čas Olomouce, od hodinek se liší.","Local mean time of Olomouc, it differs from your watch.","Mittlere Ortszeit von Olmütz, sie weicht von Ihrer Uhr ab."],["Kterým časem se měl orloj řídit, nevíme. Model počítá s místním středním časem Olomouce. Proti dnešním hodinkám je v zimě o 9 minut napřed, v létě o 51 minut pozadu.","Which time the clock was to keep is not known. The model uses the local mean time of Olomouc. Compared with today’s watches it is 9 minutes ahead in winter and 51 minutes behind in summer.","Nach welcher Zeit die Uhr gehen sollte, wissen wir nicht. Das Modell rechnet mit der mittleren Ortszeit von Olmütz. Gegenüber heutigen Uhren geht es im Winter 9 Minuten vor und im Sommer 51 Minuten nach."]]},dl={1575:{at:[1575,9,28,10.25],kind:"solar",word:"service",line:["Zástupné datum. Astroláb vznikl v letech 1573 až 1575, den neznáme.","A stand-in date. The astrolabe was made from 1573 to 1575, the day is not known.","Ein Ersatzdatum. Das Astrolabium entstand von 1573 bis 1575, der Tag ist nicht bekannt."],more:["Smlouva s Paulem Fabriciem je z července 1573, nový astroláb pochází z let 1573 až 1575. Kdy orloj začal jít, nevíme. Datum 28. září 1575 i hodina 10.15 jsou zvolené. Počítáme podle dnešního kalendáře, tehdy se psalo 18. září.","The contract with Paul Fabricius dates from July 1573, the new astrolabe from 1573 to 1575. When the clock began to run is not known. The date, 28 September 1575, and the hour, 10:15, are chosen. We count by today’s calendar; at the time people wrote 18 September.","Der Vertrag mit Paul Fabricius ist vom Juli 1573, das neue Astrolabium stammt aus den Jahren 1573 bis 1575. Wann die Uhr in Gang kam, wissen wir nicht. Das Datum 28. September 1575 und die Uhrzeit 10.15 sind gewählt. Wir rechnen nach dem heutigen Kalender, damals schrieb man den 18. September."]},1662:{at:[1662,9,28,10.25],kind:"solar",word:"service",line:["Zástupné datum. Oprava je z let 1661 až 1662, den neznáme.","A stand-in date. The repair dates from 1661 to 1662, the day is not known.","Ein Ersatzdatum. Die Reparatur stammt von 1661 bis 1662, der Tag ist nicht bekannt."],more:["Orloj byl opravený v letech 1661 až 1662. Který den začal znovu jít, nevíme, a spodní část byla ještě v březnu 1664 nehotová. Datum 28. září 1662 i hodina 10.15 jsou zvolené.","The clock was repaired from 1661 to 1662. The day it began to run again is not known, and the lower part was still unfinished in March 1664. The date, 28 September 1662, and the hour, 10:15, are chosen.","Die Uhr wurde von 1661 bis 1662 repariert. An welchem Tag sie wieder in Gang kam, wissen wir nicht, und der untere Teil war noch im März 1664 unfertig. Das Datum 28. September 1662 und die Uhrzeit 10.15 sind gewählt."]},1747:{at:[1747,8,26,10.25],kind:"solar",word:"service",line:["Zástupné datum, den vjezdu kardinála Troyera. Kdy orloj začal jít, nevíme.","A stand-in date, the day Cardinal Troyer entered the town. When the clock began to run is not known.","Ein Ersatzdatum, der Tag des Einzugs von Kardinal Troyer. Wann die Uhr in Gang kam, wissen wir nicht."],more:["Den spuštění neznáme. V lednu 1747 stroje ještě nebyly hotové. Tlačítko proto nastaví 26. srpen 1747, kdy do Olomouce vjel kardinál Troyer. Hodina 10.15 je zvolená.","The day the clock was started is not known. In January 1747 the movements were not finished yet. The button therefore sets 26 August 1747, when Cardinal Troyer entered Olomouc. The hour, 10:15, is chosen.","Der Tag der Inbetriebnahme ist nicht bekannt. Im Januar 1747 waren die Werke noch nicht fertig. Die Schaltfläche stellt deshalb den 26. August 1747 ein, an dem Kardinal Troyer in Olmütz einzog. Die Uhrzeit 10.15 ist gewählt."]},1811:{at:[1811,7,30,10.25],kind:"solar",word:"service",line:["Červenec 1811, den neznáme. Nastavený je 30. červenec, den prohlídky znalců.","July 1811, the day is not known. The date set is 30 July, the day of an inspection by experts.","Juli 1811, der Tag ist nicht bekannt. Eingestellt ist der 30. Juli, der Tag einer Prüfung durch Sachverständige."],more:["Podle kalendáře Jurende na rok 1813 Briegel opravu dokončil v červenci 1811, den neuvádí. Tlačítko nastaví 30. červenec, kdy znalci zkoumali, jak orloj závisí na věžních hodinách. Hodina 10.15 je zvolená.","According to Jurende’s calendar for 1813 Briegel finished the repair in July 1811; it does not give the day. The button sets 30 July, when experts examined how the clock depended on the tower clock. The hour, 10:15, is chosen.","Nach Jurendes Kalender für 1813 vollendete Briegel die Wiederherstellung im Juli 1811, den Tag nennt er nicht. Die Schaltfläche stellt den 30. Juli ein, an dem Sachverständige prüften, wie die Kunstuhr von der Turmuhr abhing. Die Uhrzeit 10.15 ist gewählt."]},1832:{at:[1832,9,28,12],kind:"solar",word:"design",line:["Den, kterým je výkres datovaný. Orloj podle něj nevznikl.","The day written on the drawing. The clock was never built to it.","Der Tag, der auf der Zeichnung steht. Gebaut wurde die Uhr danach nie."],more:["Ludwig Leowille datoval výkres líce i řez strojem 28. září 1832. Podle literatury se návrh neuskutečnil, žádné uvedení do provozu proto není. Hodina dvanáct je zvolená, ručky na výkresu neukazují jeden okamžik.","Ludwig Leowille dated both the drawing of the front and the section of the movement 28 September 1832. According to the literature the design was not carried out, so it was never put into service. The hour, twelve, is chosen; the hands on the drawing do not show a single moment.","Ludwig Leowille datierte die Zeichnung der Schauseite und den Schnitt durch das Werk auf den 28. September 1832. Nach der Literatur wurde der Entwurf nicht ausgeführt, eine Inbetriebnahme gab es also nicht. Die Uhrzeit zwölf ist gewählt, die Zeiger auf der Zeichnung zeigen keinen einheitlichen Augenblick."]},1866:{at:[1866,6,10,12],kind:"watch",word:"design",line:["Den Holubovy nabídky. Orloj podle ní nevznikl.","The day of Holub’s offer. The clock was never built to it.","Der Tag von Holubs Angebot. Gebaut wurde die Uhr danach nie."],more:["Holub poslal nabídku 10. června 1866. Orloj podle ní nevznikl, žádné uvedení do provozu proto není. Hodina dvanáct je zvolená.","Holub sent his offer on 10 June 1866. The clock was never built to it, so it was never put into service. The hour, twelve, is chosen.","Holub schickte sein Angebot am 10. Juni 1866. Gebaut wurde die Uhr danach nie, eine Inbetriebnahme gab es also nicht. Die Uhrzeit zwölf ist gewählt."]},"1866-prokes":{at:[1866,2,25,10.25],kind:"local",word:"design",line:["Den zprávy o Prokešově nabídce. Orloj podle ní nevznikl.","The day of the report on Prokeš’s offer. The clock was never built to it.","Der Tag des Berichts über Prokešs Angebot. Gebaut wurde die Uhr danach nie."],more:["Dřevěný model datovaný není. Komise 25. února 1866 psala o Prokešově nabídce na opravu orloje a doporučila pozvat Holuba. Že k nabídce patřil právě tento model, je domněnka: kalendář na něm začíná až rokem 1870. Hodina 10.15 je zvolená.","The wooden model is not dated. On 25 February 1866 the committee reported on Prokeš’s offer to repair the clock and recommended inviting Holub. That this model belonged to the offer is conjecture: its calendar does not begin until 1870. The hour, 10:15, is chosen.","Das Holzmodell ist nicht datiert. Am 25. Februar 1866 berichtete die Kommission über Prokešs Angebot, die Uhr zu reparieren, und empfahl, Holub einzuladen. Dass gerade dieses Modell zum Angebot gehörte, ist eine Vermutung: Der Kalender darauf beginnt erst mit dem Jahr 1870. Die Uhrzeit 10.15 ist gewählt."]},1881:{at:[1881,11,29,10.133333333333333],kind:"mean",word:"design",line:["Den Holubova dopisu o návrhu. Orloj podle něj nevznikl.","The day of Holub’s letter on the design. The clock was never built to it.","Der Tag von Holubs Brief zum Entwurf. Gebaut wurde die Uhr danach nie."],more:["Holub 29. listopadu 1881 psal purkmistrovi, jak práce na návrhu pokračuje. Odevzdat ho měl do konce roku. Orloj podle něj nevznikl, žádné uvedení do provozu proto není. Hodina 10.08 je zvolená.","On 29 November 1881 Holub wrote to the mayor how the work on the design was going. He was to deliver it by the end of the year. The clock was never built to it, so it was never put into service. The hour, 10:08, is chosen.","Am 29. November 1881 schrieb Holub dem Bürgermeister, wie die Arbeit am Entwurf vorangeht. Abliefern sollte er ihn bis zum Jahresende. Gebaut wurde die Uhr danach nie, eine Inbetriebnahme gab es also nicht. Die Uhrzeit 10.08 ist gewählt."]},1898:{at:[1898,5,22,10.25],kind:"zone",word:"service",line:["Den slavnostního odhalení. Hodina je zvolená.","The day of the ceremonial unveiling. The hour is chosen.","Der Tag der feierlichen Enthüllung. Die Uhrzeit ist gewählt."],more:["Orloj byl odhalen v neděli 22. května 1898. V kolik hodin, prameny, které známe, nepíšou. Čas 10.15 je zvolený.","The clock was unveiled on Sunday 22 May 1898. The sources we know do not give the hour. The time 10:15 is chosen.","Die Uhr wurde am Sonntag, dem 22. Mai 1898, enthüllt. Die Stunde nennen die uns bekannten Quellen nicht. Die Uhrzeit 10.15 ist gewählt."]},1926:{at:[1926,7,1,10.25],kind:"zone",word:"service",line:["Zástupné datum. Přemalba je z let 1925 až 1927, den neznáme.","A stand-in date. The repainting dates from 1925 to 1927, the day is not known.","Ein Ersatzdatum. Die Neubemalung stammt von 1925 bis 1927, der Tag ist nicht bekannt."],more:["Jano Köhler orloj přemaloval v letech 1925 až 1927. Kdy byla nová podoba předána, nevíme. Datum 1. července 1926 i hodina 10.15 jsou zvolené.","Jano Köhler repainted the clock from 1925 to 1927. When the new state was handed over is not known. The date, 1 July 1926, and the hour, 10:15, are chosen.","Jano Köhler bemalte die Uhr in den Jahren 1925 bis 1927 neu. Wann die neue Fassung übergeben wurde, wissen wir nicht. Das Datum 1. Juli 1926 und die Uhrzeit 10.15 sind gewählt."]},1955:{at:[1955,5,9,11],kind:"watch",word:"service",line:["Slavnostní odhalení v 11 hodin, podle knihy Jana Drábka.","The ceremonial unveiling at 11 o’clock, according to the book by Jan Drábek.","Die feierliche Enthüllung um 11 Uhr, nach dem Buch von Jan Drábek."],more:["Orloj byl odhalen v pondělí 9. května 1955 v 11 hodin dopoledne. Datum i hodinu uvádí Jan Drábek v knize Olomoucký orloj z roku 1957.","The clock was unveiled on Monday 9 May 1955 at 11 in the morning. Both the date and the hour come from Jan Drábek’s book Olomoucký orloj of 1957.","Die Uhr wurde am Montag, dem 9. Mai 1955, um 11 Uhr vormittags enthüllt. Datum und Uhrzeit nennt Jan Drábek in seinem Buch Olomoucký orloj von 1957."]},2027:{at:[2026,12,31,15.25],kind:"watch",word:"design",line:["Den, kdy si orloj vymyslela umělá inteligence. Nikdy nevznikl.","The day artificial intelligence made the clock up. It was never built.","Der Tag, an dem sich eine künstliche Intelligenz die Uhr ausdachte. Gebaut wurde sie nie."],more:["Orloj 2027 je vymyšlený. Umělá inteligence ho navrhla 31. prosince 2026 odpoledne, nikdy nevznikl a nikdo ho stavět nechce. Hodina 15.15 je zvolená.","The clock of 2027 is invented. Artificial intelligence designed it on the afternoon of 31 December 2026; it was never built and nobody means to build it. The hour, 15:15, is chosen.","Die Uhr von 2027 ist erfunden. Eine künstliche Intelligenz entwarf sie am Nachmittag des 31. Dezember 2026; gebaut wurde sie nie, und niemand hat es vor. Die Uhrzeit 15.15 ist gewählt."]}},Jb=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Prague",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23"});var tt=(e,t={},...n)=>{let i=document.createElement(e);for(let s in t)if(s in i)i[s]=t[s];else i.setAttribute(s,t[s]);return i.append(...n),i},nd=(e,t)=>(e%t+t)%t,Iv=(e,t,n)=>Math.min(n,Math.max(t,e)),Kr=(e)=>String(e).padStart(2,"0");function id({lang:e,id:t,day:n,date:i,low:s,high:r,now:o,moved:a,step:l,keys:h=[],plain:c,still:d,from:u=s,speed:m=1}){let y=(j)=>document.querySelector(j),_=(j)=>e()==="cs"?j.replace(/(^|[\s(„])((?:[kosuvzaiKOSUVZAI] )+)/g,(ne,Le,je)=>Le+je.replace(/ /g," ")):j,p=(j)=>_(j[{cs:0,en:1,de:2}[e()]]),f=!c&&!d,E=()=>{let[j,ne,Le,je]=dl[t()].at;return n(j,ne,Le)+je/24},b=f?o():u,T=!d&&!matchMedia("(prefers-reduced-motion: reduce)").matches,P=f?"now":"",k=0,I=[],O=(j,ne)=>(I.push([j,ne]),j),S=(j,ne)=>(j.onclick=ne,j),x=(j)=>{T=j&&!d,W.textContent=p(ti[T?"pause":"start"])},R=(j)=>{m=j;for(let ne of ie)ne.setAttribute("aria-pressed",+ne.dataset.speed===j)},B=(j)=>{if(P=j,!f)return;let ne=dl[t()];q.setAttribute("aria-pressed",j==="now"),X.setAttribute("aria-pressed",j==="own"),re.textContent=p(j==="own"?ne.line:td[ne.kind][0])},V=(j,ne)=>{b=Iv(j,s,r),me(ne),a(b,ne)},N=(j)=>{B(""),V(j,!0)},Y=(j)=>{B(j),R(1),x(!0),V(j==="now"?o():E(),!0)},W=S(tt("button",{id:"hrat",className:"hlavni"}),()=>x(!T)),te=tt("span",{id:"den"}),A=tt("span",{id:"hodina"}),q=S(O(tt("button",{id:"dnes"}),"now"),()=>Y("now")),X=S(tt("button",{id:"puvodni"}),()=>Y("own")),re=tt("p",{id:"okamzik","aria-live":"polite"}),ie=Rv.map((j)=>{let ne=S(tt("button",{textContent:j+"×"}),()=>{R(j),x(!0)});return ne.dataset.speed=j,ne}),Re=(j,ne,...Le)=>{let je=tt("div",{id:j,className:"dily",role:"group"},...Le);return je.dataset.word=ne,je},ue=[...f?[Re("okamziky","moments",q,X)]:[],Re("rychlost","speed",...ie)];y("#ovladac").prepend(W,...ue.slice(0,-1),tt("div",{id:"cas"},te,A),ue.at(-1),...f?[re]:[]);let F=tt("input",{type:"date",id:"datum"}),J=tt("input",{type:"time",id:"hodiny"}),Q=tt("p",{id:"druh",className:"pozn"}),fe=tt("p",{id:"okamzik-vic",className:"pozn"});if(f){let j=(ne)=>i(ne).toISOString().slice(0,10);F.min=j(s),F.max=j(r),F.oninput=()=>{let[ne,Le,je]=F.value.split("-").map(Number),$e=Le&&je?n(ne,Le,je):NaN;if($e>=Math.floor(s)&&$e<=r)N($e+nd(b,1))},J.oninput=()=>{let[ne,Le]=J.value.split(":").map(Number);if(Le>=0)N(Math.floor(b)+(ne*60+Le)/1440)},y("#kdy").append(O(tt("h3"),"when"),tt("div",{className:"pole"},O(tt("label",{htmlFor:"datum"}),"date"),F,O(tt("label",{htmlFor:"hodiny"}),"hour"),J),tt("div",{className:"rada ctyri",style:"margin-top:.6rem"},...[[-30,"m30"],[-1,"m1"],[1,"p1"],[30,"p30"]].map(([ne,Le])=>{let je=S(O(tt("button"),Le),()=>N(b+ne));return je.dataset.add=ne,je})),Q,fe)}else y("#kdy").hidden=!0;let Ae=y("#napoveda>dl"),ke=(...j)=>tt("dt",{},...j.flatMap((ne,Le)=>Le?[" ",tt("kbd",{textContent:ne})]:[ne.nodeType?ne:tt("kbd",{textContent:ne})])),le=(j,ne)=>Ae.append(j.tagName==="DT"?j:tt("dt",{},j),typeof ne==="string"?O(tt("dd"),ne):ne),M=(j)=>O(tt("dt"),j);le(M("hDrag"),"hDragT"),le(M("hWheel"),"hWheelT");for(let j of[...Ae.children].slice(-4))j.className="mys";le(M("hOver"),"hOverT");let Se=tt("dt"),Pe=tt("dd");if(f)le(M("now"),"hNow"),Ae.append(Se,Pe);if(!d)le(ke(O(tt("kbd"),"hSpace")),"hSpaceT");le(ke("←","→"),"hArrows");let ze=h.map(([j,ne])=>{let Le=tt("dd");return le(ke(j),Le),[Le,ne]});le(ke("O"),"hO"),le(ke("F"),"hF"),O(y("#napoveda>h2"),"help"),O(y("#napoveda form button"),"done"),addEventListener("keydown",(j)=>{let ne=document.activeElement,Le=j.key.toLowerCase(),je=h.find(($e)=>$e[0].toLowerCase()===Le);if(j.ctrlKey||j.metaKey||j.altKey||/INPUT|TEXTAREA|SELECT/.test(ne.tagName)||y("#napoveda").open)return;if(j.code==="Space"&&ne.tagName!=="BUTTON")x(!T);else if(Le==="arrowright")l(1);else if(Le==="arrowleft")l(-1);else if(Le==="o")y("#panel-btn").click();else if(Le==="f")y("#cela").click();else if(je)je[2]();else return;j.preventDefault()});function me(j){let ne=performance.now();if(!j&&ne-k<120)return;k=ne;let Le=(se,Z,be)=>{if(se[Z]!==be)se[Z]=be};if(d)return;if(c)return Le(A,"textContent",c(b));let je=b+0.000000011574074074074074,$e=Math.floor(nd(je,1)*86400),w=Math.floor($e/3600),g=Math.floor($e/60)%60,U=i(je),K=(se)=>U.toLocaleDateString(Cv[e()],{...se,timeZone:"UTC"});if(Le(A,"textContent",`${w}:${Kr(g)}:${Kr($e%60)}`),Le(te,"textContent",K({day:"numeric",month:"short",year:"numeric"})),Le(y("#h-datum"),"textContent",K({weekday:"long",day:"numeric",month:"long",year:"numeric"})),document.activeElement!==F)Le(F,"value",U.toISOString().slice(0,10));if(document.activeElement!==J)Le(J,"value",`${Kr(w)}:${Kr(g)}`)}function et(){for(let[j,ne]of I)j.textContent=p(ti[ne]);for(let[j,ne]of ze)j.textContent=p(ne);for(let j of ue)j.setAttribute("aria-label",p(ti[j.dataset.word]));if(ie.at(-1).textContent=p(ti.perday),f){let j=dl[t()];X.textContent=Se.textContent=p(ti[j.word]),Pe.textContent=p(ti[j.word==="design"?"hDesign":"hService"]);for(let[ne,Le,je]of[[Q,ti.kind,td[j.kind][1]],[fe,ti[j.word],j.more]])ne.replaceChildren(tt("b",{textContent:p(Le)+": "}),p(je))}B(P),x(T),me(!0)}return R(m),{play:x,speeds:R,go:N,words:et,get D(){return b},get run(){return T},get speed(){return m},get lit(){return P},state(){if(P==="own")V(E(),!0);et()},tick(j){if(P&&T&&m!==1)B("");if(P==="now"&&!T&&Math.abs(o()-b)>0.0006944444444444445)B("");if(!T)return!1;let ne=P==="now"?o():b+j*m/86400;if(ne>r)x(!1);return V(ne),!0}}}var sd={title:["Barokní orloj v olomoucké radnici","The Baroque clock of the Olomouc town hall","Die barocke Uhr am Olmützer Rathaus"],back:["Všechny podoby orloje","All versions of the clock","Alle Fassungen der Uhr"],name1747:["Tereziánský orloj, 1747","The clock under Maria Theresa, 1747","Die Uhr unter Maria Theresia, 1747"],name1811:["Briegelův orloj, 1811","Briegel’s clock, 1811","Briegels Uhr, 1811"],over:["Orloj v olomoucké radnici","The clock of the Olomouc town hall","Die Uhr am Olmützer Rathaus"],states:["Podoba orloje","State of the clock","Zustand der Uhr"],loading:["Načítám model…","Loading the model…","Modell wird geladen…"],failed:["Model se nepodařilo načíst. Zkuste stránku obnovit.","The model could not be loaded. Please reload the page.","Das Modell konnte nicht geladen werden. Bitte die Seite neu laden."],ruler:["Vládce dne","Ruler of the day","Tagesregent"],sunin:["Slunce ve znamení","Sun in the sign of","Sonne im Zeichen"],age:["Stáří Měsíce","Age of the Moon","Mondalter"],controls:["Ovládání","Controls","Steuerung"],close:["Zavřít ovládání","Close the controls","Steuerung schließen"],parts:["Části ovládání","Parts of the controls","Teile der Steuerung"],theme:["Světlý nebo tmavý vzhled","Light or dark appearance","Helles oder dunkles Aussehen"],full:["Celá obrazovka","Full screen","Vollbild"],help:["Nápověda","Help","Hilfe"],tour:["Prohlídka","Tour","Rundgang"],stops:["Zastávky prohlídky","Stops of the tour","Stationen des Rundgangs"],prev:["Předchozí zastávka","Previous stop","Vorige Station"],next:["Další zastávka","Next stop","Nächste Station"],nth:["Zastávka {0} z {1}","Stop {0} of {1}","Station {0} von {1}"],note:["Polohy ručiček jsou dnešní výpočet, ne doklad o chodu původního stroje.","The positions of the hands are computed today; they are no evidence of how the original movement ran.","Die Stellungen der Zeiger sind heute berechnet und kein Beleg für den Gang des ursprünglichen Werks."],tabTime:["Čas","Time","Zeit"],tabModel:["O modelu","About the model","Zum Modell"],shows:["Co orloj právě ukazuje","What the clock shows now","Was die Uhr gerade zeigt"],rHour:["Hodina na astrolábu","Hour on the astrolabe","Stunde am Astrolabium"],rThird1747:["Naposledy odbilo","Last struck","Zuletzt geschlagen"],rThird1811:["Sekundy","Seconds","Sekunden"],rDay:["Den v kalendáři","Day in the calendar","Tag im Kalender"],rMoon:["Fáze Měsíce","Phase of the Moon","Mondphase"],whatis:["Co model ukazuje","What the model shows","Was das Modell zeigt"],moves:["Co se hýbe a co ne","What moves and what does not","Was sich bewegt und was nicht"],moves1:["Ručky, měsíční koule, síť hvězd, kalendář, kotouč vládců dnů a Měsíc v okně se otáčejí tak, jak to popisují prameny nebo jak plyne z dochovaných kusů. Kde se smysl nebo krok nezachoval, je zvolený dnes: kotouč vládců dnů například přeskakuje o půlnoci.","The hands, the Moon ball, the net of stars, the calendar, the disc of the rulers of the days and the Moon in the window turn as the sources describe or as follows from the surviving pieces. Where the sense or the step is not recorded it is a present-day choice: the disc of the rulers, for example, jumps at midnight.","Zeiger, Mondkugel, Sternennetz, Kalender, Scheibe der Tagesregenten und der Mond im Fenster drehen sich so, wie es die Quellen beschreiben oder wie es aus den erhaltenen Stücken folgt. Wo Drehsinn oder Schritt nicht überliefert sind, ist es eine heutige Wahl: Die Scheibe der Regenten springt zum Beispiel um Mitternacht."],moves2:["Figury, andělé a zvonky stojí. Prameny píšou, že se hýbaly, ale ne jak.","The figures, the angels and the bells stand still. The sources say that they moved, but not how.","Figuren, Engel und Glocken stehen still. Die Quellen schreiben, dass sie sich bewegten, aber nicht wie."],later:["Stav v roce 1863","The state in 1863","Der Zustand 1863"],credits:["Autor a použitá díla","Author and works used","Urheber und verwendete Werke"],author:["© 2026 David Knespl. Prameny: Vlastivědné muzeum v Olomouci (dochované kusy a fotografie orloje z roku 1863), popisy z let 1746 a 1813, akvarel J. V. Fischera z roku 1805.","© 2026 David Knespl. Sources: Regional Museum in Olomouc (surviving pieces and the photograph of the clock from 1863), descriptions of 1746 and 1813, a watercolour by J. V. Fischer of 1805.","© 2026 David Knespl. Quellen: Heimatkundliches Museum in Olmütz (erhaltene Stücke und die Fotografie der Uhr von 1863), Beschreibungen von 1746 und 1813, ein Aquarell von J. V. Fischer von 1805."],lib:["Prostor vykresluje knihovna three.js (licence MIT). Písmo na ciferníku vládců dnů je Yfrak od Yannise Haralambouse (licence SIL OFL 1.1).","The scene is drawn by the three.js library (MIT licence). The lettering on the dial of the rulers of the days is Yfrak by Yannis Haralambous (SIL OFL 1.1 licence).","Den Raum zeichnet die Bibliothek three.js (MIT-Lizenz). Die Schrift auf dem Zifferblatt der Tagesregenten ist Yfrak von Yannis Haralambous (Lizenz SIL OFL 1.1)."],hP:["přepne podobu 1747 a 1811","switches between 1747 and 1811","wechselt zwischen 1747 und 1811"],aHour:["Hodina za minutu","An hour a minute","Eine Stunde pro Minute"],aStrike:["Na celou hodinu","To the full hour","Zur vollen Stunde"],aMidnight:["Ukázat půlnoc","Show midnight","Mitternacht zeigen"],aDay:["Den za minutu","A day a minute","Ein Tag pro Minute"],aMonth:["O 30 dnů dál","30 days on","30 Tage weiter"],aMoon:["Den za sekundu","A day a second","Ein Tag pro Sekunde"],aWall:["Protější stěna","Opposite wall","Gegenüberliegende Wand"]};var rd=[["nov","new Moon","Neumond"],["dorůstá","waxing crescent","zunehmende Sichel"],["první čtvrť","first quarter","erstes Viertel"],["dorůstá k úplňku","waxing gibbous","zunehmender Mond"],["úplněk","full Moon","Vollmond"],["ubývá po úplňku","waning gibbous","abnehmender Mond"],["poslední čtvrť","last quarter","letztes Viertel"],["ubývá","waning crescent","abnehmende Sichel"]];var Rn=Math.PI/180;var Lt=(e,t)=>(e%t+t)%t,Ht=(e)=>Math.sin(e*Rn),Jr=(e)=>Math.cos(e*Rn),os=(e,t,n,i=0)=>(Date.UTC(2000,t-1,n)+(Date.UTC(e,t-1,n)-Date.UTC(2000,t-1,n))-Date.UTC(2000,0,1))/86400000+i/24,$r=(e)=>new Date(Date.UTC(2000,0,1)+Math.floor(e)*86400000),ul=(e,t)=>[Lt(Math.atan2(Ht(e)*Jr(23.5)-Math.tan(t*Rn)*Ht(23.5),Jr(e))/Rn,360),Math.asin(Ht(t)*Jr(23.5)+Jr(t)*Ht(23.5)*Ht(e))/Rn];function Qr(e){let t=Math.floor(e),n=(e-t)*24,i=t-0.5+(n-1.15)/24,s=357.528+0.9856003*i,r=280.46+0.9856474*i+1.915*Ht(s)+0.02*Ht(2*s),o=218.316+13.176396*i,a=134.963+13.064993*i,l=297.85+12.190749*i,h=93.272+13.22935*i,c=o+6.289*Ht(a)+1.274*Ht(2*l-a)+0.658*Ht(2*l)+0.214*Ht(2*a)-0.186*Ht(s),d=5.128*Ht(h),[u,m]=ul(r,0),[y,_]=ul(c,d),p=15*(n-12),f=u+p,E=$r(e),b=E.getUTCFullYear(),T=b%4===0&&(b%100!==0||b%400===0);return{t:n,H:p,theta:Lt(f,360),dec:m,Hm:Lt(f-y,360),decm:_,phase:Lt(c-r,360),pair:Lt(c-r,720),L:Lt(r,360),week:E.getUTCDay(),day:Math.round((Date.UTC(b,E.getUTCMonth(),E.getUTCDate())-Date.UTC(b,0,1))/86400000)-(T&&E.getUTCMonth()>1?1:0)}}function ad(e){let t=(e-Date.UTC(2000,0,1))/86400000+0.04791666666666667,n=t-0.04791666666666667-0.5,i=357.528+0.9856003*n,s=280.46+0.9856474*n,r=s+1.915*Ht(i)+0.02*Ht(2*i);return t+(Lt(s-ul(r,0)[0]+180,360)-180)/360}var od=3.0508474576271185,fl=(e)=>Lt(e+180,360)-180;function ld(e){let t=Qr(e),n=fl(t.H-t.Hm),i=-180-t.theta+t.H;return{E0:n,R0:i,at:(r)=>{let o=r-0.5-0.04791666666666667,a=n+12.203389830508474*(r-e),l=a+od*Math.round(fl(297.85+12.190749*o-a)/od),h=1.9666666666666666*(l-n),c=-180-(280.46+0.9856474*o),d=h+12*Math.round(-fl(c-i+0.0410958904109589*h)/0.4931506849315068);return{E:l,k30:d,k6:-9.833333333333334*(l-n),R:i-0.0410958904109589*d}}}}var pl={d:["Tvar podle dochovaného kusu v muzeu.","Shape after the surviving piece in the museum.","Form nach dem erhaltenen Stück im Museum."],k:["Dochovaný kus, model podle fotografie muzea. Boky a záda doplnil generativní model.","A surviving piece, modelled after the museum’s photograph. A generative model added the sides and the back.","Erhaltenes Stück, nach der Fotografie des Museums modelliert. Seiten und Rücken ergänzte ein generatives Modell."],o:["Tvar odečtený z fotografie z roku 1863.","Shape read from the photograph of 1863.","Form nach der Fotografie von 1863."],a:["Tvar odečtený ze starých vyobrazení.","Shape read from old pictures.","Form nach alten Abbildungen."],h:["Podoba je domněnka.","Its look is conjecture.","Das Aussehen ist eine Vermutung."],s:["Kdo tu stál, je doložené. Podobu vytvořil generativní model.","Who stood here is documented. The look was created by a generative model.","Wer hier stand, ist belegt. Das Aussehen schuf ein generatives Modell."],p:["Postavu dokládají vyobrazení. Podobu vytvořil generativní model.","The figure is known from pictures. The look was created by a generative model.","Die Figur ist durch Abbildungen belegt. Das Aussehen schuf ein generatives Modell."],m:["Námět je doložený. Provedení vytvořil generativní model.","The subject is documented. The execution is by a generative model.","Das Thema ist belegt. Die Ausführung schuf ein generatives Modell."],n:["Dnešní doplněk, bez opory v pramenech.","A present-day addition without support in the sources.","Heutige Ergänzung ohne Grundlage in den Quellen."],t:["Stav z 60. let 19. století podle fotografií. Jak tato část vypadala v době tohoto orloje, není ověřené.","The state of the 1860s after photographs. How this part looked in the time of this clock is not certain.","Zustand der 1860er Jahre nach Fotografien. Wie dieser Teil zur Zeit dieser Uhr aussah, ist nicht gesichert."]};var ml=[[/^sd_dno/,"podlaha"],[/^sd_rad_cifernik/,"veznihodiny"],[/^sd_rad_(vezicka|zvonicka|helma|krajka|ochoz|okno_veze|chrlic)/,"vez"],[/^sd_rad_(kram|napis|pilir|bok_kramu|okenice|poprsen|terasa|orel)/,"kram"],[/^sd_rad_(okno|okenka|sklo|vikyr)/,"okno"],[/^sd_rad_(tasky|hreben|uzlabi|vetrak|bedneni|podbiti|zlab)/,"strecha"],[/^sd_rad_/,"radnice"],[/^sd_(stit|svitek|fronton|jehlan|podstavec_|koule_|vaza|krytina_f|lem_stitu|lista_stitu|pas_stitu|pata_stitu|oval_stitu|rimsa_frontonu|telo_rimsy_stitu)/,"stitu"],[/^sd_/,"portal"]],ix=[...ml,[/^ciselnik_ctvrti/,"ctvrti"],[/^ciselnik_hodiny/,"hodiny"],[/^ciselnik_(udery|vteriny)/,"treti"],[/^rucka_hodin/,"r_hodin"],[/^rucka_ctvrti/,"r_ctvrti"],[/^rucka_(uderu|vterin)|^rucka_naboj_1/,"r_treti"],[/^regenti/,"regenti"],[/^kotouc_dne/,"den"],[/^prsten_/,"prsten"],[/^deska_s_mapou/,"mapa"],[/^pole_stred/,"pole"],[/^rete_(kostra|zaplata|pasek|podlozky|nyty_zezadu)/,"kostra"],[/^rete/,"rete"],[/^rucka_slunecni|^slunce_/,"r_slunce"],[/^mesic_koule/,"mkoule"],[/^rucka_mesicni_(kolo|hridel|pouzdro|deska|kryt_kola)/,"prevod"],[/^rucka_mesicni/,"r_mesic"],[/^naboj_rucek/,"naboj"],[/^kalendar_kruh|^kalendar_ruzice/,"kalendar"],[/^kalendar_/,"kalram"],[/^ukazatel/,"ukazatel"],[/^napis_na_soklu|^ram_napisu/,"napis"],[/^sokl/,"sokl"],[/^andel_/,"andel"],[/^kladivko/,"kladivko"],[/^zvonek/,"zvonek"],[/^oblacek/,"oblacek"],[/^portret/,"portret"],[/^rok_/,"rok"],[/^mesic_kryt/,"kryt"],[/^mesic_tvar/,"lunatvar"],[/^mesic_(kotouc|hvezdy|kolo|naboj|osa|otvor)/,"luna"],[/^mesic_/,"mesram"],[/^busta_Augustus/,"augustus"],[/^busta_Caesar/,"caesar"],[/^busta_podstavec/,"baldachyn"],[/^malba_stena_L/,"stena_L"],[/^malba_stena_P/,"stena_P"],[/^malba_zaklenku_L/,"zaklenek_L"],[/^malba_zaklenku_P/,"zaklenek_P"],[/^malba_vrchol/,"vrchol"],[/^malba_luneta/,"luneta"],[/^malba_dole_L/,"dole_L"],[/^malba_dole_P/,"dole_P"],[/^malba_panel|^ram_panelu/,"panel"],[/^malba_pilire|^medailon_pilire/,"pilire"],[/^tabule_verse/,"verse"],[/^napis_inventores/,"inventores"],[/^svaty_vaclav/,"vaclav"],[/^svaty_jiri|^drak/,"jiri"],[/^dva_kralove|^kral_\d/,"kralove"],[/^utek|^josef/,"utek"],[/^madona/,"madona"],[/^muz_s_ruzencem/,"ruzenec"],[/^muz_s_kladivem/,"kladivo"],[/^trubac/,"trubac"],[/^muz_s_provazem|^provaz/,"provaz"],[/^cimbal/,"cimbal"],[/^adam|^eva/,"adam"],[/^strom_s_hadem/,"strom"],[/^stromek_stredni/,"stromek"],[/^zvire_/,"zvirata"],[/^kral_[abc]|^velbloud|^pohunek/,"kralove"],[/^hvezda/,"hvezda"],[/^mestan_strelec/,"strelec"],[/^lancknecht_L|^palice_L/,"lancknecht"],[/^lancknecht_P|^palice_P/,"lancknecht2"],[/^baldachyn|^trasen_baldachyn/,"baldachyn"],[/^sloupek_(toceny|pata|hlavice)/,"toceny"],[/^sloupek_s_koulemi/,"koule"],[/^konzola_[LP]|^rimsa_konzoly/,"konzola"],[/dvirka|dvere/,"dvirka"],[/^(ram_|lista_[LPs]|linka|pole_|spara|koliky|zaves|vypln_vedle)/,"ram"],[/^(galerie|balustrada|kuzelka|hreben|trasen|krajka|spary|police|lista_pod|oblouky_pod|rimsa_pod|tmavy)/,"galerie"],[/^zvonkohra_pozadi|^stredni_vlys/,"zvonkohra"],[/^(patro_|nahore_|vyklenek_|horni_stena|atika|rimsa_horni)/,"patro"],[/^(osteni|rimsa_osteni|lizena)/,"vyklenek"],[/^zadni_stena/,"zadni"],[/^podlaha/,"podlaha"],[/^namesti/,"namesti"]],yn={ctvrti:["o",["Ciferník čtvrtí","Ručka ho oběhne jednou za hodinu, ukazuje tedy čtvrti a minuty."],["Dial of the quarters","Its hand goes round once an hour and so shows the quarters and minutes."],["Zifferblatt der Viertelstunden","Der Zeiger umläuft es einmal in der Stunde und zeigt so Viertel und Minuten."]],r_ctvrti:["d",["Ručka čtvrtí","Oběhne ciferník za hodinu. Který z dochovaných kusů patřil na který ciferník, je domněnka."],["Quarter hand","It goes round in an hour. Which surviving hand belonged to which dial is conjecture."],["Viertelstundenzeiger","Er umläuft das Zifferblatt in einer Stunde. Welcher erhaltene Zeiger zu welchem Zifferblatt gehörte, ist eine Vermutung."]],hodiny:["o",["Hodinový ciferník","Dělí se na dvanáct hodin, ručka ho oběhne dvakrát za den."],["Hour dial","It is divided into twelve hours; the hand goes round twice a day."],["Stundenzifferblatt","Es ist in zwölf Stunden geteilt, der Zeiger umläuft es zweimal am Tag."]],r_hodin:["d",["Hodinová ručka","Oběhne ciferník za dvanáct hodin. Který z dochovaných kusů patřil na který ciferník, je domněnka."],["Hour hand","It goes round in twelve hours. Which surviving hand belonged to which dial is conjecture."],["Stundenzeiger","Er umläuft das Zifferblatt in zwölf Stunden. Welcher erhaltene Zeiger zu welchem Zifferblatt gehörte, ist eine Vermutung."]],treti1747:["a",["Ciferník počtu úderů","Ukazoval, kolik hodin naposledy odbilo. Číslice jsou rozestavěné nerovnoměrně jako zářezy na počítacím kole."],["Dial of the strokes","It showed how many hours had last been struck. The numerals are spaced unevenly, like the notches of a count wheel."],["Zifferblatt der Schläge","Es zeigte, wie viele Stunden zuletzt geschlagen wurden. Die Ziffern stehen ungleich weit voneinander, wie die Einschnitte einer Schlossscheibe."]],r_treti1747:["h",["Ručka počtu úderů","Hodinu stojí na číslici a s dalším bitím bleskově přeskočí na následující. Skok popisuje text z roku 1746."],["Hand of the strokes","It stands on a numeral for an hour and jumps to the next one in a flash when the clock strikes. The jump is described in a text of 1746."],["Zeiger der Schläge","Er steht eine Stunde auf einer Ziffer und springt beim nächsten Schlagen blitzschnell weiter. Den Sprung beschreibt ein Text von 1746."]],treti1811:["o",["Sekundový ciferník","Zavedl ho Briegel při opravě roku 1810 až 1811 místo ciferníku počtu úderů."],["Seconds dial","Briegel introduced it during the repair of 1810–1811 in place of the dial of the strokes."],["Sekundenzifferblatt","Briegel führte es bei der Reparatur von 1810–1811 anstelle des Zifferblatts der Schläge ein."]],r_treti1811:["o",["Sekundová ručka","Oběhne ciferník za minutu. Nedochovala se, model má jehlu z fotografie."],["Seconds hand","It goes round in a minute. It has not survived; the model has the needle seen on the photograph."],["Sekundenzeiger","Er umläuft das Zifferblatt in einer Minute. Er ist nicht erhalten, das Modell zeigt die Nadel der Fotografie."]],regenti1747:["a",["Vládci dnů a planetních hodin","V okénku stál vládce dne, půlkruh udával, která planeta vládne které hodině. Znamení jsou podle akvarelu z roku 1805, jejich pořadí je domněnka. Ručka doložená není, proto se půlkruh nehýbe."],["Rulers of the days and planetary hours","The window showed the ruler of the day, the half circle which planet ruled which hour. The signs follow a watercolour of 1805, their order is conjecture. No hand is documented, so the half circle does not move."],["Regenten der Tage und Planetenstunden","Im Fenster stand der Tagesregent, der Halbkreis gab an, welcher Planet welche Stunde regiert. Die Zeichen folgen einem Aquarell von 1805, ihre Reihenfolge ist eine Vermutung. Ein Zeiger ist nicht belegt, daher bewegt sich der Halbkreis nicht."]],regenti1811:["o",["Vládci dnů","Zjednodušený ciferník po Briegelově opravě: devět polí se znameními sedmi planet. Jak se na něm četlo, prameny nepíšou, proto stojí. Písmo nápisu je kreslené nově."],["Rulers of the days","The simplified dial after Briegel’s repair: nine fields with the signs of the seven planets. The sources do not say how it was read, so it stands still. The lettering is newly drawn."],["Tagesregenten","Das vereinfachte Zifferblatt nach Briegels Reparatur: neun Felder mit den Zeichen der sieben Planeten. Wie man es las, sagen die Quellen nicht, daher steht es still. Die Schrift ist neu gezeichnet."]],den:["m",["Vládce dne","Kotouč se sedmi obrazy se každý den pootočí o sedminu: v neděli Slunce, pak Měsíc, Mars, Merkur, Jupiter, Venuše a v sobotu Saturn."],["Ruler of the day","The disc with seven pictures turns by one seventh every day: the Sun on Sunday, then the Moon, Mars, Mercury, Jupiter, Venus, and Saturn on Saturday."],["Tagesregent","Die Scheibe mit sieben Bildern dreht sich täglich um ein Siebentel: am Sonntag die Sonne, dann Mond, Mars, Merkur, Jupiter, Venus und am Samstag Saturn."]],prsten:["o",["Prstenec 24 hodin","Konec sluneční ručky na něm ukazuje hodinu dne i noci."],["Ring of 24 hours","The end of the Sun hand shows the hour of day and night on it."],["Ring der 24 Stunden","Das Ende des Sonnenzeigers zeigt darauf die Stunde von Tag und Nacht."]],mapa:["h",["Deska astrolábu s mapou Země","Nehybná deska pod sítí s mapou Země a čarami pro šířku Olomouce. Kotouče astrolábu navrhl roku 1574 Paul Fabricius."],["Plate of the astrolabe with a map of the Earth","The fixed plate under the net, with a map of the Earth and lines for the latitude of Olomouc. The discs of the astrolabe were designed by Paul Fabricius in 1574."],["Astrolabscheibe mit Erdkarte","Die feste Scheibe unter dem Netz mit einer Erdkarte und Linien für die Breite von Olmütz. Die Scheiben des Astrolabiums entwarf Paul Fabricius 1574."]],rete:["d",["Rete, síť hvězd","Ukazuje polohu zvěrokruhu a jasných hvězd nad Olomoucí, otočí se jednou za hvězdný den. Měděná síť z roku 1574 se dochovala."],["Rete, the net of stars","It shows the position of the zodiac and the bright stars over Olomouc and turns once in a sidereal day. The copper net of 1574 has survived."],["Rete, das Sternennetz","Es zeigt die Stellung von Tierkreis und hellen Sternen über Olmütz und dreht sich einmal am Sterntag. Das kupferne Netz von 1574 ist erhalten."]],r_slunce:["d",["Sluneční ručka","Oběhne za den, ukazuje hodinu a polohu Slunce ve zvěrokruhu. Tvář slunce v modelu je náhrada, ne kopie dochovaného kusu."],["Sun hand","It goes round in a day and shows the hour and the place of the Sun in the zodiac. The face of the Sun in the model is a substitute, not a copy of the surviving piece."],["Sonnenzeiger","Er läuft an einem Tag um und zeigt die Stunde und den Ort der Sonne im Tierkreis. Das Sonnengesicht des Modells ist ein Ersatz, keine Kopie des erhaltenen Stücks."]],r_mesic:["d",["Měsíční ručka","Ukazuje polohu Měsíce, za Sluncem se denně opozdí asi o 50 minut. Zlacená je v modelu celá, původní povrch ramene neznáme."],["Moon hand","It shows the place of the Moon and falls behind the Sun by some 50 minutes a day. In the model all of it is gilded; the original surface of the arm is not known."],["Mondzeiger","Er zeigt den Ort des Mondes und bleibt täglich etwa 50 Minuten hinter der Sonne zurück. Im Modell ist er ganz vergoldet, die ursprüngliche Oberfläche des Arms kennen wir nicht."]],mkoule:["d",["Měsíční koule","Ukazuje fázi: o úplňku je vpředu zlacená polovina s tváří, o novu černá s hvězdami. Otáčí se kolem ručky, jednou od novu k novu. Počet hvězd je domněnka."],["Moon ball","It shows the phase: at full Moon the gilded half with the face is in front, at new Moon the black one with stars. It turns about the hand once from new Moon to new Moon. The number of stars is conjecture."],["Mondkugel","Sie zeigt die Phase: Bei Vollmond steht die vergoldete Hälfte mit dem Gesicht vorn, bei Neumond die schwarze mit Sternen. Sie dreht sich um den Zeiger, einmal von Neumond zu Neumond. Die Zahl der Sterne ist eine Vermutung."]],prevod:["d",["Převod měsíční koule","V pouzdře je kolo se 30 zuby. Odvaluje se po 30 kolíčcích sluneční ručky a hřídelí otáčí koulí. Hloubky dílů jsou domněnka."],["Gear of the Moon ball","In the case is a wheel of 30 teeth. It rolls on the 30 pins of the Sun hand and turns the ball by a shaft. The depths of the parts are conjecture."],["Getriebe der Mondkugel","Im Gehäuse sitzt ein Rad mit 30 Zähnen. Es rollt auf den 30 Stiften des Sonnenzeigers ab und dreht über eine Welle die Kugel. Die Tiefen der Teile sind eine Vermutung."]],kostra:["d",["Kostra rete","Železná obruč s rameny drží čtyři díly sítě pohromadě. Zepředu prosvítá jen u středu a ve dvou okénkách zvířetníku."],["Frame of the rete","An iron hoop with arms holds the four parts of the net together. From the front it shows only near the centre and in two openings of the zodiac."],["Gerüst der Rete","Ein Eisenreif mit Armen hält die vier Teile des Netzes zusammen. Von vorn sieht man ihn nur nahe der Mitte und in zwei Öffnungen des Tierkreises."]],naboj:["h",["Osa ručiček","Na trubce sedí síť hvězd, na ose uvnitř se otáčejí ručky Slunce a Měsíce."],["Axis of the hands","The net of stars sits on a tube; the hands of the Sun and the Moon turn on the axis inside."],["Achse der Zeiger","Auf einem Rohr sitzt das Sternennetz, auf der Achse darin drehen sich Sonnen- und Mondzeiger."]],pole1747:["a",["Střední pole","Malovaná deska kolem astrolábu."],["Central field","The painted board around the astrolabe."],["Mittelfeld","Die bemalte Tafel um das Astrolabium."]],pole1811:["a",["Střední pole s větry","Malovaná deska kolem astrolábu, v rozích čtyři větry. Jejich hlavy vytvořil generativní model podle dobových map."],["Central field with the winds","The painted board around the astrolabe with four winds in the corners. Their heads were made by a generative model after maps of the period."],["Mittelfeld mit den Winden","Die bemalte Tafel um das Astrolabium mit vier Winden in den Ecken. Ihre Köpfe schuf ein generatives Modell nach Karten der Zeit."]],kalendar:["d",["Kalendářní kotouč","Dřevěný kotouč se dny, svátky a stoletou tabulkou od roku 1746 se otočí jednou za rok. Den ukazuje okřídlená postava vlevo."],["Calendar disc","The wooden disc with days, feasts and a hundred-year table from 1746 turns once a year. The winged figure on the left points to the day."],["Kalenderscheibe","Die Holzscheibe mit Tagen, Festen und einer hundertjährigen Tafel ab 1746 dreht sich einmal im Jahr. Den Tag zeigt die geflügelte Figur links."]],kalram:["o",["Rám kalendáře","Pevná deska a obruč kolem otočného kotouče."],["Frame of the calendar","The fixed board and hoop around the turning disc."],["Rahmen des Kalenders","Feste Tafel und Reif um die drehbare Scheibe."]],ukazatel:["p",["Ukazatel kalendáře","Okřídlená postava ukazuje na kotouči dnešní den. Popis z roku 1746 ji nazývá andělem, kresba z roku 1832 má dvě tváře jako Janus."],["Calendar pointer","The winged figure points to the day on the disc. The description of 1746 calls it an angel; a drawing of 1832 gives it two faces, like Janus."],["Kalenderweiser","Die geflügelte Figur zeigt auf der Scheibe den Tag. Die Beschreibung von 1746 nennt sie einen Engel, eine Zeichnung von 1832 gibt ihr zwei Gesichter wie Janus."]],napis:["h",["Nápis na soklu","Znění je z pramenů, písmo a rozvržení jsou kreslené nově."],["Inscription on the plinth","The wording comes from the sources; the lettering and layout are newly drawn."],["Inschrift am Sockel","Der Wortlaut stammt aus den Quellen, Schrift und Aufteilung sind neu gezeichnet."]],sokl:["o",["Sokl","Nese kalendář a celou dřevěnou stěnu orloje."],["Plinth","It carries the calendar and the whole wooden front of the clock."],["Sockel","Er trägt den Kalender und die ganze hölzerne Schauwand."]],andel:["k",["Anděl zvonkohry","Jeden ze šestnácti řezaných andělů. Když hrála zvonkohra, zvedali kladívka a zdálo se, že hrají oni. Táhlo k paži je v modelu, pohyb ne. Místo na líci je u většiny andělů domněnka."],["Angel of the carillon","One of sixteen carved angels. While the carillon played they moved their mallets and seemed to be the players. The model has the pull of the arm but not the movement. For most angels the place on the front is conjecture."],["Engel des Glockenspiels","Einer von sechzehn geschnitzten Engeln. Spielte das Glockenspiel, bewegten sie ihre Hämmer und schienen selbst zu spielen. Der Zug am Arm ist im Modell, die Bewegung nicht. Bei den meisten Engeln ist der Platz eine Vermutung."]],kladivko:["k",["Kladívko anděla","Železné kladívko, kterým anděl naoko bil na zvonek."],["The angel’s mallet","The iron mallet with which the angel made as if to strike the bell."],["Hammer des Engels","Der eiserne Hammer, mit dem der Engel zum Schein auf die Glocke schlug."]],zvonek1747:["o",["Zvonek u anděla","Podle popisů jen dřevěná miska. Melodii hrálo šestnáct skutečných zvonků, které byly schované za stěnou."],["Bell beside an angel","According to the descriptions only a wooden bowl. The melody was played by sixteen real bells hidden behind the wall."],["Glocke beim Engel","Nach den Beschreibungen nur eine hölzerne Schale. Die Melodie spielten sechzehn echte Glocken, die hinter der Wand verborgen waren."]],zvonek1811:["o",["Zvonek u anděla","Podle popisů jen dřevěná miska. Melodii hrály skutečné zvonky schované za stěnou, při Briegelově opravě jich přibylo jedenáct nových."],["Bell beside an angel","According to the descriptions only a wooden bowl. The melody was played by real bells hidden behind the wall; eleven new ones came with Briegel’s repair."],["Glocke beim Engel","Nach den Beschreibungen nur eine hölzerne Schale. Die Melodie spielten echte Glocken hinter der Wand, bei Briegels Reparatur kamen elf neue hinzu."]],oblacek:["k",["Obláček","Řezaný oblak, který patřil k andělům zvonkohry. Jeho místo na líci je domněnka."],["Small cloud","A carved cloud belonging to the angels of the carillon. Its place on the front is conjecture."],["Wölkchen","Eine geschnitzte Wolke, die zu den Engeln des Glockenspiels gehörte. Ihr Platz ist eine Vermutung."]],zvonkohra:["o",["Pole zvonkohry","Stěna, před kterou visí andělé se zvonky."],["Field of the carillon","The wall before which the angels and their bells hang."],["Feld des Glockenspiels","Die Wand, vor der die Engel mit ihren Glocken hängen."]],vaclav:["s",["Svatý Václav","Podle popisu z roku 1746 otáčel hlavou s každým kyvem kyvadla. Převod popsaný není, proto v modelu stojí."],["Saint Wenceslas","According to the description of 1746 he turned his head with every swing of the pendulum. The linkage is not described, so he stands still in the model."],["Heiliger Wenzel","Nach der Beschreibung von 1746 drehte er den Kopf mit jedem Schwung des Pendels. Die Übertragung ist nicht beschrieben, daher steht er im Modell still."]],jiri:["s",["Svatý Jiří s drakem","Zápas svatého Jiří s drakem stál nad svatým Václavem. Z barokního kusu známe jen námět a barvy, tvar je volně převzatý z řezby Bernharda Hoetgera z roku 1898."],["Saint George and the dragon","The fight of Saint George with the dragon stood above Saint Wenceslas. Of the Baroque piece only the subject and the colours are known; the shape is freely adapted from a carving by Bernhard Hoetger of 1898."],["Heiliger Georg mit dem Drachen","Der Kampf des heiligen Georg mit dem Drachen stand über dem heiligen Wenzel. Vom barocken Stück kennen wir nur Thema und Farben, die Form ist frei nach einer Schnitzerei von Bernhard Hoetger aus dem Jahr 1898."]],kralove1747:["s",["Tři králové","Skupina vyjížděla, když hrály varhany. Jak byla poháněná, prameny nepíšou, proto v modelu stojí."],["The Three Kings","The group came out while the organ played. The sources do not say how it was driven, so it stands still in the model."],["Die Heiligen Drei Könige","Die Gruppe erschien, während die Orgel spielte. Wie sie angetrieben wurde, sagen die Quellen nicht, daher steht sie im Modell still."]],utek:["s",["Útěk do Egypta","Marie na oslu a Josef, skupina nad Třemi králi. Vyjížděla, když hrály varhany."],["Flight into Egypt","Mary on the donkey and Joseph, the group above the Three Kings. It came out while the organ played."],["Flucht nach Ägypten","Maria auf dem Esel und Josef, die Gruppe über den Drei Königen. Sie erschien, während die Orgel spielte."]],madona1747:["p",["Trůnící Madona","Je jen na akvarelu z roku 1805, popis z roku 1746 ji nejmenuje."],["Enthroned Madonna","She appears only on the watercolour of 1805; the description of 1746 does not name her."],["Thronende Madonna","Sie ist nur auf dem Aquarell von 1805 zu sehen, die Beschreibung von 1746 nennt sie nicht."]],ruzenec:["s",["Muž s růžencem","Na dvanácti zrnech odpočítával hodiny a zvedal ukazovák."],["Man with a rosary","He counted the hours on twelve beads and raised his forefinger."],["Mann mit dem Rosenkranz","Er zählte die Stunden an zwölf Perlen und hob den Zeigefinger."]],kladivo:["s",["Muž s kladivem","Odbíjel hodiny."],["Man with a hammer","He struck the hours."],["Mann mit dem Hammer","Er schlug die Stunden."]],provaz:["s",["Muž s provazem","Zvonil na hodinový zvonek."],["Man with a rope","He rang the hour bell."],["Mann mit dem Seil","Er läutete die Stundenglocke."]],trubac:["s",["Trubač","Podle popisu troubil melodii."],["Trumpeter","According to the description he blew a tune."],["Trompeter","Nach der Beschreibung blies er eine Melodie."]],cimbal:["o",["Cimbál","Zvonek, na který bily horní figury."],["Bell","The bell struck by the upper figures."],["Glocke","Die Glocke, die von den oberen Figuren angeschlagen wurde."]],adam:["s",["Adam a Eva","Nové figury z roku 1811, stály pod rajským stromem. Oděv z listí je volba modelu."],["Adam and Eve","New figures of 1811 standing under the tree of Paradise. The clothing of leaves is a choice of the model."],["Adam und Eva","Neue Figuren von 1811 unter dem Paradiesbaum. Die Kleidung aus Laub ist eine Wahl des Modells."]],strom:["o",["Rajský strom s hadem","Podle zprávy z roku 1813 se had na stromě ovíjel s každou sekundou. Jak to stroj dělal, nevíme, proto se v modelu nehýbe."],["Tree of Paradise with the snake","According to a report of 1813 the snake wound round the tree with every second. We do not know how the movement did it, so it stays still in the model."],["Paradiesbaum mit der Schlange","Nach einem Bericht von 1813 wand sich die Schlange mit jeder Sekunde um den Baum. Wie das Werk das tat, wissen wir nicht, daher ruht sie im Modell."]],stromek:["o",["Stromek","Zeleň v prostřední nice, je vidět na fotografii."],["Small tree","Greenery in the middle niche, seen on the photograph."],["Bäumchen","Grün in der mittleren Nische, auf der Fotografie zu sehen."]],zvirata:["s",["Zvířata v ráji","Zpráva z roku 1813 jmenuje mimo jiné slona, lva, jelena a jednorožce."],["Animals in Paradise","The report of 1813 names an elephant, a lion, a stag and a unicorn, among others."],["Tiere im Paradies","Der Bericht von 1813 nennt unter anderem Elefant, Löwe, Hirsch und Einhorn."]],kralove1811:["s",["Tři králové s průvodem","Přicházeli se poklonit dítěti. Kolik postav průvod měl a kudy šel, prameny nepíšou, proto v modelu stojí."],["The Three Kings and their train","They came to worship the Child. The sources do not say how many figures there were or where they passed, so they stand still in the model."],["Die Heiligen Drei Könige mit Gefolge","Sie kamen, um das Kind anzubeten. Wie viele Figuren es waren und wo sie gingen, sagen die Quellen nicht, daher stehen sie im Modell still."]],madona1811:["p",["Madona s dítětem","Sedící žena s dítětem je na fotografii z roku 1863. Že jde o Madonu, je výklad."],["Madonna and Child","A seated woman with a child is on the photograph of 1863. That she is the Madonna is an interpretation."],["Madonna mit Kind","Eine sitzende Frau mit Kind ist auf der Fotografie von 1863 zu sehen. Dass es die Madonna ist, ist eine Deutung."]],hvezda:["h",["Hvězda","Hvězda nad průvodem Tří králů."],["Star","The star above the train of the Three Kings."],["Stern","Der Stern über dem Zug der Heiligen Drei Könige."]],strelec:["s",["Olomoucký měšťan","Podle zprávy z roku 1813 pochodovali nahoře ozbrojení měšťané. Místo i pohyb jsou domněnka, proto v modelu stojí."],["A burgher of Olomouc","According to the report of 1813 armed burghers marched at the top. The place and the movement are conjecture, so he stands still in the model."],["Olmützer Bürger","Nach dem Bericht von 1813 marschierten oben bewaffnete Bürger. Platz und Bewegung sind eine Vermutung, daher steht er im Modell still."]],lancknecht:["k",["Lancknecht","Figurka, která odbíjela čas na cimbál nad sebou. Kladivo v ruce je domněnka."],["Lansquenet","A figure that struck the time on the bell above. The hammer in his hand is conjecture."],["Landsknecht","Eine Figur, die die Zeit an der Glocke darüber schlug. Der Hammer in der Hand ist eine Vermutung."]],lancknecht2:["h",["Druhý lancknecht","Na fotografii z roku 1863 stojí dva, dochoval se jeden. Tento je jeho zrcadlová kopie."],["Second lansquenet","There are two on the photograph of 1863, one has survived. This is its mirror copy."],["Zweiter Landsknecht","Auf der Fotografie von 1863 stehen zwei, erhalten ist einer. Dieser ist seine gespiegelte Kopie."]],portret1747:["m",["Marie Terezie","Portrét panovnice, za které se orloj roku 1746 přestavěl."],["Maria Theresa","Portrait of the sovereign under whom the clock was rebuilt in 1746."],["Maria Theresia","Bildnis der Herrscherin, unter der die Uhr 1746 umgebaut wurde."]],portret1811:["m",["Císař František I.","Portrét nahradil roku 1811 Marii Terezii."],["Emperor Francis I","In 1811 this portrait replaced that of Maria Theresa."],["Kaiser Franz I.","Das Bildnis ersetzte 1811 jenes Maria Theresias."]],rok:["d",["Letopočet 1746","Rok tereziánské přestavby."],["The year 1746","The year of the rebuilding under Maria Theresa."],["Jahreszahl 1746","Das Jahr des Umbaus unter Maria Theresia."]],luna:["d",["Měsíční okno","Za krytem se otáčí kotouč se dvěma tvářemi Měsíce a ukazuje jeho fázi. Celou otočku udělá za dvě lunace. Kotouč i jeho kolo o 235 zubech se dochovaly."],["Moon window","Behind the cover a disc with two faces of the Moon turns and shows its phase. A full turn takes two lunations. The disc and its wheel of 235 teeth have survived."],["Mondfenster","Hinter der Blende dreht sich eine Scheibe mit zwei Mondgesichtern und zeigt die Phase. Eine volle Umdrehung dauert zwei Mondumläufe. Die Scheibe und ihr Rad mit 235 Zähnen sind erhalten."]],lunatvar:["d",["Tvář Měsíce","Kotouč nese dvě různé tváře, v okně se střídají po jedné lunaci. Rysy jsou odměřené na fotografiích rubu. Že líc vypadal stejně a která tvář byla v daný den vidět, je domněnka."],["Face of the Moon","The disc carries two different faces, which take turns in the window from one lunation to the next. The features are measured on photographs of the back. That the front looked the same, and which face was seen on a given day, is conjecture."],["Mondgesicht","Die Scheibe trägt zwei verschiedene Gesichter, die sich im Fenster von einem Mondumlauf zum nächsten abwechseln. Die Züge sind auf Fotografien der Rückseite gemessen. Dass die Vorderseite gleich aussah und welches Gesicht an einem bestimmten Tag zu sehen war, ist eine Vermutung."]],kryt:["m",["Kryt měsíčního okna s Lunou","Oblouky krytu zakrývají přibývající a ubývající Měsíc. Kryt se nedochoval, tvar je podle akvarelu z roku 1805, kresby z roku 1832 a fotografie z roku 1863. Luna je proti předlohám oblečená."],["Cover of the Moon window with Luna","The curves of the cover hide the waxing and waning Moon. The cover has not survived; its shape follows a watercolour of 1805, a drawing of 1832 and a photograph of 1863. Unlike in the originals, Luna is clothed."],["Blende des Mondfensters mit Luna","Die Bögen der Blende verdecken den zu- und abnehmenden Mond. Die Blende ist nicht erhalten, ihre Form folgt einem Aquarell von 1805, einer Zeichnung von 1832 und einer Fotografie von 1863. Anders als in den Vorlagen ist Luna bekleidet."]],mesram:["o",["Rám měsíčního okna","Oblouk s ostěním kolem kotouče Měsíce."],["Frame of the Moon window","The arch and reveal around the disc of the Moon."],["Rahmen des Mondfensters","Bogen und Laibung um die Mondscheibe."]],augustus:["k",["Císař Augustus","Busta na levém baldachýnu. Špička nosu je v modelu doplněná, dnes je uražená."],["Emperor Augustus","The bust on the left canopy. The tip of the nose, now broken off, is restored in the model."],["Kaiser Augustus","Die Büste auf dem linken Baldachin. Die heute abgeschlagene Nasenspitze ist im Modell ergänzt."]],caesar:["k",["Julius Caesar","Busta na pravém baldachýnu."],["Julius Caesar","The bust on the right canopy."],["Julius Caesar","Die Büste auf dem rechten Baldachin."]],stena_L:["m",["Levá stěna: Svobodná umění","Shora Gramatika, Aritmetika, Mechanika a Astronomie. Malby Jana Kryštofa Handkeho z roku 1746 se nedochovaly."],["Left wall: the Liberal Arts","From the top Grammar, Arithmetic, Mechanics and Astronomy. Jan Kryštof Handke’s paintings of 1746 have not survived."],["Linke Wand: die Freien Künste","Von oben Grammatik, Arithmetik, Mechanik und Astronomie. Jan Kryštof Handkes Malereien von 1746 sind nicht erhalten."]],stena_P:["m",["Pravá stěna: Svobodná umění","Shora Dialektika, Hudba, Geometrie a Píle. Malby Jana Kryštofa Handkeho z roku 1746 se nedochovaly."],["Right wall: the Liberal Arts","From the top Dialectic, Music, Geometry and Diligence. Jan Kryštof Handke’s paintings of 1746 have not survived."],["Rechte Wand: die Freien Künste","Von oben Dialektik, Musik, Geometrie und Fleiß. Jan Kryštof Handkes Malereien von 1746 sind nicht erhalten."]],zaklenek_L:["h",["Astronom","Malba v náběhu klenby. Námět i místo jsou domněnka."],["Astronomer","Painting at the springing of the vault. The subject and place are conjecture."],["Astronom","Malerei am Gewölbeansatz. Thema und Platz sind eine Vermutung."]],zaklenek_P:["h",["Matematik","Malba v náběhu klenby. Námět i místo jsou domněnka."],["Mathematician","Painting at the springing of the vault. The subject and place are conjecture."],["Mathematiker","Malerei am Gewölbeansatz. Thema und Platz sind eine Vermutung."]],vrchol:["m",["Vrchol klenby","Apollo, Múza a Pegas."],["Crown of the vault","Apollo, a Muse and Pegasus."],["Gewölbescheitel","Apollo, eine Muse und Pegasus."]],luneta:["m",["Lunetová malba","Hvězdáři nad měsíčním oknem."],["Painting in the lunette","Astronomers above the Moon window."],["Lünettenbild","Sternkundige über dem Mondfenster."]],dole_L1747:["m",["Malíř","Postava vlevo dole vedle kalendáře."],["Painter","The figure at the lower left beside the calendar."],["Maler","Die Figur links unten neben dem Kalender."]],dole_L1811:["m",["Johann Martin Briegel","Hodinář, který orloj v letech 1810 až 1811 opravil. Skutečnou tvář neznáme."],["Johann Martin Briegel","The clockmaker who repaired the clock in 1810–1811. His real face is unknown."],["Johann Martin Briegel","Der Uhrmacher, der die Uhr 1810–1811 reparierte. Sein wirkliches Gesicht kennen wir nicht."]],dole_P:["m",["Hodinář Hans Pohl","V 70. letech 16. století postavil nový stroj orloje. Skutečnou tvář neznáme."],["The clockmaker Hans Pohl","He built a new movement for the clock in the 1570s. His real face is unknown."],["Der Uhrmacher Hans Pohl","Er baute in den 1570er Jahren ein neues Uhrwerk. Sein wirkliches Gesicht kennen wir nicht."]],panel:["m",["Malba za balustrádou","Polopostavy v panelu za kuželkami."],["Painting behind the balustrade","Half-length figures in the panel behind the balusters."],["Malerei hinter der Balustrade","Halbfiguren im Feld hinter den Balustern."]],pilire:["a",["Malba na pilíři","Malované pilíře a medailony po stranách výklenku."],["Painting on the pillar","Painted pillars and medallions at the sides of the niche."],["Malerei am Pfeiler","Bemalte Pfeiler und Medaillons an den Seiten der Nische."]],verse:["a",["Tabule s verši","Nápisová tabule ze stavu po Briegelově opravě. Písmo je kreslené nově."],["Board with verses","An inscription board from the time after Briegel’s repair. The lettering is newly drawn."],["Tafel mit Versen","Eine Schrifttafel aus der Zeit nach Briegels Reparatur. Die Schrift ist neu gezeichnet."]],inventores:["a",["Strabo a Ptolemaios","Latinský nápis je uvádí jako vynálezce astronomie."],["Strabo and Ptolemy","The Latin inscription calls them the inventors of astronomy."],["Strabo und Ptolemäus","Die lateinische Inschrift nennt sie die Erfinder der Astronomie."]],baldachyn:["o",["Baldachýn","Mušlový baldachýn nad horními figurami, nahoře stojí busta."],["Canopy","The shell canopy above the upper figures, with a bust on top."],["Baldachin","Muschelbaldachin über den oberen Figuren, darauf eine Büste."]],toceny:["o",["Točený sloupek","Po stranách ciferníkového patra."],["Twisted column","At the sides of the dial storey."],["Gedrehte Säule","An den Seiten des Zifferblattgeschosses."]],koule:["o",["Sloupek s koulemi","Pilířek mezi poli s řadami bílých koulí."],["Post with balls","A small post between the fields with rows of white balls."],["Pfosten mit Kugeln","Kleiner Pfeiler zwischen den Feldern mit Reihen weißer Kugeln."]],konzola:["o",["Konzola","Řezaná konzola vedle kalendáře nese ciferníkové patro."],["Bracket","The carved bracket beside the calendar carries the dial storey."],["Konsole","Die geschnitzte Konsole neben dem Kalender trägt das Zifferblattgeschoss."]],dvirka:["o",["Dvířka v galerii","Jak se otevírala a co se za nimi dělo, prameny nepíšou, proto jsou v modelu zavřená."],["Doors in the gallery","The sources do not say how they opened or what happened behind them, so they stay closed in the model."],["Türchen in der Galerie","Wie sie sich öffneten und was dahinter geschah, sagen die Quellen nicht, daher bleiben sie im Modell geschlossen."]],ram:["o",["Rám ciferníkového patra","Pevný střed a dvě křídla na závěsech, za kterými byl přístup ke stroji."],["Frame of the dial storey","A fixed centre and two hinged wings that gave access to the movement."],["Rahmen des Zifferblattgeschosses","Feste Mitte und zwei Flügel an Scharnieren, die den Zugang zum Uhrwerk öffneten."]],galerie:["o",["Galerie","Vyklenutý balkon s vyřezávaným lemem, na kterém stály figury."],["Gallery","A curved balcony with a carved edge on which the figures stood."],["Galerie","Geschwungener Balkon mit geschnitztem Rand, auf dem die Figuren standen."]],patro:["o",["Stěna figurálního patra","Dřevěná stěna s nikami pro figury."],["Wall of the figure storey","The wooden wall with niches for the figures."],["Wand des Figurengeschosses","Die hölzerne Wand mit Nischen für die Figuren."]],portal:["t",["Portál výklenku","Pilíře, oblouk a římsa kolem výklenku."],["Portal of the niche","The piers, arch and cornice around the niche."],["Portal der Nische","Pfeiler, Bogen und Gesims um die Nische."]],stitu:["t",["Štít portálu","Zděný štít s oválem nad výklenkem."],["Gable of the portal","The masonry gable with an oval above the niche."],["Giebel des Portals","Der gemauerte Giebel mit einem Oval über der Nische."]],vez:["t",["Radniční věž a zvonička","Věž stojí vlevo od výklenku, vížka na bloku za štítem."],["Town hall tower and bell turret","The tower stands to the left of the niche, the turret on the block behind the gable."],["Rathausturm und Glockentürmchen","Der Turm steht links von der Nische, das Türmchen auf dem Block hinter dem Giebel."]],veznihodiny:["t",["Věžní hodiny","Ciferník na radniční věži, k orloji nepatří."],["Tower clock","A dial on the town hall tower; it does not belong to the astronomical clock."],["Turmuhr","Ein Zifferblatt am Rathausturm, es gehört nicht zur Kunstuhr."]],kram:["t",["Krámky","Řada obchodů s terasou před přízemím radnice. Vývěsky a zboží jsou jen kulisa."],["Shops","A row of shops with a terrace in front of the ground floor of the town hall. Signs and goods are only a backdrop."],["Läden","Eine Reihe von Läden mit Terrasse vor dem Erdgeschoss des Rathauses. Schilder und Waren sind nur Kulisse."]],okno:["t",["Okno radnice","Nad krámky jsou dvě řady oken."],["Window of the town hall","Above the shops are two rows of windows."],["Fenster des Rathauses","Über den Läden liegen zwei Fensterreihen."]],strecha:["t",["Střecha radnice","Za štítem portálu je nízká, výš začíná blok s vlastním štítem."],["Roof of the town hall","Behind the gable of the portal it is low; higher up begins a block with a gable of its own."],["Dach des Rathauses","Hinter dem Giebel des Portals ist es niedrig, darüber beginnt ein Block mit eigenem Giebel."]],vyklenek:["o",["Výklenek orloje","Výklenek ve zdi radnice pochází nejpozději z poloviny 15. století. Stály v něm všechny podoby orloje."],["The niche of the clock","The niche in the town hall wall dates from the middle of the 15th century at the latest. Every version of the clock stood in it."],["Die Nische der Uhr","Die Nische in der Rathausmauer stammt spätestens aus der Mitte des 15. Jahrhunderts. In ihr standen alle Fassungen der Uhr."]],zadni:["h",["Zadní stěna výklenku","Zeď, za kterou stály stroje."],["Back wall of the niche","The wall behind which the movements stood."],["Rückwand der Nische","Die Wand, hinter der die Uhrwerke standen."]],podlaha:["o",["Podlaha výklenku","Dlažba a stupeň před soklem."],["Floor of the niche","The paving and the step before the plinth."],["Boden der Nische","Pflaster und Stufe vor dem Sockel."]],radnice:["t",["Radnice","Severní průčelí do náměstí."],["Town hall","The north front facing the square."],["Rathaus","Die Nordfront zum Platz."]],namesti:["n",["Náměstí","Dlažba před radnicí je jen kulisa."],["The square","The paving in front of the town hall is only a backdrop."],["Der Platz","Das Pflaster vor dem Rathaus ist nur Kulisse."]]};var gl={t:pl.t,n:pl.n,o:["Tvar podle výkresu z roku 1832. Barvy a hloubka jsou domněnka.","Shape after the drawing of 1832. The colours and the depth are conjecture.","Form nach der Zeichnung von 1832. Farben und Tiefe sind eine Vermutung."],f:["Kdo to je a jak stojí, ukazuje výkres z roku 1832. Barvy, záda a podrobnosti vytvořil generativní model.","Who it is and how the figure stands comes from the drawing of 1832. The colours, the back and the details were made by a generative model.","Wer es ist und wie die Figur steht, zeigt die Zeichnung von 1832. Farben, Rücken und Einzelheiten schuf ein generatives Modell."],m:["Námět a rozvržení ukazuje výkres z roku 1832. Barvy a provedení vytvořil generativní model.","The subject and the layout come from the drawing of 1832. The colours and the execution are by a generative model.","Thema und Aufteilung zeigt die Zeichnung von 1832. Farben und Ausführung schuf ein generatives Modell."],d:["Znění je na výkresu z roku 1832 a souhlasí s nápisem známým z tisku. Barvy jsou domněnka.","The wording is on the drawing of 1832 and agrees with the inscription known from print. The colours are conjecture.","Der Wortlaut steht auf der Zeichnung von 1832 und stimmt mit der aus dem Druck bekannten Inschrift überein. Die Farben sind eine Vermutung."],v:["Postava je na výkresu z roku 1832. Její podoba je převzatá z modelu orloje z roku 1811 a je to domněnka.","The figure is on the drawing of 1832. Its look is taken over from the model of the clock of 1811 and is conjecture.","Die Gestalt steht auf der Zeichnung von 1832. Ihr Aussehen ist aus dem Modell der Uhr von 1811 übernommen und eine Vermutung."],h:["Výkres tuto část neukazuje, její podoba je domněnka.","The drawing does not show this part; its look is conjecture.","Die Zeichnung zeigt diesen Teil nicht, sein Aussehen ist eine Vermutung."]},vl=new Set(["vyklenek","zadni","radnice","namesti","podlaha","portal","stitu","vez","kram","okno","strecha","patro","vrch","stenabok","klenbasd"]),Pv=[[/^sd_bok_v/,"stenabok"],[/^sd_klenba/,"klenbasd"],...ml,[/^namesti/,"namesti"],[/^mesic_na_rucce/,"mkoule"],[/^rucka_mesice/,"r_mesic"],[/^(rucka_slunce|slunce_na_rucce)/,"r_slunce"],[/^rete_ekliptika/,"ekliptika"],[/^rete/,"rete"],[/^astrolab_naboj/,"naboj"],[/^astrolab_pozadi/,"pozadi"],[/^astrolab_/,"prsten"],[/^rucka_ctvrti/,"r_ctvrti"],[/^rucka_hodiny/,"r_hodiny"],[/^rucka_vteriny/,"r_vteriny"],[/^ciselnik_ctvrti/,"ctvrti"],[/^ciselnik_hodiny/,"hodiny"],[/^ciselnik_vteriny/,"vteriny"],[/^tyden_venuse/,"venuse"],[/^tyden_/,"tyden"],[/^kalendar_(kruh|ruzice)/,"kalendar"],[/^(kalendar_|sterbina_nad_kalendarem)/,"kalram"],[/^ukazatel/,"ukazatel"],[/^napis_na_soklu/,"napis"],[/^sokl/,"sokl"],[/^(konzola_|rimsa_konzoly)/,"konzola"],[/^pole_stred/,"pole"],[/^(ram_O|ram_jadro|pole_|rimsa_nad_ciselniky|krajka_nad_ciselniky)/,"ram"],[/^sloup_/,"sloup"],[/^kladivo_l/,"kladivo_l"],[/^kladivo_p/,"kladivo_p"],[/^smrt/,"smrt"],[/^zvonik/,"zvonik"],[/^provaz/,"provaz"],[/^cimbal/,"cimbal"],[/^diana/,"diana"],[/^jelen_maly/,"jelen_maly"],[/^pes_/,"pes"],[/^orfeus/,"orfeus"],[/^velbloud/,"velbloud"],[/^medved/,"medved"],[/^jelen/,"jelen"],[/^tanecnice/,"gracie"],[/^menada/,"menada"],[/^bakchus/,"bakchus"],[/^thyrsos/,"thyrsos"],[/^andel_/,"andel"],[/^zvonek/,"zvonek"],[/^oblacky/,"oblacek"],[/^(zvonkohra_|police)/,"zvonkohra"],[/^portret_O/,"portret"],[/^portret_/,"portram"],[/^mesic_kryt/,"kryt"],[/^mesic_O/,"mesic"],[/^mesic_/,"mesram"],[/^napis_/,"strabo"],[/^malba_luneta/,"luneta"],[/^malba_panel_L/,"panel_l"],[/^malba_panel_P/,"panel_p"],[/^busta_L/,"busta_l"],[/^busta_P/,"busta_p"],[/^(baldachyn|podstavec_busty)/,"baldachyn"],[/^(balustrada|kuzelka)/,"balustrada"],[/^(jeviste_|zavitnice)/,"jeviste"],[/^rimsa_horni_[LP]_O[._]/,"vrch"],[/^(patro_|rimsa_horni|krajka_horni)/,"patro"],[/^(vez_|klenak|horni_stena|rimsa_stredni|krajka_stredni|rimsa_pod_portretem)/,"vrch"],[/^zadni_stena/,"zadni"]],Dv={prsten:["o",["Prstenec 24 hodin","Arabské číslice jdou dvakrát od 1 do 12, poledne je nahoře. Hodinu ukazuje konec sluneční ručky."],["Ring of 24 hours","The Arabic numerals run twice from 1 to 12, with noon at the top. The end of the Sun hand shows the hour."],["Ring der 24 Stunden","Die arabischen Ziffern laufen zweimal von 1 bis 12, Mittag ist oben. Die Stunde zeigt das Ende des Sonnenzeigers."]],pozadi:["o",["Podklad astrolábu","Tmavá deska pod sítí hvězd. Výkres na ní nemá mapu ani čáry."],["Ground of the astrolabe","The dark plate under the net of stars. The drawing shows no map or lines on it."],["Grund des Astrolabiums","Die dunkle Scheibe unter dem Sternennetz. Die Zeichnung zeigt darauf weder Karte noch Linien."]],rete:["o",["Rete, síť hvězd","Ukazuje polohu zvěrokruhu a hvězd, otočí se jednou za hvězdný den. Výkres ji kreslí zběžně a hvězdy nepojmenovává. Úseky zakryté ručkami jsou domyšlené."],["Rete, the net of stars","It shows the position of the zodiac and the stars and turns once in a sidereal day. The drawing renders it loosely and does not name the stars. The parts covered by the hands are filled in."],["Rete, das Sternennetz","Es zeigt die Stellung von Tierkreis und Sternen und dreht sich einmal am Sterntag. Die Zeichnung gibt es flüchtig wieder und nennt keine Sterne. Die von den Zeigern verdeckten Stücke sind ergänzt."]],ekliptika:["o",["Kruh ekliptiky","Dráha Slunce mezi hvězdami. Výkres má na kruhu 37 světlých a tmavých políček, patrně omylem místo 36. Model to opakuje."],["Circle of the ecliptic","The path of the Sun among the stars. The drawing has 37 light and dark fields on the circle, probably by mistake for 36. The model repeats this."],["Kreis der Ekliptik","Die Bahn der Sonne unter den Sternen. Die Zeichnung hat auf dem Kreis 37 helle und dunkle Felder, wohl irrtümlich statt 36. Das Modell wiederholt das."]],r_slunce:["o",["Sluneční ručka","Oběhne za den, ukazuje hodinu a místo Slunce ve zvěrokruhu."],["Sun hand","It goes round in a day and shows the hour and the place of the Sun in the zodiac."],["Sonnenzeiger","Er läuft an einem Tag um und zeigt die Stunde und den Ort der Sonne im Tierkreis."]],r_mesic:["o",["Měsíční ručka","Ukazuje místo Měsíce, za Sluncem se denně opozdí asi o 50 minut."],["Moon hand","It shows the place of the Moon and falls behind the Sun by some 50 minutes a day."],["Mondzeiger","Er zeigt den Ort des Mondes und bleibt täglich etwa 50 Minuten hinter der Sonne zurück."]],mkoule:["o",["Měsíční koule","Napůl světlá a napůl tmavá koule ukazovala fázi Měsíce. Výkres zachycuje jedinou polohu, v modelu se proto neotáčí."],["Moon ball","The ball, half light and half dark, showed the phase of the Moon. The drawing records a single position, so it does not turn in the model."],["Mondkugel","Die halb helle, halb dunkle Kugel zeigte die Mondphase. Die Zeichnung hält nur eine Stellung fest, im Modell dreht sie sich deshalb nicht."]],naboj:["o",["Osa ručiček","Kolem ní se otáčejí síť hvězd a ručky Slunce a Měsíce."],["Axis of the hands","The net of stars and the hands of the Sun and the Moon turn about it."],["Achse der Zeiger","Um sie drehen sich das Sternennetz und die Zeiger von Sonne und Mond."]],pole:["m",["Střední pole s větry","Malovaná deska kolem astrolábu, v rozích čtyři dující větry."],["Central field with the winds","The painted board around the astrolabe with four blowing winds in the corners."],["Mittelfeld mit den Winden","Die bemalte Tafel um das Astrolabium mit vier blasenden Winden in den Ecken."]],ctvrti:["o",["Ciferník čtvrtí","Ručka ho oběhne jednou za hodinu, ukazuje tedy čtvrti a minuty."],["Dial of the quarters","Its hand goes round once an hour and so shows the quarters and minutes."],["Zifferblatt der Viertelstunden","Der Zeiger umläuft es einmal in der Stunde und zeigt so Viertel und Minuten."]],r_ctvrti:["o",["Ručka čtvrtí","Oběhne ciferník za hodinu."],["Quarter hand","It goes round in an hour."],["Viertelstundenzeiger","Er umläuft das Zifferblatt in einer Stunde."]],hodiny:["o",["Hodinový ciferník","Dělí se na dvanáct hodin s římskými číslicemi, ručka ho oběhne dvakrát za den."],["Hour dial","It is divided into twelve hours with Roman numerals; the hand goes round twice a day."],["Stundenzifferblatt","Es ist mit römischen Ziffern in zwölf Stunden geteilt, der Zeiger umläuft es zweimal am Tag."]],r_hodiny:["o",["Hodinová ručka","Oběhne ciferník za dvanáct hodin."],["Hour hand","It goes round in twelve hours."],["Stundenzeiger","Er umläuft das Zifferblatt in zwölf Stunden."]],vteriny:["o",["Sekundový ciferník","Stojí na místě, kam sekundy umístil Briegel při opravě z let 1810 až 1811."],["Seconds dial","It is where Briegel had put the seconds during the repair of 1810–1811."],["Sekundenzifferblatt","Es sitzt dort, wo Briegel bei der Reparatur von 1810–1811 die Sekunden angebracht hatte."]],r_vteriny:["o",["Sekundová ručka","Oběhne ciferník za minutu."],["Seconds hand","It goes round in a minute."],["Sekundenzeiger","Er umläuft das Zifferblatt in einer Minute."]],tyden:["o",["Znamení dnů v týdnu","Německý nadpis Wochentags Zeichen znamená právě to. Pod ním jsou značky Slunce, Měsíce a pěti planet, které vládnou jednotlivým dnům. Písmo je v modelu úhlednější než na výkresu."],["Signs of the weekdays","That is what the German heading Wochentags Zeichen means. Below it are the signs of the Sun, the Moon and the five planets that rule the days. The lettering of the model is neater than that of the drawing."],["Wochentagszeichen","Unter der Überschrift stehen die Zeichen von Sonne, Mond und den fünf Planeten, die die Tage regieren. Die Schrift ist im Modell sauberer als auf der Zeichnung."]],venuse:["v",["Venuše, vládkyně pátku","Výkres je datovaný 28. září 1832 a to byl pátek. Na druhém Leowillově listu z neděle 20. července 1834 je na tomto místě Slunce, obraz se tedy měl měnit. Model má jen Venuši."],["Venus, ruler of Friday","The drawing is dated 28 September 1832, which was a Friday. On another sheet by Leowille, dated Sunday 20 July 1834, the Sun is in this place, so the picture was meant to change. The model has only Venus."],["Venus, Regentin des Freitags","Die Zeichnung ist auf den 28. September 1832 datiert, das war ein Freitag. Auf einem anderen Blatt Leowilles vom Sonntag, dem 20. Juli 1834, steht hier die Sonne, das Bild sollte also wechseln. Das Modell hat nur die Venus."]],ram:["o",["Rám ciferníků","Dřevěná stěna, která drží astroláb a čtyři malé ciferníky."],["Frame of the dials","The wooden wall that holds the astrolabe and the four small dials."],["Rahmen der Zifferblätter","Die Holzwand, die das Astrolabium und die vier kleinen Zifferblätter trägt."]],sloup:["o",["Sloup","Dva sloupy s listovými hlavicemi stojí po stranách ciferníků a figur."],["Column","Two columns with leaf capitals stand beside the dials and the figures."],["Säule","Zwei Säulen mit Blattkapitellen stehen neben Zifferblättern und Figuren."]],kalendar:["o",["Kalendářní kotouč","Otočí se jednou za rok. Německá jména měsíců jdou ve dvou kruzích proti směru hodinových ručiček, mezi nimi je pás dvanácti obrázků. Obrázky i písmo u dnů výkres jen naznačuje."],["Calendar disc","It turns once a year. The German names of the months run anticlockwise in two rings, with a band of twelve small pictures between them. The drawing only hints at the pictures and at the writing beside the days."],["Kalenderscheibe","Sie dreht sich einmal im Jahr. Die deutschen Monatsnamen laufen in zwei Ringen gegen den Uhrzeigersinn, dazwischen liegt ein Band mit zwölf kleinen Bildern. Bilder und Schrift bei den Tagen deutet die Zeichnung nur an."]],kalram:["o",["Rám kalendáře","Pevná deska a obruč kolem otočného kotouče."],["Frame of the calendar","The fixed board and hoop around the turning disc."],["Rahmen des Kalenders","Feste Tafel und Reif um die drehbare Scheibe."]],ukazatel:["f",["Ukazatel kalendáře","Okřídlená postava v koruně ukazuje žezlem den. Má dvě tváře jako Janus: mladá hledí na kalendář, stará s vousy za sebe."],["Calendar pointer","The winged figure with a crown points to the day with a sceptre. It has two faces, like Janus: the young one looks at the calendar, the old bearded one behind it."],["Kalenderweiser","Die geflügelte, gekrönte Figur zeigt mit dem Zepter den Tag. Sie hat zwei Gesichter wie Janus: Das junge blickt auf den Kalender, das alte bärtige nach hinten."]],konzola:["o",["Konzola","Dvě konzoly se závitnicemi nesou celou stěnu nad kalendářem."],["Console","Two consoles with scrolls carry the whole wall above the calendar."],["Konsole","Zwei Konsolen mit Voluten tragen die ganze Wand über dem Kalender."]],napis:["d",["Nápis na soklu","Latinsky vypráví dějiny orloje. Sečtou-li se v každé ze čtyř vět písmena, která jsou zároveň římskými číslicemi, vyjdou letopočty 1422, 1575, 1746 a znovu 1746."],["Inscription on the plinth","It tells the history of the clock in Latin. If the letters that are also Roman numerals are added up in each of its four sentences, they give the years 1422, 1575, 1746 and 1746 again."],["Inschrift am Sockel","Sie erzählt auf Lateinisch die Geschichte der Uhr. Zählt man in jedem der vier Sätze die Buchstaben zusammen, die zugleich römische Zahlen sind, ergeben sich die Jahre 1422, 1575, 1746 und noch einmal 1746."]],sokl:["o",["Sokl","Nese kalendář a deska na něm nese nápis."],["Plinth","It carries the calendar and, on its front, the panel with the inscription."],["Sockel","Er trägt den Kalender und an der Vorderseite die Tafel mit der Inschrift."]],orfeus:["f",["Orfeus","Hraje na lyru a kolem něj se scházejí zvířata: medvěd, jelen a velbloud."],["Orpheus","He plays the lyre and the animals gather around him: a bear, a stag and a camel."],["Orpheus","Er spielt die Leier, und um ihn sammeln sich die Tiere: Bär, Hirsch und Kamel."]],velbloud:["f",["Velbloud","Přichází k Orfeovi levými dvířky. Na výkresu je z něj vidět jen zadní část, zbytek zakrývá ostění."],["Camel","It comes to Orpheus through the left door. The drawing shows only its hind part; the rest is hidden by the jamb."],["Kamel","Es kommt durch die linke Tür zu Orpheus. Die Zeichnung zeigt nur den hinteren Teil, der Rest ist von der Laibung verdeckt."]],medved:["f",["Medvěd","Skáče před Orfeem, jedno ze zvířat, která přilákala jeho hra."],["Bear","It leaps in front of Orpheus, one of the animals drawn by his playing."],["Bär","Er springt vor Orpheus, eines der Tiere, die sein Spiel anlockte."]],jelen:["f",["Jelen","Vybíhá k Orfeovi z pravých dvířek."],["Stag","It leaps out of the right door towards Orpheus."],["Hirsch","Er springt aus der rechten Tür zu Orpheus."]],diana:["f",["Diana","Bohyně lovu míří lukem na jelena."],["Diana","The goddess of the hunt aims her bow at the stag."],["Diana","Die Göttin der Jagd zielt mit dem Bogen auf den Hirsch."]],jelen_maly:["f",["Lovený jelen","Utíká před Dianou a jejím psem."],["The hunted stag","It flees from Diana and her hound."],["Der gejagte Hirsch","Er flieht vor Diana und ihrem Hund."]],pes:["f",["Dianin pes","Štve jelena k levým dvířkům."],["Diana’s hound","It drives the stag towards the left door."],["Dianas Hund","Er hetzt den Hirsch zur linken Tür."]],kladivo_l:["f",["Muž s kladivem","Jeden ze dvou mužů, nad nimiž visí dva zvonky. Stojí nalevo."],["Man with a hammer","One of two men under a pair of bells. He stands on the left."],["Mann mit dem Hammer","Einer von zwei Männern unter einem Glockenpaar. Er steht links."]],kladivo_p:["f",["Muž s kladivem","Druhý z dvojice pod zvonky. Stojí napravo."],["Man with a hammer","The second of the pair under the bells. He stands on the right."],["Mann mit dem Hammer","Der zweite des Paares unter den Glocken. Er steht rechts."]],smrt:["f",["Smrt","Kostlivec s kosou stojí pod zvonkem proti muži s provazem."],["Death","The skeleton with a scythe stands under the bell, facing the man with the rope."],["Der Tod","Das Gerippe mit der Sense steht unter der Glocke, dem Mann am Seil gegenüber."]],zvonik:["f",["Zvoník","Tahá za provaz zvonku."],["Bell-ringer","He pulls the rope of the bell."],["Glöckner","Er zieht am Seil der Glocke."]],provaz:["o",["Provaz zvonku","Vede z rukou zvoníka vzhůru za okraj stříšky."],["Bell rope","It runs from the hands of the ringer up behind the edge of the canopy."],["Glockenseil","Es läuft von den Händen des Glöckners hinter den Rand des Baldachins hinauf."]],gracie:["f",["Tři Grácie","Tančí spojené zelenou girlandou. Na výkresu jsou nahé, v modelu oblečené."],["The three Graces","They dance joined by a green garland. On the drawing they are nude, in the model clothed."],["Die drei Grazien","Sie tanzen, von einer grünen Girlande verbunden. Auf der Zeichnung sind sie nackt, im Modell bekleidet."]],bakchus:["f",["Bakchus","Bůh vína zvedá číši. Přes prsa má zvířecí kůži a v druhé ruce hůl."],["Bacchus","The god of wine raises his cup. He has an animal skin across his breast and a staff in the other hand."],["Bacchus","Der Gott des Weines hebt den Becher. Über der Brust trägt er ein Tierfell, in der anderen Hand einen Stab."]],thyrsos:["o",["Bakchova hůl","Thyrsos, hůl s borovou šiškou, je znamením Bakcha a jeho průvodu."],["The staff of Bacchus","The thyrsus, a staff tipped with a pine cone, is the mark of Bacchus and his train."],["Der Stab des Bacchus","Der Thyrsos, ein Stab mit Pinienzapfen, ist das Zeichen des Bacchus und seines Gefolges."]],menada:["f",["Bakchantka","Jedna ze tří žen z Bakchova průvodu, které tančí s tamburínou."],["Bacchante","One of the three women of the train of Bacchus, dancing with a tambourine."],["Bacchantin","Eine der drei Frauen aus dem Gefolge des Bacchus, die mit dem Tamburin tanzen."]],cimbal:["o",["Zvonek","Visí pod stříškou nad horními figurami, dva vlevo a jeden vpravo."],["Bell","It hangs under the canopy above the upper figures, two on the left and one on the right."],["Glocke","Sie hängt unter dem Baldachin über den oberen Figuren, zwei links und eine rechts."]],andel:["f",["Anděl zvonkohry","Jeden z šestnácti andělů s kladívky. Výkres je rozděluje do tří řad po šesti, pěti a pěti."],["Angel of the carillon","One of sixteen angels with mallets. The drawing sets them in three rows of six, five and five."],["Engel des Glockenspiels","Einer von sechzehn Engeln mit Hämmern. Die Zeichnung ordnet sie in drei Reihen zu sechs, fünf und fünf an."]],zvonek:["o",["Zvonek u anděla","Výkres kreslí zvonky jako plné koule, model je tak nechává."],["Bell beside an angel","The drawing shows the bells as solid balls, and the model leaves them so."],["Glocke beim Engel","Die Zeichnung zeigt die Glocken als volle Kugeln, das Modell belässt sie so."]],oblacek:["o",["Oblaka","Pás řezaných oblaků, na kterém sedí andělé."],["Clouds","A strip of carved clouds on which the angels sit."],["Wolken","Ein Streifen geschnitzter Wolken, auf dem die Engel sitzen."]],zvonkohra:["o",["Pole zvonkohry","Tři police s krajkou, na nich andělé se zvonky."],["Field of the carillon","Three shelves with a lace edge, on them the angels with their bells."],["Feld des Glockenspiels","Drei Borde mit Spitzenrand, darauf die Engel mit den Glocken."]],portret:["m",["Panovník v bílé uniformě","Nejspíš císař František I., výkres ho nejmenuje."],["Ruler in a white uniform","Probably Emperor Francis I; the drawing does not name him."],["Herrscher in weißer Uniform","Wahrscheinlich Kaiser Franz I., die Zeichnung nennt ihn nicht."]],portram:["o",["Rám portrétu","Oválný rám v hranatém poli."],["Frame of the portrait","An oval frame in a square field."],["Rahmen des Porträts","Ein ovaler Rahmen in einem eckigen Feld."]],kryt:["m",["Luna ve voze","Bohyně Měsíce drží srpek a její vůz táhne rak, znamení, ve kterém má Měsíc svůj dům. Oblaka zakrývají spodek měsíčního okna."],["Luna in her chariot","The goddess of the Moon holds a crescent, and her chariot is drawn by a crayfish, the sign in which the Moon has its house. The clouds cover the lower part of the Moon window."],["Luna im Wagen","Die Mondgöttin hält eine Sichel, ihren Wagen zieht ein Krebs, das Zeichen, in dem der Mond sein Haus hat. Die Wolken verdecken den unteren Teil des Mondfensters."]],mesic:["m",["Měsíc v okně","Výkres ho ukazuje v úplňku. Jak se měl pohybovat, z něj nepoznáme, v modelu proto stojí."],["Moon in the window","The drawing shows it full. How it was to move cannot be told from it, so it stands still in the model."],["Mond im Fenster","Die Zeichnung zeigt ihn als Vollmond. Wie er sich bewegen sollte, lässt sie nicht erkennen, im Modell steht er deshalb still."]],mesram:["o",["Měsíční okno","Výklenek s kazetami, ve kterém se objevuje Měsíc."],["Window of the Moon","The coffered recess in which the Moon appears."],["Mondfenster","Die kassettierte Nische, in der der Mond erscheint."]],strabo:["o",["Nápis Strabo a Ptolemaios","Latinský nápis je nazývá vynálezci astronomie. Leowille píše PTOLOMEVS a model to opakuje."],["Inscription naming Strabo and Ptolemy","The Latin inscription calls them the inventors of astronomy. Leowille spells the name PTOLOMEVS, and the model repeats it."],["Inschrift mit Strabon und Ptolemäus","Die lateinische Inschrift nennt sie die Erfinder der Astronomie. Leowille schreibt PTOLOMEVS, das Modell wiederholt es."]],luneta:["m",["Dva učenci u glóbu","Jeden zvedá kvadrant, druhý drží kružítko, vlevo stojí armilární sféra. Podle nápisu pod malbou jsou to asi Strabón a Ptolemaios."],["Two scholars at a globe","One raises a quadrant, the other holds a pair of compasses; an armillary sphere stands on the left. By the inscription below they are probably Strabo and Ptolemy."],["Zwei Gelehrte am Globus","Einer hebt einen Quadranten, der andere hält einen Zirkel, links steht eine Armillarsphäre. Nach der Inschrift darunter sind es wohl Strabon und Ptolemäus."]],panel_l:["m",["Tři učenci vlevo","Jeden stojí se založenýma rukama, druhý ukazuje k obloze, třetí přemýšlí nad knihou. Jména výkres neuvádí."],["Three scholars on the left","One stands with folded arms, the second points to the sky, the third ponders over a book. The drawing gives no names."],["Drei Gelehrte links","Einer steht mit verschränkten Armen, der zweite zeigt zum Himmel, der dritte sinnt über einem Buch. Namen nennt die Zeichnung nicht."]],panel_p:["m",["Tři učenci vpravo","Muž v turbanu zvedá prst, druhý stojí za bustou, třetí drží popsaný list. Jména výkres neuvádí."],["Three scholars on the right","A man in a turban raises a finger, the second stands behind the bust, the third holds a written sheet. The drawing gives no names."],["Drei Gelehrte rechts","Ein Mann mit Turban hebt den Finger, der zweite steht hinter der Büste, der dritte hält ein beschriebenes Blatt. Namen nennt die Zeichnung nicht."]],busta_l:["f",["Busta s vavřínem","Stojí na levé stříšce. Výkres ji nepojmenovává, na starším orloji tu stáli Augustus a Caesar."],["Bust with a laurel wreath","It stands on the left canopy. The drawing does not name it; on the older clock Augustus and Caesar stood here."],["Büste mit Lorbeerkranz","Sie steht auf dem linken Baldachin. Die Zeichnung nennt sie nicht, auf der älteren Uhr standen hier Augustus und Caesar."]],busta_p:["f",["Busta s vavřínem","Stojí na pravé stříšce. Výkres ji nepojmenovává, na starším orloji tu stáli Augustus a Caesar."],["Bust with a laurel wreath","It stands on the right canopy. The drawing does not name it; on the older clock Augustus and Caesar stood here."],["Büste mit Lorbeerkranz","Sie steht auf dem rechten Baldachin. Die Zeichnung nennt sie nicht, auf der älteren Uhr standen hier Augustus und Caesar."]],baldachyn:["o",["Stříška","Kryje figury se zvonky a nese bustu."],["Canopy","It covers the figures with the bells and carries a bust."],["Baldachin","Er überdacht die Figuren mit den Glocken und trägt eine Büste."]],balustrada:["o",["Balustráda","Zábradlí s kuželkami před malbami učenců."],["Balustrade","The railing with balusters in front of the paintings of the scholars."],["Balustrade","Das Geländer mit Balustern vor den Bildern der Gelehrten."]],jeviste:["o",["Horní jeviště","Otevřený výklenek se závitnicemi po stranách, stojí v něm dvojice figur."],["Upper stage","An open recess with scrolls at the sides, in which a pair of figures stands."],["Obere Bühne","Eine offene Nische mit Voluten an den Seiten, in der ein Figurenpaar steht."]],patro:["o",["Patro figur","Stěna se slepým obloukem a dvířky, ze kterých vycházejí zvířata a postavy."],["Storey of the figures","The wall with a blind arch and doors through which the animals and figures come out."],["Figurengeschoss","Die Wand mit Blendbogen und Türen, aus denen Tiere und Gestalten hervortreten."]],vrch:["o",["Horní stěna","Střední věžička s Měsícem a portrétem, po stranách stěny s malbami učenců."],["Upper wall","The central turret with the Moon and the portrait, on both sides the walls with the paintings of the scholars."],["Obere Wand","Das mittlere Türmchen mit Mond und Porträt, zu beiden Seiten die Wände mit den Bildern der Gelehrten."]],zadni:["h",["Zadní stěna výklenku","Zeď za dřevěným průčelím orloje."],["Back wall of the niche","The wall behind the wooden front of the clock."],["Rückwand der Nische","Die Mauer hinter der hölzernen Schauwand."]],stenabok:["t",["Boční stěna výklenku","Výklenek ve zdi radnice pochází nejpozději z poloviny 15. století. Stály v něm všechny postavené podoby orloje."],["Side wall of the niche","The niche in the town hall wall dates from the middle of the 15th century at the latest. Every version of the clock that was built stood in it."],["Seitenwand der Nische","Die Nische in der Rathausmauer stammt spätestens aus der Mitte des 15. Jahrhunderts. In ihr standen alle gebauten Fassungen der Uhr."]],klenbasd:["t",["Klenba výklenku","Lomený oblouk nad orlojem."],["Vault of the niche","The pointed arch above the clock."],["Gewölbe der Nische","Der Spitzbogen über der Uhr."]],podlaha:["t",...yn.podlaha.slice(1)],portal:yn.portal,stitu:yn.stitu,vez:yn.vez,veznihodiny:yn.veznihodiny,kram:yn.kram,okno:yn.okno,strecha:yn.strecha,radnice:yn.radnice,namesti:yn.namesti},hd=(e)=>(Pv.find(([t])=>t.test(e))||[])[1],_l=(e)=>Dv[e];var{hP:lx,...zv}=sd,Si={...zv,title:["Leowillův návrh líce orloje, 1832","Leowille’s design for the front, 1832","Leowilles Entwurf der Schauseite, 1832"],name1832:["Leowillův návrh, 1832","Leowille’s design, 1832","Leowilles Entwurf, 1832"],over:["Návrh, který se neuskutečnil","A design that was not carried out","Ein nicht ausgeführter Entwurf"],note:["Takhle orloj zřejmě nikdy nevypadal. Je to návrh z roku 1832, barvy jsou domněnka a polohy ručiček dnešní výpočet.","The clock probably never looked like this. It is a design of 1832; the colours are conjecture and the positions of the hands are computed today.","So sah die Uhr wohl nie aus. Es ist ein Entwurf von 1832, die Farben sind eine Vermutung und die Stellungen der Zeiger heute berechnet."],rThird:["Sekundy","Seconds","Sekunden"],rDay:["Den v kalendáři","Day in the calendar","Tag im Kalender"],whatis1:["Líc olomouckého orloje, jak ho na listu z 28. září 1832 nakreslil hodinář Ludwig Leowille. Podle literatury se návrh neuskutečnil. Nakolik zachycuje starší stav orloje, nevíme.","The front of the Olomouc clock as the clockmaker Ludwig Leowille drew it on a sheet of 28 September 1832. According to the literature the design was not carried out. How far it records the older state of the clock is not known.","Die Schauseite der Olmützer Uhr, wie sie der Uhrmacher Ludwig Leowille auf einem Blatt vom 28. September 1832 zeichnete. Nach der Literatur wurde der Entwurf nicht ausgeführt. Wie weit er den älteren Zustand der Uhr zeigt, wissen wir nicht."],whatis2:["Rozvržení, rozměry a figury jsou odečtené z výkresu. Barvy, hloubka, záda figur a provedení maleb jsou domněnka. Figury a malby vytvořil podle výkresu generativní model.","The layout, the sizes and the figures are read from the drawing. The colours, the depth, the backs of the figures and the execution of the paintings are conjecture. The figures and paintings were made after the drawing by a generative model.","Aufteilung, Maße und Figuren sind aus der Zeichnung abgelesen. Farben, Tiefe, Rücken der Figuren und Ausführung der Malereien sind eine Vermutung. Figuren und Malereien schuf ein generatives Modell nach der Zeichnung."],moves1:["Ručky, síť hvězd a kalendář se otáčejí tak, jak orloj ukazoval podle popisů staršího stavu. Výkres sám pohyb nepopisuje. Síť hvězd je na něm jen zběžná a jasné hvězdy nejmenuje, její natočení je proto přibližné.","The hands, the net of stars and the calendar turn as the clock did according to the descriptions of its older state. The drawing itself does not describe any movement. It renders the net of stars loosely and names no stars, so its position is approximate.","Zeiger, Sternennetz und Kalender drehen sich so, wie die Uhr nach den Beschreibungen ihres älteren Zustands anzeigte. Die Zeichnung selbst beschreibt keine Bewegung. Das Sternennetz gibt sie nur flüchtig wieder und nennt keine Sterne, seine Stellung ist daher ungefähr."],moves2:["Figury, andělé, zvonky, Měsíc v okně i obraz Venuše stojí. Jak se měly pohybovat, výkres neříká.","The figures, the angels, the bells, the Moon in the window and the picture of Venus stand still. The drawing does not say how they were to move.","Figuren, Engel, Glocken, der Mond im Fenster und das Bild der Venus stehen still. Wie sie sich bewegen sollten, sagt die Zeichnung nicht."],author:["© 2026 David Knespl. Předloha: Ludwig Leowille, výkres z 28. září 1832, Archiv města Olomouce, M1-1, Stavební úřad, inv. č. 318, kart. 74, sign. 45, list 3. O neuskutečnění návrhu: G. Oestmann 2014, s. 143.","© 2026 David Knespl. Source: Ludwig Leowille, drawing of 28 September 1832, Olomouc City Archives, M1-1, Stavební úřad, inv. no. 318, box 74, sign. 45, sheet 3. On the design not being carried out: G. Oestmann 2014, p. 143.","© 2026 David Knespl. Vorlage: Ludwig Leowille, Zeichnung vom 28. September 1832, Stadtarchiv Olmütz, M1-1, Stavební úřad, Inv.-Nr. 318, Kart. 74, Sign. 45, Blatt 3. Zur Nichtausführung des Entwurfs: G. Oestmann 2014, S. 143."],lib:["Prostor vykresluje knihovna three.js (licence MIT). Obrazy figur a maleb vytvořil model Qwen-Image-Edit-2511, prostorové tvary figur model TRELLIS.2, obojí na domácích počítačích. Písmo nadpisu Wochentags Zeichen je Yfrak od Yannise Haralambouse (licence SIL OFL 1.1).","The scene is drawn by the three.js library (MIT licence). The pictures of the figures and the paintings were made by the model Qwen-Image-Edit-2511, the solid shapes of the figures by TRELLIS.2, both on home computers. The lettering of the heading Wochentags Zeichen is Yfrak by Yannis Haralambous (SIL OFL 1.1 licence).","Den Raum zeichnet die Bibliothek three.js (MIT-Lizenz). Die Bilder der Figuren und die Malereien schuf das Modell Qwen-Image-Edit-2511, die räumlichen Formen der Figuren TRELLIS.2, beides auf Heimcomputern. Die Schrift der Überschrift Wochentags Zeichen ist Yfrak von Yannis Haralambous (Lizenz SIL OFL 1.1)."],age:["Stáří Měsíce","Age of the Moon","Mondalter"],aWheels:["Pustit den za deset sekund","Run a day in ten seconds","Einen Tag in zehn Sekunden laufen lassen"]},yl={celek:{b:["Celek","Whole","Ganzes"],h:["Líc podle výkresu z roku 1832","The front after the drawing of 1832","Die Schauseite nach der Zeichnung von 1832"],t:["Hodinář Ludwig Leowille nakreslil roku 1832 pro olomoucký magistrát nový líc orloje. Dole kalendář, nad ním astroláb s malými ciferníky, výš figury z antických bájí a zvonkohra. Návrh se podle literatury neuskutečnil a výkres je šedý, barvy modelu jsou domněnka.","In 1832 the clockmaker Ludwig Leowille drew a new front of the clock for the Olomouc town council. At the bottom the calendar, above it the astrolabe with small dials, higher up figures from ancient myths and the carillon. According to the literature the design was not carried out, and the drawing is grey: the colours of the model are conjecture.","Der Uhrmacher Ludwig Leowille zeichnete 1832 für den Olmützer Magistrat eine neue Schauseite der Uhr. Unten der Kalender, darüber das Astrolabium mit kleinen Zifferblättern, weiter oben Figuren aus antiken Sagen und das Glockenspiel. Der Entwurf wurde nach der Literatur nicht ausgeführt, und die Zeichnung ist grau: Die Farben des Modells sind eine Vermutung."]},astrolab:{b:["Astroláb","Astrolabe","Astrolabium"],h:["Astroláb","The astrolabe","Das Astrolabium"],t:["Sluneční ručka ukazuje hodinu na prstenci s arabskými číslicemi, měsíční ručka místo Měsíce. Síť hvězd kreslí Leowille zběžně a její zvěrokruh má jen podobu šachovaného kruhu. V rozích dují čtyři větry.","The Sun hand shows the hour on the ring with Arabic numerals, the Moon hand the place of the Moon. Leowille draws the net of stars loosely, and its zodiac is only a chequered circle. Four winds blow in the corners.","Der Sonnenzeiger zeigt die Stunde auf dem Ring mit arabischen Ziffern, der Mondzeiger den Ort des Mondes. Das Sternennetz zeichnet Leowille flüchtig, sein Tierkreis ist nur ein gewürfelter Kreis. In den Ecken blasen vier Winde."],act:"aDay"},hodiny:{b:["Malé ciferníky","Small dials","Kleine Zifferblätter"],h:["Hodiny, čtvrti a sekundy","Hours, quarters and seconds","Stunden, Viertel und Sekunden"],t:["Vlevo dole jsou hodiny a nad nimi čtvrti, vpravo dole sekundy. Rozdělení je stejné jako po Briegelově opravě z let 1810 až 1811.","On the left are the hours below and the quarters above, on the right below the seconds. The arrangement is the same as after Briegel’s repair of 1810–1811.","Links sind unten die Stunden und darüber die Viertel, rechts unten die Sekunden. Die Anordnung ist dieselbe wie nach Briegels Reparatur von 1810–1811."],act:"aHour"},tyden:{b:["Dny v týdnu","Weekdays","Wochentage"],h:["Znamení dnů","Signs of the days","Zeichen der Tage"],t:["V okénku stojí Venuše, které patří pátek. Výkres je datovaný 28. září 1832 a to opravdu pátek byl. Na listu z neděle 20. července 1834 kreslí Leowille na stejném místě Slunce.","In the window stands Venus, to whom Friday belongs. The drawing is dated 28 September 1832, which was indeed a Friday. On a sheet of Sunday 20 July 1834 Leowille draws the Sun in the same place.","Im Fenster steht Venus, der der Freitag gehört. Die Zeichnung ist auf den 28. September 1832 datiert, und das war wirklich ein Freitag. Auf einem Blatt vom Sonntag, dem 20. Juli 1834, zeichnet Leowille an derselben Stelle die Sonne."]},kalendar:{b:["Kalendář","Calendar","Kalender"],h:["Kalendář a jeho ukazatel","The calendar and its pointer","Der Kalender und sein Weiser"],t:["Kotouč se otočí jednou za rok a okřídlená postava na něm ukazuje den. Má dvě tváře jako Janus, starou a mladou. Jména měsíců jsou německá, obrázky mezi nimi výkres jen naznačuje.","The disc turns once a year, and the winged figure points to the day on it. It has two faces like Janus, an old and a young one. The names of the months are German; the drawing only hints at the pictures between them.","Die Scheibe dreht sich einmal im Jahr, die geflügelte Figur zeigt darauf den Tag. Sie hat zwei Gesichter wie Janus, ein altes und ein junges. Die Monatsnamen sind deutsch, die Bilder dazwischen deutet die Zeichnung nur an."],act:"aMonth"},orfeus:{b:["Orfeus a Diana","Orpheus and Diana","Orpheus und Diana"],h:["Orfeus a Diana","Orpheus and Diana","Orpheus und Diana"],t:["Dole hraje Orfeus na lyru a dvířky k němu přicházejí velbloud a jelen, před ním skáče medvěd. Nad nimi loví Diana se psem jelena.","Below, Orpheus plays the lyre; a camel and a stag come to him through the doors and a bear leaps in front of him. Above them Diana hunts a stag with her hound.","Unten spielt Orpheus die Leier, durch die Türen kommen Kamel und Hirsch zu ihm, vor ihm springt ein Bär. Darüber jagt Diana mit ihrem Hund einen Hirsch."]},bakchus:{b:["Bakchus","Bacchus","Bacchus"],h:["Bakchus a tři Grácie","Bacchus and the three Graces","Bacchus und die drei Grazien"],t:["Bůh vína zvedá číši a kolem něj tančí tři bakchantky s tamburínami. Nad nimi jsou tři Grácie s girlandou. Na výkresu jsou postavy zčásti nahé, v modelu oblečené.","The god of wine raises his cup, and three bacchantes with tambourines dance around him. Above them are the three Graces with a garland. On the drawing the figures are partly nude, in the model they are clothed.","Der Gott des Weines hebt den Becher, um ihn tanzen drei Bacchantinnen mit Tamburinen. Darüber sind die drei Grazien mit einer Girlande. Auf der Zeichnung sind die Gestalten teils nackt, im Modell bekleidet."]},andele:{b:["Zvonkohra","Carillon","Glockenspiel"],h:["Šestnáct andělů","Sixteen angels","Sechzehn Engel"],t:["Andělé s kladívky sedí ve třech řadách nad zvonky. Stejný počet andělů měl barokní orloj a dochovali se v olomouckém muzeu. Tady jsou nakreslení podle Leowilla, ne podle dochovaných kusů.","The angels with mallets sit in three rows above the bells. The Baroque clock had the same number of angels, and they survive in the Olomouc museum. Here they follow Leowille’s drawing, not the surviving pieces.","Die Engel mit Hämmern sitzen in drei Reihen über den Glocken. Ebenso viele Engel hatte die barocke Uhr, sie sind im Olmützer Museum erhalten. Hier folgen sie Leowilles Zeichnung, nicht den erhaltenen Stücken."]},jeviste:{b:["Horní figury","Upper figures","Obere Figuren"],h:["Muži s kladivy, Smrt a zvoník","The hammer men, Death and the ringer","Hammermänner, Tod und Glöckner"],t:["Vlevo stojí pod dvěma zvonky dva muži s kladivy. Vpravo je pod zvonkem kostlivec s kosou a muž, který tahá za provaz.","On the left two men with hammers stand under two bells. On the right, under one bell, are a skeleton with a scythe and a man pulling the rope.","Links stehen unter zwei Glocken zwei Männer mit Hämmern. Rechts sind unter einer Glocke ein Gerippe mit Sense und ein Mann, der am Seil zieht."]},luna:{b:["Měsíc","Moon","Mond"],h:["Luna a panovník","Luna and the ruler","Luna und der Herrscher"],t:["V okně je Měsíc v úplňku a pod ním Luna ve voze, který táhne rak. Na oválném portrétu pod ní je panovník v bílé uniformě, nejspíš císař František I.","In the window is the full Moon, and below it Luna in a chariot drawn by a crayfish. The oval portrait beneath shows a ruler in a white uniform, probably Emperor Francis I.","Im Fenster steht der Vollmond, darunter Luna in einem Wagen, den ein Krebs zieht. Das ovale Porträt darunter zeigt einen Herrscher in weißer Uniform, wahrscheinlich Kaiser Franz I."]},ucenci:{b:["Malby učenců","Painted scholars","Gemalte Gelehrte"],h:["Učenci pod obloukem","Scholars under the arch","Gelehrte unter dem Bogen"],t:["Pod vrcholem oblouku měří dva učenci velký glóbus. Nápis pod nimi jmenuje Strabóna a Ptolemaia. Za dvěma bustami stojí další šestice bez jmen.","Under the top of the arch two scholars measure a large globe. The inscription below names Strabo and Ptolemy. Six more, without names, stand behind the two busts.","Unter dem Scheitel des Bogens vermessen zwei Gelehrte einen großen Globus. Die Inschrift darunter nennt Strabon und Ptolemäus. Sechs weitere ohne Namen stehen hinter den beiden Büsten."]},radnice:{b:["Radnice","Town hall","Rathaus"],h:["Radnice kolem výklenku","The town hall around the niche","Das Rathaus um die Nische"],t:["Radnice je v modelu společná pro všechny podoby orloje a ukazuje stav z 60. let 19. století, jak ho zachytily fotografie. Leowille ji nekreslil.","The town hall is the same in all versions of the clock and shows the state of the 1860s, as photographs recorded it. Leowille did not draw it.","Das Rathaus ist im Modell für alle Fassungen der Uhr dasselbe und zeigt den Zustand der 1860er Jahre nach Fotografien. Leowille zeichnete es nicht."]}};var Ml=[1800,2100],cd=null,bl=[0.005,5.367],dd={slunce:bl,luna:bl,rete:bl,hodina:[-1.94,4.777],ctvrt:[-1.945,5.966],treti:[1.932,4.77],kalendar:[0.002,2.94],1832:{}},ud=ad,Lv=os(1832,9,28,12),wl=ld(Lv);function Ns(e,t){let n=Qr(t),i=wl.at(t),s=90-n.H,r=s+i.E,o=s+i.R,a=Math.floor(n.t*3600+0.0001)%60;return{s:{t:n.t,day:n.day,phase:Lt(i.E,360),sky:n},sec:a,a:{slunce:s,luna:r,rete:o,hodina:90-30*n.t,ctvrt:90-360*Lt(n.t,1),treti:90-6*a,kalendar:-n.day*360/365,mesic:r,zverokruh:o,obezne:i.k30,vlozeny:i.k6}}}var xl=107.6,Sl={vlozeny:-12.543,obezne:-4.774,zverokruh:1.762},ea={1832:{slunce:xl,luna:29.8,rete:44,hodina:32.2,ctvrt:106.3,treti:9.8,kalendar:-2,mesic:xl+wl.E0,zverokruh:xl+wl.R0+Sl.zverokruh,obezne:Sl.obezne,vlozeny:Sl.vlozeny}},Uv=new Set(["andel","zvonek","menada","cimbal","radnice","oblacek"]),Nv=new Set(["sloup","konzola","baldachyn","balustrada","jeviste","patro","stenabok"]),fd=(e)=>{let t=hd(e),n=e.match(/_([LP])\d*(_|$)/)?.[1]??"";return!t?e:Uv.has(t)?t+"|"+e:Nv.has(t)?t+"|"+n:t},pd={celek:[[0,7.1,0],[6.4,14.6],[-0.1,-0.02,1]],astrolab:[[0,5.37,0],[2.5,2.5],[0.1,-0.06,1]],hodiny:[[0,5.37,0],[5.2,2.7],[-0.08,-0.04,1]],tyden:[[1.93,5.75,0],[1.3,1.3],[-0.16,-0.05,1]],kalendar:[[-0.4,2.95,0],[3.2,2.6],[-0.08,0.05,1]],orfeus:[[-1.69,7.45,0],[2.3,2.1],[0.12,-0.1,1]],bakchus:[[1.69,7.45,0],[2.3,2.1],[-0.12,-0.1,1]],andele:[[0,7.4,0],[1.6,1.9],[0.1,-0.14,1]],jeviste:[[0,9.2,0],[5.3,1.9],[-0.06,-0.16,1]],luna:[[0,10.1,0],[1.8,3.2],[0.06,-0.2,1]],ucenci:[[0,11.9,0],[5.6,3.2],[-0.05,-0.26,1]],radnice:[[3.8,11.3,0],[49,26.6],[-0.22,-0.09,1]]},md=[-2.88,2.88],gd=["age",(e)=>e.nr(e.s.phase/360*29.5)+{cs:" dne",en:" days",de:" Tage"}[e.lang]],vd=["rMoon",(e)=>e.say(rd[Math.floor(Lt(e.s.phase+22.5,360)/45)])],Tl=[gd,vd],El=[["rHour",(e)=>e.hm],["rThird",(e)=>String(e.now.sec)],gd,vd,["rDay",(e)=>e.day({day:"numeric",month:"long"})]];var Fv=async(e)=>new Uint8Array(await new Response(e.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer());async function na(e){let t=await fetch(e);if(!t.ok)throw Error(e+" "+t.status);let n=await Fv(t),i=new DataView(n.buffer).getUint32(0,!0);return[JSON.parse(new TextDecoder().decode(n.subarray(4,4+i))),n.subarray(4+i)]}function ia(e,t,n){let i=0;for(let s of e){let r=3*s.t,o=s.v,a=new Uint32Array(r),l=new Float32Array(3*o),h=new Int8Array(4*o),c=(u,m=0)=>{let y=0;for(let _=0;_<o;_++)y=y+(t[i+_]|t[i+o+_]<<8)&65535,u(_,y+m);i+=2*o};for(let u=0,m=0;u<r;u++){let y=t[i+u]|t[i+r+u]<<8|t[i+2*r+u]<<16;if(a[u]=m-y,!y)m++}i+=3*r,c((u,m)=>l[3*u]=s.lo[0]+m*s.st),c((u,m)=>l[3*u+2]=-(s.lo[1]+m*s.st)),c((u,m)=>l[3*u+1]=s.lo[2]+m*s.st);for(let u=0,m=0,y=0;u<o;u++){m=m+t[i+u]&255,y=y+t[i+o+u]&255;let _=m/127-1,p=y/127-1,f=1-Math.abs(_)-Math.abs(p);if(f<0){let b=_;_=(1-Math.abs(p))*(b<0?-1:1),p=(1-Math.abs(b))*(p<0?-1:1)}let E=127/Math.hypot(_,p,f);h[4*u]=Math.round(_*E),h[4*u+1]=Math.round(f*E),h[4*u+2]=Math.round(-p*E)}i+=2*o;let d=null;if(s.uv)d=new Float32Array(2*o),c((u,m)=>d[2*u]=(m+s.uv[0])/8192),c((u,m)=>d[2*u+1]=(m+s.uv[1])/8192);n.push({I:a,P:l,N:h,U:d,v:o})}return i}var Ov={1747:0.25,1811:0.4,1898:0.05,1926:0.1,1575:0.22,1662:0.22,1832:0.22,"1866-prokes":0.22},Bv={1747:!0,1811:!0,1575:!0,1662:!0,1832:!0,"1866-prokes":!0},ta=(e)=>{let t=new qe(e);return`vec3(${[t.r,t.g,t.b].map((n)=>n.toFixed(4))})`},bn={nater:(e)=>({tone:[-0.1,0.08],mid:0.035,flow:0.09+0.14*e,fc:"#4b4236",dust:0.22+0.3*e,dc:"#948a78",bare:[0.885-0.115*e,0.8],bc:"#a28b6d",dirt:0.34+0.3*e,rough:[0.4,0.56,0.25]}),malba:(e)=>({tone:[-0.1,0.08],mid:0.035,flow:0.08+0.12*e,fc:"#4b4236",dust:0.22+0.3*e,dc:"#948a78",bare:[0.91-0.115*e,0.14],bc:"#a28b6d",dirt:0.34+0.3*e,rough:[0.62,0.78,0.25]}),freska:(e)=>({tone:[-0.1,0.07],mid:0.05,flow:0.07+0.12*e,fc:"#6f6452",dust:0.1,dc:"#d9d3c3",bare:[0.88-0.11*e,0.2],bc:"#cfc6b1",dirt:0.45,rough:[0.88,0.94,0]}),omitka:(e)=>({tone:[-0.13,0.08],mid:0.05,flow:0.09+0.12*e,fc:"#7d7260",dust:0.45,dc:"#7d7668",bare:[0.84-0.05*e,0.5],bc:"#a99a80",dirt:0.45,rough:[0.87,0.93,0]}),zlato:(e)=>({tone:[-0.12,0.1],mid:0.02,flow:0,fc:"#000000",dust:0.2,dc:"#857a66",bare:[0.86-0.08*e,0.55],bc:"#7a3b22",dirt:0.55,rough:[0.24,0.42,0.2]}),zelezo:(e)=>({tone:[-0.12,0.1],mid:0.05,flow:0,fc:"#000000",dust:0.2,dc:"#857a66",bare:[0.74-0.03*e,0.6],bc:"#6d4630",dirt:0.55,rough:[0.55,0.74,0.1]}),socha:(e)=>({tone:[-0.03,0.03],mid:0.05,flow:0,fc:"#000000",dust:0.1+0.22*e,dc:"#948a78",bare:[0.9-0.08*e,0.5],bc:"#b0a188",dirt:0.4+0.25*e,rough:null}),tma:()=>({tone:[0,0],mid:0,flow:0,fc:"#000000",dust:0,dc:"#000000",bare:[2,0],bc:"#000000",dirt:0,rough:[0.95,0.95,0]}),sklo:()=>({tone:[0,0],mid:0,flow:0,fc:"#000000",dust:0,dc:"#000000",bare:[2,0],bc:"#000000",dirt:0,rough:[0.08,0.08,0]})};bn.nezname=()=>({...bn.tma(),rough:[0.85,0.85,0]});bn.tabule=()=>({...bn.sklo(),rough:[0.02,0.02,0]});var Al=0.08,Hv=0.22;bn.dlazba=bn.omitka;bn.zed=(e)=>({...bn.omitka(e),tone:[-0.07,0.05],mid:0.03,dust:0.14});bn.taska=(e)=>({...bn.omitka(e),tone:[-0.22,0.16],dust:0.08});var At=(e)=>Number(e).toFixed(4),Gv=`{
#define VIEW(x) texture(prevod, clamp((log2(max(x, 1e-5)) + 8.) / 14., 0., 1.) * RANGE + HALF).rgb
vec3 m = ${At(Al*Hv)} * gl_FragColor.rgb, a = VIEW(vec3(.02)), b = VIEW(vec3(.3)), c = VIEW(m + ${At(1-Al)} * .02), d = VIEW(m + ${At(1-Al)} * .3); float k = clamp(dot((d - c) / (b - a), vec3(1. / 3.)), 0., 1.); gl_FragColor = vec4(max(c - k * a, 0.), 1. - k); }`;function Vv(e,t,n,i,s){let r=bn[t](Ov[n]),o=Bv[n]&&r.bare[1]>0;return e.onBeforeCompile=(a)=>{Object.assign(a.uniforms,i),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 svetlo; uniform float jas; uniform vec3 modra; varying vec3 vSky, vAt, vUp;`).replace("#include <color_vertex>",`#include <color_vertex>
#ifdef USE_COLOR_ALPHA
vColor.rgb *= vColor.rgb;
#endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ float l = svetlo.x * svetlo.x * jas, r = .5 + svetlo.y * 255. / 31., b = clamp((modra.x * r + modra.y) * r + modra.z, .2, 2.4); vSky = l * vec3(r, (1. - .2126 * r - .0722 * b) / .7152, b); } vAt = position; vUp = normal;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D sum; uniform highp sampler3D prevod; varying vec3 vSky, vAt, vUp; float dust = 0., grain = .5, bare = 0.;`).replace("#include <color_fragment>",`#include <color_fragment>
{ vec3 n = abs(vUp), dx = dFdx(vAt), dy = dFdy(vAt); vec2 p, a, b; if (n.z >= n.x && n.z >= n.y) { p = vAt.xy; a = dx.xy; b = dy.xy; } else if (n.x >= n.y) { p = vAt.zy + 3.7; a = dx.zy; b = dy.zy; } else { p = vAt.xz + 7.1; a = dx.xz; b = dy.xz; }
#define AT(k) textureGrad(sum, p * (k), a * (k), b * (k))
vec3 big = AT(vec2(.21)).rgb; grain = AT(vec2(1.12)).g; vec3 c = diffuseColor.rgb; float t = mix(${At(r.tone[0])}, ${At(r.tone[1])}, smoothstep(.30, .72, big.r));
c *= 1. + t + ${At(r.mid)} * (2. * smoothstep(.3, .7, grain) - 1.); c = max(mix(vec3(dot(c, vec3(.2126, .7152, .0722))), c, 1. + .6 * t), 0.);
${o?`bare = ${At(r.bare[1])} * smoothstep(0., .022, AT(vec2(5.75)).b * .62 + AT(vec2(.39)).b * .55 - ${At(r.bare[0])}); c = mix(c, ${ta(r.bc)}, bare);`:""}
${r.flow?`if (n.y < .6) { float r = AT(vec2(.875, .069)).g; c *= mix(vec3(1.), ${ta(r.fc)}, ${At(r.flow)} * smoothstep(.52, .78, r)); }`:""}
c *= mix(vec3(1.), ${ta("#2f281f")}, ${At(r.dirt)} * .8 * (1. - smoothstep(.0, .12, vSky.g)));
dust = smoothstep(.45, .95, vUp.y); c = mix(c, ${ta(r.dc)}, dust * ${At(r.dust)}); diffuseColor.rgb = c; }`).replace("#include <roughnessmap_fragment>",r.rough?`float roughnessFactor = min(1., mix(${At(r.rough[0])}, ${At(r.rough[1])}, smoothstep(.3, .7, grain)) + ${At(r.rough[2])} * dust + .3 * bare);`:`#include <roughnessmap_fragment>
roughnessFactor = min(1., roughnessFactor + .15 * dust);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor *= 1. - bare;`+(s?`
#ifdef USE_MAP
metalnessFactor *= clamp((dot(texture2D(map, vMapUv).rgb, vec3(.2126, .7152, .0722)) - .05) / .2, 0., 1.);
#endif`:"")).replace("#include <lights_fragment_maps>",`#if defined(USE_ENVMAP) && defined(RE_IndirectSpecular)
radiance += getIBLRadiance(geometryViewDir, geometryNormal, material.roughness);
#endif`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= vSky; reflectedLight.indirectSpecular *= mix(.06, 1., clamp(vSky.g * 2.6, 0., 1.));").replace("#include <tonemapping_fragment>",t==="tabule"?Gv.replaceAll("RANGE",At((i.prevod.value.image.width-1)/i.prevod.value.image.width)).replaceAll("HALF",At(0.5/i.prevod.value.image.width)):"gl_FragColor.rgb = texture(prevod, clamp((log2(max(gl_FragColor.rgb, 1e-5)) + 8.) / 14., 0., 1.) * RANGE + HALF).rgb;".replace("RANGE",At((i.prevod.value.image.width-1)/i.prevod.value.image.width)).replace("HALF",At(0.5/i.prevod.value.image.width))).replace("#include <colorspace_fragment>","")},e.customProgramCacheKey=()=>t+n+(s?"r":"")+(e.map?"m":""),e}function kl(e,t,n){let i=e**3,s=new Uint8Array(4*i).fill(255);for(let o=0;o<3;o++,n+=i)for(let a=0,l=0;a<i;a++)s[4*a+o]=l=l+t[n+a]&255;let r=new Es(s,e,e,e);return r.format=nn,r.minFilter=r.magFilter=Tn,r.unpackAlignment=1,r.needsUpdate=!0,r}function Rl(e){let t=new Float32Array(32768);for(let i=0;i<64;i++)for(let s=0;s<128;s++)t.set([...e[128*i+(s+32)%128],1],4*(128*i+s));let n=new Dr(t,128,64,nn,En);return n.mapping=Xi,n.magFilter=n.minFilter=Tn,n.needsUpdate=!0,n}function Wv(e,t,n,i){let s=new Map,r=new Ps;return(o,a=!0)=>{if(!s.has(o))s.set(o,new Promise((l)=>r.load(`${e}${o}.webp?v=${t}`,(h)=>{if(n&&!/^(kalendar|hlavni|sum|orloj)/.test(o)&&h.image.width>600){let d=document.createElement("canvas");d.width=h.image.width>>1,d.height=h.image.height>>1,d.getContext("2d").drawImage(h.image,0,0,d.width,d.height),h.image=d}if(a)h.colorSpace=ws;h.anisotropy=8,i(),l(h)},null,()=>l(null))));return s.get(o)}}function _d({base:e,version:t,pictures:n,small:i,redraw:s,axes:r,who:o=(a)=>a}){let a=(d)=>`${e}${d}?v=${t}`,l=Wv(e+"obr/",n,i,s),h=null,c=null;return async(d)=>{let u=l("sum",!1).then((S)=>(S.wrapS=S.wrapT=Zi,S.needsUpdate=!0,S)),[[m,y],[_,p],f]=await Promise.all([h||=na(a("spolecne.bin")),na(a(d+".bin")),u]),E=[],b=ia(m.g,y,E),T=ia(_.g,p,E),P={sum:{value:f},prevod:{value:c||=kl(m.cube,y,b)},jas:{value:_.light},modra:{value:new D(..._.warm)}},k=new ln,I={},O=new Map;for(let[S,x,R,B,V,N,Y]of _.rows){let W=E[S],te=new Uint8Array(2*W.v);for(let q=0;q<2;q++,T+=W.v)for(let X=0,re=0;X<W.v;X++)te[2*X+q]=re=re+p[T+X]&255;let A=[Y,R,B,N].join("|");if(!O.has(A))O.set(A,[]);O.get(A).push({s:W,L:te,col:V,name:_.names[x]})}for(let[S,x]of O){let[R,B,V,N]=S.split("|"),Y=x.reduce((le,M)=>le+M.s.v,0),W=x.reduce((le,M)=>le+M.s.I.length,0),te=new Float32Array(3*Y),A=new Int8Array(4*Y),q=new Uint8Array(4*Y),X=new Uint8Array(2*Y),re=V||B==="dlazba"?new Float32Array(2*Y):null,ie=new Uint32Array(W),Re=[],ue=0,F=0;for(let le of x){if(te.set(le.s.P,3*ue),A.set(le.s.N,4*ue),X.set(le.L,2*ue),re)if(le.s.U)re.set(le.s.U,2*ue);else for(let Se=0;Se<le.s.v;Se++)re[2*(ue+Se)]=le.s.P[3*Se]/2,re[2*(ue+Se)+1]=le.s.P[3*Se+2]/2;let M=[...le.col.map((Se)=>Math.round(255*Math.sqrt(Se))),255];for(let Se=0;Se<le.s.v;Se++)q.set(M,4*(ue+Se));for(let Se=0;Se<le.s.I.length;Se++)ie[F+Se]=le.s.I[Se]+ue;Re.push([F,le.s.I.length,o(le.name)]),ue+=le.s.v,F+=le.s.I.length}let J=new Zt;if(J.setAttribute("position",new st(te,3)),J.setAttribute("normal",new st(A,4,!0)),J.setAttribute("svetlo",new st(X,2,!0)),re)J.setAttribute("uv",new st(re,2));J.setIndex(new st(ie,1));let Q=Vv(new ns({metalness:+N,roughness:1,side:B==="socha"?$n:Pt}),B,d,P,V==="rete"),fe=B==="dlazba"?"dlazba_namesti":V;if(B==="tabule")Object.assign(Q,{transparent:!0,depthWrite:!1,blending:ur,blendSrc:fr,blendDst:pr});if(fe){if(Q.color.setRGB(...x[0].col),l(fe).then((le)=>{if(!le)return;if(B==="dlazba")le.wrapS=le.wrapT=Zi;Q.map=le,Q.color.set(16777215),Q.needsUpdate=!0,s()}),B==="socha")Q.roughness=0.55,l(fe+"_kov",!1).then((le)=>{if(!le)return;Q.metalnessMap=Q.roughnessMap=le,Q.metalness=Q.roughness=1,Q.needsUpdate=!0,s()})}else J.setAttribute("color",new st(q,4,!0)),Q.vertexColors=!0;let Ae=new xt(J,Q);Ae.userData.parts=Yr(Re,te,ie);let ke=(le)=>{if(!le)return k;if(!I[le]){let M=I[le]=new ln,[Se,Pe,ze,me=0,et]=r[d]?.[le]||r[le];M.matrixAutoUpdate=!1,M.userData={x:Se,y:Pe,z:me,axis:et&&new D(...et)},ke(ze).add(M)}return I[le]};ke(R).add(Ae)}return{root:k,turn:I,mirror:Rl(_.okoli),tri:E.reduce((S,x)=>S+x.I.length/3,0)}}}var Bn=["Tato část stojí, výkres neuvádí počty zubů.","This part stands still; the drawing gives no numbers of teeth.","Dieser Teil steht still, die Zeichnung nennt keine Zähnezahlen."],yd=["Nevíme, nakolik řez zachycuje stroj po Briegelově opravě a nakolik Leowillův návrh. Hloubky dílů jsou odhad.","We do not know how far the section shows the movement after Briegel’s repair and how far Leowille’s proposal. The depths of the parts are an estimate.","Wir wissen nicht, wie weit der Schnitt das Werk nach Briegels Reparatur zeigt und wie weit Leowilles Vorschlag. Die Tiefen der Teile sind geschätzt."],jv={v:["Dochovalo se v muzeu.","It survives in the museum.","Im Museum erhalten."],j:["Tuto část stroje zmiňuje Jurende roku 1813, tvar je z výkresu a hloubka je odhad.","Jurende mentions this part of the movement in 1813; the shape is from the drawing, the depth is an estimate.","Diesen Teil des Werks erwähnt Jurende 1813, die Form ist aus der Zeichnung, die Tiefe geschätzt."],k:["Funkce je podle Knespla a Šimka (2019), tvar je z výkresu. Jurende tu roku 1813 popisuje jiný ukazatel.","The function follows Knespl and Šimek (2019), the shape is from the drawing. In 1813 Jurende describes a different indicator here.","Die Funktion nach Knespl und Šimek (2019), die Form aus der Zeichnung. Jurende beschreibt hier 1813 eine andere Anzeige."],h:["Tloušťka i poloha jsou odhad.","Its thickness and place are an estimate.","Stärke und Lage sind geschätzt."],d:["Známe jen z výkresu, hloubka je odhad.","Known only from the drawing; the depth is an estimate.","Nur aus der Zeichnung bekannt, die Tiefe ist geschätzt."],q:["Výkres to neukazuje, díl je doplněný.","The drawing does not show it; the part is added.","Die Zeichnung zeigt es nicht, das Teil ist ergänzt."],o:["Nedochoval se, počet zubů je dopočtený.","It has not survived; the number of teeth is calculated.","Nicht erhalten, die Zähnezahl ist berechnet."],e:["Je to domněnka podle polohy.","This is an assumption from its position.","Das ist eine Vermutung nach der Lage."]},Xv=["podlaha","stojka","nosnik"],Zv=[[/^VII_(slunecni)/,"k114"],[/^VII_mesicni/,"k118"],[/^VII_vnitrni/,"k59"],[/^VII_zverokruh/,"k73"],[/^VII_obezne/,"k30"],[/^VII_pastorek_6/,"k6"],[/^VII_pastorek_3/,"k3"],[/^VII_cep/,"cep"],[/^VII_osa/,"osa"],[/^VII_(mezikolo|hridel_mezikola)/,"mezikolo"],[/^VII_(hnaci|hridel_hnaciho)/,"hnaci"],[/^VIII_deska/,"deska"],[/^VIII_osa/,"osadesky"],[/^VIII_/,"tyc"],[/^VI_valec|^VI_hridel|^VI_celo/,"valec"],[/^VI_kolik/,"koliky"],[/^VI_zvonek/,"zvonky"],[/^VI_(paka|klaviatura)/,"klaviatura"],[/^VI_/,"stojanVI"],[/^I_kolo|^I_hridel/,"kolaI"],[/^I_(kotva)/,"kotvaI"],[/^I_svisly/,"svisly"],[/^I_druhy/,"druhy"],[/^I_(odber|venec)/,"odber"],[/^I_pastorek/,"pastorkyI"],[/^I_buben/,"bubenI"],[/^I_(zavazi|kladka|hak|lano)/,"zavaziI"],[/^I_/,"ramI"],[/^II_kolo|^II_hridel/,"kolaII"],[/^II_kotouc|^II_tahlo_kotouce/,"kruhII"],[/^II_(kladivo|paka_kladiva|tahlo_vzhuru)/,"kladivo"],[/^II_(paka|tahlo)/,"pakyII"],[/^II_/,"ramII"],[/^III_(cevnik|hridel_cevniku)/,"cevnik"],[/^III_/,"hridelIII"],[/^XI_kolo/,"kolotoc"],[/^XI_(hridel_[lp]|cep)/,"hridelXI"],[/^XI_/,"cevnikXI"],[/^IIII_vetrnik|^IIII_(hridel|pastorek)_vetrniku/,"vetrnik"],[/^IIII_(buben|lano)/,"bubenIIII"],[/^IIII_paka/,"pakaIIII"],[/^IIII_(kolo|pastorek|hridel)/,"kolaIIII"],[/^IIII_spojka/,"spojka"],[/^IIII_/,"ramIIII"],[/^V_(paka|vodorovne|uhlova)/,"vypousteni"],[/^V_snura/,"snury"],[/^V_kyvadlo/,"kyvadlo"],[/^V_(kolo|hridel)/,"kolaV"],[/^V_kotva/,"kotvaV"],[/^V_pastorek/,"pastorkyV"],[/^V_buben/,"bubenV"],[/^V_(zavazi|kladka|hak|lano)/,"zavaziV"],[/^V_/,"ramV"],[/^IX_(kolo_dolni|dolni_osa)/,"hodinyIX"],[/^IX_(kolo_horni|horni_osa)/,"ctvrtiIX"],[/^IX_/,"prevodIX"],[/^X_(kotouc|osa)/,"tyden"],[/^X_paprsek/,"paprsek"],[/^X_pero/,"pero"],[/^X_/,"pakaX"],[/^XII_mesic/,"terce"],[/^XII_(kotouc|pole|osa)/,"kotouc"],[/^XII_/,"prevodXII"],[/^podlaha/,"podlaha"],[/^stojka/,"stojka"],[/^nosnik/,"nosnik"],[/^(podstavec|konzola)/,"podstavec"]],qv={k114:["v",["Sluneční kolo, 114 zubů","Otočí se jednou za den a nese s sebou oběžné kolo. Průměr má 93 cm."],["Sun wheel, 114 teeth","It turns once a day and carries the planet wheel with it. It is 93 cm across."],["Sonnenrad, 114 Zähne","Es dreht sich einmal am Tag und trägt das Umlaufrad mit. Sein Durchmesser beträgt 93 cm."]],k118:["v",["Měsíční kolo, 118 zubů","Má o čtyři zuby víc než sluneční, proto se za ním denně opozdí o 12 stupňů."],["Moon wheel, 118 teeth","It has four teeth more than the Sun wheel, so it falls 12 degrees behind it every day."],["Mondrad, 118 Zähne","Es hat vier Zähne mehr als das Sonnenrad und bleibt daher täglich um 12 Grad hinter ihm zurück."]],k59:["v",["Vnitřní kolo, 59 zubů","Je spojené s měsíčním kolem a pohání vložený pastorek."],["Inner wheel, 59 teeth","It is joined to the Moon wheel and drives the inserted pinion."],["Inneres Rad, 59 Zähne","Es ist mit dem Mondrad verbunden und treibt den eingesetzten Trieb."]],k73:["v",["Kolo zvěrokruhu, 73 zubů","Za rok udělá o jednu otáčku víc než Slunce."],["Zodiac wheel, 73 teeth","In a year it makes one turn more than the Sun."],["Tierkreisrad, 73 Zähne","In einem Jahr macht es eine Umdrehung mehr als die Sonne."]],k30:["v",["Oběžné kolo, 30 zubů","Obíhá se slunečním kolem a vůči němu se otočí za 15 dní."],["Planet wheel, 30 teeth","It goes round with the Sun wheel and turns against it in 15 days."],["Umlaufrad, 30 Zähne","Es läuft mit dem Sonnenrad um und dreht sich ihm gegenüber in 15 Tagen einmal."]],k6:["o",["Vložený pastorek, 6 zubů","Přenáší pohyb z kola s 59 zuby na oběžné kolo. Na výkresu je to malý kroužek mezi nimi."],["Inserted pinion, 6 teeth","It passes the motion from the wheel with 59 teeth to the planet wheel. On the drawing it is a small circle between them."],["Eingesetzter Trieb, 6 Zähne","Er überträgt die Bewegung vom Rad mit 59 Zähnen auf das Umlaufrad. Auf der Zeichnung ist er ein kleiner Kreis dazwischen."]],k3:["o",["Pastorek, 3 zuby","Sedí na ose oběžného kola a posouvá zvěrokruh proti Slunci o jednu otáčku za rok."],["Pinion, 3 teeth","It sits on the axis of the planet wheel and moves the zodiac against the Sun by one turn a year."],["Trieb, 3 Zähne","Er sitzt auf der Achse des Umlaufrads und verschiebt den Tierkreis gegen die Sonne um eine Umdrehung im Jahr."]],cep:["q",["Čep oběžného kola","Nese ho sluneční kolo."],["Stud of the planet wheel","It is carried by the Sun wheel."],["Zapfen des Umlaufrads","Ihn trägt das Sonnenrad."]],osa:["q",["Osa ukazovacího stroje","Společná osa kol Slunce, Měsíce a zvěrokruhu."],["Axis of the indicating work","The common axis of the wheels of the Sun, the Moon and the zodiac."],["Achse des Zeigerwerks","Die gemeinsame Achse der Räder von Sonne, Mond und Tierkreis."]],mezikolo:["j",["Mezilehlé kolo","Mělo pohánět sluneční i měsíční kolo. Na výkresu je větší než dochovaný kus a zuby nemá, proto stojí."],["Intermediate wheel","It was to drive both the Sun wheel and the Moon wheel. On the drawing it is larger than the surviving piece and has no teeth, so it stands still."],["Zwischenrad","Es sollte Sonnen- und Mondrad treiben. Auf der Zeichnung ist es größer als das erhaltene Stück und hat keine Zähne, deshalb steht es still."]],hnaci:["j",["Hnací kolo","Sem měl přicházet pohyb od hlavního stroje. Záběr se svislým hřídelem Leowille nezakreslil."],["Driving wheel","Here the motion was to arrive from the main movement. Leowille did not draw how it meshed with the vertical arbor."],["Antriebsrad","Hier sollte die Bewegung vom Hauptwerk ankommen. Den Eingriff mit der senkrechten Welle zeichnete Leowille nicht."]],deska:["j",["Kalendářní deska","Otočná deska kalendáře. Její údaje model nemá."],["Calendar plate","The turning plate of the calendar. The model leaves out its data."],["Kalenderscheibe","Die drehbare Scheibe des Kalenders. Ihre Angaben fehlen im Modell."]],osadesky:["q",["Osa kalendářní desky","Deska se na ní otáčela."],["Axis of the calendar plate","The plate turned on it."],["Achse der Kalenderscheibe","Auf ihr drehte sich die Scheibe."]],tyc:["j",["Tyč ke kalendáři","Vede od ukazovacího stroje k desce. Jak s ní hýbala, výkres neukazuje."],["Rod to the calendar","It leads from the indicating work to the plate. The drawing does not show how it moved the plate."],["Stange zum Kalender","Sie führt vom Zeigerwerk zur Scheibe. Wie sie diese bewegte, zeigt die Zeichnung nicht."]],valec:["j",["Válec zvonkohry","Dřevěný válec o průměru asi 44 cm, kolíky na něm zvedají páky ke zvonkům."],["Barrel of the carillon","A wooden barrel about 44 cm across; its pins lift the levers to the bells."],["Walze des Glockenspiels","Eine Holzwalze von etwa 44 cm Durchmesser, ihre Stifte heben die Hebel zu den Glocken."]],koliky:["q",["Kolíky na válci","Určovaly melodii. Skladby neznáme, jejich rozmístění je proto náhodné."],["Pins on the barrel","They determined the tune. The tunes are unknown, so the pins are placed at random."],["Stifte auf der Walze","Sie bestimmten die Melodie. Die Melodien sind unbekannt, die Verteilung ist daher zufällig."]],zvonky:["j",["Zvonky","Výkres jich má asi 19, Jurende roku 1813 napočítal 11. Velikost a rozestupy jsou odhad."],["Bells","The drawing has about 19; in 1813 Jurende counted 11. Their size and spacing are an estimate."],["Glocken","Die Zeichnung hat etwa 19, Jurende zählte 1813 elf. Größe und Abstände sind geschätzt."]],klaviatura:["j",["Klaviatura","Páky, které kolíky zvedají a které tlučou do zvonků."],["Keyboard","Levers that are lifted by the pins and strike the bells."],["Klaviatur","Hebel, die von den Stiften gehoben werden und die Glocken anschlagen."]],stojanVI:["j",["Stojan zvonkohry","Nese válec, páky i zvonky."],["Stand of the carillon","It carries the barrel, the levers and the bells."],["Gestell des Glockenspiels","Es trägt Walze, Hebel und Glocken."]],kolaI:["j",["Kola hlavního stroje","Tři kola nad sebou, největší má průměr asi 49 cm. Počty zubů neznáme, věnce jsou proto hladké."],["Wheels of the main movement","Three wheels one above the other, the largest about 49 cm across. We do not know the numbers of teeth, so the rims are smooth."],["Räder des Hauptwerks","Drei Räder übereinander, das größte mit etwa 49 cm Durchmesser. Die Zähnezahlen sind unbekannt, die Kränze daher glatt."]],kotvaI:["j",["Kotva hlavního stroje","Řídila chod stroje. Kyvadlo k ní Leowille nenakreslil."],["Anchor of the main movement","It controlled the going of the movement. Leowille did not draw its pendulum."],["Anker des Hauptwerks","Er regelte den Gang des Werks. Das Pendel dazu zeichnete Leowille nicht."]],svisly:["j",["Svislý hřídel","Přenáší pohyb hlavního stroje nahoru k Měsíci a dolů k ukazovacímu stroji."],["Vertical arbor","It takes the motion of the main movement up to the Moon and down to the indicating work."],["Senkrechte Welle","Sie überträgt die Bewegung des Hauptwerks hinauf zum Mond und hinunter zum Zeigerwerk."]],druhy:["d",["Druhý svislý hřídel","K čemu sloužil, výkres neukazuje."],["Second vertical arbor","The drawing does not show what it was for."],["Zweite senkrechte Welle","Wozu sie diente, zeigt die Zeichnung nicht."]],odber:["j",["Odběr pohybu","Malé kolo na hřídeli velkého kola pohání věnce na svislých hřídelích."],["Take-off of the motion","A small wheel on the arbor of the great wheel drives the rims on the vertical arbors."],["Abnahme der Bewegung","Ein kleines Rad auf der Welle des Bodenrads treibt die Kränze auf den senkrechten Wellen."]],pastorkyI:["q",["Pastorky hlavního stroje","Spojují kola mezi sebou."],["Pinions of the main movement","They connect the wheels with one another."],["Triebe des Hauptwerks","Sie verbinden die Räder miteinander."]],bubenI:["q",["Buben hlavního stroje","Navíjí se na něj lano závaží."],["Drum of the main movement","The rope of the weight is wound on it."],["Trommel des Hauptwerks","Auf sie wird das Seil des Gewichts gewickelt."]],zavaziI:["j",["Závaží hlavního stroje","Visí na kladce a dvou pramenech lana. V modelu stojí."],["Weight of the main movement","It hangs from a pulley on two lengths of rope. In the model it stands still."],["Gewicht des Hauptwerks","Es hängt an einer Rolle und zwei Seilsträngen. Im Modell steht es still."]],ramI:["j",["Rám hlavního stroje","Asi 55 cm široký a 105 cm vysoký. Přední strana je z výkresu, zadní je doplněná."],["Frame of the main movement","About 55 cm wide and 105 cm high. The front is from the drawing, the rear is added."],["Rahmen des Hauptwerks","Etwa 55 cm breit und 105 cm hoch. Die Vorderseite ist aus der Zeichnung, die hintere ergänzt."]],kolaII:["d",["Kola bicího stroje","Dvě kola o průměru asi 33 a 28 cm."],["Wheels of the striking movement","Two wheels about 33 and 28 cm across."],["Räder des Schlagwerks","Zwei Räder von etwa 33 und 28 cm Durchmesser."]],kruhII:["e",["Kruh nad bicím strojem","Může to být zvon i kotouč, výkres to nerozlišuje."],["Circle above the striking movement","It may be a bell or a disc; the drawing does not tell."],["Kreis über dem Schlagwerk","Er kann eine Glocke oder eine Scheibe sein, die Zeichnung lässt es offen."]],kladivo:["e",["Táhlo vzhůru","Vede do klenby, nejspíš ke kladivu u zvonu. Kde končilo, výkres neukazuje."],["Rod leading upwards","It goes into the vault, probably to the hammer of a bell. The drawing does not show where it ended."],["Zugstange nach oben","Sie führt ins Gewölbe, wahrscheinlich zum Hammer einer Glocke. Wo sie endete, zeigt die Zeichnung nicht."]],pakyII:["e",["Páky bicího stroje","Nejspíš vypouštěly a zastavovaly bití."],["Levers of the striking movement","They probably released and stopped the striking."],["Hebel des Schlagwerks","Sie lösten das Schlagen wahrscheinlich aus und hielten es an."]],ramII:["d",["Rám bicího stroje","Přední strana je z výkresu, zadní je doplněná."],["Frame of the striking movement","The front is from the drawing, the rear is added."],["Rahmen des Schlagwerks","Die Vorderseite ist aus der Zeichnung, die hintere ergänzt."]],cevnik:["j",["Cévový pastorek","Přenáší pohyb z vodorovného hřídele na kolotoč figur."],["Lantern pinion","It passes the motion from the horizontal arbor to the carousel of figures."],["Hohltrieb","Er überträgt die Bewegung von der waagerechten Welle auf das Figurenkarussell."]],hridelIII:["j",["Vodorovný hřídel","Spojuje oba kolotoče, aby se točily zároveň."],["Horizontal arbor","It links the two carousels so that they turn together."],["Waagerechte Welle","Sie verbindet beide Karusselle, damit sie sich gemeinsam drehen."]],kolotoc:["j",["Kolotoč figur","Podle Jurendeho tu jezdili Tři králové a zvířata. Figury na výkresu nejsou."],["Carousel of figures","According to Jurende the Three Kings and the animals rode here. The drawing shows no figures."],["Figurenkarussell","Nach Jurende fuhren hier die Heiligen Drei Könige und die Tiere. Figuren zeigt die Zeichnung nicht."]],hridelXI:["j",["Hřídel kolotoče","Nese dolní a horní kolo."],["Arbor of the carousel","It carries the lower and the upper wheel."],["Welle des Karussells","Sie trägt das untere und das obere Rad."]],cevnikXI:["j",["Pohon kolotoče","Kuželová kola a cévový pastorek berou pohyb od stroje zvonkohry."],["Drive of the carousel","Bevel wheels and a lantern pinion take the motion from the movement of the carillon."],["Antrieb des Karussells","Kegelräder und ein Hohltrieb nehmen die Bewegung vom Werk des Glockenspiels ab."]],vetrnik:["j",["Větrník","Brzdí stroj zvonkohry, aby hrál rovnoměrně."],["Fly","It slows the movement of the carillon so that it plays evenly."],["Windfang","Er bremst das Werk des Glockenspiels, damit es gleichmäßig spielt."]],bubenIIII:["j",["Buben a lano zvonkohry","Lano vede vzhůru. Závaží na výkresu není, proto chybí i v modelu."],["Drum and rope of the carillon","The rope leads upwards. The weight is not on the drawing, so it is missing from the model too."],["Trommel und Seil des Glockenspiels","Das Seil führt nach oben. Das Gewicht fehlt auf der Zeichnung und daher auch im Modell."]],pakaIIII:["j",["Vypouštěcí páka","Drží stroj zvonkohry, dokud ho hlavní stroj nevypustí."],["Release lever","It holds the movement of the carillon until the main movement releases it."],["Auslösehebel","Er hält das Werk des Glockenspiels, bis das Hauptwerk es auslöst."]],kolaIIII:["j",["Kola stroje zvonkohry","Otáčela válcem i kolotoči figur. Počty zubů neznáme."],["Wheels of the carillon movement","They turned the barrel and the carousels of figures. The numbers of teeth are unknown."],["Räder des Glockenspielwerks","Sie drehten die Walze und die Figurenkarusselle. Die Zähnezahlen sind unbekannt."]],spojka:["j",["Spojka","Spojuje stroj s válcem zvonkohry a s pohonem kolotočů."],["Coupling","It connects the movement with the barrel of the carillon and the drive of the carousels."],["Kupplung","Sie verbindet das Werk mit der Walze des Glockenspiels und dem Antrieb der Karusselle."]],ramIIII:["j",["Rám stroje zvonkohry","Přední strana je z výkresu, zadní je doplněná."],["Frame of the carillon movement","The front is from the drawing, the rear is added."],["Rahmen des Glockenspielwerks","Die Vorderseite ist aus der Zeichnung, die hintere ergänzt."]],vypousteni:["e",["Páky vypouštění","Nejspíš předávaly povel mezi stroji, například ke spuštění zvonkohry."],["Release levers","They probably passed a signal between the movements, for example to start the carillon."],["Hebel der Auslösung","Sie gaben wahrscheinlich ein Signal zwischen den Werken weiter, etwa zum Start des Glockenspiels."]],snury:["d",["Šňůry","Patří k vypouštění. Odkud vedou tři šňůry vlevo nahoře, výkres neukazuje."],["Cords","They belong to the release. The drawing does not show where the three cords at the top left come from."],["Schnüre","Sie gehören zur Auslösung. Woher die drei Schnüre links oben kommen, zeigt die Zeichnung nicht."]],kyvadlo:["d",["Kyvadlo","Na výkresu je dlouhé asi 1,8 m, sekundové by mělo zhruba jeden metr. Zda je nakreslené v měřítku, nevíme."],["Pendulum","On the drawing it is about 1.8 m long; a seconds pendulum would be about one metre. We do not know whether it is drawn to scale."],["Pendel","Auf der Zeichnung ist es etwa 1,8 m lang, ein Sekundenpendel hätte rund einen Meter. Ob es maßstäblich gezeichnet ist, wissen wir nicht."]],kolaV:["d",["Kola sekundového stroje","Tři kola, horní leží přesně za středem sekundového ciferníku."],["Wheels of the seconds movement","Three wheels; the upper one lies exactly behind the centre of the seconds dial."],["Räder des Sekundenwerks","Drei Räder, das obere liegt genau hinter der Mitte des Sekundenzifferblatts."]],kotvaV:["d",["Kotva sekundového stroje","Propouští horní kolo po zubech podle kyvadla."],["Anchor of the seconds movement","It lets the upper wheel pass tooth by tooth in time with the pendulum."],["Anker des Sekundenwerks","Er lässt das obere Rad im Takt des Pendels Zahn um Zahn weiter."]],pastorkyV:["q",["Pastorky sekundového stroje","Spojují kola mezi sebou."],["Pinions of the seconds movement","They connect the wheels with one another."],["Triebe des Sekundenwerks","Sie verbinden die Räder miteinander."]],bubenV:["q",["Buben sekundového stroje","Jeho velikost je odvozená z rozteče lan."],["Drum of the seconds movement","Its size is derived from the distance between the ropes."],["Trommel des Sekundenwerks","Ihre Größe ist aus dem Abstand der Seile abgeleitet."]],zavaziV:["d",["Závaží sekundového stroje","Visí na kladce. V modelu stojí."],["Weight of the seconds movement","It hangs from a pulley. In the model it stands still."],["Gewicht des Sekundenwerks","Es hängt an einer Rolle. Im Modell steht es still."]],ramV:["d",["Rám sekundového stroje","Přední strana je z výkresu, zadní je doplněná."],["Frame of the seconds movement","The front is from the drawing, the rear is added."],["Rahmen des Sekundenwerks","Die Vorderseite ist aus der Zeichnung, die hintere ergänzt."]],hodinyIX:["j",["Kolo hodinové ručky","Leží za malým ciferníkem hodin."],["Wheel of the hour hand","It lies behind the small dial of the hours."],["Rad des Stundenzeigers","Es liegt hinter dem kleinen Zifferblatt der Stunden."]],ctvrtiIX:["j",["Kolo čtvrťové ručky","Leží za malým ciferníkem čtvrtí."],["Wheel of the quarter hand","It lies behind the small dial of the quarters."],["Rad des Viertelzeigers","Es liegt hinter dem kleinen Zifferblatt der Viertel."]],prevodIX:["j",["Převod k malým ciferníkům","Šikmý a svislý hřídel s kuželovými koly přivádějí pohyb hlavního stroje."],["Drive to the small dials","An inclined and a vertical arbor with bevel wheels bring the motion of the main movement."],["Antrieb der kleinen Zifferblätter","Eine schräge und eine senkrechte Welle mit Kegelrädern bringen die Bewegung des Hauptwerks."]],tyden:["k",["Týdenní kotouč","Každý den se posune o jedno ze sedmi polí."],["Weekly disc","Every day it moves on by one of its seven fields."],["Wochenscheibe","Jeden Tag rückt sie um eines ihrer sieben Felder weiter."]],paprsek:["d",["Hranice polí","Dělí kotouč na sedm dní. Vládce dnů, které v polích nakreslil Leowille, model nemá."],["Edge of a field","The lines divide the disc into seven days. The model leaves out the rulers of the days that Leowille drew in the fields."],["Grenze der Felder","Die Linien teilen die Scheibe in sieben Tage. Die Tagesherrscher, die Leowille in die Felder zeichnete, fehlen im Modell."]],pero:["d",["Pero západky","Přitlačuje západku ke kotouči."],["Spring of the click","It presses the click against the disc."],["Feder der Sperrklinke","Sie drückt die Klinke an die Scheibe."]],pakaX:["k",["Páka týdenního kotouče","Jednou za den posune kotouč, západka ho pak drží na místě."],["Lever of the weekly disc","Once a day it moves the disc on, and the click then holds it in place."],["Hebel der Wochenscheibe","Einmal am Tag schiebt er die Scheibe weiter, die Klinke hält sie dann fest."]],terce:["j",["Terč Měsíce","Dva terče na kotouči znázorňují Měsíc."],["Roundel of the Moon","The two roundels on the disc represent the Moon."],["Mondfläche","Die beiden Kreisflächen auf der Scheibe stellen den Mond dar."]],kotouc:["j",["Kotouč Měsíce","Měl ukazovat proměny Měsíce. V modelu stojí."],["Moon disc","It was to show the changes of the Moon. In the model it stands still."],["Mondscheibe","Sie sollte den Wandel des Mondes zeigen. Im Modell steht sie still."]],prevodXII:["j",["Převod k Měsíci","Kuželová kola a vodorovný hřídel od hlavního stroje. Jak otáčely kotoučem, výkres neukazuje."],["Drive to the Moon","Bevel wheels and a horizontal arbor from the main movement. The drawing does not show how they turned the disc."],["Antrieb des Mondes","Kegelräder und eine waagerechte Welle vom Hauptwerk. Wie sie die Scheibe drehten, zeigt die Zeichnung nicht."]],podlaha:["d",["Podlaha","Stroj stál ve třech patrech nad sebou."],["Floor","The movement stood on three floors one above the other."],["Boden","Das Werk stand auf drei Böden übereinander."]],stojka:["h",["Stojka","Svislý trám na okraji výklenku."],["Post","A vertical beam at the edge of the niche."],["Pfosten","Ein senkrechter Balken am Rand der Nische."]],nosnik:["d",["Trám","Nese desku kalendáře nebo kotouč Měsíce."],["Beam","It carries the calendar plate or the Moon disc."],["Balken","Er trägt die Kalenderscheibe oder die Mondscheibe."]],podstavec:["d",["Podstavec","Nese jeden ze strojů."],["Base","It carries one of the movements."],["Sockel","Er trägt eines der Werke."]]},Yv=(e)=>(Zv.find(([t])=>t.test(e))||[])[1],Qe={at:[0,0.221,-0.15],side:{mid:0,turn:1/0,far:45,ground:0.25,box:[[-3,0,-2.7],[3,13.2,1.5]]},who:(e)=>"stroj/"+(Yv(e)||e),wide:new Set(Xv.map((e)=>"stroj/"+e)),helpOf:(e)=>{let t=qv[e.slice(6)];return t&&[t,jv[t[0]]]},carried:{vlozeny:"slunce",obezne:"slunce"},rest:"1832",colours:{h:["Barvy dílů","Colours of the parts","Farben der Teile"],b:[["Podle materiálu","By material","Nach Material"],["Podle pramene","By source","Nach Quelle"]],list:[["#d59a3c",["Dochované kolo, průměr a počet zubů podle literatury","Surviving wheel, diameter and number of teeth from the literature","Erhaltenes Rad, Durchmesser und Zähnezahl nach der Literatur"]],["#3d79a8",["Funkci zná literatura, hlavně Jurende 1813, tvar je z výkresu","Function known from the literature, mainly Jurende 1813, shape from the drawing","Funktion aus der Literatur bekannt, vor allem Jurende 1813, Form aus der Zeichnung"]],["#a3a3a3",["Známe jen z výkresu","Known only from the drawing","Nur aus der Zeichnung bekannt"]],["#9c4038",["Doplněné nebo odhadnuté, výkres to neurčuje","Added or estimated, not determined by the drawing","Ergänzt oder geschätzt, durch die Zeichnung nicht bestimmt"]]]},stops:{stroj:{room:"through",view:[[0,6.6,-0.8],[6,13.2],[0,0,1]],b:["Stroj za lícem","Movement","Uhrwerk"],h:["Stroj za lícem","The movement behind the front","Das Werk hinter der Schauseite"],act:"aDay",note:yd,t:["Líc je tu průhledný. Řez strojem i líc nakreslil Leowille na dva listy s datem 28. září 1832. Osy hodin, čtvrtí, sekund a kalendáře vycházejí nejvýš o 5 cm vedle os ciferníků. Týdenní kotouč má osu asi o půl metru výš než půlkruh na líci.","Here you see through the front. Leowille drew the section of the movement and the front on two sheets, both dated 28 September 1832. The axes of the hours, quarters, seconds and calendar come out within 5 cm of the axes of the dials. The axis of the weekly disc lies about half a metre above that of the half-dial on the front.","Hier ist die Schauseite durchsichtig. Leowille zeichnete den Schnitt durch das Werk und die Schauseite auf zwei Blätter, beide vom 28. September 1832. Die Achsen für Stunden, Viertel, Sekunden und Kalender liegen höchstens 5 cm neben den Achsen der Zifferblätter. Die Achse der Wochenscheibe liegt etwa einen halben Meter höher als die des Halbkreises an der Schauseite."]},celystroj:{room:"alone",view:[[0,6.641,-0.8],[5.2,13.2],[0,0,1]],b:["Celý stroj","Whole movement","Ganzes Werk"],h:["Stroj podle Leowillova řezu","The movement on Leowille’s section","Das Werk nach Leowilles Schnitt"],note:yd,t:["Podle literatury se orloj zastavil roku 1823. Když ho chtěl magistrát obnovit, nakreslil mu hodinář Ludwig Leowille řez strojem. Díly označil jen čísly a jeho popis se zatím nenašel, názvy na této stránce jsou proto náš výklad.","According to the literature the clock stopped in 1823. When the town council wanted to renew it, the clockmaker Ludwig Leowille drew a section of the movement. He marked the parts only with numbers and his description has not been found yet, so the names on this page are our interpretation.","Nach der Literatur blieb die Uhr 1823 stehen. Als der Magistrat sie erneuern wollte, zeichnete ihm der Uhrmacher Ludwig Leowille einen Schnitt durch das Werk. Die Teile bezeichnete er nur mit Nummern, und seine Beschreibung ist bisher nicht gefunden; die Namen auf dieser Seite sind daher unsere Deutung."]},ukazovaci:{room:"alone",view:[[-0.12,5.341,-0.2],[2.3,1.35],[-0.3,0.1,1]],b:["Ukazovací stroj","Indicating work","Zeigerwerk"],h:["Ukazovací stroj","The indicating work","Das Zeigerwerk"],act:"aWheels",t:["Číslo VII na výkresu. Velká kola souhlasí rozměrem s koly dochovanými v muzeu, proto se v modelu točí. Kolo se 114 zuby neslo Slunce, kolo se 118 zuby Měsíc a kolo se 73 zuby zvěrokruh.","Number VII on the drawing. The large wheels agree in size with those that survive in the museum, so they turn in the model. The wheel with 114 teeth carried the Sun, the one with 118 teeth the Moon and the one with 73 teeth the zodiac.","Nummer VII der Zeichnung. Die großen Räder stimmen in der Größe mit den im Museum erhaltenen überein, deshalb drehen sie sich im Modell. Das Rad mit 114 Zähnen trug die Sonne, das mit 118 Zähnen den Mond und das mit 73 Zähnen den Tierkreis."]},hlavni:{room:"alone",view:[[-1.13,9.771,-1.1],[1.7,2.1],[-0.5,0.14,1]],b:["Hlavní stroj","Main movement","Hauptwerk"],h:["Hlavní stroj","The main movement","Das Hauptwerk"],note:Bn,t:["Číslo I: tři kola nad sebou, kotva a závaží na kladce. Svislý hřídel z něj vede nahoru k Měsíci a dolů k ukazovacímu stroji. Kyvadlo Leowille nenakreslil, v modelu proto chybí.","Number I: three wheels one above the other, an anchor and a weight on a pulley. A vertical arbor leads from it up to the Moon and down to the indicating work. Leowille did not draw a pendulum, so the model has none.","Nummer I: drei Räder übereinander, ein Anker und ein Gewicht an einer Rolle. Eine senkrechte Welle führt von ihm hinauf zum Mond und hinunter zum Zeigerwerk. Ein Pendel zeichnete Leowille nicht, daher fehlt es im Modell."]},kotouc:{room:"alone",view:[[-0.35,10.641,-0.4],[2.5,1.9],[-0.35,0.06,1]],b:["Kotouč Měsíce","Moon disc","Mondscheibe"],h:["Kotouč Měsíce","The Moon disc","Die Mondscheibe"],note:Bn,t:["Číslo XII je kotouč o průměru asi 1,4 m se dvěma terči. Podle Jurendeho ho poháněl hlavní stroj. Jak se pohyb z vodorovného hřídele na kotouč přenášel, výkres neukazuje.","Number XII is a disc about 1.4 m across with two roundels. According to Jurende it was driven by the main movement. The drawing does not show how the horizontal arbor turned the disc.","Nummer XII ist eine Scheibe von etwa 1,4 m Durchmesser mit zwei Kreisflächen. Nach Jurende trieb sie das Hauptwerk an. Wie die waagerechte Welle die Scheibe drehte, zeigt die Zeichnung nicht."]},biti:{room:"alone",view:[[1.6,9.871,-1.2],[1.6,2],[0.5,0.14,1]],b:["Bicí stroj","Striking movement","Schlagwerk"],h:["Bicí stroj","The striking movement","Das Schlagwerk"],note:Bn,t:["Číslo II má dvě kola, páky a táhlo vedoucí vzhůru. Zda odbíjelo hodiny, nebo čtvrti, z výkresu nepoznáme. Kruh nahoře může být zvon i kotouč. Závaží na výkresu chybí.","Number II has two wheels, levers and a rod leading upwards. The drawing does not reveal whether it struck the hours or the quarters. The circle at the top may be a bell or a disc. The weight is missing from the drawing.","Nummer II hat zwei Räder, Hebel und eine nach oben führende Zugstange. Ob es die Stunden oder die Viertel schlug, lässt die Zeichnung nicht erkennen. Der Kreis oben kann eine Glocke oder eine Scheibe sein. Das Gewicht fehlt auf der Zeichnung."]},hraci:{room:"alone",view:[[0.25,7.041,-0.6],[2.2,1.25],[-0.22,0.26,1]],b:["Stroj zvonkohry","Carillon movement","Werk des Glockenspiels"],h:["Stroj zvonkohry","The movement of the carillon","Das Werk des Glockenspiels"],note:Bn,t:["Vlevo je válec s kolíky a zvonky, číslo VI, vpravo jeho vlastní stroj, číslo IIII. Výkres má asi 19 zvonků, Jurende napočítal 11. Skladby neznáme, kolíky jsou proto rozmístěné náhodně.","On the left is the pinned barrel with the bells, number VI, on the right its own movement, number IIII. The drawing has about 19 bells, while Jurende counted 11. The tunes are unknown, so the pins are placed at random.","Links ist die Stiftwalze mit den Glocken, Nummer VI, rechts ihr eigenes Werk, Nummer IIII. Die Zeichnung hat etwa 19 Glocken, Jurende zählte 11. Die Melodien sind unbekannt, die Stifte daher zufällig verteilt."]},pohon:{room:"alone",view:[[0,7.301,-0.62],[4.7,2.1],[0,0.2,1]],b:["Pohon figur","Drive of the figures","Antrieb der Figuren"],h:["Pohon figur","The drive of the figures","Der Antrieb der Figuren"],note:Bn,t:["Dva kolotoče, číslo XI, nosily figury. Podle Jurendeho to byli roku 1813 Tři králové a zvířata a poháněl je stroj zvonkohry. Pohyb na druhou stranu přenášel vodorovný hřídel, číslo III. Figury na řezu nejsou.","Two carousels, number XI, carried figures. According to Jurende these were in 1813 the Three Kings and the animals, driven by the movement of the carillon. A horizontal arbor, number III, took the motion to the other side. The section shows no figures.","Zwei Karusselle, Nummer XI, trugen Figuren. Nach Jurende waren es 1813 die Heiligen Drei Könige und die Tiere, angetrieben vom Werk des Glockenspiels. Eine waagerechte Welle, Nummer III, übertrug die Bewegung auf die andere Seite. Figuren zeigt der Schnitt nicht."]},kolahodin:{room:"alone",view:[[-1.6,5.301,-0.15],[1.5,1.8],[-0.35,0.1,1]],b:["Kola hodin a čtvrtí","Hour and quarter wheels","Räder für Stunden und Viertel"],h:["Kola hodin a čtvrtí","The wheels of the hours and quarters","Die Räder für Stunden und Viertel"],note:Bn,t:["Kola pod číslem IX leží přesně za dvěma malými ciferníky, které Leowille nakreslil na jiném listu. Horní ukazoval čtvrti, dolní hodiny. Poháněl je hlavní stroj.","The wheels under number IX lie exactly behind two small dials that Leowille drew on another sheet. The upper one showed the quarters, the lower one the hours. They were driven by the main movement.","Die Räder unter Nummer IX liegen genau hinter zwei kleinen Zifferblättern, die Leowille auf einem anderen Blatt zeichnete. Das obere zeigte die Viertel, das untere die Stunden. Angetrieben wurden sie vom Hauptwerk."]},kotouctyden:{room:"alone",view:[[1.55,5.721,-0.1],[2.1,1.5],[0.28,0.05,1]],b:["Týdenní kotouč","Weekly disc","Wochenscheibe"],h:["Týdenní kotouč","The weekly disc","Die Wochenscheibe"],note:Bn,t:["Číslo X je kotouč se sedmi poli, každý den ho o jedno posunula páka. Na výkresu jsou v polích vládci dnů se znaky planet, model je nemá.","Number X is a disc with seven fields; every day a lever moved it on by one. On the drawing the fields contain the rulers of the days with the signs of the planets, which the model leaves out.","Nummer X ist eine Scheibe mit sieben Feldern, die ein Hebel täglich um eines weiterschob. Auf der Zeichnung stehen darin die Tagesherrscher mit den Planetenzeichen, im Modell fehlen sie."]},sekundy:{room:"alone",view:[[1.9,3.321,-0.45],[1.3,4.1],[-0.4,0.08,1]],b:["Sekundový stroj","Seconds movement","Sekundenwerk"],h:["Hodiny za sekundovým ciferníkem","The clock behind the seconds dial","Die Uhr hinter dem Sekundenzifferblatt"],note:Bn,t:["Číslo V jsou samostatné hodiny s kyvadlem a závažím. Jurende přitom napsal, že sekundovou ručku pohání hlavní stroj. Buď se mýlil, nebo tyto hodiny někdo přidal později, anebo je navrhl teprve Leowille.","Number V is a separate clock with a pendulum and a weight. Yet Jurende wrote that the main movement drove the seconds hand. Either he was mistaken, or someone added this clock later, or it was Leowille’s own proposal.","Nummer V ist eine eigene Uhr mit Pendel und Gewicht. Jurende schrieb jedoch, das Hauptwerk treibe den Sekundenzeiger. Entweder irrte er, oder jemand fügte diese Uhr später hinzu, oder erst Leowille schlug sie vor."]},deska:{room:"alone",view:[[0,3.471,-0.1],[2,3.1],[0.28,0.08,1]],b:["Kalendářní deska","Calendar plate","Kalenderscheibe"],h:["Kalendářní deska","The calendar plate","Die Kalenderscheibe"],note:Bn,t:["Číslo VIII je otočná deska o průměru asi 1,55 m, model stroje na ní žádné údaje nemá. Tyč nad ní vede k ukazovacímu stroji. Jak jím byla deska poháněná, výkres neukazuje.","Number VIII is a turning plate about 1.55 m across; the model of the movement shows no data on it. The rod above it leads to the indicating work. The drawing does not show how the plate was driven from there.","Nummer VIII ist eine drehbare Scheibe von etwa 1,55 m Durchmesser, im Modell des Werks ohne Angaben. Die Stange darüber führt zum Zeigerwerk. Wie die Scheibe von dort angetrieben wurde, zeigt die Zeichnung nicht."]}},about:["Stroj za lícem je rekonstrukce na základě textových a obrazových pramenů, především řezu, který 28. září 1832 podepsal olomoucký hodinář Ludwig Leowille. Výkres má u částí jen čísla, jejich názvy jsou náš výklad podle polohy a podle Jurendova popisu orloje z roku 1813. Měřítko je odvozené ze šířky výklenku a souhlasí s dochovanými koly. Odhadnuté jsou hloubky a tloušťky, zadní polovina rámů, materiály, barvy i rozmístění kolíků na válci zvonkohry. Proti míře odvozené z řezu stojí stroj v modelu o 22 cm výš, aby osa ukazovacího stroje seděla s osou astrolábu na líci. Otevřené zůstává, zda řez kreslí stroj, jak ho Leowille našel, nebo jak ho chtěl postavit.","The movement behind the front is a reconstruction based on written and pictorial sources, above all the section signed by the Olomouc clockmaker Ludwig Leowille on 28 September 1832. The drawing labels the parts only with numbers; their names are our interpretation from their position and from Jurende’s description of the clock of 1813. The scale is derived from the width of the niche and agrees with the surviving wheels. Depths and thicknesses, the rear half of the frames, materials, colours and the arrangement of the pins on the barrel of the carillon are estimates. In the model the movement stands 22 cm higher than the scale of the section gives, so that the axis of the indicating work meets the axis of the astrolabe on the front. It remains open whether the section shows the movement as Leowille found it or as he wanted to build it.","Das Werk hinter der Schauseite ist eine Rekonstruktion auf der Grundlage schriftlicher und bildlicher Quellen, vor allem des Schnitts, den der Olmützer Uhrmacher Ludwig Leowille am 28. September 1832 unterzeichnete. Die Zeichnung bezeichnet die Teile nur mit Nummern; ihre Namen sind unsere Deutung nach der Lage und nach Jurendes Beschreibung der Uhr von 1813. Der Maßstab ist aus der Breite der Nische abgeleitet und stimmt mit den erhaltenen Rädern überein. Tiefen und Stärken, die hintere Hälfte der Rahmen, Materialien, Farben und die Verteilung der Stifte auf der Walze des Glockenspiels sind geschätzt. Im Modell steht das Werk 22 cm höher, als es der Maßstab des Schnitts ergibt, damit die Achse des Zeigerwerks mit der Achse des Astrolabiums an der Schauseite zusammenfällt. Offen bleibt, ob der Schnitt das Werk zeigt, wie Leowille es vorfand, oder wie er es bauen wollte."],stands:["Ze stroje za lícem se točí jen dochovaná kola ukazovacího stroje, protože jen u nich známe počty zubů: 114, 118, 73, 59 a 30. Sluneční kolo se otočí jednou za den, měsíční 0,9661krát a kolo zvěrokruhu 1,0027krát. Pastorky se šesti a třemi zuby se nedochovaly, jejich počty jsou dopočtené. Měsíční ručka a síť hvězd jdou s nimi, od výpočtu oblohy se proto odchylují až o 17° a 4,5°. Aby se nerozešly natrvalo, posune je model občas o zub. Ostatní kola, bití, zvonkohra, figury i závaží stojí. Výkres u nich zuby neuvádí a neříká, jak rychle se pohybovaly. Chybí i to, co nezakreslil: kyvadlo hlavního stroje, závaží bicího stroje a zvonkohry a záběr, kterým hlavní stroj poháněl ukazovací.","Of the movement behind the front only the surviving wheels of the indicating work turn, because only for them do we know the numbers of teeth: 114, 118, 73, 59 and 30. The Sun wheel turns once a day, the Moon wheel 0.9661 times and the zodiac wheel 1.0027 times. The pinions of six and three have not survived; their numbers are calculated. The Moon hand and the net of stars go with them and so stray from the computed sky by up to 17° and 4.5°. To keep them from drifting apart for good, the model now and then moves them on by a tooth. The other wheels, the striking, the carillon, the figures and the weights stand still. The drawing gives no teeth for them and does not say how fast they moved. What it does not show is missing here too: the pendulum of the main movement, the weights of the striking and the carillon, and the gear through which the main movement drove the indicating work.","Vom Werk hinter der Schauseite drehen sich nur die erhaltenen Räder des Zeigerwerks, denn nur bei ihnen kennen wir die Zähnezahlen: 114, 118, 73, 59 und 30. Das Sonnenrad dreht sich einmal am Tag, das Mondrad 0,9661-mal und das Tierkreisrad 1,0027-mal. Die Triebe mit sechs und drei Zähnen sind nicht erhalten, ihre Zahlen sind berechnet. Der Mondzeiger und das Sternennetz gehen mit ihnen und weichen daher vom berechneten Himmel um bis zu 17° und 4,5° ab. Damit sie nicht auf Dauer auseinanderlaufen, rückt das Modell sie gelegentlich um einen Zahn weiter. Die übrigen Räder, Schlagwerk, Glockenspiel, Figuren und Gewichte stehen still. Die Zeichnung nennt bei ihnen keine Zähne und sagt nicht, wie schnell sie sich bewegten. Auch was sie nicht zeigt, fehlt hier: das Pendel des Hauptwerks, die Gewichte von Schlagwerk und Glockenspiel und der Eingriff, über den das Hauptwerk das Zeigerwerk trieb."],credits:["Stroj podle: L. Leowille, výkres stroje z 28. září 1832, Archiv města Olomouce, M1-1, inv. č. 318; Jurende’s Mährischer Wanderer, 1813; D. Knespl a Šimek, 2019; Vacková, bakalářská práce, Univerzita Palackého, 2023.","The movement after: L. Leowille, drawing of the movement, 28 September 1832, Olomouc City Archives, M1-1, inv. no. 318; Jurende’s Mährischer Wanderer, 1813; D. Knespl and Šimek, 2019; Vacková, bachelor’s thesis, Palacký University, 2023.","Das Werk nach: L. Leowille, Zeichnung des Werks vom 28. September 1832, Stadtarchiv Olmütz, M1-1, Inv.-Nr. 318; Jurende’s Mährischer Wanderer, 1813; D. Knespl und Šimek, 2019; Vacková, Bachelorarbeit, Palacký-Universität, 2023."]};var bd=(e)=>Number(e).toFixed(4);function Kv(e,t,n){return e.onBeforeCompile=(i)=>{if(Object.assign(i.uniforms,t),n)i.uniforms.podle={value:n.light},i.uniforms.stred={value:n.lit};i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSky; ${n?"uniform vec3 podle[16], stred;":"attribute vec3 svetlo; uniform float jas, zpredu;"}`).replace("#include <color_vertex>",`#include <color_vertex>
#ifdef USE_COLOR_ALPHA
vColor.rgb *= vColor.rgb;
#endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(n?"{ vec3 n = normalize(mat3(modelMatrix) * normal), p = (modelMatrix * vec4(position, 1.)).xyz - stred; vSky = max(podle[0] + podle[1] * n.x + podle[2] * n.y + podle[3] * n.z + podle[4] * n.x * n.y + podle[5] * n.y * n.z + podle[6] * n.x * n.z + podle[7] * (n.x * n.x - n.z * n.z) + podle[8] * (3. * n.y * n.y - 1.) + podle[9] * p.x + podle[10] * p.y + podle[11] * p.z + podle[12] * p.x * p.x + podle[13] * p.z * p.z + podle[14] * p.z * n.z + podle[15] * p.x * n.x, vec3(.002)); }":"{ float l = svetlo.x * svetlo.x * jas, r = svetlo.y * 255. / 31.5, b = svetlo.z * 255. / 31.5; vSky = l * vec3(r, (1. - .2126 * r - .0722 * b) / .7152, b) + zpredu * (.35 + .65 * max(normal.z, 0.)); }"));let s=t.prevod.value.image.width;i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform highp sampler3D prevod; varying vec3 vSky;`).replace("#include <lights_fragment_maps>",`#if defined(USE_ENVMAP) && defined(RE_IndirectSpecular)
radiance += getIBLRadiance(geometryViewDir, geometryNormal, material.roughness);
#endif`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= vSky; reflectedLight.indirectSpecular *= mix(.06, 1., clamp(vSky.g * 1.8, 0., 1.));").replace("#include <tonemapping_fragment>",`gl_FragColor.rgb = texture(prevod, clamp((log2(max(gl_FragColor.rgb, 1e-5)) + 8.) / 14., 0., 1.) * ${bd((s-1)/s)} + ${bd(0.5/s)}).rgb;`).replace("#include <colorspace_fragment>","")},e.customProgramCacheKey=()=>n?"toci":"stoji",e}async function Cl(e,t,n,i=()=>!1){let[s,r]=await na(e),o=[],a=ia(s.g,r,o),l={prevod:{value:kl(s.cube,r,a)},jas:{value:s.light},zpredu:{value:0}};a+=3*s.cube**3;let h=(p)=>{let f=i(p);return f===!0?"okoli":f||""},c=new ln,d={},u=new Map,m=[],y=[];s.rows.forEach(([p,f,E,b,T,P,k="",I=1],O)=>{let S=o[O],x={s:S,col:f,other:P||f,two:!!P,name:s.names[p],L:null};if(!T){x.L=new Uint8Array(3*S.v);for(let B=0;B<3;B++,a+=S.v)for(let V=0,N=0;V<S.v;V++)x.L[3*V+B]=N=N+r[a+V]&255}let R=[T,E,b,k,I,h(x.name)].join("|");if(!u.has(R))u.set(R,[]);u.get(R).push(x)});for(let p in s.turn){let f=d[p]=new ln,E=s.turn[p];f.matrixAutoUpdate=!1,f.userData={at:new D(...E.at),axis:new D(...E.axis),lit:new D(...E.lit||E.at),light:Array.from({length:16},(b,T)=>new D(...E.light.slice(3*T,3*T+3)))},c.add(f)}for(let[p,f]of u){let[E,b,T,P,k,I]=p.split("|"),O=f.reduce((ie,Re)=>ie+Re.s.v,0),S=f.reduce((ie,Re)=>ie+Re.s.I.length,0),x=new Float32Array(3*O),R=new Int8Array(4*O),B=new Uint8Array(4*O),V=new Uint8Array(4*O),N=E?null:new Uint8Array(3*O),Y=P?new Float32Array(2*O):null,W=new Uint32Array(S),te=[],A=0,q=0;for(let ie of f){if(x.set(ie.s.P,3*A),R.set(ie.s.N,4*A),N)N.set(ie.L,3*A);if(Y)Y.set(ie.s.U,2*A);for(let[Re,ue]of[[B,ie.col],[V,ie.other]]){let F=[...ue.map((J)=>Math.round(255*Math.sqrt(J))),255];for(let J=0;J<ie.s.v;J++)Re.set(F,4*(A+J))}for(let Re=0;Re<ie.s.I.length;Re++)W[q+Re]=ie.s.I[Re]+A;te.push([q,ie.s.I.length,t(ie.name)]),A+=ie.s.v,q+=ie.s.I.length}let X=new Zt;if(X.setAttribute("position",new st(x,3)),X.setAttribute("normal",new st(R,4,!0)),Y)X.setAttribute("uv",new st(Y,2));else X.setAttribute("color",new st(B,4,!0));if(N)X.setAttribute("svetlo",new st(N,3,!0));X.setIndex(new st(W,1));let re=new xt(X,Kv(new ns({metalness:+T,roughness:+b,side:Pt,vertexColors:!P}),l,E&&d[E].userData));if(re.userData.parts=Yr(te,x,W),re.userData.layer=I,(E?d[E]:c).add(re),P)re.material.color.setRGB(...f[0].col),n(P,Y.some((ie)=>ie>1.02)).then((ie)=>{if(ie)re.material.map=ie,re.userData.gain=+k,re.material.color.setScalar(+k*(re.userData.dim||1)),re.material.needsUpdate=!0});else if(f.some((ie)=>ie.two))m.push([re,new st(V,4,!0),X.attributes.color,+T]);if(P&&f[0].two)y.push([re,f[0].other[1]/f[0].col[1]])}return{root:c,turn:d,colours:(p,f)=>{if(f)for(let[E,b]of y){let T=p?b:1;E.material.color.multiplyScalar(T/(E.userData.dim||1)),E.userData.dim=T}for(let[E,b,T,P]of m)E.geometry.setAttribute("color",p?b:T),E.material.metalness=p?0:P},front:(p)=>{l.zpredu.value=p},mirror:Rl(s.okoli),tri:o.reduce((p,f)=>p+f.I.length/3,0)}}var{states:Os,base:kd,version:Jv,room:$v,pictures:Qv,about:e_,later:t_}=window.LIC,Be=(e)=>document.querySelector(e),xn=(e)=>[...document.querySelectorAll(e)],Rd=(e,t,n)=>Math.min(n,Math.max(t,e)),aa={cs:0,en:1,de:2},Il={cs:"cs-CZ",en:"en-GB",de:"de-DE"},Cd=Math.min(screen.width,screen.height)<700,yt="cs",nt=document.documentElement.dataset.state,Bs=(e)=>yt==="cs"?e.replace(/(^|[\s(„])([kosuvzaiKOSUVZAI]) /g,"$1$2 "):e,Gt=(e)=>Bs(e[aa[yt]]),Vt=(e,...t)=>Gt(Si[e+nt]||Si[e]).replace(/\{(\d)\}/g,(n,i)=>t[i]),Kt={...yl,...Qe?.stops},n_=(e,t=1)=>e.toFixed(t).replace(".",yt==="en"?".":","),Ut=new al({antialias:!0,alpha:!0});Ut.setPixelRatio(Math.min(devicePixelRatio,Cd?1.75:2));Ut.toneMapping=vn;Be("#scena").prepend(Ut.domElement);var dn=new Cs,gt=new Ot(30,1,0.1,260),ft=new hl(gt,Ut.domElement);ft.enableDamping=!0;ft.dampingFactor=0.12;ft.minDistance=0.35;ft.maxDistance=90;ft.minAzimuthAngle=-1.2;ft.maxAzimuthAngle=1.2;ft.minPolarAngle=0.5;ft.maxPolarAngle=2.7;var Id=new Us(Ut);dn.add(new Fr(16777215,Math.PI));var i_=os(Ml[0],1,1),s_=os(Ml[1]+1,1,1)-0.000001,wi=id({lang:()=>yt,id:()=>nt,day:os,date:$r,low:i_,high:s_,now:()=>ud(Date.now()),moved:(e,t)=>{if(Gn=e,Dd(),t)ua(!0)},step:(e)=>Ll(e),keys:Si.hP?[["P",Si.hP,()=>la(Os[(Os.indexOf(nt)+1)%Os.length])]]:[]}),Gn=wi.D,Rt=!0,ni=Ns(nt,Gn),r_=_d({base:kd,version:Jv,pictures:Qv,small:Cd,axes:dd,redraw:()=>Rt=!0,who:fd}),Wt={},Vn=ed({ren:Ut,cam:gt,orb:ft,roots:[],tip:Be("#nazev"),wide:(e)=>vl.has(e.split("|")[0])||!!Qe?.wide.has(e),redraw:()=>Rt=!0,text:(e)=>{let t=Qe&&e.startsWith("stroj/")&&Qe.helpOf(e,nt);if(t)return[...t[0][1+aa[yt]],Gt(t[1])].map(Bs);let n=_l(e.split("|")[0],nt);return n&&[...n[1+aa[yt]],Gt(gl[n[0]])].map(Bs)}});xn(".ikona, #predchozi, #dalsi, #jazyk button").forEach(Vn.button);var a_=new D(0,0,1),oa=new ct;function Pd(){if(!Tt||!Qe.rest)return;let e=ea[Qe.rest],t=(n)=>{let{at:i,axis:s}=Tt.turn[n].userData;return new ct().makeTranslation(i).multiply(oa.makeRotationAxis(s,(s.z<0?-1:1)*Lt(ni.a[n]-e[n],360)*Rn)).multiply(oa.makeTranslation(-i.x,-i.y,-i.z))};for(let n in Tt.turn){let i=Tt.turn[n],s=Qe.carried[n];if(i.matrix.copy(t(n)),s)i.matrix.premultiply(t(s));i.matrixWorldNeedsUpdate=!0}Rt=!0}function Dd(){ni=Ns(nt,Gn);let e=Wt[nt];if(Kt[jt].room)Pd();if(!e)return;for(let t in e.turn){let n=e.turn[t],i=Lt(ni.a[t]-ea[nt][t],360),s=ni.shift?.[t]||0;if(n.userData.w===i&&n.userData.far===s)continue;n.userData.w=i,n.userData.far=s;let{x:r,y:o,z:a,axis:l}=n.userData,h=ea[nt][t]*Rn;n.matrix.makeTranslation(r,o,a).multiply(oa.makeRotationAxis(l||a_,i*Rn)).multiply(oa.makeTranslation(s*Math.cos(h)-r,s*Math.sin(h)-o,-a)),n.matrixWorldNeedsUpdate=!0,Rt=!0}}var sa=0;async function la(e){nt=e,sa++;let t=sa;if(Vn.hide(),Fd(),!Ud(jt))da("celek");if(document.documentElement.dataset.state=e,history.replaceState(null,"",`../${e}/${location.search}${location.hash}`),ni=Ns(e,Gn),Ws(),wi.state(),!Wt[e]){let n=Be("#nacitam");n.hidden=!1,n.textContent=Vt("loading");try{Wt[e]=await r_(e)}catch(i){if(console.error(i),t===sa)n.textContent=Vt("failed");return}if(Wt[e].root.visible=!1,dn.add(Wt[e].root),!dn.environment)dn.environment=Id.fromEquirectangular(Wt[e].mirror).texture;Wt[e].mirror.dispose()}if(t!==sa)return;Be("#nacitam").hidden=!0,ha(),Dl(),Dd(),ua(!0)}var Tt=null,xd=null,Hs=!1;function Dl(){let e=Kt[jt].room,t=e?Tt?.root:Wt[nt]?.root;for(let i in Wt)Wt[i].root.visible=i===nt&&e!=="alone";if(Tt){if(Tt.root.visible=!!e,e)o_(e),Pd()}let n=e==="alone"?Qe.side:{mid:0,turn:1.2,far:90};if(ft.minAzimuthAngle=n.mid-n.turn,ft.maxAzimuthAngle=n.mid+n.turn,ft.maxDistance=n.far,Qe?.colours)Be("#podle").hidden=!e;if(t)Vn.roots([t]),Be("#nacitam").hidden=!!Wt[nt]||e==="alone";if(Rt=!0,e&&!Tt)l_()}function o_(e){if(Qe.shown)Tt.root.traverse((t)=>{let n=t.userData,i=n.layer;if(!i)return;t.visible=Qe.shown(i,e,nt);let s=Qe.unknown(i,nt),r=t.geometry;if(s===!!n.own)return;if(s){let o=r.attributes.color,a=new qe(Qe.pale).toArray().map((l)=>Math.round(255*Math.sqrt(l)));n.own=[o,t.material.metalness,t.material.roughness],r.setAttribute("color",n.pale||=new st(o.array.map((l,h)=>a[h%4]??255),4,!0)),t.material.metalness=0,t.material.roughness=0.85}else r.setAttribute("color",n.own[0]),[,t.material.metalness,t.material.roughness]=n.own,n.own=null})}async function l_(){let e=Be("#nacitam");e.hidden=!1,e.textContent=Vt("loading");try{let t=await(xd||=Cl(`${kd}stroj.bin?v=${$v}`,Qe.who,async()=>null,Qe.around));if(!Tt){if(Tt=t,t.light=Id.fromEquirectangular(t.mirror).texture,t.mirror.dispose(),Qe.at){let n=new D(...Qe.at);t.root.position.copy(n);for(let i in t.turn)t.turn[i].userData.lit.add(n)}if(Hs)t.colours(!0);dn.add(t.root)}Dl()}catch(t){if(console.error(t),xd=null,Kt[jt].room)e.textContent=Vt("failed")}}var zd=new Cs,Ld=new xt(new pi(2,2),new hn({vertexShader:"void main() { gl_Position = vec4(position.xy, .99999, 1.); }",fragmentShader:"void main() { gl_FragColor = vec4(vec3(.93, .92, .89) * .62, .62); }",transparent:!0,premultipliedAlpha:!0,depthWrite:!1,depthFunc:Wi,toneMapped:!1}));Ld.frustumCulled=!1;zd.add(Ld);function h_(){let e=Kt[jt].room,t=Wt[nt];if(!e||!Tt)return Ut.render(dn,gt);let n=dn.environment,i=Tt.root,s=e==="through";if(s)i.visible=!1,Ut.render(dn,gt),Ut.autoClear=!1,Ut.render(zd,gt),Ut.clearDepth(),t.root.visible=!1,i.visible=!0,Tt.front(0.6);if(dn.environment=Tt.light,Ut.render(dn,gt),dn.environment=n,s)Tt.front(0),Ut.autoClear=!0,t.root.visible=!0}var Ud=(e)=>!Kt[e].only||Kt[e].only===nt,ii=[],jt="celek",Yt=null,Gs=-1,ls=!1,ra=!0,ha=()=>{let{mriz:e,sklo:t}=Wt[nt]?.turn||{};if(e)e.visible=!ls;if(t)t.visible=ra;Rt=!0},Nd=(e)=>e.width<800?0:Math.min(Be("#nahore").getBoundingClientRect().right-e.left,0.45*e.width);function ca(e,t){let{view:n,tall:i}=Kt[e],s=Be("#scena").getBoundingClientRect(),r=Math.tan(gt.fov/2*Rn),o=(s.width-Nd(s))/s.height,a=s.width<800,l=a?0.25:0,[h,[c,d],u]=n||pd[e];if(i&&c/o>1.1*d/(1-l))[h,[c,d]]=i;let m=new D(...h),y=new D(...u).normalize();if(e==="malby")m.x=md[Gs<0?0:1],y.x*=-Gs;let _=Math.max(d/(1-l),c/o)/(2*r)*1.05;m.y+=_*r*l;let p=m.clone().addScaledVector(y,_),f=t||matchMedia("(prefers-reduced-motion: reduce)").matches;if(Yt=f?null:{a:gt.position.clone(),b:p,ta:ft.target.clone(),tb:m,u:0},f)gt.position.copy(p),ft.target.copy(m),ft.update();Rt=!0}var Hn=(e,t)=>e[t+nt]||e[t];function zl(){let e=Kt[jt],t=ii.indexOf(jt),n=Be("#zast-akce"),i=Hn(e,"act");Be("#zast-poradi").textContent=Vt("nth",t+1,ii.length),Be("#zast-nazev").textContent=Gt(Hn(e,"h")),Be("#zast-text").textContent=Gt(Hn(e,"t"));let s=Hn(e,"more");if(s){let a=document.createElement("a");a.className="vic",a.href=s.to[aa[yt]],a.textContent=Gt(s.t),Be("#zast-text").append(" ",a)}if(n.hidden=!i,i)n.textContent=Vt(ls?i+"Back":i);for(let a of xn("#zastavky button"))a.setAttribute("aria-pressed",a.dataset.view===jt),a.textContent=Gt(Hn(Kt[a.dataset.view],"b"));Be("#stav").textContent=e.note?Gt(e.note):Vt("note"),Be("#predchozi").disabled=!t,Be("#dalsi").disabled=t===ii.length-1;let r=Be(`#zastavky [data-view=${jt}]`),o=Be("#zastavky");o.scrollTo({left:r.offsetLeft-(o.clientWidth-r.offsetWidth)/2})}var da=(e,t)=>{let n=Kt[e].room==="alone"!==(Kt[jt].room==="alone");if(Vn.hide(),jt=e,Gs=-1,ls)ls=!1,ha();Dl(),ca(e,t||n),zl()},Ll=(e)=>da(ii[Rd(ii.indexOf(jt)+e,0,ii.length-1)]);function Fd(){ii=Object.keys(Kt).filter(Ud),Be("#zastavky").replaceChildren(...ii.map((e)=>{let t=document.createElement("button");return t.dataset.view=e,t.onclick=()=>da(e),t}))}Be("#predchozi").onclick=()=>Ll(-1);Be("#dalsi").onclick=()=>Ll(1);var{go:Ul,play:Nl,speeds:Fl}=wi,Fs=(e)=>()=>{Fl(e),Nl(!0)},Sd=(e)=>{Ul(e),Fl(1),Nl(!0)},c_={aHour:Fs(60),aDay:Fs(1440),aWheels:Fs(8640),aMoon:Fs(86400),aPlanets:Fs(2592000),aStrike:()=>Sd((Math.floor(Gn*24+0.0011111111111111111)+1)/24-0.00003472222222222222),aMidnight:()=>Sd(Math.floor(Gn+0.000046296296296296294)+1-0.00003472222222222222),aMonth:()=>Ul(Gn+30),aWall:()=>{Gs=-Gs,ca("malby")},aGrille:()=>{ls=!ls,Vn.hide(),ha(),zl()}};Be("#zast-akce").onclick=()=>c_[Hn(Kt[jt],"act")]?.();if(!Si.aGlass)Be("#pohled").remove();else Be("#sklo").onclick=(e)=>{ra=!ra,ha(),e.target.textContent=Vt(e.target.dataset.t=ra?"aGlass":"aGlassBack")};if(!Qe?.colours)Be("#podle").remove();else xn("#barvy button").forEach((e,t)=>e.onclick=()=>{Hs=!!t,Tt?.colours(Hs),Rt=!0,Ws()});var wd=0,Pl=([,,e])=>!e||e===nt;function ua(e){let t=performance.now();if(!e&&t-wd<120)return;wd=t;let n=ni.s,i=$r(Gn),s=Math.floor(n.t*3600+0.001),r=(c)=>String(c).padStart(2,"0"),o=(c,d)=>{let u=Be(c);if(u.textContent!==d)u.textContent=d},a=(c)=>i.toLocaleDateString(Il[yt],{...c,timeZone:"UTC"}),l=`${Math.floor(s/3600)}:${r(Math.floor(s/60)%60)}`,h={now:ni,s:n,state:nt,lang:yt,say:Gt,nr:n_,day:a,hm:l};for(let[c,d]of[[Tl,"h"],[El,"r"]])c.filter(Pl).forEach(([,u],m)=>o(`#${d}-${m}`,u(h)))}var Md=(e,t)=>{let n=document.createElement("dt"),i=document.createElement("dd");return n.textContent=Vt(e),i.id=t,[n,i]};for(let e of Os){let t=document.createElement("button");t.dataset.state=t.textContent=e,t.onclick=()=>e!==nt&&la(e),Be("#stavy").append(t)}Be("#stavy").hidden=Os.length<2;function Ws(){document.documentElement.lang=yt,document.title=Vt("name")+" – "+Vt("over"),Be("#jmeno").textContent=Vt("name"),Be("#zverejneni").textContent=Bs(e_[nt][yt])+(Qe?" "+Gt(Hn(Qe,"about")):"");for(let n of xn("[data-t]"))n.textContent=Vt(n.dataset.t);if(Qe&&Hn(Qe,"stands"))Be("[data-t=moves2]").textContent+=" "+Gt(Hn(Qe,"stands"));for(let n of xn("[data-l]"))n.setAttribute("aria-label",Vt(n.dataset.l));if(Qe?.credits)Be("[data-t=author]").textContent+=" "+Gt(Qe.credits);if(Qe?.colours){let n=Qe.colours,i=Be("#legenda");Be("#barvy-nadpis").textContent=Gt(n.h),xn("#barvy button").forEach((s,r)=>{s.textContent=Gt(n.b[r]),s.setAttribute("aria-pressed",!!r===Hs)}),i.hidden=!Hs,i.replaceChildren(...n.list.map(([s,r])=>{let o=document.createElement("li"),a=document.createElement("i");return a.style.background=s,o.append(a,Gt(r)),o}))}Be("#zpet").href="../"+(yt==="cs"?"":yt+"/")+"#v"+nt;for(let n of xn("#jazyk button"))n.setAttribute("aria-pressed",n.lang===yt);for(let n of xn("#stavy button"))n.setAttribute("aria-pressed",n.dataset.state===nt);Be("#hud").replaceChildren(...Tl.filter(Pl).map(([n],i)=>{let s=document.createElement("div");return s.append(...Md(n,"h-"+i)),s})),Be("#cisla").replaceChildren(...El.filter(Pl).flatMap(([n],i)=>Md(n,"r-"+i)));let e=Be("#pozdeji"),t=e.querySelector("img");if(e.hidden=nt!==cd,!e.hidden){if(t.alt=Vt("later"),e.querySelector("figcaption").textContent=Bs(t_[yt]),!t.src)t.src=t.dataset.src}wi.words(),zl(),ua(!0)}var Vs=Be("#panel-btn"),Td=xn("[data-tab]");Vs.onclick=()=>{let e=document.body.classList.toggle("bez-panelu");Vs.setAttribute("aria-expanded",!e)};Be("#lab-zavrit").onclick=()=>{Vs.click(),Vs.focus()};Td.forEach((e)=>e.onclick=()=>{for(let t of Td)t.setAttribute("aria-selected",t===e);for(let t of xn("[data-panel]"))t.hidden=t.dataset.panel!==e.dataset.tab});Be("#vzhled").onclick=()=>{let e=document.documentElement.dataset.vzhled==="tmavy"?"svetly":"tmavy";document.documentElement.dataset.vzhled=e;try{localStorage.vzhled=e}catch{}};Be("#cela").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();Be("#napoveda-btn").onclick=()=>Be("#napoveda").showModal();var Od=()=>{let e=location.hash.slice(1);try{if(!Il[e])e=localStorage.jazyk}catch{}return Il[e]?e:"cs"};xn("#jazyk button").forEach((e)=>e.onclick=()=>{Vn.hide(),yt=e.lang,Ws(),history.replaceState(null,"",yt==="cs"?location.pathname+location.search:"#"+yt);try{localStorage.jazyk=yt}catch{}});addEventListener("hashchange",()=>{Vn.hide(),yt=Od(),Ws()});var Ol=!0;function Bd(){let e=Be("#scena").getBoundingClientRect();if(!e.width||!e.height)return;Ut.setSize(e.width,e.height),gt.aspect=e.width/e.height;let t=Nd(e);if(t)gt.setViewOffset(e.width,e.height,-t/2,0,e.width,e.height);else gt.clearViewOffset();if(gt.updateProjectionMatrix(),Ol)ca(jt,!0);Rt=!0}if(innerWidth<1100)Vs.click();yt=Od();Fd();Ws();new ResizeObserver(Bd).observe(Be("#scena"));Bd();ft.addEventListener("start",()=>{Ol=!1,Yt=null});la(nt);var Ed=performance.now(),d_=new An(new D(-14,0.3,-1),new D(24,26,4)),u_=Qe&&new An(...Qe.side.box.map((e)=>new D(...e))),Ad=new D;Ut.setAnimationLoop((e)=>{let t=Math.min(1,(e-Ed)/1000),n=Kt[jt].room==="alone",i=n?u_:d_,s=n?Qe.side.ground:0.25;if(Ed=e,wi.tick(t),Yt){Ol=!1,Vn.hide(),Yt.u=Math.min(1,Yt.u+t/0.7);let r=Yt.u*Yt.u*(3-2*Yt.u);if(gt.position.lerpVectors(Yt.a,Yt.b,r),ft.target.lerpVectors(Yt.ta,Yt.tb,r),Yt.u===1)Yt=null;Rt=!0}else if(!i.containsPoint(ft.target))Ad.copy(ft.target),i.clampPoint(ft.target,ft.target),gt.position.add(ft.target).sub(Ad),Rt=!0;if(ft.update())Rt=!0;if(gt.position.y<s)gt.position.y=s,Rt=!0;{let r=Rd(gt.position.distanceTo(ft.target)*0.05,0.03,1);if(Math.abs(r-gt.near)>0.1*gt.near)gt.near=r,gt.updateProjectionMatrix(),Rt=!0}if(Rt&&(n?Tt:Wt[nt]))h_(),Rt=!1;if(wi.run)ua()});window.__lic={time:wi,help:Vn,M:Wt,get room(){return Tt},ren:Ut,cam:gt,orb:ft,sc:dn,view:da,look:ca,go:Ul,play:Nl,speeds:Fl,change:la,angles:Ns,get D(){return Gn},get state(){return nt},get now(){return ni},draw:()=>{Rt=!0}};
