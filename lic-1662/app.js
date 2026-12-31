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
var uh="180",Yn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Jn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},fh=0,Ha=1,ph=2;var Ga=1,mh=2,wn=3,$n=0,nn=1,Dt=2,Qn=0,ys=1,Va=2,Wa=3,ja=4,gr=5,Wi=100,gh=101,vh=102,_h=103,yh=104,xh=200,vr=201,bh=202,Sh=203,Mh=204,_r=205,wh=206,Th=207,Eh=208,Ah=209,Rh=210,Ch=211,kh=212,Ph=213,Ih=214,yr=0,xr=1,br=2,xs=3,Sr=4,Mr=5,ji=6,wr=7,Dh=0,zh=1,Lh=2,_n=0,Uh=1,Nh=2,Fh=3,Oh=4,Bh=5,Hh=6,Gh=7;var Xi=301,ci=302,Zi=303,Tr=304,bs=306,qi=1000,Vh=1001,Wh=1002,Ki=1003,jh=1004;var Ss=1005;var Tn=1006,Er=1007;var Yi=1008;var ei=1009,Xh=1010,Zh=1011,Ms=1012,Xa=1013,Ji=1014,En=1015,ws=1016,Za=1017,qa=1018,$i=1020,qh=35902,Kh=35899,Yh=1021,Jh=1022,sn=1023,Ar=1026,Ts=1027,$h=1028,Ka=1029,Qh=1030,Ya=1031;var Ja=1033,Rr=33776,Cr=33777,kr=33778,Pr=33779,$a=35840,Qa=35841,eo=35842,to=35843,no=36196,io=37492,so=37496,ro=37808,ao=37809,oo=37810,lo=37811,ho=37812,co=37813,uo=37814,fo=37815,po=37816,mo=37817,go=37818,vo=37819,_o=37820,yo=37821,xo=36492,bo=36494,So=36495,Mo=36283,wo=36284,To=36285,Eo=36286;var ec=3201;var tc=0,nc=1,di="",Es="srgb",As="srgb-linear",Ao="linear",dt="srgb";var ic=512,sc=513,rc=514,Ro=515,ac=516,oc=517,lc=518,hc=519;var Co="300 es",ko=2000;class Nn{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xl=1234567,vs=Math.PI/180,Hi=180/Math.PI;function Qi(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pt[e&255]+Pt[e>>8&255]+Pt[e>>16&255]+Pt[e>>24&255]+"-"+Pt[t&255]+Pt[t>>8&255]+"-"+Pt[t>>16&15|64]+Pt[t>>24&255]+"-"+Pt[n&63|128]+Pt[n>>8&255]+"-"+Pt[n>>16&255]+Pt[n>>24&255]+Pt[i&255]+Pt[i>>8&255]+Pt[i>>16&255]+Pt[i>>24&255]).toLowerCase()}function Ze(e,t,n){return Math.max(t,Math.min(n,e))}function Po(e,t){return(e%t+t)%t}function Kd(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function Yd(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function _s(e,t,n){return(1-n)*e+n*t}function Jd(e,t,n,i){return _s(e,t,1-Math.exp(-n*i))}function $d(e,t=1){return t-Math.abs(Po(e,t*2)-t)}function Qd(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function eu(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function tu(e,t){return e+Math.floor(Math.random()*(t-e+1))}function nu(e,t){return e+Math.random()*(t-e)}function iu(e){return e*(0.5-Math.random())}function su(e){if(e!==void 0)Xl=e;let t=Xl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ru(e){return e*vs}function au(e){return e*Hi}function ou(e){return(e&e-1)===0&&e!==0}function lu(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function hu(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function cu(e,t,n,i,s){let{cos:r,sin:o}=Math,a=r(n/2),l=o(n/2),h=r((t+i)/2),c=o((t+i)/2),d=r((t-i)/2),u=o((t-i)/2),m=r((i-t)/2),y=o((i-t)/2);switch(s){case"XYX":e.set(a*c,l*d,l*u,a*h);break;case"YZY":e.set(l*u,a*c,l*d,a*h);break;case"ZXZ":e.set(l*d,l*u,a*c,a*h);break;case"XZX":e.set(a*c,l*y,l*m,a*h);break;case"YXY":e.set(l*m,a*c,l*y,a*h);break;case"ZYZ":e.set(l*y,l*m,a*c,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Oi(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error("Invalid component type.")}}function Ot(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error("Invalid component type.")}}var Io={DEG2RAD:vs,RAD2DEG:Hi,generateUUID:Qi,clamp:Ze,euclideanModulo:Po,mapLinear:Kd,inverseLerp:Yd,lerp:_s,damp:Jd,pingpong:$d,smoothstep:Qd,smootherstep:eu,randInt:tu,randFloat:nu,randFloatSpread:iu,seededRandom:su,degToRad:ru,radToDeg:au,isPowerOfTwo:ou,ceilPowerOfTwo:lu,floorPowerOfTwo:hu,setQuaternionFromProperEuler:cu,normalize:Ot,denormalize:Oi};class Ge{constructor(e=0,t=0){Ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class yn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,o){let a=n[i+0],l=n[i+1],h=n[i+2],c=n[i+3],d=s[r+0],u=s[r+1],m=s[r+2],y=s[r+3];if(o===0){e[t+0]=a,e[t+1]=l,e[t+2]=h,e[t+3]=c;return}if(o===1){e[t+0]=d,e[t+1]=u,e[t+2]=m,e[t+3]=y;return}if(c!==y||a!==d||l!==u||h!==m){let _=1-o,p=a*d+l*u+h*m+c*y,f=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){let T=Math.sqrt(E),I=Math.atan2(T,p*f);_=Math.sin(_*I)/T,o=Math.sin(o*I)/T}let x=o*f;if(a=a*_+d*x,l=l*_+u*x,h=h*_+m*x,c=c*_+y*x,_===1-o){let T=1/Math.sqrt(a*a+l*l+h*h+c*c);a*=T,l*=T,h*=T,c*=T}}e[t]=a,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,i,s,r){let o=n[i],a=n[i+1],l=n[i+2],h=n[i+3],c=s[r],d=s[r+1],u=s[r+2],m=s[r+3];return e[t]=o*m+h*c+a*u-l*d,e[t+1]=a*m+h*d+l*c-o*u,e[t+2]=l*m+h*u+o*d-a*c,e[t+3]=h*m-o*c-a*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:o,sin:a}=Math,l=o(n/2),h=o(i/2),c=o(s/2),d=a(n/2),u=a(i/2),m=a(s/2);switch(r){case"XYZ":this._x=d*h*c+l*u*m,this._y=l*u*c-d*h*m,this._z=l*h*m+d*u*c,this._w=l*h*c-d*u*m;break;case"YXZ":this._x=d*h*c+l*u*m,this._y=l*u*c-d*h*m,this._z=l*h*m-d*u*c,this._w=l*h*c+d*u*m;break;case"ZXY":this._x=d*h*c-l*u*m,this._y=l*u*c+d*h*m,this._z=l*h*m+d*u*c,this._w=l*h*c-d*u*m;break;case"ZYX":this._x=d*h*c-l*u*m,this._y=l*u*c+d*h*m,this._z=l*h*m-d*u*c,this._w=l*h*c+d*u*m;break;case"YZX":this._x=d*h*c+l*u*m,this._y=l*u*c+d*h*m,this._z=l*h*m-d*u*c,this._w=l*h*c-d*u*m;break;case"XZY":this._x=d*h*c-l*u*m,this._y=l*u*c-d*h*m,this._z=l*h*m+d*u*c,this._w=l*h*c+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],h=t[6],c=t[10],d=n+o+c;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(h-a)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>o&&n>c){let u=2*Math.sqrt(1+n-o-c);this._w=(h-a)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(o>c){let u=2*Math.sqrt(1+o-n-c);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(a+h)/u}else{let u=2*Math.sqrt(1+c-n-o);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(a+h)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:o,_y:a,_z:l,_w:h}=t;return this._x=n*h+r*o+i*l-s*a,this._y=i*h+r*a+s*o-n*l,this._z=s*h+r*l+n*a-i*o,this._w=r*h-n*o-i*a-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,r=this._w,o=r*e._w+n*e._x+i*e._y+s*e._z;if(o<0)this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o;else this.copy(e);if(o>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let a=1-o*o;if(a<=Number.EPSILON){let u=1-t;return this._w=u*r+t*this._w,this._x=u*n+t*this._x,this._y=u*i+t*this._y,this._z=u*s+t*this._z,this.normalize(),this}let l=Math.sqrt(a),h=Math.atan2(l,o),c=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=r*c+this._w*d,this._x=n*c+this._x*d,this._y=i*c+this._y*d,this._z=s*c+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:o,w:a}=e,l=2*(r*i-o*n),h=2*(o*t-s*i),c=2*(s*n-r*t);return this.x=t+a*l+r*c-o*h,this.y=n+a*h+o*l-s*c,this.z=i+a*c+s*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:o,z:a}=t;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ya.copy(this).projectOnVector(e),this.sub(ya)}reflect(e){return this.sub(ya.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var ya=new D,Zl=new yn;class Ve{constructor(e,t,n,i,s,r,o,a,l){if(Ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,a,l)}set(e,t,n,i,s,r,o,a,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=a,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[3],a=n[6],l=n[1],h=n[4],c=n[7],d=n[2],u=n[5],m=n[8],y=i[0],_=i[3],p=i[6],f=i[1],E=i[4],x=i[7],T=i[2],I=i[5],R=i[8];return s[0]=r*y+o*f+a*T,s[3]=r*_+o*E+a*I,s[6]=r*p+o*x+a*R,s[1]=l*y+h*f+c*T,s[4]=l*_+h*E+c*I,s[7]=l*p+h*x+c*R,s[2]=d*y+u*f+m*T,s[5]=d*_+u*E+m*I,s[8]=d*p+u*x+m*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],h=e[8];return t*r*h-t*o*l-n*s*h+n*o*a+i*s*l-i*r*a}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],h=e[8],c=h*r-o*l,d=o*a-h*s,u=l*s-r*a,m=t*c+n*d+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=c*y,e[1]=(i*l-h*n)*y,e[2]=(o*n-i*r)*y,e[3]=d*y,e[4]=(h*t-i*a)*y,e[5]=(i*s-o*t)*y,e[6]=u*y,e[7]=(n*a-l*t)*y,e[8]=(r*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*r+l*o)+r+e,-i*l,i*a,-i*(-l*r+a*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(xa.makeScale(e,t)),this}rotate(e){return this.premultiply(xa.makeRotation(-e)),this}translate(e,t){return this.premultiply(xa.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var xa=new Ve;function Do(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Gi(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function cc(){let e=Gi("canvas");return e.style.display="block",e}var ql={};function Vi(e){if(e in ql)return;ql[e]=!0,console.warn(e)}function dc(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Kl=new Ve().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Yl=new Ve().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function du(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,o){if(this.enabled===!1||r===o||!r||!o)return s;if(this.spaces[r].transfer==="srgb")s.r=Ln(s.r),s.g=Ln(s.g),s.b=Ln(s.b);if(this.spaces[r].primaries!==this.spaces[o].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ);if(this.spaces[o].transfer==="srgb")s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Vi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Vi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,r)}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:Kl,fromXYZ:Yl,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:Kl,fromXYZ:Yl,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var Ye=du();function Ln(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Bi(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Ei;class zo{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Ei===void 0)Ei=Gi("canvas");Ei.width=e.width,Ei.height=e.height;let i=Ei.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Ei}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Gi("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Ln(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Ln(t[n]/255)*255);else t[n]=Ln(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var uu=0;class Rs{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=Qi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(t instanceof VideoFrame)e.set(t.displayHeight,t.displayWidth,0);else if(t!==null)e.set(t.width,t.height,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)if(i[r].isDataTexture)s.push(ba(i[r].image));else s.push(ba(i[r]))}else s=ba(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function ba(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return zo.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var fu=0,Sa=new D;class Ct extends Nn{constructor(e=Ct.DEFAULT_IMAGE,t=Ct.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,o=1023,a=1009,l=Ct.DEFAULT_ANISOTROPY,h=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=Qi(),this.name="",this.source=new Rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(Sa).x}get height(){return this.source.getSize(Sa).y}get depth(){return this.source.getSize(Sa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=300;Ct.DEFAULT_ANISOTROPY=1;class _t{constructor(e=0,t=0,n=0,i=1){_t.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);if(t<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/t,this.y=e.y/t,this.z=e.z/t;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,o=0.1,a=e.elements,l=a[0],h=a[4],c=a[8],d=a[1],u=a[5],m=a[9],y=a[2],_=a[6],p=a[10];if(Math.abs(h-d)<0.01&&Math.abs(c-y)<0.01&&Math.abs(m-_)<0.01){if(Math.abs(h+d)<0.1&&Math.abs(c+y)<0.1&&Math.abs(m+_)<0.1&&Math.abs(l+u+p-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,x=(u+1)/2,T=(p+1)/2,I=(h+d)/4,R=(c+y)/4,P=(m+_)/4;if(E>x&&E>T)if(E<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(E),i=I/n,s=R/n;else if(x>T)if(x<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(x),n=I/i,s=P/i;else if(T<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(T),n=R/s,i=P/s;return this.set(n,i,s,t),this}let f=Math.sqrt((_-m)*(_-m)+(c-y)*(c-y)+(d-h)*(d-h));if(Math.abs(f)<0.001)f=1;return this.x=(_-m)/f,this.y=(c-y)/f,this.z=(d-h)/f,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Lo extends Nn{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new Ct(i);this.textures=[];let r=n.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(e!==null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Rs(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null)this.depthTexture=e.depthTexture.clone();return this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fn extends Lo{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class Ir extends Ct{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Cs extends Ct{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class An{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fn.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++){if(e.isMesh===!0)e.getVertexPosition(r,fn);else fn.fromBufferAttribute(s,r);fn.applyMatrix4(e.matrixWorld),this.expandByPoint(fn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Js.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Js.copy(n.boundingBox)}Js.applyMatrix4(e.matrixWorld),this.union(Js)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fn),fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fs),$s.subVectors(this.max,fs),Ai.subVectors(e.a,fs),Ri.subVectors(e.b,fs),Ci.subVectors(e.c,fs),Wn.subVectors(Ri,Ai),jn.subVectors(Ci,Ri),ai.subVectors(Ai,Ci);let t=[0,-Wn.z,Wn.y,0,-jn.z,jn.y,0,-ai.z,ai.y,Wn.z,0,-Wn.x,jn.z,0,-jn.x,ai.z,0,-ai.x,-Wn.y,Wn.x,0,-jn.y,jn.x,0,-ai.y,ai.x,0];if(!Ma(t,Ai,Ri,Ci,$s))return!1;if(t=[1,0,0,0,1,0,0,0,1],!Ma(t,Ai,Ri,Ci,$s))return!1;return Qs.crossVectors(Wn,jn),t=[Qs.x,Qs.y,Qs.z],Ma(t,Ai,Ri,Ci,$s)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(fn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var kn=[new D,new D,new D,new D,new D,new D,new D,new D],fn=new D,Js=new An,Ai=new D,Ri=new D,Ci=new D,Wn=new D,jn=new D,ai=new D,fs=new D,$s=new D,Qs=new D,oi=new D;function Ma(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){oi.fromArray(e,r);let a=s.x*Math.abs(oi.x)+s.y*Math.abs(oi.y)+s.z*Math.abs(oi.z),l=t.dot(oi),h=n.dot(oi),c=i.dot(oi);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var pu=new An,ps=new D,wa=new D;class ks{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else pu.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ps.subVectors(e,this.center);let t=ps.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(ps,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else wa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ps.copy(e.center).add(wa)),this.expandByPoint(ps.copy(e.center).sub(wa));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Pn=new D,Ta=new D,er=new D,Xn=new D,Ea=new D,tr=new D,Aa=new D;class es{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pn.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Pn.copy(this.origin).addScaledVector(this.direction,t),Pn.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Ta.copy(e).add(t).multiplyScalar(0.5),er.copy(t).sub(e).normalize(),Xn.copy(this.origin).sub(Ta);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(er),o=Xn.dot(this.direction),a=-Xn.dot(er),l=Xn.lengthSq(),h=Math.abs(1-r*r),c,d,u,m;if(h>0)if(c=r*a-o,d=r*o-a,m=s*h,c>=0)if(d>=-m)if(d<=m){let y=1/h;c*=y,d*=y,u=c*(c+r*d+2*o)+d*(r*c+d+2*a)+l}else d=s,c=Math.max(0,-(r*d+o)),u=-c*c+d*(d+2*a)+l;else d=-s,c=Math.max(0,-(r*d+o)),u=-c*c+d*(d+2*a)+l;else if(d<=-m)c=Math.max(0,-(-r*s+o)),d=c>0?-s:Math.min(Math.max(-s,-a),s),u=-c*c+d*(d+2*a)+l;else if(d<=m)c=0,d=Math.min(Math.max(-s,-a),s),u=d*(d+2*a)+l;else c=Math.max(0,-(r*s+o)),d=c>0?s:Math.min(Math.max(-s,-a),s),u=-c*c+d*(d+2*a)+l;else d=r>0?-s:s,c=Math.max(0,-(r*d+o)),u=-c*c+d*(d+2*a)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,c);if(i)i.copy(Ta).addScaledVector(er,d);return u}intersectSphere(e,t){Pn.subVectors(e.center,this.origin);let n=Pn.dot(this.direction),i=Pn.dot(Pn)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,a=n+r;if(a<0)return null;if(o<0)return this.at(a,t);return this.at(o,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,o,a,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,d=this.origin;if(l>=0)n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l;else n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l;if(h>=0)s=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h;else s=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(c>=0)o=(e.min.z-d.z)*c,a=(e.max.z-d.z)*c;else o=(e.max.z-d.z)*c,a=(e.min.z-d.z)*c;if(n>a||o>i)return null;if(o>n||n!==n)n=o;if(a<i||i!==i)i=a;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Pn)!==null}intersectTriangle(e,t,n,i,s){Ea.subVectors(t,e),tr.subVectors(n,e),Aa.crossVectors(Ea,tr);let r=this.direction.dot(Aa),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Xn.subVectors(this.origin,e);let a=o*this.direction.dot(tr.crossVectors(Xn,tr));if(a<0)return null;let l=o*this.direction.dot(Ea.cross(Xn));if(l<0)return null;if(a+l>r)return null;let h=-o*Xn.dot(Aa);if(h<0)return null;return this.at(h/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ct{constructor(e,t,n,i,s,r,o,a,l,h,c,d,u,m,y,_){if(ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,a,l,h,c,d,u,m,y,_)}set(e,t,n,i,s,r,o,a,l,h,c,d,u,m,y,_){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=o,p[13]=a,p[2]=l,p[6]=h,p[10]=c,p[14]=d,p[3]=u,p[7]=m,p[11]=y,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ct().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ki.setFromMatrixColumn(e,0).length(),s=1/ki.setFromMatrixColumn(e,1).length(),r=1/ki.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),l=Math.sin(i),h=Math.cos(s),c=Math.sin(s);if(e.order==="XYZ"){let d=r*h,u=r*c,m=o*h,y=o*c;t[0]=a*h,t[4]=-a*c,t[8]=l,t[1]=u+m*l,t[5]=d-y*l,t[9]=-o*a,t[2]=y-d*l,t[6]=m+u*l,t[10]=r*a}else if(e.order==="YXZ"){let d=a*h,u=a*c,m=l*h,y=l*c;t[0]=d+y*o,t[4]=m*o-u,t[8]=r*l,t[1]=r*c,t[5]=r*h,t[9]=-o,t[2]=u*o-m,t[6]=y+d*o,t[10]=r*a}else if(e.order==="ZXY"){let d=a*h,u=a*c,m=l*h,y=l*c;t[0]=d-y*o,t[4]=-r*c,t[8]=m+u*o,t[1]=u+m*o,t[5]=r*h,t[9]=y-d*o,t[2]=-r*l,t[6]=o,t[10]=r*a}else if(e.order==="ZYX"){let d=r*h,u=r*c,m=o*h,y=o*c;t[0]=a*h,t[4]=m*l-u,t[8]=d*l+y,t[1]=a*c,t[5]=y*l+d,t[9]=u*l-m,t[2]=-l,t[6]=o*a,t[10]=r*a}else if(e.order==="YZX"){let d=r*a,u=r*l,m=o*a,y=o*l;t[0]=a*h,t[4]=y-d*c,t[8]=m*c+u,t[1]=c,t[5]=r*h,t[9]=-o*h,t[2]=-l*h,t[6]=u*c+m,t[10]=d-y*c}else if(e.order==="XZY"){let d=r*a,u=r*l,m=o*a,y=o*l;t[0]=a*h,t[4]=-c,t[8]=l*h,t[1]=d*c+y,t[5]=r*h,t[9]=u*c-m,t[2]=m*c-u,t[6]=o*h,t[10]=y*c+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mu,e,gu)}lookAt(e,t,n){let i=this.elements;if(en.subVectors(e,t),en.lengthSq()===0)en.z=1;if(en.normalize(),Zn.crossVectors(n,en),Zn.lengthSq()===0){if(Math.abs(n.z)===1)en.x+=0.0001;else en.z+=0.0001;en.normalize(),Zn.crossVectors(n,en)}return Zn.normalize(),nr.crossVectors(en,Zn),i[0]=Zn.x,i[4]=nr.x,i[8]=en.x,i[1]=Zn.y,i[5]=nr.y,i[9]=en.y,i[2]=Zn.z,i[6]=nr.z,i[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[4],a=n[8],l=n[12],h=n[1],c=n[5],d=n[9],u=n[13],m=n[2],y=n[6],_=n[10],p=n[14],f=n[3],E=n[7],x=n[11],T=n[15],I=i[0],R=i[4],P=i[8],O=i[12],S=i[1],b=i[5],C=i[9],B=i[13],V=i[2],N=i[6],K=i[10],W=i[14],te=i[3],A=i[7],q=i[11],X=i[15];return s[0]=r*I+o*S+a*V+l*te,s[4]=r*R+o*b+a*N+l*A,s[8]=r*P+o*C+a*K+l*q,s[12]=r*O+o*B+a*W+l*X,s[1]=h*I+c*S+d*V+u*te,s[5]=h*R+c*b+d*N+u*A,s[9]=h*P+c*C+d*K+u*q,s[13]=h*O+c*B+d*W+u*X,s[2]=m*I+y*S+_*V+p*te,s[6]=m*R+y*b+_*N+p*A,s[10]=m*P+y*C+_*K+p*q,s[14]=m*O+y*B+_*W+p*X,s[3]=f*I+E*S+x*V+T*te,s[7]=f*R+E*b+x*N+T*A,s[11]=f*P+E*C+x*K+T*q,s[15]=f*O+E*B+x*W+T*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],a=e[9],l=e[13],h=e[2],c=e[6],d=e[10],u=e[14],m=e[3],y=e[7],_=e[11],p=e[15];return m*(+s*a*c-i*l*c-s*o*d+n*l*d+i*o*u-n*a*u)+y*(+t*a*u-t*l*d+s*r*d-i*r*u+i*l*h-s*a*h)+_*(+t*l*c-t*o*u-s*r*c+n*r*u+s*o*h-n*l*h)+p*(-i*o*h-t*a*c+t*o*d+i*r*c-n*r*d+n*a*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],h=e[8],c=e[9],d=e[10],u=e[11],m=e[12],y=e[13],_=e[14],p=e[15],f=c*_*l-y*d*l+y*a*u-o*_*u-c*a*p+o*d*p,E=m*d*l-h*_*l-m*a*u+r*_*u+h*a*p-r*d*p,x=h*y*l-m*c*l+m*o*u-r*y*u-h*o*p+r*c*p,T=m*c*a-h*y*a-m*o*d+r*y*d+h*o*_-r*c*_,I=t*f+n*E+i*x+s*T;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/I;return e[0]=f*R,e[1]=(y*d*s-c*_*s-y*i*u+n*_*u+c*i*p-n*d*p)*R,e[2]=(o*_*s-y*a*s+y*i*l-n*_*l-o*i*p+n*a*p)*R,e[3]=(c*a*s-o*d*s-c*i*l+n*d*l+o*i*u-n*a*u)*R,e[4]=E*R,e[5]=(h*_*s-m*d*s+m*i*u-t*_*u-h*i*p+t*d*p)*R,e[6]=(m*a*s-r*_*s-m*i*l+t*_*l+r*i*p-t*a*p)*R,e[7]=(r*d*s-h*a*s+h*i*l-t*d*l-r*i*u+t*a*u)*R,e[8]=x*R,e[9]=(m*c*s-h*y*s-m*n*u+t*y*u+h*n*p-t*c*p)*R,e[10]=(r*y*s-m*o*s+m*n*l-t*y*l-r*n*p+t*o*p)*R,e[11]=(h*o*s-r*c*s-h*n*l+t*c*l+r*n*u-t*o*u)*R,e[12]=T*R,e[13]=(h*y*i-m*c*i+m*n*d-t*y*d-h*n*_+t*c*_)*R,e[14]=(m*o*i-r*y*i-m*n*a+t*y*a+r*n*_-t*o*_)*R,e[15]=(r*c*i-h*o*i+h*n*a-t*c*a-r*n*d+t*o*d)*R,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:o,z:a}=e,l=s*r,h=s*o;return this.set(l*r+n,l*o-i*a,l*a+i*o,0,l*o+i*a,h*o+n,h*a-i*r,0,l*a-i*o,h*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:o,_w:a}=t,l=s+s,h=r+r,c=o+o,d=s*l,u=s*h,m=s*c,y=r*h,_=r*c,p=o*c,f=a*l,E=a*h,x=a*c,{x:T,y:I,z:R}=n;return i[0]=(1-(y+p))*T,i[1]=(u+x)*T,i[2]=(m-E)*T,i[3]=0,i[4]=(u-x)*I,i[5]=(1-(d+p))*I,i[6]=(_+f)*I,i[7]=0,i[8]=(m+E)*R,i[9]=(_-f)*R,i[10]=(1-(d+y))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=ki.set(i[0],i[1],i[2]).length(),r=ki.set(i[4],i[5],i[6]).length(),o=ki.set(i[8],i[9],i[10]).length();if(this.determinant()<0)s=-s;e.x=i[12],e.y=i[13],e.z=i[14],pn.copy(this);let l=1/s,h=1/r,c=1/o;return pn.elements[0]*=l,pn.elements[1]*=l,pn.elements[2]*=l,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=c,pn.elements[9]*=c,pn.elements[10]*=c,t.setFromRotationMatrix(pn),n.x=s,n.y=r,n.z=o,this}makePerspective(e,t,n,i,s,r,o=2000,a=!1){let l=this.elements,h=2*s/(t-e),c=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),m,y;if(a)m=s/(r-s),y=r*s/(r-s);else if(o===2000)m=-(r+s)/(r-s),y=-2*r*s/(r-s);else if(o===2001)m=-r/(r-s),y=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,o=2000,a=!1){let l=this.elements,h=2/(t-e),c=2/(n-i),d=-(t+e)/(t-e),u=-(n+i)/(n-i),m,y;if(a)m=1/(r-s),y=r/(r-s);else if(o===2000)m=-2/(r-s),y=-(r+s)/(r-s);else if(o===2001)m=-1/(r-s),y=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=c,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var ki=new D,pn=new ct,mu=new D(0,0,0),gu=new D(1,1,1),Zn=new D,nr=new D,en=new D,Jl=new ct,$l=new yn;class vn{constructor(e=0,t=0,n=0,i=vn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],h=i[9],c=i[2],d=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<0.9999999)this._y=Math.atan2(o,u),this._z=Math.atan2(a,l);else this._y=Math.atan2(-c,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-c,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(a,s);break;case"ZYX":if(this._y=Math.asin(-Ze(c,-1,1)),Math.abs(c)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(a,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(Ze(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-h,l),this._y=Math.atan2(-c,s);else this._x=0,this._y=Math.atan2(o,u);break;case"XZY":if(this._z=Math.asin(-Ze(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(o,s);else this._x=Math.atan2(-h,u),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Jl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $l.setFromEuler(this),this.setFromQuaternion($l,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vn.DEFAULT_ORDER="XYZ";class Ps{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var vu=0,Ql=new D,Pi=new yn,In=new ct,ir=new D,ms=new D,_u=new D,yu=new yn,eh=new D(1,0,0),th=new D(0,1,0),nh=new D(0,0,1),ih={type:"added"},xu={type:"removed"},Ii={type:"childadded",child:null},Ra={type:"childremoved",child:null};class Ht extends Nn{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ht.DEFAULT_UP.clone();let e=new D,t=new vn,n=new yn,i=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ct},normalMatrix:{value:new Ve}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=Ht.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pi.setFromAxisAngle(e,t),this.quaternion.multiply(Pi),this}rotateOnWorldAxis(e,t){return Pi.setFromAxisAngle(e,t),this.quaternion.premultiply(Pi),this}rotateX(e){return this.rotateOnAxis(eh,e)}rotateY(e){return this.rotateOnAxis(th,e)}rotateZ(e){return this.rotateOnAxis(nh,e)}translateOnAxis(e,t){return Ql.copy(e).applyQuaternion(this.quaternion),this.position.add(Ql.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(eh,e)}translateY(e){return this.translateOnAxis(th,e)}translateZ(e){return this.translateOnAxis(nh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)ir.copy(e);else ir.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)In.lookAt(ms,ir,this.up);else In.lookAt(ir,ms,this.up);if(this.quaternion.setFromRotationMatrix(In),i)In.extractRotation(i.matrixWorld),Pi.setFromRotationMatrix(In),this.quaternion.premultiply(Pi.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ih),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(xu),Ra.child=e,this.dispatchEvent(Ra),Ra.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),In.multiply(e.parent.matrixWorld);return e.applyMatrix4(In),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ih),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,e,_u),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,yu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null)n.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(t===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,this.name!=="")i.name=this.name;if(this.castShadow===!0)i.castShadow=!0;if(this.receiveShadow===!0)i.receiveShadow=!0;if(this.visible===!1)i.visible=!1;if(this.frustumCulled===!1)i.frustumCulled=!1;if(this.renderOrder!==0)i.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1)i.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((o)=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((o)=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(o,a){if(o[a.uuid]===void 0)o[a.uuid]=a.toJSON(e);return a.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,h=a.length;l<h;l++){let c=a[l];s(e.shapes,c)}else s(e.shapes,a)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(e.materials,this.material[a]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(e.animations,a))}}if(t){let o=r(e.geometries),a=r(e.materials),l=r(e.textures),h=r(e.images),c=r(e.shapes),d=r(e.skeletons),u=r(e.animations),m=r(e.nodes);if(o.length>0)n.geometries=o;if(a.length>0)n.materials=a;if(l.length>0)n.textures=l;if(h.length>0)n.images=h;if(c.length>0)n.shapes=c;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(m.length>0)n.nodes=m}return n.object=i,n;function r(o){let a=[];for(let l in o){let h=o[l];delete h.metadata,a.push(h)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}}Ht.DEFAULT_UP=new D(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mn=new D,Dn=new D,Ca=new D,zn=new D,Di=new D,zi=new D,sh=new D,ka=new D,Pa=new D,Ia=new D,Da=new _t,za=new _t,La=new _t;class ln{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),mn.subVectors(e,t),i.cross(mn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){mn.subVectors(i,t),Dn.subVectors(n,t),Ca.subVectors(e,t);let r=mn.dot(mn),o=mn.dot(Dn),a=mn.dot(Ca),l=Dn.dot(Dn),h=Dn.dot(Ca),c=r*l-o*o;if(c===0)return s.set(0,0,0),null;let d=1/c,u=(l*a-o*h)*d,m=(r*h-o*a)*d;return s.set(1-u-m,m,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,zn)===null)return!1;return zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,i,s,r,o,a){if(this.getBarycoord(e,t,n,i,zn)===null){if(a.x=0,a.y=0,"z"in a)a.z=0;if("w"in a)a.w=0;return null}return a.setScalar(0),a.addScaledVector(s,zn.x),a.addScaledVector(r,zn.y),a.addScaledVector(o,zn.z),a}static getInterpolatedAttribute(e,t,n,i,s,r){return Da.setScalar(0),za.setScalar(0),La.setScalar(0),Da.fromBufferAttribute(e,t),za.fromBufferAttribute(e,n),La.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Da,s.x),r.addScaledVector(za,s.y),r.addScaledVector(La,s.z),r}static isFrontFacing(e,t,n,i){return mn.subVectors(n,t),Dn.subVectors(e,t),mn.cross(Dn).dot(i)<0?!0:!1}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),mn.cross(Dn).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return ln.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ln.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return ln.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return ln.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ln.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,o;Di.subVectors(i,n),zi.subVectors(s,n),ka.subVectors(e,n);let a=Di.dot(ka),l=zi.dot(ka);if(a<=0&&l<=0)return t.copy(n);Pa.subVectors(e,i);let h=Di.dot(Pa),c=zi.dot(Pa);if(h>=0&&c<=h)return t.copy(i);let d=a*c-h*l;if(d<=0&&a>=0&&h<=0)return r=a/(a-h),t.copy(n).addScaledVector(Di,r);Ia.subVectors(e,s);let u=Di.dot(Ia),m=zi.dot(Ia);if(m>=0&&u<=m)return t.copy(s);let y=u*l-a*m;if(y<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(zi,o);let _=h*m-u*c;if(_<=0&&c-h>=0&&u-m>=0)return sh.subVectors(s,i),o=(c-h)/(c-h+(u-m)),t.copy(i).addScaledVector(sh,o);let p=1/(_+y+d);return r=y*p,o=d*p,t.copy(n).addScaledVector(Di,r).addScaledVector(zi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}var uc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},sr={h:0,s:0,l:0};function Ua(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class qe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ye.workingColorSpace){if(e=Po(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Ua(r,s,e+0.3333333333333333),this.g=Ua(r,s,e),this.b=Ua(r,s,e-0.3333333333333333)}return Ye.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=uc[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else console.warn("THREE.Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ln(e.r),this.g=Ln(e.g),this.b=Ln(e.b),this}copyLinearToSRGB(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return Ye.workingToColorSpace(It.copy(this),e),Math.round(Ze(It.r*255,0,255))*65536+Math.round(Ze(It.g*255,0,255))*256+Math.round(Ze(It.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.workingToColorSpace(It.copy(this),t);let{r:n,g:i,b:s}=It,r=Math.max(n,i,s),o=Math.min(n,i,s),a,l,h=(o+r)/2;if(o===r)a=0,l=0;else{let c=r-o;switch(l=h<=0.5?c/(r+o):c/(2-r-o),r){case n:a=(i-s)/c+(i<s?6:0);break;case i:a=(s-n)/c+2;break;case s:a=(n-i)/c+4;break}a/=6}return e.h=a,e.s=l,e.l=h,e}getRGB(e,t=Ye.workingColorSpace){return Ye.workingToColorSpace(It.copy(this),t),e.r=It.r,e.g=It.g,e.b=It.b,e}getStyle(e="srgb"){Ye.workingToColorSpace(It.copy(this),e);let{r:t,g:n,b:i}=It;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(qn),this.setHSL(qn.h+e,qn.s+t,qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qn),e.getHSL(sr);let n=_s(qn.h,sr.h,t),i=_s(qn.s,sr.s,t),s=_s(qn.l,sr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var It=new qe;qe.NAMES=uc;var bu=0;class ui extends Nn{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!=="")n.name=this.name;if(this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)n.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.shadowSide!==null)n.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)n.blending=this.blending;if(this.side!==0)n.side=this.side;if(this.vertexColors===!0)n.vertexColors=!0;if(this.opacity<1)n.opacity=this.opacity;if(this.transparent===!0)n.transparent=!0;if(this.blendSrc!==204)n.blendSrc=this.blendSrc;if(this.blendDst!==205)n.blendDst=this.blendDst;if(this.blendEquation!==100)n.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)n.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)n.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)n.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)n.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)n.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)n.depthFunc=this.depthFunc;if(this.depthTest===!1)n.depthTest=this.depthTest;if(this.depthWrite===!1)n.depthWrite=this.depthWrite;if(this.colorWrite===!1)n.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)n.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)n.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)n.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)n.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)n.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)n.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)n.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)n.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)n.rotation=this.rotation;if(this.polygonOffset===!0)n.polygonOffset=!0;if(this.polygonOffsetFactor!==0)n.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)n.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)n.linewidth=this.linewidth;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.dithering===!0)n.dithering=!0;if(this.alphaTest>0)n.alphaTest=this.alphaTest;if(this.alphaHash===!0)n.alphaHash=!0;if(this.alphaToCoverage===!0)n.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)n.premultipliedAlpha=!0;if(this.forceSinglePass===!0)n.forceSinglePass=!0;if(this.wireframe===!0)n.wireframe=!0;if(this.wireframeLinewidth>1)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)n.flatShading=!0;if(this.visible===!1)n.visible=!1;if(this.toneMapped===!1)n.toneMapped=!1;if(this.fog===!1)n.fog=!1;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}class ts extends ui{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var xt=new D,rr=new Ge,Su=0;class st{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Su++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)rr.fromBufferAttribute(this,t),rr.applyMatrix3(e),this.setXY(t,rr.x,rr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=Oi(n,this.array);return n}setComponent(e,t,n){if(this.normalized)n=Ot(n,this.array);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=Oi(t,this.array);return t}setX(e,t){if(this.normalized)t=Ot(t,this.array);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=Oi(t,this.array);return t}setY(e,t){if(this.normalized)t=Ot(t,this.array);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=Oi(t,this.array);return t}setZ(e,t){if(this.normalized)t=Ot(t,this.array);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=Oi(t,this.array);return t}setW(e,t){if(this.normalized)t=Ot(t,this.array);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=Ot(t,this.array),n=Ot(n,this.array);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=Ot(t,this.array),n=Ot(n,this.array),i=Ot(i,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=Ot(t,this.array),n=Ot(n,this.array),i=Ot(i,this.array),s=Ot(s,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")e.name=this.name;if(this.usage!==35044)e.usage=this.usage;return e}}class Dr extends st{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class zr extends st{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Un extends st{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Mu=0,on=new ct,Na=new Ht,Li=new D,tn=new An,gs=new An,Et=new D;class qt extends Nn{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((Do(e))?zr:Dr)(e,1);else this.index=e;return this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Ve().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(e){return on.makeRotationFromQuaternion(e),this.applyMatrix4(on),this}rotateX(e){return on.makeRotationX(e),this.applyMatrix4(on),this}rotateY(e){return on.makeRotationY(e),this.applyMatrix4(on),this}rotateZ(e){return on.makeRotationZ(e),this.applyMatrix4(on),this}translate(e,t,n){return on.makeTranslation(e,t,n),this.applyMatrix4(on),this}scale(e,t,n){return on.makeScale(e,t,n),this.applyMatrix4(on),this}lookAt(e){return Na.lookAt(e),Na.updateMatrix(),this.applyMatrix4(Na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Un(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new An;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(tn.setFromBufferAttribute(s),this.morphTargetsRelative)Et.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Et);else this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new ks;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];if(gs.setFromBufferAttribute(o),this.morphTargetsRelative)Et.addVectors(tn.min,gs.min),tn.expandByPoint(Et),Et.addVectors(tn.max,gs.max),tn.expandByPoint(Et);else tn.expandByPoint(gs.min),tn.expandByPoint(gs.max)}tn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Et.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Et));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],a=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++){if(Et.fromBufferAttribute(o,l),a)Li.fromBufferAttribute(e,l),Et.add(Li);i=Math.max(i,n.distanceToSquared(Et))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new st(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),o=[],a=[];for(let P=0;P<n.count;P++)o[P]=new D,a[P]=new D;let l=new D,h=new D,c=new D,d=new Ge,u=new Ge,m=new Ge,y=new D,_=new D;function p(P,O,S){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,O),c.fromBufferAttribute(n,S),d.fromBufferAttribute(s,P),u.fromBufferAttribute(s,O),m.fromBufferAttribute(s,S),h.sub(l),c.sub(l),u.sub(d),m.sub(d);let b=1/(u.x*m.y-m.x*u.y);if(!isFinite(b))return;y.copy(h).multiplyScalar(m.y).addScaledVector(c,-u.y).multiplyScalar(b),_.copy(c).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(b),o[P].add(y),o[O].add(y),o[S].add(y),a[P].add(_),a[O].add(_),a[S].add(_)}let f=this.groups;if(f.length===0)f=[{start:0,count:e.count}];for(let P=0,O=f.length;P<O;++P){let S=f[P],{start:b,count:C}=S;for(let B=b,V=b+C;B<V;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let E=new D,x=new D,T=new D,I=new D;function R(P){T.fromBufferAttribute(i,P),I.copy(T);let O=o[P];E.copy(O),E.sub(T.multiplyScalar(T.dot(O))).normalize(),x.crossVectors(I,O);let b=x.dot(a[P])<0?-1:1;r.setXYZW(P,E.x,E.y,E.z,b)}for(let P=0,O=f.length;P<O;++P){let S=f[P],{start:b,count:C}=S;for(let B=b,V=b+C;B<V;B+=3)R(e.getX(B+0)),R(e.getX(B+1)),R(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new st(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new D,s=new D,r=new D,o=new D,a=new D,l=new D,h=new D,c=new D;if(e)for(let d=0,u=e.count;d<u;d+=3){let m=e.getX(d+0),y=e.getX(d+1),_=e.getX(d+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,_),h.subVectors(r,s),c.subVectors(i,s),h.cross(c),o.fromBufferAttribute(n,m),a.fromBufferAttribute(n,y),l.fromBufferAttribute(n,_),o.add(h),a.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,s),c.subVectors(i,s),h.cross(c),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(o,a){let{array:l,itemSize:h,normalized:c}=o,d=new l.constructor(a.length*h),u=0,m=0;for(let y=0,_=a.length;y<_;y++){if(o.isInterleavedBufferAttribute)u=a[y]*o.data.stride+o.offset;else u=a[y]*h;for(let p=0;p<h;p++)d[m++]=l[u++]}return new st(d,h,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new qt,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=e(a,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let h=0,c=l.length;h<c;h++){let d=l[h],u=e(d,n);a.push(u)}t.morphAttributes[o]=a}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!=="")e.name=this.name;if(Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0){let a=this.parameters;for(let l in a)if(a[l]!==void 0)e[l]=a[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let a in n){let l=n[a];e.data.attributes[a]=l.toJSON(e.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],h=[];for(let c=0,d=l.length;c<d;c++){let u=l[c];h.push(u.toJSON(e.data))}if(h.length>0)i[a]=h,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)e.data.boundingSphere=o.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],c=s[l];for(let d=0,u=c.length;d<u;d++)h.push(c[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,h=r.length;l<h;l++){let c=r[l];this.addGroup(c.start,c.count,c.materialIndex)}let o=e.boundingBox;if(o!==null)this.boundingBox=o.clone();let a=e.boundingSphere;if(a!==null)this.boundingSphere=a.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var rh=new ct,li=new es,ar=new ks,ah=new D,or=new D,lr=new D,hr=new D,Fa=new D,cr=new D,oh=new D,dr=new D;class bt extends Ht{constructor(e=new qt,t=new ts){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){cr.set(0,0,0);for(let a=0,l=s.length;a<l;a++){let h=o[a],c=s[a];if(h===0)continue;if(Fa.fromBufferAttribute(c,e),r)cr.addScaledVector(Fa,h);else cr.addScaledVector(Fa.sub(t),h)}t.add(cr)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(ar.copy(n.boundingSphere),ar.applyMatrix4(s),li.copy(e.ray).recast(e.near),ar.containsPoint(li.origin)===!1){if(li.intersectSphere(ar,ah)===null)return;if(li.origin.distanceToSquared(ah)>(e.far-e.near)**2)return}if(rh.copy(s).invert(),li.copy(e.ray).applyMatrix4(rh),n.boundingBox!==null){if(li.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,li)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,c=s.attributes.normal,{groups:d,drawRange:u}=s;if(o!==null)if(Array.isArray(r))for(let m=0,y=d.length;m<y;m++){let _=d[m],p=r[_.materialIndex],f=Math.max(_.start,u.start),E=Math.min(o.count,Math.min(_.start+_.count,u.start+u.count));for(let x=f,T=E;x<T;x+=3){let I=o.getX(x),R=o.getX(x+1),P=o.getX(x+2);if(i=ur(this,p,e,n,l,h,c,I,R,P),i)i.faceIndex=Math.floor(x/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let m=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);for(let _=m,p=y;_<p;_+=3){let f=o.getX(_),E=o.getX(_+1),x=o.getX(_+2);if(i=ur(this,r,e,n,l,h,c,f,E,x),i)i.faceIndex=Math.floor(_/3),t.push(i)}}else if(a!==void 0)if(Array.isArray(r))for(let m=0,y=d.length;m<y;m++){let _=d[m],p=r[_.materialIndex],f=Math.max(_.start,u.start),E=Math.min(a.count,Math.min(_.start+_.count,u.start+u.count));for(let x=f,T=E;x<T;x+=3){let I=x,R=x+1,P=x+2;if(i=ur(this,p,e,n,l,h,c,I,R,P),i)i.faceIndex=Math.floor(x/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let m=Math.max(0,u.start),y=Math.min(a.count,u.start+u.count);for(let _=m,p=y;_<p;_+=3){let f=_,E=_+1,x=_+2;if(i=ur(this,r,e,n,l,h,c,f,E,x),i)i.faceIndex=Math.floor(_/3),t.push(i)}}}}function wu(e,t,n,i,s,r,o,a){let l;if(t.side===1)l=i.intersectTriangle(o,r,s,!0,a);else l=i.intersectTriangle(s,r,o,t.side===0,a);if(l===null)return null;dr.copy(a),dr.applyMatrix4(e.matrixWorld);let h=n.ray.origin.distanceTo(dr);if(h<n.near||h>n.far)return null;return{distance:h,point:dr.clone(),object:e}}function ur(e,t,n,i,s,r,o,a,l,h){e.getVertexPosition(a,or),e.getVertexPosition(l,lr),e.getVertexPosition(h,hr);let c=wu(e,t,n,i,or,lr,hr,oh);if(c){let d=new D;if(ln.getBarycoord(oh,or,lr,hr,d),s)c.uv=ln.getInterpolatedAttribute(s,a,l,h,d,new Ge);if(r)c.uv1=ln.getInterpolatedAttribute(r,a,l,h,d,new Ge);if(o){if(c.normal=ln.getInterpolatedAttribute(o,a,l,h,d,new D),c.normal.dot(i.direction)>0)c.normal.multiplyScalar(-1)}let u={a,b:l,c:h,normal:new D,materialIndex:0};ln.getNormal(or,lr,hr,u.normal),c.face=u,c.barycoord=d}return c}class ns extends qt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],h=[],c=[],d=0,u=0;m("z","y","x",-1,-1,n,t,e,r,s,0),m("z","y","x",1,-1,n,t,-e,r,s,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new Un(l,3)),this.setAttribute("normal",new Un(h,3)),this.setAttribute("uv",new Un(c,2));function m(y,_,p,f,E,x,T,I,R,P,O){let S=x/R,b=T/P,C=x/2,B=T/2,V=I/2,N=R+1,K=P+1,W=0,te=0,A=new D;for(let q=0;q<K;q++){let X=q*b-B;for(let re=0;re<N;re++){let ie=re*S-C;A[y]=ie*f,A[_]=X*E,A[p]=V,l.push(A.x,A.y,A.z),A[y]=0,A[_]=0,A[p]=I>0?1:-1,h.push(A.x,A.y,A.z),c.push(re/R),c.push(1-q/P),W+=1}}for(let q=0;q<P;q++)for(let X=0;X<R;X++){let re=d+X+N*q,ie=d+X+N*(q+1),Ce=d+(X+1)+N*(q+1),ue=d+(X+1)+N*q;a.push(re,ie,ue),a.push(ie,Ce,ue),te+=6}o.addGroup(u,te,O),u+=te,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ns(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function fi(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion))if(s.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))t[n][i]=s.slice();else t[n][i]=s}}return t}function zt(e){let t={};for(let n=0;n<e.length;n++){let i=fi(e[n]);for(let s in i)t[s]=i[s]}return t}function Tu(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Uo(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return Ye.workingColorSpace}var fc={clone:fi,merge:zt},Eu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Au=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class cn extends ui{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Eu,this.fragmentShader=Au,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fi(e.uniforms),this.uniformsGroups=Tu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}}class Lr extends Ht{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var Kn=new D,lh=new Ge,hh=new Ge;class Bt extends Lr{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=Hi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vs*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return Hi*2*Math.atan(Math.tan(vs*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Kn.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z),Kn.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z)}getViewSize(e,t){return this.getViewBounds(e,lh,hh),t.subVectors(hh,lh)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vs*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:a,fullHeight:l}=r;s+=r.offsetX*i/a,t-=r.offsetY*n/l,i*=r.width/a,n*=r.height/l}let o=this.filmOffset;if(o!==0)s+=e*o/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}var Ui=-90,Ni=1;class No extends Ht{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Bt(Ui,Ni,e,t);i.layers=this.layers,this.add(i);let s=new Bt(Ui,Ni,e,t);s.layers=this.layers,this.add(s);let r=new Bt(Ui,Ni,e,t);r.layers=this.layers,this.add(r);let o=new Bt(Ui,Ni,e,t);o.layers=this.layers,this.add(o);let a=new Bt(Ui,Ni,e,t);a.layers=this.layers,this.add(a);let l=new Bt(Ui,Ni,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,o,a]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,o,a,l,h]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,a),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(c,d,u),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Ur extends Ct{constructor(e=[],t=301,n,i,s,r,o,a,l,h){super(e,t,n,i,s,r,o,a,l,h);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Fo extends Fn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ur(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ns(5,5,5),s=new cn({name:"CubemapFromEquirect",uniforms:fi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let r=new bt(i,s),o=t.minFilter;if(t.minFilter===1008)t.minFilter=1006;return new No(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class hn extends Ht{constructor(){super();this.isGroup=!0,this.type="Group"}}var Ru={type:"move"};class Is{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let y of e.hand.values()){let _=t.getJointPose(y,n),p=this._getHandJoint(l,y);if(_!==null)p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius;p.visible=_!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],d=h.position.distanceTo(c.position),u=0.02,m=0.005;if(l.inputState.pinching&&d>u+m)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&d<=u-m)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(a!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity);else a.hasLinearVelocity=!1;if(s.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity);else a.hasAngularVelocity=!1}}if(o!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity);else o.hasLinearVelocity=!1;if(i.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(Ru)}}}if(o!==null)o.visible=i!==null;if(a!==null)a.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new hn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Ds extends Ht{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){if(super.copy(e,t),e.background!==null)this.background=e.background.clone();if(e.environment!==null)this.environment=e.environment.clone();if(e.fog!==null)this.fog=e.fog.clone();if(this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null)this.overrideMaterial=e.overrideMaterial.clone();return this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)t.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)t.object.backgroundIntensity=this.backgroundIntensity;if(t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)t.object.environmentIntensity=this.environmentIntensity;return t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Nr extends Ct{constructor(e=null,t=1,n=1,i,s,r,o,a,l=1003,h=1003,c,d){super(null,r,o,a,l,h,i,s,c,d);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var Oa=new D,Cu=new D,ku=new Ve;class gn{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Oa.subVectors(n,t).cross(Cu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Oa),i=this.normal.dot(n);if(i===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let s=-(e.start.dot(this.normal)+this.constant)/i;if(s<0||s>1)return null;return t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ku.getNormalMatrix(e),i=this.coplanarPoint(Oa).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}var hi=new ks,Pu=new Ge(0.5,0.5),fr=new D;class Fr{constructor(e=new gn,t=new gn,n=new gn,i=new gn,s=new gn,r=new gn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],c=s[5],d=s[6],u=s[7],m=s[8],y=s[9],_=s[10],p=s[11],f=s[12],E=s[13],x=s[14],T=s[15];if(i[0].setComponents(l-r,u-h,p-m,T-f).normalize(),i[1].setComponents(l+r,u+h,p+m,T+f).normalize(),i[2].setComponents(l+o,u+c,p+y,T+E).normalize(),i[3].setComponents(l-o,u-c,p-y,T-E).normalize(),n)i[4].setComponents(a,d,_,x).normalize(),i[5].setComponents(l-a,u-d,p-_,T-x).normalize();else if(i[4].setComponents(l-a,u-d,p-_,T-x).normalize(),t===2000)i[5].setComponents(l+a,u+d,p+_,T+x).normalize();else if(t===2001)i[5].setComponents(a,d,_,x).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hi)}intersectsSprite(e){hi.center.set(0,0,0);let t=Pu.distanceTo(e.center);return hi.radius=0.7071067811865476+t,hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(hi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(fr.x=i.normal.x>0?e.max.x:e.min.x,fr.y=i.normal.y>0?e.max.y:e.min.y,fr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(fr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Or extends Ct{constructor(e,t,n=1014,i,s,r,o=1003,a=1003,l,h=1026,c=1){if(h!==1026&&h!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:c};super(d,i,s,r,o,a,h,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);if(this.compareFunction!==null)t.compareFunction=this.compareFunction;return t}}class Br extends Ct{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class pi extends qt{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,o=Math.floor(n),a=Math.floor(i),l=o+1,h=a+1,c=e/o,d=t/a,u=[],m=[],y=[],_=[];for(let p=0;p<h;p++){let f=p*d-r;for(let E=0;E<l;E++){let x=E*c-s;m.push(x,-f,0),y.push(0,0,1),_.push(E/o),_.push(1-p/a)}}for(let p=0;p<a;p++)for(let f=0;f<o;f++){let E=f+l*p,x=f+l*(p+1),T=f+1+l*(p+1),I=f+1+l*p;u.push(E,x,I),u.push(x,T,I)}this.setIndex(u),this.setAttribute("position",new Un(m,3)),this.setAttribute("normal",new Un(y,3)),this.setAttribute("uv",new Un(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pi(e.width,e.height,e.widthSegments,e.heightSegments)}}class is extends ui{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Oo extends ui{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Bo extends ui{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function pr(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Iu(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}class ss{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let o=t[1];if(e<o)n=2,s=o;for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let o=n+r>>>1;if(e<t[o])r=o;else n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class Ho extends ss{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,o=2*t-n;break;case 2402:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,a=2*n-t;break;case 2402:r=1,a=n+i[1]-i[0];break;default:r=e-1,a=t}let l=(n-t)*0.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(a-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,h=this._offsetPrev,c=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-t)/(i-t),y=m*m,_=y*m,p=-d*_+2*d*y-d*m,f=(1+d)*_+(-1.5-2*d)*y+(-0.5+d)*m+1,E=(-1-u)*_+(1.5+u)*y+0.5*m,x=u*_-u*y;for(let T=0;T!==o;++T)s[T]=p*r[h+T]+f*r[l+T]+E*r[a+T]+x*r[c+T];return s}}class Go extends ss{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,h=(n-t)/(i-t),c=1-h;for(let d=0;d!==o;++d)s[d]=r[l+d]*c+r[a+d]*h;return s}}class Vo extends ss{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class dn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=pr(t,this.TimeBufferType),this.values=pr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:pr(e.times,Array),values:pr(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ho(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a==="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(r!==null&&r>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,a,r),e=!1;break}r=a}if(i!==void 0){if(Iu(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(!i){let c=o*n,d=c-n,u=c+n;for(let m=0;m!==n;++m){let y=t[c+m];if(y!==t[d+m]||y!==t[u+m]){a=!0;break}}}else a=!0;if(a){if(o!==r){e[r]=e[o];let c=o*n,d=r*n;for(let u=0;u!==n;++u)t[d+u]=t[c+u]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,a=r*n,l=0;l!==n;++l)t[a+l]=t[o+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=2301;class mi extends dn{constructor(e,t,n){super(e,t,n)}}mi.prototype.ValueTypeName="bool";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=2300;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;class Wo extends dn{constructor(e,t,n,i){super(e,t,n,i)}}Wo.prototype.ValueTypeName="color";class jo extends dn{constructor(e,t,n,i){super(e,t,n,i)}}jo.prototype.ValueTypeName="number";class Xo extends ss{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)yn.slerpFlat(s,0,r,l-o,r,l,a);return s}}class Hr extends dn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Xo(this.times,this.values,this.getValueSize(),e)}}Hr.prototype.ValueTypeName="quaternion";Hr.prototype.InterpolantFactoryMethodSmooth=void 0;class gi extends dn{constructor(e,t,n){super(e,t,n)}}gi.prototype.ValueTypeName="string";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=2300;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;class Zo extends dn{constructor(e,t,n,i){super(e,t,n,i)}}Zo.prototype.ValueTypeName="vector";var mr={enabled:!1,files:{},add:function(e,t){if(this.enabled===!1)return;this.files[e]=t},get:function(e){if(this.enabled===!1)return;return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};class qo{constructor(e,t,n){let i=this,s=!1,r=0,o=0,a=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){if(o++,s===!1){if(i.onStart!==void 0)i.onStart(h,r,o)}s=!0},this.itemEnd=function(h){if(r++,i.onProgress!==void 0)i.onProgress(h,r,o);if(r===o){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(h){if(i.onError!==void 0)i.onError(h)},this.resolveURL=function(h){if(a)return a(h);return h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);if(c!==-1)l.splice(c,2);return this},this.getHandler=function(h){for(let c=0,d=l.length;c<d;c+=2){let u=l[c],m=l[c+1];if(u.global)u.lastIndex=0;if(u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var pc=new qo;class zs{constructor(e){this.manager=e!==void 0?e:pc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}zs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fi=new WeakMap;class Ko extends zs{constructor(e){super(e)}load(e,t,n,i){if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=this,r=mr.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){if(t)t(r);s.manager.itemEnd(e)},0);else{let c=Fi.get(r);if(c===void 0)c=[],Fi.set(r,c);c.push({onLoad:t,onError:i})}return r}let o=Gi("img");function a(){if(h(),t)t(this);let c=Fi.get(this)||[];for(let d=0;d<c.length;d++){let u=c[d];if(u.onLoad)u.onLoad(this)}Fi.delete(this),s.manager.itemEnd(e)}function l(c){if(h(),i)i(c);mr.remove(`image:${e}`);let d=Fi.get(this)||[];for(let u=0;u<d.length;u++){let m=d[u];if(m.onError)m.onError(c)}Fi.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",a,!1),o.removeEventListener("error",l,!1)}if(o.addEventListener("load",a,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)o.crossOrigin=this.crossOrigin}return mr.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class Ls extends zs{constructor(e){super(e)}load(e,t,n,i){let s=new Ct,r=new Ko(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){if(s.image=o,s.needsUpdate=!0,t!==void 0)t(s)},n,i),s}}class Yo extends Ht{constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);if(t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0)t.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)t.object.distance=this.distance;if(this.angle!==void 0)t.object.angle=this.angle;if(this.decay!==void 0)t.object.decay=this.decay;if(this.penumbra!==void 0)t.object.penumbra=this.penumbra;if(this.shadow!==void 0)t.object.shadow=this.shadow.toJSON();if(this.target!==void 0)t.object.target=this.target.uuid;return t}}class Jo extends Lr{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,o=i+t,a=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=h*this.view.offsetY,a=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Gr extends Yo{constructor(e,t){super(e,t);this.isAmbientLight=!0,this.type="AmbientLight"}}class $o extends Bt{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}var Qo="\\[\\]\\.:\\/",Du=new RegExp("["+Qo+"]","g"),el="[^"+Qo+"]",zu="[^"+Qo.replace("\\.","")+"]",Lu=/((?:WC+[\/:])*)/.source.replace("WC",el),Uu=/(WCOD+)?/.source.replace("WCOD",zu),Nu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",el),Fu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",el),Ou=new RegExp("^"+Lu+Uu+Nu+Fu+"$"),Bu=["material","materials","bones","map"];class mc{constructor(e,t,n){let i=n||it.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class it{constructor(e,t,n){this.path=t,this.parsedPath=n||it.parseTrackName(t),this.node=it.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new it(e,t,n);else return new it.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Du,"")}static parseTrackName(e){let t=Ou.exec(e);if(t===null)throw Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Bu.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let a=n(o.children);if(a)return a}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=it.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)o=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)o=this.Versioning.MatrixWorldNeedsUpdate;let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)a=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))a=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}it.Composite=mc;it.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};it.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};it.prototype.GetterByBindingType=[it.prototype._getValue_direct,it.prototype._getValue_array,it.prototype._getValue_arrayElement,it.prototype._getValue_toArray];it.prototype.SetterByBindingTypeAndVersioning=[[it.prototype._setValue_direct,it.prototype._setValue_direct_setNeedsUpdate,it.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[it.prototype._setValue_array,it.prototype._setValue_array_setNeedsUpdate,it.prototype._setValue_array_setMatrixWorldNeedsUpdate],[it.prototype._setValue_arrayElement,it.prototype._setValue_arrayElement_setNeedsUpdate,it.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[it.prototype._setValue_fromArray,it.prototype._setValue_fromArray_setNeedsUpdate,it.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var d_=new Float32Array(1);var ch=new ct;class Vr{constructor(e,t,n=0,i=1/0){this.ray=new es(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ps,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ch.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ch),this}intersectObject(e,t=!0,n=[]){return Ba(e,this,n,t),n.sort(dh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Ba(e[i],this,n,t);return n.sort(dh),n}}function dh(e,t){return e.distance-t.distance}function Ba(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let o=0,a=r.length;o<a;o++)Ba(r[o],t,n,!0)}}class Us{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ze(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){if(this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(e,n),this.phi=Math.acos(Ze(t/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class Wr extends Nn{constructor(e,t=null){super();this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}if(this.domElement!==null)this.disconnect();this.domElement=e}disconnect(){}dispose(){}update(){}}function tl(e,t,n,i){let s=Hu(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Hu(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="180";function Oc(){let e=null,t=!1,n=null,i=null;function s(r,o){n(r,o),i=e.requestAnimationFrame(s)}return{start:function(){if(t===!0)return;if(n===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Gu(e){let t=new WeakMap;function n(a,l){let{array:h,usage:c}=a,d=h.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,h,c),a.onUploadCallback();let m;if(h instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=e.HALF_FLOAT;else if(h instanceof Uint16Array)if(a.isFloat16BufferAttribute)m=e.HALF_FLOAT;else m=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=e.SHORT;else if(h instanceof Uint32Array)m=e.UNSIGNED_INT;else if(h instanceof Int32Array)m=e.INT;else if(h instanceof Int8Array)m=e.BYTE;else if(h instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,h){let{array:c,updateRanges:d}=l;if(e.bindBuffer(h,a),d.length===0)e.bufferSubData(h,0,c);else{d.sort((m,y)=>m.start-y.start);let u=0;for(let m=1;m<d.length;m++){let y=d[u],_=d[m];if(_.start<=y.start+y.count+1)y.count=Math.max(y.count,_.start+_.count-y.start);else++u,d[u]=_}d.length=u+1;for(let m=0,y=d.length;m<y;m++){let _=d[m];e.bufferSubData(h,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){if(a.isInterleavedBufferAttribute)a=a.data;return t.get(a)}function r(a){if(a.isInterleavedBufferAttribute)a=a.data;let l=t.get(a);if(l)e.deleteBuffer(l.buffer),t.delete(a)}function o(a,l){if(a.isInterleavedBufferAttribute)a=a.data;if(a.isGLBufferAttribute){let c=t.get(a);if(!c||c.version<a.version)t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,n(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}var Vu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wu=`#ifdef USE_ALPHAHASH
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
#endif`,ju=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qu=`#ifdef USE_ALPHATEST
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
#endif`,Yu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ju=`#ifdef USE_BATCHING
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
#endif`,$u=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ef=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nf=`#ifdef USE_IRIDESCENCE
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
#endif`,sf=`#ifdef USE_BUMPMAP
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
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ff=`#define PI 3.141592653589793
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
} // validated`,pf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mf=`vec3 transformedNormal = objectNormal;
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
#endif`,gf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_f=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xf="gl_FragColor = linearToOutputTexel( gl_FragColor );",bf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sf=`#ifdef USE_ENVMAP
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
#endif`,Mf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wf=`#ifdef USE_ENVMAP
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
#endif`,Tf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ef=`#ifdef USE_ENVMAP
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
#endif`,Af=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cf=`#ifdef USE_FOG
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
}`,If=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Df=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lf=`uniform bool receiveShadow;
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
#endif`,Uf=`#ifdef USE_ENVMAP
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
#endif`,Nf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Of=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hf=`PhysicalMaterial material;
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
#endif`,Gf=`struct PhysicalMaterial {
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
}`,Vf=`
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
#endif`,Wf=`#if defined( RE_IndirectDiffuse )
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
#endif`,jf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$f=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qf=`#if defined( USE_POINTS_UV )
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
#endif`,ep=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ip=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rp=`#ifdef USE_MORPHTARGETS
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
#endif`,ap=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,op=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,up=`#ifdef USE_NORMALMAP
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
#endif`,fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_p=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ep=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rp=`float getShadowMask() {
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
}`,Cp=`#ifdef USE_SKINNING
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
#endif`,Pp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ip=`#ifdef USE_SKINNING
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
#endif`,Dp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Up=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Np=`#ifdef USE_TRANSMISSION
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
#endif`,Fp=`#ifdef USE_TRANSMISSION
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
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wp=`uniform sampler2D t2D;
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qp=`uniform samplerCube tCube;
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
}`,Yp=`#if DEPTH_PACKING == 3200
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
}`,Jp=`#define DISTANCE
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
}`,$p=`#define DISTANCE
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
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,em=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`uniform float scale;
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
}`,nm=`uniform vec3 diffuse;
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
}`,im=`#include <common>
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
}`,sm=`uniform vec3 diffuse;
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
}`,rm=`#define LAMBERT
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
}`;var am=`#define LAMBERT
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
}`,om=`#define MATCAP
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
}`,lm=`#define MATCAP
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
}`,hm=`#define NORMAL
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
}`,cm=`#define NORMAL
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
}`,dm=`#define PHONG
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
}`,um=`#define PHONG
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
}`,fm=`#define STANDARD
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
}`,pm=`#define STANDARD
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
}`,mm=`#define TOON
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
}`,gm=`#define TOON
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
}`,vm=`uniform float size;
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
}`,_m=`uniform vec3 diffuse;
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
}`,ym=`#include <common>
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
}`,xm=`uniform vec3 color;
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
}`,bm=`uniform float rotation;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:Vu,alphahash_pars_fragment:Wu,alphamap_fragment:ju,alphamap_pars_fragment:Xu,alphatest_fragment:Zu,alphatest_pars_fragment:qu,aomap_fragment:Ku,aomap_pars_fragment:Yu,batching_pars_vertex:Ju,batching_vertex:$u,begin_vertex:Qu,beginnormal_vertex:ef,bsdfs:tf,iridescence_fragment:nf,bumpmap_pars_fragment:sf,clipping_planes_fragment:rf,clipping_planes_pars_fragment:af,clipping_planes_pars_vertex:of,clipping_planes_vertex:lf,color_fragment:hf,color_pars_fragment:cf,color_pars_vertex:df,color_vertex:uf,common:ff,cube_uv_reflection_fragment:pf,defaultnormal_vertex:mf,displacementmap_pars_vertex:gf,displacementmap_vertex:vf,emissivemap_fragment:_f,emissivemap_pars_fragment:yf,colorspace_fragment:xf,colorspace_pars_fragment:bf,envmap_fragment:Sf,envmap_common_pars_fragment:Mf,envmap_pars_fragment:wf,envmap_pars_vertex:Tf,envmap_physical_pars_fragment:Uf,envmap_vertex:Ef,fog_vertex:Af,fog_pars_vertex:Rf,fog_fragment:Cf,fog_pars_fragment:kf,gradientmap_pars_fragment:Pf,lightmap_pars_fragment:If,lights_lambert_fragment:Df,lights_lambert_pars_fragment:zf,lights_pars_begin:Lf,lights_toon_fragment:Nf,lights_toon_pars_fragment:Ff,lights_phong_fragment:Of,lights_phong_pars_fragment:Bf,lights_physical_fragment:Hf,lights_physical_pars_fragment:Gf,lights_fragment_begin:Vf,lights_fragment_maps:Wf,lights_fragment_end:jf,logdepthbuf_fragment:Xf,logdepthbuf_pars_fragment:Zf,logdepthbuf_pars_vertex:qf,logdepthbuf_vertex:Kf,map_fragment:Yf,map_pars_fragment:Jf,map_particle_fragment:$f,map_particle_pars_fragment:Qf,metalnessmap_fragment:ep,metalnessmap_pars_fragment:tp,morphinstance_vertex:np,morphcolor_vertex:ip,morphnormal_vertex:sp,morphtarget_pars_vertex:rp,morphtarget_vertex:ap,normal_fragment_begin:op,normal_fragment_maps:lp,normal_pars_fragment:hp,normal_pars_vertex:cp,normal_vertex:dp,normalmap_pars_fragment:up,clearcoat_normal_fragment_begin:fp,clearcoat_normal_fragment_maps:pp,clearcoat_pars_fragment:mp,iridescence_pars_fragment:gp,opaque_fragment:vp,packing:_p,premultiplied_alpha_fragment:yp,project_vertex:xp,dithering_fragment:bp,dithering_pars_fragment:Sp,roughnessmap_fragment:Mp,roughnessmap_pars_fragment:wp,shadowmap_pars_fragment:Tp,shadowmap_pars_vertex:Ep,shadowmap_vertex:Ap,shadowmask_pars_fragment:Rp,skinbase_vertex:Cp,skinning_pars_vertex:kp,skinning_vertex:Pp,skinnormal_vertex:Ip,specularmap_fragment:Dp,specularmap_pars_fragment:zp,tonemapping_fragment:Lp,tonemapping_pars_fragment:Up,transmission_fragment:Np,transmission_pars_fragment:Fp,uv_pars_fragment:Op,uv_pars_vertex:Bp,uv_vertex:Hp,worldpos_vertex:Gp,background_vert:Vp,background_frag:Wp,backgroundCube_vert:jp,backgroundCube_frag:Xp,cube_vert:Zp,cube_frag:qp,depth_vert:Kp,depth_frag:Yp,distanceRGBA_vert:Jp,distanceRGBA_frag:$p,equirect_vert:Qp,equirect_frag:em,linedashed_vert:tm,linedashed_frag:nm,meshbasic_vert:im,meshbasic_frag:sm,meshlambert_vert:rm,meshlambert_frag:am,meshmatcap_vert:om,meshmatcap_frag:lm,meshnormal_vert:hm,meshnormal_frag:cm,meshphong_vert:dm,meshphong_frag:um,meshphysical_vert:fm,meshphysical_frag:pm,meshtoon_vert:mm,meshtoon_frag:gm,points_vert:vm,points_frag:_m,shadow_vert:ym,shadow_frag:xm,sprite_vert:bm,sprite_frag:Sm},pe={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Ge(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Rn={basic:{uniforms:zt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:zt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new qe(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:zt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:zt([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:zt([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new qe(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:zt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:zt([pe.points,pe.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:zt([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:zt([pe.common,pe.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:zt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:zt([pe.sprite,pe.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:zt([pe.common,pe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:zt([pe.lights,pe.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Rn.physical={uniforms:zt([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var jr={r:0,b:0,g:0},vi=new vn,Mm=new ct;function wm(e,t,n,i,s,r,o){let a=new qe(0),l=r===!0?0:1,h,c,d=null,u=0,m=null;function y(x){let T=x.isScene===!0?x.background:null;if(T&&T.isTexture)T=(x.backgroundBlurriness>0?n:t).get(T);return T}function _(x){let T=!1,I=y(x);if(I===null)f(a,l);else if(I&&I.isColor)f(I,1),T=!0;let R=e.xr.getEnvironmentBlendMode();if(R==="additive")i.buffers.color.setClear(0,0,0,1,o);else if(R==="alpha-blend")i.buffers.color.setClear(0,0,0,0,o);if(e.autoClear||T)i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function p(x,T){let I=y(T);if(I&&(I.isCubeTexture||I.mapping===bs)){if(c===void 0)c=new bt(new ns(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:fi(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,P,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c);if(vi.copy(T.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1)vi.y*=-1,vi.z*=-1;if(c.material.uniforms.envMap.value=I,c.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Mm.makeRotationFromEuler(vi)),c.material.toneMapped=Ye.getTransfer(I.colorSpace)!==dt,d!==I||u!==I.version||m!==e.toneMapping)c.material.needsUpdate=!0,d=I,u=I.version,m=e.toneMapping;c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)}else if(I&&I.isTexture){if(h===void 0)h=new bt(new pi(2,2),new cn({name:"BackgroundMaterial",uniforms:fi(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h);if(h.material.uniforms.t2D.value=I,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.toneMapped=Ye.getTransfer(I.colorSpace)!==dt,I.matrixAutoUpdate===!0)I.updateMatrix();if(h.material.uniforms.uvTransform.value.copy(I.matrix),d!==I||u!==I.version||m!==e.toneMapping)h.material.needsUpdate=!0,d=I,u=I.version,m=e.toneMapping;h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)}}function f(x,T){x.getRGB(jr,Uo(e)),i.buffers.color.setClear(jr.r,jr.g,jr.b,T,o)}function E(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(h!==void 0)h.geometry.dispose(),h.material.dispose(),h=void 0}return{getClearColor:function(){return a},setClearColor:function(x,T=1){a.set(x),l=T,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,f(a,l)},render:_,addToRenderList:p,dispose:E}}function Tm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(b,C,B,V,N){let K=!1,W=d(V,B,C);if(r!==W)r=W,h(r.object);if(K=m(b,V,B,N),K)y(b,V,B,N);if(N!==null)t.update(N,e.ELEMENT_ARRAY_BUFFER);if(K||o){if(o=!1,T(b,C,B,V),N!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(N).buffer)}}function l(){return e.createVertexArray()}function h(b){return e.bindVertexArray(b)}function c(b){return e.deleteVertexArray(b)}function d(b,C,B){let V=B.wireframe===!0,N=i[b.id];if(N===void 0)N={},i[b.id]=N;let K=N[C.id];if(K===void 0)K={},N[C.id]=K;let W=K[V];if(W===void 0)W=u(l()),K[V]=W;return W}function u(b){let C=[],B=[],V=[];for(let N=0;N<n;N++)C[N]=0,B[N]=0,V[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:B,attributeDivisors:V,object:b,attributes:{},index:null}}function m(b,C,B,V){let N=r.attributes,K=C.attributes,W=0,te=B.getAttributes();for(let A in te)if(te[A].location>=0){let X=N[A],re=K[A];if(re===void 0){if(A==="instanceMatrix"&&b.instanceMatrix)re=b.instanceMatrix;if(A==="instanceColor"&&b.instanceColor)re=b.instanceColor}if(X===void 0)return!0;if(X.attribute!==re)return!0;if(re&&X.data!==re.data)return!0;W++}if(r.attributesNum!==W)return!0;if(r.index!==V)return!0;return!1}function y(b,C,B,V){let N={},K=C.attributes,W=0,te=B.getAttributes();for(let A in te)if(te[A].location>=0){let X=K[A];if(X===void 0){if(A==="instanceMatrix"&&b.instanceMatrix)X=b.instanceMatrix;if(A==="instanceColor"&&b.instanceColor)X=b.instanceColor}let re={};if(re.attribute=X,X&&X.data)re.data=X.data;N[A]=re,W++}r.attributes=N,r.attributesNum=W,r.index=V}function _(){let b=r.newAttributes;for(let C=0,B=b.length;C<B;C++)b[C]=0}function p(b){f(b,0)}function f(b,C){let B=r.newAttributes,V=r.enabledAttributes,N=r.attributeDivisors;if(B[b]=1,V[b]===0)e.enableVertexAttribArray(b),V[b]=1;if(N[b]!==C)e.vertexAttribDivisor(b,C),N[b]=C}function E(){let b=r.newAttributes,C=r.enabledAttributes;for(let B=0,V=C.length;B<V;B++)if(C[B]!==b[B])e.disableVertexAttribArray(B),C[B]=0}function x(b,C,B,V,N,K,W){if(W===!0)e.vertexAttribIPointer(b,C,B,N,K);else e.vertexAttribPointer(b,C,B,V,N,K)}function T(b,C,B,V){_();let N=V.attributes,K=B.getAttributes(),W=C.defaultAttributeValues;for(let te in K){let A=K[te];if(A.location>=0){let q=N[te];if(q===void 0){if(te==="instanceMatrix"&&b.instanceMatrix)q=b.instanceMatrix;if(te==="instanceColor"&&b.instanceColor)q=b.instanceColor}if(q!==void 0){let X=q.normalized,re=q.itemSize,ie=t.get(q);if(ie===void 0)continue;let{buffer:Ce,type:ue,bytesPerElement:F}=ie,J=ue===e.INT||ue===e.UNSIGNED_INT||q.gpuType===Xa;if(q.isInterleavedBufferAttribute){let Q=q.data,fe=Q.stride,Ae=q.offset;if(Q.isInstancedInterleavedBuffer){for(let Re=0;Re<A.locationSize;Re++)f(A.location+Re,Q.meshPerAttribute);if(b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0)V._maxInstanceCount=Q.meshPerAttribute*Q.count}else for(let Re=0;Re<A.locationSize;Re++)p(A.location+Re);e.bindBuffer(e.ARRAY_BUFFER,Ce);for(let Re=0;Re<A.locationSize;Re++)x(A.location+Re,re/A.locationSize,ue,X,fe*F,(Ae+re/A.locationSize*Re)*F,J)}else{if(q.isInstancedBufferAttribute){for(let Q=0;Q<A.locationSize;Q++)f(A.location+Q,q.meshPerAttribute);if(b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0)V._maxInstanceCount=q.meshPerAttribute*q.count}else for(let Q=0;Q<A.locationSize;Q++)p(A.location+Q);e.bindBuffer(e.ARRAY_BUFFER,Ce);for(let Q=0;Q<A.locationSize;Q++)x(A.location+Q,re/A.locationSize,ue,X,re*F,re/A.locationSize*Q*F,J)}}else if(W!==void 0){let X=W[te];if(X!==void 0)switch(X.length){case 2:e.vertexAttrib2fv(A.location,X);break;case 3:e.vertexAttrib3fv(A.location,X);break;case 4:e.vertexAttrib4fv(A.location,X);break;default:e.vertexAttrib1fv(A.location,X)}}}}E()}function I(){O();for(let b in i){let C=i[b];for(let B in C){let V=C[B];for(let N in V)c(V[N].object),delete V[N];delete C[B]}delete i[b]}}function R(b){if(i[b.id]===void 0)return;let C=i[b.id];for(let B in C){let V=C[B];for(let N in V)c(V[N].object),delete V[N];delete C[B]}delete i[b.id]}function P(b){for(let C in i){let B=i[C];if(B[b.id]===void 0)continue;let V=B[b.id];for(let N in V)c(V[N].object),delete V[N];delete B[b.id]}}function O(){if(S(),o=!0,r===s)return;r=s,h(r.object)}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:S,dispose:I,releaseStatesOfGeometry:R,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:p,disableUnusedAttributes:E}}function Em(e,t,n){let i;function s(h){i=h}function r(h,c){e.drawArrays(i,h,c),n.update(c,i,1)}function o(h,c,d){if(d===0)return;e.drawArraysInstanced(i,h,c,d),n.update(c,i,d)}function a(h,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,d);let m=0;for(let y=0;y<d;y++)m+=c[y];n.update(m,i,1)}function l(h,c,d,u){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let y=0;y<h.length;y++)o(h[y],c[y],u[y]);else{m.multiDrawArraysInstancedWEBGL(i,h,0,c,0,u,0,d);let y=0;for(let _=0;_<d;_++)y+=c[_]*u[_];n.update(y,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Am(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){if(P!==sn&&i.convert(P)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function a(P){let O=P===ws&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(P!==ei&&i.convert(P)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==En&&!O)return!1;return!0}function l(P){if(P==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";P="mediump"}if(P==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let h=n.precision!==void 0?n.precision:"highp",c=l(h);if(c!==h)console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c;let d=n.logarithmicDepthBuffer===!0,u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),E=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),x=e.getParameter(e.MAX_VARYING_VECTORS),T=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),I=y>0,R=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:y,maxTextureSize:_,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:E,maxVaryings:x,maxFragmentUniforms:T,vertexTextures:I,maxSamples:R}}function Rm(e){let t=this,n=null,i=0,s=!1,r=!1,o=new gn,a=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||i!==0||s;return s=u,i=d.length,m},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=c(d,u,0)},this.setState=function(d,u,m){let{clippingPlanes:y,clipIntersection:_,clipShadows:p}=d,f=e.get(d);if(!s||y===null||y.length===0||r&&!p)if(r)c(null);else h();else{let E=r?0:i,x=E*4,T=f.clippingState||null;l.value=T,T=c(y,u,x,m);for(let I=0;I!==x;++I)T[I]=n[I];f.clippingState=T,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function h(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function c(d,u,m,y){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=l.value,y!==!0||p===null){let f=m+_*4,E=u.matrixWorldInverse;if(a.getNormalMatrix(E),p===null||p.length<f)p=new Float32Array(f);for(let x=0,T=m;x!==_;++x,T+=4)o.copy(d[x]).applyMatrix4(E,a),o.normal.toArray(p,T),p[T+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function Cm(e){let t=new WeakMap;function n(o,a){if(a===Zi)o.mapping=Xi;else if(a===Tr)o.mapping=ci;return o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Zi||a===Tr)if(t.has(o)){let l=t.get(o).texture;return n(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new Fo(l.height);return h.fromEquirectangularTexture(e,o),t.set(o,h),o.addEventListener("dispose",s),n(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);if(l!==void 0)t.delete(a),l.dispose()}function r(){t=new WeakMap}return{get:i,dispose:r}}var as=4,gc=[0.125,0.215,0.35,0.446,0.526,0.582],xi=20,nl=new Jo,vc=new qe,il=null,sl=0,rl=0,al=!1,yi=(1+Math.sqrt(5))/2,rs=1/yi,_c=[new D(-yi,rs,0),new D(yi,rs,0),new D(-rs,0,yi),new D(rs,0,yi),new D(0,yi,-rs),new D(0,yi,rs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],km=new D;class Os{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:o=km}=s;il=this._renderer.getRenderTarget(),sl=this._renderer.getActiveCubeFace(),rl=this._renderer.getActiveMipmapLevel(),al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let a=this._allocateTargets();if(a.depthBuffer=!0,this._sceneToCubeUV(e,n,i,a,o),t>0)this._blur(a,0,0,t);return this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=bc(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=xc(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(il,sl,rl),this._renderer.xr.enabled=al,e.scissorTest=!1,Xr(e,0,0,e.width,e.height)}_fromTexture(e,t){if(e.mapping===Xi||e.mapping===ci)this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);il=this._renderer.getRenderTarget(),sl=this._renderer.getActiveCubeFace(),rl=this._renderer.getActiveMipmapLevel(),al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:ws,format:sn,colorSpace:As,depthBuffer:!1},i=yc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=yc(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Pm(s)),this._blurMaterial=Im(s,e,t)}return i}_compileMaterial(e){let t=new bt(this._lodPlanes[0],e);this._renderer.compile(t,nl)}_sceneToCubeUV(e,t,n,i,s){let a=new Bt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,{autoClear:d,toneMapping:u}=c;if(c.getClearColor(vc),c.toneMapping=_n,c.autoClear=!1,c.state.buffers.depth.getReversed())c.setRenderTarget(i),c.clearDepth(),c.setRenderTarget(null);let y=new ts({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),_=new bt(new ns,y),p=!1,f=e.background;if(f){if(f.isColor)y.color.copy(f),e.background=null,p=!0}else y.color.copy(vc),p=!0;for(let E=0;E<6;E++){let x=E%3;if(x===0)a.up.set(0,l[E],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+h[E],s.y,s.z);else if(x===1)a.up.set(0,0,l[E]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+h[E],s.z);else a.up.set(0,l[E],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+h[E]);let T=this._cubeSize;if(Xr(i,x*T,E>2?T:0,T,T),c.setRenderTarget(i),p)c.render(_,a);c.render(e,a)}_.geometry.dispose(),_.material.dispose(),c.toneMapping=u,c.autoClear=d,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Xi||e.mapping===ci;if(i){if(this._cubemapMaterial===null)this._cubemapMaterial=bc();this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=xc();let s=i?this._cubemapMaterial:this._equirectMaterial,r=new bt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let a=this._cubeSize;Xr(t,0,0,3*a,2*a),n.setRenderTarget(t),n.render(r,nl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=_c[(i-s-1)%_c.length];this._blur(e,s-1,s,r,o)}t.autoClear=n}_blur(e,t,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,r,o){let a=this._renderer,l=this._blurMaterial;if(r!=="latitudinal"&&r!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let h=3,c=new bt(this._lodPlanes[i],l),d=l.uniforms,u=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*xi-1),y=s/m,_=isFinite(s)?1+Math.floor(h*y):xi;if(_>xi)console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${xi}`);let p=[],f=0;for(let R=0;R<xi;++R){let P=R/y,O=Math.exp(-P*P/2);if(p.push(O),R===0)f+=O;else if(R<_)f+=2*O}for(let R=0;R<p.length;R++)p[R]=p[R]/f;if(d.envMap.value=e.texture,d.samples.value=_,d.weights.value=p,d.latitudinal.value=r==="latitudinal",o)d.poleAxis.value=o;let{_lodMax:E}=this;d.dTheta.value=m,d.mipInt.value=E-n;let x=this._sizeLods[i],T=3*x*(i>E-as?i-E+as:0),I=4*(this._cubeSize-x);Xr(t,T,I,3*x,2*x),a.setRenderTarget(t),a.render(c,nl)}}function Pm(e){let t=[],n=[],i=[],s=e,r=e-as+1+gc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);n.push(a);let l=1/a;if(o>e-as)l=gc[o-e+as-1];else if(o===0)l=0;i.push(l);let h=1/(a-2),c=-h,d=1+h,u=[c,c,d,c,d,d,c,c,d,d,c,d],m=6,y=6,_=3,p=2,f=1,E=new Float32Array(_*y*m),x=new Float32Array(p*y*m),T=new Float32Array(f*y*m);for(let R=0;R<m;R++){let P=R%3*2/3-1,O=R>2?0:-1,S=[P,O,0,P+0.6666666666666666,O,0,P+0.6666666666666666,O+1,0,P,O,0,P+0.6666666666666666,O+1,0,P,O+1,0];E.set(S,_*y*R),x.set(u,p*y*R);let b=[R,R,R,R,R,R];T.set(b,f*y*R)}let I=new qt;if(I.setAttribute("position",new st(E,_)),I.setAttribute("uv",new st(x,p)),I.setAttribute("faceIndex",new st(T,f)),t.push(I),s>as)s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function yc(e,t,n){let i=new Fn(e,t,n);return i.texture.mapping=bs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Xr(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function Im(e,t,n){let i=new Float32Array(xi),s=new D(0,1,0);return new cn({name:"SphericalGaussianBlur",defines:{n:xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hl(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function xc(){return new cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hl(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function bc(){return new cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function hl(){return`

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
	`}function Dm(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){let l=a.mapping,h=l===Zi||l===Tr,c=l===Xi||l===ci;if(h||c){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u){if(n===null)n=new Os(e);return d=h?n.fromEquirectangular(a,d):n.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture}else if(d!==void 0)return d.texture;else{let m=a.image;if(h&&m&&m.height>0||c&&m&&s(m)){if(n===null)n=new Os(e);return d=h?n.fromEquirectangular(a):n.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let l=0,h=6;for(let c=0;c<h;c++)if(a[c]!==void 0)l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=t.get(l);if(h!==void 0)t.delete(l),h.dispose()}function o(){if(t=new WeakMap,n!==null)n.dispose(),n=null}return{get:i,dispose:o}}function zm(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Vi("THREE.WebGLRenderer: "+i+" extension not supported.");return s}}}function Lm(e,t,n,i){let s={},r=new WeakMap;function o(d){let u=d.target;if(u.index!==null)t.remove(u.index);for(let y in u.attributes)t.remove(u.attributes[y]);u.removeEventListener("dispose",o),delete s[u.id];let m=r.get(u);if(m)t.remove(m),r.delete(u);if(i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0)delete u._maxInstanceCount;n.memory.geometries--}function a(d,u){if(s[u.id]===!0)return u;return u.addEventListener("dispose",o),s[u.id]=!0,n.memory.geometries++,u}function l(d){let u=d.attributes;for(let m in u)t.update(u[m],e.ARRAY_BUFFER)}function h(d){let u=[],m=d.index,y=d.attributes.position,_=0;if(m!==null){let E=m.array;_=m.version;for(let x=0,T=E.length;x<T;x+=3){let I=E[x+0],R=E[x+1],P=E[x+2];u.push(I,R,R,P,P,I)}}else if(y!==void 0){let E=y.array;_=y.version;for(let x=0,T=E.length/3-1;x<T;x+=3){let I=x+0,R=x+1,P=x+2;u.push(I,R,R,P,P,I)}}else return;let p=new((Do(u))?zr:Dr)(u,1);p.version=_;let f=r.get(d);if(f)t.remove(f);r.set(d,p)}function c(d){let u=r.get(d);if(u){let m=d.index;if(m!==null){if(u.version<m.version)h(d)}}else h(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:c}}function Um(e,t,n){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,m){e.drawElements(i,m,r,u*o),n.update(m,i,1)}function h(u,m,y){if(y===0)return;e.drawElementsInstanced(i,m,r,u*o,y),n.update(m,i,y)}function c(u,m,y){if(y===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,u,0,y);let p=0;for(let f=0;f<y;f++)p+=m[f];n.update(p,i,1)}function d(u,m,y,_){if(y===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<u.length;f++)h(u[f]/o,m[f],_[f]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,r,u,0,_,0,y);let f=0;for(let E=0;E<y;E++)f+=m[E]*_[E];n.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function Nm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Fm(e,t,n){let i=new WeakMap,s=new _t;function r(o,a,l){let h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=c!==void 0?c.length:0,u=i.get(a);if(u===void 0||u.count!==d){let S=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",S)};if(u!==void 0)u.texture.dispose();let m=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],x=0;if(m===!0)x=1;if(y===!0)x=2;if(_===!0)x=3;let T=a.attributes.position.count*x,I=1;if(T>t.maxTextureSize)I=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize;let R=new Float32Array(T*I*4*d),P=new Ir(R,T,I,d);P.type=En,P.needsUpdate=!0;let O=x*4;for(let b=0;b<d;b++){let C=p[b],B=f[b],V=E[b],N=T*I*4*b;for(let K=0;K<C.count;K++){let W=K*O;if(m===!0)s.fromBufferAttribute(C,K),R[N+W+0]=s.x,R[N+W+1]=s.y,R[N+W+2]=s.z,R[N+W+3]=0;if(y===!0)s.fromBufferAttribute(B,K),R[N+W+4]=s.x,R[N+W+5]=s.y,R[N+W+6]=s.z,R[N+W+7]=0;if(_===!0)s.fromBufferAttribute(V,K),R[N+W+8]=s.x,R[N+W+9]=s.y,R[N+W+10]=s.z,R[N+W+11]=V.itemSize===4?s.w:1}}u={count:d,texture:P,size:new Ge(T,I)},i.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let m=0;for(let _=0;_<h.length;_++)m+=h[_];let y=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",y),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function Om(e,t,n,i){let s=new WeakMap;function r(l){let h=i.render.frame,c=l.geometry,d=t.get(l,c);if(s.get(d)!==h)t.update(d),s.set(d,h);if(l.isInstancedMesh){if(l.hasEventListener("dispose",a)===!1)l.addEventListener("dispose",a);if(s.get(l)!==h){if(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null)n.update(l.instanceColor,e.ARRAY_BUFFER);s.set(l,h)}}if(l.isSkinnedMesh){let u=l.skeleton;if(s.get(u)!==h)u.update(),s.set(u,h)}return d}function o(){s=new WeakMap}function a(l){let h=l.target;if(h.removeEventListener("dispose",a),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:r,dispose:o}}var Bc=new Ct,Sc=new Or(1,1),Hc=new Ir,Gc=new Cs,Vc=new Ur,Mc=[],wc=[],Tc=new Float32Array(16),Ec=new Float32Array(9),Ac=new Float32Array(4);function os(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Mc[s];if(r===void 0)r=new Float32Array(s),Mc[s]=r;if(t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function St(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Mt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function qr(e,t){let n=wc[t];if(n===void 0)n=new Int32Array(t),wc[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Bm(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function Hm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(St(n,t))return;e.uniform2fv(this.addr,t),Mt(n,t)}}function Gm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(St(n,t))return;e.uniform3fv(this.addr,t),Mt(n,t)}}function Vm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(St(n,t))return;e.uniform4fv(this.addr,t),Mt(n,t)}}function Wm(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(St(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Mt(n,t)}else{if(St(n,i))return;Ac.set(i),e.uniformMatrix2fv(this.addr,!1,Ac),Mt(n,i)}}function jm(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(St(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Mt(n,t)}else{if(St(n,i))return;Ec.set(i),e.uniformMatrix3fv(this.addr,!1,Ec),Mt(n,i)}}function Xm(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(St(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Mt(n,t)}else{if(St(n,i))return;Tc.set(i),e.uniformMatrix4fv(this.addr,!1,Tc),Mt(n,i)}}function Zm(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function qm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(St(n,t))return;e.uniform2iv(this.addr,t),Mt(n,t)}}function Km(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(St(n,t))return;e.uniform3iv(this.addr,t),Mt(n,t)}}function Ym(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(St(n,t))return;e.uniform4iv(this.addr,t),Mt(n,t)}}function Jm(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function $m(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(St(n,t))return;e.uniform2uiv(this.addr,t),Mt(n,t)}}function Qm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(St(n,t))return;e.uniform3uiv(this.addr,t),Mt(n,t)}}function eg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(St(n,t))return;e.uniform4uiv(this.addr,t),Mt(n,t)}}function tg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)Sc.compareFunction=Ro,r=Sc;else r=Bc;n.setTexture2D(t||r,s)}function ng(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Gc,s)}function ig(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTextureCube(t||Vc,s)}function sg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||Hc,s)}function rg(e){switch(e){case 5126:return Bm;case 35664:return Hm;case 35665:return Gm;case 35666:return Vm;case 35674:return Wm;case 35675:return jm;case 35676:return Xm;case 5124:case 35670:return Zm;case 35667:case 35671:return qm;case 35668:case 35672:return Km;case 35669:case 35673:return Ym;case 5125:return Jm;case 36294:return $m;case 36295:return Qm;case 36296:return eg;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return sg}}function ag(e,t){e.uniform1fv(this.addr,t)}function og(e,t){let n=os(t,this.size,2);e.uniform2fv(this.addr,n)}function lg(e,t){let n=os(t,this.size,3);e.uniform3fv(this.addr,n)}function hg(e,t){let n=os(t,this.size,4);e.uniform4fv(this.addr,n)}function cg(e,t){let n=os(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function dg(e,t){let n=os(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ug(e,t){let n=os(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function fg(e,t){e.uniform1iv(this.addr,t)}function pg(e,t){e.uniform2iv(this.addr,t)}function mg(e,t){e.uniform3iv(this.addr,t)}function gg(e,t){e.uniform4iv(this.addr,t)}function vg(e,t){e.uniform1uiv(this.addr,t)}function _g(e,t){e.uniform2uiv(this.addr,t)}function yg(e,t){e.uniform3uiv(this.addr,t)}function xg(e,t){e.uniform4uiv(this.addr,t)}function bg(e,t,n){let i=this.cache,s=t.length,r=qr(n,s);if(!St(i,r))e.uniform1iv(this.addr,r),Mt(i,r);for(let o=0;o!==s;++o)n.setTexture2D(t[o]||Bc,r[o])}function Sg(e,t,n){let i=this.cache,s=t.length,r=qr(n,s);if(!St(i,r))e.uniform1iv(this.addr,r),Mt(i,r);for(let o=0;o!==s;++o)n.setTexture3D(t[o]||Gc,r[o])}function Mg(e,t,n){let i=this.cache,s=t.length,r=qr(n,s);if(!St(i,r))e.uniform1iv(this.addr,r),Mt(i,r);for(let o=0;o!==s;++o)n.setTextureCube(t[o]||Vc,r[o])}function wg(e,t,n){let i=this.cache,s=t.length,r=qr(n,s);if(!St(i,r))e.uniform1iv(this.addr,r),Mt(i,r);for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||Hc,r[o])}function Tg(e){switch(e){case 5126:return ag;case 35664:return og;case 35665:return lg;case 35666:return hg;case 35674:return cg;case 35675:return dg;case 35676:return ug;case 5124:case 35670:return fg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return vg;case 36294:return _g;case 36295:return yg;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return Mg;case 36289:case 36303:case 36311:case 36292:return wg}}class Wc{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rg(t.type)}}class jc{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tg(t.type)}}class Xc{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,t[o.id],n)}}}var ol=/(\w+)(\])?(\[|\.)?/g;function Rc(e,t){e.seq.push(t),e.map[t.id]=t}function Eg(e,t,n){let i=e.name,s=i.length;ol.lastIndex=0;while(!0){let r=ol.exec(i),o=ol.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l)a=a|0;if(h===void 0||h==="["&&o+2===s){Rc(n,h===void 0?new Wc(a,e,t):new jc(a,e,t));break}else{let d=n.map[a];if(d===void 0)d=new Xc(a),Rc(n,d);n=d}}}class Fs{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);Eg(s,r,this)}}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let o=t[s],a=n[o.id];if(a.needsUpdate!==!1)o.setValue(e,a.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Cc(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Ag=37297,Rg=0;function Cg(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var kc=new Ve;function kg(e){Ye._getMatrix(kc,Ye.workingColorSpace,e);let t=`mat3( ${kc.elements.map((n)=>n.toFixed(4))} )`;switch(Ye.getTransfer(e)){case Ao:return[t,"LinearTransferOETF"];case dt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Pc(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+Cg(e.getShaderSource(t),a)}else return r}function Pg(e,t){let n=kg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function Ig(e,t){let n;switch(t){case Uh:n="Linear";break;case Nh:n="Reinhard";break;case Fh:n="Cineon";break;case Oh:n="ACESFilmic";break;case Hh:n="AgX";break;case Gh:n="Neutral";break;case Bh:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Zr=new D;function Dg(){Ye.getLuminanceCoefficients(Zr);let e=Zr.x.toFixed(4),t=Zr.y.toFixed(4),n=Zr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function zg(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ns).join(`
`)}function Lg(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function Ug(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),o=r.name,a=1;if(r.type===e.FLOAT_MAT2)a=2;if(r.type===e.FLOAT_MAT3)a=3;if(r.type===e.FLOAT_MAT4)a=4;n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function Ns(e){return e!==""}function Ic(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Dc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function ll(e){return e.replace(Ng,Og)}var Fg=new Map;function Og(e,t){let n=We[t];if(n===void 0){let i=Fg.get(t);if(i!==void 0)n=We[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw Error("Can not resolve #include <"+t+">")}return ll(n)}var Bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zc(e){return e.replace(Bg,Hg)}function Hg(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lc(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}function Gg(e){let t="SHADOWMAP_TYPE_BASIC";if(e.shadowMapType===Ga)t="SHADOWMAP_TYPE_PCF";else if(e.shadowMapType===mh)t="SHADOWMAP_TYPE_PCF_SOFT";else if(e.shadowMapType===wn)t="SHADOWMAP_TYPE_VSM";return t}function Vg(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Xi:case ci:t="ENVMAP_TYPE_CUBE";break;case bs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Wg(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case ci:t="ENVMAP_MODE_REFRACTION";break}return t}function jg(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Dh:t="ENVMAP_BLENDING_MULTIPLY";break;case zh:t="ENVMAP_BLENDING_MIX";break;case Lh:t="ENVMAP_BLENDING_ADD";break}return t}function Xg(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function Zg(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:o,fragmentShader:a}=n,l=Gg(n),h=Vg(n),c=Wg(n),d=jg(n),u=Xg(n),m=zg(n),y=Lg(r),_=s.createProgram(),p,f,E=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(Ns).join(`
`),p.length>0)p+=`
`;if(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(Ns).join(`
`),f.length>0)f+=`
`}else p=[Lc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Ns).join(`
`),f=[Lc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==_n?"#define TONE_MAPPING":"",n.toneMapping!==_n?We.tonemapping_pars_fragment:"",n.toneMapping!==_n?Ig("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,Pg("linearToOutputTexel",n.outputColorSpace),Dg(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ns).join(`
`);if(o=ll(o),o=Ic(o,n),o=Dc(o,n),a=ll(a),a=Ic(a,n),a=Dc(a,n),o=zc(o),a=zc(a),n.isRawShaderMaterial!==!0)E=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",n.glslVersion===Co?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Co?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f;let x=E+p+o,T=E+f+a,I=Cc(s,s.VERTEX_SHADER,x),R=Cc(s,s.FRAGMENT_SHADER,T);if(s.attachShader(_,I),s.attachShader(_,R),n.index0AttributeName!==void 0)s.bindAttribLocation(_,0,n.index0AttributeName);else if(n.morphTargets===!0)s.bindAttribLocation(_,0,"position");s.linkProgram(_);function P(C){if(e.debug.checkShaderErrors){let B=s.getProgramInfoLog(_)||"",V=s.getShaderInfoLog(I)||"",N=s.getShaderInfoLog(R)||"",K=B.trim(),W=V.trim(),te=N.trim(),A=!0,q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(A=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,_,I,R);else{let X=Pc(s,I,"vertex"),re=Pc(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+K+`
`+X+`
`+re)}else if(K!=="")console.warn("THREE.WebGLProgram: Program Info Log:",K);else if(W===""||te==="")q=!1;if(q)C.diagnostics={runnable:A,programLog:K,vertexShader:{log:W,prefix:p},fragmentShader:{log:te,prefix:f}}}s.deleteShader(I),s.deleteShader(R),O=new Fs(s,_),S=Ug(s,_)}let O;this.getUniforms=function(){if(O===void 0)P(this);return O};let S;this.getAttributes=function(){if(S===void 0)P(this);return S};let b=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(b===!1)b=s.getProgramParameter(_,Ag);return b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Rg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=I,this.fragmentShader=R,this}var qg=0;class Zc{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let{vertexShader:t,fragmentShader:n}=e,i=this._getShaderStage(t),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);if(r.has(i)===!1)r.add(i),i.usedTimes++;if(r.has(s)===!1)r.add(s),s.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new qc(e),t.set(e,n);return n}}class qc{constructor(e){this.id=qg++,this.code=e,this.usedTimes=0}}function Kg(e,t,n,i,s,r,o){let a=new Ps,l=new Zc,h=new Set,c=[],{logarithmicDepthBuffer:d,vertexTextures:u,precision:m}=s,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){if(h.add(S),S===0)return"uv";return`uv${S}`}function p(S,b,C,B,V){let N=B.fog,K=V.geometry,W=S.isMeshStandardMaterial?B.environment:null,te=(S.isMeshStandardMaterial?n:t).get(S.envMap||W),A=!!te&&te.mapping===bs?te.image.height:null,q=y[S.type];if(S.precision!==null){if(m=s.getMaxPrecision(S.precision),m!==S.precision)console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead.")}let X=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,re=X!==void 0?X.length:0,ie=0;if(K.morphAttributes.position!==void 0)ie=1;if(K.morphAttributes.normal!==void 0)ie=2;if(K.morphAttributes.color!==void 0)ie=3;let Ce,ue,F,J;if(q){let rt=Rn[q];Ce=rt.vertexShader,ue=rt.fragmentShader}else Ce=S.vertexShader,ue=S.fragmentShader,l.update(S),F=l.getVertexShaderID(S),J=l.getFragmentShaderID(S);let Q=e.getRenderTarget(),fe=e.state.buffers.depth.getReversed(),Ae=V.isInstancedMesh===!0,Re=V.isBatchedMesh===!0,le=!!S.map,w=!!S.matcap,Se=!!te,Ie=!!S.aoMap,ze=!!S.lightMap,me=!!S.bumpMap,et=!!S.normalMap,j=!!S.displacementMap,ne=!!S.emissiveMap,Le=!!S.metalnessMap,je=!!S.roughnessMap,$e=S.anisotropy>0,M=S.clearcoat>0,g=S.dispersion>0,U=S.iridescence>0,Y=S.sheen>0,se=S.transmission>0,Z=$e&&!!S.anisotropyMap,xe=M&&!!S.clearcoatMap,ce=M&&!!S.clearcoatNormalMap,Ee=M&&!!S.clearcoatRoughnessMap,Fe=U&&!!S.iridescenceMap,he=U&&!!S.iridescenceThicknessMap,_e=Y&&!!S.sheenColorMap,ke=Y&&!!S.sheenRoughnessMap,Pe=!!S.specularMap,ye=!!S.specularColorMap,Xe=!!S.specularIntensityMap,k=se&&!!S.transmissionMap,ge=se&&!!S.thicknessMap,de=!!S.gradientMap,Me=!!S.alphaMap,ae=S.alphaTest>0,ee=!!S.alphaHash,Te=!!S.extensions,He=_n;if(S.toneMapped){if(Q===null||Q.isXRRenderTarget===!0)He=e.toneMapping}let lt={shaderID:q,shaderType:S.type,shaderName:S.name,vertexShader:Ce,fragmentShader:ue,defines:S.defines,customVertexShaderID:F,customFragmentShaderID:J,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:Re,batchingColor:Re&&V._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&V.instanceColor!==null,instancingMorph:Ae&&V.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Q===null?e.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:As,alphaToCoverage:!!S.alphaToCoverage,map:le,matcap:w,envMap:Se,envMapMode:Se&&te.mapping,envMapCubeUVHeight:A,aoMap:Ie,lightMap:ze,bumpMap:me,normalMap:et,displacementMap:u&&j,emissiveMap:ne,normalMapObjectSpace:et&&S.normalMapType===nc,normalMapTangentSpace:et&&S.normalMapType===tc,metalnessMap:Le,roughnessMap:je,anisotropy:$e,anisotropyMap:Z,clearcoat:M,clearcoatMap:xe,clearcoatNormalMap:ce,clearcoatRoughnessMap:Ee,dispersion:g,iridescence:U,iridescenceMap:Fe,iridescenceThicknessMap:he,sheen:Y,sheenColorMap:_e,sheenRoughnessMap:ke,specularMap:Pe,specularColorMap:ye,specularIntensityMap:Xe,transmission:se,transmissionMap:k,thicknessMap:ge,gradientMap:de,opaque:S.transparent===!1&&S.blending===ys&&S.alphaToCoverage===!1,alphaMap:Me,alphaTest:ae,alphaHash:ee,combine:S.combine,mapUv:le&&_(S.map.channel),aoMapUv:Ie&&_(S.aoMap.channel),lightMapUv:ze&&_(S.lightMap.channel),bumpMapUv:me&&_(S.bumpMap.channel),normalMapUv:et&&_(S.normalMap.channel),displacementMapUv:j&&_(S.displacementMap.channel),emissiveMapUv:ne&&_(S.emissiveMap.channel),metalnessMapUv:Le&&_(S.metalnessMap.channel),roughnessMapUv:je&&_(S.roughnessMap.channel),anisotropyMapUv:Z&&_(S.anisotropyMap.channel),clearcoatMapUv:xe&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:ce&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:he&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:ke&&_(S.sheenRoughnessMap.channel),specularMapUv:Pe&&_(S.specularMap.channel),specularColorMapUv:ye&&_(S.specularColorMap.channel),specularIntensityMapUv:Xe&&_(S.specularIntensityMap.channel),transmissionMapUv:k&&_(S.transmissionMap.channel),thicknessMapUv:ge&&_(S.thicknessMap.channel),alphaMapUv:Me&&_(S.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(et||$e),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!K.attributes.uv&&(le||Me),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:fe,skinning:V.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:ie,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:He,decodeVideoTexture:le&&S.map.isVideoTexture===!0&&Ye.getTransfer(S.map.colorSpace)===dt,decodeVideoTextureEmissive:ne&&S.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(S.emissiveMap.colorSpace)===dt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Dt,flipSided:S.side===nn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Te&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&S.extensions.multiDraw===!0||Re)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return lt.vertexUv1s=h.has(1),lt.vertexUv2s=h.has(2),lt.vertexUv3s=h.has(3),h.clear(),lt}function f(S){let b=[];if(S.shaderID)b.push(S.shaderID);else b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID);if(S.defines!==void 0)for(let C in S.defines)b.push(C),b.push(S.defines[C]);if(S.isRawShaderMaterial===!1)E(b,S),x(b,S),b.push(e.outputColorSpace);return b.push(S.customProgramCacheKey),b.join()}function E(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function x(S,b){if(a.disableAll(),b.supportsVertexTextures)a.enable(0);if(b.instancing)a.enable(1);if(b.instancingColor)a.enable(2);if(b.instancingMorph)a.enable(3);if(b.matcap)a.enable(4);if(b.envMap)a.enable(5);if(b.normalMapObjectSpace)a.enable(6);if(b.normalMapTangentSpace)a.enable(7);if(b.clearcoat)a.enable(8);if(b.iridescence)a.enable(9);if(b.alphaTest)a.enable(10);if(b.vertexColors)a.enable(11);if(b.vertexAlphas)a.enable(12);if(b.vertexUv1s)a.enable(13);if(b.vertexUv2s)a.enable(14);if(b.vertexUv3s)a.enable(15);if(b.vertexTangents)a.enable(16);if(b.anisotropy)a.enable(17);if(b.alphaHash)a.enable(18);if(b.batching)a.enable(19);if(b.dispersion)a.enable(20);if(b.batchingColor)a.enable(21);if(b.gradientMap)a.enable(22);if(S.push(a.mask),a.disableAll(),b.fog)a.enable(0);if(b.useFog)a.enable(1);if(b.flatShading)a.enable(2);if(b.logarithmicDepthBuffer)a.enable(3);if(b.reversedDepthBuffer)a.enable(4);if(b.skinning)a.enable(5);if(b.morphTargets)a.enable(6);if(b.morphNormals)a.enable(7);if(b.morphColors)a.enable(8);if(b.premultipliedAlpha)a.enable(9);if(b.shadowMapEnabled)a.enable(10);if(b.doubleSided)a.enable(11);if(b.flipSided)a.enable(12);if(b.useDepthPacking)a.enable(13);if(b.dithering)a.enable(14);if(b.transmission)a.enable(15);if(b.sheen)a.enable(16);if(b.opaque)a.enable(17);if(b.pointsUvs)a.enable(18);if(b.decodeVideoTexture)a.enable(19);if(b.decodeVideoTextureEmissive)a.enable(20);if(b.alphaToCoverage)a.enable(21);S.push(a.mask)}function T(S){let b=y[S.type],C;if(b){let B=Rn[b];C=fc.clone(B.uniforms)}else C=S.uniforms;return C}function I(S,b){let C;for(let B=0,V=c.length;B<V;B++){let N=c[B];if(N.cacheKey===b){C=N,++C.usedTimes;break}}if(C===void 0)C=new Zg(e,b,S,r),c.push(C);return C}function R(S){if(--S.usedTimes===0){let b=c.indexOf(S);c[b]=c[c.length-1],c.pop(),S.destroy()}}function P(S){l.remove(S)}function O(){l.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:T,acquireProgram:I,releaseProgram:R,releaseShaderCache:P,programs:c,dispose:O}}function Yg(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);if(a===void 0)a={},e.set(o,a);return a}function i(o){e.delete(o)}function s(o,a,l){e.get(o)[a]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Jg(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Uc(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function Nc(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(d,u,m,y,_,p){let f=e[t];if(f===void 0)f={id:d.id,object:d,geometry:u,material:m,groupOrder:y,renderOrder:d.renderOrder,z:_,group:p},e[t]=f;else f.id=d.id,f.object=d,f.geometry=u,f.material=m,f.groupOrder=y,f.renderOrder=d.renderOrder,f.z=_,f.group=p;return t++,f}function a(d,u,m,y,_,p){let f=o(d,u,m,y,_,p);if(m.transmission>0)i.push(f);else if(m.transparent===!0)s.push(f);else n.push(f)}function l(d,u,m,y,_,p){let f=o(d,u,m,y,_,p);if(m.transmission>0)i.unshift(f);else if(m.transparent===!0)s.unshift(f);else n.unshift(f)}function h(d,u){if(n.length>1)n.sort(d||Jg);if(i.length>1)i.sort(u||Uc);if(s.length>1)s.sort(u||Uc)}function c(){for(let d=t,u=e.length;d<u;d++){let m=e[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:c,sort:h}}function $g(){let e=new WeakMap;function t(i,s){let r=e.get(i),o;if(r===void 0)o=new Nc,e.set(i,[o]);else if(s>=r.length)o=new Nc,r.push(o);else o=r[s];return o}function n(){e=new WeakMap}return{get:t,dispose:n}}function Qg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new D,color:new qe};break;case"SpotLight":n={position:new D,direction:new D,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new D,color:new qe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new D,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":n={color:new qe,position:new D,halfWidth:new D,halfHeight:new D};break}return e[t.id]=n,n}}}function ev(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var tv=0;function nv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function iv(e){let t=new Qg,n=ev(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new D);let s=new D,r=new ct,o=new ct;function a(h){let c=0,d=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let m=0,y=0,_=0,p=0,f=0,E=0,x=0,T=0,I=0,R=0,P=0;h.sort(nv);for(let S=0,b=h.length;S<b;S++){let C=h[S],{color:B,intensity:V,distance:N}=C,K=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)c+=B.r*V,d+=B.g*V,u+=B.b*V;else if(C.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(C.sh.coefficients[W],V);P++}else if(C.isDirectionalLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let te=C.shadow,A=n.get(C);A.shadowIntensity=te.intensity,A.shadowBias=te.bias,A.shadowNormalBias=te.normalBias,A.shadowRadius=te.radius,A.shadowMapSize=te.mapSize,i.directionalShadow[m]=A,i.directionalShadowMap[m]=K,i.directionalShadowMatrix[m]=C.shadow.matrix,E++}i.directional[m]=W,m++}else if(C.isSpotLight){let W=t.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(B).multiplyScalar(V),W.distance=N,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,i.spot[_]=W;let te=C.shadow;if(C.map){if(i.spotLightMap[I]=C.map,I++,te.updateMatrices(C),C.castShadow)R++}if(i.spotLightMatrix[_]=te.matrix,C.castShadow){let A=n.get(C);A.shadowIntensity=te.intensity,A.shadowBias=te.bias,A.shadowNormalBias=te.normalBias,A.shadowRadius=te.radius,A.shadowMapSize=te.mapSize,i.spotShadow[_]=A,i.spotShadowMap[_]=K,T++}_++}else if(C.isRectAreaLight){let W=t.get(C);W.color.copy(B).multiplyScalar(V),W.halfWidth.set(C.width*0.5,0,0),W.halfHeight.set(0,C.height*0.5,0),i.rectArea[p]=W,p++}else if(C.isPointLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){let te=C.shadow,A=n.get(C);A.shadowIntensity=te.intensity,A.shadowBias=te.bias,A.shadowNormalBias=te.normalBias,A.shadowRadius=te.radius,A.shadowMapSize=te.mapSize,A.shadowCameraNear=te.camera.near,A.shadowCameraFar=te.camera.far,i.pointShadow[y]=A,i.pointShadowMap[y]=K,i.pointShadowMatrix[y]=C.shadow.matrix,x++}i.point[y]=W,y++}else if(C.isHemisphereLight){let W=t.get(C);W.skyColor.copy(C.color).multiplyScalar(V),W.groundColor.copy(C.groundColor).multiplyScalar(V),i.hemi[f]=W,f++}}if(p>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2;else i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2;i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=u;let O=i.hash;if(O.directionalLength!==m||O.pointLength!==y||O.spotLength!==_||O.rectAreaLength!==p||O.hemiLength!==f||O.numDirectionalShadows!==E||O.numPointShadows!==x||O.numSpotShadows!==T||O.numSpotMaps!==I||O.numLightProbes!==P)i.directional.length=m,i.spot.length=_,i.rectArea.length=p,i.point.length=y,i.hemi.length=f,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=T+I-R,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=P,O.directionalLength=m,O.pointLength=y,O.spotLength=_,O.rectAreaLength=p,O.hemiLength=f,O.numDirectionalShadows=E,O.numPointShadows=x,O.numSpotShadows=T,O.numSpotMaps=I,O.numLightProbes=P,i.version=tv++}function l(h,c){let d=0,u=0,m=0,y=0,_=0,p=c.matrixWorldInverse;for(let f=0,E=h.length;f<E;f++){let x=h[f];if(x.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),d++}else if(x.isSpotLight){let T=i.spot[m];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),m++}else if(x.isRectAreaLight){let T=i.rectArea[y];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(p),o.identity(),r.copy(x.matrixWorld),r.premultiply(p),o.extractRotation(r),T.halfWidth.set(x.width*0.5,0,0),T.halfHeight.set(0,x.height*0.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),y++}else if(x.isPointLight){let T=i.point[u];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(p),u++}else if(x.isHemisphereLight){let T=i.hemi[_];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:i}}function Fc(e){let t=new iv(e),n=[],i=[];function s(c){h.camera=c,n.length=0,i.length=0}function r(c){n.push(c)}function o(c){i.push(c)}function a(){t.setup(n)}function l(c){t.setupView(n,c)}let h={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function sv(e){let t=new WeakMap;function n(s,r=0){let o=t.get(s),a;if(o===void 0)a=new Fc(e),t.set(s,[a]);else if(r>=o.length)a=new Fc(e),o.push(a);else a=o[r];return a}function i(){t=new WeakMap}return{get:n,dispose:i}}var rv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,av=`uniform sampler2D shadow_pass;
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
}`;function ov(e,t,n){let i=new Fr,s=new Ge,r=new Ge,o=new _t,a=new Oo({depthPacking:ec}),l=new Bo,h={},c=n.maxTextureSize,d={[$n]:nn,[nn]:$n,[Dt]:Dt},u=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:rv,fragmentShader:av}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let y=new qt;y.setAttribute("position",new st(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let _=new bt(y,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ga;let f=this.type;this.render=function(R,P,O){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(R.length===0)return;let S=e.getRenderTarget(),b=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),B=e.state;if(B.setBlending(Qn),B.buffers.depth.getReversed()===!0)B.buffers.color.setClear(0,0,0,0);else B.buffers.color.setClear(1,1,1,1);B.buffers.depth.setTest(!0),B.setScissorTest(!1);let V=f!==wn&&this.type===wn,N=f===wn&&this.type!==wn;for(let K=0,W=R.length;K<W;K++){let te=R[K],A=te.shadow;if(A===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);let q=A.getFrameExtents();if(s.multiply(q),r.copy(A.mapSize),s.x>c||s.y>c){if(s.x>c)r.x=Math.floor(c/q.x),s.x=r.x*q.x,A.mapSize.x=r.x;if(s.y>c)r.y=Math.floor(c/q.y),s.y=r.y*q.y,A.mapSize.y=r.y}if(A.map===null||V===!0||N===!0){let re=this.type!==wn?{minFilter:Ki,magFilter:Ki}:{};if(A.map!==null)A.map.dispose();A.map=new Fn(s.x,s.y,re),A.map.texture.name=te.name+".shadowMap",A.camera.updateProjectionMatrix()}e.setRenderTarget(A.map),e.clear();let X=A.getViewportCount();for(let re=0;re<X;re++){let ie=A.getViewport(re);o.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),B.viewport(o),A.updateMatrices(te,re),i=A.getFrustum(),T(P,O,A.camera,te,this.type)}if(A.isPointLightShadow!==!0&&this.type===wn)E(A,O);A.needsUpdate=!1}f=this.type,p.needsUpdate=!1,e.setRenderTarget(S,b,C)};function E(R,P){let O=t.update(_);if(u.defines.VSM_SAMPLES!==R.blurSamples)u.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0;if(R.mapPass===null)R.mapPass=new Fn(s.x,s.y);u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,e.setRenderTarget(R.mapPass),e.clear(),e.renderBufferDirect(P,null,O,u,_,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,e.setRenderTarget(R.map),e.clear(),e.renderBufferDirect(P,null,O,m,_,null)}function x(R,P,O,S){let b=null,C=O.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(C!==void 0)b=C;else if(b=O.isPointLight===!0?l:a,e.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let B=b.uuid,V=P.uuid,N=h[B];if(N===void 0)N={},h[B]=N;let K=N[V];if(K===void 0)K=b.clone(),N[V]=K,P.addEventListener("dispose",I);b=K}if(b.visible=P.visible,b.wireframe=P.wireframe,S===wn)b.side=P.shadowSide!==null?P.shadowSide:P.side;else b.side=P.shadowSide!==null?P.shadowSide:d[P.side];if(b.alphaMap=P.alphaMap,b.alphaTest=P.alphaToCoverage===!0?0.5:P.alphaTest,b.map=P.map,b.clipShadows=P.clipShadows,b.clippingPlanes=P.clippingPlanes,b.clipIntersection=P.clipIntersection,b.displacementMap=P.displacementMap,b.displacementScale=P.displacementScale,b.displacementBias=P.displacementBias,b.wireframeLinewidth=P.wireframeLinewidth,b.linewidth=P.linewidth,O.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let B=e.properties.get(b);B.light=O}return b}function T(R,P,O,S,b){if(R.visible===!1)return;if(R.layers.test(P.layers)&&(R.isMesh||R.isLine||R.isPoints)){if((R.castShadow||R.receiveShadow&&b===wn)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,R.matrixWorld);let V=t.update(R),N=R.material;if(Array.isArray(N)){let K=V.groups;for(let W=0,te=K.length;W<te;W++){let A=K[W],q=N[A.materialIndex];if(q&&q.visible){let X=x(R,q,S,b);R.onBeforeShadow(e,R,P,O,V,X,A),e.renderBufferDirect(O,null,V,X,R,A),R.onAfterShadow(e,R,P,O,V,X,A)}}}else if(N.visible){let K=x(R,N,S,b);R.onBeforeShadow(e,R,P,O,V,K,null),e.renderBufferDirect(O,null,V,K,R,null),R.onAfterShadow(e,R,P,O,V,K,null)}}}let B=R.children;for(let V=0,N=B.length;V<N;V++)T(B[V],P,O,S,b)}function I(R){R.target.removeEventListener("dispose",I);for(let O in h){let S=h[O],b=R.target.uuid;if(b in S)S[b].dispose(),delete S[b]}}}var lv={[yr]:xr,[br]:ji,[Sr]:wr,[xs]:Mr,[xr]:yr,[ji]:br,[wr]:Sr,[Mr]:xs};function hv(e,t){function n(){let k=!1,ge=new _t,de=null,Me=new _t(0,0,0,0);return{setMask:function(ae){if(de!==ae&&!k)e.colorMask(ae,ae,ae,ae),de=ae},setLocked:function(ae){k=ae},setClear:function(ae,ee,Te,He,lt){if(lt===!0)ae*=He,ee*=He,Te*=He;if(ge.set(ae,ee,Te,He),Me.equals(ge)===!1)e.clearColor(ae,ee,Te,He),Me.copy(ge)},reset:function(){k=!1,de=null,Me.set(-1,0,0,0)}}}function i(){let k=!1,ge=!1,de=null,Me=null,ae=null;return{setReversed:function(ee){if(ge!==ee){let Te=t.get("EXT_clip_control");if(ee)Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT);else Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT);ge=ee;let He=ae;ae=null,this.setClear(He)}},getReversed:function(){return ge},setTest:function(ee){if(ee)Q(e.DEPTH_TEST);else fe(e.DEPTH_TEST)},setMask:function(ee){if(de!==ee&&!k)e.depthMask(ee),de=ee},setFunc:function(ee){if(ge)ee=lv[ee];if(Me!==ee){switch(ee){case yr:e.depthFunc(e.NEVER);break;case xr:e.depthFunc(e.ALWAYS);break;case br:e.depthFunc(e.LESS);break;case xs:e.depthFunc(e.LEQUAL);break;case Sr:e.depthFunc(e.EQUAL);break;case Mr:e.depthFunc(e.GEQUAL);break;case ji:e.depthFunc(e.GREATER);break;case wr:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Me=ee}},setLocked:function(ee){k=ee},setClear:function(ee){if(ae!==ee){if(ge)ee=1-ee;e.clearDepth(ee),ae=ee}},reset:function(){k=!1,de=null,Me=null,ae=null,ge=!1}}}function s(){let k=!1,ge=null,de=null,Me=null,ae=null,ee=null,Te=null,He=null,lt=null;return{setTest:function(rt){if(!k)if(rt)Q(e.STENCIL_TEST);else fe(e.STENCIL_TEST)},setMask:function(rt){if(ge!==rt&&!k)e.stencilMask(rt),ge=rt},setFunc:function(rt,Sn,Mn){if(de!==rt||Me!==Sn||ae!==Mn)e.stencilFunc(rt,Sn,Mn),de=rt,Me=Sn,ae=Mn},setOp:function(rt,Sn,Mn){if(ee!==rt||Te!==Sn||He!==Mn)e.stencilOp(rt,Sn,Mn),ee=rt,Te=Sn,He=Mn},setLocked:function(rt){k=rt},setClear:function(rt){if(lt!==rt)e.clearStencil(rt),lt=rt},reset:function(){k=!1,ge=null,de=null,Me=null,ae=null,ee=null,Te=null,He=null,lt=null}}}let r=new n,o=new i,a=new s,l=new WeakMap,h=new WeakMap,c={},d={},u=new WeakMap,m=[],y=null,_=!1,p=null,f=null,E=null,x=null,T=null,I=null,R=null,P=new qe(0,0,0),O=0,S=!1,b=null,C=null,B=null,V=null,N=null,K=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,te=0,A=e.getParameter(e.VERSION);if(A.indexOf("WebGL")!==-1)te=parseFloat(/^WebGL (\d)/.exec(A)[1]),W=te>=1;else if(A.indexOf("OpenGL ES")!==-1)te=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),W=te>=2;let q=null,X={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),Ce=new _t().fromArray(re),ue=new _t().fromArray(ie);function F(k,ge,de,Me){let ae=new Uint8Array(4),ee=e.createTexture();e.bindTexture(k,ee),e.texParameteri(k,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(k,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Te=0;Te<de;Te++)if(k===e.TEXTURE_3D||k===e.TEXTURE_2D_ARRAY)e.texImage3D(ge,0,e.RGBA,1,1,Me,0,e.RGBA,e.UNSIGNED_BYTE,ae);else e.texImage2D(ge+Te,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ae);return ee}let J={};J[e.TEXTURE_2D]=F(e.TEXTURE_2D,e.TEXTURE_2D,1),J[e.TEXTURE_CUBE_MAP]=F(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[e.TEXTURE_2D_ARRAY]=F(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),J[e.TEXTURE_3D]=F(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(e.DEPTH_TEST),o.setFunc(xs),me(!1),et(Ha),Q(e.CULL_FACE),Ie(Qn);function Q(k){if(c[k]!==!0)e.enable(k),c[k]=!0}function fe(k){if(c[k]!==!1)e.disable(k),c[k]=!1}function Ae(k,ge){if(d[k]!==ge){if(e.bindFramebuffer(k,ge),d[k]=ge,k===e.DRAW_FRAMEBUFFER)d[e.FRAMEBUFFER]=ge;if(k===e.FRAMEBUFFER)d[e.DRAW_FRAMEBUFFER]=ge;return!0}return!1}function Re(k,ge){let de=m,Me=!1;if(k){if(de=u.get(ge),de===void 0)de=[],u.set(ge,de);let ae=k.textures;if(de.length!==ae.length||de[0]!==e.COLOR_ATTACHMENT0){for(let ee=0,Te=ae.length;ee<Te;ee++)de[ee]=e.COLOR_ATTACHMENT0+ee;de.length=ae.length,Me=!0}}else if(de[0]!==e.BACK)de[0]=e.BACK,Me=!0;if(Me)e.drawBuffers(de)}function le(k){if(y!==k)return e.useProgram(k),y=k,!0;return!1}let w={[Wi]:e.FUNC_ADD,[gh]:e.FUNC_SUBTRACT,[vh]:e.FUNC_REVERSE_SUBTRACT};w[_h]=e.MIN,w[yh]=e.MAX;let Se={[xh]:e.ZERO,[vr]:e.ONE,[bh]:e.SRC_COLOR,[Mh]:e.SRC_ALPHA,[Rh]:e.SRC_ALPHA_SATURATE,[Eh]:e.DST_COLOR,[wh]:e.DST_ALPHA,[Sh]:e.ONE_MINUS_SRC_COLOR,[_r]:e.ONE_MINUS_SRC_ALPHA,[Ah]:e.ONE_MINUS_DST_COLOR,[Th]:e.ONE_MINUS_DST_ALPHA,[Ch]:e.CONSTANT_COLOR,[kh]:e.ONE_MINUS_CONSTANT_COLOR,[Ph]:e.CONSTANT_ALPHA,[Ih]:e.ONE_MINUS_CONSTANT_ALPHA};function Ie(k,ge,de,Me,ae,ee,Te,He,lt,rt){if(k===Qn){if(_===!0)fe(e.BLEND),_=!1;return}if(_===!1)Q(e.BLEND),_=!0;if(k!==gr){if(k!==p||rt!==S){if(f!==Wi||T!==Wi)e.blendEquation(e.FUNC_ADD),f=Wi,T=Wi;if(rt)switch(k){case ys:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Va:e.blendFunc(e.ONE,e.ONE);break;case Wa:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ja:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ys:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Va:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Wa:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ja:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}E=null,x=null,I=null,R=null,P.set(0,0,0),O=0,p=k,S=rt}return}if(ae=ae||ge,ee=ee||de,Te=Te||Me,ge!==f||ae!==T)e.blendEquationSeparate(w[ge],w[ae]),f=ge,T=ae;if(de!==E||Me!==x||ee!==I||Te!==R)e.blendFuncSeparate(Se[de],Se[Me],Se[ee],Se[Te]),E=de,x=Me,I=ee,R=Te;if(He.equals(P)===!1||lt!==O)e.blendColor(He.r,He.g,He.b,lt),P.copy(He),O=lt;p=k,S=!1}function ze(k,ge){k.side===Dt?fe(e.CULL_FACE):Q(e.CULL_FACE);let de=k.side===nn;if(ge)de=!de;me(de),k.blending===ys&&k.transparent===!1?Ie(Qn):Ie(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Me=k.stencilWrite;if(a.setTest(Me),Me)a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass);ne(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Q(e.SAMPLE_ALPHA_TO_COVERAGE):fe(e.SAMPLE_ALPHA_TO_COVERAGE)}function me(k){if(b!==k){if(k)e.frontFace(e.CW);else e.frontFace(e.CCW);b=k}}function et(k){if(k!==fh){if(Q(e.CULL_FACE),k!==C)if(k===Ha)e.cullFace(e.BACK);else if(k===ph)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else fe(e.CULL_FACE);C=k}function j(k){if(k!==B){if(W)e.lineWidth(k);B=k}}function ne(k,ge,de){if(k){if(Q(e.POLYGON_OFFSET_FILL),V!==ge||N!==de)e.polygonOffset(ge,de),V=ge,N=de}else fe(e.POLYGON_OFFSET_FILL)}function Le(k){if(k)Q(e.SCISSOR_TEST);else fe(e.SCISSOR_TEST)}function je(k){if(k===void 0)k=e.TEXTURE0+K-1;if(q!==k)e.activeTexture(k),q=k}function $e(k,ge,de){if(de===void 0)if(q===null)de=e.TEXTURE0+K-1;else de=q;let Me=X[de];if(Me===void 0)Me={type:void 0,texture:void 0},X[de]=Me;if(Me.type!==k||Me.texture!==ge){if(q!==de)e.activeTexture(de),q=de;e.bindTexture(k,ge||J[k]),Me.type=k,Me.texture=ge}}function M(){let k=X[q];if(k!==void 0&&k.type!==void 0)e.bindTexture(k.type,null),k.type=void 0,k.texture=void 0}function g(){try{e.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function U(){try{e.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Y(){try{e.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function se(){try{e.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{e.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xe(){try{e.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ce(){try{e.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ee(){try{e.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Fe(){try{e.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function he(){try{e.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _e(k){if(Ce.equals(k)===!1)e.scissor(k.x,k.y,k.z,k.w),Ce.copy(k)}function ke(k){if(ue.equals(k)===!1)e.viewport(k.x,k.y,k.z,k.w),ue.copy(k)}function Pe(k,ge){let de=h.get(ge);if(de===void 0)de=new WeakMap,h.set(ge,de);let Me=de.get(k);if(Me===void 0)Me=e.getUniformBlockIndex(ge,k.name),de.set(k,Me)}function ye(k,ge){let Me=h.get(ge).get(k);if(l.get(ge)!==Me)e.uniformBlockBinding(ge,Me,k.__bindingPointIndex),l.set(ge,Me)}function Xe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),c={},q=null,X={},d={},u=new WeakMap,m=[],y=null,_=!1,p=null,f=null,E=null,x=null,T=null,I=null,R=null,P=new qe(0,0,0),O=0,S=!1,b=null,C=null,B=null,V=null,N=null,Ce.set(0,0,e.canvas.width,e.canvas.height),ue.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:fe,bindFramebuffer:Ae,drawBuffers:Re,useProgram:le,setBlending:Ie,setMaterial:ze,setFlipSided:me,setCullFace:et,setLineWidth:j,setPolygonOffset:ne,setScissorTest:Le,activeTexture:je,bindTexture:$e,unbindTexture:M,compressedTexImage2D:g,compressedTexImage3D:U,texImage2D:Fe,texImage3D:he,updateUBOMapping:Pe,uniformBlockBinding:ye,texStorage2D:ce,texStorage3D:Ee,texSubImage2D:Y,texSubImage3D:se,compressedTexSubImage2D:Z,compressedTexSubImage3D:xe,scissor:_e,viewport:ke,reset:Xe}}function cv(e,t,n,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ge,c=new WeakMap,d,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(M){}function y(M,g){return m?new OffscreenCanvas(M,g):Gi("canvas")}function _(M,g,U){let Y=1,se=$e(M);if(se.width>U||se.height>U)Y=U/Math.max(se.width,se.height);if(Y<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let Z=Math.floor(Y*se.width),xe=Math.floor(Y*se.height);if(d===void 0)d=y(Z,xe);let ce=g?y(Z,xe):d;return ce.width=Z,ce.height=xe,ce.getContext("2d").drawImage(M,0,0,Z,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Z+"x"+xe+")."),ce}else{if("data"in M)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+").");return M}return M}function p(M){return M.generateMipmaps}function f(M){e.generateMipmap(M)}function E(M){if(M.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(M.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function x(M,g,U,Y,se=!1){if(M!==null){if(e[M]!==void 0)return e[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let Z=g;if(g===e.RED){if(U===e.FLOAT)Z=e.R32F;if(U===e.HALF_FLOAT)Z=e.R16F;if(U===e.UNSIGNED_BYTE)Z=e.R8}if(g===e.RED_INTEGER){if(U===e.UNSIGNED_BYTE)Z=e.R8UI;if(U===e.UNSIGNED_SHORT)Z=e.R16UI;if(U===e.UNSIGNED_INT)Z=e.R32UI;if(U===e.BYTE)Z=e.R8I;if(U===e.SHORT)Z=e.R16I;if(U===e.INT)Z=e.R32I}if(g===e.RG){if(U===e.FLOAT)Z=e.RG32F;if(U===e.HALF_FLOAT)Z=e.RG16F;if(U===e.UNSIGNED_BYTE)Z=e.RG8}if(g===e.RG_INTEGER){if(U===e.UNSIGNED_BYTE)Z=e.RG8UI;if(U===e.UNSIGNED_SHORT)Z=e.RG16UI;if(U===e.UNSIGNED_INT)Z=e.RG32UI;if(U===e.BYTE)Z=e.RG8I;if(U===e.SHORT)Z=e.RG16I;if(U===e.INT)Z=e.RG32I}if(g===e.RGB_INTEGER){if(U===e.UNSIGNED_BYTE)Z=e.RGB8UI;if(U===e.UNSIGNED_SHORT)Z=e.RGB16UI;if(U===e.UNSIGNED_INT)Z=e.RGB32UI;if(U===e.BYTE)Z=e.RGB8I;if(U===e.SHORT)Z=e.RGB16I;if(U===e.INT)Z=e.RGB32I}if(g===e.RGBA_INTEGER){if(U===e.UNSIGNED_BYTE)Z=e.RGBA8UI;if(U===e.UNSIGNED_SHORT)Z=e.RGBA16UI;if(U===e.UNSIGNED_INT)Z=e.RGBA32UI;if(U===e.BYTE)Z=e.RGBA8I;if(U===e.SHORT)Z=e.RGBA16I;if(U===e.INT)Z=e.RGBA32I}if(g===e.RGB){if(U===e.UNSIGNED_INT_5_9_9_9_REV)Z=e.RGB9_E5;if(U===e.UNSIGNED_INT_10F_11F_11F_REV)Z=e.R11F_G11F_B10F}if(g===e.RGBA){let xe=se?Ao:Ye.getTransfer(Y);if(U===e.FLOAT)Z=e.RGBA32F;if(U===e.HALF_FLOAT)Z=e.RGBA16F;if(U===e.UNSIGNED_BYTE)Z=xe===dt?e.SRGB8_ALPHA8:e.RGBA8;if(U===e.UNSIGNED_SHORT_4_4_4_4)Z=e.RGBA4;if(U===e.UNSIGNED_SHORT_5_5_5_1)Z=e.RGB5_A1}if(Z===e.R16F||Z===e.R32F||Z===e.RG16F||Z===e.RG32F||Z===e.RGBA16F||Z===e.RGBA32F)t.get("EXT_color_buffer_float");return Z}function T(M,g){let U;if(M){if(g===null||g===Ji||g===$i)U=e.DEPTH24_STENCIL8;else if(g===En)U=e.DEPTH32F_STENCIL8;else if(g===Ms)U=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(g===null||g===Ji||g===$i)U=e.DEPTH_COMPONENT24;else if(g===En)U=e.DEPTH_COMPONENT32F;else if(g===Ms)U=e.DEPTH_COMPONENT16;return U}function I(M,g){if(p(M)===!0||M.isFramebufferTexture&&M.minFilter!==Ki&&M.minFilter!==Tn)return Math.log2(Math.max(g.width,g.height))+1;else if(M.mipmaps!==void 0&&M.mipmaps.length>0)return M.mipmaps.length;else if(M.isCompressedTexture&&Array.isArray(M.image))return g.mipmaps.length;else return 1}function R(M){let g=M.target;if(g.removeEventListener("dispose",R),O(g),g.isVideoTexture)c.delete(g)}function P(M){let g=M.target;g.removeEventListener("dispose",P),b(g)}function O(M){let g=i.get(M);if(g.__webglInit===void 0)return;let U=M.source,Y=u.get(U);if(Y){let se=Y[g.__cacheKey];if(se.usedTimes--,se.usedTimes===0)S(M);if(Object.keys(Y).length===0)u.delete(U)}i.remove(M)}function S(M){let g=i.get(M);e.deleteTexture(g.__webglTexture);let U=M.source,Y=u.get(U);delete Y[g.__cacheKey],o.memory.textures--}function b(M){let g=i.get(M);if(M.depthTexture)M.depthTexture.dispose(),i.remove(M.depthTexture);if(M.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(g.__webglFramebuffer[Y]))for(let se=0;se<g.__webglFramebuffer[Y].length;se++)e.deleteFramebuffer(g.__webglFramebuffer[Y][se]);else e.deleteFramebuffer(g.__webglFramebuffer[Y]);if(g.__webglDepthbuffer)e.deleteRenderbuffer(g.__webglDepthbuffer[Y])}else{if(Array.isArray(g.__webglFramebuffer))for(let Y=0;Y<g.__webglFramebuffer.length;Y++)e.deleteFramebuffer(g.__webglFramebuffer[Y]);else e.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer)e.deleteRenderbuffer(g.__webglDepthbuffer);if(g.__webglMultisampledFramebuffer)e.deleteFramebuffer(g.__webglMultisampledFramebuffer);if(g.__webglColorRenderbuffer){for(let Y=0;Y<g.__webglColorRenderbuffer.length;Y++)if(g.__webglColorRenderbuffer[Y])e.deleteRenderbuffer(g.__webglColorRenderbuffer[Y])}if(g.__webglDepthRenderbuffer)e.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let U=M.textures;for(let Y=0,se=U.length;Y<se;Y++){let Z=i.get(U[Y]);if(Z.__webglTexture)e.deleteTexture(Z.__webglTexture),o.memory.textures--;i.remove(U[Y])}i.remove(M)}let C=0;function B(){C=0}function V(){let M=C;if(M>=s.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+s.maxTextures);return C+=1,M}function N(M){let g=[];return g.push(M.wrapS),g.push(M.wrapT),g.push(M.wrapR||0),g.push(M.magFilter),g.push(M.minFilter),g.push(M.anisotropy),g.push(M.internalFormat),g.push(M.format),g.push(M.type),g.push(M.generateMipmaps),g.push(M.premultiplyAlpha),g.push(M.flipY),g.push(M.unpackAlignment),g.push(M.colorSpace),g.join()}function K(M,g){let U=i.get(M);if(M.isVideoTexture)Le(M);if(M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&U.__version!==M.version){let Y=M.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(U,M,g);return}}else if(M.isExternalTexture)U.__webglTexture=M.sourceTexture?M.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,U.__webglTexture,e.TEXTURE0+g)}function W(M,g){let U=i.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&U.__version!==M.version){J(U,M,g);return}n.bindTexture(e.TEXTURE_2D_ARRAY,U.__webglTexture,e.TEXTURE0+g)}function te(M,g){let U=i.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&U.__version!==M.version){J(U,M,g);return}n.bindTexture(e.TEXTURE_3D,U.__webglTexture,e.TEXTURE0+g)}function A(M,g){let U=i.get(M);if(M.version>0&&U.__version!==M.version){Q(U,M,g);return}n.bindTexture(e.TEXTURE_CUBE_MAP,U.__webglTexture,e.TEXTURE0+g)}let q={[qi]:e.REPEAT,[Vh]:e.CLAMP_TO_EDGE,[Wh]:e.MIRRORED_REPEAT},X={[Ki]:e.NEAREST,[jh]:e.NEAREST_MIPMAP_NEAREST,[Ss]:e.NEAREST_MIPMAP_LINEAR,[Tn]:e.LINEAR,[Er]:e.LINEAR_MIPMAP_NEAREST,[Yi]:e.LINEAR_MIPMAP_LINEAR},re={[ic]:e.NEVER,[hc]:e.ALWAYS,[sc]:e.LESS,[Ro]:e.LEQUAL,[rc]:e.EQUAL,[lc]:e.GEQUAL,[ac]:e.GREATER,[oc]:e.NOTEQUAL};function ie(M,g){if(g.type===En&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===Tn||g.magFilter===Er||g.magFilter===Ss||g.magFilter===Yi||g.minFilter===Tn||g.minFilter===Er||g.minFilter===Ss||g.minFilter===Yi))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(M,e.TEXTURE_WRAP_S,q[g.wrapS]),e.texParameteri(M,e.TEXTURE_WRAP_T,q[g.wrapT]),M===e.TEXTURE_3D||M===e.TEXTURE_2D_ARRAY)e.texParameteri(M,e.TEXTURE_WRAP_R,q[g.wrapR]);if(e.texParameteri(M,e.TEXTURE_MAG_FILTER,X[g.magFilter]),e.texParameteri(M,e.TEXTURE_MIN_FILTER,X[g.minFilter]),g.compareFunction)e.texParameteri(M,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(M,e.TEXTURE_COMPARE_FUNC,re[g.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Ki)return;if(g.minFilter!==Ss&&g.minFilter!==Yi)return;if(g.type===En&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||i.get(g).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");e.texParameterf(M,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),i.get(g).__currentAnisotropy=g.anisotropy}}}function Ce(M,g){let U=!1;if(M.__webglInit===void 0)M.__webglInit=!0,g.addEventListener("dispose",R);let Y=g.source,se=u.get(Y);if(se===void 0)se={},u.set(Y,se);let Z=N(g);if(Z!==M.__cacheKey){if(se[Z]===void 0)se[Z]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,U=!0;se[Z].usedTimes++;let xe=se[M.__cacheKey];if(xe!==void 0){if(se[M.__cacheKey].usedTimes--,xe.usedTimes===0)S(g)}M.__cacheKey=Z,M.__webglTexture=se[Z].texture}return U}function ue(M,g,U){return Math.floor(Math.floor(M/U)/g)}function F(M,g,U,Y){let Z=M.updateRanges;if(Z.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,g.width,g.height,U,Y,g.data);else{Z.sort((he,_e)=>he.start-_e.start);let xe=0;for(let he=1;he<Z.length;he++){let _e=Z[xe],ke=Z[he],Pe=_e.start+_e.count,ye=ue(ke.start,g.width,4),Xe=ue(_e.start,g.width,4);if(ke.start<=Pe+1&&ye===Xe&&ue(ke.start+ke.count-1,g.width,4)===ye)_e.count=Math.max(_e.count,ke.start+ke.count-_e.start);else++xe,Z[xe]=ke}Z.length=xe+1;let ce=e.getParameter(e.UNPACK_ROW_LENGTH),Ee=e.getParameter(e.UNPACK_SKIP_PIXELS),Fe=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,g.width);for(let he=0,_e=Z.length;he<_e;he++){let ke=Z[he],Pe=Math.floor(ke.start/4),ye=Math.ceil(ke.count/4),Xe=Pe%g.width,k=Math.floor(Pe/g.width),ge=ye,de=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Xe),e.pixelStorei(e.UNPACK_SKIP_ROWS,k),n.texSubImage2D(e.TEXTURE_2D,0,Xe,k,ge,1,U,Y,g.data)}M.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ce),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ee),e.pixelStorei(e.UNPACK_SKIP_ROWS,Fe)}}function J(M,g,U){let Y=e.TEXTURE_2D;if(g.isDataArrayTexture||g.isCompressedArrayTexture)Y=e.TEXTURE_2D_ARRAY;if(g.isData3DTexture)Y=e.TEXTURE_3D;let se=Ce(M,g),Z=g.source;n.bindTexture(Y,M.__webglTexture,e.TEXTURE0+U);let xe=i.get(Z);if(Z.version!==xe.__version||se===!0){n.activeTexture(e.TEXTURE0+U);let ce=Ye.getPrimaries(Ye.workingColorSpace),Ee=g.colorSpace===di?null:Ye.getPrimaries(g.colorSpace),Fe=g.colorSpace===di||ce===Ee?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let he=_(g.image,!1,s.maxTextureSize);he=je(g,he);let _e=r.convert(g.format,g.colorSpace),ke=r.convert(g.type),Pe=x(g.internalFormat,_e,ke,g.colorSpace,g.isVideoTexture);ie(Y,g);let ye,Xe=g.mipmaps,k=g.isVideoTexture!==!0,ge=xe.__version===void 0||se===!0,de=Z.dataReady,Me=I(g,he);if(g.isDepthTexture){if(Pe=T(g.format===Ts,g.type),ge)if(k)n.texStorage2D(e.TEXTURE_2D,1,Pe,he.width,he.height);else n.texImage2D(e.TEXTURE_2D,0,Pe,he.width,he.height,0,_e,ke,null)}else if(g.isDataTexture)if(Xe.length>0){if(k&&ge)n.texStorage2D(e.TEXTURE_2D,Me,Pe,Xe[0].width,Xe[0].height);for(let ae=0,ee=Xe.length;ae<ee;ae++)if(ye=Xe[ae],k){if(de)n.texSubImage2D(e.TEXTURE_2D,ae,0,0,ye.width,ye.height,_e,ke,ye.data)}else n.texImage2D(e.TEXTURE_2D,ae,Pe,ye.width,ye.height,0,_e,ke,ye.data);g.generateMipmaps=!1}else if(k){if(ge)n.texStorage2D(e.TEXTURE_2D,Me,Pe,he.width,he.height);if(de)F(g,he,_e,ke)}else n.texImage2D(e.TEXTURE_2D,0,Pe,he.width,he.height,0,_e,ke,he.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){if(k&&ge)n.texStorage3D(e.TEXTURE_2D_ARRAY,Me,Pe,Xe[0].width,Xe[0].height,he.depth);for(let ae=0,ee=Xe.length;ae<ee;ae++)if(ye=Xe[ae],g.format!==sn)if(_e!==null)if(k){if(de)if(g.layerUpdates.size>0){let Te=tl(ye.width,ye.height,g.format,g.type);for(let He of g.layerUpdates){let lt=ye.data.subarray(He*Te/ye.data.BYTES_PER_ELEMENT,(He+1)*Te/ye.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ae,0,0,He,ye.width,ye.height,1,_e,lt)}g.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ae,0,0,0,ye.width,ye.height,he.depth,_e,ye.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ae,Pe,ye.width,ye.height,he.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(k){if(de)n.texSubImage3D(e.TEXTURE_2D_ARRAY,ae,0,0,0,ye.width,ye.height,he.depth,_e,ke,ye.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,ae,Pe,ye.width,ye.height,he.depth,0,_e,ke,ye.data)}else{if(k&&ge)n.texStorage2D(e.TEXTURE_2D,Me,Pe,Xe[0].width,Xe[0].height);for(let ae=0,ee=Xe.length;ae<ee;ae++)if(ye=Xe[ae],g.format!==sn)if(_e!==null)if(k){if(de)n.compressedTexSubImage2D(e.TEXTURE_2D,ae,0,0,ye.width,ye.height,_e,ye.data)}else n.compressedTexImage2D(e.TEXTURE_2D,ae,Pe,ye.width,ye.height,0,ye.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(k){if(de)n.texSubImage2D(e.TEXTURE_2D,ae,0,0,ye.width,ye.height,_e,ke,ye.data)}else n.texImage2D(e.TEXTURE_2D,ae,Pe,ye.width,ye.height,0,_e,ke,ye.data)}else if(g.isDataArrayTexture)if(k){if(ge)n.texStorage3D(e.TEXTURE_2D_ARRAY,Me,Pe,he.width,he.height,he.depth);if(de)if(g.layerUpdates.size>0){let ae=tl(he.width,he.height,g.format,g.type);for(let ee of g.layerUpdates){let Te=he.data.subarray(ee*ae/he.data.BYTES_PER_ELEMENT,(ee+1)*ae/he.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ee,he.width,he.height,1,_e,ke,Te)}g.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,_e,ke,he.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Pe,he.width,he.height,he.depth,0,_e,ke,he.data);else if(g.isData3DTexture)if(k){if(ge)n.texStorage3D(e.TEXTURE_3D,Me,Pe,he.width,he.height,he.depth);if(de)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,_e,ke,he.data)}else n.texImage3D(e.TEXTURE_3D,0,Pe,he.width,he.height,he.depth,0,_e,ke,he.data);else if(g.isFramebufferTexture){if(ge)if(k)n.texStorage2D(e.TEXTURE_2D,Me,Pe,he.width,he.height);else{let ae=he.width,ee=he.height;for(let Te=0;Te<Me;Te++)n.texImage2D(e.TEXTURE_2D,Te,Pe,ae,ee,0,_e,ke,null),ae>>=1,ee>>=1}}else if(Xe.length>0){if(k&&ge){let ae=$e(Xe[0]);n.texStorage2D(e.TEXTURE_2D,Me,Pe,ae.width,ae.height)}for(let ae=0,ee=Xe.length;ae<ee;ae++)if(ye=Xe[ae],k){if(de)n.texSubImage2D(e.TEXTURE_2D,ae,0,0,_e,ke,ye)}else n.texImage2D(e.TEXTURE_2D,ae,Pe,_e,ke,ye);g.generateMipmaps=!1}else if(k){if(ge){let ae=$e(he);n.texStorage2D(e.TEXTURE_2D,Me,Pe,ae.width,ae.height)}if(de)n.texSubImage2D(e.TEXTURE_2D,0,0,0,_e,ke,he)}else n.texImage2D(e.TEXTURE_2D,0,Pe,_e,ke,he);if(p(g))f(Y);if(xe.__version=Z.version,g.onUpdate)g.onUpdate(g)}M.__version=g.version}function Q(M,g,U){if(g.image.length!==6)return;let Y=Ce(M,g),se=g.source;n.bindTexture(e.TEXTURE_CUBE_MAP,M.__webglTexture,e.TEXTURE0+U);let Z=i.get(se);if(se.version!==Z.__version||Y===!0){n.activeTexture(e.TEXTURE0+U);let xe=Ye.getPrimaries(Ye.workingColorSpace),ce=g.colorSpace===di?null:Ye.getPrimaries(g.colorSpace),Ee=g.colorSpace===di||xe===ce?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Fe=g.isCompressedTexture||g.image[0].isCompressedTexture,he=g.image[0]&&g.image[0].isDataTexture,_e=[];for(let ee=0;ee<6;ee++){if(!Fe&&!he)_e[ee]=_(g.image[ee],!0,s.maxCubemapSize);else _e[ee]=he?g.image[ee].image:g.image[ee];_e[ee]=je(g,_e[ee])}let ke=_e[0],Pe=r.convert(g.format,g.colorSpace),ye=r.convert(g.type),Xe=x(g.internalFormat,Pe,ye,g.colorSpace),k=g.isVideoTexture!==!0,ge=Z.__version===void 0||Y===!0,de=se.dataReady,Me=I(g,ke);ie(e.TEXTURE_CUBE_MAP,g);let ae;if(Fe){if(k&&ge)n.texStorage2D(e.TEXTURE_CUBE_MAP,Me,Xe,ke.width,ke.height);for(let ee=0;ee<6;ee++){ae=_e[ee].mipmaps;for(let Te=0;Te<ae.length;Te++){let He=ae[Te];if(g.format!==sn)if(Pe!==null)if(k){if(de)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,0,0,He.width,He.height,Pe,He.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,Xe,He.width,He.height,0,He.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(k){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,0,0,He.width,He.height,Pe,ye,He.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,Xe,He.width,He.height,0,Pe,ye,He.data)}}}else{if(ae=g.mipmaps,k&&ge){if(ae.length>0)Me++;let ee=$e(_e[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Me,Xe,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(he){if(k){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,_e[ee].width,_e[ee].height,Pe,ye,_e[ee].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Xe,_e[ee].width,_e[ee].height,0,Pe,ye,_e[ee].data);for(let Te=0;Te<ae.length;Te++){let lt=ae[Te].image[ee].image;if(k){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,0,0,lt.width,lt.height,Pe,ye,lt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,Xe,lt.width,lt.height,0,Pe,ye,lt.data)}}else{if(k){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Pe,ye,_e[ee])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Xe,Pe,ye,_e[ee]);for(let Te=0;Te<ae.length;Te++){let He=ae[Te];if(k){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,0,0,Pe,ye,He.image[ee])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,Xe,Pe,ye,He.image[ee])}}}if(p(g))f(e.TEXTURE_CUBE_MAP);if(Z.__version=se.version,g.onUpdate)g.onUpdate(g)}M.__version=g.version}function fe(M,g,U,Y,se,Z){let xe=r.convert(U.format,U.colorSpace),ce=r.convert(U.type),Ee=x(U.internalFormat,xe,ce,U.colorSpace),Fe=i.get(g),he=i.get(U);if(he.__renderTarget=g,!Fe.__hasExternalTextures){let _e=Math.max(1,g.width>>Z),ke=Math.max(1,g.height>>Z);if(se===e.TEXTURE_3D||se===e.TEXTURE_2D_ARRAY)n.texImage3D(se,Z,Ee,_e,ke,g.depth,0,xe,ce,null);else n.texImage2D(se,Z,Ee,_e,ke,0,xe,ce,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,M),ne(g))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Y,se,he.__webglTexture,0,j(g));else if(se===e.TEXTURE_2D||se>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,Y,se,he.__webglTexture,Z);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ae(M,g,U){if(e.bindRenderbuffer(e.RENDERBUFFER,M),g.depthBuffer){let Y=g.depthTexture,se=Y&&Y.isDepthTexture?Y.type:null,Z=T(g.stencilBuffer,se),xe=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ce=j(g);if(ne(g))a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ce,Z,g.width,g.height);else if(U)e.renderbufferStorageMultisample(e.RENDERBUFFER,ce,Z,g.width,g.height);else e.renderbufferStorage(e.RENDERBUFFER,Z,g.width,g.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,xe,e.RENDERBUFFER,M)}else{let Y=g.textures;for(let se=0;se<Y.length;se++){let Z=Y[se],xe=r.convert(Z.format,Z.colorSpace),ce=r.convert(Z.type),Ee=x(Z.internalFormat,xe,ce,Z.colorSpace),Fe=j(g);if(U&&ne(g)===!1)e.renderbufferStorageMultisample(e.RENDERBUFFER,Fe,Ee,g.width,g.height);else if(ne(g))a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Fe,Ee,g.width,g.height);else e.renderbufferStorage(e.RENDERBUFFER,Ee,g.width,g.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Re(M,g){if(g&&g.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,M),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(g.depthTexture);if(Y.__renderTarget=g,!Y.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0;K(g.depthTexture,0);let se=Y.__webglTexture,Z=j(g);if(g.depthTexture.format===Ar)if(ne(g))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,se,0,Z);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,se,0);else if(g.depthTexture.format===Ts)if(ne(g))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,se,0,Z);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,se,0);else throw Error("Unknown depthTexture format")}function le(M){let g=i.get(M),U=M.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==M.depthTexture){let Y=M.depthTexture;if(g.__depthDisposeCallback)g.__depthDisposeCallback();if(Y){let se=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,Y.removeEventListener("dispose",se)};Y.addEventListener("dispose",se),g.__depthDisposeCallback=se}g.__boundDepthTexture=Y}if(M.depthTexture&&!g.__autoAllocateDepthBuffer){if(U)throw Error("target.depthTexture not supported in Cube render targets");let Y=M.texture.mipmaps;if(Y&&Y.length>0)Re(g.__webglFramebuffer[0],M);else Re(g.__webglFramebuffer,M)}else if(U){g.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[Y]),g.__webglDepthbuffer[Y]===void 0)g.__webglDepthbuffer[Y]=e.createRenderbuffer(),Ae(g.__webglDepthbuffer[Y],M,!1);else{let se=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Z=g.__webglDepthbuffer[Y];e.bindRenderbuffer(e.RENDERBUFFER,Z),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,Z)}}else{let Y=M.texture.mipmaps;if(Y&&Y.length>0)n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer);if(g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=e.createRenderbuffer(),Ae(g.__webglDepthbuffer,M,!1);else{let se=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Z=g.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Z),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,Z)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function w(M,g,U){let Y=i.get(M);if(g!==void 0)fe(Y.__webglFramebuffer,M,M.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(U!==void 0)le(M)}function Se(M){let g=M.texture,U=i.get(M),Y=i.get(g);M.addEventListener("dispose",P);let se=M.textures,Z=M.isWebGLCubeRenderTarget===!0,xe=se.length>1;if(!xe){if(Y.__webglTexture===void 0)Y.__webglTexture=e.createTexture();Y.__version=g.version,o.memory.textures++}if(Z){U.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer[ce]=[];for(let Ee=0;Ee<g.mipmaps.length;Ee++)U.__webglFramebuffer[ce][Ee]=e.createFramebuffer()}else U.__webglFramebuffer[ce]=e.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer=[];for(let ce=0;ce<g.mipmaps.length;ce++)U.__webglFramebuffer[ce]=e.createFramebuffer()}else U.__webglFramebuffer=e.createFramebuffer();if(xe)for(let ce=0,Ee=se.length;ce<Ee;ce++){let Fe=i.get(se[ce]);if(Fe.__webglTexture===void 0)Fe.__webglTexture=e.createTexture(),o.memory.textures++}if(M.samples>0&&ne(M)===!1){U.__webglMultisampledFramebuffer=e.createFramebuffer(),U.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let ce=0;ce<se.length;ce++){let Ee=se[ce];U.__webglColorRenderbuffer[ce]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,U.__webglColorRenderbuffer[ce]);let Fe=r.convert(Ee.format,Ee.colorSpace),he=r.convert(Ee.type),_e=x(Ee.internalFormat,Fe,he,Ee.colorSpace,M.isXRRenderTarget===!0),ke=j(M);e.renderbufferStorageMultisample(e.RENDERBUFFER,ke,_e,M.width,M.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.RENDERBUFFER,U.__webglColorRenderbuffer[ce])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),M.depthBuffer)U.__webglDepthRenderbuffer=e.createRenderbuffer(),Ae(U.__webglDepthRenderbuffer,M,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Z){n.bindTexture(e.TEXTURE_CUBE_MAP,Y.__webglTexture),ie(e.TEXTURE_CUBE_MAP,g);for(let ce=0;ce<6;ce++)if(g.mipmaps&&g.mipmaps.length>0)for(let Ee=0;Ee<g.mipmaps.length;Ee++)fe(U.__webglFramebuffer[ce][Ee],M,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ee);else fe(U.__webglFramebuffer[ce],M,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);if(p(g))f(e.TEXTURE_CUBE_MAP);n.unbindTexture()}else if(xe){for(let ce=0,Ee=se.length;ce<Ee;ce++){let Fe=se[ce],he=i.get(Fe),_e=e.TEXTURE_2D;if(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)_e=M.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(_e,he.__webglTexture),ie(_e,Fe),fe(U.__webglFramebuffer,M,Fe,e.COLOR_ATTACHMENT0+ce,_e,0),p(Fe))f(_e)}n.unbindTexture()}else{let ce=e.TEXTURE_2D;if(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)ce=M.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(ce,Y.__webglTexture),ie(ce,g),g.mipmaps&&g.mipmaps.length>0)for(let Ee=0;Ee<g.mipmaps.length;Ee++)fe(U.__webglFramebuffer[Ee],M,g,e.COLOR_ATTACHMENT0,ce,Ee);else fe(U.__webglFramebuffer,M,g,e.COLOR_ATTACHMENT0,ce,0);if(p(g))f(ce);n.unbindTexture()}if(M.depthBuffer)le(M)}function Ie(M){let g=M.textures;for(let U=0,Y=g.length;U<Y;U++){let se=g[U];if(p(se)){let Z=E(M),xe=i.get(se).__webglTexture;n.bindTexture(Z,xe),f(Z),n.unbindTexture()}}}let ze=[],me=[];function et(M){if(M.samples>0){if(ne(M)===!1){let{textures:g,width:U,height:Y}=M,se=e.COLOR_BUFFER_BIT,Z=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,xe=i.get(M),ce=g.length>1;if(ce)for(let Fe=0;Fe<g.length;Fe++)n.bindFramebuffer(e.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Fe,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,xe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Fe,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer);let Ee=M.texture.mipmaps;if(Ee&&Ee.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Fe=0;Fe<g.length;Fe++){if(M.resolveDepthBuffer){if(M.depthBuffer)se|=e.DEPTH_BUFFER_BIT;if(M.stencilBuffer&&M.resolveStencilBuffer)se|=e.STENCIL_BUFFER_BIT}if(ce){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,xe.__webglColorRenderbuffer[Fe]);let he=i.get(g[Fe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,he,0)}if(e.blitFramebuffer(0,0,U,Y,0,0,U,Y,se,e.NEAREST),l===!0){if(ze.length=0,me.length=0,ze.push(e.COLOR_ATTACHMENT0+Fe),M.depthBuffer&&M.resolveDepthBuffer===!1)ze.push(Z),me.push(Z),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,me);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ze)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ce)for(let Fe=0;Fe<g.length;Fe++){n.bindFramebuffer(e.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Fe,e.RENDERBUFFER,xe.__webglColorRenderbuffer[Fe]);let he=i.get(g[Fe]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,xe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Fe,e.TEXTURE_2D,he,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&l){let g=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[g])}}}function j(M){return Math.min(s.maxSamples,M.samples)}function ne(M){let g=i.get(M);return M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Le(M){let g=o.render.frame;if(c.get(M)!==g)c.set(M,g),M.update()}function je(M,g){let{colorSpace:U,format:Y,type:se}=M;if(M.isCompressedTexture===!0||M.isVideoTexture===!0)return g;if(U!==As&&U!==di)if(Ye.getTransfer(U)===dt){if(Y!==sn||se!==ei)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",U);return g}function $e(M){if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement)h.width=M.naturalWidth||M.width,h.height=M.naturalHeight||M.height;else if(typeof VideoFrame<"u"&&M instanceof VideoFrame)h.width=M.displayWidth,h.height=M.displayHeight;else h.width=M.width,h.height=M.height;return h}this.allocateTextureUnit=V,this.resetTextureUnits=B,this.setTexture2D=K,this.setTexture2DArray=W,this.setTexture3D=te,this.setTextureCube=A,this.rebindTextures=w,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=Ie,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ne}function dv(e,t){function n(i,s=di){let r,o=Ye.getTransfer(s);if(i===ei)return e.UNSIGNED_BYTE;if(i===Za)return e.UNSIGNED_SHORT_4_4_4_4;if(i===qa)return e.UNSIGNED_SHORT_5_5_5_1;if(i===qh)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Kh)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xh)return e.BYTE;if(i===Zh)return e.SHORT;if(i===Ms)return e.UNSIGNED_SHORT;if(i===Xa)return e.INT;if(i===Ji)return e.UNSIGNED_INT;if(i===En)return e.FLOAT;if(i===ws)return e.HALF_FLOAT;if(i===Yh)return e.ALPHA;if(i===Jh)return e.RGB;if(i===sn)return e.RGBA;if(i===Ar)return e.DEPTH_COMPONENT;if(i===Ts)return e.DEPTH_STENCIL;if(i===$h)return e.RED;if(i===Ka)return e.RED_INTEGER;if(i===Qh)return e.RG;if(i===Ya)return e.RG_INTEGER;if(i===Ja)return e.RGBA_INTEGER;if(i===Rr||i===Cr||i===kr||i===Pr)if(o===dt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$a||i===Qa||i===eo||i===to)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===to)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===no||i===io||i===so)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===no||i===io)return o===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===so)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ro||i===ao||i===oo||i===lo||i===ho||i===co||i===uo||i===fo||i===po||i===mo||i===go||i===vo||i===_o||i===yo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ro)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ao)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===oo)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lo)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ho)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===co)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===uo)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fo)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===po)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===mo)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===go)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vo)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_o)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yo)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xo||i===bo||i===So)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===xo)return o===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===So)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Mo||i===wo||i===To||i===Eo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Mo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===wo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===To)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Eo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===$i)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var uv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fv=`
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

}`;class Kc{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Br(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new cn({vertexShader:uv,fragmentShader:fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new pi(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Yc extends Nn{constructor(e,t){super();let n=this,i=null,s=1,r=null,o="local-floor",a=1,l=null,h=null,c=null,d=null,u=null,m=null,y=typeof XRWebGLBinding<"u",_=new Kc,p={},f=t.getContextAttributes(),E=null,x=null,T=[],I=[],R=new Ge,P=null,O=new Bt;O.viewport=new _t;let S=new Bt;S.viewport=new _t;let b=[O,S],C=new $o,B=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let J=T[F];if(J===void 0)J=new Is,T[F]=J;return J.getTargetRaySpace()},this.getControllerGrip=function(F){let J=T[F];if(J===void 0)J=new Is,T[F]=J;return J.getGripSpace()},this.getHand=function(F){let J=T[F];if(J===void 0)J=new Is,T[F]=J;return J.getHandSpace()};function N(F){let J=I.indexOf(F.inputSource);if(J===-1)return;let Q=T[J];if(Q!==void 0)Q.update(F.inputSource,F.frame,l||r),Q.dispatchEvent({type:F.type,data:F.inputSource})}function K(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",K),i.removeEventListener("inputsourceschange",W);for(let F=0;F<T.length;F++){let J=I[F];if(J===null)continue;I[F]=null,T[F].disconnect(J)}B=null,V=null,_.reset();for(let F in p)delete p[F];e.setRenderTarget(E),u=null,d=null,c=null,i=null,x=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){if(s=F,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){if(o=F,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(c===null&&y)c=new XRWebGLBinding(i,t);return c},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(F){if(i=F,i!==null){if(E=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",K),i.addEventListener("inputsourceschange",W),f.xrCompatible!==!0)await t.makeXRCompatible();if(P=e.getPixelRatio(),e.getSize(R),!(y&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Q={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,Q),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new Fn(u.framebufferWidth,u.framebufferHeight,{format:sn,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let Q=null,fe=null,Ae=null;if(f.depth)Ae=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=f.stencil?Ts:Ar,fe=f.stencil?$i:Ji;let Re={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:s};c=this.getBinding(),d=c.createProjectionLayer(Re),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Fn(d.textureWidth,d.textureHeight,{format:sn,type:ei,depthTexture:new Or(d.textureWidth,d.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),ue.setContext(i),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(F){for(let J=0;J<F.removed.length;J++){let Q=F.removed[J],fe=I.indexOf(Q);if(fe>=0)I[fe]=null,T[fe].disconnect(Q)}for(let J=0;J<F.added.length;J++){let Q=F.added[J],fe=I.indexOf(Q);if(fe===-1){for(let Re=0;Re<T.length;Re++)if(Re>=I.length){I.push(Q),fe=Re;break}else if(I[Re]===null){I[Re]=Q,fe=Re;break}if(fe===-1)break}let Ae=T[fe];if(Ae)Ae.connect(Q)}}let te=new D,A=new D;function q(F,J,Q){te.setFromMatrixPosition(J.matrixWorld),A.setFromMatrixPosition(Q.matrixWorld);let fe=te.distanceTo(A),Ae=J.projectionMatrix.elements,Re=Q.projectionMatrix.elements,le=Ae[14]/(Ae[10]-1),w=Ae[14]/(Ae[10]+1),Se=(Ae[9]+1)/Ae[5],Ie=(Ae[9]-1)/Ae[5],ze=(Ae[8]-1)/Ae[0],me=(Re[8]+1)/Re[0],et=le*ze,j=le*me,ne=fe/(-ze+me),Le=ne*-ze;if(J.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(Le),F.translateZ(ne),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),Ae[10]===-1)F.projectionMatrix.copy(J.projectionMatrix),F.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let je=le+ne,$e=w+ne,M=et-Le,g=j+(fe-Le),U=Se*w/$e*je,Y=Ie*w/$e*je;F.projectionMatrix.makePerspective(M,g,U,Y,je,$e),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function X(F,J){if(J===null)F.matrixWorld.copy(F.matrix);else F.matrixWorld.multiplyMatrices(J.matrixWorld,F.matrix);F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(i===null)return;let{near:J,far:Q}=F;if(_.texture!==null){if(_.depthNear>0)J=_.depthNear;if(_.depthFar>0)Q=_.depthFar}if(C.near=S.near=O.near=J,C.far=S.far=O.far=Q,B!==C.near||V!==C.far)i.updateRenderState({depthNear:C.near,depthFar:C.far}),B=C.near,V=C.far;C.layers.mask=F.layers.mask|6,O.layers.mask=C.layers.mask&3,S.layers.mask=C.layers.mask&5;let fe=F.parent,Ae=C.cameras;X(C,fe);for(let Re=0;Re<Ae.length;Re++)X(Ae[Re],fe);if(Ae.length===2)q(C,O,S);else C.projectionMatrix.copy(O.projectionMatrix);re(F,C,fe)};function re(F,J,Q){if(Q===null)F.matrix.copy(J.matrixWorld);else F.matrix.copy(Q.matrixWorld),F.matrix.invert(),F.matrix.multiply(J.matrixWorld);if(F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(J.projectionMatrix),F.projectionMatrixInverse.copy(J.projectionMatrixInverse),F.isPerspectiveCamera)F.fov=Hi*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1}this.getCamera=function(){return C},this.getFoveation=function(){if(d===null&&u===null)return;return a},this.setFoveation=function(F){if(a=F,d!==null)d.fixedFoveation=F;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=F},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(C)},this.getCameraTexture=function(F){return p[F]};let ie=null;function Ce(F,J){if(h=J.getViewerPose(l||r),m=J,h!==null){let Q=h.views;if(u!==null)e.setRenderTargetFramebuffer(x,u.framebuffer),e.setRenderTarget(x);let fe=!1;if(Q.length!==C.cameras.length)C.cameras.length=0,fe=!0;for(let w=0;w<Q.length;w++){let Se=Q[w],Ie=null;if(u!==null)Ie=u.getViewport(Se);else{let me=c.getViewSubImage(d,Se);if(Ie=me.viewport,w===0)e.setRenderTargetTextures(x,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(x)}let ze=b[w];if(ze===void 0)ze=new Bt,ze.layers.enable(w),ze.viewport=new _t,b[w]=ze;if(ze.matrix.fromArray(Se.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Se.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),w===0)C.matrix.copy(ze.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale);if(fe===!0)C.cameras.push(ze)}let Ae=i.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){c=n.getBinding();let w=c.getDepthInformation(Q[0]);if(w&&w.isValid&&w.texture)_.init(w,i.renderState)}if(Ae&&Ae.includes("camera-access")&&y){e.state.unbindTexture(),c=n.getBinding();for(let w=0;w<Q.length;w++){let Se=Q[w].camera;if(Se){let Ie=p[Se];if(!Ie)Ie=new Br,p[Se]=Ie;let ze=c.getCameraImage(Se);Ie.sourceTexture=ze}}}}for(let Q=0;Q<T.length;Q++){let fe=I[Q],Ae=T[Q];if(fe!==null&&Ae!==void 0)Ae.update(fe,J,l||r)}if(ie)ie(F,J);if(J.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:J});m=null}let ue=new Oc;ue.setAnimationLoop(Ce),this.setAnimationLoop=function(F){ie=F},this.dispose=function(){}}}var _i=new vn,pv=new ct;function mv(e,t){function n(p,f){if(p.matrixAutoUpdate===!0)p.updateMatrix();f.value.copy(p.matrix)}function i(p,f){if(f.color.getRGB(p.fogColor.value,Uo(e)),f.isFog)p.fogNear.value=f.near,p.fogFar.value=f.far;else if(f.isFogExp2)p.fogDensity.value=f.density}function s(p,f,E,x,T){if(f.isMeshBasicMaterial)r(p,f);else if(f.isMeshLambertMaterial)r(p,f);else if(f.isMeshToonMaterial)r(p,f),d(p,f);else if(f.isMeshPhongMaterial)r(p,f),c(p,f);else if(f.isMeshStandardMaterial){if(r(p,f),u(p,f),f.isMeshPhysicalMaterial)m(p,f,T)}else if(f.isMeshMatcapMaterial)r(p,f),y(p,f);else if(f.isMeshDepthMaterial)r(p,f);else if(f.isMeshDistanceMaterial)r(p,f),_(p,f);else if(f.isMeshNormalMaterial)r(p,f);else if(f.isLineBasicMaterial){if(o(p,f),f.isLineDashedMaterial)a(p,f)}else if(f.isPointsMaterial)l(p,f,E,x);else if(f.isSpriteMaterial)h(p,f);else if(f.isShadowMaterial)p.color.value.copy(f.color),p.opacity.value=f.opacity;else if(f.isShaderMaterial)f.uniformsNeedUpdate=!1}function r(p,f){if(p.opacity.value=f.opacity,f.color)p.diffuse.value.copy(f.color);if(f.emissive)p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity);if(f.map)p.map.value=f.map,n(f.map,p.mapTransform);if(f.alphaMap)p.alphaMap.value=f.alphaMap,n(f.alphaMap,p.alphaMapTransform);if(f.bumpMap){if(p.bumpMap.value=f.bumpMap,n(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===nn)p.bumpScale.value*=-1}if(f.normalMap){if(p.normalMap.value=f.normalMap,n(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===nn)p.normalScale.value.negate()}if(f.displacementMap)p.displacementMap.value=f.displacementMap,n(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias;if(f.emissiveMap)p.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,p.emissiveMapTransform);if(f.specularMap)p.specularMap.value=f.specularMap,n(f.specularMap,p.specularMapTransform);if(f.alphaTest>0)p.alphaTest.value=f.alphaTest;let E=t.get(f),{envMap:x,envMapRotation:T}=E;if(x){if(p.envMap.value=x,_i.copy(T),_i.x*=-1,_i.y*=-1,_i.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1)_i.y*=-1,_i.z*=-1;p.envMapRotation.value.setFromMatrix4(pv.makeRotationFromEuler(_i)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio}if(f.lightMap)p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,p.lightMapTransform);if(f.aoMap)p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,p.aoMapTransform)}function o(p,f){if(p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map)p.map.value=f.map,n(f.map,p.mapTransform)}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,E,x){if(p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*E,p.scale.value=x*0.5,f.map)p.map.value=f.map,n(f.map,p.uvTransform);if(f.alphaMap)p.alphaMap.value=f.alphaMap,n(f.alphaMap,p.alphaMapTransform);if(f.alphaTest>0)p.alphaTest.value=f.alphaTest}function h(p,f){if(p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map)p.map.value=f.map,n(f.map,p.mapTransform);if(f.alphaMap)p.alphaMap.value=f.alphaMap,n(f.alphaMap,p.alphaMapTransform);if(f.alphaTest>0)p.alphaTest.value=f.alphaTest}function c(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,0.0001)}function d(p,f){if(f.gradientMap)p.gradientMap.value=f.gradientMap}function u(p,f){if(p.metalness.value=f.metalness,f.metalnessMap)p.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=f.roughness,f.roughnessMap)p.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,p.roughnessMapTransform);if(f.envMap)p.envMapIntensity.value=f.envMapIntensity}function m(p,f,E){if(p.ior.value=f.ior,f.sheen>0){if(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap)p.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,p.sheenColorMapTransform);if(f.sheenRoughnessMap)p.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(f.clearcoat>0){if(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap)p.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,p.clearcoatMapTransform);if(f.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(f.clearcoatNormalMap){if(p.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===nn)p.clearcoatNormalScale.value.negate()}}if(f.dispersion>0)p.dispersion.value=f.dispersion;if(f.iridescence>0){if(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap)p.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,p.iridescenceMapTransform);if(f.iridescenceThicknessMap)p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(f.transmission>0){if(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap)p.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=f.thickness,f.thicknessMap)p.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)}if(f.anisotropy>0){if(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap)p.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap)p.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,p.specularColorMapTransform);if(f.specularIntensityMap)p.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,p.specularIntensityMapTransform)}function y(p,f){if(f.matcap)p.matcap.value=f.matcap}function _(p,f){let E=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function gv(e,t,n,i){let s={},r={},o=[],a=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,x){let T=x.program;i.uniformBlockBinding(E,T)}function h(E,x){let T=s[E.id];if(T===void 0)y(E),T=c(E),s[E.id]=T,E.addEventListener("dispose",p);let I=x.program;i.updateUBOMapping(E,I);let R=t.render.frame;if(r[E.id]!==R)u(E),r[E.id]=R}function c(E){let x=d();E.__bindingPointIndex=x;let T=e.createBuffer(),{__size:I,usage:R}=E;return e.bindBuffer(e.UNIFORM_BUFFER,T),e.bufferData(e.UNIFORM_BUFFER,I,R),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,x,T),T}function d(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(E){let x=s[E.id],{uniforms:T,__cache:I}=E;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let R=0,P=T.length;R<P;R++){let O=Array.isArray(T[R])?T[R]:[T[R]];for(let S=0,b=O.length;S<b;S++){let C=O[S];if(m(C,R,S,I)===!0){let B=C.__offset,V=Array.isArray(C.value)?C.value:[C.value],N=0;for(let K=0;K<V.length;K++){let W=V[K],te=_(W);if(typeof W==="number"||typeof W==="boolean")C.__data[0]=W,e.bufferSubData(e.UNIFORM_BUFFER,B+N,C.__data);else if(W.isMatrix3)C.__data[0]=W.elements[0],C.__data[1]=W.elements[1],C.__data[2]=W.elements[2],C.__data[3]=0,C.__data[4]=W.elements[3],C.__data[5]=W.elements[4],C.__data[6]=W.elements[5],C.__data[7]=0,C.__data[8]=W.elements[6],C.__data[9]=W.elements[7],C.__data[10]=W.elements[8],C.__data[11]=0;else W.toArray(C.__data,N),N+=te.storage/Float32Array.BYTES_PER_ELEMENT}e.bufferSubData(e.UNIFORM_BUFFER,B,C.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(E,x,T,I){let R=E.value,P=x+"_"+T;if(I[P]===void 0){if(typeof R==="number"||typeof R==="boolean")I[P]=R;else I[P]=R.clone();return!0}else{let O=I[P];if(typeof R==="number"||typeof R==="boolean"){if(O!==R)return I[P]=R,!0}else if(O.equals(R)===!1)return O.copy(R),!0}return!1}function y(E){let x=E.uniforms,T=0,I=16;for(let P=0,O=x.length;P<O;P++){let S=Array.isArray(x[P])?x[P]:[x[P]];for(let b=0,C=S.length;b<C;b++){let B=S[b],V=Array.isArray(B.value)?B.value:[B.value];for(let N=0,K=V.length;N<K;N++){let W=V[N],te=_(W),A=T%I,q=A%te.boundary,X=A+q;if(T+=q,X!==0&&I-X<te.storage)T+=I-X;B.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=T,T+=te.storage}}}let R=T%I;if(R>0)T+=I-R;return E.__size=T,E.__cache={},this}function _(E){let x={boundary:0,storage:0};if(typeof E==="number"||typeof E==="boolean")x.boundary=4,x.storage=4;else if(E.isVector2)x.boundary=8,x.storage=8;else if(E.isVector3||E.isColor)x.boundary=16,x.storage=12;else if(E.isVector4)x.boundary=16,x.storage=16;else if(E.isMatrix3)x.boundary=48,x.storage=48;else if(E.isMatrix4)x.boundary=64,x.storage=64;else if(E.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E);return x}function p(E){let x=E.target;x.removeEventListener("dispose",p);let T=o.indexOf(x.__bindingPointIndex);o.splice(T,1),e.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function f(){for(let E in s)e.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:h,dispose:f}}class cl{constructor(e={}){let{canvas:t=cc(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;let m=new Uint32Array(4),y=new Int32Array(4),_=null,p=null,f=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,T=!1;this._outputColorSpace=Es;let I=0,R=0,P=null,O=-1,S=null,b=new _t,C=new _t,B=null,V=new qe(0),N=0,{width:K,height:W}=t,te=1,A=null,q=null,X=new _t(0,0,K,W),re=new _t(0,0,K,W),ie=!1,Ce=new Fr,ue=!1,F=!1,J=new ct,Q=new D,fe=new _t,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function le(){return P===null?te:1}let w=n;function Se(v,z){return t.getContext(v,z)}try{let v={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${uh}`);if(t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",Me,!1),w===null){if(w=Se("webgl2",v),w===null)if(Se("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let Ie,ze,me,et,j,ne,Le,je,$e,M,g,U,Y,se,Z,xe,ce,Ee,Fe,he,_e,ke,Pe,ye;function Xe(){if(Ie=new zm(w),Ie.init(),ke=new dv(w,Ie),ze=new Am(w,Ie,e,ke),me=new hv(w,Ie),ze.reversedDepthBuffer&&d)me.buffers.depth.setReversed(!0);et=new Nm(w),j=new Yg,ne=new cv(w,Ie,me,j,ze,ke,et),Le=new Cm(x),je=new Dm(x),$e=new Gu(w),Pe=new Tm(w,$e),M=new Lm(w,$e,et,Pe),g=new Om(w,M,$e,et),Fe=new Fm(w,ze,ne),xe=new Rm(j),U=new Kg(x,Le,je,Ie,ze,Pe,xe),Y=new mv(x,j),se=new $g,Z=new sv(Ie),Ee=new wm(x,Le,je,me,g,u,a),ce=new ov(x,g,ze),ye=new gv(w,et,ze,me),he=new Em(w,Ie,et),_e=new Um(w,Ie,et),et.programs=U.programs,x.capabilities=ze,x.extensions=Ie,x.properties=j,x.renderLists=se,x.shadowMap=ce,x.state=me,x.info=et}Xe();let k=new Yc(x,w);this.xr=k,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let v=Ie.get("WEBGL_lose_context");if(v)v.loseContext()},this.forceContextRestore=function(){let v=Ie.get("WEBGL_lose_context");if(v)v.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(v){if(v===void 0)return;te=v,this.setSize(K,W,!1)},this.getSize=function(v){return v.set(K,W)},this.setSize=function(v,z,H=!0){if(k.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(K=v,W=z,t.width=Math.floor(v*te),t.height=Math.floor(z*te),H===!0)t.style.width=v+"px",t.style.height=z+"px";this.setViewport(0,0,v,z)},this.getDrawingBufferSize=function(v){return v.set(K*te,W*te).floor()},this.setDrawingBufferSize=function(v,z,H){K=v,W=z,te=H,t.width=Math.floor(v*H),t.height=Math.floor(z*H),this.setViewport(0,0,v,z)},this.getCurrentViewport=function(v){return v.copy(b)},this.getViewport=function(v){return v.copy(X)},this.setViewport=function(v,z,H,G){if(v.isVector4)X.set(v.x,v.y,v.z,v.w);else X.set(v,z,H,G);me.viewport(b.copy(X).multiplyScalar(te).round())},this.getScissor=function(v){return v.copy(re)},this.setScissor=function(v,z,H,G){if(v.isVector4)re.set(v.x,v.y,v.z,v.w);else re.set(v,z,H,G);me.scissor(C.copy(re).multiplyScalar(te).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(v){me.setScissorTest(ie=v)},this.setOpaqueSort=function(v){A=v},this.setTransparentSort=function(v){q=v},this.getClearColor=function(v){return v.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(v=!0,z=!0,H=!0){let G=0;if(v){let L=!1;if(P!==null){let oe=P.texture.format;L=oe===Ja||oe===Ya||oe===Ka}if(L){let oe=P.texture.type,ve=oe===ei||oe===Ji||oe===Ms||oe===$i||oe===Za||oe===qa,we=Ee.getClearColor(),be=Ee.getClearAlpha(),{r:Ne,g:Oe,b:De}=we;if(ve)m[0]=Ne,m[1]=Oe,m[2]=De,m[3]=be,w.clearBufferuiv(w.COLOR,0,m);else y[0]=Ne,y[1]=Oe,y[2]=De,y[3]=be,w.clearBufferiv(w.COLOR,0,y)}else G|=w.COLOR_BUFFER_BIT}if(z)G|=w.DEPTH_BUFFER_BIT;if(H)G|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);w.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Ee.dispose(),se.dispose(),Z.dispose(),j.dispose(),Le.dispose(),je.dispose(),g.dispose(),Pe.dispose(),ye.dispose(),U.dispose(),k.dispose(),k.removeEventListener("sessionstart",Sn),k.removeEventListener("sessionend",Mn),si.stop()};function ge(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let v=et.autoReset,z=ce.enabled,H=ce.autoUpdate,G=ce.needsUpdate,L=ce.type;Xe(),et.autoReset=v,ce.enabled=z,ce.autoUpdate=H,ce.needsUpdate=G,ce.type=L}function Me(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function ae(v){let z=v.target;z.removeEventListener("dispose",ae),ee(z)}function ee(v){Te(v),j.remove(v)}function Te(v){let z=j.get(v).programs;if(z!==void 0){if(z.forEach(function(H){U.releaseProgram(H)}),v.isShaderMaterial)U.releaseShaderCache(v)}}this.renderBufferDirect=function(v,z,H,G,L,oe){if(z===null)z=Ae;let ve=L.isMesh&&L.matrixWorld.determinant()<0,we=Vd(v,z,H,G,L);me.setMaterial(G,ve);let be=H.index,Ne=1;if(G.wireframe===!0){if(be=M.getWireframeAttribute(H),be===void 0)return;Ne=2}let Oe=H.drawRange,De=H.attributes.position,Ke=Oe.start*Ne,at=(Oe.start+Oe.count)*Ne;if(oe!==null)Ke=Math.max(Ke,oe.start*Ne),at=Math.min(at,(oe.start+oe.count)*Ne);if(be!==null)Ke=Math.max(Ke,0),at=Math.min(at,be.count);else if(De!==void 0&&De!==null)Ke=Math.max(Ke,0),at=Math.min(at,De.count);let vt=at-Ke;if(vt<0||vt===1/0)return;Pe.setup(L,G,we,H,be);let ut,ht=he;if(be!==null)ut=$e.get(be),ht=_e,ht.setIndex(ut);if(L.isMesh)if(G.wireframe===!0)me.setLineWidth(G.wireframeLinewidth*le()),ht.setMode(w.LINES);else ht.setMode(w.TRIANGLES);else if(L.isLine){let Ue=G.linewidth;if(Ue===void 0)Ue=1;if(me.setLineWidth(Ue*le()),L.isLineSegments)ht.setMode(w.LINES);else if(L.isLineLoop)ht.setMode(w.LINE_LOOP);else ht.setMode(w.LINE_STRIP)}else if(L.isPoints)ht.setMode(w.POINTS);else if(L.isSprite)ht.setMode(w.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)Vi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(!Ie.get("WEBGL_multi_draw")){let{_multiDrawStarts:Ue,_multiDrawCounts:pt,_multiDrawCount:Je}=L,$t=be?$e.get(be).bytesPerElement:1,Ti=j.get(G).currentProgram.getUniforms();for(let Qt=0;Qt<Je;Qt++)Ti.setValue(w,"_gl_DrawID",Qt),ht.render(Ue[Qt]/$t,pt[Qt])}else ht.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else if(L.isInstancedMesh)ht.renderInstances(Ke,vt,L.count);else if(H.isInstancedBufferGeometry){let Ue=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,pt=Math.min(H.instanceCount,Ue);ht.renderInstances(Ke,vt,pt)}else ht.render(Ke,vt)};function He(v,z,H){if(v.transparent===!0&&v.side===Dt&&v.forceSinglePass===!1)v.side=nn,v.needsUpdate=!0,Ys(v,z,H),v.side=$n,v.needsUpdate=!0,Ys(v,z,H),v.side=Dt;else Ys(v,z,H)}this.compile=function(v,z,H=null){if(H===null)H=v;if(p=Z.get(H),p.init(z),E.push(p),H.traverseVisible(function(L){if(L.isLight&&L.layers.test(z.layers)){if(p.pushLight(L),L.castShadow)p.pushShadow(L)}}),v!==H)v.traverseVisible(function(L){if(L.isLight&&L.layers.test(z.layers)){if(p.pushLight(L),L.castShadow)p.pushShadow(L)}});p.setupLights();let G=new Set;return v.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let oe=L.material;if(oe)if(Array.isArray(oe))for(let ve=0;ve<oe.length;ve++){let we=oe[ve];He(we,H,L),G.add(we)}else He(oe,H,L),G.add(oe)}),p=E.pop(),G},this.compileAsync=function(v,z,H=null){let G=this.compile(v,z,H);return new Promise((L)=>{function oe(){if(G.forEach(function(ve){if(j.get(ve).currentProgram.isReady())G.delete(ve)}),G.size===0){L(v);return}setTimeout(oe,10)}if(Ie.get("KHR_parallel_shader_compile")!==null)oe();else setTimeout(oe,10)})};let lt=null;function rt(v){if(lt)lt(v)}function Sn(){si.stop()}function Mn(){si.start()}let si=new Oc;if(si.setAnimationLoop(rt),typeof self<"u")si.setContext(self);this.setAnimationLoop=function(v){lt=v,k.setAnimationLoop(v),v===null?si.stop():si.start()},k.addEventListener("sessionstart",Sn),k.addEventListener("sessionend",Mn),this.render=function(v,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(v.matrixWorldAutoUpdate===!0)v.updateMatrixWorld();if(z.parent===null&&z.matrixWorldAutoUpdate===!0)z.updateMatrixWorld();if(k.enabled===!0&&k.isPresenting===!0){if(k.cameraAutoUpdate===!0)k.updateCamera(z);z=k.getCamera()}if(v.isScene===!0)v.onBeforeRender(x,v,z,P);if(p=Z.get(v,E.length),p.init(z),E.push(p),J.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Ce.setFromProjectionMatrix(J,ko,z.reversedDepth),F=this.localClippingEnabled,ue=xe.init(this.clippingPlanes,F),_=se.get(v,f.length),_.init(),f.push(_),k.enabled===!0&&k.isPresenting===!0){let oe=x.xr.getDepthSensingMesh();if(oe!==null)va(oe,z,-1/0,x.sortObjects)}if(va(v,z,0,x.sortObjects),_.finish(),x.sortObjects===!0)_.sort(A,q);if(Re=k.enabled===!1||k.isPresenting===!1||k.hasDepthSensing()===!1,Re)Ee.addToRenderList(_,v);if(this.info.render.frame++,ue===!0)xe.beginShadows();let H=p.state.shadowsArray;if(ce.render(H,v,z),ue===!0)xe.endShadows();if(this.info.autoReset===!0)this.info.reset();let G=_.opaque,L=_.transmissive;if(p.setupLights(),z.isArrayCamera){let oe=z.cameras;if(L.length>0)for(let ve=0,we=oe.length;ve<we;ve++){let be=oe[ve];Gl(G,L,v,be)}if(Re)Ee.render(v);for(let ve=0,we=oe.length;ve<we;ve++){let be=oe[ve];Hl(_,v,be,be.viewport)}}else{if(L.length>0)Gl(G,L,v,z);if(Re)Ee.render(v);Hl(_,v,z)}if(P!==null&&R===0)ne.updateMultisampleRenderTarget(P),ne.updateRenderTargetMipmap(P);if(v.isScene===!0)v.onAfterRender(x,v,z);if(Pe.resetDefaultState(),O=-1,S=null,E.pop(),E.length>0){if(p=E[E.length-1],ue===!0)xe.setGlobalState(x.clippingPlanes,p.state.camera)}else p=null;if(f.pop(),f.length>0)_=f[f.length-1];else _=null};function va(v,z,H,G){if(v.visible===!1)return;if(v.layers.test(z.layers)){if(v.isGroup)H=v.renderOrder;else if(v.isLOD){if(v.autoUpdate===!0)v.update(z)}else if(v.isLight){if(p.pushLight(v),v.castShadow)p.pushShadow(v)}else if(v.isSprite){if(!v.frustumCulled||Ce.intersectsSprite(v)){if(G)fe.setFromMatrixPosition(v.matrixWorld).applyMatrix4(J);let ve=g.update(v),we=v.material;if(we.visible)_.push(v,ve,we,H,fe.z,null)}}else if(v.isMesh||v.isLine||v.isPoints){if(!v.frustumCulled||Ce.intersectsObject(v)){let ve=g.update(v),we=v.material;if(G){if(v.boundingSphere!==void 0){if(v.boundingSphere===null)v.computeBoundingSphere();fe.copy(v.boundingSphere.center)}else{if(ve.boundingSphere===null)ve.computeBoundingSphere();fe.copy(ve.boundingSphere.center)}fe.applyMatrix4(v.matrixWorld).applyMatrix4(J)}if(Array.isArray(we)){let be=ve.groups;for(let Ne=0,Oe=be.length;Ne<Oe;Ne++){let De=be[Ne],Ke=we[De.materialIndex];if(Ke&&Ke.visible)_.push(v,ve,Ke,H,fe.z,De)}}else if(we.visible)_.push(v,ve,we,H,fe.z,null)}}}let oe=v.children;for(let ve=0,we=oe.length;ve<we;ve++)va(oe[ve],z,H,G)}function Hl(v,z,H,G){let{opaque:L,transmissive:oe,transparent:ve}=v;if(p.setupLightsView(H),ue===!0)xe.setGlobalState(x.clippingPlanes,H);if(G)me.viewport(b.copy(G));if(L.length>0)Ks(L,z,H);if(oe.length>0)Ks(oe,z,H);if(ve.length>0)Ks(ve,z,H);me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Gl(v,z,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(p.state.transmissionRenderTarget[G.id]===void 0)p.state.transmissionRenderTarget[G.id]=new Fn(1,1,{generateMipmaps:!0,type:Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float")?ws:ei,minFilter:Yi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace});let oe=p.state.transmissionRenderTarget[G.id],ve=G.viewport||b;oe.setSize(ve.z*x.transmissionResolutionScale,ve.w*x.transmissionResolutionScale);let we=x.getRenderTarget(),be=x.getActiveCubeFace(),Ne=x.getActiveMipmapLevel();if(x.setRenderTarget(oe),x.getClearColor(V),N=x.getClearAlpha(),N<1)x.setClearColor(16777215,0.5);if(x.clear(),Re)Ee.render(H);let Oe=x.toneMapping;x.toneMapping=_n;let De=G.viewport;if(G.viewport!==void 0)G.viewport=void 0;if(p.setupLightsView(G),ue===!0)xe.setGlobalState(x.clippingPlanes,G);if(Ks(v,H,G),ne.updateMultisampleRenderTarget(oe),ne.updateRenderTargetMipmap(oe),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let at=0,vt=z.length;at<vt;at++){let ut=z[at],{object:ht,geometry:Ue,material:pt,group:Je}=ut;if(pt.side===Dt&&ht.layers.test(G.layers)){let $t=pt.side;pt.side=nn,pt.needsUpdate=!0,Vl(ht,H,G,Ue,pt,Je),pt.side=$t,pt.needsUpdate=!0,Ke=!0}}if(Ke===!0)ne.updateMultisampleRenderTarget(oe),ne.updateRenderTargetMipmap(oe)}if(x.setRenderTarget(we,be,Ne),x.setClearColor(V,N),De!==void 0)G.viewport=De;x.toneMapping=Oe}function Ks(v,z,H){let G=z.isScene===!0?z.overrideMaterial:null;for(let L=0,oe=v.length;L<oe;L++){let ve=v[L],{object:we,geometry:be,group:Ne,material:Oe}=ve;if(Oe.allowOverride===!0&&G!==null)Oe=G;if(we.layers.test(H.layers))Vl(we,z,H,be,Oe,Ne)}}function Vl(v,z,H,G,L,oe){if(v.onBeforeRender(x,z,H,G,L,oe),v.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),L.onBeforeRender(x,z,H,G,v,oe),L.transparent===!0&&L.side===Dt&&L.forceSinglePass===!1)L.side=nn,L.needsUpdate=!0,x.renderBufferDirect(H,z,G,L,v,oe),L.side=$n,L.needsUpdate=!0,x.renderBufferDirect(H,z,G,L,v,oe),L.side=Dt;else x.renderBufferDirect(H,z,G,L,v,oe);v.onAfterRender(x,z,H,G,L,oe)}function Ys(v,z,H){if(z.isScene!==!0)z=Ae;let G=j.get(v),L=p.state.lights,oe=p.state.shadowsArray,ve=L.state.version,we=U.getParameters(v,L.state,oe,z,H),be=U.getProgramCacheKey(we),Ne=G.programs;if(G.environment=v.isMeshStandardMaterial?z.environment:null,G.fog=z.fog,G.envMap=(v.isMeshStandardMaterial?je:Le).get(v.envMap||G.environment),G.envMapRotation=G.environment!==null&&v.envMap===null?z.environmentRotation:v.envMapRotation,Ne===void 0)v.addEventListener("dispose",ae),Ne=new Map,G.programs=Ne;let Oe=Ne.get(be);if(Oe!==void 0){if(G.currentProgram===Oe&&G.lightsStateVersion===ve)return jl(v,we),Oe}else we.uniforms=U.getUniforms(v),v.onBeforeCompile(we,x),Oe=U.acquireProgram(we,be),Ne.set(be,Oe),G.uniforms=we.uniforms;let De=G.uniforms;if(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)De.clippingPlanes=xe.uniform;if(jl(v,we),G.needsLights=jd(v),G.lightsStateVersion=ve,G.needsLights)De.ambientLightColor.value=L.state.ambient,De.lightProbe.value=L.state.probe,De.directionalLights.value=L.state.directional,De.directionalLightShadows.value=L.state.directionalShadow,De.spotLights.value=L.state.spot,De.spotLightShadows.value=L.state.spotShadow,De.rectAreaLights.value=L.state.rectArea,De.ltc_1.value=L.state.rectAreaLTC1,De.ltc_2.value=L.state.rectAreaLTC2,De.pointLights.value=L.state.point,De.pointLightShadows.value=L.state.pointShadow,De.hemisphereLights.value=L.state.hemi,De.directionalShadowMap.value=L.state.directionalShadowMap,De.directionalShadowMatrix.value=L.state.directionalShadowMatrix,De.spotShadowMap.value=L.state.spotShadowMap,De.spotLightMatrix.value=L.state.spotLightMatrix,De.spotLightMap.value=L.state.spotLightMap,De.pointShadowMap.value=L.state.pointShadowMap,De.pointShadowMatrix.value=L.state.pointShadowMatrix;return G.currentProgram=Oe,G.uniformsList=null,Oe}function Wl(v){if(v.uniformsList===null){let z=v.currentProgram.getUniforms();v.uniformsList=Fs.seqWithValue(z.seq,v.uniforms)}return v.uniformsList}function jl(v,z){let H=j.get(v);H.outputColorSpace=z.outputColorSpace,H.batching=z.batching,H.batchingColor=z.batchingColor,H.instancing=z.instancing,H.instancingColor=z.instancingColor,H.instancingMorph=z.instancingMorph,H.skinning=z.skinning,H.morphTargets=z.morphTargets,H.morphNormals=z.morphNormals,H.morphColors=z.morphColors,H.morphTargetsCount=z.morphTargetsCount,H.numClippingPlanes=z.numClippingPlanes,H.numIntersection=z.numClipIntersection,H.vertexAlphas=z.vertexAlphas,H.vertexTangents=z.vertexTangents,H.toneMapping=z.toneMapping}function Vd(v,z,H,G,L){if(z.isScene!==!0)z=Ae;ne.resetTextureUnits();let oe=z.fog,ve=G.isMeshStandardMaterial?z.environment:null,we=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:As,be=(G.isMeshStandardMaterial?je:Le).get(G.envMap||ve),Ne=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Oe=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),De=!!H.morphAttributes.position,Ke=!!H.morphAttributes.normal,at=!!H.morphAttributes.color,vt=_n;if(G.toneMapped){if(P===null||P.isXRRenderTarget===!0)vt=x.toneMapping}let ut=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ht=ut!==void 0?ut.length:0,Ue=j.get(G),pt=p.state.lights;if(ue===!0){if(F===!0||v!==S){let Ft=v===S&&G.id===O;xe.setState(G,v,Ft)}}let Je=!1;if(G.version===Ue.__version){if(Ue.needsLights&&Ue.lightsStateVersion!==pt.state.version)Je=!0;else if(Ue.outputColorSpace!==we)Je=!0;else if(L.isBatchedMesh&&Ue.batching===!1)Je=!0;else if(!L.isBatchedMesh&&Ue.batching===!0)Je=!0;else if(L.isBatchedMesh&&Ue.batchingColor===!0&&L.colorTexture===null)Je=!0;else if(L.isBatchedMesh&&Ue.batchingColor===!1&&L.colorTexture!==null)Je=!0;else if(L.isInstancedMesh&&Ue.instancing===!1)Je=!0;else if(!L.isInstancedMesh&&Ue.instancing===!0)Je=!0;else if(L.isSkinnedMesh&&Ue.skinning===!1)Je=!0;else if(!L.isSkinnedMesh&&Ue.skinning===!0)Je=!0;else if(L.isInstancedMesh&&Ue.instancingColor===!0&&L.instanceColor===null)Je=!0;else if(L.isInstancedMesh&&Ue.instancingColor===!1&&L.instanceColor!==null)Je=!0;else if(L.isInstancedMesh&&Ue.instancingMorph===!0&&L.morphTexture===null)Je=!0;else if(L.isInstancedMesh&&Ue.instancingMorph===!1&&L.morphTexture!==null)Je=!0;else if(Ue.envMap!==be)Je=!0;else if(G.fog===!0&&Ue.fog!==oe)Je=!0;else if(Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==xe.numPlanes||Ue.numIntersection!==xe.numIntersection))Je=!0;else if(Ue.vertexAlphas!==Ne)Je=!0;else if(Ue.vertexTangents!==Oe)Je=!0;else if(Ue.morphTargets!==De)Je=!0;else if(Ue.morphNormals!==Ke)Je=!0;else if(Ue.morphColors!==at)Je=!0;else if(Ue.toneMapping!==vt)Je=!0;else if(Ue.morphTargetsCount!==ht)Je=!0}else Je=!0,Ue.__version=G.version;let $t=Ue.currentProgram;if(Je===!0)$t=Ys(G,z,L);let Ti=!1,Qt=!1,us=!1,mt=$t.getUniforms(),rn=Ue.uniforms;if(me.useProgram($t.program))Ti=!0,Qt=!0,us=!0;if(G.id!==O)O=G.id,Qt=!0;if(Ti||S!==v){if(me.buffers.depth.getReversed()&&v.reversedDepth!==!0)v._reversedDepth=!0,v.updateProjectionMatrix();mt.setValue(w,"projectionMatrix",v.projectionMatrix),mt.setValue(w,"viewMatrix",v.matrixWorldInverse);let Zt=mt.map.cameraPosition;if(Zt!==void 0)Zt.setValue(w,Q.setFromMatrixPosition(v.matrixWorld));if(ze.logarithmicDepthBuffer)mt.setValue(w,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2));if(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)mt.setValue(w,"isOrthographic",v.isOrthographicCamera===!0);if(S!==v)S=v,Qt=!0,us=!0}if(L.isSkinnedMesh){mt.setOptional(w,L,"bindMatrix"),mt.setOptional(w,L,"bindMatrixInverse");let Ft=L.skeleton;if(Ft){if(Ft.boneTexture===null)Ft.computeBoneTexture();mt.setValue(w,"boneTexture",Ft.boneTexture,ne)}}if(L.isBatchedMesh){if(mt.setOptional(w,L,"batchingTexture"),mt.setValue(w,"batchingTexture",L._matricesTexture,ne),mt.setOptional(w,L,"batchingIdTexture"),mt.setValue(w,"batchingIdTexture",L._indirectTexture,ne),mt.setOptional(w,L,"batchingColorTexture"),L._colorsTexture!==null)mt.setValue(w,"batchingColorTexture",L._colorsTexture,ne)}let an=H.morphAttributes;if(an.position!==void 0||an.normal!==void 0||an.color!==void 0)Fe.update(L,H,$t);if(Qt||Ue.receiveShadow!==L.receiveShadow)Ue.receiveShadow=L.receiveShadow,mt.setValue(w,"receiveShadow",L.receiveShadow);if(G.isMeshGouraudMaterial&&G.envMap!==null)rn.envMap.value=be,rn.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1;if(G.isMeshStandardMaterial&&G.envMap===null&&z.environment!==null)rn.envMapIntensity.value=z.environmentIntensity;if(Qt){if(mt.setValue(w,"toneMappingExposure",x.toneMappingExposure),Ue.needsLights)Wd(rn,us);if(oe&&G.fog===!0)Y.refreshFogUniforms(rn,oe);Y.refreshMaterialUniforms(rn,G,te,W,p.state.transmissionRenderTarget[v.id]),Fs.upload(w,Wl(Ue),rn,ne)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0)Fs.upload(w,Wl(Ue),rn,ne),G.uniformsNeedUpdate=!1;if(G.isSpriteMaterial)mt.setValue(w,"center",L.center);if(mt.setValue(w,"modelViewMatrix",L.modelViewMatrix),mt.setValue(w,"normalMatrix",L.normalMatrix),mt.setValue(w,"modelMatrix",L.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Ft=G.uniformsGroups;for(let Zt=0,_a=Ft.length;Zt<_a;Zt++){let ri=Ft[Zt];ye.update(ri,$t),ye.bind(ri,$t)}}return $t}function Wd(v,z){v.ambientLightColor.needsUpdate=z,v.lightProbe.needsUpdate=z,v.directionalLights.needsUpdate=z,v.directionalLightShadows.needsUpdate=z,v.pointLights.needsUpdate=z,v.pointLightShadows.needsUpdate=z,v.spotLights.needsUpdate=z,v.spotLightShadows.needsUpdate=z,v.rectAreaLights.needsUpdate=z,v.hemisphereLights.needsUpdate=z}function jd(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(v,z,H){let G=j.get(v);if(G.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1)G.__useRenderToTexture=!1;j.get(v.texture).__webglTexture=z,j.get(v.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:H,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,z){let H=j.get(v);H.__webglFramebuffer=z,H.__useDefaultFramebuffer=z===void 0};let Xd=w.createFramebuffer();this.setRenderTarget=function(v,z=0,H=0){P=v,I=z,R=H;let G=!0,L=null,oe=!1,ve=!1;if(v){let be=j.get(v);if(be.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(w.FRAMEBUFFER,null),G=!1;else if(be.__webglFramebuffer===void 0)ne.setupRenderTarget(v);else if(be.__hasExternalTextures)ne.rebindTextures(v,j.get(v.texture).__webglTexture,j.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let De=v.depthTexture;if(be.__boundDepthTexture!==De){if(De!==null&&j.has(De)&&(v.width!==De.image.width||v.height!==De.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(v)}}let Ne=v.texture;if(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)ve=!0;let Oe=j.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget){if(Array.isArray(Oe[z]))L=Oe[z][H];else L=Oe[z];oe=!0}else if(v.samples>0&&ne.useMultisampledRTT(v)===!1)L=j.get(v).__webglMultisampledFramebuffer;else if(Array.isArray(Oe))L=Oe[H];else L=Oe;b.copy(v.viewport),C.copy(v.scissor),B=v.scissorTest}else b.copy(X).multiplyScalar(te).floor(),C.copy(re).multiplyScalar(te).floor(),B=ie;if(H!==0)L=Xd;if(me.bindFramebuffer(w.FRAMEBUFFER,L)&&G)me.drawBuffers(v,L);if(me.viewport(b),me.scissor(C),me.setScissorTest(B),oe){let be=j.get(v.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+z,be.__webglTexture,H)}else if(ve){let be=z;for(let Ne=0;Ne<v.textures.length;Ne++){let Oe=j.get(v.textures[Ne]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+Ne,Oe.__webglTexture,H,be)}}else if(v!==null&&H!==0){let be=j.get(v.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,be.__webglTexture,H)}O=-1},this.readRenderTargetPixels=function(v,z,H,G,L,oe,ve,we=0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=j.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ve!==void 0)be=be[ve];if(be){me.bindFramebuffer(w.FRAMEBUFFER,be);try{let Ne=v.textures[we],{format:Oe,type:De}=Ne;if(!ze.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ze.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(z>=0&&z<=v.width-G&&(H>=0&&H<=v.height-L)){if(v.textures.length>1)w.readBuffer(w.COLOR_ATTACHMENT0+we);w.readPixels(z,H,G,L,ke.convert(Oe),ke.convert(De),oe)}}finally{let Ne=P!==null?j.get(P).__webglFramebuffer:null;me.bindFramebuffer(w.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(v,z,H,G,L,oe,ve,we=0){if(!(v&&v.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=j.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ve!==void 0)be=be[ve];if(be)if(z>=0&&z<=v.width-G&&(H>=0&&H<=v.height-L)){me.bindFramebuffer(w.FRAMEBUFFER,be);let Ne=v.textures[we],{format:Oe,type:De}=Ne;if(!ze.textureFormatReadable(Oe))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ze.textureTypeReadable(De))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=w.createBuffer();if(w.bindBuffer(w.PIXEL_PACK_BUFFER,Ke),w.bufferData(w.PIXEL_PACK_BUFFER,oe.byteLength,w.STREAM_READ),v.textures.length>1)w.readBuffer(w.COLOR_ATTACHMENT0+we);w.readPixels(z,H,G,L,ke.convert(Oe),ke.convert(De),0);let at=P!==null?j.get(P).__webglFramebuffer:null;me.bindFramebuffer(w.FRAMEBUFFER,at);let vt=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await dc(w,vt,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Ke),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,oe),w.deleteBuffer(Ke),w.deleteSync(vt),oe}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,z=null,H=0){let G=Math.pow(2,-H),L=Math.floor(v.image.width*G),oe=Math.floor(v.image.height*G),ve=z!==null?z.x:0,we=z!==null?z.y:0;ne.setTexture2D(v,0),w.copyTexSubImage2D(w.TEXTURE_2D,H,0,0,ve,we,L,oe),me.unbindTexture()};let Zd=w.createFramebuffer(),qd=w.createFramebuffer();if(this.copyTextureToTexture=function(v,z,H=null,G=null,L=0,oe=null){if(oe===null)if(L!==0)Vi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=L,L=0;else oe=0;let ve,we,be,Ne,Oe,De,Ke,at,vt,ut=v.isCompressedTexture?v.mipmaps[oe]:v.image;if(H!==null)ve=H.max.x-H.min.x,we=H.max.y-H.min.y,be=H.isBox3?H.max.z-H.min.z:1,Ne=H.min.x,Oe=H.min.y,De=H.isBox3?H.min.z:0;else{let an=Math.pow(2,-L);if(ve=Math.floor(ut.width*an),we=Math.floor(ut.height*an),v.isDataArrayTexture)be=ut.depth;else if(v.isData3DTexture)be=Math.floor(ut.depth*an);else be=1;Ne=0,Oe=0,De=0}if(G!==null)Ke=G.x,at=G.y,vt=G.z;else Ke=0,at=0,vt=0;let ht=ke.convert(z.format),Ue=ke.convert(z.type),pt;if(z.isData3DTexture)ne.setTexture3D(z,0),pt=w.TEXTURE_3D;else if(z.isDataArrayTexture||z.isCompressedArrayTexture)ne.setTexture2DArray(z,0),pt=w.TEXTURE_2D_ARRAY;else ne.setTexture2D(z,0),pt=w.TEXTURE_2D;w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,z.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,z.unpackAlignment);let Je=w.getParameter(w.UNPACK_ROW_LENGTH),$t=w.getParameter(w.UNPACK_IMAGE_HEIGHT),Ti=w.getParameter(w.UNPACK_SKIP_PIXELS),Qt=w.getParameter(w.UNPACK_SKIP_ROWS),us=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,ut.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,ut.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Ne),w.pixelStorei(w.UNPACK_SKIP_ROWS,Oe),w.pixelStorei(w.UNPACK_SKIP_IMAGES,De);let mt=v.isDataArrayTexture||v.isData3DTexture,rn=z.isDataArrayTexture||z.isData3DTexture;if(v.isDepthTexture){let an=j.get(v),Ft=j.get(z),Zt=j.get(an.__renderTarget),_a=j.get(Ft.__renderTarget);me.bindFramebuffer(w.READ_FRAMEBUFFER,Zt.__webglFramebuffer),me.bindFramebuffer(w.DRAW_FRAMEBUFFER,_a.__webglFramebuffer);for(let ri=0;ri<be;ri++){if(mt)w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,j.get(v).__webglTexture,L,De+ri),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,j.get(z).__webglTexture,oe,vt+ri);w.blitFramebuffer(Ne,Oe,ve,we,Ke,at,ve,we,w.DEPTH_BUFFER_BIT,w.NEAREST)}me.bindFramebuffer(w.READ_FRAMEBUFFER,null),me.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(L!==0||v.isRenderTargetTexture||j.has(v)){let an=j.get(v),Ft=j.get(z);me.bindFramebuffer(w.READ_FRAMEBUFFER,Zd),me.bindFramebuffer(w.DRAW_FRAMEBUFFER,qd);for(let Zt=0;Zt<be;Zt++){if(mt)w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,an.__webglTexture,L,De+Zt);else w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,an.__webglTexture,L);if(rn)w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ft.__webglTexture,oe,vt+Zt);else w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Ft.__webglTexture,oe);if(L!==0)w.blitFramebuffer(Ne,Oe,ve,we,Ke,at,ve,we,w.COLOR_BUFFER_BIT,w.NEAREST);else if(rn)w.copyTexSubImage3D(pt,oe,Ke,at,vt+Zt,Ne,Oe,ve,we);else w.copyTexSubImage2D(pt,oe,Ke,at,Ne,Oe,ve,we)}me.bindFramebuffer(w.READ_FRAMEBUFFER,null),me.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(rn)if(v.isDataTexture||v.isData3DTexture)w.texSubImage3D(pt,oe,Ke,at,vt,ve,we,be,ht,Ue,ut.data);else if(z.isCompressedArrayTexture)w.compressedTexSubImage3D(pt,oe,Ke,at,vt,ve,we,be,ht,ut.data);else w.texSubImage3D(pt,oe,Ke,at,vt,ve,we,be,ht,Ue,ut);else if(v.isDataTexture)w.texSubImage2D(w.TEXTURE_2D,oe,Ke,at,ve,we,ht,Ue,ut.data);else if(v.isCompressedTexture)w.compressedTexSubImage2D(w.TEXTURE_2D,oe,Ke,at,ut.width,ut.height,ht,ut.data);else w.texSubImage2D(w.TEXTURE_2D,oe,Ke,at,ve,we,ht,Ue,ut);if(w.pixelStorei(w.UNPACK_ROW_LENGTH,Je),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,$t),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Ti),w.pixelStorei(w.UNPACK_SKIP_ROWS,Qt),w.pixelStorei(w.UNPACK_SKIP_IMAGES,us),oe===0&&z.generateMipmaps)w.generateMipmap(pt);me.unbindTexture()},this.initRenderTarget=function(v){if(j.get(v).__webglFramebuffer===void 0)ne.setupRenderTarget(v)},this.initTexture=function(v){if(v.isCubeTexture)ne.setTextureCube(v,0);else if(v.isData3DTexture)ne.setTexture3D(v,0);else if(v.isDataArrayTexture||v.isCompressedArrayTexture)ne.setTexture2DArray(v,0);else ne.setTexture2D(v,0);me.unbindTexture()},this.resetState=function(){I=0,R=0,P=null,me.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ko}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}}var Jc={type:"change"},ul={type:"start"},Qc={type:"end"},Yr=new es,$c=new gn,vv=Math.cos(70*Io.DEG2RAD),wt=new D,Kt=2*Math.PI,ot={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},dl=0.000001;class fl extends Wr{constructor(e,t=null){super(e,t);if(this.state=ot.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Yn.ROTATE,MIDDLE:Yn.DOLLY,RIGHT:Yn.PAN},this.touches={ONE:Jn.ROTATE,TWO:Jn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new yn,this._lastTargetPosition=new D,this._quat=new yn().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Us,this._sphericalDelta=new Us,this._scale=1,this._panOffset=new D,this._rotateStart=new Ge,this._rotateEnd=new Ge,this._rotateDelta=new Ge,this._panStart=new Ge,this._panEnd=new Ge,this._panDelta=new Ge,this._dollyStart=new Ge,this._dollyEnd=new Ge,this._dollyDelta=new Ge,this._dollyDirection=new D,this._mouse=new Ge,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=yv.bind(this),this._onPointerDown=_v.bind(this),this._onPointerUp=xv.bind(this),this._onContextMenu=Av.bind(this),this._onMouseWheel=Mv.bind(this),this._onKeyDown=wv.bind(this),this._onTouchStart=Tv.bind(this),this._onTouchMove=Ev.bind(this),this._onMouseDown=bv.bind(this),this._onMouseMove=Sv.bind(this),this._interceptControlDown=Rv.bind(this),this._interceptControlUp=Cv.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Jc),this.update(),this.state=ot.NONE}update(e=null){let t=this.object.position;if(wt.copy(t).sub(this.target),wt.applyQuaternion(this._quat),this._spherical.setFromVector3(wt),this.autoRotate&&this.state===ot.NONE)this._rotateLeft(this._getAutoRotationAngle(e));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;if(isFinite(n)&&isFinite(i)){if(n<-Math.PI)n+=Kt;else if(n>Math.PI)n-=Kt;if(i<-Math.PI)i+=Kt;else if(i>Math.PI)i-=Kt;if(n<=i)this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(wt.setFromSpherical(this._spherical),wt.applyQuaternion(this._quatInverse),t.copy(this.target).add(wt),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=wt.length();r=this._clampDistance(o*this._scale);let a=o-r;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),s=!!a}else if(this.object.isOrthographicCamera){let o=new D(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=a!==this.object.zoom;let l=new D(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),r=wt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(r!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position);else if(Yr.origin.copy(this.object.position),Yr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Yr.direction))<vv)this.object.lookAt(this.target);else $c.setFromNormalAndCoplanarPoint(this.object.up,this.target),Yr.intersectPlane($c,this.target)}else if(this.object.isOrthographicCamera){let r=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom)this.object.updateProjectionMatrix(),s=!0}if(this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>dl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>dl||this._lastTargetPosition.distanceToSquared(this.target)>dl)return this.dispatchEvent(Jc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(e){if(e!==null)return Kt/60*this.autoRotateSpeed*e;else return Kt/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*0.01);return Math.pow(0.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){wt.setFromMatrixColumn(t,0),wt.multiplyScalar(-e),this._panOffset.add(wt)}_panUp(e,t){if(this.screenSpacePanning===!0)wt.setFromMatrixColumn(t,1);else wt.setFromMatrixColumn(t,0),wt.crossVectors(this.object.up,wt);wt.multiplyScalar(e),this._panOffset.add(wt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;wt.copy(i).sub(this.target);let s=wt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,s=t-n.top,{width:r,height:o}=n;this._mouse.x=i/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Kt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Kt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){if(this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){if(this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0)this._dollyIn(this._getZoomScale(e.deltaY));else if(e.deltaY>0)this._dollyOut(this._getZoomScale(e.deltaY));this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(Kt*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);t=!0;break;case this.keys.BOTTOM:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(-Kt*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);t=!0;break;case this.keys.LEFT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(Kt*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);t=!0;break;case this.keys.RIGHT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(-Kt*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);t=!0;break}if(t)e.preventDefault(),this.update()}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enablePan)this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enableRotate)this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=0.5*(e.pageX+n.x),s=0.5*(e.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Kt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Kt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*0.5,o=(e.pageY+t.y)*0.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enablePan)this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enableRotate)this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];if(t===void 0)t=new Ge,this._pointerPositions[e.pointerId]=t;t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}if(e.ctrlKey&&!this._controlActive)n.deltaY*=10;return n}}function _v(e){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(e))return;if(this._addPointer(e),e.pointerType==="touch")this._onTouchStart(e);else this._onMouseDown(e)}function yv(e){if(this.enabled===!1)return;if(e.pointerType==="touch")this._onTouchMove(e);else this._onMouseMove(e)}function xv(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Qc),this.state=ot.NONE;break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function bv(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Yn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=ot.DOLLY;break;case Yn.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=ot.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=ot.ROTATE}break;case Yn.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=ot.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=ot.PAN}break;default:this.state=ot.NONE}if(this.state!==ot.NONE)this.dispatchEvent(ul)}function Sv(e){switch(this.state){case ot.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case ot.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case ot.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function Mv(e){if(this.enabled===!1||this.enableZoom===!1||this.state!==ot.NONE)return;e.preventDefault(),this.dispatchEvent(ul),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Qc)}function wv(e){if(this.enabled===!1)return;this._handleKeyDown(e)}function Tv(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case Jn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=ot.TOUCH_ROTATE;break;case Jn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=ot.TOUCH_PAN;break;default:this.state=ot.NONE}break;case 2:switch(this.touches.TWO){case Jn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=ot.TOUCH_DOLLY_PAN;break;case Jn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=ot.TOUCH_DOLLY_ROTATE;break;default:this.state=ot.NONE}break;default:this.state=ot.NONE}if(this.state!==ot.NONE)this.dispatchEvent(ul)}function Ev(e){switch(this._trackPointer(e),this.state){case ot.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case ot.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case ot.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case ot.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=ot.NONE}}function Av(e){if(this.enabled===!1)return;e.preventDefault()}function Rv(e){if(e.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function Cv(e){if(e.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function Qr(e,t,n){let i=e.length,s=new Uint32Array(2*i),r=new Float32Array(6*i),o=[];return e.forEach(([a,l,h],c)=>{let d=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let u=a;u<a+l;u++)for(let m=0,y=3*(n?n[u]:u);m<3;m++){let _=t[y+m];if(_<d[m])d[m]=_;if(_>d[m+3])d[m+3]=_}s[2*c]=a,s[2*c+1]=l,r.set(d,6*c),o.push(h)}),{n:i,at:s,box:r,id:o}}var pl=new ct,ed=new Ge,bi=new Vr,On=new D,Lt=new D,Jr=new D;function kv(e,t,n){let i=0,s=n;for(let r=0;r<3;r++){let o=r?r===1?On.y:On.z:On.x,a=r?r===1?Lt.y:Lt.z:Lt.x,l=e[6*t+r]-0.000001,h=e[6*t+r+3]+0.000001;if(Math.abs(a)<0.000000000001){if(o<l||o>h)return 1/0;continue}let c=(l-o)/a,d=(h-o)/a;if(c<d){if(c>i)i=c;if(d<s)s=d}else{if(d>i)i=d;if(c<s)s=c}if(i>s)return 1/0}return i}function $r(e,t,n,i,s){let r=e[t],o=e[t+1],a=e[t+2],l=e[n]-r,h=e[n+1]-o,c=e[n+2]-a,d=e[i]-r,u=e[i+1]-o,m=e[i+2]-a,y=Lt.y*m-Lt.z*u,_=Lt.z*d-Lt.x*m,p=Lt.x*u-Lt.y*d,f=l*y+h*_+c*p;if(s?Math.abs(f)<0.00000000000000000001:f<0.00000000000000000001)return 1/0;let E=On.x-r,x=On.y-o,T=On.z-a,I=(E*y+x*_+T*p)/f;if(I<0||I>1)return 1/0;let R=x*c-T*h,P=T*l-E*c,O=E*h-x*l,S=(Lt.x*R+Lt.y*P+Lt.z*O)/f;if(S<0||I+S>1)return 1/0;return(d*R+u*P+m*O)/f}function td({ren:e,cam:t,orb:n,roots:i,seen:s=()=>!0,front:r=()=>null,text:o,wide:a=()=>!1,redraw:l,tip:h}){let c=e.domElement,d=new Map,u=new Map,m=new Map,y=null,_=0,p=0,f=0,E=0,x=null,T=!1,I=null,R=(A)=>{for(let q=A;q;q=q.parent)if(!q.visible)return!1;return!0},P=()=>I||=i.flatMap((A)=>{let q=[];return A.traverse((X)=>{if(X.isMesh&&!X.userData.over&&!X.userData.mute)q.push(X)}),q});function O(A,q){t.updateMatrixWorld();for(let F of i)F.updateMatrixWorld();let X=c.getBoundingClientRect();ed.set((A-X.left)/X.width*2-1,1-(q-X.top)/X.height*2),bi.setFromCamera(ed,t);let re=1/0,ie=null;for(let F of P()){if(F.material.transparent||!R(F))continue;let J=F.geometry,Q=J.attributes.position.array,fe=F.userData.parts,Ae=F.material.side===Dt;pl.copy(F.matrixWorld).invert(),On.copy(bi.ray.origin).applyMatrix4(pl);{let le=pl.elements,w=bi.ray.direction;Lt.set(le[0]*w.x+le[4]*w.y+le[8]*w.z,le[1]*w.x+le[5]*w.y+le[9]*w.z,le[2]*w.x+le[6]*w.y+le[10]*w.z)}let Re=(le,w)=>{if(le>t.near&&le<re&&s(F,Jr.copy(bi.ray.direction).multiplyScalar(le).add(bi.ray.origin)))re=le,ie={m:F,who:w}};if(fe){let le=J.index?.array;for(let w=0;w<fe.n;w++)if(kv(fe.box,w,re)<re)for(let Se=fe.at[2*w],Ie=Se+fe.at[2*w+1];Se<Ie;Se+=3)Re(le?$r(Q,3*le[Se],3*le[Se+1],3*le[Se+2],Ae):$r(Q,3*Se,3*Se+3,3*Se+6,Ae),fe.id[w])}else{if(!J.boundingSphere)J.computeBoundingSphere();let le=J.boundingSphere,w=Jr.copy(le.center).sub(On).dot(Lt)/Lt.lengthSq();if(Jr.copy(Lt).multiplyScalar(w).add(On).distanceToSquared(le.center)>le.radius**2)continue;let Se=J.index?.array,Ie=J.drawRange,ze=Math.min(Se?Se.length:Q.length/3,Ie.start+Ie.count);for(let me=Ie.start;me+2<ze;me+=3)Re(Se?$r(Q,3*Se[me],3*Se[me+1],3*Se[me+2],Ae):$r(Q,3*me,3*me+3,3*me+6,Ae),null)}}if(!ie)return null;let Ce=ie.who??S(ie.m),ue=r(Ce,Jr.copy(bi.ray.direction).multiplyScalar(re).add(bi.ray.origin),t.position);return ue?{m:ie.m,who:ue,id:ue}:{...ie,id:Ce}}let S=(A)=>A.userData.help||A.userData.layer;function b(A,q){let X=new qt;for(let F in A.geometry.attributes)if(F==="position")X.setAttribute(F,A.geometry.attributes[F]);if(X.setIndex(A.geometry.index),!q)X.setDrawRange(A.geometry.drawRange.start,A.geometry.drawRange.count);X.boundingSphere=A.geometry.boundingSphere||(A.geometry.computeBoundingSphere(),A.geometry.boundingSphere);let re=A.material.clippingPlanes||null,ie=A.material.side,Ce=ie+"|"+(re?re.length:0);if(!d.has(Ce))d.set(Ce,new ts({color:16757575,transparent:!0,opacity:0.3,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4,clippingPlanes:re,side:ie,toneMapped:!1}));for(let[F,J]of q||[])X.addGroup(F,J,0);let ue=new bt(X,q?[d.get(Ce)]:d.get(Ce));if(ue.userData.over=!0,ue.renderOrder=5,ue.visible=!1,ue.frustumCulled=A.frustumCulled,A.parent.add(ue),!A.matrixAutoUpdate)ue.matrixAutoUpdate=!1,ue.matrix.copy(A.matrix);else ue.position.copy(A.position),ue.quaternion.copy(A.quaternion),ue.scale.copy(A.scale);return ue}function C(A){if(a(A.id))return[];let q=A.who===null?A.m.uuid:A.id;if(m.has(q))return m.get(q);let X=[];if(A.who===null)X.push(b(A.m,null));else for(let re of P()){let ie=re.userData.parts,Ce=[];if(!ie)continue;for(let ue=0;ue<ie.n;ue++)if(ie.id[ue]===A.id){let F=ie.at[2*ue],J=ie.at[2*ue+1],Q=Ce.at(-1);if(Q&&Q[0]+Q[1]===F)Q[1]+=J;else Ce.push([F,J])}if(Ce.length)X.push(b(re,Ce))}return m.set(q,X),X}function B(A,q,X){let{offsetWidth:re,offsetHeight:ie}=h,ue=c.getBoundingClientRect(),F=Math.min(innerWidth,Math.max(ue.right,re+16))-8,J=innerHeight-8,Q=X?A-re/2:A+16,fe=X?q-ie-22:q+20;if(Q+re>F&&!X)Q=A-re-12;if(Q=Math.max(8,Math.min(Q,F-re)),fe+ie>J)fe=q-ie-14;if(fe<8)fe=Math.min(q+22,J-ie);h.style.transform=`translate(${Math.round(Q)}px,${Math.round(fe)}px)`}function V(A){h.replaceChildren();let q=document.createElement("b");q.textContent=A[0],h.append(q);for(let[X,re]of[[1,"veta"],[2,"jistota"]])if(A[X]){let ie=document.createElement("span");ie.className=re,ie.textContent=A[X],h.append(ie)}h.hidden=!1}function N(){if(clearTimeout(_),h.dataset.kind)delete h.dataset.kind,h.hidden=!0;if(y){for(let A of y.l)A.visible=!1;y=null,l()}}function K(A,q,X){let re=performance.now(),ie=O(A,q),Ce=ie&&o(ie.id);if(E=performance.now(),te.ms=E-re,!Ce)return N();let ue=ie.who===null?ie.m.uuid:ie.id;if(y?.own!==ue){N();let F=C(ie);for(let J of F)J.visible=!0;y={own:ue,l:F,id:ie.id},V(Ce),h.dataset.kind="cast",l()}B(A,q,X)}c.addEventListener("pointermove",(A)=>{if(A.pointerType==="touch"||T||A.buttons)return;p=A.clientX,f=A.clientY,clearTimeout(_),_=setTimeout(K,y?Math.max(0,50-(performance.now()-E)):160,p,f)}),c.addEventListener("pointerleave",N),c.addEventListener("wheel",N,{passive:!0}),c.addEventListener("pointerdown",(A)=>{x=[A.clientX,A.clientY,A.pointerType],clearTimeout(_)}),n.addEventListener("start",()=>T=!0),n.addEventListener("end",()=>T=!1),n.addEventListener("change",()=>{if(T)N()}),c.addEventListener("click",(A)=>{if(!x||Math.hypot(A.clientX-x[0],A.clientY-x[1])>6)return;let q=x[2]!=="mouse";if(K(A.clientX,A.clientY,q),q&&y)_=setTimeout(N,9000)}),addEventListener("keydown",(A)=>{if(A.key==="Escape")N()}),addEventListener("blur",N),addEventListener("pointerdown",(A)=>{if(A.target!==c)N()},!0);function W(A){let q=()=>{N(),V([A.getAttribute("aria-label")]),h.dataset.kind="tlacitko";let X=A.getBoundingClientRect(),{offsetWidth:re,offsetHeight:ie}=h;h.style.transform=`translate(${Math.round(Math.min(Math.max(8,X.left+X.width/2-re/2),innerWidth-re-8))}px,${Math.round(X.bottom+ie+14>innerHeight?X.top-ie-8:X.bottom+8)}px)`};A.addEventListener("pointerenter",(X)=>{if(X.pointerType==="mouse"&&!A.disabled)clearTimeout(_),_=setTimeout(q,350)}),A.addEventListener("focus",()=>{if(A.matches(":focus-visible"))q()});for(let X of["pointerleave","blur","click"])A.addEventListener(X,N)}let te={pick:O,show:K,hide:N,button:W,ms:0,roots(A){if(N(),i=A,I=null,!u.has(A[0]))u.set(A[0],new Map);m=u.get(A[0])},get id(){return y?.id??null},get count(){return P().length}};return te}var Pv=[1,60,1440,86400];var Iv={cs:"cs-CZ",en:"en-GB",de:"de-DE"},ti={pause:["Pozastavit","Pause","Anhalten"],start:["Spustit","Start","Starten"],speed:["Rychlost času","Speed of time","Geschwindigkeit der Zeit"],perday:["den/s","day/s","Tag/s"],moments:["Nastavit čas","Set the time","Zeit einstellen"],now:["Aktuální čas","Current time","Aktuelle Zeit"],service:["Uvedení do provozu","Put into service","Inbetriebnahme"],design:["Datum návrhu","Date of the design","Datum des Entwurfs"],when:["Datum a hodina","Date and time","Datum und Uhrzeit"],date:["Datum","Date","Datum"],hour:["Hodina","Time","Uhrzeit"],kind:["Druh času","Kind of time","Art der Zeit"],m30:["−30 dnů","−30 days","−30 Tage"],m1:["−1 den","−1 day","−1 Tag"],p1:["+1 den","+1 day","+1 Tag"],p30:["+30 dnů","+30 days","+30 Tage"],help:["Nápověda","Help","Hilfe"],done:["Zavřít","Close","Schließen"],hNow:["nastaví dnešní den a hodinu, čas pak běží dál","sets today’s date and time, and time runs on","stellt den heutigen Tag und die Uhrzeit ein, die Zeit läuft dann weiter"],hService:["nastaví den, kdy orloj začal sloužit; co o něm víme, je v ovládání","sets the day the clock came into use; the controls tell what is known about it","stellt den Tag ein, an dem die Uhr in Dienst ging; was darüber bekannt ist, steht in der Steuerung"],hDesign:["nastaví den, ke kterému se návrh váže; orloj podle něj nevznikl","sets the day connected with the design; the clock was never built to it","stellt den Tag ein, mit dem der Entwurf verbunden ist; gebaut wurde die Uhr danach nie"],hDrag:["Tažení","Dragging","Ziehen"],hDragT:["otáčí pohledem, dvěma prsty nebo pravým tlačítkem ho posunete","turns the view; two fingers or the right button move it","dreht die Ansicht, mit zwei Fingern oder der rechten Taste verschieben Sie sie"],hWheel:["Kolečko","Wheel","Mausrad"],hWheelT:["přiblíží a oddálí","zooms in and out","vergrößert und verkleinert"],hOver:["Najetí myší","Pointing","Zeigen"],hOverT:["po chvilce řekne, co část ukazuje nebo koho představuje, na telefonu klepněte","after a moment tells what a part shows or whom it represents; on a phone, tap","sagt nach einem Augenblick, was ein Teil zeigt oder wen er darstellt, auf dem Telefon tippen"],hSpace:["Mezerník","Space","Leertaste"],hSpaceT:["zastaví a pustí čas","stops and starts time","hält die Zeit an und startet sie"],hArrows:["předchozí a další zastávka","previous and next stop","vorige und nächste Station"],hO:["ovládání","controls","Steuerung"],hF:["celá obrazovka","full screen","Vollbild"]},nd={solar:[["Pravý sluneční čas, od hodinek se liší.","True solar time, it differs from your watch.","Wahre Sonnenzeit, sie weicht von Ihrer Uhr ab."],["Hodiny ukazují pravý sluneční čas v Olomouci: ve dvanáct je Slunce nejvýš. Od dnešních hodinek se liší až o půl hodiny, v létě o další hodinu.","The dials show the true solar time of Olomouc: at twelve the Sun is highest. It differs from the watch by up to half an hour, in summer by one hour more.","Die Zifferblätter zeigen die wahre Sonnenzeit von Olmütz: Um zwölf steht die Sonne am höchsten. Sie weicht von der heutigen Uhr um bis zu einer halben Stunde ab, im Sommer um eine weitere Stunde."]],zone:[["Středoevropský čas bez letního posunu.","Central European Time without summer time.","Mitteleuropäische Zeit ohne Sommerzeit."],["Který čas orloj ukazoval, prameny nepíšou. Model počítá se středoevropským časem bez letního posunu, v létě je proto o hodinu pozadu za dnešními hodinkami.","The sources do not say which time the clock kept. The model uses Central European Time without summer time, so in summer it is an hour behind today’s watches.","Welche Zeit die Uhr zeigte, sagen die Quellen nicht. Das Modell rechnet mit mitteleuropäischer Zeit ohne Sommerzeit, im Sommer geht es daher eine Stunde hinter heutigen Uhren."]],watch:[["Čas dnešních hodinek v Olomouci.","The time of today’s watches in Olomouc.","Die Zeit heutiger Uhren in Olmütz."],["Model jde podle dnešních hodinek v Olomouci: středoevropský čas, v létě letní.","The model follows today’s watches in Olomouc: Central European Time, in summer summer time.","Das Modell folgt den heutigen Uhren in Olmütz: mitteleuropäische Zeit, im Sommer Sommerzeit."]],mean:[["Místní střední čas, nastavený podle dnešních hodinek.","Local mean time, set by today’s watches.","Mittlere Ortszeit, nach heutigen Uhren gestellt."],["Návrh počítá s místním středním časem olomouckým. Aktuální čas jen přebírá údaj dnešních hodinek v Olomouci. Skutečný místní čas by byl v zimě o 9 minut napřed, v létě o 51 minut pozadu.","The design reckons with the local mean time of Olomouc. The current time merely takes over what today’s watches in Olomouc show. The real local time would be 9 minutes ahead in winter and 51 minutes behind in summer.","Der Entwurf rechnet mit der mittleren Ortszeit von Olmütz. Die aktuelle Zeit übernimmt nur, was heutige Uhren in Olmütz zeigen. Die wirkliche Ortszeit ginge im Winter 9 Minuten vor und im Sommer 51 Minuten nach."]],local:[["Místní střední čas Olomouce, od hodinek se liší.","Local mean time of Olomouc, it differs from your watch.","Mittlere Ortszeit von Olmütz, sie weicht von Ihrer Uhr ab."],["Kterým časem se měl orloj řídit, nevíme. Model počítá s místním středním časem Olomouce. Proti dnešním hodinkám je v zimě o 9 minut napřed, v létě o 51 minut pozadu.","Which time the clock was to keep is not known. The model uses the local mean time of Olomouc. Compared with today’s watches it is 9 minutes ahead in winter and 51 minutes behind in summer.","Nach welcher Zeit die Uhr gehen sollte, wissen wir nicht. Das Modell rechnet mit der mittleren Ortszeit von Olmütz. Gegenüber heutigen Uhren geht es im Winter 9 Minuten vor und im Sommer 51 Minuten nach."]]},ml={1575:{at:[1575,9,28,10.25],kind:"solar",word:"service",line:["Zástupné datum. Astroláb vznikl v letech 1573 až 1575, den neznáme.","A stand-in date. The astrolabe was made from 1573 to 1575, the day is not known.","Ein Ersatzdatum. Das Astrolabium entstand von 1573 bis 1575, der Tag ist nicht bekannt."],more:["Smlouva s Paulem Fabriciem je z července 1573, nový astroláb pochází z let 1573 až 1575. Kdy orloj začal jít, nevíme. Datum 28. září 1575 i hodina 10.15 jsou zvolené. Počítáme podle dnešního kalendáře, tehdy se psalo 18. září.","The contract with Paul Fabricius dates from July 1573, the new astrolabe from 1573 to 1575. When the clock began to run is not known. The date, 28 September 1575, and the hour, 10:15, are chosen. We count by today’s calendar; at the time people wrote 18 September.","Der Vertrag mit Paul Fabricius ist vom Juli 1573, das neue Astrolabium stammt aus den Jahren 1573 bis 1575. Wann die Uhr in Gang kam, wissen wir nicht. Das Datum 28. September 1575 und die Uhrzeit 10.15 sind gewählt. Wir rechnen nach dem heutigen Kalender, damals schrieb man den 18. September."]},1662:{at:[1662,9,28,10.25],kind:"solar",word:"service",line:["Zástupné datum. Oprava je z let 1661 až 1662, den neznáme.","A stand-in date. The repair dates from 1661 to 1662, the day is not known.","Ein Ersatzdatum. Die Reparatur stammt von 1661 bis 1662, der Tag ist nicht bekannt."],more:["Orloj byl opravený v letech 1661 až 1662. Který den začal znovu jít, nevíme, a spodní část byla ještě v březnu 1664 nehotová. Datum 28. září 1662 i hodina 10.15 jsou zvolené.","The clock was repaired from 1661 to 1662. The day it began to run again is not known, and the lower part was still unfinished in March 1664. The date, 28 September 1662, and the hour, 10:15, are chosen.","Die Uhr wurde von 1661 bis 1662 repariert. An welchem Tag sie wieder in Gang kam, wissen wir nicht, und der untere Teil war noch im März 1664 unfertig. Das Datum 28. September 1662 und die Uhrzeit 10.15 sind gewählt."]},1747:{at:[1747,8,26,10.25],kind:"solar",word:"service",line:["Zástupné datum, den vjezdu kardinála Troyera. Kdy orloj začal jít, nevíme.","A stand-in date, the day Cardinal Troyer entered the town. When the clock began to run is not known.","Ein Ersatzdatum, der Tag des Einzugs von Kardinal Troyer. Wann die Uhr in Gang kam, wissen wir nicht."],more:["Den spuštění neznáme. V lednu 1747 stroje ještě nebyly hotové. Tlačítko proto nastaví 26. srpen 1747, kdy do Olomouce vjel kardinál Troyer. Hodina 10.15 je zvolená.","The day the clock was started is not known. In January 1747 the movements were not finished yet. The button therefore sets 26 August 1747, when Cardinal Troyer entered Olomouc. The hour, 10:15, is chosen.","Der Tag der Inbetriebnahme ist nicht bekannt. Im Januar 1747 waren die Werke noch nicht fertig. Die Schaltfläche stellt deshalb den 26. August 1747 ein, an dem Kardinal Troyer in Olmütz einzog. Die Uhrzeit 10.15 ist gewählt."]},1811:{at:[1811,7,30,10.25],kind:"solar",word:"service",line:["Červenec 1811, den neznáme. Nastavený je 30. červenec, den prohlídky znalců.","July 1811, the day is not known. The date set is 30 July, the day of an inspection by experts.","Juli 1811, der Tag ist nicht bekannt. Eingestellt ist der 30. Juli, der Tag einer Prüfung durch Sachverständige."],more:["Podle kalendáře Jurende na rok 1813 Briegel opravu dokončil v červenci 1811, den neuvádí. Tlačítko nastaví 30. červenec, kdy znalci zkoumali, jak orloj závisí na věžních hodinách. Hodina 10.15 je zvolená.","According to Jurende’s calendar for 1813 Briegel finished the repair in July 1811; it does not give the day. The button sets 30 July, when experts examined how the clock depended on the tower clock. The hour, 10:15, is chosen.","Nach Jurendes Kalender für 1813 vollendete Briegel die Wiederherstellung im Juli 1811, den Tag nennt er nicht. Die Schaltfläche stellt den 30. Juli ein, an dem Sachverständige prüften, wie die Kunstuhr von der Turmuhr abhing. Die Uhrzeit 10.15 ist gewählt."]},1832:{at:[1832,9,28,12],kind:"solar",word:"design",line:["Den, kterým je výkres datovaný. Orloj podle něj nevznikl.","The day written on the drawing. The clock was never built to it.","Der Tag, der auf der Zeichnung steht. Gebaut wurde die Uhr danach nie."],more:["Ludwig Leowille datoval výkres líce i řez strojem 28. září 1832. Podle literatury se návrh neuskutečnil, žádné uvedení do provozu proto není. Hodina dvanáct je zvolená, ručky na výkresu neukazují jeden okamžik.","Ludwig Leowille dated both the drawing of the front and the section of the movement 28 September 1832. According to the literature the design was not carried out, so it was never put into service. The hour, twelve, is chosen; the hands on the drawing do not show a single moment.","Ludwig Leowille datierte die Zeichnung der Schauseite und den Schnitt durch das Werk auf den 28. September 1832. Nach der Literatur wurde der Entwurf nicht ausgeführt, eine Inbetriebnahme gab es also nicht. Die Uhrzeit zwölf ist gewählt, die Zeiger auf der Zeichnung zeigen keinen einheitlichen Augenblick."]},1866:{at:[1866,6,10,12],kind:"watch",word:"design",line:["Den Holubovy nabídky. Orloj podle ní nevznikl.","The day of Holub’s offer. The clock was never built to it.","Der Tag von Holubs Angebot. Gebaut wurde die Uhr danach nie."],more:["Holub poslal nabídku 10. června 1866. Orloj podle ní nevznikl, žádné uvedení do provozu proto není. Hodina dvanáct je zvolená.","Holub sent his offer on 10 June 1866. The clock was never built to it, so it was never put into service. The hour, twelve, is chosen.","Holub schickte sein Angebot am 10. Juni 1866. Gebaut wurde die Uhr danach nie, eine Inbetriebnahme gab es also nicht. Die Uhrzeit zwölf ist gewählt."]},"1866-prokes":{at:[1866,2,25,10.25],kind:"local",word:"design",line:["Den zprávy o Prokešově nabídce. Orloj podle ní nevznikl.","The day of the report on Prokeš’s offer. The clock was never built to it.","Der Tag des Berichts über Prokešs Angebot. Gebaut wurde die Uhr danach nie."],more:["Dřevěný model datovaný není. Komise 25. února 1866 psala o Prokešově nabídce na opravu orloje a doporučila pozvat Holuba. Že k nabídce patřil právě tento model, je domněnka: kalendář na něm začíná až rokem 1870. Hodina 10.15 je zvolená.","The wooden model is not dated. On 25 February 1866 the committee reported on Prokeš’s offer to repair the clock and recommended inviting Holub. That this model belonged to the offer is conjecture: its calendar does not begin until 1870. The hour, 10:15, is chosen.","Das Holzmodell ist nicht datiert. Am 25. Februar 1866 berichtete die Kommission über Prokešs Angebot, die Uhr zu reparieren, und empfahl, Holub einzuladen. Dass gerade dieses Modell zum Angebot gehörte, ist eine Vermutung: Der Kalender darauf beginnt erst mit dem Jahr 1870. Die Uhrzeit 10.15 ist gewählt."]},1881:{at:[1881,11,29,10.133333333333333],kind:"mean",word:"design",line:["Den Holubova dopisu o návrhu. Orloj podle něj nevznikl.","The day of Holub’s letter on the design. The clock was never built to it.","Der Tag von Holubs Brief zum Entwurf. Gebaut wurde die Uhr danach nie."],more:["Holub 29. listopadu 1881 psal purkmistrovi, jak práce na návrhu pokračuje. Odevzdat ho měl do konce roku. Orloj podle něj nevznikl, žádné uvedení do provozu proto není. Hodina 10.08 je zvolená.","On 29 November 1881 Holub wrote to the mayor how the work on the design was going. He was to deliver it by the end of the year. The clock was never built to it, so it was never put into service. The hour, 10:08, is chosen.","Am 29. November 1881 schrieb Holub dem Bürgermeister, wie die Arbeit am Entwurf vorangeht. Abliefern sollte er ihn bis zum Jahresende. Gebaut wurde die Uhr danach nie, eine Inbetriebnahme gab es also nicht. Die Uhrzeit 10.08 ist gewählt."]},1898:{at:[1898,5,22,10.25],kind:"zone",word:"service",line:["Den slavnostního odhalení. Hodina je zvolená.","The day of the ceremonial unveiling. The hour is chosen.","Der Tag der feierlichen Enthüllung. Die Uhrzeit ist gewählt."],more:["Orloj byl odhalen v neděli 22. května 1898. V kolik hodin, prameny, které známe, nepíšou. Čas 10.15 je zvolený.","The clock was unveiled on Sunday 22 May 1898. The sources we know do not give the hour. The time 10:15 is chosen.","Die Uhr wurde am Sonntag, dem 22. Mai 1898, enthüllt. Die Stunde nennen die uns bekannten Quellen nicht. Die Uhrzeit 10.15 ist gewählt."]},1926:{at:[1926,7,1,10.25],kind:"zone",word:"service",line:["Zástupné datum. Přemalba je z let 1925 až 1927, den neznáme.","A stand-in date. The repainting dates from 1925 to 1927, the day is not known.","Ein Ersatzdatum. Die Neubemalung stammt von 1925 bis 1927, der Tag ist nicht bekannt."],more:["Jano Köhler orloj přemaloval v letech 1925 až 1927. Kdy byla nová podoba předána, nevíme. Datum 1. července 1926 i hodina 10.15 jsou zvolené.","Jano Köhler repainted the clock from 1925 to 1927. When the new state was handed over is not known. The date, 1 July 1926, and the hour, 10:15, are chosen.","Jano Köhler bemalte die Uhr in den Jahren 1925 bis 1927 neu. Wann die neue Fassung übergeben wurde, wissen wir nicht. Das Datum 1. Juli 1926 und die Uhrzeit 10.15 sind gewählt."]},1955:{at:[1955,5,9,11],kind:"watch",word:"service",line:["Slavnostní odhalení v 11 hodin, podle knihy Jana Drábka.","The ceremonial unveiling at 11 o’clock, according to the book by Jan Drábek.","Die feierliche Enthüllung um 11 Uhr, nach dem Buch von Jan Drábek."],more:["Orloj byl odhalen v pondělí 9. května 1955 v 11 hodin dopoledne. Datum i hodinu uvádí Jan Drábek v knize Olomoucký orloj z roku 1957.","The clock was unveiled on Monday 9 May 1955 at 11 in the morning. Both the date and the hour come from Jan Drábek’s book Olomoucký orloj of 1957.","Die Uhr wurde am Montag, dem 9. Mai 1955, um 11 Uhr vormittags enthüllt. Datum und Uhrzeit nennt Jan Drábek in seinem Buch Olomoucký orloj von 1957."]},2027:{at:[2026,12,31,15.25],kind:"watch",word:"design",line:["Den, kdy si orloj vymyslela umělá inteligence. Nikdy nevznikl.","The day artificial intelligence made the clock up. It was never built.","Der Tag, an dem sich eine künstliche Intelligenz die Uhr ausdachte. Gebaut wurde sie nie."],more:["Orloj 2027 je vymyšlený. Umělá inteligence ho navrhla 31. prosince 2026 odpoledne, nikdy nevznikl a nikdo ho stavět nechce. Hodina 15.15 je zvolená.","The clock of 2027 is invented. Artificial intelligence designed it on the afternoon of 31 December 2026; it was never built and nobody means to build it. The hour, 15:15, is chosen.","Die Uhr von 2027 ist erfunden. Eine künstliche Intelligenz entwarf sie am Nachmittag des 31. Dezember 2026; gebaut wurde sie nie, und niemand hat es vor. Die Uhrzeit 15.15 ist gewählt."]}},Kx=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Prague",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23"});var tt=(e,t={},...n)=>{let i=document.createElement(e);for(let s in t)if(s in i)i[s]=t[s];else i.setAttribute(s,t[s]);return i.append(...n),i},id=(e,t)=>(e%t+t)%t,Dv=(e,t,n)=>Math.min(n,Math.max(t,e)),ea=(e)=>String(e).padStart(2,"0");function sd({lang:e,id:t,day:n,date:i,low:s,high:r,now:o,moved:a,step:l,keys:h=[],plain:c,still:d,from:u=s,speed:m=1}){let y=(j)=>document.querySelector(j),_=(j)=>e()==="cs"?j.replace(/(^|[\s(„])((?:[kosuvzaiKOSUVZAI] )+)/g,(ne,Le,je)=>Le+je.replace(/ /g," ")):j,p=(j)=>_(j[{cs:0,en:1,de:2}[e()]]),f=!c&&!d,E=()=>{let[j,ne,Le,je]=ml[t()].at;return n(j,ne,Le)+je/24},x=f?o():u,T=!d&&!matchMedia("(prefers-reduced-motion: reduce)").matches,I=f?"now":"",R=0,P=[],O=(j,ne)=>(P.push([j,ne]),j),S=(j,ne)=>(j.onclick=ne,j),b=(j)=>{T=j&&!d,W.textContent=p(ti[T?"pause":"start"])},C=(j)=>{m=j;for(let ne of ie)ne.setAttribute("aria-pressed",+ne.dataset.speed===j)},B=(j)=>{if(I=j,!f)return;let ne=ml[t()];q.setAttribute("aria-pressed",j==="now"),X.setAttribute("aria-pressed",j==="own"),re.textContent=p(j==="own"?ne.line:nd[ne.kind][0])},V=(j,ne)=>{x=Dv(j,s,r),me(ne),a(x,ne)},N=(j)=>{B(""),V(j,!0)},K=(j)=>{B(j),C(1),b(!0),V(j==="now"?o():E(),!0)},W=S(tt("button",{id:"hrat",className:"hlavni"}),()=>b(!T)),te=tt("span",{id:"den"}),A=tt("span",{id:"hodina"}),q=S(O(tt("button",{id:"dnes"}),"now"),()=>K("now")),X=S(tt("button",{id:"puvodni"}),()=>K("own")),re=tt("p",{id:"okamzik","aria-live":"polite"}),ie=Pv.map((j)=>{let ne=S(tt("button",{textContent:j+"×"}),()=>{C(j),b(!0)});return ne.dataset.speed=j,ne}),Ce=(j,ne,...Le)=>{let je=tt("div",{id:j,className:"dily",role:"group"},...Le);return je.dataset.word=ne,je},ue=[...f?[Ce("okamziky","moments",q,X)]:[],Ce("rychlost","speed",...ie)];y("#ovladac").prepend(W,...ue.slice(0,-1),tt("div",{id:"cas"},te,A),ue.at(-1),...f?[re]:[]);let F=tt("input",{type:"date",id:"datum"}),J=tt("input",{type:"time",id:"hodiny"}),Q=tt("p",{id:"druh",className:"pozn"}),fe=tt("p",{id:"okamzik-vic",className:"pozn"});if(f){let j=(ne)=>i(ne).toISOString().slice(0,10);F.min=j(s),F.max=j(r),F.oninput=()=>{let[ne,Le,je]=F.value.split("-").map(Number),$e=Le&&je?n(ne,Le,je):NaN;if($e>=Math.floor(s)&&$e<=r)N($e+id(x,1))},J.oninput=()=>{let[ne,Le]=J.value.split(":").map(Number);if(Le>=0)N(Math.floor(x)+(ne*60+Le)/1440)},y("#kdy").append(O(tt("h3"),"when"),tt("div",{className:"pole"},O(tt("label",{htmlFor:"datum"}),"date"),F,O(tt("label",{htmlFor:"hodiny"}),"hour"),J),tt("div",{className:"rada ctyri",style:"margin-top:.6rem"},...[[-30,"m30"],[-1,"m1"],[1,"p1"],[30,"p30"]].map(([ne,Le])=>{let je=S(O(tt("button"),Le),()=>N(x+ne));return je.dataset.add=ne,je})),Q,fe)}else y("#kdy").hidden=!0;let Ae=y("#napoveda>dl"),Re=(...j)=>tt("dt",{},...j.flatMap((ne,Le)=>Le?[" ",tt("kbd",{textContent:ne})]:[ne.nodeType?ne:tt("kbd",{textContent:ne})])),le=(j,ne)=>Ae.append(j.tagName==="DT"?j:tt("dt",{},j),typeof ne==="string"?O(tt("dd"),ne):ne),w=(j)=>O(tt("dt"),j);le(w("hDrag"),"hDragT"),le(w("hWheel"),"hWheelT");for(let j of[...Ae.children].slice(-4))j.className="mys";le(w("hOver"),"hOverT");let Se=tt("dt"),Ie=tt("dd");if(f)le(w("now"),"hNow"),Ae.append(Se,Ie);if(!d)le(Re(O(tt("kbd"),"hSpace")),"hSpaceT");le(Re("←","→"),"hArrows");let ze=h.map(([j,ne])=>{let Le=tt("dd");return le(Re(j),Le),[Le,ne]});le(Re("O"),"hO"),le(Re("F"),"hF"),O(y("#napoveda>h2"),"help"),O(y("#napoveda form button"),"done"),addEventListener("keydown",(j)=>{let ne=document.activeElement,Le=j.key.toLowerCase(),je=h.find(($e)=>$e[0].toLowerCase()===Le);if(j.ctrlKey||j.metaKey||j.altKey||/INPUT|TEXTAREA|SELECT/.test(ne.tagName)||y("#napoveda").open)return;if(j.code==="Space"&&ne.tagName!=="BUTTON")b(!T);else if(Le==="arrowright")l(1);else if(Le==="arrowleft")l(-1);else if(Le==="o")y("#panel-btn").click();else if(Le==="f")y("#cela").click();else if(je)je[2]();else return;j.preventDefault()});function me(j){let ne=performance.now();if(!j&&ne-R<120)return;R=ne;let Le=(se,Z,xe)=>{if(se[Z]!==xe)se[Z]=xe};if(d)return;if(c)return Le(A,"textContent",c(x));let je=x+0.000000011574074074074074,$e=Math.floor(id(je,1)*86400),M=Math.floor($e/3600),g=Math.floor($e/60)%60,U=i(je),Y=(se)=>U.toLocaleDateString(Iv[e()],{...se,timeZone:"UTC"});if(Le(A,"textContent",`${M}:${ea(g)}:${ea($e%60)}`),Le(te,"textContent",Y({day:"numeric",month:"short",year:"numeric"})),Le(y("#h-datum"),"textContent",Y({weekday:"long",day:"numeric",month:"long",year:"numeric"})),document.activeElement!==F)Le(F,"value",U.toISOString().slice(0,10));if(document.activeElement!==J)Le(J,"value",`${ea(M)}:${ea(g)}`)}function et(){for(let[j,ne]of P)j.textContent=p(ti[ne]);for(let[j,ne]of ze)j.textContent=p(ne);for(let j of ue)j.setAttribute("aria-label",p(ti[j.dataset.word]));if(ie.at(-1).textContent=p(ti.perday),f){let j=ml[t()];X.textContent=Se.textContent=p(ti[j.word]),Ie.textContent=p(ti[j.word==="design"?"hDesign":"hService"]);for(let[ne,Le,je]of[[Q,ti.kind,nd[j.kind][1]],[fe,ti[j.word],j.more]])ne.replaceChildren(tt("b",{textContent:p(Le)+": "}),p(je))}B(I),b(T),me(!0)}return C(m),{play:b,speeds:C,go:N,words:et,get D(){return x},get run(){return T},get speed(){return m},get lit(){return I},state(){if(I==="own")V(E(),!0);et()},tick(j){if(I&&T&&m!==1)B("");if(I==="now"&&!T&&Math.abs(o()-x)>0.0006944444444444445)B("");if(!T)return!1;let ne=I==="now"?o():x+j*m/86400;if(ne>r)b(!1);return V(ne),!0}}}var rd={title:["Barokní orloj v olomoucké radnici","The Baroque clock of the Olomouc town hall","Die barocke Uhr am Olmützer Rathaus"],back:["Všechny podoby orloje","All versions of the clock","Alle Fassungen der Uhr"],name1747:["Tereziánský orloj, 1747","The clock under Maria Theresa, 1747","Die Uhr unter Maria Theresia, 1747"],name1811:["Briegelův orloj, 1811","Briegel’s clock, 1811","Briegels Uhr, 1811"],over:["Orloj v olomoucké radnici","The clock of the Olomouc town hall","Die Uhr am Olmützer Rathaus"],states:["Podoba orloje","State of the clock","Zustand der Uhr"],loading:["Načítám model…","Loading the model…","Modell wird geladen…"],failed:["Model se nepodařilo načíst. Zkuste stránku obnovit.","The model could not be loaded. Please reload the page.","Das Modell konnte nicht geladen werden. Bitte die Seite neu laden."],ruler:["Vládce dne","Ruler of the day","Tagesregent"],sunin:["Slunce ve znamení","Sun in the sign of","Sonne im Zeichen"],age:["Stáří Měsíce","Age of the Moon","Mondalter"],controls:["Ovládání","Controls","Steuerung"],close:["Zavřít ovládání","Close the controls","Steuerung schließen"],parts:["Části ovládání","Parts of the controls","Teile der Steuerung"],theme:["Světlý nebo tmavý vzhled","Light or dark appearance","Helles oder dunkles Aussehen"],full:["Celá obrazovka","Full screen","Vollbild"],help:["Nápověda","Help","Hilfe"],tour:["Prohlídka","Tour","Rundgang"],stops:["Zastávky prohlídky","Stops of the tour","Stationen des Rundgangs"],prev:["Předchozí zastávka","Previous stop","Vorige Station"],next:["Další zastávka","Next stop","Nächste Station"],nth:["Zastávka {0} z {1}","Stop {0} of {1}","Station {0} von {1}"],note:["Polohy ručiček jsou dnešní výpočet, ne doklad o chodu původního stroje.","The positions of the hands are computed today; they are no evidence of how the original movement ran.","Die Stellungen der Zeiger sind heute berechnet und kein Beleg für den Gang des ursprünglichen Werks."],tabTime:["Čas","Time","Zeit"],tabModel:["O modelu","About the model","Zum Modell"],shows:["Co orloj právě ukazuje","What the clock shows now","Was die Uhr gerade zeigt"],rHour:["Hodina na astrolábu","Hour on the astrolabe","Stunde am Astrolabium"],rThird1747:["Naposledy odbilo","Last struck","Zuletzt geschlagen"],rThird1811:["Sekundy","Seconds","Sekunden"],rDay:["Den v kalendáři","Day in the calendar","Tag im Kalender"],rMoon:["Fáze Měsíce","Phase of the Moon","Mondphase"],whatis:["Co model ukazuje","What the model shows","Was das Modell zeigt"],moves:["Co se hýbe a co ne","What moves and what does not","Was sich bewegt und was nicht"],moves1:["Ručky, měsíční koule, síť hvězd, kalendář, kotouč vládců dnů a Měsíc v okně se otáčejí tak, jak to popisují prameny nebo jak plyne z dochovaných kusů. Kde se smysl nebo krok nezachoval, je zvolený dnes: kotouč vládců dnů například přeskakuje o půlnoci.","The hands, the Moon ball, the net of stars, the calendar, the disc of the rulers of the days and the Moon in the window turn as the sources describe or as follows from the surviving pieces. Where the sense or the step is not recorded it is a present-day choice: the disc of the rulers, for example, jumps at midnight.","Zeiger, Mondkugel, Sternennetz, Kalender, Scheibe der Tagesregenten und der Mond im Fenster drehen sich so, wie es die Quellen beschreiben oder wie es aus den erhaltenen Stücken folgt. Wo Drehsinn oder Schritt nicht überliefert sind, ist es eine heutige Wahl: Die Scheibe der Regenten springt zum Beispiel um Mitternacht."],moves2:["Figury, andělé a zvonky stojí. Prameny píšou, že se hýbaly, ale ne jak.","The figures, the angels and the bells stand still. The sources say that they moved, but not how.","Figuren, Engel und Glocken stehen still. Die Quellen schreiben, dass sie sich bewegten, aber nicht wie."],later:["Stav v roce 1863","The state in 1863","Der Zustand 1863"],credits:["Autor a použitá díla","Author and works used","Urheber und verwendete Werke"],author:["© 2026 David Knespl. Prameny: Vlastivědné muzeum v Olomouci (dochované kusy a fotografie orloje z roku 1863), popisy z let 1746 a 1813, akvarel J. V. Fischera z roku 1805.","© 2026 David Knespl. Sources: Regional Museum in Olomouc (surviving pieces and the photograph of the clock from 1863), descriptions of 1746 and 1813, a watercolour by J. V. Fischer of 1805.","© 2026 David Knespl. Quellen: Heimatkundliches Museum in Olmütz (erhaltene Stücke und die Fotografie der Uhr von 1863), Beschreibungen von 1746 und 1813, ein Aquarell von J. V. Fischer von 1805."],lib:["Prostor vykresluje knihovna three.js (licence MIT). Písmo na ciferníku vládců dnů je Yfrak od Yannise Haralambouse (licence SIL OFL 1.1).","The scene is drawn by the three.js library (MIT licence). The lettering on the dial of the rulers of the days is Yfrak by Yannis Haralambous (SIL OFL 1.1 licence).","Den Raum zeichnet die Bibliothek three.js (MIT-Lizenz). Die Schrift auf dem Zifferblatt der Tagesregenten ist Yfrak von Yannis Haralambous (Lizenz SIL OFL 1.1)."],hP:["přepne podobu 1747 a 1811","switches between 1747 and 1811","wechselt zwischen 1747 und 1811"],aHour:["Hodina za minutu","An hour a minute","Eine Stunde pro Minute"],aStrike:["Na celou hodinu","To the full hour","Zur vollen Stunde"],aMidnight:["Ukázat půlnoc","Show midnight","Mitternacht zeigen"],aDay:["Den za minutu","A day a minute","Ein Tag pro Minute"],aMonth:["O 30 dnů dál","30 days on","30 Tage weiter"],aMoon:["Den za sekundu","A day a second","Ein Tag pro Sekunde"],aWall:["Protější stěna","Opposite wall","Gegenüberliegende Wand"]};var ad=[["Beran","Aries","Widder"],["Býk","Taurus","Stier"],["Blíženci","Gemini","Zwillinge"],["Rak","Cancer","Krebs"],["Lev","Leo","Löwe"],["Panna","Virgo","Jungfrau"],["Váhy","Libra","Waage"],["Štír","Scorpio","Skorpion"],["Střelec","Sagittarius","Schütze"],["Kozoroh","Capricorn","Steinbock"],["Vodnář","Aquarius","Wassermann"],["Ryby","Pisces","Fische"]],od=[["nov","new Moon","Neumond"],["dorůstá","waxing crescent","zunehmende Sichel"],["první čtvrť","first quarter","erstes Viertel"],["dorůstá k úplňku","waxing gibbous","zunehmender Mond"],["úplněk","full Moon","Vollmond"],["ubývá po úplňku","waning gibbous","abnehmender Mond"],["poslední čtvrť","last quarter","letztes Viertel"],["ubývá","waning crescent","abnehmende Sichel"]];var Ut=Math.PI/180;var ld=23.5;var At=(e,t)=>(e%t+t)%t,Gt=(e)=>Math.sin(e*Ut),ta=(e)=>Math.cos(e*Ut),Si=(e,t,n,i=0)=>(Date.UTC(2000,t-1,n)+(Date.UTC(e,t-1,n)-Date.UTC(2000,t-1,n))-Date.UTC(2000,0,1))/86400000+i/24,na=(e)=>new Date(Date.UTC(2000,0,1)+Math.floor(e)*86400000),gl=(e,t)=>[At(Math.atan2(Gt(e)*ta(23.5)-Math.tan(t*Ut)*Gt(23.5),ta(e))/Ut,360),Math.asin(Gt(t)*ta(23.5)+ta(t)*Gt(23.5)*Gt(e))/Ut];function Bs(e){let t=Math.floor(e),n=(e-t)*24,i=t-0.5+(n-1.15)/24,s=357.528+0.9856003*i,r=280.46+0.9856474*i+1.915*Gt(s)+0.02*Gt(2*s),o=218.316+13.176396*i,a=134.963+13.064993*i,l=297.85+12.190749*i,h=93.272+13.22935*i,c=o+6.289*Gt(a)+1.274*Gt(2*l-a)+0.658*Gt(2*l)+0.214*Gt(2*a)-0.186*Gt(s),d=5.128*Gt(h),[u,m]=gl(r,0),[y,_]=gl(c,d),p=15*(n-12),f=u+p,E=na(e),x=E.getUTCFullYear(),T=x%4===0&&(x%100!==0||x%400===0);return{t:n,H:p,theta:At(f,360),dec:m,Hm:At(f-y,360),decm:_,phase:At(c-r,360),pair:At(c-r,720),L:At(r,360),week:E.getUTCDay(),day:Math.round((Date.UTC(x,E.getUTCMonth(),E.getUTCDate())-Date.UTC(x,0,1))/86400000)-(T&&E.getUTCMonth()>1?1:0)}}function hd(e){let t=(e-Date.UTC(2000,0,1))/86400000+0.04791666666666667,n=t-0.04791666666666667-0.5,i=357.528+0.9856003*n,s=280.46+0.9856474*n,r=s+1.915*Gt(i)+0.02*Gt(2*i);return t+(At(s-gl(r,0)[0]+180,360)-180)/360}var cd=3.0508474576271185,vl=(e)=>At(e+180,360)-180;function dd(e){let t=Bs(e),n=vl(t.H-t.Hm),i=-180-t.theta+t.H;return{E0:n,R0:i,at:(r)=>{let o=r-0.5-0.04791666666666667,a=n+12.203389830508474*(r-e),l=a+cd*Math.round(vl(297.85+12.190749*o-a)/cd),h=1.9666666666666666*(l-n),c=-180-(280.46+0.9856474*o),d=h+12*Math.round(-vl(c-i+0.0410958904109589*h)/0.4931506849315068);return{E:l,k30:d,k6:-9.833333333333334*(l-n),R:i-0.0410958904109589*d}}}}var ls={d:["Tvar podle dochovaného kusu v muzeu.","Shape after the surviving piece in the museum.","Form nach dem erhaltenen Stück im Museum."],k:["Dochovaný kus, model podle fotografie muzea. Boky a záda doplnil generativní model.","A surviving piece, modelled after the museum’s photograph. A generative model added the sides and the back.","Erhaltenes Stück, nach der Fotografie des Museums modelliert. Seiten und Rücken ergänzte ein generatives Modell."],o:["Tvar odečtený z fotografie z roku 1863.","Shape read from the photograph of 1863.","Form nach der Fotografie von 1863."],a:["Tvar odečtený ze starých vyobrazení.","Shape read from old pictures.","Form nach alten Abbildungen."],h:["Podoba je domněnka.","Its look is conjecture.","Das Aussehen ist eine Vermutung."],s:["Kdo tu stál, je doložené. Podobu vytvořil generativní model.","Who stood here is documented. The look was created by a generative model.","Wer hier stand, ist belegt. Das Aussehen schuf ein generatives Modell."],p:["Postavu dokládají vyobrazení. Podobu vytvořil generativní model.","The figure is known from pictures. The look was created by a generative model.","Die Figur ist durch Abbildungen belegt. Das Aussehen schuf ein generatives Modell."],m:["Námět je doložený. Provedení vytvořil generativní model.","The subject is documented. The execution is by a generative model.","Das Thema ist belegt. Die Ausführung schuf ein generatives Modell."],n:["Dnešní doplněk, bez opory v pramenech.","A present-day addition without support in the sources.","Heutige Ergänzung ohne Grundlage in den Quellen."],t:["Stav z 60. let 19. století podle fotografií. Jak tato část vypadala v době tohoto orloje, není ověřené.","The state of the 1860s after photographs. How this part looked in the time of this clock is not certain.","Zustand der 1860er Jahre nach Fotografien. Wie dieser Teil zur Zeit dieser Uhr aussah, ist nicht gesichert."]};var _l=[[/^sd_dno/,"podlaha"],[/^sd_rad_cifernik/,"veznihodiny"],[/^sd_rad_(vezicka|zvonicka|helma|krajka|ochoz|okno_veze|chrlic)/,"vez"],[/^sd_rad_(kram|napis|pilir|bok_kramu|okenice|poprsen|terasa|orel)/,"kram"],[/^sd_rad_(okno|okenka|sklo|vikyr)/,"okno"],[/^sd_rad_(tasky|hreben|uzlabi|vetrak|bedneni|podbiti|zlab)/,"strecha"],[/^sd_rad_/,"radnice"],[/^sd_(stit|svitek|fronton|jehlan|podstavec_|koule_|vaza|krytina_f|lem_stitu|lista_stitu|pas_stitu|pata_stitu|oval_stitu|rimsa_frontonu|telo_rimsy_stitu)/,"stitu"],[/^sd_/,"portal"]],tb=[..._l,[/^ciselnik_ctvrti/,"ctvrti"],[/^ciselnik_hodiny/,"hodiny"],[/^ciselnik_(udery|vteriny)/,"treti"],[/^rucka_hodin/,"r_hodin"],[/^rucka_ctvrti/,"r_ctvrti"],[/^rucka_(uderu|vterin)|^rucka_naboj_1/,"r_treti"],[/^regenti/,"regenti"],[/^kotouc_dne/,"den"],[/^prsten_/,"prsten"],[/^deska_s_mapou/,"mapa"],[/^pole_stred/,"pole"],[/^rete_(kostra|zaplata|pasek|podlozky|nyty_zezadu)/,"kostra"],[/^rete/,"rete"],[/^rucka_slunecni|^slunce_/,"r_slunce"],[/^mesic_koule/,"mkoule"],[/^rucka_mesicni_(kolo|hridel|pouzdro|deska|kryt_kola)/,"prevod"],[/^rucka_mesicni/,"r_mesic"],[/^naboj_rucek/,"naboj"],[/^kalendar_kruh|^kalendar_ruzice/,"kalendar"],[/^kalendar_/,"kalram"],[/^ukazatel/,"ukazatel"],[/^napis_na_soklu|^ram_napisu/,"napis"],[/^sokl/,"sokl"],[/^andel_/,"andel"],[/^kladivko/,"kladivko"],[/^zvonek/,"zvonek"],[/^oblacek/,"oblacek"],[/^portret/,"portret"],[/^rok_/,"rok"],[/^mesic_kryt/,"kryt"],[/^mesic_tvar/,"lunatvar"],[/^mesic_(kotouc|hvezdy|kolo|naboj|osa|otvor)/,"luna"],[/^mesic_/,"mesram"],[/^busta_Augustus/,"augustus"],[/^busta_Caesar/,"caesar"],[/^busta_podstavec/,"baldachyn"],[/^malba_stena_L/,"stena_L"],[/^malba_stena_P/,"stena_P"],[/^malba_zaklenku_L/,"zaklenek_L"],[/^malba_zaklenku_P/,"zaklenek_P"],[/^malba_vrchol/,"vrchol"],[/^malba_luneta/,"luneta"],[/^malba_dole_L/,"dole_L"],[/^malba_dole_P/,"dole_P"],[/^malba_panel|^ram_panelu/,"panel"],[/^malba_pilire|^medailon_pilire/,"pilire"],[/^tabule_verse/,"verse"],[/^napis_inventores/,"inventores"],[/^svaty_vaclav/,"vaclav"],[/^svaty_jiri|^drak/,"jiri"],[/^dva_kralove|^kral_\d/,"kralove"],[/^utek|^josef/,"utek"],[/^madona/,"madona"],[/^muz_s_ruzencem/,"ruzenec"],[/^muz_s_kladivem/,"kladivo"],[/^trubac/,"trubac"],[/^muz_s_provazem|^provaz/,"provaz"],[/^cimbal/,"cimbal"],[/^adam|^eva/,"adam"],[/^strom_s_hadem/,"strom"],[/^stromek_stredni/,"stromek"],[/^zvire_/,"zvirata"],[/^kral_[abc]|^velbloud|^pohunek/,"kralove"],[/^hvezda/,"hvezda"],[/^mestan_strelec/,"strelec"],[/^lancknecht_L|^palice_L/,"lancknecht"],[/^lancknecht_P|^palice_P/,"lancknecht2"],[/^baldachyn|^trasen_baldachyn/,"baldachyn"],[/^sloupek_(toceny|pata|hlavice)/,"toceny"],[/^sloupek_s_koulemi/,"koule"],[/^konzola_[LP]|^rimsa_konzoly/,"konzola"],[/dvirka|dvere/,"dvirka"],[/^(ram_|lista_[LPs]|linka|pole_|spara|koliky|zaves|vypln_vedle)/,"ram"],[/^(galerie|balustrada|kuzelka|hreben|trasen|krajka|spary|police|lista_pod|oblouky_pod|rimsa_pod|tmavy)/,"galerie"],[/^zvonkohra_pozadi|^stredni_vlys/,"zvonkohra"],[/^(patro_|nahore_|vyklenek_|horni_stena|atika|rimsa_horni)/,"patro"],[/^(osteni|rimsa_osteni|lizena)/,"vyklenek"],[/^zadni_stena/,"zadni"],[/^podlaha/,"podlaha"],[/^namesti/,"namesti"]],Cn={ctvrti:["o",["Ciferník čtvrtí","Ručka ho oběhne jednou za hodinu, ukazuje tedy čtvrti a minuty."],["Dial of the quarters","Its hand goes round once an hour and so shows the quarters and minutes."],["Zifferblatt der Viertelstunden","Der Zeiger umläuft es einmal in der Stunde und zeigt so Viertel und Minuten."]],r_ctvrti:["d",["Ručka čtvrtí","Oběhne ciferník za hodinu. Který z dochovaných kusů patřil na který ciferník, je domněnka."],["Quarter hand","It goes round in an hour. Which surviving hand belonged to which dial is conjecture."],["Viertelstundenzeiger","Er umläuft das Zifferblatt in einer Stunde. Welcher erhaltene Zeiger zu welchem Zifferblatt gehörte, ist eine Vermutung."]],hodiny:["o",["Hodinový ciferník","Dělí se na dvanáct hodin, ručka ho oběhne dvakrát za den."],["Hour dial","It is divided into twelve hours; the hand goes round twice a day."],["Stundenzifferblatt","Es ist in zwölf Stunden geteilt, der Zeiger umläuft es zweimal am Tag."]],r_hodin:["d",["Hodinová ručka","Oběhne ciferník za dvanáct hodin. Který z dochovaných kusů patřil na který ciferník, je domněnka."],["Hour hand","It goes round in twelve hours. Which surviving hand belonged to which dial is conjecture."],["Stundenzeiger","Er umläuft das Zifferblatt in zwölf Stunden. Welcher erhaltene Zeiger zu welchem Zifferblatt gehörte, ist eine Vermutung."]],treti1747:["a",["Ciferník počtu úderů","Ukazoval, kolik hodin naposledy odbilo. Číslice jsou rozestavěné nerovnoměrně jako zářezy na počítacím kole."],["Dial of the strokes","It showed how many hours had last been struck. The numerals are spaced unevenly, like the notches of a count wheel."],["Zifferblatt der Schläge","Es zeigte, wie viele Stunden zuletzt geschlagen wurden. Die Ziffern stehen ungleich weit voneinander, wie die Einschnitte einer Schlossscheibe."]],r_treti1747:["h",["Ručka počtu úderů","Hodinu stojí na číslici a s dalším bitím bleskově přeskočí na následující. Skok popisuje text z roku 1746."],["Hand of the strokes","It stands on a numeral for an hour and jumps to the next one in a flash when the clock strikes. The jump is described in a text of 1746."],["Zeiger der Schläge","Er steht eine Stunde auf einer Ziffer und springt beim nächsten Schlagen blitzschnell weiter. Den Sprung beschreibt ein Text von 1746."]],treti1811:["o",["Sekundový ciferník","Zavedl ho Briegel při opravě roku 1810 až 1811 místo ciferníku počtu úderů."],["Seconds dial","Briegel introduced it during the repair of 1810–1811 in place of the dial of the strokes."],["Sekundenzifferblatt","Briegel führte es bei der Reparatur von 1810–1811 anstelle des Zifferblatts der Schläge ein."]],r_treti1811:["o",["Sekundová ručka","Oběhne ciferník za minutu. Nedochovala se, model má jehlu z fotografie."],["Seconds hand","It goes round in a minute. It has not survived; the model has the needle seen on the photograph."],["Sekundenzeiger","Er umläuft das Zifferblatt in einer Minute. Er ist nicht erhalten, das Modell zeigt die Nadel der Fotografie."]],regenti1747:["a",["Vládci dnů a planetních hodin","V okénku stál vládce dne, půlkruh udával, která planeta vládne které hodině. Znamení jsou podle akvarelu z roku 1805, jejich pořadí je domněnka. Ručka doložená není, proto se půlkruh nehýbe."],["Rulers of the days and planetary hours","The window showed the ruler of the day, the half circle which planet ruled which hour. The signs follow a watercolour of 1805, their order is conjecture. No hand is documented, so the half circle does not move."],["Regenten der Tage und Planetenstunden","Im Fenster stand der Tagesregent, der Halbkreis gab an, welcher Planet welche Stunde regiert. Die Zeichen folgen einem Aquarell von 1805, ihre Reihenfolge ist eine Vermutung. Ein Zeiger ist nicht belegt, daher bewegt sich der Halbkreis nicht."]],regenti1811:["o",["Vládci dnů","Zjednodušený ciferník po Briegelově opravě: devět polí se znameními sedmi planet. Jak se na něm četlo, prameny nepíšou, proto stojí. Písmo nápisu je kreslené nově."],["Rulers of the days","The simplified dial after Briegel’s repair: nine fields with the signs of the seven planets. The sources do not say how it was read, so it stands still. The lettering is newly drawn."],["Tagesregenten","Das vereinfachte Zifferblatt nach Briegels Reparatur: neun Felder mit den Zeichen der sieben Planeten. Wie man es las, sagen die Quellen nicht, daher steht es still. Die Schrift ist neu gezeichnet."]],den:["m",["Vládce dne","Kotouč se sedmi obrazy se každý den pootočí o sedminu: v neděli Slunce, pak Měsíc, Mars, Merkur, Jupiter, Venuše a v sobotu Saturn."],["Ruler of the day","The disc with seven pictures turns by one seventh every day: the Sun on Sunday, then the Moon, Mars, Mercury, Jupiter, Venus, and Saturn on Saturday."],["Tagesregent","Die Scheibe mit sieben Bildern dreht sich täglich um ein Siebentel: am Sonntag die Sonne, dann Mond, Mars, Merkur, Jupiter, Venus und am Samstag Saturn."]],prsten:["o",["Prstenec 24 hodin","Konec sluneční ručky na něm ukazuje hodinu dne i noci."],["Ring of 24 hours","The end of the Sun hand shows the hour of day and night on it."],["Ring der 24 Stunden","Das Ende des Sonnenzeigers zeigt darauf die Stunde von Tag und Nacht."]],mapa:["h",["Deska astrolábu s mapou Země","Nehybná deska pod sítí s mapou Země a čarami pro šířku Olomouce. Kotouče astrolábu navrhl roku 1574 Paul Fabricius."],["Plate of the astrolabe with a map of the Earth","The fixed plate under the net, with a map of the Earth and lines for the latitude of Olomouc. The discs of the astrolabe were designed by Paul Fabricius in 1574."],["Astrolabscheibe mit Erdkarte","Die feste Scheibe unter dem Netz mit einer Erdkarte und Linien für die Breite von Olmütz. Die Scheiben des Astrolabiums entwarf Paul Fabricius 1574."]],rete:["d",["Rete, síť hvězd","Ukazuje polohu zvěrokruhu a jasných hvězd nad Olomoucí, otočí se jednou za hvězdný den. Měděná síť z roku 1574 se dochovala."],["Rete, the net of stars","It shows the position of the zodiac and the bright stars over Olomouc and turns once in a sidereal day. The copper net of 1574 has survived."],["Rete, das Sternennetz","Es zeigt die Stellung von Tierkreis und hellen Sternen über Olmütz und dreht sich einmal am Sterntag. Das kupferne Netz von 1574 ist erhalten."]],r_slunce:["d",["Sluneční ručka","Oběhne za den, ukazuje hodinu a polohu Slunce ve zvěrokruhu. Tvář slunce v modelu je náhrada, ne kopie dochovaného kusu."],["Sun hand","It goes round in a day and shows the hour and the place of the Sun in the zodiac. The face of the Sun in the model is a substitute, not a copy of the surviving piece."],["Sonnenzeiger","Er läuft an einem Tag um und zeigt die Stunde und den Ort der Sonne im Tierkreis. Das Sonnengesicht des Modells ist ein Ersatz, keine Kopie des erhaltenen Stücks."]],r_mesic:["d",["Měsíční ručka","Ukazuje polohu Měsíce, za Sluncem se denně opozdí asi o 50 minut. Zlacená je v modelu celá, původní povrch ramene neznáme."],["Moon hand","It shows the place of the Moon and falls behind the Sun by some 50 minutes a day. In the model all of it is gilded; the original surface of the arm is not known."],["Mondzeiger","Er zeigt den Ort des Mondes und bleibt täglich etwa 50 Minuten hinter der Sonne zurück. Im Modell ist er ganz vergoldet, die ursprüngliche Oberfläche des Arms kennen wir nicht."]],mkoule:["d",["Měsíční koule","Ukazuje fázi: o úplňku je vpředu zlacená polovina s tváří, o novu černá s hvězdami. Otáčí se kolem ručky, jednou od novu k novu. Počet hvězd je domněnka."],["Moon ball","It shows the phase: at full Moon the gilded half with the face is in front, at new Moon the black one with stars. It turns about the hand once from new Moon to new Moon. The number of stars is conjecture."],["Mondkugel","Sie zeigt die Phase: Bei Vollmond steht die vergoldete Hälfte mit dem Gesicht vorn, bei Neumond die schwarze mit Sternen. Sie dreht sich um den Zeiger, einmal von Neumond zu Neumond. Die Zahl der Sterne ist eine Vermutung."]],prevod:["d",["Převod měsíční koule","V pouzdře je kolo se 30 zuby. Odvaluje se po 30 kolíčcích sluneční ručky a hřídelí otáčí koulí. Hloubky dílů jsou domněnka."],["Gear of the Moon ball","In the case is a wheel of 30 teeth. It rolls on the 30 pins of the Sun hand and turns the ball by a shaft. The depths of the parts are conjecture."],["Getriebe der Mondkugel","Im Gehäuse sitzt ein Rad mit 30 Zähnen. Es rollt auf den 30 Stiften des Sonnenzeigers ab und dreht über eine Welle die Kugel. Die Tiefen der Teile sind eine Vermutung."]],kostra:["d",["Kostra rete","Železná obruč s rameny drží čtyři díly sítě pohromadě. Zepředu prosvítá jen u středu a ve dvou okénkách zvířetníku."],["Frame of the rete","An iron hoop with arms holds the four parts of the net together. From the front it shows only near the centre and in two openings of the zodiac."],["Gerüst der Rete","Ein Eisenreif mit Armen hält die vier Teile des Netzes zusammen. Von vorn sieht man ihn nur nahe der Mitte und in zwei Öffnungen des Tierkreises."]],naboj:["h",["Osa ručiček","Na trubce sedí síť hvězd, na ose uvnitř se otáčejí ručky Slunce a Měsíce."],["Axis of the hands","The net of stars sits on a tube; the hands of the Sun and the Moon turn on the axis inside."],["Achse der Zeiger","Auf einem Rohr sitzt das Sternennetz, auf der Achse darin drehen sich Sonnen- und Mondzeiger."]],pole1747:["a",["Střední pole","Malovaná deska kolem astrolábu."],["Central field","The painted board around the astrolabe."],["Mittelfeld","Die bemalte Tafel um das Astrolabium."]],pole1811:["a",["Střední pole s větry","Malovaná deska kolem astrolábu, v rozích čtyři větry. Jejich hlavy vytvořil generativní model podle dobových map."],["Central field with the winds","The painted board around the astrolabe with four winds in the corners. Their heads were made by a generative model after maps of the period."],["Mittelfeld mit den Winden","Die bemalte Tafel um das Astrolabium mit vier Winden in den Ecken. Ihre Köpfe schuf ein generatives Modell nach Karten der Zeit."]],kalendar:["d",["Kalendářní kotouč","Dřevěný kotouč se dny, svátky a stoletou tabulkou od roku 1746 se otočí jednou za rok. Den ukazuje okřídlená postava vlevo."],["Calendar disc","The wooden disc with days, feasts and a hundred-year table from 1746 turns once a year. The winged figure on the left points to the day."],["Kalenderscheibe","Die Holzscheibe mit Tagen, Festen und einer hundertjährigen Tafel ab 1746 dreht sich einmal im Jahr. Den Tag zeigt die geflügelte Figur links."]],kalram:["o",["Rám kalendáře","Pevná deska a obruč kolem otočného kotouče."],["Frame of the calendar","The fixed board and hoop around the turning disc."],["Rahmen des Kalenders","Feste Tafel und Reif um die drehbare Scheibe."]],ukazatel:["p",["Ukazatel kalendáře","Okřídlená postava ukazuje na kotouči dnešní den. Popis z roku 1746 ji nazývá andělem, kresba z roku 1832 má dvě tváře jako Janus."],["Calendar pointer","The winged figure points to the day on the disc. The description of 1746 calls it an angel; a drawing of 1832 gives it two faces, like Janus."],["Kalenderweiser","Die geflügelte Figur zeigt auf der Scheibe den Tag. Die Beschreibung von 1746 nennt sie einen Engel, eine Zeichnung von 1832 gibt ihr zwei Gesichter wie Janus."]],napis:["h",["Nápis na soklu","Znění je z pramenů, písmo a rozvržení jsou kreslené nově."],["Inscription on the plinth","The wording comes from the sources; the lettering and layout are newly drawn."],["Inschrift am Sockel","Der Wortlaut stammt aus den Quellen, Schrift und Aufteilung sind neu gezeichnet."]],sokl:["o",["Sokl","Nese kalendář a celou dřevěnou stěnu orloje."],["Plinth","It carries the calendar and the whole wooden front of the clock."],["Sockel","Er trägt den Kalender und die ganze hölzerne Schauwand."]],andel:["k",["Anděl zvonkohry","Jeden ze šestnácti řezaných andělů. Když hrála zvonkohra, zvedali kladívka a zdálo se, že hrají oni. Táhlo k paži je v modelu, pohyb ne. Místo na líci je u většiny andělů domněnka."],["Angel of the carillon","One of sixteen carved angels. While the carillon played they moved their mallets and seemed to be the players. The model has the pull of the arm but not the movement. For most angels the place on the front is conjecture."],["Engel des Glockenspiels","Einer von sechzehn geschnitzten Engeln. Spielte das Glockenspiel, bewegten sie ihre Hämmer und schienen selbst zu spielen. Der Zug am Arm ist im Modell, die Bewegung nicht. Bei den meisten Engeln ist der Platz eine Vermutung."]],kladivko:["k",["Kladívko anděla","Železné kladívko, kterým anděl naoko bil na zvonek."],["The angel’s mallet","The iron mallet with which the angel made as if to strike the bell."],["Hammer des Engels","Der eiserne Hammer, mit dem der Engel zum Schein auf die Glocke schlug."]],zvonek1747:["o",["Zvonek u anděla","Podle popisů jen dřevěná miska. Melodii hrálo šestnáct skutečných zvonků, které byly schované za stěnou."],["Bell beside an angel","According to the descriptions only a wooden bowl. The melody was played by sixteen real bells hidden behind the wall."],["Glocke beim Engel","Nach den Beschreibungen nur eine hölzerne Schale. Die Melodie spielten sechzehn echte Glocken, die hinter der Wand verborgen waren."]],zvonek1811:["o",["Zvonek u anděla","Podle popisů jen dřevěná miska. Melodii hrály skutečné zvonky schované za stěnou, při Briegelově opravě jich přibylo jedenáct nových."],["Bell beside an angel","According to the descriptions only a wooden bowl. The melody was played by real bells hidden behind the wall; eleven new ones came with Briegel’s repair."],["Glocke beim Engel","Nach den Beschreibungen nur eine hölzerne Schale. Die Melodie spielten echte Glocken hinter der Wand, bei Briegels Reparatur kamen elf neue hinzu."]],oblacek:["k",["Obláček","Řezaný oblak, který patřil k andělům zvonkohry. Jeho místo na líci je domněnka."],["Small cloud","A carved cloud belonging to the angels of the carillon. Its place on the front is conjecture."],["Wölkchen","Eine geschnitzte Wolke, die zu den Engeln des Glockenspiels gehörte. Ihr Platz ist eine Vermutung."]],zvonkohra:["o",["Pole zvonkohry","Stěna, před kterou visí andělé se zvonky."],["Field of the carillon","The wall before which the angels and their bells hang."],["Feld des Glockenspiels","Die Wand, vor der die Engel mit ihren Glocken hängen."]],vaclav:["s",["Svatý Václav","Podle popisu z roku 1746 otáčel hlavou s každým kyvem kyvadla. Převod popsaný není, proto v modelu stojí."],["Saint Wenceslas","According to the description of 1746 he turned his head with every swing of the pendulum. The linkage is not described, so he stands still in the model."],["Heiliger Wenzel","Nach der Beschreibung von 1746 drehte er den Kopf mit jedem Schwung des Pendels. Die Übertragung ist nicht beschrieben, daher steht er im Modell still."]],jiri:["s",["Svatý Jiří s drakem","Zápas svatého Jiří s drakem stál nad svatým Václavem. Z barokního kusu známe jen námět a barvy, tvar je volně převzatý z řezby Bernharda Hoetgera z roku 1898."],["Saint George and the dragon","The fight of Saint George with the dragon stood above Saint Wenceslas. Of the Baroque piece only the subject and the colours are known; the shape is freely adapted from a carving by Bernhard Hoetger of 1898."],["Heiliger Georg mit dem Drachen","Der Kampf des heiligen Georg mit dem Drachen stand über dem heiligen Wenzel. Vom barocken Stück kennen wir nur Thema und Farben, die Form ist frei nach einer Schnitzerei von Bernhard Hoetger aus dem Jahr 1898."]],kralove1747:["s",["Tři králové","Skupina vyjížděla, když hrály varhany. Jak byla poháněná, prameny nepíšou, proto v modelu stojí."],["The Three Kings","The group came out while the organ played. The sources do not say how it was driven, so it stands still in the model."],["Die Heiligen Drei Könige","Die Gruppe erschien, während die Orgel spielte. Wie sie angetrieben wurde, sagen die Quellen nicht, daher steht sie im Modell still."]],utek:["s",["Útěk do Egypta","Marie na oslu a Josef, skupina nad Třemi králi. Vyjížděla, když hrály varhany."],["Flight into Egypt","Mary on the donkey and Joseph, the group above the Three Kings. It came out while the organ played."],["Flucht nach Ägypten","Maria auf dem Esel und Josef, die Gruppe über den Drei Königen. Sie erschien, während die Orgel spielte."]],madona1747:["p",["Trůnící Madona","Je jen na akvarelu z roku 1805, popis z roku 1746 ji nejmenuje."],["Enthroned Madonna","She appears only on the watercolour of 1805; the description of 1746 does not name her."],["Thronende Madonna","Sie ist nur auf dem Aquarell von 1805 zu sehen, die Beschreibung von 1746 nennt sie nicht."]],ruzenec:["s",["Muž s růžencem","Na dvanácti zrnech odpočítával hodiny a zvedal ukazovák."],["Man with a rosary","He counted the hours on twelve beads and raised his forefinger."],["Mann mit dem Rosenkranz","Er zählte die Stunden an zwölf Perlen und hob den Zeigefinger."]],kladivo:["s",["Muž s kladivem","Odbíjel hodiny."],["Man with a hammer","He struck the hours."],["Mann mit dem Hammer","Er schlug die Stunden."]],provaz:["s",["Muž s provazem","Zvonil na hodinový zvonek."],["Man with a rope","He rang the hour bell."],["Mann mit dem Seil","Er läutete die Stundenglocke."]],trubac:["s",["Trubač","Podle popisu troubil melodii."],["Trumpeter","According to the description he blew a tune."],["Trompeter","Nach der Beschreibung blies er eine Melodie."]],cimbal:["o",["Cimbál","Zvonek, na který bily horní figury."],["Bell","The bell struck by the upper figures."],["Glocke","Die Glocke, die von den oberen Figuren angeschlagen wurde."]],adam:["s",["Adam a Eva","Nové figury z roku 1811, stály pod rajským stromem. Oděv z listí je volba modelu."],["Adam and Eve","New figures of 1811 standing under the tree of Paradise. The clothing of leaves is a choice of the model."],["Adam und Eva","Neue Figuren von 1811 unter dem Paradiesbaum. Die Kleidung aus Laub ist eine Wahl des Modells."]],strom:["o",["Rajský strom s hadem","Podle zprávy z roku 1813 se had na stromě ovíjel s každou sekundou. Jak to stroj dělal, nevíme, proto se v modelu nehýbe."],["Tree of Paradise with the snake","According to a report of 1813 the snake wound round the tree with every second. We do not know how the movement did it, so it stays still in the model."],["Paradiesbaum mit der Schlange","Nach einem Bericht von 1813 wand sich die Schlange mit jeder Sekunde um den Baum. Wie das Werk das tat, wissen wir nicht, daher ruht sie im Modell."]],stromek:["o",["Stromek","Zeleň v prostřední nice, je vidět na fotografii."],["Small tree","Greenery in the middle niche, seen on the photograph."],["Bäumchen","Grün in der mittleren Nische, auf der Fotografie zu sehen."]],zvirata:["s",["Zvířata v ráji","Zpráva z roku 1813 jmenuje mimo jiné slona, lva, jelena a jednorožce."],["Animals in Paradise","The report of 1813 names an elephant, a lion, a stag and a unicorn, among others."],["Tiere im Paradies","Der Bericht von 1813 nennt unter anderem Elefant, Löwe, Hirsch und Einhorn."]],kralove1811:["s",["Tři králové s průvodem","Přicházeli se poklonit dítěti. Kolik postav průvod měl a kudy šel, prameny nepíšou, proto v modelu stojí."],["The Three Kings and their train","They came to worship the Child. The sources do not say how many figures there were or where they passed, so they stand still in the model."],["Die Heiligen Drei Könige mit Gefolge","Sie kamen, um das Kind anzubeten. Wie viele Figuren es waren und wo sie gingen, sagen die Quellen nicht, daher stehen sie im Modell still."]],madona1811:["p",["Madona s dítětem","Sedící žena s dítětem je na fotografii z roku 1863. Že jde o Madonu, je výklad."],["Madonna and Child","A seated woman with a child is on the photograph of 1863. That she is the Madonna is an interpretation."],["Madonna mit Kind","Eine sitzende Frau mit Kind ist auf der Fotografie von 1863 zu sehen. Dass es die Madonna ist, ist eine Deutung."]],hvezda:["h",["Hvězda","Hvězda nad průvodem Tří králů."],["Star","The star above the train of the Three Kings."],["Stern","Der Stern über dem Zug der Heiligen Drei Könige."]],strelec:["s",["Olomoucký měšťan","Podle zprávy z roku 1813 pochodovali nahoře ozbrojení měšťané. Místo i pohyb jsou domněnka, proto v modelu stojí."],["A burgher of Olomouc","According to the report of 1813 armed burghers marched at the top. The place and the movement are conjecture, so he stands still in the model."],["Olmützer Bürger","Nach dem Bericht von 1813 marschierten oben bewaffnete Bürger. Platz und Bewegung sind eine Vermutung, daher steht er im Modell still."]],lancknecht:["k",["Lancknecht","Figurka, která odbíjela čas na cimbál nad sebou. Kladivo v ruce je domněnka."],["Lansquenet","A figure that struck the time on the bell above. The hammer in his hand is conjecture."],["Landsknecht","Eine Figur, die die Zeit an der Glocke darüber schlug. Der Hammer in der Hand ist eine Vermutung."]],lancknecht2:["h",["Druhý lancknecht","Na fotografii z roku 1863 stojí dva, dochoval se jeden. Tento je jeho zrcadlová kopie."],["Second lansquenet","There are two on the photograph of 1863, one has survived. This is its mirror copy."],["Zweiter Landsknecht","Auf der Fotografie von 1863 stehen zwei, erhalten ist einer. Dieser ist seine gespiegelte Kopie."]],portret1747:["m",["Marie Terezie","Portrét panovnice, za které se orloj roku 1746 přestavěl."],["Maria Theresa","Portrait of the sovereign under whom the clock was rebuilt in 1746."],["Maria Theresia","Bildnis der Herrscherin, unter der die Uhr 1746 umgebaut wurde."]],portret1811:["m",["Císař František I.","Portrét nahradil roku 1811 Marii Terezii."],["Emperor Francis I","In 1811 this portrait replaced that of Maria Theresa."],["Kaiser Franz I.","Das Bildnis ersetzte 1811 jenes Maria Theresias."]],rok:["d",["Letopočet 1746","Rok tereziánské přestavby."],["The year 1746","The year of the rebuilding under Maria Theresa."],["Jahreszahl 1746","Das Jahr des Umbaus unter Maria Theresia."]],luna:["d",["Měsíční okno","Za krytem se otáčí kotouč se dvěma tvářemi Měsíce a ukazuje jeho fázi. Celou otočku udělá za dvě lunace. Kotouč i jeho kolo o 235 zubech se dochovaly."],["Moon window","Behind the cover a disc with two faces of the Moon turns and shows its phase. A full turn takes two lunations. The disc and its wheel of 235 teeth have survived."],["Mondfenster","Hinter der Blende dreht sich eine Scheibe mit zwei Mondgesichtern und zeigt die Phase. Eine volle Umdrehung dauert zwei Mondumläufe. Die Scheibe und ihr Rad mit 235 Zähnen sind erhalten."]],lunatvar:["d",["Tvář Měsíce","Kotouč nese dvě různé tváře, v okně se střídají po jedné lunaci. Rysy jsou odměřené na fotografiích rubu. Že líc vypadal stejně a která tvář byla v daný den vidět, je domněnka."],["Face of the Moon","The disc carries two different faces, which take turns in the window from one lunation to the next. The features are measured on photographs of the back. That the front looked the same, and which face was seen on a given day, is conjecture."],["Mondgesicht","Die Scheibe trägt zwei verschiedene Gesichter, die sich im Fenster von einem Mondumlauf zum nächsten abwechseln. Die Züge sind auf Fotografien der Rückseite gemessen. Dass die Vorderseite gleich aussah und welches Gesicht an einem bestimmten Tag zu sehen war, ist eine Vermutung."]],kryt:["m",["Kryt měsíčního okna s Lunou","Oblouky krytu zakrývají přibývající a ubývající Měsíc. Kryt se nedochoval, tvar je podle akvarelu z roku 1805, kresby z roku 1832 a fotografie z roku 1863. Luna je proti předlohám oblečená."],["Cover of the Moon window with Luna","The curves of the cover hide the waxing and waning Moon. The cover has not survived; its shape follows a watercolour of 1805, a drawing of 1832 and a photograph of 1863. Unlike in the originals, Luna is clothed."],["Blende des Mondfensters mit Luna","Die Bögen der Blende verdecken den zu- und abnehmenden Mond. Die Blende ist nicht erhalten, ihre Form folgt einem Aquarell von 1805, einer Zeichnung von 1832 und einer Fotografie von 1863. Anders als in den Vorlagen ist Luna bekleidet."]],mesram:["o",["Rám měsíčního okna","Oblouk s ostěním kolem kotouče Měsíce."],["Frame of the Moon window","The arch and reveal around the disc of the Moon."],["Rahmen des Mondfensters","Bogen und Laibung um die Mondscheibe."]],augustus:["k",["Císař Augustus","Busta na levém baldachýnu. Špička nosu je v modelu doplněná, dnes je uražená."],["Emperor Augustus","The bust on the left canopy. The tip of the nose, now broken off, is restored in the model."],["Kaiser Augustus","Die Büste auf dem linken Baldachin. Die heute abgeschlagene Nasenspitze ist im Modell ergänzt."]],caesar:["k",["Julius Caesar","Busta na pravém baldachýnu."],["Julius Caesar","The bust on the right canopy."],["Julius Caesar","Die Büste auf dem rechten Baldachin."]],stena_L:["m",["Levá stěna: Svobodná umění","Shora Gramatika, Aritmetika, Mechanika a Astronomie. Malby Jana Kryštofa Handkeho z roku 1746 se nedochovaly."],["Left wall: the Liberal Arts","From the top Grammar, Arithmetic, Mechanics and Astronomy. Jan Kryštof Handke’s paintings of 1746 have not survived."],["Linke Wand: die Freien Künste","Von oben Grammatik, Arithmetik, Mechanik und Astronomie. Jan Kryštof Handkes Malereien von 1746 sind nicht erhalten."]],stena_P:["m",["Pravá stěna: Svobodná umění","Shora Dialektika, Hudba, Geometrie a Píle. Malby Jana Kryštofa Handkeho z roku 1746 se nedochovaly."],["Right wall: the Liberal Arts","From the top Dialectic, Music, Geometry and Diligence. Jan Kryštof Handke’s paintings of 1746 have not survived."],["Rechte Wand: die Freien Künste","Von oben Dialektik, Musik, Geometrie und Fleiß. Jan Kryštof Handkes Malereien von 1746 sind nicht erhalten."]],zaklenek_L:["h",["Astronom","Malba v náběhu klenby. Námět i místo jsou domněnka."],["Astronomer","Painting at the springing of the vault. The subject and place are conjecture."],["Astronom","Malerei am Gewölbeansatz. Thema und Platz sind eine Vermutung."]],zaklenek_P:["h",["Matematik","Malba v náběhu klenby. Námět i místo jsou domněnka."],["Mathematician","Painting at the springing of the vault. The subject and place are conjecture."],["Mathematiker","Malerei am Gewölbeansatz. Thema und Platz sind eine Vermutung."]],vrchol:["m",["Vrchol klenby","Apollo, Múza a Pegas."],["Crown of the vault","Apollo, a Muse and Pegasus."],["Gewölbescheitel","Apollo, eine Muse und Pegasus."]],luneta:["m",["Lunetová malba","Hvězdáři nad měsíčním oknem."],["Painting in the lunette","Astronomers above the Moon window."],["Lünettenbild","Sternkundige über dem Mondfenster."]],dole_L1747:["m",["Malíř","Postava vlevo dole vedle kalendáře."],["Painter","The figure at the lower left beside the calendar."],["Maler","Die Figur links unten neben dem Kalender."]],dole_L1811:["m",["Johann Martin Briegel","Hodinář, který orloj v letech 1810 až 1811 opravil. Skutečnou tvář neznáme."],["Johann Martin Briegel","The clockmaker who repaired the clock in 1810–1811. His real face is unknown."],["Johann Martin Briegel","Der Uhrmacher, der die Uhr 1810–1811 reparierte. Sein wirkliches Gesicht kennen wir nicht."]],dole_P:["m",["Hodinář Hans Pohl","V 70. letech 16. století postavil nový stroj orloje. Skutečnou tvář neznáme."],["The clockmaker Hans Pohl","He built a new movement for the clock in the 1570s. His real face is unknown."],["Der Uhrmacher Hans Pohl","Er baute in den 1570er Jahren ein neues Uhrwerk. Sein wirkliches Gesicht kennen wir nicht."]],panel:["m",["Malba za balustrádou","Polopostavy v panelu za kuželkami."],["Painting behind the balustrade","Half-length figures in the panel behind the balusters."],["Malerei hinter der Balustrade","Halbfiguren im Feld hinter den Balustern."]],pilire:["a",["Malba na pilíři","Malované pilíře a medailony po stranách výklenku."],["Painting on the pillar","Painted pillars and medallions at the sides of the niche."],["Malerei am Pfeiler","Bemalte Pfeiler und Medaillons an den Seiten der Nische."]],verse:["a",["Tabule s verši","Nápisová tabule ze stavu po Briegelově opravě. Písmo je kreslené nově."],["Board with verses","An inscription board from the time after Briegel’s repair. The lettering is newly drawn."],["Tafel mit Versen","Eine Schrifttafel aus der Zeit nach Briegels Reparatur. Die Schrift ist neu gezeichnet."]],inventores:["a",["Strabo a Ptolemaios","Latinský nápis je uvádí jako vynálezce astronomie."],["Strabo and Ptolemy","The Latin inscription calls them the inventors of astronomy."],["Strabo und Ptolemäus","Die lateinische Inschrift nennt sie die Erfinder der Astronomie."]],baldachyn:["o",["Baldachýn","Mušlový baldachýn nad horními figurami, nahoře stojí busta."],["Canopy","The shell canopy above the upper figures, with a bust on top."],["Baldachin","Muschelbaldachin über den oberen Figuren, darauf eine Büste."]],toceny:["o",["Točený sloupek","Po stranách ciferníkového patra."],["Twisted column","At the sides of the dial storey."],["Gedrehte Säule","An den Seiten des Zifferblattgeschosses."]],koule:["o",["Sloupek s koulemi","Pilířek mezi poli s řadami bílých koulí."],["Post with balls","A small post between the fields with rows of white balls."],["Pfosten mit Kugeln","Kleiner Pfeiler zwischen den Feldern mit Reihen weißer Kugeln."]],konzola:["o",["Konzola","Řezaná konzola vedle kalendáře nese ciferníkové patro."],["Bracket","The carved bracket beside the calendar carries the dial storey."],["Konsole","Die geschnitzte Konsole neben dem Kalender trägt das Zifferblattgeschoss."]],dvirka:["o",["Dvířka v galerii","Jak se otevírala a co se za nimi dělo, prameny nepíšou, proto jsou v modelu zavřená."],["Doors in the gallery","The sources do not say how they opened or what happened behind them, so they stay closed in the model."],["Türchen in der Galerie","Wie sie sich öffneten und was dahinter geschah, sagen die Quellen nicht, daher bleiben sie im Modell geschlossen."]],ram:["o",["Rám ciferníkového patra","Pevný střed a dvě křídla na závěsech, za kterými byl přístup ke stroji."],["Frame of the dial storey","A fixed centre and two hinged wings that gave access to the movement."],["Rahmen des Zifferblattgeschosses","Feste Mitte und zwei Flügel an Scharnieren, die den Zugang zum Uhrwerk öffneten."]],galerie:["o",["Galerie","Vyklenutý balkon s vyřezávaným lemem, na kterém stály figury."],["Gallery","A curved balcony with a carved edge on which the figures stood."],["Galerie","Geschwungener Balkon mit geschnitztem Rand, auf dem die Figuren standen."]],patro:["o",["Stěna figurálního patra","Dřevěná stěna s nikami pro figury."],["Wall of the figure storey","The wooden wall with niches for the figures."],["Wand des Figurengeschosses","Die hölzerne Wand mit Nischen für die Figuren."]],portal:["t",["Portál výklenku","Pilíře, oblouk a římsa kolem výklenku."],["Portal of the niche","The piers, arch and cornice around the niche."],["Portal der Nische","Pfeiler, Bogen und Gesims um die Nische."]],stitu:["t",["Štít portálu","Zděný štít s oválem nad výklenkem."],["Gable of the portal","The masonry gable with an oval above the niche."],["Giebel des Portals","Der gemauerte Giebel mit einem Oval über der Nische."]],vez:["t",["Radniční věž a zvonička","Věž stojí vlevo od výklenku, vížka na bloku za štítem."],["Town hall tower and bell turret","The tower stands to the left of the niche, the turret on the block behind the gable."],["Rathausturm und Glockentürmchen","Der Turm steht links von der Nische, das Türmchen auf dem Block hinter dem Giebel."]],veznihodiny:["t",["Věžní hodiny","Ciferník na radniční věži, k orloji nepatří."],["Tower clock","A dial on the town hall tower; it does not belong to the astronomical clock."],["Turmuhr","Ein Zifferblatt am Rathausturm, es gehört nicht zur Kunstuhr."]],kram:["t",["Krámky","Řada obchodů s terasou před přízemím radnice. Vývěsky a zboží jsou jen kulisa."],["Shops","A row of shops with a terrace in front of the ground floor of the town hall. Signs and goods are only a backdrop."],["Läden","Eine Reihe von Läden mit Terrasse vor dem Erdgeschoss des Rathauses. Schilder und Waren sind nur Kulisse."]],okno:["t",["Okno radnice","Nad krámky jsou dvě řady oken."],["Window of the town hall","Above the shops are two rows of windows."],["Fenster des Rathauses","Über den Läden liegen zwei Fensterreihen."]],strecha:["t",["Střecha radnice","Za štítem portálu je nízká, výš začíná blok s vlastním štítem."],["Roof of the town hall","Behind the gable of the portal it is low; higher up begins a block with a gable of its own."],["Dach des Rathauses","Hinter dem Giebel des Portals ist es niedrig, darüber beginnt ein Block mit eigenem Giebel."]],vyklenek:["o",["Výklenek orloje","Výklenek ve zdi radnice pochází nejpozději z poloviny 15. století. Stály v něm všechny podoby orloje."],["The niche of the clock","The niche in the town hall wall dates from the middle of the 15th century at the latest. Every version of the clock stood in it."],["Die Nische der Uhr","Die Nische in der Rathausmauer stammt spätestens aus der Mitte des 15. Jahrhunderts. In ihr standen alle Fassungen der Uhr."]],zadni:["h",["Zadní stěna výklenku","Zeď, za kterou stály stroje."],["Back wall of the niche","The wall behind which the movements stood."],["Rückwand der Nische","Die Wand, hinter der die Uhrwerke standen."]],podlaha:["o",["Podlaha výklenku","Dlažba a stupeň před soklem."],["Floor of the niche","The paving and the step before the plinth."],["Boden der Nische","Pflaster und Stufe vor dem Sockel."]],radnice:["t",["Radnice","Severní průčelí do náměstí."],["Town hall","The north front facing the square."],["Rathaus","Die Nordfront zum Platz."]],namesti:["n",["Náměstí","Dlažba před radnicí je jen kulisa."],["The square","The paving in front of the town hall is only a backdrop."],["Der Platz","Das Pflaster vor dem Rathaus ist nur Kulisse."]]};var Hs={d:ls.d,k:ls.k,h:ls.h,t:ls.t,n:ls.n,p:["Že tu tato část byla, víme z popisu ze 17. století. Podoba je domněnka.","A description of the 17th century says that this part was here. Its look is conjecture.","Dass dieser Teil hier war, sagt eine Beschreibung des 17. Jahrhunderts. Das Aussehen ist eine Vermutung."],r:["Popis ze 17. století ji zmiňuje. Tvar je z kreseb s letopočtem 1661, které jsou nejspíš mladší, barva je domněnka.","Mentioned in the description of the 17th century. The shape comes from the drawings dated 1661, which are probably later; the colour is conjecture.","In der Beschreibung des 17. Jahrhunderts erwähnt. Die Form stammt aus den Zeichnungen mit der Jahreszahl 1661, die wahrscheinlich jünger sind, die Farbe ist eine Vermutung."],c:["Je jen na kresbách s letopočtem 1661, popis ji nezmiňuje. Barva je domněnka.","It appears only on the drawings dated 1661; the description does not mention it. The colour is conjecture.","Nur auf den Zeichnungen mit der Jahreszahl 1661 zu sehen, die Beschreibung erwähnt es nicht. Die Farbe ist eine Vermutung."],o:["Desku zmiňuje popis ze 17. století, velikost je podle fotografie z roku 1863.","The dial is mentioned in the description of the 17th century; its size follows a photograph of 1863.","Das Zifferblatt nennt die Beschreibung des 17. Jahrhunderts, die Größe folgt einer Fotografie von 1863."],g:["Kdo tu stál, víme z popisu ze 17. století. Podobu vytvořil generativní model a je to domněnka.","The description of the 17th century says who stood here. The look was created by a generative model and is conjecture.","Wer hier stand, sagt die Beschreibung des 17. Jahrhunderts. Das Aussehen schuf ein generatives Modell und ist eine Vermutung."],m:["Námět známe z popisu ze 17. století, podobu ne. Obrys je jen zástupný.","The subject is known from the description of the 17th century, the look is not. The outline is only a stand-in.","Das Thema kennen wir aus der Beschreibung des 17. Jahrhunderts, das Aussehen nicht. Der Umriss ist nur ein Platzhalter."],u:["Bílošedá znamená, že podobu neznáme. Tvar je odvozený z pozdějšího stavu a nic nedokládá.","Greyish white means that the look is unknown. The shape is derived from a later state and proves nothing.","Grauweiß bedeutet, dass das Aussehen unbekannt ist. Die Form ist aus einem späteren Zustand abgeleitet und belegt nichts."],s:["Mapu i kruhy požadovala smlouva z roku 1573. Obrysy mapy jsou návrh Davida Knespla z roku 2019.","The contract of 1573 asked for both the map and the circles. The outlines of the map are a design by David Knespl of 2019.","Karte und Kreise verlangte der Vertrag von 1573. Die Umrisse der Karte sind ein Entwurf von David Knespl aus dem Jahr 2019."],l:["Že tu byla mapa, víme z popisu ze 17. století. Obrysy jsou návrh Davida Knespla z roku 2019.","The description of the 17th century says that there was a map. Its outlines are a design by David Knespl of 2019.","Dass hier eine Karte war, sagt die Beschreibung des 17. Jahrhunderts. Die Umrisse sind ein Entwurf von David Knespl aus dem Jahr 2019."],i:["Dochovaný kus v muzeu. Kde na orloji byl, nevíme, místo je domněnka.","A surviving piece in the museum. Where on the clock it was is not known; its place is conjecture.","Ein erhaltenes Stück im Museum. Wo es an der Uhr saß, wissen wir nicht, der Platz ist eine Vermutung."]},yl=new Set(["zadni","radnice","namesti","podlaha","portal","vez","okno","strecha","stenabok","klenbasd","stena","zada","figpatro","cispatro"]),zv=[[/^sd_bok_v/,"stenabok"],[/^sd_klenba/,"klenbasd"],[/^sd_rad_poprsen/,"vez"],..._l,[/^deska_s_mapou/,"mapa"],[/^prsten_/,"prsten"],[/^rete_(kostra|zaplata|pasek|podlozky|nyty_zezadu)/,"kostra"],[/^rete/,"rete"],[/^rucka_slunecni|^slunce_/,"r_slunce"],[/^mesic_koule/,"mkoule"],[/^rucka_mesicni_(kolo|hridel|pouzdro|deska|kryt_kola)/,"prevod"],[/^rucka_mesicni/,"r_mesic"],[/^naboj_rucek/,"naboj"],[/^ciselnik_ctvrti/,"ctvrti"],[/^ciselnik_hodiny/,"hodiny"],[/^ciselnik_goticke/,"goticke"],[/^ciselnik_planety/,"planety"],[/^okenko/,"okenko"],[/^rucka_ctvrti|^rucka_CH945/,"r_ctvrti"],[/^rucka_hodin|^rucka_CH946/,"r_hodin"],[/^rucka_gotickeho/,"r_goticke"],[/^kalendar_(deska|ruzice)/,"kalendar"],[/^kalendar_obruba/,"kalram"],[/^andel_/,"andel"],[/^sokl/,"sokl"],[/^zvonkohra_figura/,"figzvon"],[/^zvonkohra_pozadi|^police_/,"police"],[/^zvonek_/,"zvonek"],[/^portret/,"portret"],[/^krajina/,"krajina"],[/^letopocet|^medailon/,"letopocet"],[/^pocitajici_muz/,"pocitajici"],[/^zvonik/,"zvonik"],[/^zvon_/,"zvon"],[/^trubac/,"trubac"],[/^muz_s_provazem|^provaz/,"provaz"],[/^sv_jiri/,"jiri"],[/^stojici_figura/,"stojici"],[/^marie/,"marie"],[/^kral_/,"kralove"],[/^baldachyn_stredni/,"baldstred"],[/^baldachyn|^vzpera/,"baldachyn"],[/^kytka/,"kytka"],[/^pyramida/,"pyramida"],[/^kruzba/,"kruzba"],[/^striska/,"striska"],[/^arkyr/,"arkyr"],[/^dvirka/,"dvirka"],[/^vyklenek_/,"vyklenky"],[/^stitek/,"stitek"],[/^balustrada/,"balustrada"],[/^listovi/,"listovi"],[/^pole_/,"pole"],[/^ram_/,"ram"],[/^rimsa_/,"rimsa"],[/^stena_/,"stena"],[/^malba_orel/,"orel"],[/^malba_klenba/,"klenba"],[/^malba_luneta/,"luneta"],[/^malba_stena_L/,"umeni_L"],[/^malba_stena_P/,"umeni_P"],[/^malba_pilir/,"pilire"],[/^malba_musle/,"musle"],[/^zadni_stena/,"zadni"],[/^hmota_deska_rucky_CH945|^hmota_naboj_CH945/,"deska945"],[/^hmota_deska_rucky_CH946|^hmota_naboj_CH946/,"deska946"],[/^hmota_spodni_deska/,"spodni"],[/^hmota_figuralni_patro/,"figpatro"],[/^hmota_police_zvonika/,"polzvon"],[/^hmota_podnoz/,"podnoz"],[/^hmota_ciselnikove_patro/,"cispatro"],[/^hmota_zada/,"zada"],[/^namesti/,"namesti"]],Bn={prsten1662:["o",["Kruh 24 hodin","Konec sluneční ručky na něm ukazuje hodinu. Dvakrát dvanáct zlacených číslic je podle kreseb, dvanáctka nahoře je poledne."],["Circle of 24 hours","The end of the Sun hand shows the hour on it. The twice twelve gilt numerals follow the drawings; the twelve at the top is noon."],["Kreis der 24 Stunden","Das Ende des Sonnenzeigers zeigt darauf die Stunde. Die zweimal zwölf vergoldeten Ziffern folgen den Zeichnungen, die Zwölf oben ist Mittag."]],prsten1575:["u",["Kruh kolem astrolábu","Smlouva z roku 1573 o hodinovém kruhu ani o číslicích nemluví, proto je hladký."],["Ring around the astrolabe","The contract of 1573 mentions neither a ring of hours nor numerals, so it is left smooth."],["Ring um das Astrolabium","Der Vertrag von 1573 erwähnt weder einen Stundenring noch Ziffern, daher ist er glatt."]],mapa1662:["l",["Deska s mapou Země","Pevná deska pod sítí hvězd. Zlacené kruhy a čáry platí pro šířku Olomouce, jih je nahoře."],["Plate with a map of the Earth","The fixed plate under the net of stars. The gilt circles and lines are drawn for the latitude of Olomouc; south is at the top."],["Scheibe mit der Erdkarte","Die feste Scheibe unter dem Sternennetz. Die vergoldeten Kreise und Linien gelten für die Breite von Olmütz, Süden ist oben."]],mapa1575:["s",["Deska s mapou Země","Pevná deska pod sítí hvězd. Měla mít mapu „až za obratník Kozoroha“, její skutečný rozsah je ale sporný. Které kruhy na ní byly, smlouva neříká."],["Plate with a map of the Earth","The fixed plate under the net of stars. Its map was to reach beyond the Tropic of Capricorn, but how far it really went is disputed. The contract does not say which circles it had."],["Scheibe mit der Erdkarte","Die feste Scheibe unter dem Sternennetz. Ihre Karte sollte über den Wendekreis des Steinbocks hinausreichen, wie weit sie wirklich ging, ist umstritten. Welche Kreise sie trug, sagt der Vertrag nicht."]],rete:["d",["Rete, síť hvězd","Měděná síť z let 1573–1575 nese zvěrokruh a jasné hvězdy. Za rok se otočí o jednou víckrát než Slunce."],["Rete, the net of stars","The copper net of 1573–1575 carries the zodiac and the bright stars. In a year it makes one turn more than the Sun."],["Rete, das Sternennetz","Das Kupfernetz von 1573–1575 trägt den Tierkreis und helle Sterne. Im Jahr macht es eine Umdrehung mehr als die Sonne."]],kostra:Cn.kostra,r_slunce:["d",["Sluneční ručka","Oběhne za den, ukazuje hodinu a polohu Slunce ve zvěrokruhu. Tvář slunce v modelu je náhrada, ne kopie dochovaného kusu."],["Sun hand","It goes round in a day and shows the hour and the place of the Sun in the zodiac. The face of the Sun in the model is a substitute, not a copy of the surviving piece."],["Sonnenzeiger","Er läuft an einem Tag um und zeigt die Stunde und den Ort der Sonne im Tierkreis. Das Sonnengesicht des Modells ist ein Ersatz, keine Kopie des erhaltenen Stücks."]],r_mesic:["d",["Měsíční ručka","Ukazuje polohu Měsíce. Za 59 dní oběhne sedmapadesátkrát, od novu k novu jí to trvá 29 a půl dne."],["Moon hand","It shows the place of the Moon. In 59 days it goes round 57 times, so it takes 29 and a half days from new Moon to new Moon."],["Mondzeiger","Er zeigt den Ort des Mondes. In 59 Tagen läuft er 57 Mal um, von Neumond zu Neumond braucht er also 29 und einen halben Tag."]],mkoule:["d",["Měsíční koule","Ukazuje fázi: o úplňku je vpředu zlacená polovina, o novu černá. Tvář a počet hvězd jsou domněnka."],["Moon ball","It shows the phase: at full Moon the gilded half is in front, at new Moon the black one. The face and the number of stars are conjecture."],["Mondkugel","Sie zeigt die Phase: Bei Vollmond steht die vergoldete Hälfte vorn, bei Neumond die schwarze. Gesicht und Zahl der Sterne sind eine Vermutung."]],prevod:Cn.prevod,naboj:Cn.naboj,ctvrti:["o",["Deska čtvrtí","Podle popisu ukazovala čtvrthodiny. Číslice I až IIII jsou domněnka."],["Dial of the quarters","According to the description it showed the quarters of the hour. The numerals I to IIII are conjecture."],["Zifferblatt der Viertel","Nach der Beschreibung zeigte es die Viertelstunden. Die Ziffern I bis IIII sind eine Vermutung."]],hodiny:["o",["Deska hodin","Podle popisu ukazovala římskými číslicemi hodiny do dvanácti. Model ji má vedle kalendáře jako obě kresby, popis výšku neuvádí."],["Hour dial","According to the description it showed the hours up to twelve in Roman numerals. The model has it beside the calendar, like both drawings; the description does not give its height."],["Stundenzifferblatt","Nach der Beschreibung zeigte es mit römischen Ziffern die Stunden bis zwölf. Im Modell steht es neben dem Kalender wie auf beiden Zeichnungen, die Höhe nennt die Beschreibung nicht."]],goticke:["o",["Deska s gotickými číslicemi","Popis mluví jen o „starých gotických číslicích“. K čemu sloužila, neříká. Dvanáct číslic a jejich nestejné rozestupy jsou domněnka."],["Dial with Gothic numerals","The description speaks only of “old Gothic numerals” and does not say what the dial was for. The twelve numerals and their uneven spacing are conjecture."],["Zifferblatt mit gotischen Ziffern","Die Beschreibung spricht nur von „alten gotischen Ziffern“ und sagt nicht, wozu es diente. Die zwölf Ziffern und ihre ungleichen Abstände sind eine Vermutung."]],planety:["o",["Půlkruh se znameními a planetami","Znamení a planety na půlkruhu uvádí popis, jejich pořadí je domněnka. Jak se na něm četlo, nevíme, proto stojí."],["Half circle with signs and planets","The description names the signs and planets on the half circle; their order is conjecture. How it was read is not known, so it stands still."],["Halbkreis mit Zeichen und Planeten","Zeichen und Planeten auf dem Halbkreis nennt die Beschreibung, ihre Reihenfolge ist eine Vermutung. Wie man ihn las, wissen wir nicht, daher steht er still."]],okenko:["p",["Políčko míjejícího času","Podle popisu tu byl ve zlaceném políčku namalovaný míjející čas. Postavu v modelu zastupuje obrys."],["Field of passing time","According to the description, passing time was painted here in a small gilt field. In the model an outline stands for the figure."],["Feld der vergehenden Zeit","Nach der Beschreibung war hier in einem vergoldeten Feldchen die vergehende Zeit gemalt. Im Modell steht ein Umriss für die Gestalt."]],r_ctvrti1662:["d",["Ručka na desce čtvrtí","V modelu oběhne za hodinu. Že patřila právě sem, je domněnka, dochovala se samostatně."],["Hand on the dial of the quarters","In the model it goes round in an hour. That it belonged here is conjecture; it survives on its own."],["Zeiger auf dem Zifferblatt der Viertel","Im Modell läuft er in einer Stunde um. Dass er hierher gehörte, ist eine Vermutung, er ist einzeln erhalten."]],r_hodin1662:["d",["Ručka na desce hodin","V modelu oběhne za dvanáct hodin. Že patřila právě sem, je domněnka, dochovala se samostatně."],["Hand on the hour dial","In the model it goes round in twelve hours. That it belonged here is conjecture; it survives on its own."],["Zeiger auf dem Stundenzifferblatt","Im Modell läuft er in zwölf Stunden um. Dass er hierher gehörte, ist eine Vermutung, er ist einzeln erhalten."]],r_ctvrti1575:["i",["Ručka ze 16. století","Na jaké desce byla a co ukazovala, nevíme, proto v modelu stojí."],["A hand of the 16th century","Which dial it was on and what it showed is not known, so it stands still in the model."],["Ein Zeiger des 16. Jahrhunderts","Auf welchem Zifferblatt er saß und was er zeigte, wissen wir nicht, daher steht er im Modell still."]],r_goticke:["h",["Ručka gotické desky","Tvar je podle dochované ručky v muzeu. Že patřila sem, je domněnka, proto stojí."],["Hand of the Gothic dial","The shape follows a surviving hand in the museum. That it belonged here is conjecture, so it stands still."],["Zeiger des gotischen Zifferblatts","Die Form folgt einem erhaltenen Zeiger im Museum. Dass er hierher gehörte, ist eine Vermutung, daher steht er still."]],kalendar:["p",["Kalendář","Popis uvádí dokola dvanáct měsíců a číslicemi týdny, dny, hodiny, čtvrti a minuty. Rozdělení do pruhů je domněnka. V modelu se deska otočí jednou za rok."],["Calendar","The description names the twelve months in a circle and, in numerals, the weeks, days, hours, quarters and minutes. Their arrangement in rings is conjecture. In the model the plate turns once a year."],["Kalender","Die Beschreibung nennt im Kreis die zwölf Monate und in Ziffern Wochen, Tage, Stunden, Viertel und Minuten. Die Einteilung in Ringe ist eine Vermutung. Im Modell dreht sich die Tafel einmal im Jahr."]],kalram:["h",["Obruba kalendáře","Pevný zlacený kruh kolem otočné desky."],["Rim of the calendar","The fixed gilt ring around the turning plate."],["Einfassung des Kalenders","Der feste vergoldete Reif um die drehbare Tafel."]],andel:["p",["Anděl s ukazovátkem","Řezaný anděl stál vedle kalendáře a ukazoval na něj. Na které straně, popis neříká. Schválně nemá tvář ani podrobnosti."],["Angel with a pointer","A carved angel stood beside the calendar and pointed to it. The description does not say on which side. It is left without a face or details on purpose."],["Engel mit dem Zeigestab","Ein geschnitzter Engel stand neben dem Kalender und wies darauf. Auf welcher Seite, sagt die Beschreibung nicht. Er ist absichtlich ohne Gesicht und Einzelheiten."]],sokl:["c",["Podnož s prázdnou kartuší","Nese celou dřevěnou stěnu."],["Plinth with an empty cartouche","It carries the whole wooden front."],["Sockel mit leerer Kartusche","Er trägt die ganze hölzerne Schauwand."]],figzvon:["p",["Figura zvonkohry","Popis uvádí dvanáct figur se zvonkohrou, kdo to byl, neříká. Tři řady po čtyřech jsou domněnka, figury jsou schválně bez podoby."],["Figure of the carillon","The description gives twelve figures with a carillon but not who they were. The three rows of four are conjecture, and the figures are left without features on purpose."],["Figur des Glockenspiels","Die Beschreibung nennt zwölf Figuren mit Glockenspiel, aber nicht, wen sie darstellten. Die drei Reihen zu vier sind eine Vermutung, die Figuren sind absichtlich ohne Gesichtszüge."]],police:["c",["Police zvonkohry","Na třech policích stojí dvanáct figur."],["Shelves of the carillon","Twelve figures stand on three shelves."],["Borde des Glockenspiels","Auf drei Borden stehen zwölf Figuren."]],zvonek:["p",["Zvonek s kladívkem","Patří k figuře zvonkohry. V modelu stojí, jak se figury hýbaly, nevíme."],["Bell with its hammer","It belongs to a figure of the carillon. It stands still in the model, because how the figures moved is not known."],["Glöckchen mit Hammer","Es gehört zu einer Figur des Glockenspiels. Im Modell steht es still, weil wir nicht wissen, wie sich die Figuren bewegten."]],portret:["m",["Podobizna Leopolda I.","Popis ho nazývá císařem, zvolen byl roku 1658."],["Portrait of Leopold I","The description calls him emperor; he was elected in 1658."],["Bildnis Leopolds I.","Die Beschreibung nennt ihn Kaiser, gewählt wurde er 1658."]],krajina:["m",["Malovaná krajina","Podle popisu byla nahoře pod prostředním baldachýnem."],["Painted landscape","According to the description it was at the top under the middle canopy."],["Gemalte Landschaft","Nach der Beschreibung war sie oben unter dem mittleren Baldachin."]],letopocet:["c",["Letopočet 16–61","Rok opravy ve dvou medailonech."],["The year 16–61","The year of the repair in two medallions."],["Die Jahreszahl 16–61","Das Jahr der Reparatur in zwei Medaillons."]],pocitajici:["g",["Počítající muž","V jedné ruce měl kuličky a pohyboval ústy, jako by počítal. V modelu stojí."],["The counting man","He held balls in one hand and moved his mouth as if counting. In the model he stands still."],["Der zählende Mann","Er hielt Kugeln in einer Hand und bewegte den Mund, als zählte er. Im Modell steht er still."]],zvonik1662:["k",["Zvoník","Podle popisu hýbal zvony. Že je to právě dochovaný lancknecht, je domněnka."],["The bell-ringer","According to the description he moved the bells. That he is the surviving landsknecht is conjecture."],["Der Glöckner","Nach der Beschreibung bewegte er die Glocken. Dass er der erhaltene Landsknecht ist, ist eine Vermutung."]],zvonik1575:["k",["Zvoník","Řezaný lancknecht ze třetí čtvrtiny 16. století. Kde na orloji stál, nevíme, místo je domněnka."],["The bell-ringer","A carved landsknecht of the third quarter of the 16th century. Where on the clock he stood is not known; his place is conjecture."],["Der Glöckner","Ein geschnitzter Landsknecht aus dem dritten Viertel des 16. Jahrhunderts. Wo er an der Uhr stand, wissen wir nicht, der Platz ist eine Vermutung."]],zvon:["r",["Zvon mezi dvěma muži","Popis mluví o zvonech, kterými figura hýbala."],["Bell between the two men","The description speaks of bells moved by the figure."],["Glocke zwischen den zwei Männern","Die Beschreibung spricht von Glocken, die die Figur bewegte."]],trubac:["g",["Trubač","Představoval vytrubování hodin. V modelu stojí."],["Trumpeter","He stood for the blowing of the hours. In the model he stands still."],["Trompeter","Er stellte das Ausblasen der Stunden dar. Im Modell steht er still."]],provaz:["g",["Muž s provazem","Podle popisu zvonil provazem. V modelu stojí."],["Man with a cord","According to the description he rang by a cord. In the model he stands still."],["Mann mit der Schnur","Nach der Beschreibung läutete er mit einer Schnur. Im Modell steht er still."]],jiri:["g",["Svatý Jiří s drakem","Popis tu jmenuje svatého Jiří a „takzvanou saň čili draka“."],["Saint George and the dragon","The description names Saint George here and “the so-called lindworm or dragon”."],["Heiliger Georg mit dem Drachen","Die Beschreibung nennt hier den heiligen Georg und den „sogenannten Lindwurm oder Drachen“."]],stojici:["g",["Stojící figura","Koho představovala, popis neříká. Svatý Václav v modelu je domněnka podle pozdějšího orloje."],["Standing figure","The description does not say whom it represented. Saint Wenceslas in the model is conjecture after the later clock."],["Stehende Figur","Wen sie darstellte, sagt die Beschreibung nicht. Der heilige Wenzel im Modell ist eine Vermutung nach der späteren Uhr."]],marie:["g",["Marie s dítětem","Popis mluví o ženě, ke které vycházejí tři mudrci. Že je to Marie, z toho plyne."],["Mary with the Child","The description speaks of a woman to whom the three Wise Men come out. That she is Mary follows from this."],["Maria mit dem Kind","Die Beschreibung spricht von einer Frau, zu der die drei Weisen herauskommen. Dass es Maria ist, folgt daraus."]],kralove:["g",["Tři králové","Vycházeli k Marii. Jak je stroj poháněl, nevíme, proto v modelu stojí."],["The Three Kings","They came out to Mary. How the clock drove them is not known, so they stand still in the model."],["Die Heiligen Drei Könige","Sie kamen zu Maria heraus. Wie die Uhr sie antrieb, wissen wir nicht, daher stehen sie im Modell still."]],baldstred:["r",["Prostřední baldachýn","Prostřední ze tří „baldachýnů čili kupolí“, pod ním je krajina a podobizna císaře."],["The middle canopy","The middle one of the three “canopies or domes”; under it are the landscape and the portrait of the emperor."],["Der mittlere Baldachin","Der mittlere der drei „Baldachine oder Kuppeln“, darunter Landschaft und Kaiserbildnis."]],baldachyn:["r",["Postranní baldachýn","Pod oběma postranními stály po dvou figury, které odměřovaly a ohlašovaly čas."],["Side canopy","Under each of the two stood a pair of figures that told and announced the time."],["Seitlicher Baldachin","Unter jedem der beiden stand ein Paar Figuren, das die Zeit zählte und verkündete."]],kytka:["r",["Zlacený chochol","Řezané chocholy z listů stály na baldachýnech i na čtyřech pyramidách."],["Gilt tuft of leaves","Carved tufts of leaves stood on the canopies and on the four pyramids."],["Vergoldeter Blätterschopf","Geschnitzte Blätterschöpfe standen auf den Baldachinen und auf den vier Pyramiden."]],pyramida:["r",["Pyramida","Jedna ze čtyř mezi baldachýny."],["Pyramid","One of the four between the canopies."],["Pyramide","Eine der vier zwischen den Baldachinen."]],kruzba:["c",["Kružba","Visuté obloučky za horními figurami."],["Tracery","Hanging arches behind the upper figures."],["Maßwerk","Hängende Bögen hinter den oberen Figuren."]],striska:["c",["Stříška","Kryje dolní figury."],["Small roof","It covers the lower figures."],["Dächlein","Es deckt die unteren Figuren."]],arkyr:["r",["Balkon s figurami","Popis mluví o podstavcích se zlacenými ozdobami."],["Balcony with the figures","The description speaks of pedestals with gilt ornament."],["Balkon mit den Figuren","Die Beschreibung spricht von Postamenten mit vergoldeten Zieraten."]],dvirka:["c",["Dvířka","Pravými mohli vycházet králové. V modelu se neotvírají."],["Small door","The kings may have come out through those on the right. They do not open in the model."],["Türchen","Durch die rechten könnten die Könige herausgekommen sein. Im Modell öffnen sie sich nicht."]],vyklenky:["c",["Výklenek za figurami","Oblouk za stojící figurou a za Marií."],["Recess behind the figures","The arch behind the standing figure and behind Mary."],["Nische hinter den Figuren","Der Bogen hinter der stehenden Figur und hinter Maria."]],stitek:["c",["Štítek nad zvonkohrou","Nízký trojúhelník mezi zvonkohrou a podobiznou."],["Small gable over the carillon","A low triangle between the carillon and the portrait."],["Kleiner Giebel über dem Glockenspiel","Ein niedriges Dreieck zwischen Glockenspiel und Bildnis."]],balustrada:["c",["Balustráda","Na kresbách za ní stojí diváci, v modelu chybějí."],["Balustrade","On the drawings spectators stand behind it; the model leaves them out."],["Balustrade","Auf den Zeichnungen stehen dahinter Zuschauer, im Modell fehlen sie."]],listovi:["p",["Zlacené a stříbřené listoví","Řezané ozdoby v rozích polí. Tvar listů je domněnka."],["Gilt and silvered foliage","Carved ornament in the corners of the fields. The shape of the leaves is conjecture."],["Vergoldetes und versilbertes Laubwerk","Geschnitzter Schmuck in den Ecken der Felder. Die Form der Blätter ist eine Vermutung."]],pole:["h",["Pole kolem desek","Barva i malovaný ornament jsou domněnka."],["Field around the dials","The colour and the painted ornament are conjecture."],["Feld um die Zifferblätter","Farbe und gemaltes Ornament sind eine Vermutung."]],ram:["c",["Dřevěný rám","Dělí stěnu na tři sloupce a dvě řady desek. Šířky jsou podle fotografie z roku 1863."],["Timber frame","It divides the front into three columns and two rows of dials. The widths follow a photograph of 1863."],["Holzrahmen","Er teilt die Schauwand in drei Spalten und zwei Reihen. Die Breiten folgen einer Fotografie von 1863."]],rimsa:["c",["Římsa","Odděluje patra dřevěné stěny."],["Cornice","It separates the storeys of the wooden front."],["Gesims","Es trennt die Geschosse der Schauwand."]],stena:["c",["Stěna figurálního patra","Dřevěná stěna za figurami."],["Wall of the figure storey","The wooden wall behind the figures."],["Wand des Figurengeschosses","Die Holzwand hinter den Figuren."]],orel:["p",["Dvojitý černý orel","Byl namalovaný zvenku nad klenbou. Velikost je domněnka."],["Black double eagle","It was painted outside above the vault. Its size is conjecture."],["Schwarzer Doppeladler","Er war außen über dem Gewölbe gemalt. Die Größe ist eine Vermutung."]],klenba:["m",["Malba v klenbě","Uprostřed štít s bílo-červenou orlicí, po stranách dva andělé se štíty s římskými hlavami, níže po jednom filozofovi."],["Painting in the vault","In the middle a shield with a white and red eagle, at the sides two angels holding shields with Roman heads, lower down a philosopher on each side."],["Malerei im Gewölbe","In der Mitte ein Schild mit weiß-rotem Adler, seitlich zwei Engel mit Schilden und römischen Köpfen, tiefer auf jeder Seite ein Philosoph."]],luneta:["m",["Ptolemaios a Cicero","Podle popisu se na zadní zdi zabývali matematikou."],["Ptolemy and Cicero","According to the description they were busy with mathematics on the back wall."],["Ptolemäus und Cicero","Nach der Beschreibung beschäftigten sie sich an der Rückwand mit der Mathematik."]],umeni_L:["m",["Svobodná umění a malíř","Na každé straně byla čtyři pole, dohromady sedm svobodných umění. Dole vlevo stál malíř."],["The liberal arts and a painter","There were four fields on each side with the seven liberal arts in all. Below on the left stood a painter."],["Die freien Künste und ein Maler","Auf jeder Seite waren vier Felder, zusammen die sieben freien Künste. Unten links stand ein Maler."]],umeni_P:["m",["Svobodná umění a muž s tabulkou","Na každé straně byla čtyři pole, dohromady sedm svobodných umění. Dole vpravo stál muž s tabulkou plnou písma."],["The liberal arts and a man with a tablet","There were four fields on each side with the seven liberal arts in all. Below on the right stood a man holding a tablet full of writing."],["Die freien Künste und ein Mann mit Tafel","Auf jeder Seite waren vier Felder, zusammen die sieben freien Künste. Unten rechts stand ein Mann mit einer Tafel voll Schrift."]],pilire:["m",["Malovaná pole na vnější zdi","Po obou stranách výklenku byla čtyři pole. Co na nich bylo, popis neříká."],["Painted fields on the outer wall","There were four fields on either side of the niche. The description does not say what they showed."],["Gemalte Felder an der Außenmauer","Beiderseits der Nische waren vier Felder. Was sie zeigten, sagt die Beschreibung nicht."]],musle:["m",["Malovaná mušle s figurou","Nad poli byly dvě půlkruhové niky se stojícími figurami. Koho představovaly, popis neříká."],["Painted shell with a figure","Above the fields were two half-round niches with standing figures. The description does not say whom they represented."],["Gemalte Muschel mit Figur","Über den Feldern waren zwei halbrunde Nischen mit stehenden Figuren. Wen sie darstellten, sagt die Beschreibung nicht."]],deska945:["u",["Hladká deska pod ručkou","Dochovaná ručka musela mít svou desku. Místo, velikost i číslice neznáme."],["Smooth plate under the hand","The surviving hand must have had a dial. Its place, size and numerals are not known."],["Glatte Scheibe unter dem Zeiger","Der erhaltene Zeiger muss ein Zifferblatt gehabt haben. Platz, Größe und Ziffern kennen wir nicht."]],spodni:["u",["Spodní deska","Smlouva z roku 1573 mluví o obnově staré nejspodnější desky. Co na ní bylo, neříká, jeden z badatelů v ní vidí kalendář."],["The lowest plate","The contract of 1573 speaks of renewing the old lowest plate. It does not say what was on it; one scholar takes it for a calendar."],["Die unterste Scheibe","Der Vertrag von 1573 spricht von der Erneuerung der alten untersten Scheibe. Was sie zeigte, sagt er nicht, ein Forscher hält sie für einen Kalender."]],figpatro:["u",["Patro nad astrolábem","Figury a zvony tu nejspíš byly, kolik a jaké, nevíme."],["Storey above the astrolabe","There were probably figures and bells here; how many and which is not known."],["Geschoss über dem Astrolabium","Hier gab es wahrscheinlich Figuren und Glocken, wie viele und welche, wissen wir nicht."]],polzvon:["u",["Police pro zvoníka","Jen aby měl kde stát."],["Shelf for the bell-ringer","Only to give him a place to stand."],["Bord für den Glöckner","Nur damit er irgendwo steht."]],podnoz:["u",["Podnož","Hrubý tvar podle pozdějšího stavu."],["Plinth","A rough shape after the later state."],["Sockel","Eine grobe Form nach dem späteren Zustand."]],cispatro:["u",["Stěna s deskami","Hrubý tvar podle pozdějšího stavu."],["Wall with the dials","A rough shape after the later state."],["Wand mit den Scheiben","Eine grobe Form nach dem späteren Zustand."]],zada:["u",["Hmota za orlojem","Hrubý tvar podle pozdějšího stavu."],["Body behind the clock","A rough shape after the later state."],["Körper hinter der Uhr","Eine grobe Form nach dem späteren Zustand."]],zadni:Cn.zadni,zadni1575:["u",...Cn.zadni.slice(1)],podlaha:["t",...Cn.podlaha.slice(1)],stenabok:["t",["Boční stěna výklenku","Výklenek ve zdi radnice pochází nejpozději z poloviny 15. století. Stály v něm všechny podoby orloje."],["Side wall of the niche","The niche in the town hall wall dates from the middle of the 15th century at the latest. Every version of the clock stood in it."],["Seitenwand der Nische","Die Nische in der Rathausmauer stammt spätestens aus der Mitte des 15. Jahrhunderts. In ihr standen alle Fassungen der Uhr."]],klenbasd:["t",["Klenba výklenku","Lomený oblouk nad orlojem."],["Vault of the niche","The pointed arch above the clock."],["Gewölbe der Nische","Der Spitzbogen über der Uhr."]],portal:["t",["Portál výklenku","Pilíře, oblouk a římsa. Štít a mladší ozdoby jsou vynechané, římsa a stříška nad obloukem pro tuto dobu doložené nejsou."],["Portal of the niche","The piers, arch and cornice. The gable and the later ornament are left out; the cornice and the small roof above the arch are not documented for this time."],["Portal der Nische","Pfeiler, Bogen und Gesims. Giebel und jüngerer Schmuck fehlen, Gesims und Dächlein über dem Bogen sind für diese Zeit nicht belegt."]],vez1662:["t",["Radniční věž a zvonička","Dnešní výšku má věž od let 1606–1607."],["Town hall tower and bell turret","The tower has had its present height since 1606–1607."],["Rathausturm und Glockentürmchen","Seine heutige Höhe hat der Turm seit 1606–1607."]],vez1575:["t",["Radniční věž a zvonička","V roce 1575 byla věž nižší, zvýšili ji až v letech 1606–1607. Její tehdejší podobu neznáme."],["Town hall tower and bell turret","In 1575 the tower was lower; it was raised only in 1606–1607. What it looked like then is not known."],["Rathausturm und Glockentürmchen","Im Jahr 1575 war der Turm niedriger, erhöht wurde er erst 1606–1607. Wie er damals aussah, wissen wir nicht."]],veznihodiny:Cn.veznihodiny,okno:["t",["Okno radnice","Dvě řady oken jsou až mladší."],["Window of the town hall","The two rows of windows are later."],["Fenster des Rathauses","Die zwei Fensterreihen sind jünger."]],strecha:["t",["Střecha radnice","Podle fotografií z 19. století."],["Roof of the town hall","After photographs of the 19th century."],["Dach des Rathauses","Nach Fotografien des 19. Jahrhunderts."]],radnice:Cn.radnice,namesti:Cn.namesti};Bn.deska946=Bn.deska945;Bn.r_hodin1575=Bn.r_ctvrti1575;var ia=(e)=>(zv.find(([t])=>t.test(e))||[])[1],xl=(e,t)=>Bn[e+t]||Bn[e];var Mi={...rd,title:["Orloj 16. a 17. století v olomoucké radnici","The clock of the 16th and 17th centuries, Olomouc town hall","Die Uhr des 16. und 17. Jahrhunderts am Olmützer Rathaus"],name1575:["Fabriciův a Pohlův orloj, 1575","The clock of Fabricius and Pohl, 1575","Die Uhr von Fabricius und Pohl, 1575"],name1662:["Orloj po švédské okupaci, 1662","The clock after the Swedish occupation, 1662","Die Uhr nach der Schwedenzeit, 1662"],moves1:["Síť hvězd, ručky Slunce a Měsíce a měsíční koule jdou podle počtu zubů dochovaných kol, ne podle výpočtu oblohy. Zvěrokruh se proto od oblohy odchyluje nejvýš o 4,5° a měsíční ručka o 17°. Aby se nerozešly natrvalo, posune model občas měsíční kolo nebo síť o jeden zub.","The net of stars, the hands of the Sun and the Moon and the Moon ball follow the tooth counts of the surviving wheels, not a computed sky. The zodiac therefore strays from the sky by up to 4.5° and the Moon hand by up to 17°. To keep them from drifting apart for good, the model now and then moves the Moon wheel or the net on by one tooth.","Sternennetz, Sonnen- und Mondzeiger und die Mondkugel folgen den Zähnezahlen der erhaltenen Räder, nicht einem berechneten Himmel. Der Tierkreis weicht daher um höchstens 4,5° vom Himmel ab, der Mondzeiger um 17°. Damit sie nicht auf Dauer auseinanderlaufen, versetzt das Modell das Mondrad oder das Netz gelegentlich um einen Zahn."],moves21575:["Zvoník a dvě malé ručky stojí. Kde na orloji byly a co ručky ukazovaly, nevíme.","The bell-ringer and the two small hands stand still. Where on the clock they were and what the hands showed is not known.","Der Glöckner und die zwei kleinen Zeiger stehen still. Wo sie an der Uhr saßen und was die Zeiger zeigten, wissen wir nicht."],moves21662:["Kalendář se v modelu otočí jednou za rok. Že dvě ručky vlevo ukazovaly právě čtvrti a hodiny, je domněnka. Figury, zvonky, půlkruh s planetami a ručka gotické desky stojí: popis píše, že se některé figury hýbaly, ale ne jak, a co ručka ukazovala, neříká.","In the model the calendar turns once a year. That the two hands on the left showed the quarters and the hours is conjecture. The figures, the bells, the half circle with the planets and the hand of the Gothic dial stand still: the description says that some of the figures moved, but not how, and does not say what the hand showed.","Der Kalender dreht sich im Modell einmal im Jahr. Dass die zwei Zeiger links Viertel und Stunden zeigten, ist eine Vermutung. Figuren, Glöckchen, der Halbkreis mit den Planeten und der Zeiger des gotischen Zifferblatts stehen still: Die Beschreibung sagt, dass sich einige Figuren bewegten, aber nicht wie, und nicht, was der Zeiger zeigte."],author1575:["© 2026 David Knespl. Obrysy mapy Země: David Knespl, 2019. Prameny: Vlastivědné muzeum v Olomouci (dochované kusy), smlouva z 6. července 1573 v přepisu Günthera Oestmanna.","© 2026 David Knespl. Outlines of the map of the Earth: David Knespl, 2019. Sources: Regional Museum in Olomouc (surviving pieces), the contract of 6 July 1573 in the transcription by Günther Oestmann.","© 2026 David Knespl. Umrisse der Erdkarte: David Knespl, 2019. Quellen: Heimatkundliches Museum in Olmütz (erhaltene Stücke), der Vertrag vom 6. Juli 1573 in der Transkription von Günther Oestmann."],author1662:["© 2026 David Knespl. Obrysy mapy Země: David Knespl, 2019. Prameny: nedatovaný německý popis orloje ze 17. století a dvě kresby s letopočtem 1661 (Archiv města Olomouce), Vlastivědné muzeum v Olomouci (dochované kusy).","© 2026 David Knespl. Outlines of the map of the Earth: David Knespl, 2019. Sources: an undated German description of the clock from the 17th century and two drawings dated 1661 (Olomouc City Archives), Regional Museum in Olomouc (surviving pieces).","© 2026 David Knespl. Umrisse der Erdkarte: David Knespl, 2019. Quellen: eine undatierte deutsche Beschreibung der Uhr aus dem 17. Jahrhundert und zwei Zeichnungen mit der Jahreszahl 1661 (Archiv der Stadt Olmütz), Heimatkundliches Museum in Olmütz (erhaltene Stücke)."],lib:["Prostor vykresluje knihovna three.js (licence MIT).","The scene is drawn by the three.js library (MIT licence).","Den Raum zeichnet die Bibliothek three.js (MIT-Lizenz)."],hP:["přepne podobu 1575 a 1662","switches between 1575 and 1662","wechselt zwischen 1575 und 1662"]},bl={celek:{b:["Celek","Whole","Ganzes"],h1575:["Co se dochovalo z orloje roku 1575","What survives of the clock of 1575","Was von der Uhr von 1575 erhalten ist"],h1662:["Líc orloje po opravě 1661–1662","The front after the repair of 1661–1662","Die Schauseite nach der Reparatur 1661–1662"],t1575:["V barvě jsou jen dochované části a mapa pod sítí hvězd. Bílošedé znamená, že podobu neznáme: hmoty jsou odvozené z pozdějšího stavu a nic nedokládají. Astroláb navrhl Paul Fabricius, stroj obnovil Hans Pohl.","Only the surviving parts and the map under the net of stars are in colour. Greyish white means that the look is unknown: the bodies are derived from a later state and prove nothing. Paul Fabricius designed the astrolabe, Hans Pohl renewed the movement.","In Farbe sind nur die erhaltenen Teile und die Karte unter dem Sternennetz. Grauweiß heißt, dass wir das Aussehen nicht kennen: Die Körper sind aus einem späteren Zustand abgeleitet und belegen nichts. Das Astrolabium entwarf Paul Fabricius, das Werk erneuerte Hans Pohl."],t1662:["Co na orloji bylo a kde, říká německý popis ze 17. století. Tvar dřevěné stěny je ze dvou kreseb s letopočtem 1661, které jsou nejspíš mladší. Barvy jsou domněnka a malby naznačují jen obrysy.","A German description of the 17th century says what was on the clock and where. The shape of the wooden front comes from two drawings dated 1661, which are probably later. The colours are conjecture, and the paintings are only outlined.","Was an der Uhr war und wo, sagt eine deutsche Beschreibung des 17. Jahrhunderts. Die Form der hölzernen Schauwand stammt aus zwei Zeichnungen mit der Jahreszahl 1661, die wahrscheinlich jünger sind. Die Farben sind eine Vermutung, die Malereien nur Umrisse."]},astrolab:{b:["Astroláb","Astrolabe","Astrolabium"],h:["Astroláb","The astrolabe","Das Astrolabium"],more1575:{to:["../1575/sit/","../1575/sit/en/","../1575/sit/de/"],t:["Fabriciova síť hvězd zblízka","Fabricius’s net of stars in detail","Das Sternennetz des Fabricius im Detail"]},t1575:["Měděná síť hvězd, ručky, Slunce i Měsíc se dochovaly. Mapu Země pod sítí požadovala smlouva z roku 1573, její obrysy jsou ale návrh Davida Knespla. Kruh kolem je hladký, protože o hodinách smlouva nemluví.","The copper net of stars, the hands, the Sun and the Moon survive. The contract of 1573 asked for a map of the Earth under the net, but its outlines are a design by David Knespl. The ring around is smooth, because the contract says nothing of hours.","Das kupferne Sternennetz, die Zeiger, Sonne und Mond sind erhalten. Eine Erdkarte unter dem Netz verlangte der Vertrag von 1573, ihre Umrisse sind aber ein Entwurf von David Knespl. Der Ring ist glatt, weil der Vertrag keine Stunden nennt."],t1662:["Ručka ukazuje na zlaceném kruhu 24 hodin, pod sítí je mapa Země. Obojí uvádí popis, obrysy mapy jsou ale návrh Davida Knespla. Měsíční ručka nese kouli, která ukazuje fázi.","The hand shows 24 hours on a gilt circle, and under the net is a map of the Earth. Both are in the description, but the outlines of the map are a design by David Knespl. The Moon hand carries a ball that shows the phase.","Der Zeiger zeigt auf einem vergoldeten Kreis 24 Stunden, unter dem Netz liegt eine Erdkarte. Beides nennt die Beschreibung, die Umrisse der Karte sind aber ein Entwurf von David Knespl. Der Mondzeiger trägt eine Kugel, die die Phase zeigt."],act:"aDay"},dily:{only:"1575",b:["Zvoník a ručky","Bell-ringer and hands","Glöckner und Zeiger"],h:["Díly, u kterých neznáme místo","Pieces whose place is not known","Stücke, deren Platz unbekannt ist"],t:["Zvoník a dvě malé ručky jsou ze 16. století a dochovaly se. Kde na orloji byly, nevíme. V modelu stojí tam, kam je klademe v pozdější podobě, a na hladkých deskách bez číslic.","The bell-ringer and the two small hands date from the 16th century and survive. Where on the clock they were is not known. In the model they stand where we put them in the later state, on smooth plates without numerals.","Der Glöckner und die zwei kleinen Zeiger stammen aus dem 16. Jahrhundert und sind erhalten. Wo sie an der Uhr saßen, wissen wir nicht. Im Modell stehen sie dort, wo wir sie im späteren Zustand ansetzen, auf glatten Scheiben ohne Ziffern."]},vlevo:{only:"1662",b:["Čtvrti a hodiny","Quarters and hours","Viertel und Stunden"],h:["Levé desky","The left dials","Die linken Zifferblätter"],t:["Nahoře čtvrti, dole hodiny s římskými číslicemi do dvanácti. Tak je uvádí popis, výšku ale neříká. Obě ručky se dochovaly, že patřily právě sem, je domněnka.","Quarters above, hours below with Roman numerals up to twelve. So says the description, but it does not give the height. Both hands survive; that they belonged here is conjecture.","Oben die Viertel, unten die Stunden mit römischen Ziffern bis zwölf. So steht es in der Beschreibung, die Höhe nennt sie aber nicht. Beide Zeiger sind erhalten, dass sie hierher gehörten, ist eine Vermutung."],act:"aHour"},vpravo:{only:"1662",b:["Planety a gotické číslice","Planets and Gothic numerals","Planeten und gotische Ziffern"],h:["Pravé desky","The right dials","Die rechten Zifferblätter"],t:["Nahoře půlkruh se znameními a planetami a zlacené políčko s míjejícím časem, dole deska se „starými gotickými číslicemi“. K čemu sloužily, popis neříká, proto stojí. Pořadí planet i rozestupy číslic jsou domněnka.","Above, a half circle with signs and planets and a gilt field with passing time; below, a dial with “old Gothic numerals”. The description does not say what they were for, so they stand still. The order of the planets and the spacing of the numerals are conjecture.","Oben ein Halbkreis mit Zeichen und Planeten und ein vergoldetes Feldchen mit der vergehenden Zeit, unten ein Zifferblatt mit „alten gotischen Ziffern“. Wozu sie dienten, sagt die Beschreibung nicht, daher stehen sie still. Reihenfolge der Planeten und Abstände der Ziffern sind Vermutungen."]},kalendar:{only:"1662",b:["Kalendář","Calendar","Kalender"],h:["Kalendář s andělem","The calendar and the angel","Der Kalender mit dem Engel"],t:["Dokola dvanáct měsíců a v číslicích týdny, dny, hodiny, čtvrti a minuty. Vedle stál řezaný anděl s ukazovátkem. Obsah známe z popisu, rozdělení do pruhů a místo anděla jsou domněnka.","The twelve months in a circle and, in numerals, the weeks, days, hours, quarters and minutes. Beside it stood a carved angel with a pointer. The content is known from the description; the arrangement in rings and the side of the angel are conjecture.","Im Kreis die zwölf Monate und in Ziffern Wochen, Tage, Stunden, Viertel und Minuten. Daneben stand ein geschnitzter Engel mit einem Zeigestab. Den Inhalt kennen wir aus der Beschreibung, die Einteilung in Ringe und die Seite des Engels sind Vermutungen."],act:"aMonth"},zvonkohra:{only:"1662",b:["Zvonkohra a císař","Carillon and emperor","Glockenspiel und Kaiser"],h:["Zvonkohra, podobizna a krajina","Carillon, portrait and landscape","Glockenspiel, Bildnis und Landschaft"],t:["Dvanáct figur se zvonkohrou, nad nimi podobizna císaře Leopolda I. a malovaná krajina. Popis neříká, kdo figury byly ani jak vypadaly, proto jsou bez podoby. Podobizna i krajina jsou jen obrysy.","Twelve figures with a carillon, above them the portrait of Emperor Leopold I and a painted landscape. The description says neither who the figures were nor what they looked like, so they have no features. Portrait and landscape are only outlines.","Zwölf Figuren mit Glockenspiel, darüber das Bildnis Kaiser Leopolds I. und eine gemalte Landschaft. Die Beschreibung sagt weder, wer die Figuren waren, noch wie sie aussahen, daher haben sie keine Gesichtszüge. Bildnis und Landschaft sind nur Umrisse."]},levo:{only:"1662",b:["Figury vlevo","Figures on the left","Figuren links"],h:["Počítající muž, zvoník a svatý Jiří","The counting man, the bell-ringer and Saint George","Der Zählende, der Glöckner und der heilige Georg"],t:["Nahoře muž, který s kuličkami v ruce počítal hodiny, a zvoník. Dole svatý Jiří s drakem a ještě jedna stojící figura, jejíž jméno popis neuvádí. Dochoval se jen zvoník, ostatní vytvořil generativní model.","Above, a man who counted the hours with balls in his hand, and the bell-ringer. Below, Saint George with the dragon and one more standing figure that the description does not name. Only the bell-ringer survives; the others were created by a generative model.","Oben ein Mann, der mit Kugeln in der Hand die Stunden zählte, und der Glöckner. Unten der heilige Georg mit dem Drachen und eine weitere stehende Figur, die die Beschreibung nicht nennt. Erhalten ist nur der Glöckner, die übrigen schuf ein generatives Modell."]},figvpravo:{only:"1662",b:["Figury vpravo","Figures on the right","Figuren rechts"],h:["Trubač, muž s provazem a Tři králové","The trumpeter, the man with a cord and the Three Kings","Der Trompeter, der Mann mit der Schnur und die Drei Könige"],t:["Nahoře trubač, který vytruboval hodiny, a muž, který zvonil provazem. Dole žena, k níž vycházeli tři mudrci, tedy Marie a Tři králové. Kdo tu stál, je z popisu, podobu vytvořil generativní model.","Above, a trumpeter who blew the hours and a man who rang by a cord. Below, a woman to whom three Wise Men came out, that is Mary and the Three Kings. Who stood here comes from the description; the look was created by a generative model.","Oben ein Trompeter, der die Stunden ausblies, und ein Mann, der mit einer Schnur läutete. Unten eine Frau, zu der drei Weise herauskamen, also Maria und die Drei Könige. Wer hier stand, sagt die Beschreibung, das Aussehen schuf ein generatives Modell."]},horni:{only:"1662",b:["Baldachýny","Canopies","Baldachine"],h:["Tři baldachýny a čtyři pyramidy","Three canopies and four pyramids","Drei Baldachine und vier Pyramiden"],t:["Baldachýny, pyramidy i zlacené chocholy uvádí popis, tvar mají podle kreseb. Balustrádu a letopočet 16–⁠61 mají jen kresby. Diváky, kteří na nich stojí za balustrádou, model vynechává.","The canopies, the pyramids and the gilt tufts are in the description; their shape follows the drawings. The balustrade and the year 16–⁠61 appear only on the drawings. The spectators who stand there behind the balustrade are left out.","Baldachine, Pyramiden und vergoldete Schöpfe nennt die Beschreibung, ihre Form folgt den Zeichnungen. Balustrade und Jahreszahl 16–⁠61 gibt es nur auf den Zeichnungen. Die Zuschauer, die dort hinter der Balustrade stehen, lässt das Modell weg."]},malby:{only:"1662",b:["Boční stěny","Side walls","Seitenwände"],h:["Sedm svobodných umění","The seven liberal arts","Die sieben freien Künste"],t:["Na každé straně byla čtyři pole, dohromady sedm svobodných umění. Dole stál malíř a naproti muž s tabulkou plnou písma. Jak malby vypadaly, nevíme, všechny postavy proto mají stejný zástupný obrys.","There were four fields on each side with the seven liberal arts in all. Below stood a painter and opposite him a man with a tablet full of writing. What the paintings looked like is not known, so all the figures share one stand-in outline.","Auf jeder Seite waren vier Felder, zusammen die sieben freien Künste. Unten stand ein Maler, gegenüber ein Mann mit einer Tafel voll Schrift. Wie die Malereien aussahen, wissen wir nicht, daher haben alle Gestalten denselben Umriss als Platzhalter."],act:"aWall"},klenba:{only:"1662",b:["Klenba","Vault","Gewölbe"],h:["Klenba a zadní zeď","The vault and the back wall","Gewölbe und Rückwand"],t:["V klenbě byl štít s bílo-červenou orlicí, dva andělé se štíty s římskými hlavami a dva filozofové. Na zadní zdi se Ptolemaios s Ciceronem zabývali matematikou. Malby naznačují jen obrysy s popisky.","In the vault were a shield with a white and red eagle, two angels holding shields with Roman heads, and two philosophers. On the back wall Ptolemy and Cicero were busy with mathematics. The paintings are only outlines with captions.","Im Gewölbe waren ein Schild mit weiß-rotem Adler, zwei Engel mit Schilden und römischen Köpfen und zwei Philosophen. An der Rückwand beschäftigten sich Ptolemäus und Cicero mit der Mathematik. Die Malereien sind nur Umrisse mit Beschriftung."]},zed:{only:"1662",b:["Vnější zeď","Outer wall","Außenmauer"],h:["Malby na vnější zdi","The paintings on the outer wall","Die Malereien an der Außenmauer"],t:["Po stranách výklenku byla čtyři malovaná pole a nad nimi dvě mušle se stojícími figurami, nad klenbou dvojitý černý orel. Co bylo v polích a koho figury představovaly, popis neříká.","Beside the niche were four painted fields and above them two shells with standing figures; over the vault was a black double eagle. The description does not say what was in the fields or whom the figures represented.","Neben der Nische waren vier gemalte Felder, darüber zwei Muscheln mit stehenden Figuren und über dem Gewölbe ein schwarzer Doppeladler. Was in den Feldern war und wen die Figuren darstellten, sagt die Beschreibung nicht."]},radnice:{b:["Radnice","Town hall","Rathaus"],h:["Radnice kolem výklenku","The town hall around the niche","Das Rathaus um die Nische"],t1575:["Radnice je celá bílošedá, protože její podobu v roce 1575 neznáme. Tvary jsou z 19. století. Jisté je, že věž byla nižší: zvýšili ji až v letech 1606–1607.","The whole town hall is greyish white, because what it looked like in 1575 is not known. The shapes are those of the 19th century. What is certain is that the tower was lower: it was raised only in 1606–1607.","Das ganze Rathaus ist grauweiß, weil wir sein Aussehen von 1575 nicht kennen. Die Formen stammen aus dem 19. Jahrhundert. Sicher ist, dass der Turm niedriger war: Erhöht wurde er erst 1606–1607."],t1662:["Radnice je v modelu společná pro všechny podoby orloje a ukazuje stav z 60. let 19. století podle fotografií. Jak průčelí vypadalo v 17. století, nevíme. Štít nad výklenkem a jeho mladší ozdoby jsou vynechané.","The town hall is the same in all versions of the clock and shows the state of the 1860s after photographs. How the front looked in the 17th century is not known. The gable over the niche and its later ornament are left out.","Das Rathaus ist im Modell für alle Fassungen der Uhr dasselbe und zeigt den Zustand der 1860er Jahre nach Fotografien. Wie die Fassade im 17. Jahrhundert aussah, wissen wir nicht. Der Giebel über der Nische und sein jüngerer Schmuck fehlen."]}};var Ml=[1575,2100],fd=null,sa=[0.13,5.08],wl={slunce:sa,luna:sa,rete:sa,kalendar:[0.13,2.74],ctvrt:[-1.74,5.08],hodina:[-1.74,2.74],1575:{},1662:{}},pd=hd,Sl=Si(1662,9,28,10.25),Lv=dd(Sl),Uv=(e)=>({...Lv.at(e),cevkove:720*(e-Sl),pohon:-8640*(e-Sl)});function cs(e,t){let n=Bs(t),i=Uv(t),s=90-n.H,r=At(-180-i.R,360);return{s:{t:n.t,day:n.day,phase:At(i.E,360),L:At(Math.atan2(Math.sin(r*Ut)/Math.cos(ld*Ut),Math.cos(r*Ut))/Ut,360),sky:n},works:i,a:{slunce:s,luna:s+i.E,koule:-i.E,rete:s+i.R,kalendar:n.day*360/365,hodina:90-30*n.t,ctvrt:90-360*At(n.t,1),k30:i.k30,k6:i.k6,cevkove:i.cevkove,pohon:i.pohon}}}var ud=(e)=>{let t=Si(e,9,28,10.25),n=Bs(t);return{...cs(String(e),t).a,luna:90-n.Hm,koule:n.Hm-n.H,rete:-90-n.theta,k30:0,k6:0,cevkove:0,pohon:0}},hs={1575:ud(1575),1662:ud(1662)};for(let e in hs){let t=hs[e].luna*Ut;wl[e].koule=[...sa,"luna",-0.034,[Math.cos(t),Math.sin(t),0]]}var Nv=new Set(["figzvon","zvonek","kralove","listovi","radnice","pyramida","kytka","pole","dvirka"]),Fv=new Set(["baldachyn","arkyr","striska","balustrada","kruzba","vyklenky","stena","pilire","musle","stenabok","letopocet"]),md=(e)=>{let t=ia(e),n=e.match(/_([LP])(_|$)/)?.[1]??"",i=e.match(/_(\d+)(_|$)/)?.[1]??"";return!t?e:t==="pyramida"?`${t}|${e.includes("vnejsi")?"a":"b"}${n}`:t==="figzvon"||t==="zvonek"||t==="kralove"?t+"|"+i:Nv.has(t)?t+"|"+e:Fv.has(t)?t+"|"+n:t},gd={celek:[[0,7.1,0],[6.4,14.6],[-0.1,-0.02,1]],astrolab:[[0.13,5.08,0],[2.4,2.4],[0.1,-0.06,1]],kalendar:[[-0.02,2.7,0],[2.6,2.3],[-0.08,0.05,1]],vlevo:[[-1.74,3.88,0],[1.4,3.6],[0.16,-0.05,1]],vpravo:[[2,3.92,0],[1.4,3.7],[-0.16,-0.05,1]],dily:[[-1.3,6,0],[2.6,7.6],[0.12,-0.04,1]],zvonkohra:[[0.13,8.42,0],[2,4.5],[0.1,-0.14,1]],levo:[[-1.7,8.1,0],[1.9,3.7],[0.14,-0.14,1]],figvpravo:[[1.96,8.1,0],[1.9,3.7],[-0.14,-0.14,1]],horni:[[0.13,10.75,0],[5.6,3.2],[-0.05,-0.26,1]],malby:[[-2.88,5.4,0.65],[3.2,9.8],[0.82,-0.08,0.74]],klenba:[[0,12,0.5],[6.2,4.2],[0.04,-0.95,1]],zed:[[0,7.4,1.5],[8.4,14.6],[0.12,-0.04,1]],radnice:[[3.8,11.3,0],[49,26.6],[-0.22,-0.09,1]]},vd=[-2.88,2.88],_d=["sunin",(e)=>e.say(ad[Math.floor(e.s.L/30)%12])],yd=["age",(e)=>e.nr(e.s.phase/360*29.5)+{cs:" dne",en:" days",de:" Tage"}[e.lang]],xd=["rMoon",(e)=>e.say(od[Math.floor(At(e.s.phase+22.5,360)/45)])],Tl=[_d,yd,xd],El=[["rHour",(e)=>e.hm],_d,yd,xd,["rDay",(e)=>e.day({day:"numeric",month:"long"}),"1662"]];var Ov=async(e)=>new Uint8Array(await new Response(e.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer());async function aa(e){let t=await fetch(e);if(!t.ok)throw Error(e+" "+t.status);let n=await Ov(t),i=new DataView(n.buffer).getUint32(0,!0);return[JSON.parse(new TextDecoder().decode(n.subarray(4,4+i))),n.subarray(4+i)]}function oa(e,t,n){let i=0;for(let s of e){let r=3*s.t,o=s.v,a=new Uint32Array(r),l=new Float32Array(3*o),h=new Int8Array(4*o),c=(u,m=0)=>{let y=0;for(let _=0;_<o;_++)y=y+(t[i+_]|t[i+o+_]<<8)&65535,u(_,y+m);i+=2*o};for(let u=0,m=0;u<r;u++){let y=t[i+u]|t[i+r+u]<<8|t[i+2*r+u]<<16;if(a[u]=m-y,!y)m++}i+=3*r,c((u,m)=>l[3*u]=s.lo[0]+m*s.st),c((u,m)=>l[3*u+2]=-(s.lo[1]+m*s.st)),c((u,m)=>l[3*u+1]=s.lo[2]+m*s.st);for(let u=0,m=0,y=0;u<o;u++){m=m+t[i+u]&255,y=y+t[i+o+u]&255;let _=m/127-1,p=y/127-1,f=1-Math.abs(_)-Math.abs(p);if(f<0){let x=_;_=(1-Math.abs(p))*(x<0?-1:1),p=(1-Math.abs(x))*(p<0?-1:1)}let E=127/Math.hypot(_,p,f);h[4*u]=Math.round(_*E),h[4*u+1]=Math.round(f*E),h[4*u+2]=Math.round(-p*E)}i+=2*o;let d=null;if(s.uv)d=new Float32Array(2*o),c((u,m)=>d[2*u]=(m+s.uv[0])/8192),c((u,m)=>d[2*u+1]=(m+s.uv[1])/8192);n.push({I:a,P:l,N:h,U:d,v:o})}return i}var Bv={1747:0.25,1811:0.4,1898:0.05,1926:0.1,1575:0.22,1662:0.22,1832:0.22,"1866-prokes":0.22},Hv={1747:!0,1811:!0,1575:!0,1662:!0,1832:!0,"1866-prokes":!0},ra=(e)=>{let t=new qe(e);return`vec3(${[t.r,t.g,t.b].map((n)=>n.toFixed(4))})`},xn={nater:(e)=>({tone:[-0.1,0.08],mid:0.035,flow:0.09+0.14*e,fc:"#4b4236",dust:0.22+0.3*e,dc:"#948a78",bare:[0.885-0.115*e,0.8],bc:"#a28b6d",dirt:0.34+0.3*e,rough:[0.4,0.56,0.25]}),malba:(e)=>({tone:[-0.1,0.08],mid:0.035,flow:0.08+0.12*e,fc:"#4b4236",dust:0.22+0.3*e,dc:"#948a78",bare:[0.91-0.115*e,0.14],bc:"#a28b6d",dirt:0.34+0.3*e,rough:[0.62,0.78,0.25]}),freska:(e)=>({tone:[-0.1,0.07],mid:0.05,flow:0.07+0.12*e,fc:"#6f6452",dust:0.1,dc:"#d9d3c3",bare:[0.88-0.11*e,0.2],bc:"#cfc6b1",dirt:0.45,rough:[0.88,0.94,0]}),omitka:(e)=>({tone:[-0.13,0.08],mid:0.05,flow:0.09+0.12*e,fc:"#7d7260",dust:0.45,dc:"#7d7668",bare:[0.84-0.05*e,0.5],bc:"#a99a80",dirt:0.45,rough:[0.87,0.93,0]}),zlato:(e)=>({tone:[-0.12,0.1],mid:0.02,flow:0,fc:"#000000",dust:0.2,dc:"#857a66",bare:[0.86-0.08*e,0.55],bc:"#7a3b22",dirt:0.55,rough:[0.24,0.42,0.2]}),zelezo:(e)=>({tone:[-0.12,0.1],mid:0.05,flow:0,fc:"#000000",dust:0.2,dc:"#857a66",bare:[0.74-0.03*e,0.6],bc:"#6d4630",dirt:0.55,rough:[0.55,0.74,0.1]}),socha:(e)=>({tone:[-0.03,0.03],mid:0.05,flow:0,fc:"#000000",dust:0.1+0.22*e,dc:"#948a78",bare:[0.9-0.08*e,0.5],bc:"#b0a188",dirt:0.4+0.25*e,rough:null}),tma:()=>({tone:[0,0],mid:0,flow:0,fc:"#000000",dust:0,dc:"#000000",bare:[2,0],bc:"#000000",dirt:0,rough:[0.95,0.95,0]}),sklo:()=>({tone:[0,0],mid:0,flow:0,fc:"#000000",dust:0,dc:"#000000",bare:[2,0],bc:"#000000",dirt:0,rough:[0.08,0.08,0]})};xn.nezname=()=>({...xn.tma(),rough:[0.85,0.85,0]});xn.tabule=()=>({...xn.sklo(),rough:[0.02,0.02,0]});var Al=0.08,Gv=0.22;xn.dlazba=xn.omitka;xn.zed=(e)=>({...xn.omitka(e),tone:[-0.07,0.05],mid:0.03,dust:0.14});xn.taska=(e)=>({...xn.omitka(e),tone:[-0.22,0.16],dust:0.08});var Rt=(e)=>Number(e).toFixed(4),Vv=`{
#define VIEW(x) texture(prevod, clamp((log2(max(x, 1e-5)) + 8.) / 14., 0., 1.) * RANGE + HALF).rgb
vec3 m = ${Rt(Al*Gv)} * gl_FragColor.rgb, a = VIEW(vec3(.02)), b = VIEW(vec3(.3)), c = VIEW(m + ${Rt(1-Al)} * .02), d = VIEW(m + ${Rt(1-Al)} * .3); float k = clamp(dot((d - c) / (b - a), vec3(1. / 3.)), 0., 1.); gl_FragColor = vec4(max(c - k * a, 0.), 1. - k); }`;function Wv(e,t,n,i,s){let r=xn[t](Bv[n]),o=Hv[n]&&r.bare[1]>0;return e.onBeforeCompile=(a)=>{Object.assign(a.uniforms,i),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 svetlo; uniform float jas; uniform vec3 modra; varying vec3 vSky, vAt, vUp;`).replace("#include <color_vertex>",`#include <color_vertex>
#ifdef USE_COLOR_ALPHA
vColor.rgb *= vColor.rgb;
#endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ float l = svetlo.x * svetlo.x * jas, r = .5 + svetlo.y * 255. / 31., b = clamp((modra.x * r + modra.y) * r + modra.z, .2, 2.4); vSky = l * vec3(r, (1. - .2126 * r - .0722 * b) / .7152, b); } vAt = position; vUp = normal;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D sum; uniform highp sampler3D prevod; varying vec3 vSky, vAt, vUp; float dust = 0., grain = .5, bare = 0.;`).replace("#include <color_fragment>",`#include <color_fragment>
{ vec3 n = abs(vUp), dx = dFdx(vAt), dy = dFdy(vAt); vec2 p, a, b; if (n.z >= n.x && n.z >= n.y) { p = vAt.xy; a = dx.xy; b = dy.xy; } else if (n.x >= n.y) { p = vAt.zy + 3.7; a = dx.zy; b = dy.zy; } else { p = vAt.xz + 7.1; a = dx.xz; b = dy.xz; }
#define AT(k) textureGrad(sum, p * (k), a * (k), b * (k))
vec3 big = AT(vec2(.21)).rgb; grain = AT(vec2(1.12)).g; vec3 c = diffuseColor.rgb; float t = mix(${Rt(r.tone[0])}, ${Rt(r.tone[1])}, smoothstep(.30, .72, big.r));
c *= 1. + t + ${Rt(r.mid)} * (2. * smoothstep(.3, .7, grain) - 1.); c = max(mix(vec3(dot(c, vec3(.2126, .7152, .0722))), c, 1. + .6 * t), 0.);
${o?`bare = ${Rt(r.bare[1])} * smoothstep(0., .022, AT(vec2(5.75)).b * .62 + AT(vec2(.39)).b * .55 - ${Rt(r.bare[0])}); c = mix(c, ${ra(r.bc)}, bare);`:""}
${r.flow?`if (n.y < .6) { float r = AT(vec2(.875, .069)).g; c *= mix(vec3(1.), ${ra(r.fc)}, ${Rt(r.flow)} * smoothstep(.52, .78, r)); }`:""}
c *= mix(vec3(1.), ${ra("#2f281f")}, ${Rt(r.dirt)} * .8 * (1. - smoothstep(.0, .12, vSky.g)));
dust = smoothstep(.45, .95, vUp.y); c = mix(c, ${ra(r.dc)}, dust * ${Rt(r.dust)}); diffuseColor.rgb = c; }`).replace("#include <roughnessmap_fragment>",r.rough?`float roughnessFactor = min(1., mix(${Rt(r.rough[0])}, ${Rt(r.rough[1])}, smoothstep(.3, .7, grain)) + ${Rt(r.rough[2])} * dust + .3 * bare);`:`#include <roughnessmap_fragment>
roughnessFactor = min(1., roughnessFactor + .15 * dust);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor *= 1. - bare;`+(s?`
#ifdef USE_MAP
metalnessFactor *= clamp((dot(texture2D(map, vMapUv).rgb, vec3(.2126, .7152, .0722)) - .05) / .2, 0., 1.);
#endif`:"")).replace("#include <lights_fragment_maps>",`#if defined(USE_ENVMAP) && defined(RE_IndirectSpecular)
radiance += getIBLRadiance(geometryViewDir, geometryNormal, material.roughness);
#endif`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= vSky; reflectedLight.indirectSpecular *= mix(.06, 1., clamp(vSky.g * 2.6, 0., 1.));").replace("#include <tonemapping_fragment>",t==="tabule"?Vv.replaceAll("RANGE",Rt((i.prevod.value.image.width-1)/i.prevod.value.image.width)).replaceAll("HALF",Rt(0.5/i.prevod.value.image.width)):"gl_FragColor.rgb = texture(prevod, clamp((log2(max(gl_FragColor.rgb, 1e-5)) + 8.) / 14., 0., 1.) * RANGE + HALF).rgb;".replace("RANGE",Rt((i.prevod.value.image.width-1)/i.prevod.value.image.width)).replace("HALF",Rt(0.5/i.prevod.value.image.width))).replace("#include <colorspace_fragment>","")},e.customProgramCacheKey=()=>t+n+(s?"r":"")+(e.map?"m":""),e}function Rl(e,t,n){let i=e**3,s=new Uint8Array(4*i).fill(255);for(let o=0;o<3;o++,n+=i)for(let a=0,l=0;a<i;a++)s[4*a+o]=l=l+t[n+a]&255;let r=new Cs(s,e,e,e);return r.format=sn,r.minFilter=r.magFilter=Tn,r.unpackAlignment=1,r.needsUpdate=!0,r}function Cl(e){let t=new Float32Array(32768);for(let i=0;i<64;i++)for(let s=0;s<128;s++)t.set([...e[128*i+(s+32)%128],1],4*(128*i+s));let n=new Nr(t,128,64,sn,En);return n.mapping=Zi,n.magFilter=n.minFilter=Tn,n.needsUpdate=!0,n}function jv(e,t,n,i){let s=new Map,r=new Ls;return(o,a=!0)=>{if(!s.has(o))s.set(o,new Promise((l)=>r.load(`${e}${o}.webp?v=${t}`,(h)=>{if(n&&!/^(kalendar|hlavni|sum|orloj)/.test(o)&&h.image.width>600){let d=document.createElement("canvas");d.width=h.image.width>>1,d.height=h.image.height>>1,d.getContext("2d").drawImage(h.image,0,0,d.width,d.height),h.image=d}if(a)h.colorSpace=Es;h.anisotropy=8,i(),l(h)},null,()=>l(null))));return s.get(o)}}function bd({base:e,version:t,pictures:n,small:i,redraw:s,axes:r,who:o=(a)=>a}){let a=(d)=>`${e}${d}?v=${t}`,l=jv(e+"obr/",n,i,s),h=null,c=null;return async(d)=>{let u=l("sum",!1).then((S)=>(S.wrapS=S.wrapT=qi,S.needsUpdate=!0,S)),[[m,y],[_,p],f]=await Promise.all([h||=aa(a("spolecne.bin")),aa(a(d+".bin")),u]),E=[],x=oa(m.g,y,E),T=oa(_.g,p,E),I={sum:{value:f},prevod:{value:c||=Rl(m.cube,y,x)},jas:{value:_.light},modra:{value:new D(..._.warm)}},R=new hn,P={},O=new Map;for(let[S,b,C,B,V,N,K]of _.rows){let W=E[S],te=new Uint8Array(2*W.v);for(let q=0;q<2;q++,T+=W.v)for(let X=0,re=0;X<W.v;X++)te[2*X+q]=re=re+p[T+X]&255;let A=[K,C,B,N].join("|");if(!O.has(A))O.set(A,[]);O.get(A).push({s:W,L:te,col:V,name:_.names[b]})}for(let[S,b]of O){let[C,B,V,N]=S.split("|"),K=b.reduce((le,w)=>le+w.s.v,0),W=b.reduce((le,w)=>le+w.s.I.length,0),te=new Float32Array(3*K),A=new Int8Array(4*K),q=new Uint8Array(4*K),X=new Uint8Array(2*K),re=V||B==="dlazba"?new Float32Array(2*K):null,ie=new Uint32Array(W),Ce=[],ue=0,F=0;for(let le of b){if(te.set(le.s.P,3*ue),A.set(le.s.N,4*ue),X.set(le.L,2*ue),re)if(le.s.U)re.set(le.s.U,2*ue);else for(let Se=0;Se<le.s.v;Se++)re[2*(ue+Se)]=le.s.P[3*Se]/2,re[2*(ue+Se)+1]=le.s.P[3*Se+2]/2;let w=[...le.col.map((Se)=>Math.round(255*Math.sqrt(Se))),255];for(let Se=0;Se<le.s.v;Se++)q.set(w,4*(ue+Se));for(let Se=0;Se<le.s.I.length;Se++)ie[F+Se]=le.s.I[Se]+ue;Ce.push([F,le.s.I.length,o(le.name)]),ue+=le.s.v,F+=le.s.I.length}let J=new qt;if(J.setAttribute("position",new st(te,3)),J.setAttribute("normal",new st(A,4,!0)),J.setAttribute("svetlo",new st(X,2,!0)),re)J.setAttribute("uv",new st(re,2));J.setIndex(new st(ie,1));let Q=Wv(new is({metalness:+N,roughness:1,side:B==="socha"?$n:Dt}),B,d,I,V==="rete"),fe=B==="dlazba"?"dlazba_namesti":V;if(B==="tabule")Object.assign(Q,{transparent:!0,depthWrite:!1,blending:gr,blendSrc:vr,blendDst:_r});if(fe){if(Q.color.setRGB(...b[0].col),l(fe).then((le)=>{if(!le)return;if(B==="dlazba")le.wrapS=le.wrapT=qi;Q.map=le,Q.color.set(16777215),Q.needsUpdate=!0,s()}),B==="socha")Q.roughness=0.55,l(fe+"_kov",!1).then((le)=>{if(!le)return;Q.metalnessMap=Q.roughnessMap=le,Q.metalness=Q.roughness=1,Q.needsUpdate=!0,s()})}else J.setAttribute("color",new st(q,4,!0)),Q.vertexColors=!0;let Ae=new bt(J,Q);Ae.userData.parts=Qr(Ce,te,ie);let Re=(le)=>{if(!le)return R;if(!P[le]){let w=P[le]=new hn,[Se,Ie,ze,me=0,et]=r[d]?.[le]||r[le];w.matrixAutoUpdate=!1,w.userData={x:Se,y:Ie,z:me,axis:et&&new D(...et)},Re(ze).add(w)}return P[le]};Re(C).add(Ae)}return{root:R,turn:P,mirror:Cl(_.okoli),tri:E.reduce((S,b)=>S+b.I.length/3,0)}}}var Xv={d:["Dochované kolo v muzeu. Že pracovalo právě v této podobě orloje, je úsudek.","A surviving wheel in the museum. That it worked in this very version of the clock is an inference.","Ein erhaltenes Rad im Museum. Dass es gerade in dieser Fassung der Uhr lief, ist ein Schluss."],h:["Nedochovalo se. Tvar a místo jsou domněnka.","It has not survived. Its shape and place are conjecture.","Nicht erhalten. Form und Lage sind eine Vermutung."],m:["Dochovaný díl v muzeu. Kde na orloji byl, je domněnka.","A surviving part in the museum. Where on the clock it was is conjecture.","Ein erhaltenes Teil im Museum. Wo es an der Uhr saß, ist eine Vermutung."]},Zv=[[/^stroj_CH935_kal/,"kolokal"],[/^stroj_CH935_ramena/,"ramena"],[/^stroj_CH937/,"k73"],[/^stroj_CH938/,"k118"],[/^stroj_CH939_kolo_114/,"k114"],[/^stroj_CH939_(kolo_30|pastorek_3)_/,"k30"],[/^stroj_CH939_pastorek_6/,"k6"],[/^stroj_CH940/,"cevky"],[/^stroj_pastorek_pohonu/,"pohon"],[/^stroj_(hridel|trubka)/,"hridel"],[/^stroj_CH948_(klavesy)/,"klavesy"],[/^stroj_CH948/,"valec"]],kl={cevky:["d",["Cévkové kolo","Otočí se dvakrát za den. Jeho 57 cévek pohání zároveň kolo Slunce i kolo Měsíce."],["Lantern wheel","It turns twice a day. Its 57 pins drive the wheel of the Sun and the wheel of the Moon at the same time."],["Hohltrieb","Es dreht sich zweimal am Tag. Seine 57 Stäbe treiben zugleich das Sonnenrad und das Mondrad."]],k114:["d",["Kolo Slunce se 114 zuby","Otočí se jednou za den a nese sluneční ručku i drobná kola, která vedou síť hvězd."],["Sun wheel of 114 teeth","It turns once a day and carries the Sun hand and the small wheels that lead the net of stars."],["Sonnenrad mit 114 Zähnen","Es dreht sich einmal am Tag und trägt den Sonnenzeiger und die kleinen Räder, die das Sternennetz führen."]],k118:["d",["Kolo Měsíce se 118 zuby","Má o čtyři zuby víc než kolo Slunce, proto se za ním opožďuje a za 29 a půl dne o celou otáčku. Menší věnec s 59 zuby pohání síť hvězd."],["Moon wheel of 118 teeth","It has four teeth more than the Sun wheel and so falls behind it, by a whole turn in 29 and a half days. The smaller rim of 59 teeth drives the net of stars."],["Mondrad mit 118 Zähnen","Es hat vier Zähne mehr als das Sonnenrad und bleibt daher hinter ihm zurück, in 29 und einem halben Tag um eine ganze Umdrehung. Der kleinere Kranz mit 59 Zähnen treibt das Sternennetz."]],k6:["d",["Pastorek se 6 zuby","Odvaluje se po 59 zubech kola Měsíce a otáčí kolem se 30 zuby."],["Pinion of 6","It rolls over the 59 teeth of the Moon wheel and turns the wheel of 30."],["Trieb mit 6 Zähnen","Es rollt über die 59 Zähne des Mondrads und dreht das Rad mit 30 Zähnen."]],k30:["d",["Kolo se 30 zuby a pastorek se 3","Obíhá s kolem Slunce. Pastorek posouvá kolo sítě hvězd, za rok o celou otáčku."],["Wheel of 30 with a pinion of 3","It goes round with the Sun wheel. The pinion moves the wheel of the net of stars on, by a whole turn in a year."],["Rad mit 30 Zähnen und Trieb mit 3","Es läuft mit dem Sonnenrad um. Das Trieb schiebt das Rad des Sternennetzes weiter, im Jahr um eine ganze Umdrehung."]],k73:["d",["Kolo sítě hvězd se 73 zuby","Nese síť hvězd. Za 365 dní se otočí 366krát, o jednou víc než Slunce."],["Wheel of the net of stars, 73 teeth","It carries the net of stars. In 365 days it turns 366 times, once more than the Sun."],["Rad des Sternennetzes mit 73 Zähnen","Es trägt das Sternennetz. In 365 Tagen dreht es sich 366 Mal, einmal mehr als die Sonne."]],pohon:["h",["Hnací pastorek se 6 zuby","Otočí se jednou za hodinu a pohání kolo se 72 zuby na hřídeli cévkového kola. Počet zubů je dopočtený, hlavní stroj neznáme."],["Driving pinion of 6","It turns once an hour and drives the wheel of 72 on the arbor of the lantern wheel. Its tooth count is calculated; the main movement is not known."],["Antriebstrieb mit 6 Zähnen","Es dreht sich einmal in der Stunde und treibt das Rad mit 72 Zähnen auf der Welle des Hohltriebs. Die Zähnezahl ist berechnet, das Hauptwerk kennen wir nicht."]],hridel:["h",["Hřídele a trubky","Drží kola na místě. V podobě 1575 jsou proto bílošedé."],["Arbors and tubes","They hold the wheels in place. In the state of 1575 they are therefore greyish white."],["Wellen und Rohre","Sie halten die Räder an ihrem Platz. Im Zustand 1575 sind sie daher grauweiß."]],kolokal:["m",["Kalendářní kolo s 365 zuby","Průměr má 141 cm, za rok se otočí jednou. Jak bylo poháněné, nevíme."],["Calendar wheel of 365 teeth","It is 141 cm across and turns once a year. How it was driven is not known."],["Kalenderrad mit 365 Zähnen","Es misst 141 cm und dreht sich einmal im Jahr. Wie es angetrieben wurde, wissen wir nicht."]],ramena:["h",["Ramena kalendářního kola","Spojují věnec se středem."],["Arms of the calendar wheel","They join the rim to the centre."],["Arme des Kalenderrads","Sie verbinden den Kranz mit der Mitte."]],valec:["m",["Hrací válec zvonkohry","Kolíky v něm zvedaly páky zvonků. Rozmístění kolíků v modelu je jen ukázka. Pohon neznáme, proto válec stojí."],["Playing drum of the carillon","Its pins lifted the levers of the bells. The arrangement of the pins in the model is only an example. The drive is not known, so the drum stands still."],["Spielwalze des Glockenspiels","Ihre Stifte hoben die Hebel der Glocken. Die Anordnung der Stifte im Modell ist nur ein Beispiel. Den Antrieb kennen wir nicht, daher steht die Walze still."]],klavesy:["h",["Páky zvonkohry","Zvedaly je kolíky válce. Vedení ke zvonkům v modelu není."],["Levers of the carillon","The pins of the drum lifted them. The wires to the bells are not in the model."],["Hebel des Glockenspiels","Die Stifte der Walze hoben sie. Die Züge zu den Glocken fehlen im Modell."]]},Qe={side:{mid:Math.PI,turn:1.45,far:13,ground:0.25,box:[[-1.6,1.6,-1.8],[1.8,7.6,0.3]]},who:(e)=>"stroj/"+((Zv.find(([n])=>n.test(e))||[])[1]||"="+(ia(e)||e)),wide:new Set,helpOf:(e,t)=>{let n=e.slice(6);if(n[0]!=="=")return kl[n]&&[kl[n],Xv[kl[n][0]]];let i=Bn[(n=n.slice(1))+t]||Bn[n];return i&&[i,Hs[i[0]]]},around:(e)=>/^stroj_CH948/.test(e)?"valec":/^stroj_(hridel|trubka|pastorek)/.test(e)?"hridele":/^stroj_/.test(e)?"":"predek",shown:(e,t,n)=>e==="predek"?t==="alone":e!=="valec"||n==="1662",unknown:(e,t)=>e==="hridele"&&t==="1575",pale:"#a5a298",carried:{k30:"slunce",k6:"slunce",koule:"luna"},rest:"1662",stops:{stroj:{room:"through",view:[[0.1,4.75,-0.5],[3.4,6.6],[0,0,1]],b:["Kola za lícem","Wheels","Räder"],h:["Kola za lícem","The wheels behind the front","Die Räder hinter der Schauseite"],act:"aDay",t1575:["Líc je tu průhledný. Kola astrolábu ze 15. až 17. století se dochovala, jejich uložení a pohon jsou domněnka. Za spodní desku je zasazené kalendářní kolo s 365 zuby, jeho místo neznáme.","Here you see through the front. The wheels of the astrolabe, of the 15th to 17th centuries, survive; their mounting and drive are conjecture. The calendar wheel of 365 teeth is set behind the lowest plate, its real place is not known.","Hier ist die Schauseite durchsichtig. Die Räder des Astrolabiums aus dem 15. bis 17. Jahrhundert sind erhalten, ihre Lagerung und der Antrieb sind Vermutungen. Hinter der untersten Scheibe sitzt das Kalenderrad mit 365 Zähnen, sein wirklicher Platz ist unbekannt."],t1662:["Líc je tu průhledný. Kola astrolábu, kalendářní kolo s 365 zuby i hrací válec zvonkohry se dochovaly, jejich uložení a pohon jsou domněnka. Že pracovala právě v této podobě orloje, je úsudek.","Here you see through the front. The wheels of the astrolabe, the calendar wheel of 365 teeth and the drum of the carillon survive; their mounting and drive are conjecture. That they worked in this very version of the clock is an inference.","Hier ist die Schauseite durchsichtig. Die Räder des Astrolabiums, das Kalenderrad mit 365 Zähnen und die Walze des Glockenspiels sind erhalten, ihre Lagerung und der Antrieb sind Vermutungen. Dass sie gerade in dieser Fassung der Uhr liefen, ist ein Schluss."]},zezadu:{room:"alone",view:[[0.05,4.95,-0.4],[2.6,2.5],[-1.4,0.5,-3]],tall:[[0.1,4.05,-0.4],[2.6,4.3]],b:["Kola zezadu","Wheels from behind","Räder von hinten"],h:["Astroláb zezadu","The astrolabe from behind","Das Astrolabium von hinten"],act:"aDay",t:["Cévkové kolo pohání zároveň kolo Slunce se 114 zuby a kolo Měsíce se 118 zuby. Rozdíl čtyř zubů dává 29 a půl dne od novu k novu. Drobná kola na slunečním kole posunou síť hvězd za rok o jednu otáčku. Hlavní stroj, rám a zdi neznáme, proto chybějí.","The lantern wheel drives the Sun wheel of 114 teeth and the Moon wheel of 118 at once. The four teeth of difference give 29 and a half days from new Moon to new Moon. Small wheels on the Sun wheel move the net of stars on by one turn a year. The main movement, the frame and the walls are not known and are left out.","Der Hohltrieb treibt zugleich das Sonnenrad mit 114 und das Mondrad mit 118 Zähnen. Der Unterschied von vier Zähnen ergibt 29 und einen halben Tag von Neumond zu Neumond. Kleine Räder am Sonnenrad schieben das Sternennetz im Jahr um eine Umdrehung weiter. Hauptwerk, Gestell und Wände kennen wir nicht, sie fehlen."]}},about1575:["Kola za lícem jsou dochovaná, literatura je řadí do 15. až 17. století. Hřídele a pohon jsou domněnka, proto jsou bílošedé.","The wheels behind the front survive; the literature dates them to the 15th to 17th centuries. The arbors and the drive are conjecture and therefore greyish white.","Die Räder hinter der Schauseite sind erhalten, die Literatur datiert sie in das 15. bis 17. Jahrhundert. Wellen und Antrieb sind Vermutungen und daher grauweiß."],about1662:["Kola astrolábu, kalendářní kolo a hrací válec jsou dochované. Že pracovaly právě v této podobě orloje, je úsudek. Místo kalendářního kola a válce, hřídele a pohon jsou domněnka. Hlavní a bicí stroj neznáme, v modelu proto nejsou.","The wheels of the astrolabe, the calendar wheel and the playing drum survive. That they worked in this very version of the clock is an inference. The place of the calendar wheel and the drum, the arbors and the drive are conjecture. The main and striking movements are not known and so are not in the model.","Die Räder des Astrolabiums, das Kalenderrad und die Spielwalze sind erhalten. Dass sie gerade in dieser Fassung der Uhr liefen, ist ein Schluss. Der Platz von Kalenderrad und Walze, die Wellen und der Antrieb sind Vermutungen. Haupt- und Schlagwerk kennen wir nicht, sie fehlen daher im Modell."],stands1575:null,stands1662:["Stojí i hrací válec zvonkohry, jeho pohon neznáme.","The playing drum of the carillon stands still as well, because its drive is not known.","Auch die Spielwalze steht still, weil ihr Antrieb unbekannt ist."]};var Sd=(e)=>Number(e).toFixed(4);function qv(e,t,n){return e.onBeforeCompile=(i)=>{if(Object.assign(i.uniforms,t),n)i.uniforms.podle={value:n.light},i.uniforms.stred={value:n.lit};i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSky; ${n?"uniform vec3 podle[16], stred;":"attribute vec3 svetlo; uniform float jas, zpredu;"}`).replace("#include <color_vertex>",`#include <color_vertex>
#ifdef USE_COLOR_ALPHA
vColor.rgb *= vColor.rgb;
#endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(n?"{ vec3 n = normalize(mat3(modelMatrix) * normal), p = (modelMatrix * vec4(position, 1.)).xyz - stred; vSky = max(podle[0] + podle[1] * n.x + podle[2] * n.y + podle[3] * n.z + podle[4] * n.x * n.y + podle[5] * n.y * n.z + podle[6] * n.x * n.z + podle[7] * (n.x * n.x - n.z * n.z) + podle[8] * (3. * n.y * n.y - 1.) + podle[9] * p.x + podle[10] * p.y + podle[11] * p.z + podle[12] * p.x * p.x + podle[13] * p.z * p.z + podle[14] * p.z * n.z + podle[15] * p.x * n.x, vec3(.002)); }":"{ float l = svetlo.x * svetlo.x * jas, r = svetlo.y * 255. / 31.5, b = svetlo.z * 255. / 31.5; vSky = l * vec3(r, (1. - .2126 * r - .0722 * b) / .7152, b) + zpredu * (.35 + .65 * max(normal.z, 0.)); }"));let s=t.prevod.value.image.width;i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform highp sampler3D prevod; varying vec3 vSky;`).replace("#include <lights_fragment_maps>",`#if defined(USE_ENVMAP) && defined(RE_IndirectSpecular)
radiance += getIBLRadiance(geometryViewDir, geometryNormal, material.roughness);
#endif`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= vSky; reflectedLight.indirectSpecular *= mix(.06, 1., clamp(vSky.g * 1.8, 0., 1.));").replace("#include <tonemapping_fragment>",`gl_FragColor.rgb = texture(prevod, clamp((log2(max(gl_FragColor.rgb, 1e-5)) + 8.) / 14., 0., 1.) * ${Sd((s-1)/s)} + ${Sd(0.5/s)}).rgb;`).replace("#include <colorspace_fragment>","")},e.customProgramCacheKey=()=>n?"toci":"stoji",e}async function Pl(e,t,n,i=()=>!1){let[s,r]=await aa(e),o=[],a=oa(s.g,r,o),l={prevod:{value:Rl(s.cube,r,a)},jas:{value:s.light},zpredu:{value:0}};a+=3*s.cube**3;let h=(p)=>{let f=i(p);return f===!0?"okoli":f||""},c=new hn,d={},u=new Map,m=[],y=[];s.rows.forEach(([p,f,E,x,T,I,R="",P=1],O)=>{let S=o[O],b={s:S,col:f,other:I||f,two:!!I,name:s.names[p],L:null};if(!T){b.L=new Uint8Array(3*S.v);for(let B=0;B<3;B++,a+=S.v)for(let V=0,N=0;V<S.v;V++)b.L[3*V+B]=N=N+r[a+V]&255}let C=[T,E,x,R,P,h(b.name)].join("|");if(!u.has(C))u.set(C,[]);u.get(C).push(b)});for(let p in s.turn){let f=d[p]=new hn,E=s.turn[p];f.matrixAutoUpdate=!1,f.userData={at:new D(...E.at),axis:new D(...E.axis),lit:new D(...E.lit||E.at),light:Array.from({length:16},(x,T)=>new D(...E.light.slice(3*T,3*T+3)))},c.add(f)}for(let[p,f]of u){let[E,x,T,I,R,P]=p.split("|"),O=f.reduce((ie,Ce)=>ie+Ce.s.v,0),S=f.reduce((ie,Ce)=>ie+Ce.s.I.length,0),b=new Float32Array(3*O),C=new Int8Array(4*O),B=new Uint8Array(4*O),V=new Uint8Array(4*O),N=E?null:new Uint8Array(3*O),K=I?new Float32Array(2*O):null,W=new Uint32Array(S),te=[],A=0,q=0;for(let ie of f){if(b.set(ie.s.P,3*A),C.set(ie.s.N,4*A),N)N.set(ie.L,3*A);if(K)K.set(ie.s.U,2*A);for(let[Ce,ue]of[[B,ie.col],[V,ie.other]]){let F=[...ue.map((J)=>Math.round(255*Math.sqrt(J))),255];for(let J=0;J<ie.s.v;J++)Ce.set(F,4*(A+J))}for(let Ce=0;Ce<ie.s.I.length;Ce++)W[q+Ce]=ie.s.I[Ce]+A;te.push([q,ie.s.I.length,t(ie.name)]),A+=ie.s.v,q+=ie.s.I.length}let X=new qt;if(X.setAttribute("position",new st(b,3)),X.setAttribute("normal",new st(C,4,!0)),K)X.setAttribute("uv",new st(K,2));else X.setAttribute("color",new st(B,4,!0));if(N)X.setAttribute("svetlo",new st(N,3,!0));X.setIndex(new st(W,1));let re=new bt(X,qv(new is({metalness:+T,roughness:+x,side:Dt,vertexColors:!I}),l,E&&d[E].userData));if(re.userData.parts=Qr(te,b,W),re.userData.layer=P,(E?d[E]:c).add(re),I)re.material.color.setRGB(...f[0].col),n(I,K.some((ie)=>ie>1.02)).then((ie)=>{if(ie)re.material.map=ie,re.userData.gain=+R,re.material.color.setScalar(+R*(re.userData.dim||1)),re.material.needsUpdate=!0});else if(f.some((ie)=>ie.two))m.push([re,new st(V,4,!0),X.attributes.color,+T]);if(I&&f[0].two)y.push([re,f[0].other[1]/f[0].col[1]])}return{root:c,turn:d,colours:(p,f)=>{if(f)for(let[E,x]of y){let T=p?x:1;E.material.color.multiplyScalar(T/(E.userData.dim||1)),E.userData.dim=T}for(let[E,x,T,I]of m)E.geometry.setAttribute("color",p?x:T),E.material.metalness=p?0:I},front:(p)=>{l.zpredu.value=p},mirror:Cl(s.okoli),tri:o.reduce((p,f)=>p+f.I.length/3,0)}}var{states:Vs,base:kd,version:Kv,room:Yv,pictures:Jv,about:$v,later:Qv}=window.LIC,Be=(e)=>document.querySelector(e),bn=(e)=>[...document.querySelectorAll(e)],Pd=(e,t,n)=>Math.min(n,Math.max(t,e)),ca={cs:0,en:1,de:2},Il={cs:"cs-CZ",en:"en-GB",de:"de-DE"},Id=Math.min(screen.width,screen.height)<700,yt="cs",nt=document.documentElement.dataset.state,Ws=(e)=>yt==="cs"?e.replace(/(^|[\s(„])([kosuvzaiKOSUVZAI]) /g,"$1$2 "):e,Vt=(e)=>Ws(e[ca[yt]]),Wt=(e,...t)=>Vt(Mi[e+nt]||Mi[e]).replace(/\{(\d)\}/g,(n,i)=>t[i]),Jt={...bl,...Qe?.stops},e_=(e,t=1)=>e.toFixed(t).replace(".",yt==="en"?".":","),Nt=new cl({antialias:!0,alpha:!0});Nt.setPixelRatio(Math.min(devicePixelRatio,Id?1.75:2));Nt.toneMapping=_n;Be("#scena").prepend(Nt.domElement);var un=new Ds,gt=new Bt(30,1,0.1,260),ft=new fl(gt,Nt.domElement);ft.enableDamping=!0;ft.dampingFactor=0.12;ft.minDistance=0.35;ft.maxDistance=90;ft.minAzimuthAngle=-1.2;ft.maxAzimuthAngle=1.2;ft.minPolarAngle=0.5;ft.maxPolarAngle=2.7;var Dd=new Os(Nt);un.add(new Gr(16777215,Math.PI));var t_=Si(Ml[0],1,1),n_=Si(Ml[1]+1,1,1)-0.000001,wi=sd({lang:()=>yt,id:()=>nt,day:Si,date:na,low:t_,high:n_,now:()=>pd(Date.now()),moved:(e,t)=>{if(Gn=e,Ld(),t)ga(!0)},step:(e)=>Ul(e),keys:Mi.hP?[["P",Mi.hP,()=>ua(Vs[(Vs.indexOf(nt)+1)%Vs.length])]]:[]}),Gn=wi.D,kt=!0,ni=cs(nt,Gn),i_=bd({base:kd,version:Kv,pictures:Jv,small:Id,axes:wl,redraw:()=>kt=!0,who:md}),jt={},Vn=td({ren:Nt,cam:gt,orb:ft,roots:[],tip:Be("#nazev"),wide:(e)=>yl.has(e.split("|")[0])||!!Qe?.wide.has(e),redraw:()=>kt=!0,text:(e)=>{let t=Qe&&e.startsWith("stroj/")&&Qe.helpOf(e,nt);if(t)return[...t[0][1+ca[yt]],Vt(t[1])].map(Ws);let n=xl(e.split("|")[0],nt);return n&&[...n[1+ca[yt]],Vt(Hs[n[0]])].map(Ws)}});bn(".ikona, #predchozi, #dalsi, #jazyk button").forEach(Vn.button);var s_=new D(0,0,1),da=new ct;function zd(){if(!Tt||!Qe.rest)return;let e=hs[Qe.rest],t=(n)=>{let{at:i,axis:s}=Tt.turn[n].userData;return new ct().makeTranslation(i).multiply(da.makeRotationAxis(s,(s.z<0?-1:1)*At(ni.a[n]-e[n],360)*Ut)).multiply(da.makeTranslation(-i.x,-i.y,-i.z))};for(let n in Tt.turn){let i=Tt.turn[n],s=Qe.carried[n];if(i.matrix.copy(t(n)),s)i.matrix.premultiply(t(s));i.matrixWorldNeedsUpdate=!0}kt=!0}function Ld(){ni=cs(nt,Gn);let e=jt[nt];if(Jt[Xt].room)zd();if(!e)return;for(let t in e.turn){let n=e.turn[t],i=At(ni.a[t]-hs[nt][t],360),s=ni.shift?.[t]||0;if(n.userData.w===i&&n.userData.far===s)continue;n.userData.w=i,n.userData.far=s;let{x:r,y:o,z:a,axis:l}=n.userData,h=hs[nt][t]*Ut;n.matrix.makeTranslation(r,o,a).multiply(da.makeRotationAxis(l||s_,i*Ut)).multiply(da.makeTranslation(s*Math.cos(h)-r,s*Math.sin(h)-o,-a)),n.matrixWorldNeedsUpdate=!0,kt=!0}}var la=0;async function ua(e){nt=e,la++;let t=la;if(Vn.hide(),Bd(),!Fd(Xt))ma("celek");if(document.documentElement.dataset.state=e,history.replaceState(null,"",`../${e}/${location.search}${location.hash}`),ni=cs(e,Gn),qs(),wi.state(),!jt[e]){let n=Be("#nacitam");n.hidden=!1,n.textContent=Wt("loading");try{jt[e]=await i_(e)}catch(i){if(console.error(i),t===la)n.textContent=Wt("failed");return}if(jt[e].root.visible=!1,un.add(jt[e].root),!un.environment)un.environment=Dd.fromEquirectangular(jt[e].mirror).texture;jt[e].mirror.dispose()}if(t!==la)return;Be("#nacitam").hidden=!0,fa(),zl(),Ld(),ga(!0)}var Tt=null,Md=null,js=!1;function zl(){let e=Jt[Xt].room,t=e?Tt?.root:jt[nt]?.root;for(let i in jt)jt[i].root.visible=i===nt&&e!=="alone";if(Tt){if(Tt.root.visible=!!e,e)r_(e),zd()}let n=e==="alone"?Qe.side:{mid:0,turn:1.2,far:90};if(ft.minAzimuthAngle=n.mid-n.turn,ft.maxAzimuthAngle=n.mid+n.turn,ft.maxDistance=n.far,Qe?.colours)Be("#podle").hidden=!e;if(t)Vn.roots([t]),Be("#nacitam").hidden=!!jt[nt]||e==="alone";if(kt=!0,e&&!Tt)a_()}function r_(e){if(Qe.shown)Tt.root.traverse((t)=>{let n=t.userData,i=n.layer;if(!i)return;t.visible=Qe.shown(i,e,nt);let s=Qe.unknown(i,nt),r=t.geometry;if(s===!!n.own)return;if(s){let o=r.attributes.color,a=new qe(Qe.pale).toArray().map((l)=>Math.round(255*Math.sqrt(l)));n.own=[o,t.material.metalness,t.material.roughness],r.setAttribute("color",n.pale||=new st(o.array.map((l,h)=>a[h%4]??255),4,!0)),t.material.metalness=0,t.material.roughness=0.85}else r.setAttribute("color",n.own[0]),[,t.material.metalness,t.material.roughness]=n.own,n.own=null})}async function a_(){let e=Be("#nacitam");e.hidden=!1,e.textContent=Wt("loading");try{let t=await(Md||=Pl(`${kd}stroj.bin?v=${Yv}`,Qe.who,async()=>null,Qe.around));if(!Tt){if(Tt=t,t.light=Dd.fromEquirectangular(t.mirror).texture,t.mirror.dispose(),Qe.at){let n=new D(...Qe.at);t.root.position.copy(n);for(let i in t.turn)t.turn[i].userData.lit.add(n)}if(js)t.colours(!0);un.add(t.root)}zl()}catch(t){if(console.error(t),Md=null,Jt[Xt].room)e.textContent=Wt("failed")}}var Ud=new Ds,Nd=new bt(new pi(2,2),new cn({vertexShader:"void main() { gl_Position = vec4(position.xy, .99999, 1.); }",fragmentShader:"void main() { gl_FragColor = vec4(vec3(.93, .92, .89) * .62, .62); }",transparent:!0,premultipliedAlpha:!0,depthWrite:!1,depthFunc:ji,toneMapped:!1}));Nd.frustumCulled=!1;Ud.add(Nd);function o_(){let e=Jt[Xt].room,t=jt[nt];if(!e||!Tt)return Nt.render(un,gt);let n=un.environment,i=Tt.root,s=e==="through";if(s)i.visible=!1,Nt.render(un,gt),Nt.autoClear=!1,Nt.render(Ud,gt),Nt.clearDepth(),t.root.visible=!1,i.visible=!0,Tt.front(0.6);if(un.environment=Tt.light,Nt.render(un,gt),un.environment=n,s)Tt.front(0),Nt.autoClear=!0,t.root.visible=!0}var Fd=(e)=>!Jt[e].only||Jt[e].only===nt,ii=[],Xt="celek",Yt=null,Xs=-1,ds=!1,ha=!0,fa=()=>{let{mriz:e,sklo:t}=jt[nt]?.turn||{};if(e)e.visible=!ds;if(t)t.visible=ha;kt=!0},Od=(e)=>e.width<800?0:Math.min(Be("#nahore").getBoundingClientRect().right-e.left,0.45*e.width);function pa(e,t){let{view:n,tall:i}=Jt[e],s=Be("#scena").getBoundingClientRect(),r=Math.tan(gt.fov/2*Ut),o=(s.width-Od(s))/s.height,a=s.width<800,l=a?0.25:0,[h,[c,d],u]=n||gd[e];if(i&&c/o>1.1*d/(1-l))[h,[c,d]]=i;let m=new D(...h),y=new D(...u).normalize();if(e==="malby")m.x=vd[Xs<0?0:1],y.x*=-Xs;let _=Math.max(d/(1-l),c/o)/(2*r)*1.05;m.y+=_*r*l;let p=m.clone().addScaledVector(y,_),f=t||matchMedia("(prefers-reduced-motion: reduce)").matches;if(Yt=f?null:{a:gt.position.clone(),b:p,ta:ft.target.clone(),tb:m,u:0},f)gt.position.copy(p),ft.target.copy(m),ft.update();kt=!0}var Hn=(e,t)=>e[t+nt]||e[t];function Ll(){let e=Jt[Xt],t=ii.indexOf(Xt),n=Be("#zast-akce"),i=Hn(e,"act");Be("#zast-poradi").textContent=Wt("nth",t+1,ii.length),Be("#zast-nazev").textContent=Vt(Hn(e,"h")),Be("#zast-text").textContent=Vt(Hn(e,"t"));let s=Hn(e,"more");if(s){let a=document.createElement("a");a.className="vic",a.href=s.to[ca[yt]],a.textContent=Vt(s.t),Be("#zast-text").append(" ",a)}if(n.hidden=!i,i)n.textContent=Wt(ds?i+"Back":i);for(let a of bn("#zastavky button"))a.setAttribute("aria-pressed",a.dataset.view===Xt),a.textContent=Vt(Hn(Jt[a.dataset.view],"b"));Be("#stav").textContent=e.note?Vt(e.note):Wt("note"),Be("#predchozi").disabled=!t,Be("#dalsi").disabled=t===ii.length-1;let r=Be(`#zastavky [data-view=${Xt}]`),o=Be("#zastavky");o.scrollTo({left:r.offsetLeft-(o.clientWidth-r.offsetWidth)/2})}var ma=(e,t)=>{let n=Jt[e].room==="alone"!==(Jt[Xt].room==="alone");if(Vn.hide(),Xt=e,Xs=-1,ds)ds=!1,fa();zl(),pa(e,t||n),Ll()},Ul=(e)=>ma(ii[Pd(ii.indexOf(Xt)+e,0,ii.length-1)]);function Bd(){ii=Object.keys(Jt).filter(Fd),Be("#zastavky").replaceChildren(...ii.map((e)=>{let t=document.createElement("button");return t.dataset.view=e,t.onclick=()=>ma(e),t}))}Be("#predchozi").onclick=()=>Ul(-1);Be("#dalsi").onclick=()=>Ul(1);var{go:Nl,play:Fl,speeds:Ol}=wi,Gs=(e)=>()=>{Ol(e),Fl(!0)},wd=(e)=>{Nl(e),Ol(1),Fl(!0)},l_={aHour:Gs(60),aDay:Gs(1440),aWheels:Gs(8640),aMoon:Gs(86400),aPlanets:Gs(2592000),aStrike:()=>wd((Math.floor(Gn*24+0.0011111111111111111)+1)/24-0.00003472222222222222),aMidnight:()=>wd(Math.floor(Gn+0.000046296296296296294)+1-0.00003472222222222222),aMonth:()=>Nl(Gn+30),aWall:()=>{Xs=-Xs,pa("malby")},aGrille:()=>{ds=!ds,Vn.hide(),fa(),Ll()}};Be("#zast-akce").onclick=()=>l_[Hn(Jt[Xt],"act")]?.();if(!Mi.aGlass)Be("#pohled").remove();else Be("#sklo").onclick=(e)=>{ha=!ha,fa(),e.target.textContent=Wt(e.target.dataset.t=ha?"aGlass":"aGlassBack")};if(!Qe?.colours)Be("#podle").remove();else bn("#barvy button").forEach((e,t)=>e.onclick=()=>{js=!!t,Tt?.colours(js),kt=!0,qs()});var Td=0,Dl=([,,e])=>!e||e===nt;function ga(e){let t=performance.now();if(!e&&t-Td<120)return;Td=t;let n=ni.s,i=na(Gn),s=Math.floor(n.t*3600+0.001),r=(c)=>String(c).padStart(2,"0"),o=(c,d)=>{let u=Be(c);if(u.textContent!==d)u.textContent=d},a=(c)=>i.toLocaleDateString(Il[yt],{...c,timeZone:"UTC"}),l=`${Math.floor(s/3600)}:${r(Math.floor(s/60)%60)}`,h={now:ni,s:n,state:nt,lang:yt,say:Vt,nr:e_,day:a,hm:l};for(let[c,d]of[[Tl,"h"],[El,"r"]])c.filter(Dl).forEach(([,u],m)=>o(`#${d}-${m}`,u(h)))}var Ed=(e,t)=>{let n=document.createElement("dt"),i=document.createElement("dd");return n.textContent=Wt(e),i.id=t,[n,i]};for(let e of Vs){let t=document.createElement("button");t.dataset.state=t.textContent=e,t.onclick=()=>e!==nt&&ua(e),Be("#stavy").append(t)}Be("#stavy").hidden=Vs.length<2;function qs(){document.documentElement.lang=yt,document.title=Wt("name")+" – "+Wt("over"),Be("#jmeno").textContent=Wt("name"),Be("#zverejneni").textContent=Ws($v[nt][yt])+(Qe?" "+Vt(Hn(Qe,"about")):"");for(let n of bn("[data-t]"))n.textContent=Wt(n.dataset.t);if(Qe&&Hn(Qe,"stands"))Be("[data-t=moves2]").textContent+=" "+Vt(Hn(Qe,"stands"));for(let n of bn("[data-l]"))n.setAttribute("aria-label",Wt(n.dataset.l));if(Qe?.credits)Be("[data-t=author]").textContent+=" "+Vt(Qe.credits);if(Qe?.colours){let n=Qe.colours,i=Be("#legenda");Be("#barvy-nadpis").textContent=Vt(n.h),bn("#barvy button").forEach((s,r)=>{s.textContent=Vt(n.b[r]),s.setAttribute("aria-pressed",!!r===js)}),i.hidden=!js,i.replaceChildren(...n.list.map(([s,r])=>{let o=document.createElement("li"),a=document.createElement("i");return a.style.background=s,o.append(a,Vt(r)),o}))}Be("#zpet").href="../"+(yt==="cs"?"":yt+"/")+"#v"+nt;for(let n of bn("#jazyk button"))n.setAttribute("aria-pressed",n.lang===yt);for(let n of bn("#stavy button"))n.setAttribute("aria-pressed",n.dataset.state===nt);Be("#hud").replaceChildren(...Tl.filter(Dl).map(([n],i)=>{let s=document.createElement("div");return s.append(...Ed(n,"h-"+i)),s})),Be("#cisla").replaceChildren(...El.filter(Dl).flatMap(([n],i)=>Ed(n,"r-"+i)));let e=Be("#pozdeji"),t=e.querySelector("img");if(e.hidden=nt!==fd,!e.hidden){if(t.alt=Wt("later"),e.querySelector("figcaption").textContent=Ws(Qv[yt]),!t.src)t.src=t.dataset.src}wi.words(),Ll(),ga(!0)}var Zs=Be("#panel-btn"),Ad=bn("[data-tab]");Zs.onclick=()=>{let e=document.body.classList.toggle("bez-panelu");Zs.setAttribute("aria-expanded",!e)};Be("#lab-zavrit").onclick=()=>{Zs.click(),Zs.focus()};Ad.forEach((e)=>e.onclick=()=>{for(let t of Ad)t.setAttribute("aria-selected",t===e);for(let t of bn("[data-panel]"))t.hidden=t.dataset.panel!==e.dataset.tab});Be("#vzhled").onclick=()=>{let e=document.documentElement.dataset.vzhled==="tmavy"?"svetly":"tmavy";document.documentElement.dataset.vzhled=e;try{localStorage.vzhled=e}catch{}};Be("#cela").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();Be("#napoveda-btn").onclick=()=>Be("#napoveda").showModal();var Hd=()=>{let e=location.hash.slice(1);try{if(!Il[e])e=localStorage.jazyk}catch{}return Il[e]?e:"cs"};bn("#jazyk button").forEach((e)=>e.onclick=()=>{Vn.hide(),yt=e.lang,qs(),history.replaceState(null,"",yt==="cs"?location.pathname+location.search:"#"+yt);try{localStorage.jazyk=yt}catch{}});addEventListener("hashchange",()=>{Vn.hide(),yt=Hd(),qs()});var Bl=!0;function Gd(){let e=Be("#scena").getBoundingClientRect();if(!e.width||!e.height)return;Nt.setSize(e.width,e.height),gt.aspect=e.width/e.height;let t=Od(e);if(t)gt.setViewOffset(e.width,e.height,-t/2,0,e.width,e.height);else gt.clearViewOffset();if(gt.updateProjectionMatrix(),Bl)pa(Xt,!0);kt=!0}if(innerWidth<1100)Zs.click();yt=Hd();Bd();qs();new ResizeObserver(Gd).observe(Be("#scena"));Gd();ft.addEventListener("start",()=>{Bl=!1,Yt=null});ua(nt);var Rd=performance.now(),h_=new An(new D(-14,0.3,-1),new D(24,26,4)),c_=Qe&&new An(...Qe.side.box.map((e)=>new D(...e))),Cd=new D;Nt.setAnimationLoop((e)=>{let t=Math.min(1,(e-Rd)/1000),n=Jt[Xt].room==="alone",i=n?c_:h_,s=n?Qe.side.ground:0.25;if(Rd=e,wi.tick(t),Yt){Bl=!1,Vn.hide(),Yt.u=Math.min(1,Yt.u+t/0.7);let r=Yt.u*Yt.u*(3-2*Yt.u);if(gt.position.lerpVectors(Yt.a,Yt.b,r),ft.target.lerpVectors(Yt.ta,Yt.tb,r),Yt.u===1)Yt=null;kt=!0}else if(!i.containsPoint(ft.target))Cd.copy(ft.target),i.clampPoint(ft.target,ft.target),gt.position.add(ft.target).sub(Cd),kt=!0;if(ft.update())kt=!0;if(gt.position.y<s)gt.position.y=s,kt=!0;{let r=Pd(gt.position.distanceTo(ft.target)*0.05,0.03,1);if(Math.abs(r-gt.near)>0.1*gt.near)gt.near=r,gt.updateProjectionMatrix(),kt=!0}if(kt&&(n?Tt:jt[nt]))o_(),kt=!1;if(wi.run)ga()});window.__lic={time:wi,help:Vn,M:jt,get room(){return Tt},ren:Nt,cam:gt,orb:ft,sc:un,view:ma,look:pa,go:Nl,play:Fl,speeds:Ol,change:ua,angles:cs,get D(){return Gn},get state(){return nt},get now(){return ni},draw:()=>{kt=!0}};
