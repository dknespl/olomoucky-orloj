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
var Ch="180",$n={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Qn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ph=0,Ja=1,Dh=2;var $a=1,zh=2,Rn=3,ei=0,an=1,It=2,ti=0,As=1,Qa=2,eo=3,to=4,Ar=5,Ki=100,Ih=101,Lh=102,Uh=103,Nh=104,Fh=200,kr=201,Oh=202,Bh=203,Hh=204,Rr=205,Gh=206,Wh=207,Vh=208,jh=209,Xh=210,Zh=211,Kh=212,qh=213,Yh=214,Cr=0,Pr=1,Dr=2,ks=3,zr=4,Ir=5,qi=6,Lr=7,Jh=0,$h=1,Qh=2,Mn=0,ec=1,tc=2,nc=3,ic=4,sc=5,rc=6,ac=7;var Yi=301,pi=302,Ji=303,Ur=304,Rs=306,$i=1000,oc=1001,lc=1002,Qi=1003,hc=1004;var Cs=1005;var Cn=1006,Nr=1007;var es=1008;var ni=1009,cc=1010,dc=1011,Ps=1012,no=1013,ts=1014,Pn=1015,Ds=1016,io=1017,so=1018,ns=1020,uc=35902,fc=35899,pc=1021,mc=1022,on=1023,Fr=1026,zs=1027,gc=1028,ro=1029,vc=1030,ao=1031;var oo=1033,Or=33776,Br=33777,Hr=33778,Gr=33779,lo=35840,ho=35841,co=35842,uo=35843,fo=36196,po=37492,mo=37496,go=37808,vo=37809,_o=37810,yo=37811,bo=37812,xo=37813,wo=37814,Mo=37815,So=37816,To=37817,Eo=37818,Ao=37819,ko=37820,Ro=37821,Co=36492,Po=36494,Do=36495,zo=36283,Io=36284,Lo=36285,Uo=36286;var _c=3201;var yc=0,bc=1,mi="",Is="srgb",Ls="srgb-linear",No="linear",ft="srgb";var xc=512,wc=513,Mc=514,Fo=515,Sc=516,Tc=517,Ec=518,Ac=519;var Oo="300 es",Bo=2000;class Hn{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ch=1234567,Ts=Math.PI/180,ji=180/Math.PI;function is(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dt[e&255]+Dt[e>>8&255]+Dt[e>>16&255]+Dt[e>>24&255]+"-"+Dt[t&255]+Dt[t>>8&255]+"-"+Dt[t>>16&15|64]+Dt[t>>24&255]+"-"+Dt[n&63|128]+Dt[n>>8&255]+"-"+Dt[n>>16&255]+Dt[n>>24&255]+Dt[i&255]+Dt[i>>8&255]+Dt[i>>16&255]+Dt[i>>24&255]).toLowerCase()}function Ke(e,t,n){return Math.max(t,Math.min(n,e))}function Ho(e,t){return(e%t+t)%t}function Eu(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function Au(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function Es(e,t,n){return(1-n)*e+n*t}function ku(e,t,n,i){return Es(e,t,1-Math.exp(-n*i))}function Ru(e,t=1){return t-Math.abs(Ho(e,t*2)-t)}function Cu(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function Pu(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function Du(e,t){return e+Math.floor(Math.random()*(t-e+1))}function zu(e,t){return e+Math.random()*(t-e)}function Iu(e){return e*(0.5-Math.random())}function Lu(e){if(e!==void 0)ch=e;let t=ch+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Uu(e){return e*Ts}function Nu(e){return e*ji}function Fu(e){return(e&e-1)===0&&e!==0}function Ou(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function Bu(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Hu(e,t,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),l=a(n/2),h=r((t+i)/2),c=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),m=r((i-t)/2),v=a((i-t)/2);switch(s){case"XYX":e.set(o*c,l*d,l*u,o*h);break;case"YZY":e.set(l*u,o*c,l*d,o*h);break;case"ZXZ":e.set(l*d,l*u,o*c,o*h);break;case"XZX":e.set(o*c,l*v,l*m,o*h);break;case"YXY":e.set(l*m,o*c,l*v,o*h);break;case"ZYZ":e.set(l*v,l*m,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wi(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error("Invalid component type.")}}function Ht(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error("Invalid component type.")}}var Go={DEG2RAD:Ts,RAD2DEG:ji,generateUUID:is,clamp:Ke,euclideanModulo:Ho,mapLinear:Eu,inverseLerp:Au,lerp:Es,damp:ku,pingpong:Ru,smoothstep:Cu,smootherstep:Pu,randInt:Du,randFloat:zu,randFloatSpread:Iu,seededRandom:Lu,degToRad:Uu,radToDeg:Nu,isPowerOfTwo:Fu,ceilPowerOfTwo:Ou,floorPowerOfTwo:Bu,setQuaternionFromProperEuler:Hu,normalize:Ht,denormalize:Wi};class Ge{constructor(e=0,t=0){Ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Sn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],h=n[i+2],c=n[i+3],d=s[r+0],u=s[r+1],m=s[r+2],v=s[r+3];if(a===0){e[t+0]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c;return}if(a===1){e[t+0]=d,e[t+1]=u,e[t+2]=m,e[t+3]=v;return}if(c!==v||o!==d||l!==u||h!==m){let y=1-a,f=o*d+l*u+h*m+c*v,p=f>=0?1:-1,A=1-f*f;if(A>Number.EPSILON){let S=Math.sqrt(A),P=Math.atan2(S,f*p);y=Math.sin(y*P)/S,a=Math.sin(a*P)/S}let w=a*p;if(o=o*y+d*w,l=l*y+u*w,h=h*y+m*w,c=c*y+v*w,y===1-a){let S=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=S,l*=S,h*=S,c*=S}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],h=n[i+3],c=s[r],d=s[r+1],u=s[r+2],m=s[r+3];return e[t]=a*m+h*c+o*u-l*d,e[t+1]=o*m+h*d+l*c-a*u,e[t+2]=l*m+h*u+a*d-o*c,e[t+3]=h*m-a*c-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),h=a(i/2),c=a(s/2),d=o(n/2),u=o(i/2),m=o(s/2);switch(r){case"XYZ":this._x=d*h*c+l*u*m,this._y=l*u*c-d*h*m,this._z=l*h*m+d*u*c,this._w=l*h*c-d*u*m;break;case"YXZ":this._x=d*h*c+l*u*m,this._y=l*u*c-d*h*m,this._z=l*h*m-d*u*c,this._w=l*h*c+d*u*m;break;case"ZXY":this._x=d*h*c-l*u*m,this._y=l*u*c+d*h*m,this._z=l*h*m+d*u*c,this._w=l*h*c-d*u*m;break;case"ZYX":this._x=d*h*c-l*u*m,this._y=l*u*c+d*h*m,this._z=l*h*m-d*u*c,this._w=l*h*c+d*u*m;break;case"YZX":this._x=d*h*c+l*u*m,this._y=l*u*c+d*h*m,this._z=l*h*m-d*u*c,this._w=l*h*c-d*u*m;break;case"XZY":this._x=d*h*c-l*u*m,this._y=l*u*c-d*h*m,this._z=l*h*m+d*u*c,this._w=l*h*c+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],c=t[10],d=n+a+c;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(h-o)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>a&&n>c){let u=2*Math.sqrt(1+n-a-c);this._w=(h-o)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(a>c){let u=2*Math.sqrt(1+a-n-c);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(o+h)/u}else{let u=2*Math.sqrt(1+c-n-a);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(o+h)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:h}=t;return this._x=n*h+r*a+i*l-s*o,this._y=i*h+r*o+s*a-n*l,this._z=s*h+r*l+n*o-i*a,this._w=r*h-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,r=this._w,a=r*e._w+n*e._x+i*e._y+s*e._z;if(a<0)this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a;else this.copy(e);if(a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let o=1-a*a;if(o<=Number.EPSILON){let u=1-t;return this._w=u*r+t*this._w,this._x=u*n+t*this._x,this._y=u*i+t*this._y,this._z=u*s+t*this._z,this.normalize(),this}let l=Math.sqrt(o),h=Math.atan2(l,a),c=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=r*c+this._w*d,this._x=n*c+this._x*d,this._y=i*c+this._y*d,this._z=s*c+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),h=2*(a*t-s*i),c=2*(s*n-r*t);return this.x=t+o*l+r*c-a*h,this.y=n+o*h+a*l-s*c,this.z=i+o*c+s*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ra.copy(this).projectOnVector(e),this.sub(Ra)}reflect(e){return this.sub(Ra.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Ra=new D,dh=new Sn;class We{constructor(e,t,n,i,s,r,a,o,l){if(We.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=o,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],h=n[4],c=n[7],d=n[2],u=n[5],m=n[8],v=i[0],y=i[3],f=i[6],p=i[1],A=i[4],w=i[7],S=i[2],P=i[5],k=i[8];return s[0]=r*v+a*p+o*S,s[3]=r*y+a*A+o*P,s[6]=r*f+a*w+o*k,s[1]=l*v+h*p+c*S,s[4]=l*y+h*A+c*P,s[7]=l*f+h*w+c*k,s[2]=d*v+u*p+m*S,s[5]=d*y+u*A+m*P,s[8]=d*f+u*w+m*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],h=e[8];return t*r*h-t*a*l-n*s*h+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],h=e[8],c=h*r-a*l,d=a*o-h*s,u=l*s-r*o,m=t*c+n*d+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=c*v,e[1]=(i*l-h*n)*v,e[2]=(a*n-i*r)*v,e[3]=d*v,e[4]=(h*t-i*o)*v,e[5]=(i*s-a*t)*v,e[6]=u*v,e[7]=(n*o-l*t)*v,e[8]=(r*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ca.makeScale(e,t)),this}rotate(e){return this.premultiply(Ca.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ca.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Ca=new We;function Wo(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Xi(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function kc(){let e=Xi("canvas");return e.style.display="block",e}var uh={};function Zi(e){if(e in uh)return;uh[e]=!0,console.warn(e)}function Rc(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var fh=new We().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),ph=new We().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Gu(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=On(s.r),s.g=On(s.g),s.b=On(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Zi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Zi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,r)}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:fh,fromXYZ:ph,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:fh,fromXYZ:ph,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var $e=Gu();function On(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Vi(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Ci;class Vo{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Ci===void 0)Ci=Xi("canvas");Ci.width=e.width,Ci.height=e.height;let i=Ci.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Ci}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xi("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=On(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(On(t[n]/255)*255);else t[n]=On(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Wu=0;class Us{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=is(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(t instanceof VideoFrame)e.set(t.displayHeight,t.displayWidth,0);else if(t!==null)e.set(t.width,t.height,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Pa(i[r].image));else s.push(Pa(i[r]))}else s=Pa(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Pa(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return Vo.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var Vu=0,Da=new D;class Ct extends Hn{constructor(e=Ct.DEFAULT_IMAGE,t=Ct.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Ct.DEFAULT_ANISOTROPY,h=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=is(),this.name="",this.source=new Us(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(Da).x}get height(){return this.source.getSize(Da).y}get depth(){return this.source.getSize(Da).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=300;Ct.DEFAULT_ANISOTROPY=1;class bt{constructor(e=0,t=0,n=0,i=1){bt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);if(t<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/t,this.y=e.y/t,this.z=e.z/t;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],h=o[4],c=o[8],d=o[1],u=o[5],m=o[9],v=o[2],y=o[6],f=o[10];if(Math.abs(h-d)<0.01&&Math.abs(c-v)<0.01&&Math.abs(m-y)<0.01){if(Math.abs(h+d)<0.1&&Math.abs(c+v)<0.1&&Math.abs(m+y)<0.1&&Math.abs(l+u+f-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(l+1)/2,w=(u+1)/2,S=(f+1)/2,P=(h+d)/4,k=(c+v)/4,C=(m+y)/4;if(A>w&&A>S)if(A<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(A),i=P/n,s=k/n;else if(w>S)if(w<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(w),n=P/i,s=C/i;else if(S<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(S),n=k/s,i=C/s;return this.set(n,i,s,t),this}let p=Math.sqrt((y-m)*(y-m)+(c-v)*(c-v)+(d-h)*(d-h));if(Math.abs(p)<0.001)p=1;return this.x=(y-m)/p,this.y=(c-v)/p,this.z=(d-h)/p,this.w=Math.acos((l+u+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jo extends Hn{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new Ct(i);this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(e!==null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Us(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null)this.depthTexture=e.depthTexture.clone();return this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gn extends jo{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class Wr extends Ct{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ns extends Ct{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Dn{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_n.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,_n);else _n.fromBufferAttribute(s,r);_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();lr.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();lr.copy(n.boundingBox)}lr.applyMatrix4(e.matrixWorld),this.union(lr)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xs),hr.subVectors(this.max,xs),Pi.subVectors(e.a,xs),Di.subVectors(e.b,xs),zi.subVectors(e.c,xs),Xn.subVectors(Di,Pi),Zn.subVectors(zi,Di),ci.subVectors(Pi,zi);let t=[0,-Xn.z,Xn.y,0,-Zn.z,Zn.y,0,-ci.z,ci.y,Xn.z,0,-Xn.x,Zn.z,0,-Zn.x,ci.z,0,-ci.x,-Xn.y,Xn.x,0,-Zn.y,Zn.x,0,-ci.y,ci.x,0];if(!za(t,Pi,Di,zi,hr))return!1;if(t=[1,0,0,0,1,0,0,0,1],!za(t,Pi,Di,zi,hr))return!1;return cr.crossVectors(Xn,Zn),t=[cr.x,cr.y,cr.z],za(t,Pi,Di,zi,hr)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(_n).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(In),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var In=[new D,new D,new D,new D,new D,new D,new D,new D],_n=new D,lr=new Dn,Pi=new D,Di=new D,zi=new D,Xn=new D,Zn=new D,ci=new D,xs=new D,hr=new D,cr=new D,di=new D;function za(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){di.fromArray(e,r);let o=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),l=t.dot(di),h=n.dot(di),c=i.dot(di);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var ju=new Dn,ws=new D,Ia=new D;class Fs{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else ju.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ws.subVectors(e,this.center);let t=ws.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(ws,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Ia.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ws.copy(e.center).add(Ia)),this.expandByPoint(ws.copy(e.center).sub(Ia));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Ln=new D,La=new D,dr=new D,Kn=new D,Ua=new D,ur=new D,Na=new D;class ss{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ln)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ln.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Ln.copy(this.origin).addScaledVector(this.direction,t),Ln.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){La.copy(e).add(t).multiplyScalar(0.5),dr.copy(t).sub(e).normalize(),Kn.copy(this.origin).sub(La);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(dr),a=Kn.dot(this.direction),o=-Kn.dot(dr),l=Kn.lengthSq(),h=Math.abs(1-r*r),c,d,u,m;if(h>0)if(c=r*o-a,d=r*a-o,m=s*h,c>=0)if(d>=-m)if(d<=m){let v=1/h;c*=v,d*=v,u=c*(c+r*d+2*a)+d*(r*c+d+2*o)+l}else d=s,c=Math.max(0,-(r*d+a)),u=-c*c+d*(d+2*o)+l;else d=-s,c=Math.max(0,-(r*d+a)),u=-c*c+d*(d+2*o)+l;else if(d<=-m)c=Math.max(0,-(-r*s+a)),d=c>0?-s:Math.min(Math.max(-s,-o),s),u=-c*c+d*(d+2*o)+l;else if(d<=m)c=0,d=Math.min(Math.max(-s,-o),s),u=d*(d+2*o)+l;else c=Math.max(0,-(r*s+a)),d=c>0?s:Math.min(Math.max(-s,-o),s),u=-c*c+d*(d+2*o)+l;else d=r>0?-s:s,c=Math.max(0,-(r*d+a)),u=-c*c+d*(d+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,c);if(i)i.copy(La).addScaledVector(dr,d);return u}intersectSphere(e,t){Ln.subVectors(e.center,this.origin);let n=Ln.dot(this.direction),i=Ln.dot(Ln)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,d=this.origin;if(l>=0)n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l;else n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l;if(h>=0)s=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h;else s=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(c>=0)a=(e.min.z-d.z)*c,o=(e.max.z-d.z)*c;else a=(e.max.z-d.z)*c,o=(e.min.z-d.z)*c;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ln)!==null}intersectTriangle(e,t,n,i,s){Ua.subVectors(t,e),ur.subVectors(n,e),Na.crossVectors(Ua,ur);let r=this.direction.dot(Na),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Kn.subVectors(this.origin,e);let o=a*this.direction.dot(ur.crossVectors(Kn,ur));if(o<0)return null;let l=a*this.direction.dot(Ua.cross(Kn));if(l<0)return null;if(o+l>r)return null;let h=-a*Kn.dot(Na);if(h<0)return null;return this.at(h/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ot{constructor(e,t,n,i,s,r,a,o,l,h,c,d,u,m,v,y){if(ot.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,h,c,d,u,m,v,y)}set(e,t,n,i,s,r,a,o,l,h,c,d,u,m,v,y){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=s,f[5]=r,f[9]=a,f[13]=o,f[2]=l,f[6]=h,f[10]=c,f[14]=d,f[3]=u,f[7]=m,f[11]=v,f[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ot().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ii.setFromMatrixColumn(e,0).length(),s=1/Ii.setFromMatrixColumn(e,1).length(),r=1/Ii.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),h=Math.cos(s),c=Math.sin(s);if(e.order==="XYZ"){let d=r*h,u=r*c,m=a*h,v=a*c;t[0]=o*h,t[4]=-o*c,t[8]=l,t[1]=u+m*l,t[5]=d-v*l,t[9]=-a*o,t[2]=v-d*l,t[6]=m+u*l,t[10]=r*o}else if(e.order==="YXZ"){let d=o*h,u=o*c,m=l*h,v=l*c;t[0]=d+v*a,t[4]=m*a-u,t[8]=r*l,t[1]=r*c,t[5]=r*h,t[9]=-a,t[2]=u*a-m,t[6]=v+d*a,t[10]=r*o}else if(e.order==="ZXY"){let d=o*h,u=o*c,m=l*h,v=l*c;t[0]=d-v*a,t[4]=-r*c,t[8]=m+u*a,t[1]=u+m*a,t[5]=r*h,t[9]=v-d*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let d=r*h,u=r*c,m=a*h,v=a*c;t[0]=o*h,t[4]=m*l-u,t[8]=d*l+v,t[1]=o*c,t[5]=v*l+d,t[9]=u*l-m,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let d=r*o,u=r*l,m=a*o,v=a*l;t[0]=o*h,t[4]=v-d*c,t[8]=m*c+u,t[1]=c,t[5]=r*h,t[9]=-a*h,t[2]=-l*h,t[6]=u*c+m,t[10]=d-v*c}else if(e.order==="XZY"){let d=r*o,u=r*l,m=a*o,v=a*l;t[0]=o*h,t[4]=-c,t[8]=l*h,t[1]=d*c+v,t[5]=r*h,t[9]=u*c-m,t[2]=m*c-u,t[6]=a*h,t[10]=v*c+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xu,e,Zu)}lookAt(e,t,n){let i=this.elements;if(sn.subVectors(e,t),sn.lengthSq()===0)sn.z=1;if(sn.normalize(),qn.crossVectors(n,sn),qn.lengthSq()===0){if(Math.abs(n.z)===1)sn.x+=0.0001;else sn.z+=0.0001;sn.normalize(),qn.crossVectors(n,sn)}return qn.normalize(),fr.crossVectors(sn,qn),i[0]=qn.x,i[4]=fr.x,i[8]=sn.x,i[1]=qn.y,i[5]=fr.y,i[9]=sn.y,i[2]=qn.z,i[6]=fr.z,i[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],h=n[1],c=n[5],d=n[9],u=n[13],m=n[2],v=n[6],y=n[10],f=n[14],p=n[3],A=n[7],w=n[11],S=n[15],P=i[0],k=i[4],C=i[8],I=i[12],b=i[1],_=i[5],E=i[9],L=i[13],W=i[2],B=i[6],X=i[10],V=i[14],Q=i[3],G=i[7],z=i[11],J=i[15];return s[0]=r*P+a*b+o*W+l*Q,s[4]=r*k+a*_+o*B+l*G,s[8]=r*C+a*E+o*X+l*z,s[12]=r*I+a*L+o*V+l*J,s[1]=h*P+c*b+d*W+u*Q,s[5]=h*k+c*_+d*B+u*G,s[9]=h*C+c*E+d*X+u*z,s[13]=h*I+c*L+d*V+u*J,s[2]=m*P+v*b+y*W+f*Q,s[6]=m*k+v*_+y*B+f*G,s[10]=m*C+v*E+y*X+f*z,s[14]=m*I+v*L+y*V+f*J,s[3]=p*P+A*b+w*W+S*Q,s[7]=p*k+A*_+w*B+S*G,s[11]=p*C+A*E+w*X+S*z,s[15]=p*I+A*L+w*V+S*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],h=e[2],c=e[6],d=e[10],u=e[14],m=e[3],v=e[7],y=e[11],f=e[15];return m*(+s*o*c-i*l*c-s*a*d+n*l*d+i*a*u-n*o*u)+v*(+t*o*u-t*l*d+s*r*d-i*r*u+i*l*h-s*o*h)+y*(+t*l*c-t*a*u-s*r*c+n*r*u+s*a*h-n*l*h)+f*(-i*a*h-t*o*c+t*a*d+i*r*c-n*r*d+n*o*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],h=e[8],c=e[9],d=e[10],u=e[11],m=e[12],v=e[13],y=e[14],f=e[15],p=c*y*l-v*d*l+v*o*u-a*y*u-c*o*f+a*d*f,A=m*d*l-h*y*l-m*o*u+r*y*u+h*o*f-r*d*f,w=h*v*l-m*c*l+m*a*u-r*v*u-h*a*f+r*c*f,S=m*c*o-h*v*o-m*a*d+r*v*d+h*a*y-r*c*y,P=t*p+n*A+i*w+s*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/P;return e[0]=p*k,e[1]=(v*d*s-c*y*s-v*i*u+n*y*u+c*i*f-n*d*f)*k,e[2]=(a*y*s-v*o*s+v*i*l-n*y*l-a*i*f+n*o*f)*k,e[3]=(c*o*s-a*d*s-c*i*l+n*d*l+a*i*u-n*o*u)*k,e[4]=A*k,e[5]=(h*y*s-m*d*s+m*i*u-t*y*u-h*i*f+t*d*f)*k,e[6]=(m*o*s-r*y*s-m*i*l+t*y*l+r*i*f-t*o*f)*k,e[7]=(r*d*s-h*o*s+h*i*l-t*d*l-r*i*u+t*o*u)*k,e[8]=w*k,e[9]=(m*c*s-h*v*s-m*n*u+t*v*u+h*n*f-t*c*f)*k,e[10]=(r*v*s-m*a*s+m*n*l-t*v*l-r*n*f+t*a*f)*k,e[11]=(h*a*s-r*c*s-h*n*l+t*c*l+r*n*u-t*a*u)*k,e[12]=S*k,e[13]=(h*v*i-m*c*i+m*n*d-t*v*d-h*n*y+t*c*y)*k,e[14]=(m*a*i-r*v*i-m*n*o+t*v*o+r*n*y-t*a*y)*k,e[15]=(r*c*i-h*a*i+h*n*o-t*c*o-r*n*d+t*a*d)*k,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,h=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,h*a+n,h*o-i*r,0,l*o-i*a,h*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,h=r+r,c=a+a,d=s*l,u=s*h,m=s*c,v=r*h,y=r*c,f=a*c,p=o*l,A=o*h,w=o*c,{x:S,y:P,z:k}=n;return i[0]=(1-(v+f))*S,i[1]=(u+w)*S,i[2]=(m-A)*S,i[3]=0,i[4]=(u-w)*P,i[5]=(1-(d+f))*P,i[6]=(y+p)*P,i[7]=0,i[8]=(m+A)*k,i[9]=(y-p)*k,i[10]=(1-(d+v))*k,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Ii.set(i[0],i[1],i[2]).length(),r=Ii.set(i[4],i[5],i[6]).length(),a=Ii.set(i[8],i[9],i[10]).length();if(this.determinant()<0)s=-s;e.x=i[12],e.y=i[13],e.z=i[14],yn.copy(this);let l=1/s,h=1/r,c=1/a;return yn.elements[0]*=l,yn.elements[1]*=l,yn.elements[2]*=l,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=c,yn.elements[9]*=c,yn.elements[10]*=c,t.setFromRotationMatrix(yn),n.x=s,n.y=r,n.z=a,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,h=2*s/(t-e),c=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),m,v;if(o)m=s/(r-s),v=r*s/(r-s);else if(a===2000)m=-(r+s)/(r-s),v=-2*r*s/(r-s);else if(a===2001)m=-r/(r-s),v=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,h=2/(t-e),c=2/(n-i),d=-(t+e)/(t-e),u=-(n+i)/(n-i),m,v;if(o)m=1/(r-s),v=r/(r-s);else if(a===2000)m=-2/(r-s),v=-(r+s)/(r-s);else if(a===2001)m=-1/(r-s),v=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=c,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Ii=new D,yn=new ot,Xu=new D(0,0,0),Zu=new D(1,1,1),qn=new D,fr=new D,sn=new D,mh=new ot,gh=new Sn;class wn{constructor(e=0,t=0,n=0,i=wn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],h=i[9],c=i[2],d=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<0.9999999)this._y=Math.atan2(a,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-c,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-c,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-Ke(c,-1,1)),Math.abs(c)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(Ke(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-h,l),this._y=Math.atan2(-c,s);else this._x=0,this._y=Math.atan2(a,u);break;case"XZY":if(this._z=Math.asin(-Ke(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-h,u),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return mh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gh.setFromEuler(this),this.setFromQuaternion(gh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wn.DEFAULT_ORDER="XYZ";class Os{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Ku=0,vh=new D,Li=new Sn,Un=new ot,pr=new D,Ms=new D,qu=new D,Yu=new Sn,_h=new D(1,0,0),yh=new D(0,1,0),bh=new D(0,0,1),xh={type:"added"},Ju={type:"removed"},Ui={type:"childadded",child:null},Fa={type:"childremoved",child:null};class Wt extends Hn{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Wt.DEFAULT_UP.clone();let e=new D,t=new wn,n=new Sn,i=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ot},normalMatrix:{value:new We}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=Wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.multiply(Li),this}rotateOnWorldAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.premultiply(Li),this}rotateX(e){return this.rotateOnAxis(_h,e)}rotateY(e){return this.rotateOnAxis(yh,e)}rotateZ(e){return this.rotateOnAxis(bh,e)}translateOnAxis(e,t){return vh.copy(e).applyQuaternion(this.quaternion),this.position.add(vh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_h,e)}translateY(e){return this.translateOnAxis(yh,e)}translateZ(e){return this.translateOnAxis(bh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)pr.copy(e);else pr.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Un.lookAt(Ms,pr,this.up);else Un.lookAt(pr,Ms,this.up);if(this.quaternion.setFromRotationMatrix(Un),i)Un.extractRotation(i.matrixWorld),Li.setFromRotationMatrix(Un),this.quaternion.premultiply(Li.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xh),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ju),Fa.child=e,this.dispatchEvent(Fa),Fa.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Un.multiply(e.parent.matrixWorld);return e.applyMatrix4(Un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xh),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,e,qu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,Yu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null)n.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(t===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,this.name!=="")i.name=this.name;if(this.castShadow===!0)i.castShadow=!0;if(this.receiveShadow===!0)i.receiveShadow=!0;if(this.visible===!1)i.visible=!1;if(this.frustumCulled===!1)i.frustumCulled=!1;if(this.renderOrder!==0)i.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1)i.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,h=o.length;l<h;l++){let c=o[l];s(e.shapes,c)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),h=r(e.images),c=r(e.shapes),d=r(e.skeletons),u=r(e.animations),m=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(h.length>0)n.images=h;if(c.length>0)n.shapes=c;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(m.length>0)n.nodes=m}return n.object=i,n;function r(a){let o=[];for(let l in a){let h=a[l];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}}Wt.DEFAULT_UP=new D(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=new D,Nn=new D,Oa=new D,Fn=new D,Ni=new D,Fi=new D,wh=new D,Ba=new D,Ha=new D,Ga=new D,Wa=new bt,Va=new bt,ja=new bt;class un{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),bn.subVectors(e,t),i.cross(bn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){bn.subVectors(i,t),Nn.subVectors(n,t),Oa.subVectors(e,t);let r=bn.dot(bn),a=bn.dot(Nn),o=bn.dot(Oa),l=Nn.dot(Nn),h=Nn.dot(Oa),c=r*l-a*a;if(c===0)return s.set(0,0,0),null;let d=1/c,u=(l*o-a*h)*d,m=(r*h-a*o)*d;return s.set(1-u-m,m,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Fn)===null)return!1;return Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,Fn)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Fn.x),o.addScaledVector(r,Fn.y),o.addScaledVector(a,Fn.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return Wa.setScalar(0),Va.setScalar(0),ja.setScalar(0),Wa.fromBufferAttribute(e,t),Va.fromBufferAttribute(e,n),ja.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Wa,s.x),r.addScaledVector(Va,s.y),r.addScaledVector(ja,s.z),r}static isFrontFacing(e,t,n,i){return bn.subVectors(n,t),Nn.subVectors(e,t),bn.cross(Nn).dot(i)<0?!0:!1}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),bn.cross(Nn).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return un.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return un.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return un.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return un.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return un.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;Ni.subVectors(i,n),Fi.subVectors(s,n),Ba.subVectors(e,n);let o=Ni.dot(Ba),l=Fi.dot(Ba);if(o<=0&&l<=0)return t.copy(n);Ha.subVectors(e,i);let h=Ni.dot(Ha),c=Fi.dot(Ha);if(h>=0&&c<=h)return t.copy(i);let d=o*c-h*l;if(d<=0&&o>=0&&h<=0)return r=o/(o-h),t.copy(n).addScaledVector(Ni,r);Ga.subVectors(e,s);let u=Ni.dot(Ga),m=Fi.dot(Ga);if(m>=0&&u<=m)return t.copy(s);let v=u*l-o*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Fi,a);let y=h*m-u*c;if(y<=0&&c-h>=0&&u-m>=0)return wh.subVectors(s,i),a=(c-h)/(c-h+(u-m)),t.copy(i).addScaledVector(wh,a);let f=1/(y+v+d);return r=v*f,a=d*f,t.copy(n).addScaledVector(Ni,r).addScaledVector(Fi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}var Cc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},mr={h:0,s:0,l:0};function Xa(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class qe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=$e.workingColorSpace){if(e=Ho(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Xa(r,s,e+0.3333333333333333),this.g=Xa(r,s,e),this.b=Xa(r,s,e-0.3333333333333333)}return $e.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Cc[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else console.warn("THREE.Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=On(e.r),this.g=On(e.g),this.b=On(e.b),this}copyLinearToSRGB(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return $e.workingToColorSpace(zt.copy(this),e),Math.round(Ke(zt.r*255,0,255))*65536+Math.round(Ke(zt.g*255,0,255))*256+Math.round(Ke(zt.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(zt.copy(this),t);let{r:n,g:i,b:s}=zt,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,h=(a+r)/2;if(a===r)o=0,l=0;else{let c=r-a;switch(l=h<=0.5?c/(r+a):c/(2-r-a),r){case n:o=(i-s)/c+(i<s?6:0);break;case i:o=(s-n)/c+2;break;case s:o=(n-i)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e="srgb"){$e.workingToColorSpace(zt.copy(this),e);let{r:t,g:n,b:i}=zt;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL(mr);let n=Es(Yn.h,mr.h,t),i=Es(Yn.s,mr.s,t),s=Es(Yn.l,mr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var zt=new qe;qe.NAMES=Cc;var $u=0;class gi extends Hn{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=is(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!=="")n.name=this.name;if(this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)n.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.shadowSide!==null)n.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)n.blending=this.blending;if(this.side!==0)n.side=this.side;if(this.vertexColors===!0)n.vertexColors=!0;if(this.opacity<1)n.opacity=this.opacity;if(this.transparent===!0)n.transparent=!0;if(this.blendSrc!==204)n.blendSrc=this.blendSrc;if(this.blendDst!==205)n.blendDst=this.blendDst;if(this.blendEquation!==100)n.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)n.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)n.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)n.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)n.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)n.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)n.depthFunc=this.depthFunc;if(this.depthTest===!1)n.depthTest=this.depthTest;if(this.depthWrite===!1)n.depthWrite=this.depthWrite;if(this.colorWrite===!1)n.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)n.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)n.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)n.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)n.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)n.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)n.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)n.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)n.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)n.rotation=this.rotation;if(this.polygonOffset===!0)n.polygonOffset=!0;if(this.polygonOffsetFactor!==0)n.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)n.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)n.linewidth=this.linewidth;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.dithering===!0)n.dithering=!0;if(this.alphaTest>0)n.alphaTest=this.alphaTest;if(this.alphaHash===!0)n.alphaHash=!0;if(this.alphaToCoverage===!0)n.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)n.premultipliedAlpha=!0;if(this.forceSinglePass===!0)n.forceSinglePass=!0;if(this.wireframe===!0)n.wireframe=!0;if(this.wireframeLinewidth>1)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)n.flatShading=!0;if(this.visible===!1)n.visible=!1;if(this.toneMapped===!1)n.toneMapped=!1;if(this.fog===!1)n.fog=!1;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}class rs extends gi{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var xt=new D,gr=new Ge,Qu=0;class nt{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.applyMatrix3(e),this.setXY(t,gr.x,gr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=Wi(n,this.array);return n}setComponent(e,t,n){if(this.normalized)n=Ht(n,this.array);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=Wi(t,this.array);return t}setX(e,t){if(this.normalized)t=Ht(t,this.array);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=Wi(t,this.array);return t}setY(e,t){if(this.normalized)t=Ht(t,this.array);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=Wi(t,this.array);return t}setZ(e,t){if(this.normalized)t=Ht(t,this.array);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=Wi(t,this.array);return t}setW(e,t){if(this.normalized)t=Ht(t,this.array);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=Ht(t,this.array),n=Ht(n,this.array);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=Ht(t,this.array),n=Ht(n,this.array),i=Ht(i,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=Ht(t,this.array),n=Ht(n,this.array),i=Ht(i,this.array),s=Ht(s,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")e.name=this.name;if(this.usage!==35044)e.usage=this.usage;return e}}class Vr extends nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class jr extends nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Bn extends nt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var ef=0,dn=new ot,Za=new Wt,Oi=new D,rn=new Dn,Ss=new Dn,At=new D;class Yt extends Hn{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((Wo(e))?jr:Vr)(e,1);else this.index=e;return this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new We().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,n){return dn.makeTranslation(e,t,n),this.applyMatrix4(dn),this}scale(e,t,n){return dn.makeScale(e,t,n),this.applyMatrix4(dn),this}lookAt(e){return Za.lookAt(e),Za.updateMatrix(),this.applyMatrix4(Za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Bn(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Dn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(rn.setFromBufferAttribute(s),this.morphTargetsRelative)At.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(At);else this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Fs;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(rn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(Ss.setFromBufferAttribute(a),this.morphTargetsRelative)At.addVectors(rn.min,Ss.min),rn.expandByPoint(At),At.addVectors(rn.max,Ss.max),rn.expandByPoint(At);else rn.expandByPoint(Ss.min),rn.expandByPoint(Ss.max)}rn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)At.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(At));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++){if(At.fromBufferAttribute(a,l),o)Oi.fromBufferAttribute(e,l),At.add(Oi);i=Math.max(i,n.distanceToSquared(At))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new nt(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],o=[];for(let C=0;C<n.count;C++)a[C]=new D,o[C]=new D;let l=new D,h=new D,c=new D,d=new Ge,u=new Ge,m=new Ge,v=new D,y=new D;function f(C,I,b){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,I),c.fromBufferAttribute(n,b),d.fromBufferAttribute(s,C),u.fromBufferAttribute(s,I),m.fromBufferAttribute(s,b),h.sub(l),c.sub(l),u.sub(d),m.sub(d);let _=1/(u.x*m.y-m.x*u.y);if(!isFinite(_))return;v.copy(h).multiplyScalar(m.y).addScaledVector(c,-u.y).multiplyScalar(_),y.copy(c).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(_),a[C].add(v),a[I].add(v),a[b].add(v),o[C].add(y),o[I].add(y),o[b].add(y)}let p=this.groups;if(p.length===0)p=[{start:0,count:e.count}];for(let C=0,I=p.length;C<I;++C){let b=p[C],{start:_,count:E}=b;for(let L=_,W=_+E;L<W;L+=3)f(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let A=new D,w=new D,S=new D,P=new D;function k(C){S.fromBufferAttribute(i,C),P.copy(S);let I=a[C];A.copy(I),A.sub(S.multiplyScalar(S.dot(I))).normalize(),w.crossVectors(P,I);let _=w.dot(o[C])<0?-1:1;r.setXYZW(C,A.x,A.y,A.z,_)}for(let C=0,I=p.length;C<I;++C){let b=p[C],{start:_,count:E}=b;for(let L=_,W=_+E;L<W;L+=3)k(e.getX(L+0)),k(e.getX(L+1)),k(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new D,s=new D,r=new D,a=new D,o=new D,l=new D,h=new D,c=new D;if(e)for(let d=0,u=e.count;d<u;d+=3){let m=e.getX(d+0),v=e.getX(d+1),y=e.getX(d+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,y),h.subVectors(r,s),c.subVectors(i,s),h.cross(c),a.fromBufferAttribute(n,m),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,y),a.add(h),o.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,s),c.subVectors(i,s),h.cross(c),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:h,normalized:c}=a,d=new l.constructor(o.length*h),u=0,m=0;for(let v=0,y=o.length;v<y;v++){if(a.isInterleavedBufferAttribute)u=o[v]*a.data.stride+a.offset;else u=o[v]*h;for(let f=0;f<h;f++)d[m++]=l[u++]}return new nt(d,h,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Yt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let h=0,c=l.length;h<c;h++){let d=l[h],u=e(d,n);o.push(u)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!=="")e.name=this.name;if(Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],h=[];for(let c=0,d=l.length;c<d;c++){let u=l[c];h.push(u.toJSON(e.data))}if(h.length>0)i[o]=h,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],c=s[l];for(let d=0,u=c.length;d<u;d++)h.push(c[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,h=r.length;l<h;l++){let c=r[l];this.addGroup(c.start,c.count,c.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Mh=new ot,ui=new ss,vr=new Fs,Sh=new D,_r=new D,yr=new D,br=new D,Ka=new D,xr=new D,Th=new D,wr=new D;class wt extends Wt{constructor(e=new Yt,t=new rs){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){xr.set(0,0,0);for(let o=0,l=s.length;o<l;o++){let h=a[o],c=s[o];if(h===0)continue;if(Ka.fromBufferAttribute(c,e),r)xr.addScaledVector(Ka,h);else xr.addScaledVector(Ka.sub(t),h)}t.add(xr)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(vr.copy(n.boundingSphere),vr.applyMatrix4(s),ui.copy(e.ray).recast(e.near),vr.containsPoint(ui.origin)===!1){if(ui.intersectSphere(vr,Sh)===null)return;if(ui.origin.distanceToSquared(Sh)>(e.far-e.near)**2)return}if(Mh.copy(s).invert(),ui.copy(e.ray).applyMatrix4(Mh),n.boundingBox!==null){if(ui.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,ui)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,c=s.attributes.normal,{groups:d,drawRange:u}=s;if(a!==null)if(Array.isArray(r))for(let m=0,v=d.length;m<v;m++){let y=d[m],f=r[y.materialIndex],p=Math.max(y.start,u.start),A=Math.min(a.count,Math.min(y.start+y.count,u.start+u.count));for(let w=p,S=A;w<S;w+=3){let P=a.getX(w),k=a.getX(w+1),C=a.getX(w+2);if(i=Mr(this,f,e,n,l,h,c,P,k,C),i)i.faceIndex=Math.floor(w/3),i.face.materialIndex=y.materialIndex,t.push(i)}}else{let m=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let y=m,f=v;y<f;y+=3){let p=a.getX(y),A=a.getX(y+1),w=a.getX(y+2);if(i=Mr(this,r,e,n,l,h,c,p,A,w),i)i.faceIndex=Math.floor(y/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let m=0,v=d.length;m<v;m++){let y=d[m],f=r[y.materialIndex],p=Math.max(y.start,u.start),A=Math.min(o.count,Math.min(y.start+y.count,u.start+u.count));for(let w=p,S=A;w<S;w+=3){let P=w,k=w+1,C=w+2;if(i=Mr(this,f,e,n,l,h,c,P,k,C),i)i.faceIndex=Math.floor(w/3),i.face.materialIndex=y.materialIndex,t.push(i)}}else{let m=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let y=m,f=v;y<f;y+=3){let p=y,A=y+1,w=y+2;if(i=Mr(this,r,e,n,l,h,c,p,A,w),i)i.faceIndex=Math.floor(y/3),t.push(i)}}}}function tf(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;wr.copy(o),wr.applyMatrix4(e.matrixWorld);let h=n.ray.origin.distanceTo(wr);if(h<n.near||h>n.far)return null;return{distance:h,point:wr.clone(),object:e}}function Mr(e,t,n,i,s,r,a,o,l,h){e.getVertexPosition(o,_r),e.getVertexPosition(l,yr),e.getVertexPosition(h,br);let c=tf(e,t,n,i,_r,yr,br,Th);if(c){let d=new D;if(un.getBarycoord(Th,_r,yr,br,d),s)c.uv=un.getInterpolatedAttribute(s,o,l,h,d,new Ge);if(r)c.uv1=un.getInterpolatedAttribute(r,o,l,h,d,new Ge);if(a){if(c.normal=un.getInterpolatedAttribute(a,o,l,h,d,new D),c.normal.dot(i.direction)>0)c.normal.multiplyScalar(-1)}let u={a:o,b:l,c:h,normal:new D,materialIndex:0};un.getNormal(_r,yr,br,u.normal),c.face=u,c.barycoord=d}return c}class as extends Yt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],h=[],c=[],d=0,u=0;m("z","y","x",-1,-1,n,t,e,r,s,0),m("z","y","x",1,-1,n,t,-e,r,s,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new Bn(l,3)),this.setAttribute("normal",new Bn(h,3)),this.setAttribute("uv",new Bn(c,2));function m(v,y,f,p,A,w,S,P,k,C,I){let b=w/k,_=S/C,E=w/2,L=S/2,W=P/2,B=k+1,X=C+1,V=0,Q=0,G=new D;for(let z=0;z<X;z++){let J=z*_-L;for(let ie=0;ie<B;ie++){let fe=ie*b-E;G[v]=fe*p,G[y]=J*A,G[f]=W,l.push(G.x,G.y,G.z),G[v]=0,G[y]=0,G[f]=P>0?1:-1,h.push(G.x,G.y,G.z),c.push(ie/k),c.push(1-z/C),V+=1}}for(let z=0;z<C;z++)for(let J=0;J<k;J++){let ie=d+J+B*z,fe=d+J+B*(z+1),_e=d+(J+1)+B*(z+1),we=d+(J+1)+B*z;o.push(ie,fe,we),o.push(fe,_e,we),Q+=6}a.addGroup(u,Q,I),u+=Q,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new as(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function vi(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion))if(s.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))t[n][i]=s.slice();else t[n][i]=s}}return t}function Lt(e){let t={};for(let n=0;n<e.length;n++){let i=vi(e[n]);for(let s in i)t[s]=i[s]}return t}function nf(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Xo(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return $e.workingColorSpace}var Pc={clone:vi,merge:Lt},sf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pn extends gi{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sf,this.fragmentShader=rf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vi(e.uniforms),this.uniformsGroups=nf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}}class Xr extends Wt{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var Jn=new D,Eh=new Ge,Ah=new Ge;class Gt extends Xr{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=ji*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ts*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return ji*2*Math.atan(Math.tan(Ts*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Jn.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z),Jn.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z)}getViewSize(e,t){return this.getViewBounds(e,Eh,Ah),t.subVectors(Ah,Eh)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ts*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}var Bi=-90,Hi=1;class Zo extends Wt{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Gt(Bi,Hi,e,t);i.layers=this.layers,this.add(i);let s=new Gt(Bi,Hi,e,t);s.layers=this.layers,this.add(s);let r=new Gt(Bi,Hi,e,t);r.layers=this.layers,this.add(r);let a=new Gt(Bi,Hi,e,t);a.layers=this.layers,this.add(a);let o=new Gt(Bi,Hi,e,t);o.layers=this.layers,this.add(o);let l=new Gt(Bi,Hi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,h]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,o),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(c,d,u),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Zr extends Ct{constructor(e=[],t=301,n,i,s,r,a,o,l,h){super(e,t,n,i,s,r,a,o,l,h);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ko extends Gn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Zr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new as(5,5,5),s=new pn({name:"CubemapFromEquirect",uniforms:vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let r=new wt(i,s),a=t.minFilter;if(t.minFilter===1008)t.minFilter=1006;return new Zo(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class fn extends Wt{constructor(){super();this.isGroup=!0,this.type="Group"}}var af={type:"move"};class Bs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let v of e.hand.values()){let y=t.getJointPose(v,n),f=this._getHandJoint(l,v);if(y!==null)f.matrix.fromArray(y.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=y.radius;f.visible=y!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],d=h.position.distanceTo(c.position),u=0.02,m=0.005;if(l.inputState.pinching&&d>u+m)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&d<=u-m)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(af)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Hs extends Wt{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){if(super.copy(e,t),e.background!==null)this.background=e.background.clone();if(e.environment!==null)this.environment=e.environment.clone();if(e.fog!==null)this.fog=e.fog.clone();if(this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null)this.overrideMaterial=e.overrideMaterial.clone();return this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)t.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)t.object.backgroundIntensity=this.backgroundIntensity;if(t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)t.object.environmentIntensity=this.environmentIntensity;return t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Kr extends Ct{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,h=1003,c,d){super(null,r,a,o,l,h,i,s,c,d);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var qa=new D,of=new D,lf=new We;class xn{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=qa.subVectors(n,t).cross(of.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(qa),i=this.normal.dot(n);if(i===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let s=-(e.start.dot(this.normal)+this.constant)/i;if(s<0||s>1)return null;return t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||lf.getNormalMatrix(e),i=this.coplanarPoint(qa).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}var fi=new Fs,hf=new Ge(0.5,0.5),Sr=new D;class qr{constructor(e=new xn,t=new xn,n=new xn,i=new xn,s=new xn,r=new xn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],c=s[5],d=s[6],u=s[7],m=s[8],v=s[9],y=s[10],f=s[11],p=s[12],A=s[13],w=s[14],S=s[15];if(i[0].setComponents(l-r,u-h,f-m,S-p).normalize(),i[1].setComponents(l+r,u+h,f+m,S+p).normalize(),i[2].setComponents(l+a,u+c,f+v,S+A).normalize(),i[3].setComponents(l-a,u-c,f-v,S-A).normalize(),n)i[4].setComponents(o,d,y,w).normalize(),i[5].setComponents(l-o,u-d,f-y,S-w).normalize();else if(i[4].setComponents(l-o,u-d,f-y,S-w).normalize(),t===2000)i[5].setComponents(l+o,u+d,f+y,S+w).normalize();else if(t===2001)i[5].setComponents(o,d,y,w).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(e){fi.center.set(0,0,0);let t=hf.distanceTo(e.center);return fi.radius=0.7071067811865476+t,fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Sr.x=i.normal.x>0?e.max.x:e.min.x,Sr.y=i.normal.y>0?e.max.y:e.min.y,Sr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Sr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Yr extends Ct{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,h=1026,c=1){if(h!==1026&&h!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:c};super(d,i,s,r,a,o,h,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Us(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);if(this.compareFunction!==null)t.compareFunction=this.compareFunction;return t}}class Jr extends Ct{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class _i extends Yt{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,h=o+1,c=e/a,d=t/o,u=[],m=[],v=[],y=[];for(let f=0;f<h;f++){let p=f*d-r;for(let A=0;A<l;A++){let w=A*c-s;m.push(w,-p,0),v.push(0,0,1),y.push(A/a),y.push(1-f/o)}}for(let f=0;f<o;f++)for(let p=0;p<a;p++){let A=p+l*f,w=p+l*(f+1),S=p+1+l*(f+1),P=p+1+l*f;u.push(A,w,P),u.push(w,S,P)}this.setIndex(u),this.setAttribute("position",new Bn(m,3)),this.setAttribute("normal",new Bn(v,3)),this.setAttribute("uv",new Bn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _i(e.width,e.height,e.widthSegments,e.heightSegments)}}class os extends gi{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class qo extends gi{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Yo extends gi{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Tr(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function cf(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}class ls{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class Jo extends ls{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,h=this._offsetPrev,c=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-t)/(i-t),v=m*m,y=v*m,f=-d*y+2*d*v-d*m,p=(1+d)*y+(-1.5-2*d)*v+(-0.5+d)*m+1,A=(-1-u)*y+(1.5+u)*v+0.5*m,w=u*y-u*v;for(let S=0;S!==a;++S)s[S]=f*r[h+S]+p*r[l+S]+A*r[o+S]+w*r[c+S];return s}}class $o extends ls{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,h=(n-t)/(i-t),c=1-h;for(let d=0;d!==a;++d)s[d]=r[l+d]*c+r[o+d]*h;return s}}class Qo extends ls{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class mn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Tr(t,this.TimeBufferType),this.values=Tr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Tr(e.times,Array),values:Tr(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(cf(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(!i){let c=a*n,d=c-n,u=c+n;for(let m=0;m!==n;++m){let v=t[c+m];if(v!==t[d+m]||v!==t[u+m]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let c=a*n,d=r*n;for(let u=0;u!==n;++u)t[d+u]=t[c+u]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=2301;class yi extends mn{constructor(e,t,n){super(e,t,n)}}yi.prototype.ValueTypeName="bool";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=2300;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;class el extends mn{constructor(e,t,n,i){super(e,t,n,i)}}el.prototype.ValueTypeName="color";class tl extends mn{constructor(e,t,n,i){super(e,t,n,i)}}tl.prototype.ValueTypeName="number";class nl extends ls{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)Sn.slerpFlat(s,0,r,l-a,r,l,o);return s}}class $r extends mn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new nl(this.times,this.values,this.getValueSize(),e)}}$r.prototype.ValueTypeName="quaternion";$r.prototype.InterpolantFactoryMethodSmooth=void 0;class bi extends mn{constructor(e,t,n){super(e,t,n)}}bi.prototype.ValueTypeName="string";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=2300;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;class il extends mn{constructor(e,t,n,i){super(e,t,n,i)}}il.prototype.ValueTypeName="vector";var Er={enabled:!1,files:{},add:function(e,t){if(this.enabled===!1)return;this.files[e]=t},get:function(e){if(this.enabled===!1)return;return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};class sl{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(h,r,a)}s=!0},this.itemEnd=function(h){if(r++,i.onProgress!==void 0)i.onProgress(h,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(h){if(i.onError!==void 0)i.onError(h)},this.resolveURL=function(h){if(o)return o(h);return h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);if(c!==-1)l.splice(c,2);return this},this.getHandler=function(h){for(let c=0,d=l.length;c<d;c+=2){let u=l[c],m=l[c+1];if(u.global)u.lastIndex=0;if(u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var Dc=new sl;class Gs{constructor(e){this.manager=e!==void 0?e:Dc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Gs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gi=new WeakMap;class rl extends Gs{constructor(e){super(e)}load(e,t,n,i){if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=this,r=Er.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){if(t)t(r);s.manager.itemEnd(e)},0);else{let c=Gi.get(r);if(c===void 0)c=[],Gi.set(r,c);c.push({onLoad:t,onError:i})}return r}let a=Xi("img");function o(){if(h(),t)t(this);let c=Gi.get(this)||[];for(let d=0;d<c.length;d++){let u=c[d];if(u.onLoad)u.onLoad(this)}Gi.delete(this),s.manager.itemEnd(e)}function l(c){if(h(),i)i(c);Er.remove(`image:${e}`);let d=Gi.get(this)||[];for(let u=0;u<d.length;u++){let m=d[u];if(m.onError)m.onError(c)}Gi.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",o,!1),a.removeEventListener("error",l,!1)}if(a.addEventListener("load",o,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)a.crossOrigin=this.crossOrigin}return Er.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}}class Ws extends Gs{constructor(e){super(e)}load(e,t,n,i){let s=new Ct,r=new rl(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){if(s.image=a,s.needsUpdate=!0,t!==void 0)t(s)},n,i),s}}class al extends Wt{constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);if(t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0)t.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)t.object.distance=this.distance;if(this.angle!==void 0)t.object.angle=this.angle;if(this.decay!==void 0)t.object.decay=this.decay;if(this.penumbra!==void 0)t.object.penumbra=this.penumbra;if(this.shadow!==void 0)t.object.shadow=this.shadow.toJSON();if(this.target!==void 0)t.object.target=this.target.uuid;return t}}class ol extends Xr{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=h*this.view.offsetY,o=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Qr extends al{constructor(e,t){super(e,t);this.isAmbientLight=!0,this.type="AmbientLight"}}class ll extends Gt{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}var hl="\\[\\]\\.:\\/",df=new RegExp("["+hl+"]","g"),cl="[^"+hl+"]",uf="[^"+hl.replace("\\.","")+"]",ff=/((?:WC+[\/:])*)/.source.replace("WC",cl),pf=/(WCOD+)?/.source.replace("WCOD",uf),mf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cl),gf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cl),vf=new RegExp("^"+ff+pf+mf+gf+"$"),_f=["material","materials","bones","map"];class zc{constructor(e,t,n){let i=n||st.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class st{constructor(e,t,n){this.path=t,this.parsedPath=n||st.parseTrackName(t),this.node=st.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new st(e,t,n);else return new st.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(df,"")}static parseTrackName(e){let t=vf.exec(e);if(t===null)throw Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(_f.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=st.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}st.Composite=zc;st.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};st.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};st.prototype.GetterByBindingType=[st.prototype._getValue_direct,st.prototype._getValue_array,st.prototype._getValue_arrayElement,st.prototype._getValue_toArray];st.prototype.SetterByBindingTypeAndVersioning=[[st.prototype._setValue_direct,st.prototype._setValue_direct_setNeedsUpdate,st.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[st.prototype._setValue_array,st.prototype._setValue_array_setNeedsUpdate,st.prototype._setValue_array_setMatrixWorldNeedsUpdate],[st.prototype._setValue_arrayElement,st.prototype._setValue_arrayElement_setNeedsUpdate,st.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[st.prototype._setValue_fromArray,st.prototype._setValue_fromArray_setNeedsUpdate,st.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J_=new Float32Array(1);var kh=new ot;class ea{constructor(e,t,n=0,i=1/0){this.ray=new ss(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Os,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return kh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kh),this}intersectObject(e,t=!0,n=[]){return Ya(e,this,n,t),n.sort(Rh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Ya(e[i],this,n,t);return n.sort(Rh),n}}function Rh(e,t){return e.distance-t.distance}function Ya(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let a=0,o=r.length;a<o;a++)Ya(r[a],t,n,!0)}}class Vs{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ke(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){if(this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(e,n),this.phi=Math.acos(Ke(t/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class ta extends Hn{constructor(e,t=null){super();this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}if(this.domElement!==null)this.disconnect();this.domElement=e}disconnect(){}dispose(){}update(){}}function dl(e,t,n,i){let s=yf(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function yf(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="180";function id(){let e=null,t=!1,n=null,i=null;function s(r,a){n(r,a),i=e.requestAnimationFrame(s)}return{start:function(){if(t===!0)return;if(n===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function bf(e){let t=new WeakMap;function n(o,l){let{array:h,usage:c}=o,d=h.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,h,c),o.onUploadCallback();let m;if(h instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=e.HALF_FLOAT;else if(h instanceof Uint16Array)if(o.isFloat16BufferAttribute)m=e.HALF_FLOAT;else m=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=e.SHORT;else if(h instanceof Uint32Array)m=e.UNSIGNED_INT;else if(h instanceof Int32Array)m=e.INT;else if(h instanceof Int8Array)m=e.BYTE;else if(h instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,h){let{array:c,updateRanges:d}=l;if(e.bindBuffer(h,o),d.length===0)e.bufferSubData(h,0,c);else{d.sort((m,v)=>m.start-v.start);let u=0;for(let m=1;m<d.length;m++){let v=d[u],y=d[m];if(y.start<=v.start+v.count+1)v.count=Math.max(v.count,y.start+y.count-v.start);else++u,d[u]=y}d.length=u+1;for(let m=0,v=d.length;m<v;m++){let y=d[m];e.bufferSubData(h,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){if(o.isInterleavedBufferAttribute)o=o.data;return t.get(o)}function r(o){if(o.isInterleavedBufferAttribute)o=o.data;let l=t.get(o);if(l)e.deleteBuffer(l.buffer),t.delete(o)}function a(o,l){if(o.isInterleavedBufferAttribute)o=o.data;if(o.isGLBufferAttribute){let c=t.get(o);if(!c||c.version<o.version)t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,n(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var xf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wf=`#ifdef USE_ALPHAHASH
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
#endif`,Mf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ef=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Af=`#ifdef USE_AOMAP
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
#endif`,kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rf=`#ifdef USE_BATCHING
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
#endif`,Cf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Df=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,If=`#ifdef USE_IRIDESCENCE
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
#endif`,Lf=`#ifdef USE_BUMPMAP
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
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vf=`#define PI 3.141592653589793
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
} // validated`,jf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xf=`vec3 transformedNormal = objectNormal;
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
#endif`,Zf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jf="gl_FragColor = linearToOutputTexel( gl_FragColor );",$f=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qf=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tp=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ap=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,op=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lp=`#ifdef USE_GRADIENTMAP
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
}`,hp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,up=`uniform bool receiveShadow;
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
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,pp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_p=`PhysicalMaterial material;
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
#endif`,yp=`struct PhysicalMaterial {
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
}`,bp=`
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
#endif`,xp=`#if defined( RE_IndirectDiffuse )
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
#endif`,wp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ap=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cp=`#if defined( USE_POINTS_UV )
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
#endif`,Pp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ip=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Up=`#ifdef USE_MORPHTARGETS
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
#endif`,Np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Op=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wp=`#ifdef USE_NORMALMAP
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
#endif`,Vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,em=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rm=`float getShadowMask() {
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
}`,am=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,om=`#ifdef USE_SKINNING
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
#endif`,lm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hm=`#ifdef USE_SKINNING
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
#endif`,cm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pm=`#ifdef USE_TRANSMISSION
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
#endif`,mm=`#ifdef USE_TRANSMISSION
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xm=`uniform sampler2D t2D;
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Em=`#include <common>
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
}`,Am=`#if DEPTH_PACKING == 3200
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
}`,km=`#define DISTANCE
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
}`,Rm=`#define DISTANCE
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`uniform float scale;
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
}`,zm=`uniform vec3 diffuse;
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
}`,Im=`#include <common>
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Um=`#define LAMBERT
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
}`;var Nm=`#define LAMBERT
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
}`,Fm=`#define MATCAP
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
}`,Om=`#define MATCAP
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
}`,Bm=`#define NORMAL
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
}`,Hm=`#define NORMAL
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
}`,Gm=`#define PHONG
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
}`,Wm=`#define PHONG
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
}`,Vm=`#define STANDARD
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
}`,jm=`#define STANDARD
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
}`,Xm=`#define TOON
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
}`,Zm=`#define TOON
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
}`,Km=`uniform float size;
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
}`,qm=`uniform vec3 diffuse;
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
}`,Ym=`#include <common>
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
}`,Jm=`uniform vec3 color;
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
}`,$m=`uniform float rotation;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:xf,alphahash_pars_fragment:wf,alphamap_fragment:Mf,alphamap_pars_fragment:Sf,alphatest_fragment:Tf,alphatest_pars_fragment:Ef,aomap_fragment:Af,aomap_pars_fragment:kf,batching_pars_vertex:Rf,batching_vertex:Cf,begin_vertex:Pf,beginnormal_vertex:Df,bsdfs:zf,iridescence_fragment:If,bumpmap_pars_fragment:Lf,clipping_planes_fragment:Uf,clipping_planes_pars_fragment:Nf,clipping_planes_pars_vertex:Ff,clipping_planes_vertex:Of,color_fragment:Bf,color_pars_fragment:Hf,color_pars_vertex:Gf,color_vertex:Wf,common:Vf,cube_uv_reflection_fragment:jf,defaultnormal_vertex:Xf,displacementmap_pars_vertex:Zf,displacementmap_vertex:Kf,emissivemap_fragment:qf,emissivemap_pars_fragment:Yf,colorspace_fragment:Jf,colorspace_pars_fragment:$f,envmap_fragment:Qf,envmap_common_pars_fragment:ep,envmap_pars_fragment:tp,envmap_pars_vertex:np,envmap_physical_pars_fragment:fp,envmap_vertex:ip,fog_vertex:sp,fog_pars_vertex:rp,fog_fragment:ap,fog_pars_fragment:op,gradientmap_pars_fragment:lp,lightmap_pars_fragment:hp,lights_lambert_fragment:cp,lights_lambert_pars_fragment:dp,lights_pars_begin:up,lights_toon_fragment:pp,lights_toon_pars_fragment:mp,lights_phong_fragment:gp,lights_phong_pars_fragment:vp,lights_physical_fragment:_p,lights_physical_pars_fragment:yp,lights_fragment_begin:bp,lights_fragment_maps:xp,lights_fragment_end:wp,logdepthbuf_fragment:Mp,logdepthbuf_pars_fragment:Sp,logdepthbuf_pars_vertex:Tp,logdepthbuf_vertex:Ep,map_fragment:Ap,map_pars_fragment:kp,map_particle_fragment:Rp,map_particle_pars_fragment:Cp,metalnessmap_fragment:Pp,metalnessmap_pars_fragment:Dp,morphinstance_vertex:zp,morphcolor_vertex:Ip,morphnormal_vertex:Lp,morphtarget_pars_vertex:Up,morphtarget_vertex:Np,normal_fragment_begin:Fp,normal_fragment_maps:Op,normal_pars_fragment:Bp,normal_pars_vertex:Hp,normal_vertex:Gp,normalmap_pars_fragment:Wp,clearcoat_normal_fragment_begin:Vp,clearcoat_normal_fragment_maps:jp,clearcoat_pars_fragment:Xp,iridescence_pars_fragment:Zp,opaque_fragment:Kp,packing:qp,premultiplied_alpha_fragment:Yp,project_vertex:Jp,dithering_fragment:$p,dithering_pars_fragment:Qp,roughnessmap_fragment:em,roughnessmap_pars_fragment:tm,shadowmap_pars_fragment:nm,shadowmap_pars_vertex:im,shadowmap_vertex:sm,shadowmask_pars_fragment:rm,skinbase_vertex:am,skinning_pars_vertex:om,skinning_vertex:lm,skinnormal_vertex:hm,specularmap_fragment:cm,specularmap_pars_fragment:dm,tonemapping_fragment:um,tonemapping_pars_fragment:fm,transmission_fragment:pm,transmission_pars_fragment:mm,uv_pars_fragment:gm,uv_pars_vertex:vm,uv_vertex:_m,worldpos_vertex:ym,background_vert:bm,background_frag:xm,backgroundCube_vert:wm,backgroundCube_frag:Mm,cube_vert:Sm,cube_frag:Tm,depth_vert:Em,depth_frag:Am,distanceRGBA_vert:km,distanceRGBA_frag:Rm,equirect_vert:Cm,equirect_frag:Pm,linedashed_vert:Dm,linedashed_frag:zm,meshbasic_vert:Im,meshbasic_frag:Lm,meshlambert_vert:Um,meshlambert_frag:Nm,meshmatcap_vert:Fm,meshmatcap_frag:Om,meshnormal_vert:Bm,meshnormal_frag:Hm,meshphong_vert:Gm,meshphong_frag:Wm,meshphysical_vert:Vm,meshphysical_frag:jm,meshtoon_vert:Xm,meshtoon_frag:Zm,points_vert:Km,points_frag:qm,shadow_vert:Ym,shadow_frag:Jm,sprite_vert:$m,sprite_frag:Qm},ge={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Ge(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},zn={basic:{uniforms:Lt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Lt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new qe(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Lt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Lt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Lt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new qe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Lt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Lt([ge.points,ge.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Lt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Lt([ge.common,ge.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Lt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Lt([ge.sprite,ge.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Lt([ge.common,ge.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Lt([ge.lights,ge.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};zn.physical={uniforms:Lt([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var na={r:0,b:0,g:0},xi=new wn,eg=new ot;function tg(e,t,n,i,s,r,a){let o=new qe(0),l=r===!0?0:1,h,c,d=null,u=0,m=null;function v(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture)S=(w.backgroundBlurriness>0?n:t).get(S);return S}function y(w){let S=!1,P=v(w);if(P===null)p(o,l);else if(P&&P.isColor)p(P,1),S=!0;let k=e.xr.getEnvironmentBlendMode();if(k==="additive")i.buffers.color.setClear(0,0,0,1,a);else if(k==="alpha-blend")i.buffers.color.setClear(0,0,0,0,a);if(e.autoClear||S)i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function f(w,S){let P=v(S);if(P&&(P.isCubeTexture||P.mapping===Rs)){if(c===void 0)c=new wt(new as(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:vi(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(k,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c);if(xi.copy(S.backgroundRotation),xi.x*=-1,xi.y*=-1,xi.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1)xi.y*=-1,xi.z*=-1;if(c.material.uniforms.envMap.value=P,c.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(eg.makeRotationFromEuler(xi)),c.material.toneMapped=$e.getTransfer(P.colorSpace)!==ft,d!==P||u!==P.version||m!==e.toneMapping)c.material.needsUpdate=!0,d=P,u=P.version,m=e.toneMapping;c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)}else if(P&&P.isTexture){if(h===void 0)h=new wt(new _i(2,2),new pn({name:"BackgroundMaterial",uniforms:vi(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h);if(h.material.uniforms.t2D.value=P,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.toneMapped=$e.getTransfer(P.colorSpace)!==ft,P.matrixAutoUpdate===!0)P.updateMatrix();if(h.material.uniforms.uvTransform.value.copy(P.matrix),d!==P||u!==P.version||m!==e.toneMapping)h.material.needsUpdate=!0,d=P,u=P.version,m=e.toneMapping;h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)}}function p(w,S){w.getRGB(na,Xo(e)),i.buffers.color.setClear(na.r,na.g,na.b,S,a)}function A(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(h!==void 0)h.geometry.dispose(),h.material.dispose(),h=void 0}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),l=S,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(o,l)},render:y,addToRenderList:f,dispose:A}}function ng(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(_,E,L,W,B){let X=!1,V=d(W,L,E);if(r!==V)r=V,h(r.object);if(X=m(_,W,L,B),X)v(_,W,L,B);if(B!==null)t.update(B,e.ELEMENT_ARRAY_BUFFER);if(X||a){if(a=!1,S(_,E,L,W),B!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(B).buffer)}}function l(){return e.createVertexArray()}function h(_){return e.bindVertexArray(_)}function c(_){return e.deleteVertexArray(_)}function d(_,E,L){let W=L.wireframe===!0,B=i[_.id];if(B===void 0)B={},i[_.id]=B;let X=B[E.id];if(X===void 0)X={},B[E.id]=X;let V=X[W];if(V===void 0)V=u(l()),X[W]=V;return V}function u(_){let E=[],L=[],W=[];for(let B=0;B<n;B++)E[B]=0,L[B]=0,W[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:L,attributeDivisors:W,object:_,attributes:{},index:null}}function m(_,E,L,W){let B=r.attributes,X=E.attributes,V=0,Q=L.getAttributes();for(let G in Q)if(Q[G].location>=0){let J=B[G],ie=X[G];if(ie===void 0){if(G==="instanceMatrix"&&_.instanceMatrix)ie=_.instanceMatrix;if(G==="instanceColor"&&_.instanceColor)ie=_.instanceColor}if(J===void 0)return!0;if(J.attribute!==ie)return!0;if(ie&&J.data!==ie.data)return!0;V++}if(r.attributesNum!==V)return!0;if(r.index!==W)return!0;return!1}function v(_,E,L,W){let B={},X=E.attributes,V=0,Q=L.getAttributes();for(let G in Q)if(Q[G].location>=0){let J=X[G];if(J===void 0){if(G==="instanceMatrix"&&_.instanceMatrix)J=_.instanceMatrix;if(G==="instanceColor"&&_.instanceColor)J=_.instanceColor}let ie={};if(ie.attribute=J,J&&J.data)ie.data=J.data;B[G]=ie,V++}r.attributes=B,r.attributesNum=V,r.index=W}function y(){let _=r.newAttributes;for(let E=0,L=_.length;E<L;E++)_[E]=0}function f(_){p(_,0)}function p(_,E){let L=r.newAttributes,W=r.enabledAttributes,B=r.attributeDivisors;if(L[_]=1,W[_]===0)e.enableVertexAttribArray(_),W[_]=1;if(B[_]!==E)e.vertexAttribDivisor(_,E),B[_]=E}function A(){let _=r.newAttributes,E=r.enabledAttributes;for(let L=0,W=E.length;L<W;L++)if(E[L]!==_[L])e.disableVertexAttribArray(L),E[L]=0}function w(_,E,L,W,B,X,V){if(V===!0)e.vertexAttribIPointer(_,E,L,B,X);else e.vertexAttribPointer(_,E,L,W,B,X)}function S(_,E,L,W){y();let B=W.attributes,X=L.getAttributes(),V=E.defaultAttributeValues;for(let Q in X){let G=X[Q];if(G.location>=0){let z=B[Q];if(z===void 0){if(Q==="instanceMatrix"&&_.instanceMatrix)z=_.instanceMatrix;if(Q==="instanceColor"&&_.instanceColor)z=_.instanceColor}if(z!==void 0){let J=z.normalized,ie=z.itemSize,fe=t.get(z);if(fe===void 0)continue;let{buffer:_e,type:we,bytesPerElement:H}=fe,N=we===e.INT||we===e.UNSIGNED_INT||z.gpuType===no;if(z.isInterleavedBufferAttribute){let K=z.data,se=K.stride,ce=z.offset;if(K.isInstancedInterleavedBuffer){for(let ae=0;ae<G.locationSize;ae++)p(G.location+ae,K.meshPerAttribute);if(_.isInstancedMesh!==!0&&W._maxInstanceCount===void 0)W._maxInstanceCount=K.meshPerAttribute*K.count}else for(let ae=0;ae<G.locationSize;ae++)f(G.location+ae);e.bindBuffer(e.ARRAY_BUFFER,_e);for(let ae=0;ae<G.locationSize;ae++)w(G.location+ae,ie/G.locationSize,we,J,se*H,(ce+ie/G.locationSize*ae)*H,N)}else{if(z.isInstancedBufferAttribute){for(let K=0;K<G.locationSize;K++)p(G.location+K,z.meshPerAttribute);if(_.isInstancedMesh!==!0&&W._maxInstanceCount===void 0)W._maxInstanceCount=z.meshPerAttribute*z.count}else for(let K=0;K<G.locationSize;K++)f(G.location+K);e.bindBuffer(e.ARRAY_BUFFER,_e);for(let K=0;K<G.locationSize;K++)w(G.location+K,ie/G.locationSize,we,J,ie*H,ie/G.locationSize*K*H,N)}}else if(V!==void 0){let J=V[Q];if(J!==void 0)switch(J.length){case 2:e.vertexAttrib2fv(G.location,J);break;case 3:e.vertexAttrib3fv(G.location,J);break;case 4:e.vertexAttrib4fv(G.location,J);break;default:e.vertexAttrib1fv(G.location,J)}}}}A()}function P(){I();for(let _ in i){let E=i[_];for(let L in E){let W=E[L];for(let B in W)c(W[B].object),delete W[B];delete E[L]}delete i[_]}}function k(_){if(i[_.id]===void 0)return;let E=i[_.id];for(let L in E){let W=E[L];for(let B in W)c(W[B].object),delete W[B];delete E[L]}delete i[_.id]}function C(_){for(let E in i){let L=i[E];if(L[_.id]===void 0)continue;let W=L[_.id];for(let B in W)c(W[B].object),delete W[B];delete L[_.id]}}function I(){if(b(),a=!0,r===s)return;r=s,h(r.object)}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:b,dispose:P,releaseStatesOfGeometry:k,releaseStatesOfProgram:C,initAttributes:y,enableAttribute:f,disableUnusedAttributes:A}}function ig(e,t,n){let i;function s(h){i=h}function r(h,c){e.drawArrays(i,h,c),n.update(c,i,1)}function a(h,c,d){if(d===0)return;e.drawArraysInstanced(i,h,c,d),n.update(c,i,d)}function o(h,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,d);let m=0;for(let v=0;v<d;v++)m+=c[v];n.update(m,i,1)}function l(h,c,d,u){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<h.length;v++)a(h[v],c[v],u[v]);else{m.multiDrawArraysInstancedWEBGL(i,h,0,c,0,u,0,d);let v=0;for(let y=0;y<d;y++)v+=c[y]*u[y];n.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function sg(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){if(C!==on&&i.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(C){let I=C===Ds&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(C!==ni&&i.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Pn&&!I)return!1;return!0}function l(C){if(C==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";C="mediump"}if(C==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let h=n.precision!==void 0?n.precision:"highp",c=l(h);if(c!==h)console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c;let d=n.logarithmicDepthBuffer===!0,u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),A=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),w=e.getParameter(e.MAX_VARYING_VECTORS),S=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),P=v>0,k=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:A,maxVaryings:w,maxFragmentUniforms:S,vertexTextures:P,maxSamples:k}}function rg(e){let t=this,n=null,i=0,s=!1,r=!1,a=new xn,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||i!==0||s;return s=u,i=d.length,m},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=c(d,u,0)},this.setState=function(d,u,m){let{clippingPlanes:v,clipIntersection:y,clipShadows:f}=d,p=e.get(d);if(!s||v===null||v.length===0||r&&!f)if(r)c(null);else h();else{let A=r?0:i,w=A*4,S=p.clippingState||null;l.value=S,S=c(v,u,w,m);for(let P=0;P!==w;++P)S[P]=n[P];p.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=A}};function h(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function c(d,u,m,v){let y=d!==null?d.length:0,f=null;if(y!==0){if(f=l.value,v!==!0||f===null){let p=m+y*4,A=u.matrixWorldInverse;if(o.getNormalMatrix(A),f===null||f.length<p)f=new Float32Array(p);for(let w=0,S=m;w!==y;++w,S+=4)a.copy(d[w]).applyMatrix4(A,o),a.normal.toArray(f,S),f[S+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,f}}function ag(e){let t=new WeakMap;function n(a,o){if(o===Ji)a.mapping=Yi;else if(o===Ur)a.mapping=pi;return a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ji||o===Ur)if(t.has(a)){let l=t.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new Ko(l.height);return h.fromEquirectangularTexture(e,a),t.set(a,h),a.addEventListener("dispose",s),n(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);if(l!==void 0)t.delete(o),l.dispose()}function r(){t=new WeakMap}return{get:i,dispose:r}}var cs=4,Ic=[0.125,0.215,0.35,0.446,0.526,0.582],Si=20,ul=new ol,Lc=new qe,fl=null,pl=0,ml=0,gl=!1,Mi=(1+Math.sqrt(5))/2,hs=1/Mi,Uc=[new D(-Mi,hs,0),new D(Mi,hs,0),new D(-hs,0,Mi),new D(hs,0,Mi),new D(0,Mi,-hs),new D(0,Mi,hs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],og=new D;class Zs{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=og}=s;fl=this._renderer.getRenderTarget(),pl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel(),gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let o=this._allocateTargets();if(o.depthBuffer=!0,this._sceneToCubeUV(e,n,i,o,a),t>0)this._blur(o,0,0,t);return this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Oc(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Fc(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fl,pl,ml),this._renderer.xr.enabled=gl,e.scissorTest=!1,ia(e,0,0,e.width,e.height)}_fromTexture(e,t){if(e.mapping===Yi||e.mapping===pi)this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);fl=this._renderer.getRenderTarget(),pl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel(),gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Ds,format:on,colorSpace:Ls,depthBuffer:!1},i=Nc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=Nc(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lg(s)),this._blurMaterial=hg(s,e,t)}return i}_compileMaterial(e){let t=new wt(this._lodPlanes[0],e);this._renderer.compile(t,ul)}_sceneToCubeUV(e,t,n,i,s){let o=new Gt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,{autoClear:d,toneMapping:u}=c;if(c.getClearColor(Lc),c.toneMapping=Mn,c.autoClear=!1,c.state.buffers.depth.getReversed())c.setRenderTarget(i),c.clearDepth(),c.setRenderTarget(null);let v=new rs({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),y=new wt(new as,v),f=!1,p=e.background;if(p){if(p.isColor)v.color.copy(p),e.background=null,f=!0}else v.color.copy(Lc),f=!0;for(let A=0;A<6;A++){let w=A%3;if(w===0)o.up.set(0,l[A],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x+h[A],s.y,s.z);else if(w===1)o.up.set(0,0,l[A]),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y+h[A],s.z);else o.up.set(0,l[A],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y,s.z+h[A]);let S=this._cubeSize;if(ia(i,w*S,A>2?S:0,S,S),c.setRenderTarget(i),f)c.render(y,o);c.render(e,o)}y.geometry.dispose(),y.material.dispose(),c.toneMapping=u,c.autoClear=d,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Yi||e.mapping===pi;if(i){if(this._cubemapMaterial===null)this._cubemapMaterial=Oc();this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=Fc();let s=i?this._cubemapMaterial:this._equirectMaterial,r=new wt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let o=this._cubeSize;ia(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(r,ul)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Uc[(i-s-1)%Uc.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,r,a){let o=this._renderer,l=this._blurMaterial;if(r!=="latitudinal"&&r!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let h=3,c=new wt(this._lodPlanes[i],l),d=l.uniforms,u=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*Si-1),v=s/m,y=isFinite(s)?1+Math.floor(h*v):Si;if(y>Si)console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Si}`);let f=[],p=0;for(let k=0;k<Si;++k){let C=k/v,I=Math.exp(-C*C/2);if(f.push(I),k===0)p+=I;else if(k<y)p+=2*I}for(let k=0;k<f.length;k++)f[k]=f[k]/p;if(d.envMap.value=e.texture,d.samples.value=y,d.weights.value=f,d.latitudinal.value=r==="latitudinal",a)d.poleAxis.value=a;let{_lodMax:A}=this;d.dTheta.value=m,d.mipInt.value=A-n;let w=this._sizeLods[i],S=3*w*(i>A-cs?i-A+cs:0),P=4*(this._cubeSize-w);ia(t,S,P,3*w,2*w),o.setRenderTarget(t),o.render(c,ul)}}function lg(e){let t=[],n=[],i=[],s=e,r=e-cs+1+Ic.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);n.push(o);let l=1/o;if(a>e-cs)l=Ic[a-e+cs-1];else if(a===0)l=0;i.push(l);let h=1/(o-2),c=-h,d=1+h,u=[c,c,d,c,d,d,c,c,d,d,c,d],m=6,v=6,y=3,f=2,p=1,A=new Float32Array(y*v*m),w=new Float32Array(f*v*m),S=new Float32Array(p*v*m);for(let k=0;k<m;k++){let C=k%3*2/3-1,I=k>2?0:-1,b=[C,I,0,C+0.6666666666666666,I,0,C+0.6666666666666666,I+1,0,C,I,0,C+0.6666666666666666,I+1,0,C,I+1,0];A.set(b,y*v*k),w.set(u,f*v*k);let _=[k,k,k,k,k,k];S.set(_,p*v*k)}let P=new Yt;if(P.setAttribute("position",new nt(A,y)),P.setAttribute("uv",new nt(w,f)),P.setAttribute("faceIndex",new nt(S,p)),t.push(P),s>cs)s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Nc(e,t,n){let i=new Gn(e,t,n);return i.texture.mapping=Rs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ia(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function hg(e,t,n){let i=new Float32Array(Si),s=new D(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:Si,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yl(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Fc(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yl(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Oc(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function yl(){return`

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
	`}function cg(e){let t=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,h=l===Ji||l===Ur,c=l===Yi||l===pi;if(h||c){let d=t.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u){if(n===null)n=new Zs(e);return d=h?n.fromEquirectangular(o,d):n.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture}else if(d!==void 0)return d.texture;else{let m=o.image;if(h&&m&&m.height>0||c&&m&&s(m)){if(n===null)n=new Zs(e);return d=h?n.fromEquirectangular(o):n.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let l=0,h=6;for(let c=0;c<h;c++)if(o[c]!==void 0)l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=t.get(l);if(h!==void 0)t.delete(l),h.dispose()}function a(){if(t=new WeakMap,n!==null)n.dispose(),n=null}return{get:i,dispose:a}}function dg(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Zi("THREE.WebGLRenderer: "+i+" extension not supported.");return s}}}function ug(e,t,n,i){let s={},r=new WeakMap;function a(d){let u=d.target;if(u.index!==null)t.remove(u.index);for(let v in u.attributes)t.remove(u.attributes[v]);u.removeEventListener("dispose",a),delete s[u.id];let m=r.get(u);if(m)t.remove(m),r.delete(u);if(i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0)delete u._maxInstanceCount;n.memory.geometries--}function o(d,u){if(s[u.id]===!0)return u;return u.addEventListener("dispose",a),s[u.id]=!0,n.memory.geometries++,u}function l(d){let u=d.attributes;for(let m in u)t.update(u[m],e.ARRAY_BUFFER)}function h(d){let u=[],m=d.index,v=d.attributes.position,y=0;if(m!==null){let A=m.array;y=m.version;for(let w=0,S=A.length;w<S;w+=3){let P=A[w+0],k=A[w+1],C=A[w+2];u.push(P,k,k,C,C,P)}}else if(v!==void 0){let A=v.array;y=v.version;for(let w=0,S=A.length/3-1;w<S;w+=3){let P=w+0,k=w+1,C=w+2;u.push(P,k,k,C,C,P)}}else return;let f=new((Wo(u))?jr:Vr)(u,1);f.version=y;let p=r.get(d);if(p)t.remove(p);r.set(d,f)}function c(d){let u=r.get(d);if(u){let m=d.index;if(m!==null){if(u.version<m.version)h(d)}}else h(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:c}}function fg(e,t,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,m){e.drawElements(i,m,r,u*a),n.update(m,i,1)}function h(u,m,v){if(v===0)return;e.drawElementsInstanced(i,m,r,u*a,v),n.update(m,i,v)}function c(u,m,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,u,0,v);let f=0;for(let p=0;p<v;p++)f+=m[p];n.update(f,i,1)}function d(u,m,v,y){if(v===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<u.length;p++)h(u[p]/a,m[p],y[p]);else{f.multiDrawElementsInstancedWEBGL(i,m,0,r,u,0,y,0,v);let p=0;for(let A=0;A<v;A++)p+=m[A]*y[A];n.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function pg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function mg(e,t,n){let i=new WeakMap,s=new bt;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,u=i.get(o);if(u===void 0||u.count!==d){let b=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",b)};if(u!==void 0)u.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],w=0;if(m===!0)w=1;if(v===!0)w=2;if(y===!0)w=3;let S=o.attributes.position.count*w,P=1;if(S>t.maxTextureSize)P=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize;let k=new Float32Array(S*P*4*d),C=new Wr(k,S,P,d);C.type=Pn,C.needsUpdate=!0;let I=w*4;for(let _=0;_<d;_++){let E=f[_],L=p[_],W=A[_],B=S*P*4*_;for(let X=0;X<E.count;X++){let V=X*I;if(m===!0)s.fromBufferAttribute(E,X),k[B+V+0]=s.x,k[B+V+1]=s.y,k[B+V+2]=s.z,k[B+V+3]=0;if(v===!0)s.fromBufferAttribute(L,X),k[B+V+4]=s.x,k[B+V+5]=s.y,k[B+V+6]=s.z,k[B+V+7]=0;if(y===!0)s.fromBufferAttribute(W,X),k[B+V+8]=s.x,k[B+V+9]=s.y,k[B+V+10]=s.z,k[B+V+11]=W.itemSize===4?s.w:1}}u={count:d,texture:C,size:new Ge(S,P)},i.set(o,u),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let m=0;for(let y=0;y<h.length;y++)m+=h[y];let v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function gg(e,t,n,i){let s=new WeakMap;function r(l){let h=i.render.frame,c=l.geometry,d=t.get(l,c);if(s.get(d)!==h)t.update(d),s.set(d,h);if(l.isInstancedMesh){if(l.hasEventListener("dispose",o)===!1)l.addEventListener("dispose",o);if(s.get(l)!==h){if(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null)n.update(l.instanceColor,e.ARRAY_BUFFER);s.set(l,h)}}if(l.isSkinnedMesh){let u=l.skeleton;if(s.get(u)!==h)u.update(),s.set(u,h)}return d}function a(){s=new WeakMap}function o(l){let h=l.target;if(h.removeEventListener("dispose",o),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:r,dispose:a}}var sd=new Ct,Bc=new Yr(1,1),rd=new Wr,ad=new Ns,od=new Zr,Hc=[],Gc=[],Wc=new Float32Array(16),Vc=new Float32Array(9),jc=new Float32Array(4);function ds(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Hc[s];if(r===void 0)r=new Float32Array(s),Hc[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function Mt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function St(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function ra(e,t){let n=Gc[t];if(n===void 0)n=new Int32Array(t),Gc[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function vg(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function _g(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Mt(n,t))return;e.uniform2fv(this.addr,t),St(n,t)}}function yg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Mt(n,t))return;e.uniform3fv(this.addr,t),St(n,t)}}function bg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Mt(n,t))return;e.uniform4fv(this.addr,t),St(n,t)}}function xg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Mt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),St(n,t)}else{if(Mt(n,i))return;jc.set(i),e.uniformMatrix2fv(this.addr,!1,jc),St(n,i)}}function wg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Mt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),St(n,t)}else{if(Mt(n,i))return;Vc.set(i),e.uniformMatrix3fv(this.addr,!1,Vc),St(n,i)}}function Mg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Mt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),St(n,t)}else{if(Mt(n,i))return;Wc.set(i),e.uniformMatrix4fv(this.addr,!1,Wc),St(n,i)}}function Sg(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function Tg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Mt(n,t))return;e.uniform2iv(this.addr,t),St(n,t)}}function Eg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Mt(n,t))return;e.uniform3iv(this.addr,t),St(n,t)}}function Ag(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Mt(n,t))return;e.uniform4iv(this.addr,t),St(n,t)}}function kg(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function Rg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Mt(n,t))return;e.uniform2uiv(this.addr,t),St(n,t)}}function Cg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Mt(n,t))return;e.uniform3uiv(this.addr,t),St(n,t)}}function Pg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Mt(n,t))return;e.uniform4uiv(this.addr,t),St(n,t)}}function Dg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)Bc.compareFunction=Fo,r=Bc;else r=sd;n.setTexture2D(t||r,s)}function zg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||ad,s)}function Ig(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTextureCube(t||od,s)}function Lg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||rd,s)}function Ug(e){switch(e){case 5126:return vg;case 35664:return _g;case 35665:return yg;case 35666:return bg;case 35674:return xg;case 35675:return wg;case 35676:return Mg;case 5124:case 35670:return Sg;case 35667:case 35671:return Tg;case 35668:case 35672:return Eg;case 35669:case 35673:return Ag;case 5125:return kg;case 36294:return Rg;case 36295:return Cg;case 36296:return Pg;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return zg;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return Lg}}function Ng(e,t){e.uniform1fv(this.addr,t)}function Fg(e,t){let n=ds(t,this.size,2);e.uniform2fv(this.addr,n)}function Og(e,t){let n=ds(t,this.size,3);e.uniform3fv(this.addr,n)}function Bg(e,t){let n=ds(t,this.size,4);e.uniform4fv(this.addr,n)}function Hg(e,t){let n=ds(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Gg(e,t){let n=ds(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Wg(e,t){let n=ds(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Vg(e,t){e.uniform1iv(this.addr,t)}function jg(e,t){e.uniform2iv(this.addr,t)}function Xg(e,t){e.uniform3iv(this.addr,t)}function Zg(e,t){e.uniform4iv(this.addr,t)}function Kg(e,t){e.uniform1uiv(this.addr,t)}function qg(e,t){e.uniform2uiv(this.addr,t)}function Yg(e,t){e.uniform3uiv(this.addr,t)}function Jg(e,t){e.uniform4uiv(this.addr,t)}function $g(e,t,n){let i=this.cache,s=t.length,r=ra(n,s);if(!Mt(i,r))e.uniform1iv(this.addr,r),St(i,r);for(let a=0;a!==s;++a)n.setTexture2D(t[a]||sd,r[a])}function Qg(e,t,n){let i=this.cache,s=t.length,r=ra(n,s);if(!Mt(i,r))e.uniform1iv(this.addr,r),St(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||ad,r[a])}function ev(e,t,n){let i=this.cache,s=t.length,r=ra(n,s);if(!Mt(i,r))e.uniform1iv(this.addr,r),St(i,r);for(let a=0;a!==s;++a)n.setTextureCube(t[a]||od,r[a])}function tv(e,t,n){let i=this.cache,s=t.length,r=ra(n,s);if(!Mt(i,r))e.uniform1iv(this.addr,r),St(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||rd,r[a])}function nv(e){switch(e){case 5126:return Ng;case 35664:return Fg;case 35665:return Og;case 35666:return Bg;case 35674:return Hg;case 35675:return Gg;case 35676:return Wg;case 5124:case 35670:return Vg;case 35667:case 35671:return jg;case 35668:case 35672:return Xg;case 35669:case 35673:return Zg;case 5125:return Kg;case 36294:return qg;case 36295:return Yg;case 36296:return Jg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return Qg;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return tv}}class ld{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ug(t.type)}}class hd{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nv(t.type)}}class cd{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var vl=/(\w+)(\])?(\[|\.)?/g;function Xc(e,t){e.seq.push(t),e.map[t.id]=t}function iv(e,t,n){let i=e.name,s=i.length;vl.lastIndex=0;while(!0){let r=vl.exec(i),a=vl.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l)o=o|0;if(h===void 0||h==="["&&a+2===s){Xc(n,h===void 0?new ld(o,e,t):new hd(o,e,t));break}else{let d=n.map[o];if(d===void 0)d=new cd(o),Xc(n,d);n=d}}}class Xs{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);iv(s,r,this)}}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Zc(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var sv=37297,rv=0;function av(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var Kc=new We;function ov(e){$e._getMatrix(Kc,$e.workingColorSpace,e);let t=`mat3( ${Kc.elements.map((n)=>n.toFixed(4))} )`;switch($e.getTransfer(e)){case No:return[t,"LinearTransferOETF"];case ft:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function qc(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+av(e.getShaderSource(t),o)}else return r}function lv(e,t){let n=ov(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function hv(e,t){let n;switch(t){case ec:n="Linear";break;case tc:n="Reinhard";break;case nc:n="Cineon";break;case ic:n="ACESFilmic";break;case rc:n="AgX";break;case ac:n="Neutral";break;case sc:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var sa=new D;function cv(){$e.getLuminanceCoefficients(sa);let e=sa.x.toFixed(4),t=sa.y.toFixed(4),n=sa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function dv(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function uv(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function fv(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function js(e){return e!==""}function Yc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Jc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var pv=/^[ \t]*#include +<([\w\d./]+)>/gm;function _l(e){return e.replace(pv,gv)}var mv=new Map;function gv(e,t){let n=je[t];if(n===void 0){let i=mv.get(t);if(i!==void 0)n=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw Error("Can not resolve #include <"+t+">")}return _l(n)}var vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $c(e){return e.replace(vv,_v)}function _v(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qc(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}function yv(e){let t="SHADOWMAP_TYPE_BASIC";if(e.shadowMapType===$a)t="SHADOWMAP_TYPE_PCF";else if(e.shadowMapType===zh)t="SHADOWMAP_TYPE_PCF_SOFT";else if(e.shadowMapType===Rn)t="SHADOWMAP_TYPE_VSM";return t}function bv(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Yi:case pi:t="ENVMAP_TYPE_CUBE";break;case Rs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function xv(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case pi:t="ENVMAP_MODE_REFRACTION";break}return t}function wv(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Jh:t="ENVMAP_BLENDING_MULTIPLY";break;case $h:t="ENVMAP_BLENDING_MIX";break;case Qh:t="ENVMAP_BLENDING_ADD";break}return t}function Mv(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function Sv(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=yv(n),h=bv(n),c=xv(n),d=wv(n),u=Mv(n),m=dv(n),v=uv(r),y=s.createProgram(),f,p,A=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(js).join(`
`),f.length>0)f+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(js).join(`
`),p.length>0)p+=`
`}else f=[Qc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),p=[Qc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Mn?"#define TONE_MAPPING":"",n.toneMapping!==Mn?je.tonemapping_pars_fragment:"",n.toneMapping!==Mn?hv("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,lv("linearToOutputTexel",n.outputColorSpace),cv(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(js).join(`
`);if(a=_l(a),a=Yc(a,n),a=Jc(a,n),o=_l(o),o=Yc(o,n),o=Jc(o,n),a=$c(a),o=$c(o),n.isRawShaderMaterial!==!0)A=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,p=["#define varying in",n.glslVersion===Oo?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Oo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let w=A+f+a,S=A+p+o,P=Zc(s,s.VERTEX_SHADER,w),k=Zc(s,s.FRAGMENT_SHADER,S);if(s.attachShader(y,P),s.attachShader(y,k),n.index0AttributeName!==void 0)s.bindAttribLocation(y,0,n.index0AttributeName);else if(n.morphTargets===!0)s.bindAttribLocation(y,0,"position");s.linkProgram(y);function C(E){if(e.debug.checkShaderErrors){let L=s.getProgramInfoLog(y)||"",W=s.getShaderInfoLog(P)||"",B=s.getShaderInfoLog(k)||"",X=L.trim(),V=W.trim(),Q=B.trim(),G=!0,z=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,y,P,k);else{let J=qc(s,P,"vertex"),ie=qc(s,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+X+`
`+J+`
`+ie)}else if(X!=="")console.warn("THREE.WebGLProgram: Program Info Log:",X);else if(V===""||Q==="")z=!1;if(z)E.diagnostics={runnable:G,programLog:X,vertexShader:{log:V,prefix:f},fragmentShader:{log:Q,prefix:p}}}s.deleteShader(P),s.deleteShader(k),I=new Xs(s,y),b=fv(s,y)}let I;this.getUniforms=function(){if(I===void 0)C(this);return I};let b;this.getAttributes=function(){if(b===void 0)C(this);return b};let _=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(_===!1)_=s.getProgramParameter(y,sv);return _},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=rv++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=P,this.fragmentShader=k,this}var Tv=0;class dd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let{vertexShader:t,fragmentShader:n}=e,i=this._getShaderStage(t),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);if(r.has(i)===!1)r.add(i),i.usedTimes++;if(r.has(s)===!1)r.add(s),s.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new ud(e),t.set(e,n);return n}}class ud{constructor(e){this.id=Tv++,this.code=e,this.usedTimes=0}}function Ev(e,t,n,i,s,r,a){let o=new Os,l=new dd,h=new Set,c=[],{logarithmicDepthBuffer:d,vertexTextures:u,precision:m}=s,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){if(h.add(b),b===0)return"uv";return`uv${b}`}function f(b,_,E,L,W){let B=L.fog,X=W.geometry,V=b.isMeshStandardMaterial?L.environment:null,Q=(b.isMeshStandardMaterial?n:t).get(b.envMap||V),G=!!Q&&Q.mapping===Rs?Q.image.height:null,z=v[b.type];if(b.precision!==null){if(m=s.getMaxPrecision(b.precision),m!==b.precision)console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead.")}let J=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ie=J!==void 0?J.length:0,fe=0;if(X.morphAttributes.position!==void 0)fe=1;if(X.morphAttributes.normal!==void 0)fe=2;if(X.morphAttributes.color!==void 0)fe=3;let _e,we,H,N;if(z){let rt=zn[z];_e=rt.vertexShader,we=rt.fragmentShader}else _e=b.vertexShader,we=b.fragmentShader,l.update(b),H=l.getVertexShaderID(b),N=l.getFragmentShaderID(b);let K=e.getRenderTarget(),se=e.state.buffers.depth.getReversed(),ce=W.isInstancedMesh===!0,ae=W.isBatchedMesh===!0,de=!!b.map,M=!!b.matcap,me=!!Q,ve=!!b.aoMap,Ce=!!b.lightMap,Se=!!b.bumpMap,Ve=!!b.normalMap,q=!!b.displacementMap,te=!!b.emissiveMap,Ue=!!b.metalnessMap,Xe=!!b.roughnessMap,tt=b.anisotropy>0,T=b.clearcoat>0,g=b.dispersion>0,O=b.iridescence>0,ee=b.sheen>0,re=b.transmission>0,Y=tt&&!!b.anisotropyMap,Te=T&&!!b.clearcoatMap,ue=T&&!!b.clearcoatNormalMap,Pe=T&&!!b.clearcoatRoughnessMap,Oe=O&&!!b.iridescenceMap,he=O&&!!b.iridescenceThicknessMap,xe=ee&&!!b.sheenColorMap,De=ee&&!!b.sheenRoughnessMap,ze=!!b.specularMap,Me=!!b.specularColorMap,Ze=!!b.specularIntensityMap,R=re&&!!b.transmissionMap,ye=re&&!!b.thicknessMap,pe=!!b.gradientMap,Ae=!!b.alphaMap,oe=b.alphaTest>0,ne=!!b.alphaHash,Re=!!b.extensions,He=Mn;if(b.toneMapped){if(K===null||K.isXRRenderTarget===!0)He=e.toneMapping}let dt={shaderID:z,shaderType:b.type,shaderName:b.name,vertexShader:_e,fragmentShader:we,defines:b.defines,customVertexShaderID:H,customFragmentShaderID:N,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:ae,batchingColor:ae&&W._colorsTexture!==null,instancing:ce,instancingColor:ce&&W.instanceColor!==null,instancingMorph:ce&&W.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:K===null?e.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ls,alphaToCoverage:!!b.alphaToCoverage,map:de,matcap:M,envMap:me,envMapMode:me&&Q.mapping,envMapCubeUVHeight:G,aoMap:ve,lightMap:Ce,bumpMap:Se,normalMap:Ve,displacementMap:u&&q,emissiveMap:te,normalMapObjectSpace:Ve&&b.normalMapType===bc,normalMapTangentSpace:Ve&&b.normalMapType===yc,metalnessMap:Ue,roughnessMap:Xe,anisotropy:tt,anisotropyMap:Y,clearcoat:T,clearcoatMap:Te,clearcoatNormalMap:ue,clearcoatRoughnessMap:Pe,dispersion:g,iridescence:O,iridescenceMap:Oe,iridescenceThicknessMap:he,sheen:ee,sheenColorMap:xe,sheenRoughnessMap:De,specularMap:ze,specularColorMap:Me,specularIntensityMap:Ze,transmission:re,transmissionMap:R,thicknessMap:ye,gradientMap:pe,opaque:b.transparent===!1&&b.blending===As&&b.alphaToCoverage===!1,alphaMap:Ae,alphaTest:oe,alphaHash:ne,combine:b.combine,mapUv:de&&y(b.map.channel),aoMapUv:ve&&y(b.aoMap.channel),lightMapUv:Ce&&y(b.lightMap.channel),bumpMapUv:Se&&y(b.bumpMap.channel),normalMapUv:Ve&&y(b.normalMap.channel),displacementMapUv:q&&y(b.displacementMap.channel),emissiveMapUv:te&&y(b.emissiveMap.channel),metalnessMapUv:Ue&&y(b.metalnessMap.channel),roughnessMapUv:Xe&&y(b.roughnessMap.channel),anisotropyMapUv:Y&&y(b.anisotropyMap.channel),clearcoatMapUv:Te&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:ue&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:he&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:De&&y(b.sheenRoughnessMap.channel),specularMapUv:ze&&y(b.specularMap.channel),specularColorMapUv:Me&&y(b.specularColorMap.channel),specularIntensityMapUv:Ze&&y(b.specularIntensityMap.channel),transmissionMapUv:R&&y(b.transmissionMap.channel),thicknessMapUv:ye&&y(b.thicknessMap.channel),alphaMapUv:Ae&&y(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Ve||tt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!X.attributes.uv&&(de||Ae),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:se,skinning:W.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:fe,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:e.shadowMap.enabled&&E.length>0,shadowMapType:e.shadowMap.type,toneMapping:He,decodeVideoTexture:de&&b.map.isVideoTexture===!0&&$e.getTransfer(b.map.colorSpace)===ft,decodeVideoTextureEmissive:te&&b.emissiveMap.isVideoTexture===!0&&$e.getTransfer(b.emissiveMap.colorSpace)===ft,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===It,flipSided:b.side===an,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Re&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&b.extensions.multiDraw===!0||ae)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return dt.vertexUv1s=h.has(1),dt.vertexUv2s=h.has(2),dt.vertexUv3s=h.has(3),h.clear(),dt}function p(b){let _=[];if(b.shaderID)_.push(b.shaderID);else _.push(b.customVertexShaderID),_.push(b.customFragmentShaderID);if(b.defines!==void 0)for(let E in b.defines)_.push(E),_.push(b.defines[E]);if(b.isRawShaderMaterial===!1)A(_,b),w(_,b),_.push(e.outputColorSpace);return _.push(b.customProgramCacheKey),_.join()}function A(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function w(b,_){if(o.disableAll(),_.supportsVertexTextures)o.enable(0);if(_.instancing)o.enable(1);if(_.instancingColor)o.enable(2);if(_.instancingMorph)o.enable(3);if(_.matcap)o.enable(4);if(_.envMap)o.enable(5);if(_.normalMapObjectSpace)o.enable(6);if(_.normalMapTangentSpace)o.enable(7);if(_.clearcoat)o.enable(8);if(_.iridescence)o.enable(9);if(_.alphaTest)o.enable(10);if(_.vertexColors)o.enable(11);if(_.vertexAlphas)o.enable(12);if(_.vertexUv1s)o.enable(13);if(_.vertexUv2s)o.enable(14);if(_.vertexUv3s)o.enable(15);if(_.vertexTangents)o.enable(16);if(_.anisotropy)o.enable(17);if(_.alphaHash)o.enable(18);if(_.batching)o.enable(19);if(_.dispersion)o.enable(20);if(_.batchingColor)o.enable(21);if(_.gradientMap)o.enable(22);if(b.push(o.mask),o.disableAll(),_.fog)o.enable(0);if(_.useFog)o.enable(1);if(_.flatShading)o.enable(2);if(_.logarithmicDepthBuffer)o.enable(3);if(_.reversedDepthBuffer)o.enable(4);if(_.skinning)o.enable(5);if(_.morphTargets)o.enable(6);if(_.morphNormals)o.enable(7);if(_.morphColors)o.enable(8);if(_.premultipliedAlpha)o.enable(9);if(_.shadowMapEnabled)o.enable(10);if(_.doubleSided)o.enable(11);if(_.flipSided)o.enable(12);if(_.useDepthPacking)o.enable(13);if(_.dithering)o.enable(14);if(_.transmission)o.enable(15);if(_.sheen)o.enable(16);if(_.opaque)o.enable(17);if(_.pointsUvs)o.enable(18);if(_.decodeVideoTexture)o.enable(19);if(_.decodeVideoTextureEmissive)o.enable(20);if(_.alphaToCoverage)o.enable(21);b.push(o.mask)}function S(b){let _=v[b.type],E;if(_){let L=zn[_];E=Pc.clone(L.uniforms)}else E=b.uniforms;return E}function P(b,_){let E;for(let L=0,W=c.length;L<W;L++){let B=c[L];if(B.cacheKey===_){E=B,++E.usedTimes;break}}if(E===void 0)E=new Sv(e,_,b,r),c.push(E);return E}function k(b){if(--b.usedTimes===0){let _=c.indexOf(b);c[_]=c[c.length-1],c.pop(),b.destroy()}}function C(b){l.remove(b)}function I(){l.dispose()}return{getParameters:f,getProgramCacheKey:p,getUniforms:S,acquireProgram:P,releaseProgram:k,releaseShaderCache:C,programs:c,dispose:I}}function Av(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function kv(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function ed(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function td(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(d,u,m,v,y,f){let p=e[t];if(p===void 0)p={id:d.id,object:d,geometry:u,material:m,groupOrder:v,renderOrder:d.renderOrder,z:y,group:f},e[t]=p;else p.id=d.id,p.object=d,p.geometry=u,p.material=m,p.groupOrder=v,p.renderOrder=d.renderOrder,p.z=y,p.group=f;return t++,p}function o(d,u,m,v,y,f){let p=a(d,u,m,v,y,f);if(m.transmission>0)i.push(p);else if(m.transparent===!0)s.push(p);else n.push(p)}function l(d,u,m,v,y,f){let p=a(d,u,m,v,y,f);if(m.transmission>0)i.unshift(p);else if(m.transparent===!0)s.unshift(p);else n.unshift(p)}function h(d,u){if(n.length>1)n.sort(d||kv);if(i.length>1)i.sort(u||ed);if(s.length>1)s.sort(u||ed)}function c(){for(let d=t,u=e.length;d<u;d++){let m=e[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:c,sort:h}}function Rv(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new td,e.set(i,[a]);else if(s>=r.length)a=new td,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function Cv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new D,color:new qe};break;case"SpotLight":n={position:new D,direction:new D,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new D,color:new qe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new D,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":n={color:new qe,position:new D,halfWidth:new D,halfHeight:new D};break}return e[t.id]=n,n}}}function Pv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var Dv=0;function zv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Iv(e){let t=new Cv,n=Pv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new D);let s=new D,r=new ot,a=new ot;function o(h){let c=0,d=0,u=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let m=0,v=0,y=0,f=0,p=0,A=0,w=0,S=0,P=0,k=0,C=0;h.sort(zv);for(let b=0,_=h.length;b<_;b++){let E=h[b],{color:L,intensity:W,distance:B}=E,X=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)c+=L.r*W,d+=L.g*W,u+=L.b*W;else if(E.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(E.sh.coefficients[V],W);C++}else if(E.isDirectionalLight){let V=t.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let Q=E.shadow,G=n.get(E);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,i.directionalShadow[m]=G,i.directionalShadowMap[m]=X,i.directionalShadowMatrix[m]=E.shadow.matrix,A++}i.directional[m]=V,m++}else if(E.isSpotLight){let V=t.get(E);V.position.setFromMatrixPosition(E.matrixWorld),V.color.copy(L).multiplyScalar(W),V.distance=B,V.coneCos=Math.cos(E.angle),V.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),V.decay=E.decay,i.spot[y]=V;let Q=E.shadow;if(E.map){if(i.spotLightMap[P]=E.map,P++,Q.updateMatrices(E),E.castShadow)k++}if(i.spotLightMatrix[y]=Q.matrix,E.castShadow){let G=n.get(E);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,i.spotShadow[y]=G,i.spotShadowMap[y]=X,S++}y++}else if(E.isRectAreaLight){let V=t.get(E);V.color.copy(L).multiplyScalar(W),V.halfWidth.set(E.width*0.5,0,0),V.halfHeight.set(0,E.height*0.5,0),i.rectArea[f]=V,f++}else if(E.isPointLight){let V=t.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),V.distance=E.distance,V.decay=E.decay,E.castShadow){let Q=E.shadow,G=n.get(E);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,G.shadowCameraNear=Q.camera.near,G.shadowCameraFar=Q.camera.far,i.pointShadow[v]=G,i.pointShadowMap[v]=X,i.pointShadowMatrix[v]=E.shadow.matrix,w++}i.point[v]=V,v++}else if(E.isHemisphereLight){let V=t.get(E);V.skyColor.copy(E.color).multiplyScalar(W),V.groundColor.copy(E.groundColor).multiplyScalar(W),i.hemi[p]=V,p++}}if(f>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2;else i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2;i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=u;let I=i.hash;if(I.directionalLength!==m||I.pointLength!==v||I.spotLength!==y||I.rectAreaLength!==f||I.hemiLength!==p||I.numDirectionalShadows!==A||I.numPointShadows!==w||I.numSpotShadows!==S||I.numSpotMaps!==P||I.numLightProbes!==C)i.directional.length=m,i.spot.length=y,i.rectArea.length=f,i.point.length=v,i.hemi.length=p,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=S+P-k,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=k,i.numLightProbes=C,I.directionalLength=m,I.pointLength=v,I.spotLength=y,I.rectAreaLength=f,I.hemiLength=p,I.numDirectionalShadows=A,I.numPointShadows=w,I.numSpotShadows=S,I.numSpotMaps=P,I.numLightProbes=C,i.version=Dv++}function l(h,c){let d=0,u=0,m=0,v=0,y=0,f=c.matrixWorldInverse;for(let p=0,A=h.length;p<A;p++){let w=h[p];if(w.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(f),d++}else if(w.isSpotLight){let S=i.spot[m];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(f),S.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(f),m++}else if(w.isRectAreaLight){let S=i.rectArea[v];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(f),a.identity(),r.copy(w.matrixWorld),r.premultiply(f),a.extractRotation(r),S.halfWidth.set(w.width*0.5,0,0),S.halfHeight.set(0,w.height*0.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),v++}else if(w.isPointLight){let S=i.point[u];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(f),u++}else if(w.isHemisphereLight){let S=i.hemi[y];S.direction.setFromMatrixPosition(w.matrixWorld),S.direction.transformDirection(f),y++}}}return{setup:o,setupView:l,state:i}}function nd(e){let t=new Iv(e),n=[],i=[];function s(c){h.camera=c,n.length=0,i.length=0}function r(c){n.push(c)}function a(c){i.push(c)}function o(){t.setup(n)}function l(c){t.setupView(n,c)}let h={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Lv(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new nd(e),t.set(s,[o]);else if(r>=a.length)o=new nd(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var Uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nv=`uniform sampler2D shadow_pass;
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
}`;function Fv(e,t,n){let i=new qr,s=new Ge,r=new Ge,a=new bt,o=new qo({depthPacking:_c}),l=new Yo,h={},c=n.maxTextureSize,d={[ei]:an,[an]:ei,[It]:It},u=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:Uv,fragmentShader:Nv}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let v=new Yt;v.setAttribute("position",new nt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let y=new wt(v,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$a;let p=this.type;this.render=function(k,C,I){if(f.enabled===!1)return;if(f.autoUpdate===!1&&f.needsUpdate===!1)return;if(k.length===0)return;let b=e.getRenderTarget(),_=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),L=e.state;if(L.setBlending(ti),L.buffers.depth.getReversed()===!0)L.buffers.color.setClear(0,0,0,0);else L.buffers.color.setClear(1,1,1,1);L.buffers.depth.setTest(!0),L.setScissorTest(!1);let W=p!==Rn&&this.type===Rn,B=p===Rn&&this.type!==Rn;for(let X=0,V=k.length;X<V;X++){let Q=k[X],G=Q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let z=G.getFrameExtents();if(s.multiply(z),r.copy(G.mapSize),s.x>c||s.y>c){if(s.x>c)r.x=Math.floor(c/z.x),s.x=r.x*z.x,G.mapSize.x=r.x;if(s.y>c)r.y=Math.floor(c/z.y),s.y=r.y*z.y,G.mapSize.y=r.y}if(G.map===null||W===!0||B===!0){let ie=this.type!==Rn?{minFilter:Qi,magFilter:Qi}:{};if(G.map!==null)G.map.dispose();G.map=new Gn(s.x,s.y,ie),G.map.texture.name=Q.name+".shadowMap",G.camera.updateProjectionMatrix()}e.setRenderTarget(G.map),e.clear();let J=G.getViewportCount();for(let ie=0;ie<J;ie++){let fe=G.getViewport(ie);a.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),L.viewport(a),G.updateMatrices(Q,ie),i=G.getFrustum(),S(C,I,G.camera,Q,this.type)}if(G.isPointLightShadow!==!0&&this.type===Rn)A(G,I);G.needsUpdate=!1}p=this.type,f.needsUpdate=!1,e.setRenderTarget(b,_,E)};function A(k,C){let I=t.update(y);if(u.defines.VSM_SAMPLES!==k.blurSamples)u.defines.VSM_SAMPLES=k.blurSamples,m.defines.VSM_SAMPLES=k.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0;if(k.mapPass===null)k.mapPass=new Gn(s.x,s.y);u.uniforms.shadow_pass.value=k.map.texture,u.uniforms.resolution.value=k.mapSize,u.uniforms.radius.value=k.radius,e.setRenderTarget(k.mapPass),e.clear(),e.renderBufferDirect(C,null,I,u,y,null),m.uniforms.shadow_pass.value=k.mapPass.texture,m.uniforms.resolution.value=k.mapSize,m.uniforms.radius.value=k.radius,e.setRenderTarget(k.map),e.clear(),e.renderBufferDirect(C,null,I,m,y,null)}function w(k,C,I,b){let _=null,E=I.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(E!==void 0)_=E;else if(_=I.isPointLight===!0?l:o,e.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let L=_.uuid,W=C.uuid,B=h[L];if(B===void 0)B={},h[L]=B;let X=B[W];if(X===void 0)X=_.clone(),B[W]=X,C.addEventListener("dispose",P);_=X}if(_.visible=C.visible,_.wireframe=C.wireframe,b===Rn)_.side=C.shadowSide!==null?C.shadowSide:C.side;else _.side=C.shadowSide!==null?C.shadowSide:d[C.side];if(_.alphaMap=C.alphaMap,_.alphaTest=C.alphaToCoverage===!0?0.5:C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,I.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let L=e.properties.get(_);L.light=I}return _}function S(k,C,I,b,_){if(k.visible===!1)return;if(k.layers.test(C.layers)&&(k.isMesh||k.isLine||k.isPoints)){if((k.castShadow||k.receiveShadow&&_===Rn)&&(!k.frustumCulled||i.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,k.matrixWorld);let W=t.update(k),B=k.material;if(Array.isArray(B)){let X=W.groups;for(let V=0,Q=X.length;V<Q;V++){let G=X[V],z=B[G.materialIndex];if(z&&z.visible){let J=w(k,z,b,_);k.onBeforeShadow(e,k,C,I,W,J,G),e.renderBufferDirect(I,null,W,J,k,G),k.onAfterShadow(e,k,C,I,W,J,G)}}}else if(B.visible){let X=w(k,B,b,_);k.onBeforeShadow(e,k,C,I,W,X,null),e.renderBufferDirect(I,null,W,X,k,null),k.onAfterShadow(e,k,C,I,W,X,null)}}}let L=k.children;for(let W=0,B=L.length;W<B;W++)S(L[W],C,I,b,_)}function P(k){k.target.removeEventListener("dispose",P);for(let I in h){let b=h[I],_=k.target.uuid;if(_ in b)b[_].dispose(),delete b[_]}}}var Ov={[Cr]:Pr,[Dr]:qi,[zr]:Lr,[ks]:Ir,[Pr]:Cr,[qi]:Dr,[Lr]:zr,[Ir]:ks};function Bv(e,t){function n(){let R=!1,ye=new bt,pe=null,Ae=new bt(0,0,0,0);return{setMask:function(oe){if(pe!==oe&&!R)e.colorMask(oe,oe,oe,oe),pe=oe},setLocked:function(oe){R=oe},setClear:function(oe,ne,Re,He,dt){if(dt===!0)oe*=He,ne*=He,Re*=He;if(ye.set(oe,ne,Re,He),Ae.equals(ye)===!1)e.clearColor(oe,ne,Re,He),Ae.copy(ye)},reset:function(){R=!1,pe=null,Ae.set(-1,0,0,0)}}}function i(){let R=!1,ye=!1,pe=null,Ae=null,oe=null;return{setReversed:function(ne){if(ye!==ne){let Re=t.get("EXT_clip_control");if(ne)Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT);else Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT);ye=ne;let He=oe;oe=null,this.setClear(He)}},getReversed:function(){return ye},setTest:function(ne){if(ne)K(e.DEPTH_TEST);else se(e.DEPTH_TEST)},setMask:function(ne){if(pe!==ne&&!R)e.depthMask(ne),pe=ne},setFunc:function(ne){if(ye)ne=Ov[ne];if(Ae!==ne){switch(ne){case Cr:e.depthFunc(e.NEVER);break;case Pr:e.depthFunc(e.ALWAYS);break;case Dr:e.depthFunc(e.LESS);break;case ks:e.depthFunc(e.LEQUAL);break;case zr:e.depthFunc(e.EQUAL);break;case Ir:e.depthFunc(e.GEQUAL);break;case qi:e.depthFunc(e.GREATER);break;case Lr:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Ae=ne}},setLocked:function(ne){R=ne},setClear:function(ne){if(oe!==ne){if(ye)ne=1-ne;e.clearDepth(ne),oe=ne}},reset:function(){R=!1,pe=null,Ae=null,oe=null,ye=!1}}}function s(){let R=!1,ye=null,pe=null,Ae=null,oe=null,ne=null,Re=null,He=null,dt=null;return{setTest:function(rt){if(!R)if(rt)K(e.STENCIL_TEST);else se(e.STENCIL_TEST)},setMask:function(rt){if(ye!==rt&&!R)e.stencilMask(rt),ye=rt},setFunc:function(rt,An,kn){if(pe!==rt||Ae!==An||oe!==kn)e.stencilFunc(rt,An,kn),pe=rt,Ae=An,oe=kn},setOp:function(rt,An,kn){if(ne!==rt||Re!==An||He!==kn)e.stencilOp(rt,An,kn),ne=rt,Re=An,He=kn},setLocked:function(rt){R=rt},setClear:function(rt){if(dt!==rt)e.clearStencil(rt),dt=rt},reset:function(){R=!1,ye=null,pe=null,Ae=null,oe=null,ne=null,Re=null,He=null,dt=null}}}let r=new n,a=new i,o=new s,l=new WeakMap,h=new WeakMap,c={},d={},u=new WeakMap,m=[],v=null,y=!1,f=null,p=null,A=null,w=null,S=null,P=null,k=null,C=new qe(0,0,0),I=0,b=!1,_=null,E=null,L=null,W=null,B=null,X=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Q=0,G=e.getParameter(e.VERSION);if(G.indexOf("WebGL")!==-1)Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=Q>=1;else if(G.indexOf("OpenGL ES")!==-1)Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=Q>=2;let z=null,J={},ie=e.getParameter(e.SCISSOR_BOX),fe=e.getParameter(e.VIEWPORT),_e=new bt().fromArray(ie),we=new bt().fromArray(fe);function H(R,ye,pe,Ae){let oe=new Uint8Array(4),ne=e.createTexture();e.bindTexture(R,ne),e.texParameteri(R,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(R,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Re=0;Re<pe;Re++)if(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)e.texImage3D(ye,0,e.RGBA,1,1,Ae,0,e.RGBA,e.UNSIGNED_BYTE,oe);else e.texImage2D(ye+Re,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,oe);return ne}let N={};N[e.TEXTURE_2D]=H(e.TEXTURE_2D,e.TEXTURE_2D,1),N[e.TEXTURE_CUBE_MAP]=H(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[e.TEXTURE_2D_ARRAY]=H(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),N[e.TEXTURE_3D]=H(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(e.DEPTH_TEST),a.setFunc(ks),Se(!1),Ve(Ja),K(e.CULL_FACE),ve(ti);function K(R){if(c[R]!==!0)e.enable(R),c[R]=!0}function se(R){if(c[R]!==!1)e.disable(R),c[R]=!1}function ce(R,ye){if(d[R]!==ye){if(e.bindFramebuffer(R,ye),d[R]=ye,R===e.DRAW_FRAMEBUFFER)d[e.FRAMEBUFFER]=ye;if(R===e.FRAMEBUFFER)d[e.DRAW_FRAMEBUFFER]=ye;return!0}return!1}function ae(R,ye){let pe=m,Ae=!1;if(R){if(pe=u.get(ye),pe===void 0)pe=[],u.set(ye,pe);let oe=R.textures;if(pe.length!==oe.length||pe[0]!==e.COLOR_ATTACHMENT0){for(let ne=0,Re=oe.length;ne<Re;ne++)pe[ne]=e.COLOR_ATTACHMENT0+ne;pe.length=oe.length,Ae=!0}}else if(pe[0]!==e.BACK)pe[0]=e.BACK,Ae=!0;if(Ae)e.drawBuffers(pe)}function de(R){if(v!==R)return e.useProgram(R),v=R,!0;return!1}let M={[Ki]:e.FUNC_ADD,[Ih]:e.FUNC_SUBTRACT,[Lh]:e.FUNC_REVERSE_SUBTRACT};M[Uh]=e.MIN,M[Nh]=e.MAX;let me={[Fh]:e.ZERO,[kr]:e.ONE,[Oh]:e.SRC_COLOR,[Hh]:e.SRC_ALPHA,[Xh]:e.SRC_ALPHA_SATURATE,[Vh]:e.DST_COLOR,[Gh]:e.DST_ALPHA,[Bh]:e.ONE_MINUS_SRC_COLOR,[Rr]:e.ONE_MINUS_SRC_ALPHA,[jh]:e.ONE_MINUS_DST_COLOR,[Wh]:e.ONE_MINUS_DST_ALPHA,[Zh]:e.CONSTANT_COLOR,[Kh]:e.ONE_MINUS_CONSTANT_COLOR,[qh]:e.CONSTANT_ALPHA,[Yh]:e.ONE_MINUS_CONSTANT_ALPHA};function ve(R,ye,pe,Ae,oe,ne,Re,He,dt,rt){if(R===ti){if(y===!0)se(e.BLEND),y=!1;return}if(y===!1)K(e.BLEND),y=!0;if(R!==Ar){if(R!==f||rt!==b){if(p!==Ki||S!==Ki)e.blendEquation(e.FUNC_ADD),p=Ki,S=Ki;if(rt)switch(R){case As:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Qa:e.blendFunc(e.ONE,e.ONE);break;case eo:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case to:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case As:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Qa:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case eo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case to:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}A=null,w=null,P=null,k=null,C.set(0,0,0),I=0,f=R,b=rt}return}if(oe=oe||ye,ne=ne||pe,Re=Re||Ae,ye!==p||oe!==S)e.blendEquationSeparate(M[ye],M[oe]),p=ye,S=oe;if(pe!==A||Ae!==w||ne!==P||Re!==k)e.blendFuncSeparate(me[pe],me[Ae],me[ne],me[Re]),A=pe,w=Ae,P=ne,k=Re;if(He.equals(C)===!1||dt!==I)e.blendColor(He.r,He.g,He.b,dt),C.copy(He),I=dt;f=R,b=!1}function Ce(R,ye){R.side===It?se(e.CULL_FACE):K(e.CULL_FACE);let pe=R.side===an;if(ye)pe=!pe;Se(pe),R.blending===As&&R.transparent===!1?ve(ti):ve(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let Ae=R.stencilWrite;if(o.setTest(Ae),Ae)o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass);te(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?K(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)}function Se(R){if(_!==R){if(R)e.frontFace(e.CW);else e.frontFace(e.CCW);_=R}}function Ve(R){if(R!==Ph){if(K(e.CULL_FACE),R!==E)if(R===Ja)e.cullFace(e.BACK);else if(R===Dh)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else se(e.CULL_FACE);E=R}function q(R){if(R!==L){if(V)e.lineWidth(R);L=R}}function te(R,ye,pe){if(R){if(K(e.POLYGON_OFFSET_FILL),W!==ye||B!==pe)e.polygonOffset(ye,pe),W=ye,B=pe}else se(e.POLYGON_OFFSET_FILL)}function Ue(R){if(R)K(e.SCISSOR_TEST);else se(e.SCISSOR_TEST)}function Xe(R){if(R===void 0)R=e.TEXTURE0+X-1;if(z!==R)e.activeTexture(R),z=R}function tt(R,ye,pe){if(pe===void 0)if(z===null)pe=e.TEXTURE0+X-1;else pe=z;let Ae=J[pe];if(Ae===void 0)Ae={type:void 0,texture:void 0},J[pe]=Ae;if(Ae.type!==R||Ae.texture!==ye){if(z!==pe)e.activeTexture(pe),z=pe;e.bindTexture(R,ye||N[R]),Ae.type=R,Ae.texture=ye}}function T(){let R=J[z];if(R!==void 0&&R.type!==void 0)e.bindTexture(R.type,null),R.type=void 0,R.texture=void 0}function g(){try{e.compressedTexImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function O(){try{e.compressedTexImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ee(){try{e.texSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function re(){try{e.texSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Y(){try{e.compressedTexSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Te(){try{e.compressedTexSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ue(){try{e.texStorage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Pe(){try{e.texStorage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Oe(){try{e.texImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function he(){try{e.texImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function xe(R){if(_e.equals(R)===!1)e.scissor(R.x,R.y,R.z,R.w),_e.copy(R)}function De(R){if(we.equals(R)===!1)e.viewport(R.x,R.y,R.z,R.w),we.copy(R)}function ze(R,ye){let pe=h.get(ye);if(pe===void 0)pe=new WeakMap,h.set(ye,pe);let Ae=pe.get(R);if(Ae===void 0)Ae=e.getUniformBlockIndex(ye,R.name),pe.set(R,Ae)}function Me(R,ye){let Ae=h.get(ye).get(R);if(l.get(ye)!==Ae)e.uniformBlockBinding(ye,Ae,R.__bindingPointIndex),l.set(ye,Ae)}function Ze(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),c={},z=null,J={},d={},u=new WeakMap,m=[],v=null,y=!1,f=null,p=null,A=null,w=null,S=null,P=null,k=null,C=new qe(0,0,0),I=0,b=!1,_=null,E=null,L=null,W=null,B=null,_e.set(0,0,e.canvas.width,e.canvas.height),we.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:K,disable:se,bindFramebuffer:ce,drawBuffers:ae,useProgram:de,setBlending:ve,setMaterial:Ce,setFlipSided:Se,setCullFace:Ve,setLineWidth:q,setPolygonOffset:te,setScissorTest:Ue,activeTexture:Xe,bindTexture:tt,unbindTexture:T,compressedTexImage2D:g,compressedTexImage3D:O,texImage2D:Oe,texImage3D:he,updateUBOMapping:ze,uniformBlockBinding:Me,texStorage2D:ue,texStorage3D:Pe,texSubImage2D:ee,texSubImage3D:re,compressedTexSubImage2D:Y,compressedTexSubImage3D:Te,scissor:xe,viewport:De,reset:Ze}}function Hv(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ge,c=new WeakMap,d,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function v(T,g){return m?new OffscreenCanvas(T,g):Xi("canvas")}function y(T,g,O){let ee=1,re=tt(T);if(re.width>O||re.height>O)ee=O/Math.max(re.width,re.height);if(ee<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let Y=Math.floor(ee*re.width),Te=Math.floor(ee*re.height);if(d===void 0)d=v(Y,Te);let ue=g?v(Y,Te):d;return ue.width=Y,ue.height=Te,ue.getContext("2d").drawImage(T,0,0,Y,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+Y+"x"+Te+")."),ue}else{if("data"in T)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+").");return T}return T}function f(T){return T.generateMipmaps}function p(T){e.generateMipmap(T)}function A(T){if(T.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(T.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function w(T,g,O,ee,re=!1){if(T!==null){if(e[T]!==void 0)return e[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Y=g;if(g===e.RED){if(O===e.FLOAT)Y=e.R32F;if(O===e.HALF_FLOAT)Y=e.R16F;if(O===e.UNSIGNED_BYTE)Y=e.R8}if(g===e.RED_INTEGER){if(O===e.UNSIGNED_BYTE)Y=e.R8UI;if(O===e.UNSIGNED_SHORT)Y=e.R16UI;if(O===e.UNSIGNED_INT)Y=e.R32UI;if(O===e.BYTE)Y=e.R8I;if(O===e.SHORT)Y=e.R16I;if(O===e.INT)Y=e.R32I}if(g===e.RG){if(O===e.FLOAT)Y=e.RG32F;if(O===e.HALF_FLOAT)Y=e.RG16F;if(O===e.UNSIGNED_BYTE)Y=e.RG8}if(g===e.RG_INTEGER){if(O===e.UNSIGNED_BYTE)Y=e.RG8UI;if(O===e.UNSIGNED_SHORT)Y=e.RG16UI;if(O===e.UNSIGNED_INT)Y=e.RG32UI;if(O===e.BYTE)Y=e.RG8I;if(O===e.SHORT)Y=e.RG16I;if(O===e.INT)Y=e.RG32I}if(g===e.RGB_INTEGER){if(O===e.UNSIGNED_BYTE)Y=e.RGB8UI;if(O===e.UNSIGNED_SHORT)Y=e.RGB16UI;if(O===e.UNSIGNED_INT)Y=e.RGB32UI;if(O===e.BYTE)Y=e.RGB8I;if(O===e.SHORT)Y=e.RGB16I;if(O===e.INT)Y=e.RGB32I}if(g===e.RGBA_INTEGER){if(O===e.UNSIGNED_BYTE)Y=e.RGBA8UI;if(O===e.UNSIGNED_SHORT)Y=e.RGBA16UI;if(O===e.UNSIGNED_INT)Y=e.RGBA32UI;if(O===e.BYTE)Y=e.RGBA8I;if(O===e.SHORT)Y=e.RGBA16I;if(O===e.INT)Y=e.RGBA32I}if(g===e.RGB){if(O===e.UNSIGNED_INT_5_9_9_9_REV)Y=e.RGB9_E5;if(O===e.UNSIGNED_INT_10F_11F_11F_REV)Y=e.R11F_G11F_B10F}if(g===e.RGBA){let Te=re?No:$e.getTransfer(ee);if(O===e.FLOAT)Y=e.RGBA32F;if(O===e.HALF_FLOAT)Y=e.RGBA16F;if(O===e.UNSIGNED_BYTE)Y=Te===ft?e.SRGB8_ALPHA8:e.RGBA8;if(O===e.UNSIGNED_SHORT_4_4_4_4)Y=e.RGBA4;if(O===e.UNSIGNED_SHORT_5_5_5_1)Y=e.RGB5_A1}if(Y===e.R16F||Y===e.R32F||Y===e.RG16F||Y===e.RG32F||Y===e.RGBA16F||Y===e.RGBA32F)t.get("EXT_color_buffer_float");return Y}function S(T,g){let O;if(T){if(g===null||g===ts||g===ns)O=e.DEPTH24_STENCIL8;else if(g===Pn)O=e.DEPTH32F_STENCIL8;else if(g===Ps)O=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(g===null||g===ts||g===ns)O=e.DEPTH_COMPONENT24;else if(g===Pn)O=e.DEPTH_COMPONENT32F;else if(g===Ps)O=e.DEPTH_COMPONENT16;return O}function P(T,g){if(f(T)===!0||T.isFramebufferTexture&&T.minFilter!==Qi&&T.minFilter!==Cn)return Math.log2(Math.max(g.width,g.height))+1;else if(T.mipmaps!==void 0&&T.mipmaps.length>0)return T.mipmaps.length;else if(T.isCompressedTexture&&Array.isArray(T.image))return g.mipmaps.length;else return 1}function k(T){let g=T.target;if(g.removeEventListener("dispose",k),I(g),g.isVideoTexture)c.delete(g)}function C(T){let g=T.target;g.removeEventListener("dispose",C),_(g)}function I(T){let g=i.get(T);if(g.__webglInit===void 0)return;let O=T.source,ee=u.get(O);if(ee){let re=ee[g.__cacheKey];if(re.usedTimes--,re.usedTimes===0)b(T);if(Object.keys(ee).length===0)u.delete(O)}i.remove(T)}function b(T){let g=i.get(T);e.deleteTexture(g.__webglTexture);let O=T.source,ee=u.get(O);delete ee[g.__cacheKey],a.memory.textures--}function _(T){let g=i.get(T);if(T.depthTexture)T.depthTexture.dispose(),i.remove(T.depthTexture);if(T.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(g.__webglFramebuffer[ee]))for(let re=0;re<g.__webglFramebuffer[ee].length;re++)e.deleteFramebuffer(g.__webglFramebuffer[ee][re]);else e.deleteFramebuffer(g.__webglFramebuffer[ee]);if(g.__webglDepthbuffer)e.deleteRenderbuffer(g.__webglDepthbuffer[ee])}else{if(Array.isArray(g.__webglFramebuffer))for(let ee=0;ee<g.__webglFramebuffer.length;ee++)e.deleteFramebuffer(g.__webglFramebuffer[ee]);else e.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer)e.deleteRenderbuffer(g.__webglDepthbuffer);if(g.__webglMultisampledFramebuffer)e.deleteFramebuffer(g.__webglMultisampledFramebuffer);if(g.__webglColorRenderbuffer){for(let ee=0;ee<g.__webglColorRenderbuffer.length;ee++)if(g.__webglColorRenderbuffer[ee])e.deleteRenderbuffer(g.__webglColorRenderbuffer[ee])}if(g.__webglDepthRenderbuffer)e.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let O=T.textures;for(let ee=0,re=O.length;ee<re;ee++){let Y=i.get(O[ee]);if(Y.__webglTexture)e.deleteTexture(Y.__webglTexture),a.memory.textures--;i.remove(O[ee])}i.remove(T)}let E=0;function L(){E=0}function W(){let T=E;if(T>=s.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures);return E+=1,T}function B(T){let g=[];return g.push(T.wrapS),g.push(T.wrapT),g.push(T.wrapR||0),g.push(T.magFilter),g.push(T.minFilter),g.push(T.anisotropy),g.push(T.internalFormat),g.push(T.format),g.push(T.type),g.push(T.generateMipmaps),g.push(T.premultiplyAlpha),g.push(T.flipY),g.push(T.unpackAlignment),g.push(T.colorSpace),g.join()}function X(T,g){let O=i.get(T);if(T.isVideoTexture)Ue(T);if(T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&O.__version!==T.version){let ee=T.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(O,T,g);return}}else if(T.isExternalTexture)O.__webglTexture=T.sourceTexture?T.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,O.__webglTexture,e.TEXTURE0+g)}function V(T,g){let O=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){N(O,T,g);return}n.bindTexture(e.TEXTURE_2D_ARRAY,O.__webglTexture,e.TEXTURE0+g)}function Q(T,g){let O=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){N(O,T,g);return}n.bindTexture(e.TEXTURE_3D,O.__webglTexture,e.TEXTURE0+g)}function G(T,g){let O=i.get(T);if(T.version>0&&O.__version!==T.version){K(O,T,g);return}n.bindTexture(e.TEXTURE_CUBE_MAP,O.__webglTexture,e.TEXTURE0+g)}let z={[$i]:e.REPEAT,[oc]:e.CLAMP_TO_EDGE,[lc]:e.MIRRORED_REPEAT},J={[Qi]:e.NEAREST,[hc]:e.NEAREST_MIPMAP_NEAREST,[Cs]:e.NEAREST_MIPMAP_LINEAR,[Cn]:e.LINEAR,[Nr]:e.LINEAR_MIPMAP_NEAREST,[es]:e.LINEAR_MIPMAP_LINEAR},ie={[xc]:e.NEVER,[Ac]:e.ALWAYS,[wc]:e.LESS,[Fo]:e.LEQUAL,[Mc]:e.EQUAL,[Ec]:e.GEQUAL,[Sc]:e.GREATER,[Tc]:e.NOTEQUAL};function fe(T,g){if(g.type===Pn&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===Cn||g.magFilter===Nr||g.magFilter===Cs||g.magFilter===es||g.minFilter===Cn||g.minFilter===Nr||g.minFilter===Cs||g.minFilter===es))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(T,e.TEXTURE_WRAP_S,z[g.wrapS]),e.texParameteri(T,e.TEXTURE_WRAP_T,z[g.wrapT]),T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY)e.texParameteri(T,e.TEXTURE_WRAP_R,z[g.wrapR]);if(e.texParameteri(T,e.TEXTURE_MAG_FILTER,J[g.magFilter]),e.texParameteri(T,e.TEXTURE_MIN_FILTER,J[g.minFilter]),g.compareFunction)e.texParameteri(T,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(T,e.TEXTURE_COMPARE_FUNC,ie[g.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Qi)return;if(g.minFilter!==Cs&&g.minFilter!==es)return;if(g.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||i.get(g).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");e.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),i.get(g).__currentAnisotropy=g.anisotropy}}}function _e(T,g){let O=!1;if(T.__webglInit===void 0)T.__webglInit=!0,g.addEventListener("dispose",k);let ee=g.source,re=u.get(ee);if(re===void 0)re={},u.set(ee,re);let Y=B(g);if(Y!==T.__cacheKey){if(re[Y]===void 0)re[Y]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,O=!0;re[Y].usedTimes++;let Te=re[T.__cacheKey];if(Te!==void 0){if(re[T.__cacheKey].usedTimes--,Te.usedTimes===0)b(g)}T.__cacheKey=Y,T.__webglTexture=re[Y].texture}return O}function we(T,g,O){return Math.floor(Math.floor(T/O)/g)}function H(T,g,O,ee){let Y=T.updateRanges;if(Y.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,g.width,g.height,O,ee,g.data);else{Y.sort((he,xe)=>he.start-xe.start);let Te=0;for(let he=1;he<Y.length;he++){let xe=Y[Te],De=Y[he],ze=xe.start+xe.count,Me=we(De.start,g.width,4),Ze=we(xe.start,g.width,4);if(De.start<=ze+1&&Me===Ze&&we(De.start+De.count-1,g.width,4)===Me)xe.count=Math.max(xe.count,De.start+De.count-xe.start);else++Te,Y[Te]=De}Y.length=Te+1;let ue=e.getParameter(e.UNPACK_ROW_LENGTH),Pe=e.getParameter(e.UNPACK_SKIP_PIXELS),Oe=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,g.width);for(let he=0,xe=Y.length;he<xe;he++){let De=Y[he],ze=Math.floor(De.start/4),Me=Math.ceil(De.count/4),Ze=ze%g.width,R=Math.floor(ze/g.width),ye=Me,pe=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ze),e.pixelStorei(e.UNPACK_SKIP_ROWS,R),n.texSubImage2D(e.TEXTURE_2D,0,Ze,R,ye,1,O,ee,g.data)}T.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ue),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Pe),e.pixelStorei(e.UNPACK_SKIP_ROWS,Oe)}}function N(T,g,O){let ee=e.TEXTURE_2D;if(g.isDataArrayTexture||g.isCompressedArrayTexture)ee=e.TEXTURE_2D_ARRAY;if(g.isData3DTexture)ee=e.TEXTURE_3D;let re=_e(T,g),Y=g.source;n.bindTexture(ee,T.__webglTexture,e.TEXTURE0+O);let Te=i.get(Y);if(Y.version!==Te.__version||re===!0){n.activeTexture(e.TEXTURE0+O);let ue=$e.getPrimaries($e.workingColorSpace),Pe=g.colorSpace===mi?null:$e.getPrimaries(g.colorSpace),Oe=g.colorSpace===mi||ue===Pe?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let he=y(g.image,!1,s.maxTextureSize);he=Xe(g,he);let xe=r.convert(g.format,g.colorSpace),De=r.convert(g.type),ze=w(g.internalFormat,xe,De,g.colorSpace,g.isVideoTexture);fe(ee,g);let Me,Ze=g.mipmaps,R=g.isVideoTexture!==!0,ye=Te.__version===void 0||re===!0,pe=Y.dataReady,Ae=P(g,he);if(g.isDepthTexture){if(ze=S(g.format===zs,g.type),ye)if(R)n.texStorage2D(e.TEXTURE_2D,1,ze,he.width,he.height);else n.texImage2D(e.TEXTURE_2D,0,ze,he.width,he.height,0,xe,De,null)}else if(g.isDataTexture)if(Ze.length>0){if(R&&ye)n.texStorage2D(e.TEXTURE_2D,Ae,ze,Ze[0].width,Ze[0].height);for(let oe=0,ne=Ze.length;oe<ne;oe++)if(Me=Ze[oe],R){if(pe)n.texSubImage2D(e.TEXTURE_2D,oe,0,0,Me.width,Me.height,xe,De,Me.data)}else n.texImage2D(e.TEXTURE_2D,oe,ze,Me.width,Me.height,0,xe,De,Me.data);g.generateMipmaps=!1}else if(R){if(ye)n.texStorage2D(e.TEXTURE_2D,Ae,ze,he.width,he.height);if(pe)H(g,he,xe,De)}else n.texImage2D(e.TEXTURE_2D,0,ze,he.width,he.height,0,xe,De,he.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){if(R&&ye)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ae,ze,Ze[0].width,Ze[0].height,he.depth);for(let oe=0,ne=Ze.length;oe<ne;oe++)if(Me=Ze[oe],g.format!==on)if(xe!==null)if(R){if(pe)if(g.layerUpdates.size>0){let Re=dl(Me.width,Me.height,g.format,g.type);for(let He of g.layerUpdates){let dt=Me.data.subarray(He*Re/Me.data.BYTES_PER_ELEMENT,(He+1)*Re/Me.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,He,Me.width,Me.height,1,xe,dt)}g.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,0,Me.width,Me.height,he.depth,xe,Me.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,oe,ze,Me.width,Me.height,he.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(R){if(pe)n.texSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,0,Me.width,Me.height,he.depth,xe,De,Me.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,oe,ze,Me.width,Me.height,he.depth,0,xe,De,Me.data)}else{if(R&&ye)n.texStorage2D(e.TEXTURE_2D,Ae,ze,Ze[0].width,Ze[0].height);for(let oe=0,ne=Ze.length;oe<ne;oe++)if(Me=Ze[oe],g.format!==on)if(xe!==null)if(R){if(pe)n.compressedTexSubImage2D(e.TEXTURE_2D,oe,0,0,Me.width,Me.height,xe,Me.data)}else n.compressedTexImage2D(e.TEXTURE_2D,oe,ze,Me.width,Me.height,0,Me.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(R){if(pe)n.texSubImage2D(e.TEXTURE_2D,oe,0,0,Me.width,Me.height,xe,De,Me.data)}else n.texImage2D(e.TEXTURE_2D,oe,ze,Me.width,Me.height,0,xe,De,Me.data)}else if(g.isDataArrayTexture)if(R){if(ye)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ae,ze,he.width,he.height,he.depth);if(pe)if(g.layerUpdates.size>0){let oe=dl(he.width,he.height,g.format,g.type);for(let ne of g.layerUpdates){let Re=he.data.subarray(ne*oe/he.data.BYTES_PER_ELEMENT,(ne+1)*oe/he.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ne,he.width,he.height,1,xe,De,Re)}g.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,xe,De,he.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,ze,he.width,he.height,he.depth,0,xe,De,he.data);else if(g.isData3DTexture)if(R){if(ye)n.texStorage3D(e.TEXTURE_3D,Ae,ze,he.width,he.height,he.depth);if(pe)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,xe,De,he.data)}else n.texImage3D(e.TEXTURE_3D,0,ze,he.width,he.height,he.depth,0,xe,De,he.data);else if(g.isFramebufferTexture){if(ye)if(R)n.texStorage2D(e.TEXTURE_2D,Ae,ze,he.width,he.height);else{let oe=he.width,ne=he.height;for(let Re=0;Re<Ae;Re++)n.texImage2D(e.TEXTURE_2D,Re,ze,oe,ne,0,xe,De,null),oe>>=1,ne>>=1}}else if(Ze.length>0){if(R&&ye){let oe=tt(Ze[0]);n.texStorage2D(e.TEXTURE_2D,Ae,ze,oe.width,oe.height)}for(let oe=0,ne=Ze.length;oe<ne;oe++)if(Me=Ze[oe],R){if(pe)n.texSubImage2D(e.TEXTURE_2D,oe,0,0,xe,De,Me)}else n.texImage2D(e.TEXTURE_2D,oe,ze,xe,De,Me);g.generateMipmaps=!1}else if(R){if(ye){let oe=tt(he);n.texStorage2D(e.TEXTURE_2D,Ae,ze,oe.width,oe.height)}if(pe)n.texSubImage2D(e.TEXTURE_2D,0,0,0,xe,De,he)}else n.texImage2D(e.TEXTURE_2D,0,ze,xe,De,he);if(f(g))p(ee);if(Te.__version=Y.version,g.onUpdate)g.onUpdate(g)}T.__version=g.version}function K(T,g,O){if(g.image.length!==6)return;let ee=_e(T,g),re=g.source;n.bindTexture(e.TEXTURE_CUBE_MAP,T.__webglTexture,e.TEXTURE0+O);let Y=i.get(re);if(re.version!==Y.__version||ee===!0){n.activeTexture(e.TEXTURE0+O);let Te=$e.getPrimaries($e.workingColorSpace),ue=g.colorSpace===mi?null:$e.getPrimaries(g.colorSpace),Pe=g.colorSpace===mi||Te===ue?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let Oe=g.isCompressedTexture||g.image[0].isCompressedTexture,he=g.image[0]&&g.image[0].isDataTexture,xe=[];for(let ne=0;ne<6;ne++){if(!Oe&&!he)xe[ne]=y(g.image[ne],!0,s.maxCubemapSize);else xe[ne]=he?g.image[ne].image:g.image[ne];xe[ne]=Xe(g,xe[ne])}let De=xe[0],ze=r.convert(g.format,g.colorSpace),Me=r.convert(g.type),Ze=w(g.internalFormat,ze,Me,g.colorSpace),R=g.isVideoTexture!==!0,ye=Y.__version===void 0||ee===!0,pe=re.dataReady,Ae=P(g,De);fe(e.TEXTURE_CUBE_MAP,g);let oe;if(Oe){if(R&&ye)n.texStorage2D(e.TEXTURE_CUBE_MAP,Ae,Ze,De.width,De.height);for(let ne=0;ne<6;ne++){oe=xe[ne].mipmaps;for(let Re=0;Re<oe.length;Re++){let He=oe[Re];if(g.format!==on)if(ze!==null)if(R){if(pe)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Re,0,0,He.width,He.height,ze,He.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Re,Ze,He.width,He.height,0,He.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(R){if(pe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Re,0,0,He.width,He.height,ze,Me,He.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Re,Ze,He.width,He.height,0,ze,Me,He.data)}}}else{if(oe=g.mipmaps,R&&ye){if(oe.length>0)Ae++;let ne=tt(xe[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Ae,Ze,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(he){if(R){if(pe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,xe[ne].width,xe[ne].height,ze,Me,xe[ne].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ze,xe[ne].width,xe[ne].height,0,ze,Me,xe[ne].data);for(let Re=0;Re<oe.length;Re++){let dt=oe[Re].image[ne].image;if(R){if(pe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Re+1,0,0,dt.width,dt.height,ze,Me,dt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Re+1,Ze,dt.width,dt.height,0,ze,Me,dt.data)}}else{if(R){if(pe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ze,Me,xe[ne])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ze,ze,Me,xe[ne]);for(let Re=0;Re<oe.length;Re++){let He=oe[Re];if(R){if(pe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Re+1,0,0,ze,Me,He.image[ne])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Re+1,Ze,ze,Me,He.image[ne])}}}if(f(g))p(e.TEXTURE_CUBE_MAP);if(Y.__version=re.version,g.onUpdate)g.onUpdate(g)}T.__version=g.version}function se(T,g,O,ee,re,Y){let Te=r.convert(O.format,O.colorSpace),ue=r.convert(O.type),Pe=w(O.internalFormat,Te,ue,O.colorSpace),Oe=i.get(g),he=i.get(O);if(he.__renderTarget=g,!Oe.__hasExternalTextures){let xe=Math.max(1,g.width>>Y),De=Math.max(1,g.height>>Y);if(re===e.TEXTURE_3D||re===e.TEXTURE_2D_ARRAY)n.texImage3D(re,Y,Pe,xe,De,g.depth,0,Te,ue,null);else n.texImage2D(re,Y,Pe,xe,De,0,Te,ue,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,T),te(g))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ee,re,he.__webglTexture,0,q(g));else if(re===e.TEXTURE_2D||re>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,ee,re,he.__webglTexture,Y);n.bindFramebuffer(e.FRAMEBUFFER,null)}function ce(T,g,O){if(e.bindRenderbuffer(e.RENDERBUFFER,T),g.depthBuffer){let ee=g.depthTexture,re=ee&&ee.isDepthTexture?ee.type:null,Y=S(g.stencilBuffer,re),Te=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ue=q(g);if(te(g))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue,Y,g.width,g.height);else if(O)e.renderbufferStorageMultisample(e.RENDERBUFFER,ue,Y,g.width,g.height);else e.renderbufferStorage(e.RENDERBUFFER,Y,g.width,g.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,Te,e.RENDERBUFFER,T)}else{let ee=g.textures;for(let re=0;re<ee.length;re++){let Y=ee[re],Te=r.convert(Y.format,Y.colorSpace),ue=r.convert(Y.type),Pe=w(Y.internalFormat,Te,ue,Y.colorSpace),Oe=q(g);if(O&&te(g)===!1)e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe,Pe,g.width,g.height);else if(te(g))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe,Pe,g.width,g.height);else e.renderbufferStorage(e.RENDERBUFFER,Pe,g.width,g.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ae(T,g){if(g&&g.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,T),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=i.get(g.depthTexture);if(ee.__renderTarget=g,!ee.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0;X(g.depthTexture,0);let re=ee.__webglTexture,Y=q(g);if(g.depthTexture.format===Fr)if(te(g))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,re,0,Y);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,re,0);else if(g.depthTexture.format===zs)if(te(g))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,re,0,Y);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,re,0);else throw Error("Unknown depthTexture format")}function de(T){let g=i.get(T),O=T.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==T.depthTexture){let ee=T.depthTexture;if(g.__depthDisposeCallback)g.__depthDisposeCallback();if(ee){let re=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,ee.removeEventListener("dispose",re)};ee.addEventListener("dispose",re),g.__depthDisposeCallback=re}g.__boundDepthTexture=ee}if(T.depthTexture&&!g.__autoAllocateDepthBuffer){if(O)throw Error("target.depthTexture not supported in Cube render targets");let ee=T.texture.mipmaps;if(ee&&ee.length>0)ae(g.__webglFramebuffer[0],T);else ae(g.__webglFramebuffer,T)}else if(O){g.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[ee]),g.__webglDepthbuffer[ee]===void 0)g.__webglDepthbuffer[ee]=e.createRenderbuffer(),ce(g.__webglDepthbuffer[ee],T,!1);else{let re=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Y=g.__webglDepthbuffer[ee];e.bindRenderbuffer(e.RENDERBUFFER,Y),e.framebufferRenderbuffer(e.FRAMEBUFFER,re,e.RENDERBUFFER,Y)}}else{let ee=T.texture.mipmaps;if(ee&&ee.length>0)n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer);if(g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=e.createRenderbuffer(),ce(g.__webglDepthbuffer,T,!1);else{let re=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Y=g.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Y),e.framebufferRenderbuffer(e.FRAMEBUFFER,re,e.RENDERBUFFER,Y)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function M(T,g,O){let ee=i.get(T);if(g!==void 0)se(ee.__webglFramebuffer,T,T.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(O!==void 0)de(T)}function me(T){let g=T.texture,O=i.get(T),ee=i.get(g);T.addEventListener("dispose",C);let re=T.textures,Y=T.isWebGLCubeRenderTarget===!0,Te=re.length>1;if(!Te){if(ee.__webglTexture===void 0)ee.__webglTexture=e.createTexture();ee.__version=g.version,a.memory.textures++}if(Y){O.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(g.mipmaps&&g.mipmaps.length>0){O.__webglFramebuffer[ue]=[];for(let Pe=0;Pe<g.mipmaps.length;Pe++)O.__webglFramebuffer[ue][Pe]=e.createFramebuffer()}else O.__webglFramebuffer[ue]=e.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){O.__webglFramebuffer=[];for(let ue=0;ue<g.mipmaps.length;ue++)O.__webglFramebuffer[ue]=e.createFramebuffer()}else O.__webglFramebuffer=e.createFramebuffer();if(Te)for(let ue=0,Pe=re.length;ue<Pe;ue++){let Oe=i.get(re[ue]);if(Oe.__webglTexture===void 0)Oe.__webglTexture=e.createTexture(),a.memory.textures++}if(T.samples>0&&te(T)===!1){O.__webglMultisampledFramebuffer=e.createFramebuffer(),O.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ue=0;ue<re.length;ue++){let Pe=re[ue];O.__webglColorRenderbuffer[ue]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,O.__webglColorRenderbuffer[ue]);let Oe=r.convert(Pe.format,Pe.colorSpace),he=r.convert(Pe.type),xe=w(Pe.internalFormat,Oe,he,Pe.colorSpace,T.isXRRenderTarget===!0),De=q(T);e.renderbufferStorageMultisample(e.RENDERBUFFER,De,xe,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.RENDERBUFFER,O.__webglColorRenderbuffer[ue])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),T.depthBuffer)O.__webglDepthRenderbuffer=e.createRenderbuffer(),ce(O.__webglDepthRenderbuffer,T,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Y){n.bindTexture(e.TEXTURE_CUBE_MAP,ee.__webglTexture),fe(e.TEXTURE_CUBE_MAP,g);for(let ue=0;ue<6;ue++)if(g.mipmaps&&g.mipmaps.length>0)for(let Pe=0;Pe<g.mipmaps.length;Pe++)se(O.__webglFramebuffer[ue][Pe],T,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Pe);else se(O.__webglFramebuffer[ue],T,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);if(f(g))p(e.TEXTURE_CUBE_MAP);n.unbindTexture()}else if(Te){for(let ue=0,Pe=re.length;ue<Pe;ue++){let Oe=re[ue],he=i.get(Oe),xe=e.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)xe=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(xe,he.__webglTexture),fe(xe,Oe),se(O.__webglFramebuffer,T,Oe,e.COLOR_ATTACHMENT0+ue,xe,0),f(Oe))p(xe)}n.unbindTexture()}else{let ue=e.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)ue=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(ue,ee.__webglTexture),fe(ue,g),g.mipmaps&&g.mipmaps.length>0)for(let Pe=0;Pe<g.mipmaps.length;Pe++)se(O.__webglFramebuffer[Pe],T,g,e.COLOR_ATTACHMENT0,ue,Pe);else se(O.__webglFramebuffer,T,g,e.COLOR_ATTACHMENT0,ue,0);if(f(g))p(ue);n.unbindTexture()}if(T.depthBuffer)de(T)}function ve(T){let g=T.textures;for(let O=0,ee=g.length;O<ee;O++){let re=g[O];if(f(re)){let Y=A(T),Te=i.get(re).__webglTexture;n.bindTexture(Y,Te),p(Y),n.unbindTexture()}}}let Ce=[],Se=[];function Ve(T){if(T.samples>0){if(te(T)===!1){let{textures:g,width:O,height:ee}=T,re=e.COLOR_BUFFER_BIT,Y=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Te=i.get(T),ue=g.length>1;if(ue)for(let Oe=0;Oe<g.length;Oe++)n.bindFramebuffer(e.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Te.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let Pe=T.texture.mipmaps;if(Pe&&Pe.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Oe=0;Oe<g.length;Oe++){if(T.resolveDepthBuffer){if(T.depthBuffer)re|=e.DEPTH_BUFFER_BIT;if(T.stencilBuffer&&T.resolveStencilBuffer)re|=e.STENCIL_BUFFER_BIT}if(ue){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Te.__webglColorRenderbuffer[Oe]);let he=i.get(g[Oe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,he,0)}if(e.blitFramebuffer(0,0,O,ee,0,0,O,ee,re,e.NEAREST),l===!0){if(Ce.length=0,Se.length=0,Ce.push(e.COLOR_ATTACHMENT0+Oe),T.depthBuffer&&T.resolveDepthBuffer===!1)Ce.push(Y),Se.push(Y),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Se);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ce)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ue)for(let Oe=0;Oe<g.length;Oe++){n.bindFramebuffer(e.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.RENDERBUFFER,Te.__webglColorRenderbuffer[Oe]);let he=i.get(g[Oe]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Te.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.TEXTURE_2D,he,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let g=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[g])}}}function q(T){return Math.min(s.maxSamples,T.samples)}function te(T){let g=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Ue(T){let g=a.render.frame;if(c.get(T)!==g)c.set(T,g),T.update()}function Xe(T,g){let{colorSpace:O,format:ee,type:re}=T;if(T.isCompressedTexture===!0||T.isVideoTexture===!0)return g;if(O!==Ls&&O!==mi)if($e.getTransfer(O)===ft){if(ee!==on||re!==ni)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",O);return g}function tt(T){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement)h.width=T.naturalWidth||T.width,h.height=T.naturalHeight||T.height;else if(typeof VideoFrame<"u"&&T instanceof VideoFrame)h.width=T.displayWidth,h.height=T.displayHeight;else h.width=T.width,h.height=T.height;return h}this.allocateTextureUnit=W,this.resetTextureUnits=L,this.setTexture2D=X,this.setTexture2DArray=V,this.setTexture3D=Q,this.setTextureCube=G,this.rebindTextures=M,this.setupRenderTarget=me,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=se,this.useMultisampledRTT=te}function Gv(e,t){function n(i,s=mi){let r,a=$e.getTransfer(s);if(i===ni)return e.UNSIGNED_BYTE;if(i===io)return e.UNSIGNED_SHORT_4_4_4_4;if(i===so)return e.UNSIGNED_SHORT_5_5_5_1;if(i===uc)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===fc)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===cc)return e.BYTE;if(i===dc)return e.SHORT;if(i===Ps)return e.UNSIGNED_SHORT;if(i===no)return e.INT;if(i===ts)return e.UNSIGNED_INT;if(i===Pn)return e.FLOAT;if(i===Ds)return e.HALF_FLOAT;if(i===pc)return e.ALPHA;if(i===mc)return e.RGB;if(i===on)return e.RGBA;if(i===Fr)return e.DEPTH_COMPONENT;if(i===zs)return e.DEPTH_STENCIL;if(i===gc)return e.RED;if(i===ro)return e.RED_INTEGER;if(i===vc)return e.RG;if(i===ao)return e.RG_INTEGER;if(i===oo)return e.RGBA_INTEGER;if(i===Or||i===Br||i===Hr||i===Gr)if(a===ft)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lo||i===ho||i===co||i===uo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===lo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ho)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===uo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fo||i===po||i===mo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===fo||i===po)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===mo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===go||i===vo||i===_o||i===yo||i===bo||i===xo||i===wo||i===Mo||i===So||i===To||i===Eo||i===Ao||i===ko||i===Ro)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===go)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_o)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Mo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===So)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===To)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Eo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ao)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ko)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ro)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Co||i===Po||i===Do)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Co)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Po)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Do)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zo||i===Io||i===Lo||i===Uo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===zo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Io)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Uo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===ns)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var Wv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vv=`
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

}`;class fd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Jr(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new pn({vertexShader:Wv,fragmentShader:Vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new _i(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class pd extends Hn{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,h=null,c=null,d=null,u=null,m=null,v=typeof XRWebGLBinding<"u",y=new fd,f={},p=t.getContextAttributes(),A=null,w=null,S=[],P=[],k=new Ge,C=null,I=new Gt;I.viewport=new bt;let b=new Gt;b.viewport=new bt;let _=[I,b],E=new ll,L=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let N=S[H];if(N===void 0)N=new Bs,S[H]=N;return N.getTargetRaySpace()},this.getControllerGrip=function(H){let N=S[H];if(N===void 0)N=new Bs,S[H]=N;return N.getGripSpace()},this.getHand=function(H){let N=S[H];if(N===void 0)N=new Bs,S[H]=N;return N.getHandSpace()};function B(H){let N=P.indexOf(H.inputSource);if(N===-1)return;let K=S[N];if(K!==void 0)K.update(H.inputSource,H.frame,l||r),K.dispatchEvent({type:H.type,data:H.inputSource})}function X(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",V);for(let H=0;H<S.length;H++){let N=P[H];if(N===null)continue;P[H]=null,S[H].disconnect(N)}L=null,W=null,y.reset();for(let H in f)delete f[H];e.setRenderTarget(A),u=null,d=null,c=null,i=null,w=null,we.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(k.width,k.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){if(s=H,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){if(a=H,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(c===null&&v)c=new XRWebGLBinding(i,t);return c},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(H){if(i=H,i!==null){if(A=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",X),i.addEventListener("inputsourceschange",V),p.xrCompatible!==!0)await t.makeXRCompatible();if(C=e.getPixelRatio(),e.getSize(k),!(v&&("createProjectionLayer"in XRWebGLBinding.prototype))){let K={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,K),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),w=new Gn(u.framebufferWidth,u.framebufferHeight,{format:on,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let K=null,se=null,ce=null;if(p.depth)ce=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=p.stencil?zs:Fr,se=p.stencil?ns:ts;let ae={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:s};c=this.getBinding(),d=c.createProjectionLayer(ae),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new Gn(d.textureWidth,d.textureHeight,{format:on,type:ni,depthTexture:new Yr(d.textureWidth,d.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),we.setContext(i),we.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function V(H){for(let N=0;N<H.removed.length;N++){let K=H.removed[N],se=P.indexOf(K);if(se>=0)P[se]=null,S[se].disconnect(K)}for(let N=0;N<H.added.length;N++){let K=H.added[N],se=P.indexOf(K);if(se===-1){for(let ae=0;ae<S.length;ae++)if(ae>=P.length){P.push(K),se=ae;break}else if(P[ae]===null){P[ae]=K,se=ae;break}if(se===-1)break}let ce=S[se];if(ce)ce.connect(K)}}let Q=new D,G=new D;function z(H,N,K){Q.setFromMatrixPosition(N.matrixWorld),G.setFromMatrixPosition(K.matrixWorld);let se=Q.distanceTo(G),ce=N.projectionMatrix.elements,ae=K.projectionMatrix.elements,de=ce[14]/(ce[10]-1),M=ce[14]/(ce[10]+1),me=(ce[9]+1)/ce[5],ve=(ce[9]-1)/ce[5],Ce=(ce[8]-1)/ce[0],Se=(ae[8]+1)/ae[0],Ve=de*Ce,q=de*Se,te=se/(-Ce+Se),Ue=te*-Ce;if(N.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Ue),H.translateZ(te),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),ce[10]===-1)H.projectionMatrix.copy(N.projectionMatrix),H.projectionMatrixInverse.copy(N.projectionMatrixInverse);else{let Xe=de+te,tt=M+te,T=Ve-Ue,g=q+(se-Ue),O=me*M/tt*Xe,ee=ve*M/tt*Xe;H.projectionMatrix.makePerspective(T,g,O,ee,Xe,tt),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function J(H,N){if(N===null)H.matrixWorld.copy(H.matrix);else H.matrixWorld.multiplyMatrices(N.matrixWorld,H.matrix);H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(i===null)return;let{near:N,far:K}=H;if(y.texture!==null){if(y.depthNear>0)N=y.depthNear;if(y.depthFar>0)K=y.depthFar}if(E.near=b.near=I.near=N,E.far=b.far=I.far=K,L!==E.near||W!==E.far)i.updateRenderState({depthNear:E.near,depthFar:E.far}),L=E.near,W=E.far;E.layers.mask=H.layers.mask|6,I.layers.mask=E.layers.mask&3,b.layers.mask=E.layers.mask&5;let se=H.parent,ce=E.cameras;J(E,se);for(let ae=0;ae<ce.length;ae++)J(ce[ae],se);if(ce.length===2)z(E,I,b);else E.projectionMatrix.copy(I.projectionMatrix);ie(H,E,se)};function ie(H,N,K){if(K===null)H.matrix.copy(N.matrixWorld);else H.matrix.copy(K.matrixWorld),H.matrix.invert(),H.matrix.multiply(N.matrixWorld);if(H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(N.projectionMatrix),H.projectionMatrixInverse.copy(N.projectionMatrixInverse),H.isPerspectiveCamera)H.fov=ji*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1}this.getCamera=function(){return E},this.getFoveation=function(){if(d===null&&u===null)return;return o},this.setFoveation=function(H){if(o=H,d!==null)d.fixedFoveation=H;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=H},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(E)},this.getCameraTexture=function(H){return f[H]};let fe=null;function _e(H,N){if(h=N.getViewerPose(l||r),m=N,h!==null){let K=h.views;if(u!==null)e.setRenderTargetFramebuffer(w,u.framebuffer),e.setRenderTarget(w);let se=!1;if(K.length!==E.cameras.length)E.cameras.length=0,se=!0;for(let M=0;M<K.length;M++){let me=K[M],ve=null;if(u!==null)ve=u.getViewport(me);else{let Se=c.getViewSubImage(d,me);if(ve=Se.viewport,M===0)e.setRenderTargetTextures(w,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(w)}let Ce=_[M];if(Ce===void 0)Ce=new Gt,Ce.layers.enable(M),Ce.viewport=new bt,_[M]=Ce;if(Ce.matrix.fromArray(me.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(me.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(ve.x,ve.y,ve.width,ve.height),M===0)E.matrix.copy(Ce.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale);if(se===!0)E.cameras.push(Ce)}let ce=i.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){c=n.getBinding();let M=c.getDepthInformation(K[0]);if(M&&M.isValid&&M.texture)y.init(M,i.renderState)}if(ce&&ce.includes("camera-access")&&v){e.state.unbindTexture(),c=n.getBinding();for(let M=0;M<K.length;M++){let me=K[M].camera;if(me){let ve=f[me];if(!ve)ve=new Jr,f[me]=ve;let Ce=c.getCameraImage(me);ve.sourceTexture=Ce}}}}for(let K=0;K<S.length;K++){let se=P[K],ce=S[K];if(se!==null&&ce!==void 0)ce.update(se,N,l||r)}if(fe)fe(H,N);if(N.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:N});m=null}let we=new id;we.setAnimationLoop(_e),this.setAnimationLoop=function(H){fe=H},this.dispose=function(){}}}var wi=new wn,jv=new ot;function Xv(e,t){function n(f,p){if(f.matrixAutoUpdate===!0)f.updateMatrix();p.value.copy(f.matrix)}function i(f,p){if(p.color.getRGB(f.fogColor.value,Xo(e)),p.isFog)f.fogNear.value=p.near,f.fogFar.value=p.far;else if(p.isFogExp2)f.fogDensity.value=p.density}function s(f,p,A,w,S){if(p.isMeshBasicMaterial)r(f,p);else if(p.isMeshLambertMaterial)r(f,p);else if(p.isMeshToonMaterial)r(f,p),d(f,p);else if(p.isMeshPhongMaterial)r(f,p),c(f,p);else if(p.isMeshStandardMaterial){if(r(f,p),u(f,p),p.isMeshPhysicalMaterial)m(f,p,S)}else if(p.isMeshMatcapMaterial)r(f,p),v(f,p);else if(p.isMeshDepthMaterial)r(f,p);else if(p.isMeshDistanceMaterial)r(f,p),y(f,p);else if(p.isMeshNormalMaterial)r(f,p);else if(p.isLineBasicMaterial){if(a(f,p),p.isLineDashedMaterial)o(f,p)}else if(p.isPointsMaterial)l(f,p,A,w);else if(p.isSpriteMaterial)h(f,p);else if(p.isShadowMaterial)f.color.value.copy(p.color),f.opacity.value=p.opacity;else if(p.isShaderMaterial)p.uniformsNeedUpdate=!1}function r(f,p){if(f.opacity.value=p.opacity,p.color)f.diffuse.value.copy(p.color);if(p.emissive)f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity);if(p.map)f.map.value=p.map,n(p.map,f.mapTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.bumpMap){if(f.bumpMap.value=p.bumpMap,n(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===an)f.bumpScale.value*=-1}if(p.normalMap){if(f.normalMap.value=p.normalMap,n(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===an)f.normalScale.value.negate()}if(p.displacementMap)f.displacementMap.value=p.displacementMap,n(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias;if(p.emissiveMap)f.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,f.emissiveMapTransform);if(p.specularMap)f.specularMap.value=p.specularMap,n(p.specularMap,f.specularMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest;let A=t.get(p),{envMap:w,envMapRotation:S}=A;if(w){if(f.envMap.value=w,wi.copy(S),wi.x*=-1,wi.y*=-1,wi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1)wi.y*=-1,wi.z*=-1;f.envMapRotation.value.setFromMatrix4(jv.makeRotationFromEuler(wi)),f.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio}if(p.lightMap)f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,f.lightMapTransform);if(p.aoMap)f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,f.aoMapTransform)}function a(f,p){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map)f.map.value=p.map,n(p.map,f.mapTransform)}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,A,w){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*A,f.scale.value=w*0.5,p.map)f.map.value=p.map,n(p.map,f.uvTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest}function h(f,p){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map)f.map.value=p.map,n(p.map,f.mapTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest}function c(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,0.0001)}function d(f,p){if(p.gradientMap)f.gradientMap.value=p.gradientMap}function u(f,p){if(f.metalness.value=p.metalness,p.metalnessMap)f.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,f.metalnessMapTransform);if(f.roughness.value=p.roughness,p.roughnessMap)f.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,f.roughnessMapTransform);if(p.envMap)f.envMapIntensity.value=p.envMapIntensity}function m(f,p,A){if(f.ior.value=p.ior,p.sheen>0){if(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap)f.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,f.sheenColorMapTransform);if(p.sheenRoughnessMap)f.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,f.sheenRoughnessMapTransform)}if(p.clearcoat>0){if(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap)f.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,f.clearcoatMapTransform);if(p.clearcoatRoughnessMap)f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform);if(p.clearcoatNormalMap){if(f.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===an)f.clearcoatNormalScale.value.negate()}}if(p.dispersion>0)f.dispersion.value=p.dispersion;if(p.iridescence>0){if(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap)f.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,f.iridescenceMapTransform);if(p.iridescenceThicknessMap)f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform)}if(p.transmission>0){if(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=A.texture,f.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap)f.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,f.transmissionMapTransform);if(f.thickness.value=p.thickness,p.thicknessMap)f.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,f.thicknessMapTransform);f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)}if(p.anisotropy>0){if(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap)f.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,f.anisotropyMapTransform)}if(f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap)f.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,f.specularColorMapTransform);if(p.specularIntensityMap)f.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,f.specularIntensityMapTransform)}function v(f,p){if(p.matcap)f.matcap.value=p.matcap}function y(f,p){let A=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(A.matrixWorld),f.nearDistance.value=A.shadow.camera.near,f.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Zv(e,t,n,i){let s={},r={},a=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,w){let S=w.program;i.uniformBlockBinding(A,S)}function h(A,w){let S=s[A.id];if(S===void 0)v(A),S=c(A),s[A.id]=S,A.addEventListener("dispose",f);let P=w.program;i.updateUBOMapping(A,P);let k=t.render.frame;if(r[A.id]!==k)u(A),r[A.id]=k}function c(A){let w=d();A.__bindingPointIndex=w;let S=e.createBuffer(),{__size:P,usage:k}=A;return e.bindBuffer(e.UNIFORM_BUFFER,S),e.bufferData(e.UNIFORM_BUFFER,P,k),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,w,S),S}function d(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(A){let w=s[A.id],{uniforms:S,__cache:P}=A;e.bindBuffer(e.UNIFORM_BUFFER,w);for(let k=0,C=S.length;k<C;k++){let I=Array.isArray(S[k])?S[k]:[S[k]];for(let b=0,_=I.length;b<_;b++){let E=I[b];if(m(E,k,b,P)===!0){let L=E.__offset,W=Array.isArray(E.value)?E.value:[E.value],B=0;for(let X=0;X<W.length;X++){let V=W[X],Q=y(V);if(typeof V==="number"||typeof V==="boolean")E.__data[0]=V,e.bufferSubData(e.UNIFORM_BUFFER,L+B,E.__data);else if(V.isMatrix3)E.__data[0]=V.elements[0],E.__data[1]=V.elements[1],E.__data[2]=V.elements[2],E.__data[3]=0,E.__data[4]=V.elements[3],E.__data[5]=V.elements[4],E.__data[6]=V.elements[5],E.__data[7]=0,E.__data[8]=V.elements[6],E.__data[9]=V.elements[7],E.__data[10]=V.elements[8],E.__data[11]=0;else V.toArray(E.__data,B),B+=Q.storage/Float32Array.BYTES_PER_ELEMENT}e.bufferSubData(e.UNIFORM_BUFFER,L,E.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(A,w,S,P){let k=A.value,C=w+"_"+S;if(P[C]===void 0){if(typeof k==="number"||typeof k==="boolean")P[C]=k;else P[C]=k.clone();return!0}else{let I=P[C];if(typeof k==="number"||typeof k==="boolean"){if(I!==k)return P[C]=k,!0}else if(I.equals(k)===!1)return I.copy(k),!0}return!1}function v(A){let w=A.uniforms,S=0,P=16;for(let C=0,I=w.length;C<I;C++){let b=Array.isArray(w[C])?w[C]:[w[C]];for(let _=0,E=b.length;_<E;_++){let L=b[_],W=Array.isArray(L.value)?L.value:[L.value];for(let B=0,X=W.length;B<X;B++){let V=W[B],Q=y(V),G=S%P,z=G%Q.boundary,J=G+z;if(S+=z,J!==0&&P-J<Q.storage)S+=P-J;L.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=S,S+=Q.storage}}}let k=S%P;if(k>0)S+=P-k;return A.__size=S,A.__cache={},this}function y(A){let w={boundary:0,storage:0};if(typeof A==="number"||typeof A==="boolean")w.boundary=4,w.storage=4;else if(A.isVector2)w.boundary=8,w.storage=8;else if(A.isVector3||A.isColor)w.boundary=16,w.storage=12;else if(A.isVector4)w.boundary=16,w.storage=16;else if(A.isMatrix3)w.boundary=48,w.storage=48;else if(A.isMatrix4)w.boundary=64,w.storage=64;else if(A.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A);return w}function f(A){let w=A.target;w.removeEventListener("dispose",f);let S=a.indexOf(w.__bindingPointIndex);a.splice(S,1),e.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let A in s)e.deleteBuffer(s[A]);a=[],s={},r={}}return{bind:l,update:h,dispose:p}}class bl{constructor(e={}){let{canvas:t=kc(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;let m=new Uint32Array(4),v=new Int32Array(4),y=null,f=null,p=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,S=!1;this._outputColorSpace=Is;let P=0,k=0,C=null,I=-1,b=null,_=new bt,E=new bt,L=null,W=new qe(0),B=0,{width:X,height:V}=t,Q=1,G=null,z=null,J=new bt(0,0,X,V),ie=new bt(0,0,X,V),fe=!1,_e=new qr,we=!1,H=!1,N=new ot,K=new D,se=new bt,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function de(){return C===null?Q:1}let M=n;function me(x,U){return t.getContext(x,U)}try{let x={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Ch}`);if(t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),M===null){if(M=me("webgl2",x),M===null)if(me("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let ve,Ce,Se,Ve,q,te,Ue,Xe,tt,T,g,O,ee,re,Y,Te,ue,Pe,Oe,he,xe,De,ze,Me;function Ze(){if(ve=new dg(M),ve.init(),De=new Gv(M,ve),Ce=new sg(M,ve,e,De),Se=new Bv(M,ve),Ce.reversedDepthBuffer&&d)Se.buffers.depth.setReversed(!0);Ve=new pg(M),q=new Av,te=new Hv(M,ve,Se,q,Ce,De,Ve),Ue=new ag(w),Xe=new cg(w),tt=new bf(M),ze=new ng(M,tt),T=new ug(M,tt,Ve,ze),g=new gg(M,T,tt,Ve),Oe=new mg(M,Ce,te),Te=new rg(q),O=new Ev(w,Ue,Xe,ve,Ce,ze,Te),ee=new Xv(w,q),re=new Rv,Y=new Lv(ve),Pe=new tg(w,Ue,Xe,Se,g,u,o),ue=new Fv(w,g,Ce),Me=new Zv(M,Ve,Ce,Se),he=new ig(M,ve,Ve),xe=new fg(M,ve,Ve),Ve.programs=O.programs,w.capabilities=Ce,w.extensions=ve,w.properties=q,w.renderLists=re,w.shadowMap=ue,w.state=Se,w.info=Ve}Ze();let R=new pd(w,M);this.xr=R,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let x=ve.get("WEBGL_lose_context");if(x)x.loseContext()},this.forceContextRestore=function(){let x=ve.get("WEBGL_lose_context");if(x)x.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(x){if(x===void 0)return;Q=x,this.setSize(X,V,!1)},this.getSize=function(x){return x.set(X,V)},this.setSize=function(x,U,j=!0){if(R.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(X=x,V=U,t.width=Math.floor(x*Q),t.height=Math.floor(U*Q),j===!0)t.style.width=x+"px",t.style.height=U+"px";this.setViewport(0,0,x,U)},this.getDrawingBufferSize=function(x){return x.set(X*Q,V*Q).floor()},this.setDrawingBufferSize=function(x,U,j){X=x,V=U,Q=j,t.width=Math.floor(x*j),t.height=Math.floor(U*j),this.setViewport(0,0,x,U)},this.getCurrentViewport=function(x){return x.copy(_)},this.getViewport=function(x){return x.copy(J)},this.setViewport=function(x,U,j,Z){if(x.isVector4)J.set(x.x,x.y,x.z,x.w);else J.set(x,U,j,Z);Se.viewport(_.copy(J).multiplyScalar(Q).round())},this.getScissor=function(x){return x.copy(ie)},this.setScissor=function(x,U,j,Z){if(x.isVector4)ie.set(x.x,x.y,x.z,x.w);else ie.set(x,U,j,Z);Se.scissor(E.copy(ie).multiplyScalar(Q).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(x){Se.setScissorTest(fe=x)},this.setOpaqueSort=function(x){G=x},this.setTransparentSort=function(x){z=x},this.getClearColor=function(x){return x.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(x=!0,U=!0,j=!0){let Z=0;if(x){let F=!1;if(C!==null){let le=C.texture.format;F=le===oo||le===ao||le===ro}if(F){let le=C.texture.type,be=le===ni||le===ts||le===Ps||le===ns||le===io||le===so,ke=Pe.getClearColor(),Ee=Pe.getClearAlpha(),{r:Fe,g:Be,b:Ie}=ke;if(be)m[0]=Fe,m[1]=Be,m[2]=Ie,m[3]=Ee,M.clearBufferuiv(M.COLOR,0,m);else v[0]=Fe,v[1]=Be,v[2]=Ie,v[3]=Ee,M.clearBufferiv(M.COLOR,0,v)}else Z|=M.COLOR_BUFFER_BIT}if(U)Z|=M.DEPTH_BUFFER_BIT;if(j)Z|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);M.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Pe.dispose(),re.dispose(),Y.dispose(),q.dispose(),Ue.dispose(),Xe.dispose(),g.dispose(),ze.dispose(),Me.dispose(),O.dispose(),R.dispose(),R.removeEventListener("sessionstart",An),R.removeEventListener("sessionend",kn),li.stop()};function ye(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let x=Ve.autoReset,U=ue.enabled,j=ue.autoUpdate,Z=ue.needsUpdate,F=ue.type;Ze(),Ve.autoReset=x,ue.enabled=U,ue.autoUpdate=j,ue.needsUpdate=Z,ue.type=F}function Ae(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function oe(x){let U=x.target;U.removeEventListener("dispose",oe),ne(U)}function ne(x){Re(x),q.remove(x)}function Re(x){let U=q.get(x).programs;if(U!==void 0){if(U.forEach(function(j){O.releaseProgram(j)}),x.isShaderMaterial)O.releaseShaderCache(x)}}this.renderBufferDirect=function(x,U,j,Z,F,le){if(U===null)U=ce;let be=F.isMesh&&F.matrixWorld.determinant()<0,ke=bu(x,U,j,Z,F);Se.setMaterial(Z,be);let Ee=j.index,Fe=1;if(Z.wireframe===!0){if(Ee=T.getWireframeAttribute(j),Ee===void 0)return;Fe=2}let Be=j.drawRange,Ie=j.attributes.position,Ye=Be.start*Fe,at=(Be.start+Be.count)*Fe;if(le!==null)Ye=Math.max(Ye,le.start*Fe),at=Math.min(at,(le.start+le.count)*Fe);if(Ee!==null)Ye=Math.max(Ye,0),at=Math.min(at,Ee.count);else if(Ie!==void 0&&Ie!==null)Ye=Math.max(Ye,0),at=Math.min(at,Ie.count);let yt=at-Ye;if(yt<0||yt===1/0)return;ze.setup(F,Z,ke,j,Ee);let pt,ut=he;if(Ee!==null)pt=tt.get(Ee),ut=xe,ut.setIndex(pt);if(F.isMesh)if(Z.wireframe===!0)Se.setLineWidth(Z.wireframeLinewidth*de()),ut.setMode(M.LINES);else ut.setMode(M.TRIANGLES);else if(F.isLine){let Ne=Z.linewidth;if(Ne===void 0)Ne=1;if(Se.setLineWidth(Ne*de()),F.isLineSegments)ut.setMode(M.LINES);else if(F.isLineLoop)ut.setMode(M.LINE_LOOP);else ut.setMode(M.LINE_STRIP)}else if(F.isPoints)ut.setMode(M.POINTS);else if(F.isSprite)ut.setMode(M.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Zi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(!ve.get("WEBGL_multi_draw")){let{_multiDrawStarts:Ne,_multiDrawCounts:gt,_multiDrawCount:Qe}=F,tn=Ee?tt.get(Ee).bytesPerElement:1,Ri=q.get(Z).currentProgram.getUniforms();for(let nn=0;nn<Qe;nn++)Ri.setValue(M,"_gl_DrawID",nn),ut.render(Ne[nn]/tn,gt[nn])}else ut.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else if(F.isInstancedMesh)ut.renderInstances(Ye,yt,F.count);else if(j.isInstancedBufferGeometry){let Ne=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,gt=Math.min(j.instanceCount,Ne);ut.renderInstances(Ye,yt,gt)}else ut.render(Ye,yt)};function He(x,U,j){if(x.transparent===!0&&x.side===It&&x.forceSinglePass===!1)x.side=an,x.needsUpdate=!0,or(x,U,j),x.side=ei,x.needsUpdate=!0,or(x,U,j),x.side=It;else or(x,U,j)}this.compile=function(x,U,j=null){if(j===null)j=x;if(f=Y.get(j),f.init(U),A.push(f),j.traverseVisible(function(F){if(F.isLight&&F.layers.test(U.layers)){if(f.pushLight(F),F.castShadow)f.pushShadow(F)}}),x!==j)x.traverseVisible(function(F){if(F.isLight&&F.layers.test(U.layers)){if(f.pushLight(F),F.castShadow)f.pushShadow(F)}});f.setupLights();let Z=new Set;return x.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let le=F.material;if(le)if(Array.isArray(le))for(let be=0;be<le.length;be++){let ke=le[be];He(ke,j,F),Z.add(ke)}else He(le,j,F),Z.add(le)}),f=A.pop(),Z},this.compileAsync=function(x,U,j=null){let Z=this.compile(x,U,j);return new Promise((F)=>{function le(){if(Z.forEach(function(be){if(q.get(be).currentProgram.isReady())Z.delete(be)}),Z.size===0){F(x);return}setTimeout(le,10)}if(ve.get("KHR_parallel_shader_compile")!==null)le();else setTimeout(le,10)})};let dt=null;function rt(x){if(dt)dt(x)}function An(){li.stop()}function kn(){li.start()}let li=new id;if(li.setAnimationLoop(rt),typeof self<"u")li.setContext(self);this.setAnimationLoop=function(x){dt=x,R.setAnimationLoop(x),x===null?li.stop():li.start()},R.addEventListener("sessionstart",An),R.addEventListener("sessionend",kn),this.render=function(x,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(x.matrixWorldAutoUpdate===!0)x.updateMatrixWorld();if(U.parent===null&&U.matrixWorldAutoUpdate===!0)U.updateMatrixWorld();if(R.enabled===!0&&R.isPresenting===!0){if(R.cameraAutoUpdate===!0)R.updateCamera(U);U=R.getCamera()}if(x.isScene===!0)x.onBeforeRender(w,x,U,C);if(f=Y.get(x,A.length),f.init(U),A.push(f),N.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),_e.setFromProjectionMatrix(N,Bo,U.reversedDepth),H=this.localClippingEnabled,we=Te.init(this.clippingPlanes,H),y=re.get(x,p.length),y.init(),p.push(y),R.enabled===!0&&R.isPresenting===!0){let le=w.xr.getDepthSensingMesh();if(le!==null)Aa(le,U,-1/0,w.sortObjects)}if(Aa(x,U,0,w.sortObjects),y.finish(),w.sortObjects===!0)y.sort(G,z);if(ae=R.enabled===!1||R.isPresenting===!1||R.hasDepthSensing()===!1,ae)Pe.addToRenderList(y,x);if(this.info.render.frame++,we===!0)Te.beginShadows();let j=f.state.shadowsArray;if(ue.render(j,x,U),we===!0)Te.endShadows();if(this.info.autoReset===!0)this.info.reset();let Z=y.opaque,F=y.transmissive;if(f.setupLights(),U.isArrayCamera){let le=U.cameras;if(F.length>0)for(let be=0,ke=le.length;be<ke;be++){let Ee=le[be];ah(Z,F,x,Ee)}if(ae)Pe.render(x);for(let be=0,ke=le.length;be<ke;be++){let Ee=le[be];rh(y,x,Ee,Ee.viewport)}}else{if(F.length>0)ah(Z,F,x,U);if(ae)Pe.render(x);rh(y,x,U)}if(C!==null&&k===0)te.updateMultisampleRenderTarget(C),te.updateRenderTargetMipmap(C);if(x.isScene===!0)x.onAfterRender(w,x,U);if(ze.resetDefaultState(),I=-1,b=null,A.pop(),A.length>0){if(f=A[A.length-1],we===!0)Te.setGlobalState(w.clippingPlanes,f.state.camera)}else f=null;if(p.pop(),p.length>0)y=p[p.length-1];else y=null};function Aa(x,U,j,Z){if(x.visible===!1)return;if(x.layers.test(U.layers)){if(x.isGroup)j=x.renderOrder;else if(x.isLOD){if(x.autoUpdate===!0)x.update(U)}else if(x.isLight){if(f.pushLight(x),x.castShadow)f.pushShadow(x)}else if(x.isSprite){if(!x.frustumCulled||_e.intersectsSprite(x)){if(Z)se.setFromMatrixPosition(x.matrixWorld).applyMatrix4(N);let be=g.update(x),ke=x.material;if(ke.visible)y.push(x,be,ke,j,se.z,null)}}else if(x.isMesh||x.isLine||x.isPoints){if(!x.frustumCulled||_e.intersectsObject(x)){let be=g.update(x),ke=x.material;if(Z){if(x.boundingSphere!==void 0){if(x.boundingSphere===null)x.computeBoundingSphere();se.copy(x.boundingSphere.center)}else{if(be.boundingSphere===null)be.computeBoundingSphere();se.copy(be.boundingSphere.center)}se.applyMatrix4(x.matrixWorld).applyMatrix4(N)}if(Array.isArray(ke)){let Ee=be.groups;for(let Fe=0,Be=Ee.length;Fe<Be;Fe++){let Ie=Ee[Fe],Ye=ke[Ie.materialIndex];if(Ye&&Ye.visible)y.push(x,be,Ye,j,se.z,Ie)}}else if(ke.visible)y.push(x,be,ke,j,se.z,null)}}}let le=x.children;for(let be=0,ke=le.length;be<ke;be++)Aa(le[be],U,j,Z)}function rh(x,U,j,Z){let{opaque:F,transmissive:le,transparent:be}=x;if(f.setupLightsView(j),we===!0)Te.setGlobalState(w.clippingPlanes,j);if(Z)Se.viewport(_.copy(Z));if(F.length>0)ar(F,U,j);if(le.length>0)ar(le,U,j);if(be.length>0)ar(be,U,j);Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function ah(x,U,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(f.state.transmissionRenderTarget[Z.id]===void 0)f.state.transmissionRenderTarget[Z.id]=new Gn(1,1,{generateMipmaps:!0,type:ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float")?Ds:ni,minFilter:es,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace});let le=f.state.transmissionRenderTarget[Z.id],be=Z.viewport||_;le.setSize(be.z*w.transmissionResolutionScale,be.w*w.transmissionResolutionScale);let ke=w.getRenderTarget(),Ee=w.getActiveCubeFace(),Fe=w.getActiveMipmapLevel();if(w.setRenderTarget(le),w.getClearColor(W),B=w.getClearAlpha(),B<1)w.setClearColor(16777215,0.5);if(w.clear(),ae)Pe.render(j);let Be=w.toneMapping;w.toneMapping=Mn;let Ie=Z.viewport;if(Z.viewport!==void 0)Z.viewport=void 0;if(f.setupLightsView(Z),we===!0)Te.setGlobalState(w.clippingPlanes,Z);if(ar(x,j,Z),te.updateMultisampleRenderTarget(le),te.updateRenderTargetMipmap(le),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let at=0,yt=U.length;at<yt;at++){let pt=U[at],{object:ut,geometry:Ne,material:gt,group:Qe}=pt;if(gt.side===It&&ut.layers.test(Z.layers)){let tn=gt.side;gt.side=an,gt.needsUpdate=!0,oh(ut,j,Z,Ne,gt,Qe),gt.side=tn,gt.needsUpdate=!0,Ye=!0}}if(Ye===!0)te.updateMultisampleRenderTarget(le),te.updateRenderTargetMipmap(le)}if(w.setRenderTarget(ke,Ee,Fe),w.setClearColor(W,B),Ie!==void 0)Z.viewport=Ie;w.toneMapping=Be}function ar(x,U,j){let Z=U.isScene===!0?U.overrideMaterial:null;for(let F=0,le=x.length;F<le;F++){let be=x[F],{object:ke,geometry:Ee,group:Fe,material:Be}=be;if(Be.allowOverride===!0&&Z!==null)Be=Z;if(ke.layers.test(j.layers))oh(ke,U,j,Ee,Be,Fe)}}function oh(x,U,j,Z,F,le){if(x.onBeforeRender(w,U,j,Z,F,le),x.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),F.onBeforeRender(w,U,j,Z,x,le),F.transparent===!0&&F.side===It&&F.forceSinglePass===!1)F.side=an,F.needsUpdate=!0,w.renderBufferDirect(j,U,Z,F,x,le),F.side=ei,F.needsUpdate=!0,w.renderBufferDirect(j,U,Z,F,x,le),F.side=It;else w.renderBufferDirect(j,U,Z,F,x,le);x.onAfterRender(w,U,j,Z,F,le)}function or(x,U,j){if(U.isScene!==!0)U=ce;let Z=q.get(x),F=f.state.lights,le=f.state.shadowsArray,be=F.state.version,ke=O.getParameters(x,F.state,le,U,j),Ee=O.getProgramCacheKey(ke),Fe=Z.programs;if(Z.environment=x.isMeshStandardMaterial?U.environment:null,Z.fog=U.fog,Z.envMap=(x.isMeshStandardMaterial?Xe:Ue).get(x.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&x.envMap===null?U.environmentRotation:x.envMapRotation,Fe===void 0)x.addEventListener("dispose",oe),Fe=new Map,Z.programs=Fe;let Be=Fe.get(Ee);if(Be!==void 0){if(Z.currentProgram===Be&&Z.lightsStateVersion===be)return hh(x,ke),Be}else ke.uniforms=O.getUniforms(x),x.onBeforeCompile(ke,w),Be=O.acquireProgram(ke,Ee),Fe.set(Ee,Be),Z.uniforms=ke.uniforms;let Ie=Z.uniforms;if(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)Ie.clippingPlanes=Te.uniform;if(hh(x,ke),Z.needsLights=wu(x),Z.lightsStateVersion=be,Z.needsLights)Ie.ambientLightColor.value=F.state.ambient,Ie.lightProbe.value=F.state.probe,Ie.directionalLights.value=F.state.directional,Ie.directionalLightShadows.value=F.state.directionalShadow,Ie.spotLights.value=F.state.spot,Ie.spotLightShadows.value=F.state.spotShadow,Ie.rectAreaLights.value=F.state.rectArea,Ie.ltc_1.value=F.state.rectAreaLTC1,Ie.ltc_2.value=F.state.rectAreaLTC2,Ie.pointLights.value=F.state.point,Ie.pointLightShadows.value=F.state.pointShadow,Ie.hemisphereLights.value=F.state.hemi,Ie.directionalShadowMap.value=F.state.directionalShadowMap,Ie.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ie.spotShadowMap.value=F.state.spotShadowMap,Ie.spotLightMatrix.value=F.state.spotLightMatrix,Ie.spotLightMap.value=F.state.spotLightMap,Ie.pointShadowMap.value=F.state.pointShadowMap,Ie.pointShadowMatrix.value=F.state.pointShadowMatrix;return Z.currentProgram=Be,Z.uniformsList=null,Be}function lh(x){if(x.uniformsList===null){let U=x.currentProgram.getUniforms();x.uniformsList=Xs.seqWithValue(U.seq,x.uniforms)}return x.uniformsList}function hh(x,U){let j=q.get(x);j.outputColorSpace=U.outputColorSpace,j.batching=U.batching,j.batchingColor=U.batchingColor,j.instancing=U.instancing,j.instancingColor=U.instancingColor,j.instancingMorph=U.instancingMorph,j.skinning=U.skinning,j.morphTargets=U.morphTargets,j.morphNormals=U.morphNormals,j.morphColors=U.morphColors,j.morphTargetsCount=U.morphTargetsCount,j.numClippingPlanes=U.numClippingPlanes,j.numIntersection=U.numClipIntersection,j.vertexAlphas=U.vertexAlphas,j.vertexTangents=U.vertexTangents,j.toneMapping=U.toneMapping}function bu(x,U,j,Z,F){if(U.isScene!==!0)U=ce;te.resetTextureUnits();let le=U.fog,be=Z.isMeshStandardMaterial?U.environment:null,ke=C===null?w.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ls,Ee=(Z.isMeshStandardMaterial?Xe:Ue).get(Z.envMap||be),Fe=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Be=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ie=!!j.morphAttributes.position,Ye=!!j.morphAttributes.normal,at=!!j.morphAttributes.color,yt=Mn;if(Z.toneMapped){if(C===null||C.isXRRenderTarget===!0)yt=w.toneMapping}let pt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ut=pt!==void 0?pt.length:0,Ne=q.get(Z),gt=f.state.lights;if(we===!0){if(H===!0||x!==b){let Bt=x===b&&Z.id===I;Te.setState(Z,x,Bt)}}let Qe=!1;if(Z.version===Ne.__version){if(Ne.needsLights&&Ne.lightsStateVersion!==gt.state.version)Qe=!0;else if(Ne.outputColorSpace!==ke)Qe=!0;else if(F.isBatchedMesh&&Ne.batching===!1)Qe=!0;else if(!F.isBatchedMesh&&Ne.batching===!0)Qe=!0;else if(F.isBatchedMesh&&Ne.batchingColor===!0&&F.colorTexture===null)Qe=!0;else if(F.isBatchedMesh&&Ne.batchingColor===!1&&F.colorTexture!==null)Qe=!0;else if(F.isInstancedMesh&&Ne.instancing===!1)Qe=!0;else if(!F.isInstancedMesh&&Ne.instancing===!0)Qe=!0;else if(F.isSkinnedMesh&&Ne.skinning===!1)Qe=!0;else if(!F.isSkinnedMesh&&Ne.skinning===!0)Qe=!0;else if(F.isInstancedMesh&&Ne.instancingColor===!0&&F.instanceColor===null)Qe=!0;else if(F.isInstancedMesh&&Ne.instancingColor===!1&&F.instanceColor!==null)Qe=!0;else if(F.isInstancedMesh&&Ne.instancingMorph===!0&&F.morphTexture===null)Qe=!0;else if(F.isInstancedMesh&&Ne.instancingMorph===!1&&F.morphTexture!==null)Qe=!0;else if(Ne.envMap!==Ee)Qe=!0;else if(Z.fog===!0&&Ne.fog!==le)Qe=!0;else if(Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==Te.numPlanes||Ne.numIntersection!==Te.numIntersection))Qe=!0;else if(Ne.vertexAlphas!==Fe)Qe=!0;else if(Ne.vertexTangents!==Be)Qe=!0;else if(Ne.morphTargets!==Ie)Qe=!0;else if(Ne.morphNormals!==Ye)Qe=!0;else if(Ne.morphColors!==at)Qe=!0;else if(Ne.toneMapping!==yt)Qe=!0;else if(Ne.morphTargetsCount!==ut)Qe=!0}else Qe=!0,Ne.__version=Z.version;let tn=Ne.currentProgram;if(Qe===!0)tn=or(Z,U,F);let Ri=!1,nn=!1,bs=!1,vt=tn.getUniforms(),hn=Ne.uniforms;if(Se.useProgram(tn.program))Ri=!0,nn=!0,bs=!0;if(Z.id!==I)I=Z.id,nn=!0;if(Ri||b!==x){if(Se.buffers.depth.getReversed()&&x.reversedDepth!==!0)x._reversedDepth=!0,x.updateProjectionMatrix();vt.setValue(M,"projectionMatrix",x.projectionMatrix),vt.setValue(M,"viewMatrix",x.matrixWorldInverse);let qt=vt.map.cameraPosition;if(qt!==void 0)qt.setValue(M,K.setFromMatrixPosition(x.matrixWorld));if(Ce.logarithmicDepthBuffer)vt.setValue(M,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2));if(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)vt.setValue(M,"isOrthographic",x.isOrthographicCamera===!0);if(b!==x)b=x,nn=!0,bs=!0}if(F.isSkinnedMesh){vt.setOptional(M,F,"bindMatrix"),vt.setOptional(M,F,"bindMatrixInverse");let Bt=F.skeleton;if(Bt){if(Bt.boneTexture===null)Bt.computeBoneTexture();vt.setValue(M,"boneTexture",Bt.boneTexture,te)}}if(F.isBatchedMesh){if(vt.setOptional(M,F,"batchingTexture"),vt.setValue(M,"batchingTexture",F._matricesTexture,te),vt.setOptional(M,F,"batchingIdTexture"),vt.setValue(M,"batchingIdTexture",F._indirectTexture,te),vt.setOptional(M,F,"batchingColorTexture"),F._colorsTexture!==null)vt.setValue(M,"batchingColorTexture",F._colorsTexture,te)}let cn=j.morphAttributes;if(cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)Oe.update(F,j,tn);if(nn||Ne.receiveShadow!==F.receiveShadow)Ne.receiveShadow=F.receiveShadow,vt.setValue(M,"receiveShadow",F.receiveShadow);if(Z.isMeshGouraudMaterial&&Z.envMap!==null)hn.envMap.value=Ee,hn.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1;if(Z.isMeshStandardMaterial&&Z.envMap===null&&U.environment!==null)hn.envMapIntensity.value=U.environmentIntensity;if(nn){if(vt.setValue(M,"toneMappingExposure",w.toneMappingExposure),Ne.needsLights)xu(hn,bs);if(le&&Z.fog===!0)ee.refreshFogUniforms(hn,le);ee.refreshMaterialUniforms(hn,Z,Q,V,f.state.transmissionRenderTarget[x.id]),Xs.upload(M,lh(Ne),hn,te)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0)Xs.upload(M,lh(Ne),hn,te),Z.uniformsNeedUpdate=!1;if(Z.isSpriteMaterial)vt.setValue(M,"center",F.center);if(vt.setValue(M,"modelViewMatrix",F.modelViewMatrix),vt.setValue(M,"normalMatrix",F.normalMatrix),vt.setValue(M,"modelMatrix",F.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let Bt=Z.uniformsGroups;for(let qt=0,ka=Bt.length;qt<ka;qt++){let hi=Bt[qt];Me.update(hi,tn),Me.bind(hi,tn)}}return tn}function xu(x,U){x.ambientLightColor.needsUpdate=U,x.lightProbe.needsUpdate=U,x.directionalLights.needsUpdate=U,x.directionalLightShadows.needsUpdate=U,x.pointLights.needsUpdate=U,x.pointLightShadows.needsUpdate=U,x.spotLights.needsUpdate=U,x.spotLightShadows.needsUpdate=U,x.rectAreaLights.needsUpdate=U,x.hemisphereLights.needsUpdate=U}function wu(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(x,U,j){let Z=q.get(x);if(Z.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1)Z.__useRenderToTexture=!1;q.get(x.texture).__webglTexture=U,q.get(x.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:j,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,U){let j=q.get(x);j.__webglFramebuffer=U,j.__useDefaultFramebuffer=U===void 0};let Mu=M.createFramebuffer();this.setRenderTarget=function(x,U=0,j=0){C=x,P=U,k=j;let Z=!0,F=null,le=!1,be=!1;if(x){let Ee=q.get(x);if(Ee.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(M.FRAMEBUFFER,null),Z=!1;else if(Ee.__webglFramebuffer===void 0)te.setupRenderTarget(x);else if(Ee.__hasExternalTextures)te.rebindTextures(x,q.get(x.texture).__webglTexture,q.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let Ie=x.depthTexture;if(Ee.__boundDepthTexture!==Ie){if(Ie!==null&&q.has(Ie)&&(x.width!==Ie.image.width||x.height!==Ie.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(x)}}let Fe=x.texture;if(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)be=!0;let Be=q.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget){if(Array.isArray(Be[U]))F=Be[U][j];else F=Be[U];le=!0}else if(x.samples>0&&te.useMultisampledRTT(x)===!1)F=q.get(x).__webglMultisampledFramebuffer;else if(Array.isArray(Be))F=Be[j];else F=Be;_.copy(x.viewport),E.copy(x.scissor),L=x.scissorTest}else _.copy(J).multiplyScalar(Q).floor(),E.copy(ie).multiplyScalar(Q).floor(),L=fe;if(j!==0)F=Mu;if(Se.bindFramebuffer(M.FRAMEBUFFER,F)&&Z)Se.drawBuffers(x,F);if(Se.viewport(_),Se.scissor(E),Se.setScissorTest(L),le){let Ee=q.get(x.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ee.__webglTexture,j)}else if(be){let Ee=U;for(let Fe=0;Fe<x.textures.length;Fe++){let Be=q.get(x.textures[Fe]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+Fe,Be.__webglTexture,j,Ee)}}else if(x!==null&&j!==0){let Ee=q.get(x.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,Ee.__webglTexture,j)}I=-1},this.readRenderTargetPixels=function(x,U,j,Z,F,le,be,ke=0){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=q.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&be!==void 0)Ee=Ee[be];if(Ee){Se.bindFramebuffer(M.FRAMEBUFFER,Ee);try{let Fe=x.textures[ke],{format:Be,type:Ie}=Fe;if(!Ce.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ce.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(U>=0&&U<=x.width-Z&&(j>=0&&j<=x.height-F)){if(x.textures.length>1)M.readBuffer(M.COLOR_ATTACHMENT0+ke);M.readPixels(U,j,Z,F,De.convert(Be),De.convert(Ie),le)}}finally{let Fe=C!==null?q.get(C).__webglFramebuffer:null;Se.bindFramebuffer(M.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(x,U,j,Z,F,le,be,ke=0){if(!(x&&x.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=q.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&be!==void 0)Ee=Ee[be];if(Ee)if(U>=0&&U<=x.width-Z&&(j>=0&&j<=x.height-F)){Se.bindFramebuffer(M.FRAMEBUFFER,Ee);let Fe=x.textures[ke],{format:Be,type:Ie}=Fe;if(!Ce.textureFormatReadable(Be))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ce.textureTypeReadable(Ie))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=M.createBuffer();if(M.bindBuffer(M.PIXEL_PACK_BUFFER,Ye),M.bufferData(M.PIXEL_PACK_BUFFER,le.byteLength,M.STREAM_READ),x.textures.length>1)M.readBuffer(M.COLOR_ATTACHMENT0+ke);M.readPixels(U,j,Z,F,De.convert(Be),De.convert(Ie),0);let at=C!==null?q.get(C).__webglFramebuffer:null;Se.bindFramebuffer(M.FRAMEBUFFER,at);let yt=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await Rc(M,yt,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,Ye),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,le),M.deleteBuffer(Ye),M.deleteSync(yt),le}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,U=null,j=0){let Z=Math.pow(2,-j),F=Math.floor(x.image.width*Z),le=Math.floor(x.image.height*Z),be=U!==null?U.x:0,ke=U!==null?U.y:0;te.setTexture2D(x,0),M.copyTexSubImage2D(M.TEXTURE_2D,j,0,0,be,ke,F,le),Se.unbindTexture()};let Su=M.createFramebuffer(),Tu=M.createFramebuffer();if(this.copyTextureToTexture=function(x,U,j=null,Z=null,F=0,le=null){if(le===null)if(F!==0)Zi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=F,F=0;else le=0;let be,ke,Ee,Fe,Be,Ie,Ye,at,yt,pt=x.isCompressedTexture?x.mipmaps[le]:x.image;if(j!==null)be=j.max.x-j.min.x,ke=j.max.y-j.min.y,Ee=j.isBox3?j.max.z-j.min.z:1,Fe=j.min.x,Be=j.min.y,Ie=j.isBox3?j.min.z:0;else{let cn=Math.pow(2,-F);if(be=Math.floor(pt.width*cn),ke=Math.floor(pt.height*cn),x.isDataArrayTexture)Ee=pt.depth;else if(x.isData3DTexture)Ee=Math.floor(pt.depth*cn);else Ee=1;Fe=0,Be=0,Ie=0}if(Z!==null)Ye=Z.x,at=Z.y,yt=Z.z;else Ye=0,at=0,yt=0;let ut=De.convert(U.format),Ne=De.convert(U.type),gt;if(U.isData3DTexture)te.setTexture3D(U,0),gt=M.TEXTURE_3D;else if(U.isDataArrayTexture||U.isCompressedArrayTexture)te.setTexture2DArray(U,0),gt=M.TEXTURE_2D_ARRAY;else te.setTexture2D(U,0),gt=M.TEXTURE_2D;M.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,U.flipY),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),M.pixelStorei(M.UNPACK_ALIGNMENT,U.unpackAlignment);let Qe=M.getParameter(M.UNPACK_ROW_LENGTH),tn=M.getParameter(M.UNPACK_IMAGE_HEIGHT),Ri=M.getParameter(M.UNPACK_SKIP_PIXELS),nn=M.getParameter(M.UNPACK_SKIP_ROWS),bs=M.getParameter(M.UNPACK_SKIP_IMAGES);M.pixelStorei(M.UNPACK_ROW_LENGTH,pt.width),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,pt.height),M.pixelStorei(M.UNPACK_SKIP_PIXELS,Fe),M.pixelStorei(M.UNPACK_SKIP_ROWS,Be),M.pixelStorei(M.UNPACK_SKIP_IMAGES,Ie);let vt=x.isDataArrayTexture||x.isData3DTexture,hn=U.isDataArrayTexture||U.isData3DTexture;if(x.isDepthTexture){let cn=q.get(x),Bt=q.get(U),qt=q.get(cn.__renderTarget),ka=q.get(Bt.__renderTarget);Se.bindFramebuffer(M.READ_FRAMEBUFFER,qt.__webglFramebuffer),Se.bindFramebuffer(M.DRAW_FRAMEBUFFER,ka.__webglFramebuffer);for(let hi=0;hi<Ee;hi++){if(vt)M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,q.get(x).__webglTexture,F,Ie+hi),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,q.get(U).__webglTexture,le,yt+hi);M.blitFramebuffer(Fe,Be,be,ke,Ye,at,be,ke,M.DEPTH_BUFFER_BIT,M.NEAREST)}Se.bindFramebuffer(M.READ_FRAMEBUFFER,null),Se.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(F!==0||x.isRenderTargetTexture||q.has(x)){let cn=q.get(x),Bt=q.get(U);Se.bindFramebuffer(M.READ_FRAMEBUFFER,Su),Se.bindFramebuffer(M.DRAW_FRAMEBUFFER,Tu);for(let qt=0;qt<Ee;qt++){if(vt)M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,cn.__webglTexture,F,Ie+qt);else M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,cn.__webglTexture,F);if(hn)M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Bt.__webglTexture,le,yt+qt);else M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,Bt.__webglTexture,le);if(F!==0)M.blitFramebuffer(Fe,Be,be,ke,Ye,at,be,ke,M.COLOR_BUFFER_BIT,M.NEAREST);else if(hn)M.copyTexSubImage3D(gt,le,Ye,at,yt+qt,Fe,Be,be,ke);else M.copyTexSubImage2D(gt,le,Ye,at,Fe,Be,be,ke)}Se.bindFramebuffer(M.READ_FRAMEBUFFER,null),Se.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(hn)if(x.isDataTexture||x.isData3DTexture)M.texSubImage3D(gt,le,Ye,at,yt,be,ke,Ee,ut,Ne,pt.data);else if(U.isCompressedArrayTexture)M.compressedTexSubImage3D(gt,le,Ye,at,yt,be,ke,Ee,ut,pt.data);else M.texSubImage3D(gt,le,Ye,at,yt,be,ke,Ee,ut,Ne,pt);else if(x.isDataTexture)M.texSubImage2D(M.TEXTURE_2D,le,Ye,at,be,ke,ut,Ne,pt.data);else if(x.isCompressedTexture)M.compressedTexSubImage2D(M.TEXTURE_2D,le,Ye,at,pt.width,pt.height,ut,pt.data);else M.texSubImage2D(M.TEXTURE_2D,le,Ye,at,be,ke,ut,Ne,pt);if(M.pixelStorei(M.UNPACK_ROW_LENGTH,Qe),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,tn),M.pixelStorei(M.UNPACK_SKIP_PIXELS,Ri),M.pixelStorei(M.UNPACK_SKIP_ROWS,nn),M.pixelStorei(M.UNPACK_SKIP_IMAGES,bs),le===0&&U.generateMipmaps)M.generateMipmap(gt);Se.unbindTexture()},this.initRenderTarget=function(x){if(q.get(x).__webglFramebuffer===void 0)te.setupRenderTarget(x)},this.initTexture=function(x){if(x.isCubeTexture)te.setTextureCube(x,0);else if(x.isData3DTexture)te.setTexture3D(x,0);else if(x.isDataArrayTexture||x.isCompressedArrayTexture)te.setTexture2DArray(x,0);else te.setTexture2D(x,0);Se.unbindTexture()},this.resetState=function(){P=0,k=0,C=null,Se.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bo}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}}var md={type:"change"},wl={type:"start"},vd={type:"end"},aa=new ss,gd=new xn,Kv=Math.cos(70*Go.DEG2RAD),Tt=new D,Jt=2*Math.PI,lt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},xl=0.000001;class Ml extends ta{constructor(e,t=null){super(e,t);if(this.state=lt.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$n.ROTATE,MIDDLE:$n.DOLLY,RIGHT:$n.PAN},this.touches={ONE:Qn.ROTATE,TWO:Qn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Sn,this._lastTargetPosition=new D,this._quat=new Sn().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Vs,this._sphericalDelta=new Vs,this._scale=1,this._panOffset=new D,this._rotateStart=new Ge,this._rotateEnd=new Ge,this._rotateDelta=new Ge,this._panStart=new Ge,this._panEnd=new Ge,this._panDelta=new Ge,this._dollyStart=new Ge,this._dollyEnd=new Ge,this._dollyDelta=new Ge,this._dollyDirection=new D,this._mouse=new Ge,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Yv.bind(this),this._onPointerDown=qv.bind(this),this._onPointerUp=Jv.bind(this),this._onContextMenu=s_.bind(this),this._onMouseWheel=e_.bind(this),this._onKeyDown=t_.bind(this),this._onTouchStart=n_.bind(this),this._onTouchMove=i_.bind(this),this._onMouseDown=$v.bind(this),this._onMouseMove=Qv.bind(this),this._interceptControlDown=r_.bind(this),this._interceptControlUp=a_.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(md),this.update(),this.state=lt.NONE}update(e=null){let t=this.object.position;if(Tt.copy(t).sub(this.target),Tt.applyQuaternion(this._quat),this._spherical.setFromVector3(Tt),this.autoRotate&&this.state===lt.NONE)this._rotateLeft(this._getAutoRotationAngle(e));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;if(isFinite(n)&&isFinite(i)){if(n<-Math.PI)n+=Jt;else if(n>Math.PI)n-=Jt;if(i<-Math.PI)i+=Jt;else if(i>Math.PI)i-=Jt;if(n<=i)this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(Tt.setFromSpherical(this._spherical),Tt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Tt),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let a=Tt.length();r=this._clampDistance(a*this._scale);let o=a-r;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),s=!!o}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=o!==this.object.zoom;let l=new D(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),r=Tt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(r!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position);else if(aa.origin.copy(this.object.position),aa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(aa.direction))<Kv)this.object.lookAt(this.target);else gd.setFromNormalAndCoplanarPoint(this.object.up,this.target),aa.intersectPlane(gd,this.target)}else if(this.object.isOrthographicCamera){let r=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom)this.object.updateProjectionMatrix(),s=!0}if(this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>xl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>xl||this._lastTargetPosition.distanceToSquared(this.target)>xl)return this.dispatchEvent(md),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(e){if(e!==null)return Jt/60*this.autoRotateSpeed*e;else return Jt/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*0.01);return Math.pow(0.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Tt.setFromMatrixColumn(t,0),Tt.multiplyScalar(-e),this._panOffset.add(Tt)}_panUp(e,t){if(this.screenSpacePanning===!0)Tt.setFromMatrixColumn(t,1);else Tt.setFromMatrixColumn(t,0),Tt.crossVectors(this.object.up,Tt);Tt.multiplyScalar(e),this._panOffset.add(Tt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Tt.copy(i).sub(this.target);let s=Tt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,s=t-n.top,{width:r,height:a}=n;this._mouse.x=i/r*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Jt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Jt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){if(this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){if(this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0)this._dollyIn(this._getZoomScale(e.deltaY));else if(e.deltaY>0)this._dollyOut(this._getZoomScale(e.deltaY));this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(Jt*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);t=!0;break;case this.keys.BOTTOM:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(-Jt*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);t=!0;break;case this.keys.LEFT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(Jt*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);t=!0;break;case this.keys.RIGHT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(-Jt*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);t=!0;break}if(t)e.preventDefault(),this.update()}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enablePan)this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enableRotate)this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=0.5*(e.pageX+n.x),s=0.5*(e.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Jt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Jt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*0.5,a=(e.pageY+t.y)*0.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enablePan)this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enableRotate)this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];if(t===void 0)t=new Ge,this._pointerPositions[e.pointerId]=t;t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}if(e.ctrlKey&&!this._controlActive)n.deltaY*=10;return n}}function qv(e){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(e))return;if(this._addPointer(e),e.pointerType==="touch")this._onTouchStart(e);else this._onMouseDown(e)}function Yv(e){if(this.enabled===!1)return;if(e.pointerType==="touch")this._onTouchMove(e);else this._onMouseMove(e)}function Jv(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(vd),this.state=lt.NONE;break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function $v(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case $n.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=lt.DOLLY;break;case $n.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=lt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=lt.ROTATE}break;case $n.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=lt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=lt.PAN}break;default:this.state=lt.NONE}if(this.state!==lt.NONE)this.dispatchEvent(wl)}function Qv(e){switch(this.state){case lt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case lt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case lt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function e_(e){if(this.enabled===!1||this.enableZoom===!1||this.state!==lt.NONE)return;e.preventDefault(),this.dispatchEvent(wl),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(vd)}function t_(e){if(this.enabled===!1)return;this._handleKeyDown(e)}function n_(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case Qn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=lt.TOUCH_ROTATE;break;case Qn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=lt.TOUCH_PAN;break;default:this.state=lt.NONE}break;case 2:switch(this.touches.TWO){case Qn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=lt.TOUCH_DOLLY_PAN;break;case Qn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=lt.TOUCH_DOLLY_ROTATE;break;default:this.state=lt.NONE}break;default:this.state=lt.NONE}if(this.state!==lt.NONE)this.dispatchEvent(wl)}function i_(e){switch(this._trackPointer(e),this.state){case lt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case lt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case lt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case lt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=lt.NONE}}function s_(e){if(this.enabled===!1)return;e.preventDefault()}function r_(e){if(e.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function a_(e){if(e.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function ha(e,t,n){let i=e.length,s=new Uint32Array(2*i),r=new Float32Array(6*i),a=[];return e.forEach(([o,l,h],c)=>{let d=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let u=o;u<o+l;u++)for(let m=0,v=3*(n?n[u]:u);m<3;m++){let y=t[v+m];if(y<d[m])d[m]=y;if(y>d[m+3])d[m+3]=y}s[2*c]=o,s[2*c+1]=l,r.set(d,6*c),a.push(h)}),{n:i,at:s,box:r,id:a}}var Sl=new ot,_d=new Ge,Ti=new ea,Wn=new D,Ut=new D,oa=new D;function o_(e,t,n){let i=0,s=n;for(let r=0;r<3;r++){let a=r?r===1?Wn.y:Wn.z:Wn.x,o=r?r===1?Ut.y:Ut.z:Ut.x,l=e[6*t+r]-0.000001,h=e[6*t+r+3]+0.000001;if(Math.abs(o)<0.000000000001){if(a<l||a>h)return 1/0;continue}let c=(l-a)/o,d=(h-a)/o;if(c<d){if(c>i)i=c;if(d<s)s=d}else{if(d>i)i=d;if(c<s)s=c}if(i>s)return 1/0}return i}function la(e,t,n,i,s){let r=e[t],a=e[t+1],o=e[t+2],l=e[n]-r,h=e[n+1]-a,c=e[n+2]-o,d=e[i]-r,u=e[i+1]-a,m=e[i+2]-o,v=Ut.y*m-Ut.z*u,y=Ut.z*d-Ut.x*m,f=Ut.x*u-Ut.y*d,p=l*v+h*y+c*f;if(s?Math.abs(p)<0.00000000000000000001:p<0.00000000000000000001)return 1/0;let A=Wn.x-r,w=Wn.y-a,S=Wn.z-o,P=(A*v+w*y+S*f)/p;if(P<0||P>1)return 1/0;let k=w*c-S*h,C=S*l-A*c,I=A*h-w*l,b=(Ut.x*k+Ut.y*C+Ut.z*I)/p;if(b<0||P+b>1)return 1/0;return(d*k+u*C+m*I)/p}function yd({ren:e,cam:t,orb:n,roots:i,seen:s=()=>!0,front:r=()=>null,text:a,wide:o=()=>!1,redraw:l,tip:h}){let c=e.domElement,d=new Map,u=new Map,m=new Map,v=null,y=0,f=0,p=0,A=0,w=null,S=!1,P=!1,k=null,C=(z)=>{for(let J=z;J;J=J.parent)if(!J.visible)return!1;return!0},I=()=>k||=i.flatMap((z)=>{let J=[];return z.traverse((ie)=>{if(ie.isMesh&&!ie.userData.over&&!ie.userData.mute)J.push(ie)}),J});function b(z,J){t.updateMatrixWorld();for(let N of i)N.updateMatrixWorld();let ie=c.getBoundingClientRect();_d.set((z-ie.left)/ie.width*2-1,1-(J-ie.top)/ie.height*2),Ti.setFromCamera(_d,t);let fe=1/0,_e=null;for(let N of I()){if(N.material.transparent||!C(N))continue;let K=N.geometry,se=K.attributes.position.array,ce=N.userData.parts,ae=N.material.side===It;Sl.copy(N.matrixWorld).invert(),Wn.copy(Ti.ray.origin).applyMatrix4(Sl);{let M=Sl.elements,me=Ti.ray.direction;Ut.set(M[0]*me.x+M[4]*me.y+M[8]*me.z,M[1]*me.x+M[5]*me.y+M[9]*me.z,M[2]*me.x+M[6]*me.y+M[10]*me.z)}let de=(M,me)=>{if(M>t.near&&M<fe&&s(N,oa.copy(Ti.ray.direction).multiplyScalar(M).add(Ti.ray.origin)))fe=M,_e={m:N,who:me}};if(ce){let M=K.index?.array;for(let me=0;me<ce.n;me++)if(o_(ce.box,me,fe)<fe)for(let ve=ce.at[2*me],Ce=ve+ce.at[2*me+1];ve<Ce;ve+=3)de(M?la(se,3*M[ve],3*M[ve+1],3*M[ve+2],ae):la(se,3*ve,3*ve+3,3*ve+6,ae),ce.id[me])}else{if(!K.boundingSphere)K.computeBoundingSphere();let M=K.boundingSphere,me=oa.copy(M.center).sub(Wn).dot(Ut)/Ut.lengthSq();if(oa.copy(Ut).multiplyScalar(me).add(Wn).distanceToSquared(M.center)>M.radius**2)continue;let ve=K.index?.array,Ce=K.drawRange,Se=Math.min(ve?ve.length:se.length/3,Ce.start+Ce.count);for(let Ve=Ce.start;Ve+2<Se;Ve+=3)de(ve?la(se,3*ve[Ve],3*ve[Ve+1],3*ve[Ve+2],ae):la(se,3*Ve,3*Ve+3,3*Ve+6,ae),null)}}if(!_e)return null;let we=_e.who??_(_e.m),H=r(we,oa.copy(Ti.ray.direction).multiplyScalar(fe).add(Ti.ray.origin),t.position);return H?{m:_e.m,who:H,id:H}:{..._e,id:we}}let _=(z)=>z.userData.help||z.userData.layer;function E(z,J){let ie=new Yt;for(let N in z.geometry.attributes)if(N==="position")ie.setAttribute(N,z.geometry.attributes[N]);if(ie.setIndex(z.geometry.index),!J)ie.setDrawRange(z.geometry.drawRange.start,z.geometry.drawRange.count);ie.boundingSphere=z.geometry.boundingSphere||(z.geometry.computeBoundingSphere(),z.geometry.boundingSphere);let fe=z.material.clippingPlanes||null,_e=z.material.side,we=_e+"|"+(fe?fe.length:0);if(!d.has(we))d.set(we,new rs({color:16757575,transparent:!0,opacity:0.3,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4,clippingPlanes:fe,side:_e,toneMapped:!1}));for(let[N,K]of J||[])ie.addGroup(N,K,0);let H=new wt(ie,J?[d.get(we)]:d.get(we));if(H.userData.over=!0,H.renderOrder=5,H.visible=!1,H.frustumCulled=z.frustumCulled,z.parent.add(H),!z.matrixAutoUpdate)H.matrixAutoUpdate=!1,H.matrix.copy(z.matrix);else H.position.copy(z.position),H.quaternion.copy(z.quaternion),H.scale.copy(z.scale);return H}function L(z){if(o(z.id))return[];let J=z.who===null?z.m.uuid:z.id;if(m.has(J))return m.get(J);let ie=[];if(z.who===null)ie.push(E(z.m,null));else for(let fe of I()){let _e=fe.userData.parts,we=[];if(!_e)continue;for(let H=0;H<_e.n;H++)if(_e.id[H]===z.id){let N=_e.at[2*H],K=_e.at[2*H+1],se=we.at(-1);if(se&&se[0]+se[1]===N)se[1]+=K;else we.push([N,K])}if(we.length)ie.push(E(fe,we))}return m.set(J,ie),ie}function W(z,J,ie){let{offsetWidth:fe,offsetHeight:_e}=h,H=c.getBoundingClientRect(),N=Math.min(innerWidth,Math.max(H.right,fe+16))-8,K=innerHeight-8,se=ie?z-fe/2:z+16,ce=ie?J-_e-22:J+20;if(se+fe>N&&!ie)se=z-fe-12;if(se=Math.max(8,Math.min(se,N-fe)),ce+_e>K)ce=J-_e-14;if(ce<8)ce=Math.min(J+22,K-_e);h.style.transform=`translate(${Math.round(se)}px,${Math.round(ce)}px)`}function B(z){h.replaceChildren();let J=document.createElement("b");J.textContent=z[0],h.append(J);for(let[ie,fe]of[[1,"veta"],[2,"jistota"]])if(z[ie]){let _e=document.createElement("span");_e.className=fe,_e.textContent=z[ie],h.append(_e)}h.hidden=!1}function X(){if(clearTimeout(y),h.dataset.kind)delete h.dataset.kind,h.hidden=!0;if(v){for(let z of v.l)z.visible=!1;v=null,l()}}function V(z,J,ie){if(P)return;let fe=performance.now(),_e=b(z,J),we=_e&&a(_e.id);if(A=performance.now(),G.ms=A-fe,!we)return X();let H=_e.who===null?_e.m.uuid:_e.id;if(v?.own!==H){X();let N=L(_e);for(let K of N)K.visible=!0;v={own:H,l:N,id:_e.id},B(we),h.dataset.kind="cast",l()}W(z,J,ie)}c.addEventListener("pointermove",(z)=>{if(P||z.pointerType==="touch"||S||z.buttons)return;f=z.clientX,p=z.clientY,clearTimeout(y),y=setTimeout(V,v?Math.max(0,50-(performance.now()-A)):160,f,p)}),c.addEventListener("pointerleave",X),c.addEventListener("wheel",X,{passive:!0}),c.addEventListener("pointerdown",(z)=>{w=[z.clientX,z.clientY,z.pointerType],clearTimeout(y)}),n.addEventListener("start",()=>S=!0),n.addEventListener("end",()=>S=!1),n.addEventListener("change",()=>{if(S)X()}),c.addEventListener("click",(z)=>{if(!w||Math.hypot(z.clientX-w[0],z.clientY-w[1])>6)return;let J=w[2]!=="mouse";if(V(z.clientX,z.clientY,J),J&&v)y=setTimeout(X,9000)}),addEventListener("keydown",(z)=>{if(z.key==="Escape")X()}),addEventListener("blur",X),addEventListener("pointerdown",(z)=>{if(z.target!==c)X()},!0);function Q(z){let J=()=>{if(P)return;X(),B([z.getAttribute("aria-label")]),h.dataset.kind="tlacitko";let ie=z.getBoundingClientRect(),{offsetWidth:fe,offsetHeight:_e}=h;h.style.transform=`translate(${Math.round(Math.min(Math.max(8,ie.left+ie.width/2-fe/2),innerWidth-fe-8))}px,${Math.round(ie.bottom+_e+14>innerHeight?ie.top-_e-8:ie.bottom+8)}px)`};z.addEventListener("pointerenter",(ie)=>{if(ie.pointerType==="mouse"&&!z.disabled)clearTimeout(y),y=setTimeout(J,350)}),z.addEventListener("focus",()=>{if(z.matches(":focus-visible"))J()});for(let ie of["pointerleave","blur","click"])z.addEventListener(ie,X)}let G={pick:b,show:V,hide:X,button:Q,ms:0,quiet(z){X(),P=z},roots(z){if(X(),i=z,k=null,!u.has(z[0]))u.set(z[0],new Map);m=u.get(z[0])},get id(){return v?.id??null},get count(){return I().length}};return G}var l_=[1,60,1440,86400];var h_={cs:"cs-CZ",en:"en-GB",de:"de-DE"},ii={pause:["Pozastavit","Pause","Anhalten"],start:["Spustit","Start","Starten"],speed:["Rychlost času","Speed of time","Geschwindigkeit der Zeit"],perday:["den/s","day/s","Tag/s"],moments:["Nastavit čas","Set the time","Zeit einstellen"],now:["Aktuální čas","Current time","Aktuelle Zeit"],service:["Uvedení do provozu","Put into service","Inbetriebnahme"],design:["Datum návrhu","Date of the design","Datum des Entwurfs"],when:["Datum a hodina","Date and time","Datum und Uhrzeit"],date:["Datum","Date","Datum"],hour:["Hodina","Time","Uhrzeit"],kind:["Druh času","Kind of time","Art der Zeit"],m30:["−30 dnů","−30 days","−30 Tage"],m1:["−1 den","−1 day","−1 Tag"],p1:["+1 den","+1 day","+1 Tag"],p30:["+30 dnů","+30 days","+30 Tage"],help:["Nápověda","Help","Hilfe"],done:["Zavřít","Close","Schließen"],hNow:["nastaví dnešní den a hodinu, čas pak běží dál","sets today’s date and time, and time runs on","stellt den heutigen Tag und die Uhrzeit ein, die Zeit läuft dann weiter"],hService:["nastaví den, kdy orloj začal sloužit; co o něm víme, je v ovládání","sets the day the clock came into use; the controls tell what is known about it","stellt den Tag ein, an dem die Uhr in Dienst ging; was darüber bekannt ist, steht in der Steuerung"],hDesign:["nastaví den, ke kterému se návrh váže; orloj podle něj nevznikl","sets the day connected with the design; the clock was never built to it","stellt den Tag ein, mit dem der Entwurf verbunden ist; gebaut wurde die Uhr danach nie"],hDrag:["Tažení","Dragging","Ziehen"],hDragT:["otáčí pohledem, dvěma prsty nebo pravým tlačítkem ho posunete","turns the view; two fingers or the right button move it","dreht die Ansicht, mit zwei Fingern oder der rechten Taste verschieben Sie sie"],hWheel:["Kolečko","Wheel","Mausrad"],hWheelT:["přiblíží a oddálí","zooms in and out","vergrößert und verkleinert"],hOver:["Najetí myší","Pointing","Zeigen"],hOverT:["po chvilce řekne, co část ukazuje nebo koho představuje, na telefonu klepněte","after a moment tells what a part shows or whom it represents; on a phone, tap","sagt nach einem Augenblick, was ein Teil zeigt oder wen er darstellt, auf dem Telefon tippen"],hSpace:["Mezerník","Space","Leertaste"],hSpaceT:["zastaví a pustí čas","stops and starts time","hält die Zeit an und startet sie"],hArrows:["předchozí a další zastávka","previous and next stop","vorige und nächste Station"],hO:["ovládání","controls","Steuerung"],hF:["celá obrazovka jen s modelem, zpět klávesou Esc","full screen with nothing but the model, Esc leads back","Vollbild nur mit dem Modell, zurück mit Esc"]},bd={solar:[["Pravý sluneční čas, od hodinek se liší.","True solar time, it differs from your watch.","Wahre Sonnenzeit, sie weicht von Ihrer Uhr ab."],["Hodiny ukazují pravý sluneční čas v Olomouci: ve dvanáct je Slunce nejvýš. Od dnešních hodinek se liší až o půl hodiny, v létě o další hodinu.","The dials show the true solar time of Olomouc: at twelve the Sun is highest. It differs from the watch by up to half an hour, in summer by one hour more.","Die Zifferblätter zeigen die wahre Sonnenzeit von Olmütz: Um zwölf steht die Sonne am höchsten. Sie weicht von der heutigen Uhr um bis zu einer halben Stunde ab, im Sommer um eine weitere Stunde."]],zone:[["Středoevropský čas bez letního posunu.","Central European Time without summer time.","Mitteleuropäische Zeit ohne Sommerzeit."],["Který čas orloj ukazoval, prameny nepíšou. Model počítá se středoevropským časem bez letního posunu, v létě je proto o hodinu pozadu za dnešními hodinkami.","The sources do not say which time the clock kept. The model uses Central European Time without summer time, so in summer it is an hour behind today’s watches.","Welche Zeit die Uhr zeigte, sagen die Quellen nicht. Das Modell rechnet mit mitteleuropäischer Zeit ohne Sommerzeit, im Sommer geht es daher eine Stunde hinter heutigen Uhren."]],watch:[["Čas dnešních hodinek v Olomouci.","The time of today’s watches in Olomouc.","Die Zeit heutiger Uhren in Olmütz."],["Model jde podle dnešních hodinek v Olomouci: středoevropský čas, v létě letní.","The model follows today’s watches in Olomouc: Central European Time, in summer summer time.","Das Modell folgt den heutigen Uhren in Olmütz: mitteleuropäische Zeit, im Sommer Sommerzeit."]],mean:[["Místní střední čas, nastavený podle dnešních hodinek.","Local mean time, set by today’s watches.","Mittlere Ortszeit, nach heutigen Uhren gestellt."],["Návrh počítá s místním středním časem olomouckým. Aktuální čas jen přebírá údaj dnešních hodinek v Olomouci. Skutečný místní čas by byl v zimě o 9 minut napřed, v létě o 51 minut pozadu.","The design reckons with the local mean time of Olomouc. The current time merely takes over what today’s watches in Olomouc show. The real local time would be 9 minutes ahead in winter and 51 minutes behind in summer.","Der Entwurf rechnet mit der mittleren Ortszeit von Olmütz. Die aktuelle Zeit übernimmt nur, was heutige Uhren in Olmütz zeigen. Die wirkliche Ortszeit ginge im Winter 9 Minuten vor und im Sommer 51 Minuten nach."]],local:[["Místní střední čas Olomouce, od hodinek se liší.","Local mean time of Olomouc, it differs from your watch.","Mittlere Ortszeit von Olmütz, sie weicht von Ihrer Uhr ab."],["Kterým časem se měl orloj řídit, nevíme. Model počítá s místním středním časem Olomouce. Proti dnešním hodinkám je v zimě o 9 minut napřed, v létě o 51 minut pozadu.","Which time the clock was to keep is not known. The model uses the local mean time of Olomouc. Compared with today’s watches it is 9 minutes ahead in winter and 51 minutes behind in summer.","Nach welcher Zeit die Uhr gehen sollte, wissen wir nicht. Das Modell rechnet mit der mittleren Ortszeit von Olmütz. Gegenüber heutigen Uhren geht es im Winter 9 Minuten vor und im Sommer 51 Minuten nach."]]},Tl={1575:{at:[1575,9,28,10.25],kind:"solar",word:"service",line:["Zástupné datum. Astroláb vznikl v letech 1573 až 1575, den neznáme.","A stand-in date. The astrolabe was made from 1573 to 1575, the day is not known.","Ein Ersatzdatum. Das Astrolabium entstand von 1573 bis 1575, der Tag ist nicht bekannt."],more:["Smlouva s Paulem Fabriciem je z července 1573, nový astroláb pochází z let 1573 až 1575. Kdy orloj začal jít, nevíme. Datum 28. září 1575 i hodina 10.15 jsou zvolené. Počítáme podle dnešního kalendáře, tehdy se psalo 18. září.","The contract with Paul Fabricius dates from July 1573, the new astrolabe from 1573 to 1575. When the clock began to run is not known. The date, 28 September 1575, and the hour, 10:15, are chosen. We count by today’s calendar; at the time people wrote 18 September.","Der Vertrag mit Paul Fabricius ist vom Juli 1573, das neue Astrolabium stammt aus den Jahren 1573 bis 1575. Wann die Uhr in Gang kam, wissen wir nicht. Das Datum 28. September 1575 und die Uhrzeit 10.15 sind gewählt. Wir rechnen nach dem heutigen Kalender, damals schrieb man den 18. September."]},1662:{at:[1662,9,28,10.25],kind:"solar",word:"service",line:["Zástupné datum. Oprava je z let 1661 až 1662, den neznáme.","A stand-in date. The repair dates from 1661 to 1662, the day is not known.","Ein Ersatzdatum. Die Reparatur stammt von 1661 bis 1662, der Tag ist nicht bekannt."],more:["Orloj byl opravený v letech 1661 až 1662. Který den začal znovu jít, nevíme, a spodní část byla ještě v březnu 1664 nehotová. Datum 28. září 1662 i hodina 10.15 jsou zvolené.","The clock was repaired from 1661 to 1662. The day it began to run again is not known, and the lower part was still unfinished in March 1664. The date, 28 September 1662, and the hour, 10:15, are chosen.","Die Uhr wurde von 1661 bis 1662 repariert. An welchem Tag sie wieder in Gang kam, wissen wir nicht, und der untere Teil war noch im März 1664 unfertig. Das Datum 28. September 1662 und die Uhrzeit 10.15 sind gewählt."]},1747:{at:[1747,8,26,10.25],kind:"solar",word:"service",line:["Zástupné datum, den vjezdu kardinála Troyera. Kdy orloj začal jít, nevíme.","A stand-in date, the day Cardinal Troyer entered the town. When the clock began to run is not known.","Ein Ersatzdatum, der Tag des Einzugs von Kardinal Troyer. Wann die Uhr in Gang kam, wissen wir nicht."],more:["Den spuštění neznáme. V lednu 1747 stroje ještě nebyly hotové. Tlačítko proto nastaví 26. srpen 1747, kdy do Olomouce vjel kardinál Troyer. Hodina 10.15 je zvolená.","The day the clock was started is not known. In January 1747 the movements were not finished yet. The button therefore sets 26 August 1747, when Cardinal Troyer entered Olomouc. The hour, 10:15, is chosen.","Der Tag der Inbetriebnahme ist nicht bekannt. Im Januar 1747 waren die Werke noch nicht fertig. Die Schaltfläche stellt deshalb den 26. August 1747 ein, an dem Kardinal Troyer in Olmütz einzog. Die Uhrzeit 10.15 ist gewählt."]},1811:{at:[1811,7,30,10.25],kind:"solar",word:"service",line:["Červenec 1811, den neznáme. Nastavený je 30. červenec, den prohlídky znalců.","July 1811, the day is not known. The date set is 30 July, the day of an inspection by experts.","Juli 1811, der Tag ist nicht bekannt. Eingestellt ist der 30. Juli, der Tag einer Prüfung durch Sachverständige."],more:["Podle kalendáře Jurende na rok 1813 Briegel opravu dokončil v červenci 1811, den neuvádí. Tlačítko nastaví 30. červenec, kdy znalci zkoumali, jak orloj závisí na věžních hodinách. Hodina 10.15 je zvolená.","According to Jurende’s calendar for 1813 Briegel finished the repair in July 1811; it does not give the day. The button sets 30 July, when experts examined how the clock depended on the tower clock. The hour, 10:15, is chosen.","Nach Jurendes Kalender für 1813 vollendete Briegel die Wiederherstellung im Juli 1811, den Tag nennt er nicht. Die Schaltfläche stellt den 30. Juli ein, an dem Sachverständige prüften, wie die Kunstuhr von der Turmuhr abhing. Die Uhrzeit 10.15 ist gewählt."]},1832:{at:[1832,9,28,12],kind:"solar",word:"design",line:["Den, kterým je výkres datovaný. Orloj podle něj nevznikl.","The day written on the drawing. The clock was never built to it.","Der Tag, der auf der Zeichnung steht. Gebaut wurde die Uhr danach nie."],more:["Ludwig Leowille datoval výkres líce i řez strojem 28. září 1832. Podle literatury se návrh neuskutečnil, žádné uvedení do provozu proto není. Hodina dvanáct je zvolená, ručky na výkresu neukazují jeden okamžik.","Ludwig Leowille dated both the drawing of the front and the section of the movement 28 September 1832. According to the literature the design was not carried out, so it was never put into service. The hour, twelve, is chosen; the hands on the drawing do not show a single moment.","Ludwig Leowille datierte die Zeichnung der Schauseite und den Schnitt durch das Werk auf den 28. September 1832. Nach der Literatur wurde der Entwurf nicht ausgeführt, eine Inbetriebnahme gab es also nicht. Die Uhrzeit zwölf ist gewählt, die Zeiger auf der Zeichnung zeigen keinen einheitlichen Augenblick."]},1866:{at:[1866,6,10,12],kind:"watch",word:"design",line:["Den Holubovy nabídky. Orloj podle ní nevznikl.","The day of Holub’s offer. The clock was never built to it.","Der Tag von Holubs Angebot. Gebaut wurde die Uhr danach nie."],more:["Holub poslal nabídku 10. června 1866. Orloj podle ní nevznikl, žádné uvedení do provozu proto není. Hodina dvanáct je zvolená.","Holub sent his offer on 10 June 1866. The clock was never built to it, so it was never put into service. The hour, twelve, is chosen.","Holub schickte sein Angebot am 10. Juni 1866. Gebaut wurde die Uhr danach nie, eine Inbetriebnahme gab es also nicht. Die Uhrzeit zwölf ist gewählt."]},"1866-prokes":{at:[1866,2,25,10.25],kind:"local",word:"design",line:["Den zprávy o Prokešově nabídce. Orloj podle ní nevznikl.","The day of the report on Prokeš’s offer. The clock was never built to it.","Der Tag des Berichts über Prokešs Angebot. Gebaut wurde die Uhr danach nie."],more:["Dřevěný model datovaný není. Komise 25. února 1866 psala o Prokešově nabídce na opravu orloje a doporučila pozvat Holuba. Že k nabídce patřil právě tento model, je domněnka: kalendář na něm začíná až rokem 1870. Hodina 10.15 je zvolená.","The wooden model is not dated. On 25 February 1866 the committee reported on Prokeš’s offer to repair the clock and recommended inviting Holub. That this model belonged to the offer is conjecture: its calendar does not begin until 1870. The hour, 10:15, is chosen.","Das Holzmodell ist nicht datiert. Am 25. Februar 1866 berichtete die Kommission über Prokešs Angebot, die Uhr zu reparieren, und empfahl, Holub einzuladen. Dass gerade dieses Modell zum Angebot gehörte, ist eine Vermutung: Der Kalender darauf beginnt erst mit dem Jahr 1870. Die Uhrzeit 10.15 ist gewählt."]},1881:{at:[1881,11,29,10.133333333333333],kind:"mean",word:"design",line:["Den Holubova dopisu o návrhu. Orloj podle něj nevznikl.","The day of Holub’s letter on the design. The clock was never built to it.","Der Tag von Holubs Brief zum Entwurf. Gebaut wurde die Uhr danach nie."],more:["Holub 29. listopadu 1881 psal purkmistrovi, jak práce na návrhu pokračuje. Odevzdat ho měl do konce roku. Orloj podle něj nevznikl, žádné uvedení do provozu proto není. Hodina 10.08 je zvolená.","On 29 November 1881 Holub wrote to the mayor how the work on the design was going. He was to deliver it by the end of the year. The clock was never built to it, so it was never put into service. The hour, 10:08, is chosen.","Am 29. November 1881 schrieb Holub dem Bürgermeister, wie die Arbeit am Entwurf vorangeht. Abliefern sollte er ihn bis zum Jahresende. Gebaut wurde die Uhr danach nie, eine Inbetriebnahme gab es also nicht. Die Uhrzeit 10.08 ist gewählt."]},1898:{at:[1898,5,22,10.25],kind:"zone",word:"service",line:["Den slavnostního odhalení. Hodina je zvolená.","The day of the ceremonial unveiling. The hour is chosen.","Der Tag der feierlichen Enthüllung. Die Uhrzeit ist gewählt."],more:["Orloj byl odhalen v neděli 22. května 1898. V kolik hodin, prameny, které známe, nepíšou. Čas 10.15 je zvolený.","The clock was unveiled on Sunday 22 May 1898. The sources we know do not give the hour. The time 10:15 is chosen.","Die Uhr wurde am Sonntag, dem 22. Mai 1898, enthüllt. Die Stunde nennen die uns bekannten Quellen nicht. Die Uhrzeit 10.15 ist gewählt."]},1926:{at:[1926,7,1,10.25],kind:"zone",word:"service",line:["Zástupné datum. Přemalba je z let 1925 až 1927, den neznáme.","A stand-in date. The repainting dates from 1925 to 1927, the day is not known.","Ein Ersatzdatum. Die Neubemalung stammt von 1925 bis 1927, der Tag ist nicht bekannt."],more:["Jano Köhler orloj přemaloval v letech 1925 až 1927. Kdy byla nová podoba předána, nevíme. Datum 1. července 1926 i hodina 10.15 jsou zvolené.","Jano Köhler repainted the clock from 1925 to 1927. When the new state was handed over is not known. The date, 1 July 1926, and the hour, 10:15, are chosen.","Jano Köhler bemalte die Uhr in den Jahren 1925 bis 1927 neu. Wann die neue Fassung übergeben wurde, wissen wir nicht. Das Datum 1. Juli 1926 und die Uhrzeit 10.15 sind gewählt."]},1955:{at:[1955,5,9,11],kind:"watch",word:"service",line:["Slavnostní odhalení v 11 hodin, podle knihy Jana Drábka.","The ceremonial unveiling at 11 o’clock, according to the book by Jan Drábek.","Die feierliche Enthüllung um 11 Uhr, nach dem Buch von Jan Drábek."],more:["Orloj byl odhalen v pondělí 9. května 1955 v 11 hodin dopoledne. Datum i hodinu uvádí Jan Drábek v knize Olomoucký orloj z roku 1957.","The clock was unveiled on Monday 9 May 1955 at 11 in the morning. Both the date and the hour come from Jan Drábek’s book Olomoucký orloj of 1957.","Die Uhr wurde am Montag, dem 9. Mai 1955, um 11 Uhr vormittags enthüllt. Datum und Uhrzeit nennt Jan Drábek in seinem Buch Olomoucký orloj von 1957."]},2027:{at:[2026,12,31,15.25],kind:"watch",word:"design",line:["Den, kdy si orloj vymyslela umělá inteligence. Nikdy nevznikl.","The day artificial intelligence made the clock up. It was never built.","Der Tag, an dem sich eine künstliche Intelligenz die Uhr ausdachte. Gebaut wurde sie nie."],more:["Orloj 2027 je vymyšlený. Umělá inteligence ho navrhla 31. prosince 2026 odpoledne, nikdy nevznikl a nikdo ho stavět nechce. Hodina 15.15 je zvolená.","The clock of 2027 is invented. Artificial intelligence designed it on the afternoon of 31 December 2026; it was never built and nobody means to build it. The hour, 15:15, is chosen.","Die Uhr von 2027 ist erfunden. Eine künstliche Intelligenz entwarf sie am Nachmittag des 31. Dezember 2026; gebaut wurde sie nie, und niemand hat es vor. Die Uhrzeit 15.15 ist gewählt."]}},Lx=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Prague",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23"});var it=(e,t={},...n)=>{let i=document.createElement(e);for(let s in t)if(s in i)i[s]=t[s];else i.setAttribute(s,t[s]);return i.append(...n),i},xd=(e,t)=>(e%t+t)%t,c_=(e,t,n)=>Math.min(n,Math.max(t,e)),ca=(e)=>String(e).padStart(2,"0");function wd({lang:e,id:t,day:n,date:i,low:s,high:r,now:a,moved:o,step:l,keys:h=[],plain:c,still:d,from:u=s,speed:m=1}){let v=(q)=>document.querySelector(q),y=(q)=>e()==="cs"?q.replace(/(^|[\s(„])((?:[kosuvzaiKOSUVZAI] )+)/g,(te,Ue,Xe)=>Ue+Xe.replace(/ /g," ")):q,f=(q)=>y(q[{cs:0,en:1,de:2}[e()]]),p=!c&&!d,A=()=>{let[q,te,Ue,Xe]=Tl[t()].at;return n(q,te,Ue)+Xe/24},w=p?a():u,S=!d&&!matchMedia("(prefers-reduced-motion: reduce)").matches,P=p?"now":"",k=0,C=[],I=(q,te)=>(C.push([q,te]),q),b=(q,te)=>(q.onclick=te,q),_=(q)=>{S=q&&!d,V.textContent=f(ii[S?"pause":"start"])},E=(q)=>{m=q;for(let te of fe)te.setAttribute("aria-pressed",+te.dataset.speed===q)},L=(q)=>{if(P=q,!p)return;let te=Tl[t()];z.setAttribute("aria-pressed",q==="now"),J.setAttribute("aria-pressed",q==="own"),ie.textContent=f(q==="own"?te.line:bd[te.kind][0])},W=(q,te)=>{w=c_(q,s,r),Se(te),o(w,te)},B=(q)=>{L(""),W(q,!0)},X=(q)=>{L(q),E(1),_(!0),W(q==="now"?a():A(),!0)},V=b(it("button",{id:"hrat",className:"hlavni"}),()=>_(!S)),Q=it("span",{id:"den"}),G=it("span",{id:"hodina"}),z=b(I(it("button",{id:"dnes"}),"now"),()=>X("now")),J=b(it("button",{id:"puvodni"}),()=>X("own")),ie=it("p",{id:"okamzik","aria-live":"polite"}),fe=l_.map((q)=>{let te=b(it("button",{textContent:q+"×"}),()=>{E(q),_(!0)});return te.dataset.speed=q,te}),_e=(q,te,...Ue)=>{let Xe=it("div",{id:q,className:"dily",role:"group"},...Ue);return Xe.dataset.word=te,Xe},we=[...p?[_e("okamziky","moments",z,J)]:[],_e("rychlost","speed",...fe)];v("#ovladac").prepend(V,...we.slice(0,-1),it("div",{id:"cas"},Q,G),we.at(-1),...p?[ie]:[]);let H=it("input",{type:"date",id:"datum"}),N=it("input",{type:"time",id:"hodiny"}),K=it("p",{id:"druh",className:"pozn"}),se=it("p",{id:"okamzik-vic",className:"pozn"});if(p){let q=(te)=>i(te).toISOString().slice(0,10);H.min=q(s),H.max=q(r),H.oninput=()=>{let[te,Ue,Xe]=H.value.split("-").map(Number),tt=Ue&&Xe?n(te,Ue,Xe):NaN;if(tt>=Math.floor(s)&&tt<=r)B(tt+xd(w,1))},N.oninput=()=>{let[te,Ue]=N.value.split(":").map(Number);if(Ue>=0)B(Math.floor(w)+(te*60+Ue)/1440)},v("#kdy").append(I(it("h3"),"when"),it("div",{className:"pole"},I(it("label",{htmlFor:"datum"}),"date"),H,I(it("label",{htmlFor:"hodiny"}),"hour"),N),it("div",{className:"rada ctyri",style:"margin-top:.6rem"},...[[-30,"m30"],[-1,"m1"],[1,"p1"],[30,"p30"]].map(([te,Ue])=>{let Xe=b(I(it("button"),Ue),()=>B(w+te));return Xe.dataset.add=te,Xe})),K,se)}else v("#kdy").hidden=!0;let ce=v("#napoveda>dl"),ae=(...q)=>it("dt",{},...q.flatMap((te,Ue)=>Ue?[" ",it("kbd",{textContent:te})]:[te.nodeType?te:it("kbd",{textContent:te})])),de=(q,te)=>ce.append(q.tagName==="DT"?q:it("dt",{},q),typeof te==="string"?I(it("dd"),te):te),M=(q)=>I(it("dt"),q);de(M("hDrag"),"hDragT"),de(M("hWheel"),"hWheelT");for(let q of[...ce.children].slice(-4))q.className="mys";de(M("hOver"),"hOverT");let me=it("dt"),ve=it("dd");if(p)de(M("now"),"hNow"),ce.append(me,ve);if(!d)de(ae(I(it("kbd"),"hSpace")),"hSpaceT");de(ae("←","→"),"hArrows");let Ce=h.map(([q,te])=>{let Ue=it("dd");return de(ae(q),Ue),[Ue,te]});de(ae("O"),"hO"),de(ae("F"),"hF"),I(v("#napoveda>h2"),"help"),I(v("#napoveda form button"),"done"),addEventListener("keydown",(q)=>{let te=document.activeElement,Ue=q.key.toLowerCase(),Xe=h.find((tt)=>tt[0].toLowerCase()===Ue);if(q.ctrlKey||q.metaKey||q.altKey||/INPUT|TEXTAREA|SELECT/.test(te.tagName)||v("#napoveda").open)return;if(q.code==="Space"&&te.tagName!=="BUTTON")_(!S);else if(Ue==="arrowright")l(1);else if(Ue==="arrowleft")l(-1);else if(Ue==="o")v("#panel-btn").click();else if(Ue==="f")v("#cela").click();else if(Xe)Xe[2]();else return;q.preventDefault()});function Se(q){let te=performance.now();if(!q&&te-k<120)return;k=te;let Ue=(re,Y,Te)=>{if(re[Y]!==Te)re[Y]=Te};if(d)return;if(c)return Ue(G,"textContent",c(w));let Xe=w+0.000000011574074074074074,tt=Math.floor(xd(Xe,1)*86400),T=Math.floor(tt/3600),g=Math.floor(tt/60)%60,O=i(Xe),ee=(re)=>O.toLocaleDateString(h_[e()],{...re,timeZone:"UTC"});if(Ue(G,"textContent",`${T}:${ca(g)}:${ca(tt%60)}`),Ue(Q,"textContent",ee({day:"numeric",month:"short",year:"numeric"})),Ue(v("#h-datum"),"textContent",ee({weekday:"long",day:"numeric",month:"long",year:"numeric"})),document.activeElement!==H)Ue(H,"value",O.toISOString().slice(0,10));if(document.activeElement!==N)Ue(N,"value",`${ca(T)}:${ca(g)}`)}function Ve(){for(let[q,te]of C)q.textContent=f(ii[te]);for(let[q,te]of Ce)q.textContent=f(te);for(let q of we)q.setAttribute("aria-label",f(ii[q.dataset.word]));if(fe.at(-1).textContent=f(ii.perday),p){let q=Tl[t()];J.textContent=me.textContent=f(ii[q.word]),ve.textContent=f(ii[q.word==="design"?"hDesign":"hService"]);for(let[te,Ue,Xe]of[[K,ii.kind,bd[q.kind][1]],[se,ii[q.word],q.more]])te.replaceChildren(it("b",{textContent:f(Ue)+": "}),f(Xe))}L(P),_(S),Se(!0)}return E(m),{play:_,speeds:E,go:B,words:Ve,get D(){return w},get run(){return S},get speed(){return m},get lit(){return P},state(){if(P==="own")W(A(),!0);Ve()},tick(q){if(P&&S&&m!==1)L("");if(P==="now"&&!S&&Math.abs(a()-w)>0.0006944444444444445)L("");if(!S)return!1;let te=P==="now"?a():w+q*m/86400;if(te>r)_(!1);return W(te),!0}}}function El(e){e.style.removeProperty("--radek");let t=document.createRange();t.selectNodeContents(e);let n=[...t.getClientRects()];if(n.length>1)e.style.setProperty("--radek",Math.ceil(Math.max(...n.map((i)=>i.right))-Math.min(...n.map((i)=>i.left))+1)+"px")}var d_={1575:1575,1662:1662,1747:1747,"1881-gotika":1881,1881:1881,1898:1898,1926:1926,2027:2027},fs={music:["Hudba","Music","Musik"],sounds:["Hudba hraje","Music is playing","Musik läuft"],pieces:["Skladby","Pieces","Stücke"],made:["Zvuk vytváří prohlížeč výpočtem, není to nahrávka.","The sound is computed by the browser, it is not a recording.","Den Klang berechnet der Browser, es ist keine Aufnahme."],loading:["Načítám hudbu…","Loading the music…","Musik wird geladen…"],failed:["Hudbu se nepodařilo načíst.","The music could not be loaded.","Die Musik konnte nicht geladen werden."],again:["Zkusit znovu","Try again","Erneut versuchen"]},Md={"1881-gotika":["Zvonkohru s 37 zvony navrhl až na podzim 1881 k renesančnímu líci, u gotického návrhu je tedy domněnkou i ona.","He designed the carillon of 37 bells only in the autumn of 1881 for the Renaissance front, so with the Gothic design the carillon itself is a conjecture too.","Das Glockenspiel mit 37 Glocken entwarf er erst im Herbst 1881 für die Renaissancefassade, beim gotischen Entwurf ist also auch das Glockenspiel selbst eine Vermutung."]};var $t=(e,t,...n)=>{let i=Object.assign(document.createElement(e),t);return i.append(...n),i},Sd=(e)=>{let t=document.createElementNS("http://www.w3.org/2000/svg","svg"),n=document.createElementNS("http://www.w3.org/2000/svg","path");return t.setAttribute("viewBox","0 0 24 24"),t.setAttribute("aria-hidden","true"),n.setAttribute("d",e),t.append(n),t};function Td({lang:e,id:t}){let n=(E)=>document.querySelector(E),i=document.documentElement,s=()=>({cs:0,en:1,de:2})[e()],r=(E)=>e()==="cs"?E.replace(/(^|[\s(„])((?:[kosuvzaiKOSUVZAI] )+)/g,(L,W,B)=>W+B.replace(/ /g," ")):E,a=(E)=>r(E[s()]),o=i.dataset.hudba,l=()=>o&&d_[t()],h=$t("button",{id:"hudba-btn",className:"ikona",hidden:!0},Sd("M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z")),c=$t("button",{hidden:!0}),d=$t("div",{className:"list",hidden:!0}),u=null,m=null,v=!1,y=null,f=[],p=0;c.setAttribute("role","tab"),c.setAttribute("aria-selected","false"),c.dataset.tab="hudba",d.setAttribute("role","tabpanel"),d.dataset.panel="hudba",n("[data-tab=cas]").after(c),n("[data-panel=cas]").after(d),n("#panel-btn").after(h);let A=()=>c.getAttribute("aria-selected")==="true",w=()=>document.body.classList.contains("bez-panelu");h.onclick=()=>{if(!w()&&A())return n("#panel-btn").click();if(w())n("#panel-btn").click();c.click()},c.addEventListener("click",S);async function S(){if(u||m||!l())return;v=!1,m=import(new URL(o,document.baseURI).href),I();try{u=await m,y=u.music(),y.onchange=C}catch(E){console.error(E),v=!0}m=null,I()}let P=()=>y?.stop();function k(E){let L=y.playing;if(L&&L.piece===E)return P();try{if(navigator.audioSession)navigator.audioSession.type="playback"}catch{}y.play(l(),E)}function C(){cancelAnimationFrame(p);let E=y?.playing||null,L=a(fs[E?"sounds":"music"]);if(h.classList.toggle("hraje",!!E),h.getAttribute("aria-label")!==L)h.setAttribute("aria-label",L);if(f.forEach(({b:W,p:B,bar:X},V)=>{let Q=E?.piece===V;if(W.getAttribute("aria-pressed")!==String(Q))W.setAttribute("aria-pressed",Q),B.setAttribute("d",Q?"M6 6h12v12H6z":"M7 4.5v15l12-7.5z");X.style.width=Q?Math.min(100,100*Math.max(0,E.at)/E.length)+"%":0}),E)p=requestAnimationFrame(C)}function I(){let E=l(),L=(B)=>$t("p",{className:"pozn",textContent:B});if(f=[],!E)return d.replaceChildren();if(!u){let B=$t("button",{textContent:a(fs.again)});return B.onclick=S,d.replaceChildren($t("section",{},L(a(fs[v?"failed":"loading"])),...v?[$t("div",{className:"rada",style:"margin-top:.6rem"},B)]:[]))}let W=u.VERSIONS[E];f=W.pieces.map((B,X)=>{let[V,Q]=u.title(B,s()).split(" · "),G=Sd("M7 4.5v15l12-7.5z"),z=$t("i"),J=$t("button",{className:"skladba"},G,$t("span",{textContent:r(V)}),...Q?[$t("small",{textContent:Q})]:[],z);return J.setAttribute("aria-pressed","false"),J.onclick=()=>k(X),{b:J,bar:z,p:G.firstChild}}),d.replaceChildren($t("section",{},$t("h3",{textContent:a(fs.pieces)}),L(r(W.note[e()])),...Md[t()]?[L(a(Md[t()]))]:[],$t("div",{className:"skladby"},...f.map((B)=>B.b)),L(a(fs.made)))),C()}function b(){c.textContent=a(fs.music),I(),C()}function _(){P();let E=l();if(i.toggleAttribute("data-skladby",!!E),h.hidden=c.hidden=!E,!E&&A())n("[data-tab=cas]").click();if(b(),E&&A())S()}return document.addEventListener("visibilitychange",()=>{if(document.hidden)P()}),addEventListener("pagehide",P),{words:b,state:_,stop:P,get player(){return y}}}var u_=["Zpět z celé obrazovky","Leave full screen","Vollbild beenden"],f_=2500;function p_(e,t){let n=(o,l,h)=>{let c=Math.max(-h,o-l),d=Math.min(h,o+l);return d-c>0.5*Math.min(h,l)?[(c+d)/2,(d-c)/2]:[0,h]},[i,s]=n(t[0],t[2],e[0]),[r,a]=n(t[1],t[3],e[1]);return[i,r,s,a]}var m_=(e,t,n,i)=>Math.max(t,e/n)/i;function Ed({lang:e,cam:t,orb:n,help:i,size:s,covered:r,whole:a,hold:o,again:l}){let h=(N)=>document.querySelector(N),c=document.documentElement,d=h("#scena"),u=h("#cela"),m=Object.assign(document.createElement("button"),{id:"cela-zpet",type:"button",className:"ikona"});m.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>',d.append(m);let v=!1,y=!1,f=null,p=null,A=!1,w=0,S=null,P=0,k=!1,C=null,I=()=>Math.tan(t.fov/2*Math.PI/180),b=new D,_=new D,E=new D,L=new D,W=()=>{t.updateMatrixWorld(),t.matrixWorld.extractBasis(b,_,E)};function B(){let N=d.getBoundingClientRect(),[K,se]=r(N),ce=I(),ae=t.position.distanceTo(n.target);if(W(),f)return{at:new D(...f.at),w:f.w/2*1.05,h:f.h/2*1.05};let de=n.target.clone().addScaledVector(_,-ae*ce*se),M=[ae*ce*(N.width-K)/N.height,ae*ce*(1-se)];L.set(...a[0]).sub(de);let me=ae/Math.max(ae/4,ae-L.dot(E)),[ve,Ce]=a[1],[Se,Ve,q,te]=p_(M,[L.dot(b)*me,L.dot(_)*me,(Math.abs(b.x)*ve+Math.abs(b.y)*Ce)/2*me,(Math.abs(_.x)*ve+Math.abs(_.y)*Ce)/2*me]);return{at:de.addScaledVector(b,Se).addScaledVector(_,Ve),w:q,h:te}}function X(N,K){if(W(),K>n.maxDistance)S.mine=n.maxDistance=K;t.far=Math.max(S.far,K+110),n.target.copy(N),t.position.copy(N).addScaledVector(E,K),t.updateProjectionMatrix(),n.update()}function V(){if(!A)return X(p.at,m_(p.w,p.h,t.aspect,I()));let N=w/Math.min(1,t.aspect);if(Math.abs(N-t.position.distanceTo(n.target))>0.000001*N)X(n.target.clone(),N)}let Q=()=>{let N=n.enableDamping;n.enableDamping=!1,n.update(),n.enableDamping=N};function G(){if(clearTimeout(P),!v)return;if(k)k=!1,delete c.dataset.klid;P=setTimeout(()=>{k=!0,c.dataset.klid=""},f_)}function z(){if(v||h("dialog[open]"))return;let N=o();Q(),p=B(),A=!1,S={eye:t.position.clone(),at:n.target.clone(),stop:f,notes:N,far:t.far,limit:n.maxDistance,mine:null,looked:!1,focus:document.activeElement,rolled:[...document.querySelectorAll("body *")].filter((se)=>se.scrollTop||se.scrollLeft).map((se)=>[se,se.scrollTop,se.scrollLeft])},v=!0,i.quiet(!0),c.dataset.cela="",s(),m.focus({preventScroll:!0}),G();let K=c.requestFullscreen||c.webkitRequestFullscreen;if(!K||!(document.fullscreenEnabled??document.webkitFullscreenEnabled))return;Promise.resolve().then(()=>K.call(c,{navigationUI:"hide"})).then(()=>{if(y=!!J(),!v&&y)ie()},()=>{})}let J=()=>document.fullscreenElement||document.webkitFullscreenElement,ie=()=>{y=!1,(document.exitFullscreen||document.webkitExitFullscreen).call(document)?.catch?.(()=>{})};function fe(){if(!v)return;if(v=!1,clearTimeout(P),k=!1,delete c.dataset.klid,delete c.dataset.cela,Q(),t.far=S.far,S.mine!==null&&n.maxDistance===S.mine)n.maxDistance=S.limit;if(S.notes(),J())ie();if(f=S.looked?f:S.stop,s(),S.looked)l();else t.position.copy(S.eye),n.target.copy(S.at),n.update();(S.focus?.isConnected&&S.focus!==document.body?S.focus:u).focus({preventScroll:!0});let N=((K)=>()=>{if(!v)for(let[se,ce,ae]of K)se.scrollTop=ce,se.scrollLeft=ae})(S.rolled);N(),addEventListener("resize",N),setTimeout(()=>removeEventListener("resize",N),1000),setTimeout(()=>{if(!v)i.quiet(!1)},500)}u.onclick=z;for(let N of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(N,()=>{if(J())y=v;else if(y)y=!1,fe()});m.addEventListener("pointerdown",()=>{C=k},!0),m.onclick=(N)=>{if(C&&N.detail)return C=null,G();fe()};let _e=()=>{if(v&&A)w=t.position.distanceTo(n.target)*Math.min(1,t.aspect)};n.addEventListener("start",()=>{if(f=null,v)A=!0,_e()}),n.addEventListener("change",_e);let we=-1,H=-1;d.addEventListener("pointermove",(N)=>{if(N.clientX!==we||N.clientY!==H){if(we=N.clientX,H=N.clientY,v)G()}},!0);for(let N of["pointerdown","pointerup","wheel"])d.addEventListener(N,()=>{if(v)setTimeout(G)},{capture:!0,passive:!0});return addEventListener("keydown",(N)=>{let K=N.key.toLowerCase()==="f"&&!N.ctrlKey&&!N.metaKey&&!N.altKey;if(K&&N.repeat)return N.stopImmediatePropagation();if(!v)return;if(G(),N.key==="Escape"||K)N.preventDefault(),fe();N.stopImmediatePropagation()},!0),{get on(){return v},fit:V,enter:z,leave:fe,framed(N,K,se){if(f={at:N,w:K,h:se},v)S.looked=!0,A=!1,p={at:new D(...N),w:K/2*1.05,h:se/2*1.05}},words(){let N=u_[{cs:0,en:1,de:2}[e()]];m.setAttribute("aria-label",N),m.title=N+" (Esc)"}}}var Al=["Líc","Front","Schauseite"],g_={stroj:{h:["Stroj a soukolí","Movement and wheels","Uhrwerk und Räder"],b:[Al,["Líc i stroj","Front and movement","Schauseite und Werk"],["Jen stroj","Movement only","Nur Werk"]]},stroje:{h:["Stroje a soukolí","Works and wheels","Werke und Räder"],b:[Al,["Líc i stroje","Front and works","Schauseite und Werke"],["Jen stroje","Works only","Nur Werke"]]},kola:{h:["Kola za lícem","Wheels behind the front","Räder hinter der Schauseite"],b:[Al,["Líc i kola","Front and wheels","Schauseite und Räder"],["Jen kola","Wheels only","Nur Räder"]]},1881:{h:["Stroje a soukolí","Machines and wheels","Werke und Räder"],b:[["Průčelí","Front","Schauseite"],["Průčelí i stroje","Front and machines","Schauseite und Werke"],["Jen stroje","Machines only","Nur Werke"]]}},v_=["lic","oba","stroj"];function kd({lang:e,kind:t,put:n}){let i=(c)=>document.querySelector(c),s=(c,d,...u)=>{let m=Object.assign(document.createElement(c),d);return m.append(...u),m},r=matchMedia("(max-width: 800px) and (min-height: 521px)"),a=s("h3",{id:"ukazat-nadpis"}),o=v_.map((c)=>{let d=s("button",{type:"button"});return d.dataset.ukaz=c,d}),l=s("div",{className:"dily"},...o),h=null;l.setAttribute("role","group"),l.setAttribute("aria-labelledby",a.id),i("#zalozky").after(s("section",{id:"ukazat"},a,l));for(let c of o)c.onclick=()=>{if(c.dataset.ukaz===h)return;if(r.matches)i("#panel-btn").click(),i("#panel-btn").focus();n(c.dataset.ukaz)};return{words(){let c=(u)=>u[{cs:0,en:1,de:2}[e()]].replace(/(^|\s)i /g,"$1i "),d=g_[t];a.textContent=c(d.h),o.forEach((u,m)=>{u.textContent=c(d.b[m])})},light(c,d){h=d?null:c;for(let u of o){let m=String(u.dataset.ukaz===c);if(u.getAttribute("aria-pressed")!==m)u.setAttribute("aria-pressed",m)}}}}function Rd(){let e=(a)=>document.querySelector(a),t=matchMedia("(min-width: 801px) and (min-height: 521px)"),n=Object.assign(document.createElement("div"),{id:"police"}),i=["#ukazat","#pohled"].map(e).filter(Boolean).map((a)=>{let o=document.createComment("");return a.before(o),[a,o]}),s=!1,r=()=>{let a=t.matches&&document.body.classList.contains("bez-panelu");if(a!==s)for(let[o,l]of i)if(a)n.append(o);else l.after(o);s=a};e("#vpravo").append(n),r(),t.addEventListener("change",r),new MutationObserver(r).observe(document.body,{attributes:!0,attributeFilter:["class"]})}var ps=new D,Ad=new ot;function kl(e,t){let n=new Set;t.updateMatrixWorld();for(let i of e)i.updateMatrixWorld(!0),i.traverse((s)=>{if(!s.isMesh||!s.visible)return;let r=s.geometry.attributes.position,a=Math.max(1,Math.floor(r.count/3000));Ad.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(s.matrixWorld);for(let o=0;o<r.count;o+=a)if(ps.fromBufferAttribute(r,o).applyMatrix4(Ad),Math.abs(ps.x)<1&&Math.abs(ps.y)<1&&Math.abs(ps.z)<1)n.add(Math.floor((ps.x+1)*6)+12*Math.floor((ps.y+1)*6))});return n.size/144}var Cd=0.07;var Pd={title:["Barokní orloj v olomoucké radnici","The Baroque clock of the Olomouc town hall","Die barocke Uhr am Olmützer Rathaus"],back:["Všechny podoby orloje","All versions of the clock","Alle Fassungen der Uhr"],name1747:["Tereziánský orloj, 1747","The clock under Maria Theresa, 1747","Die Uhr unter Maria Theresia, 1747"],name1811:["Briegelův orloj, 1811","Briegel’s clock, 1811","Briegels Uhr, 1811"],over:["Orloj v olomoucké radnici","The clock of the Olomouc town hall","Die Uhr am Olmützer Rathaus"],states:["Podoba orloje","State of the clock","Zustand der Uhr"],loading:["Načítám model…","Loading the model…","Modell wird geladen…"],failed:["Model se nepodařilo načíst. Zkuste stránku obnovit.","The model could not be loaded. Please reload the page.","Das Modell konnte nicht geladen werden. Bitte die Seite neu laden."],ruler:["Vládce dne","Ruler of the day","Tagesregent"],sunin:["Slunce ve znamení","Sun in the sign of","Sonne im Zeichen"],age:["Stáří Měsíce","Age of the Moon","Mondalter"],controls:["Ovládání","Controls","Steuerung"],close:["Zavřít ovládání","Close the controls","Steuerung schließen"],parts:["Části ovládání","Parts of the controls","Teile der Steuerung"],theme:["Světlý nebo tmavý vzhled","Light or dark appearance","Helles oder dunkles Aussehen"],full:["Celá obrazovka","Full screen","Vollbild"],help:["Nápověda","Help","Hilfe"],tour:["Prohlídka","Tour","Rundgang"],stops:["Zastávky prohlídky","Stops of the tour","Stationen des Rundgangs"],prev:["Předchozí zastávka","Previous stop","Vorige Station"],next:["Další zastávka","Next stop","Nächste Station"],nth:["Zastávka {0} z {1}","Stop {0} of {1}","Station {0} von {1}"],note:["Polohy ručiček jsou dnešní výpočet, ne doklad o chodu původního stroje.","The positions of the hands are computed today; they are no evidence of how the original movement ran.","Die Stellungen der Zeiger sind heute berechnet und kein Beleg für den Gang des ursprünglichen Werks."],tabTime:["Čas","Time","Zeit"],tabModel:["O modelu","About the model","Zum Modell"],shows:["Co orloj právě ukazuje","What the clock shows now","Was die Uhr gerade zeigt"],rHour:["Hodina na astrolábu","Hour on the astrolabe","Stunde am Astrolabium"],rThird1747:["Naposledy odbilo","Last struck","Zuletzt geschlagen"],rThird1811:["Sekundy","Seconds","Sekunden"],rDay:["Den v kalendáři","Day in the calendar","Tag im Kalender"],rMoon:["Fáze Měsíce","Phase of the Moon","Mondphase"],whatis:["Co model ukazuje","What the model shows","Was das Modell zeigt"],moves:["Co se hýbe a co ne","What moves and what does not","Was sich bewegt und was nicht"],moves1:["Ručky, měsíční koule, síť hvězd, kalendář, kotouč vládců dnů a Měsíc v okně se otáčejí tak, jak to popisují prameny nebo jak plyne z dochovaných kusů. Kde se smysl nebo krok nezachoval, je zvolený dnes: kotouč vládců dnů například přeskakuje o půlnoci.","The hands, the Moon ball, the net of stars, the calendar, the disc of the rulers of the days and the Moon in the window turn as the sources describe or as follows from the surviving pieces. Where the sense or the step is not recorded it is a present-day choice: the disc of the rulers, for example, jumps at midnight.","Zeiger, Mondkugel, Sternennetz, Kalender, Scheibe der Tagesregenten und der Mond im Fenster drehen sich so, wie es die Quellen beschreiben oder wie es aus den erhaltenen Stücken folgt. Wo Drehsinn oder Schritt nicht überliefert sind, ist es eine heutige Wahl: Die Scheibe der Regenten springt zum Beispiel um Mitternacht."],moves2:["Figury, andělé a zvonky stojí. Prameny píšou, že se hýbaly, ale ne jak.","The figures, the angels and the bells stand still. The sources say that they moved, but not how.","Figuren, Engel und Glocken stehen still. Die Quellen schreiben, dass sie sich bewegten, aber nicht wie."],later:["Stav v roce 1863","The state in 1863","Der Zustand 1863"],credits:["Autor a použitá díla","Author and works used","Urheber und verwendete Werke"],author:["© 2026–2027 David Knespl. Prameny: Vlastivědné muzeum v Olomouci (dochované kusy a fotografie orloje z roku 1863), popisy z let 1746 a 1813, akvarel J. V. Fischera z roku 1805.","© 2026–2027 David Knespl. Sources: Regional Museum in Olomouc (surviving pieces and the photograph of the clock from 1863), descriptions of 1746 and 1813, a watercolour by J. V. Fischer of 1805.","© 2026–2027 David Knespl. Quellen: Heimatkundliches Museum in Olmütz (erhaltene Stücke und die Fotografie der Uhr von 1863), Beschreibungen von 1746 und 1813, ein Aquarell von J. V. Fischer von 1805."],lib:["Prostor vykresluje knihovna three.js (licence MIT). Písmo na ciferníku vládců dnů je Yfrak od Yannise Haralambouse (licence SIL OFL 1.1).","The scene is drawn by the three.js library (MIT licence). The lettering on the dial of the rulers of the days is Yfrak by Yannis Haralambous (SIL OFL 1.1 licence).","Den Raum zeichnet die Bibliothek three.js (MIT-Lizenz). Die Schrift auf dem Zifferblatt der Tagesregenten ist Yfrak von Yannis Haralambous (Lizenz SIL OFL 1.1)."],hP:["přepne podobu 1747 a 1811","switches between 1747 and 1811","wechselt zwischen 1747 und 1811"],display:["Zobrazení","Display","Anzeige"],aGrille:["Skrýt mříž","Hide railing","Gitter ausblenden"],aGrilleBack:["Zobrazit mříž","Show railing","Gitter einblenden"],aHour:["Hodina za minutu","An hour a minute","Eine Stunde pro Minute"],aStrike:["Na celou hodinu","To the full hour","Zur vollen Stunde"],aMidnight:["Ukázat půlnoc","Show midnight","Mitternacht zeigen"],aDay:["Den za minutu","A day a minute","Ein Tag pro Minute"],aMonth:["O 30 dnů dál","30 days on","30 Tage weiter"],aMoon:["Den za sekundu","A day a second","Ein Tag pro Sekunde"],aWall:["Protější stěna","Opposite wall","Gegenüberliegende Wand"]};var Dd=[["Beran","Aries","Widder"],["Býk","Taurus","Stier"],["Blíženci","Gemini","Zwillinge"],["Rak","Cancer","Krebs"],["Lev","Leo","Löwe"],["Panna","Virgo","Jungfrau"],["Váhy","Libra","Waage"],["Štír","Scorpio","Skorpion"],["Střelec","Sagittarius","Schütze"],["Kozoroh","Capricorn","Steinbock"],["Vodnář","Aquarius","Wassermann"],["Ryby","Pisces","Fische"]],zd=[["nov","new Moon","Neumond"],["dorůstá","waxing crescent","zunehmende Sichel"],["první čtvrť","first quarter","erstes Viertel"],["dorůstá k úplňku","waxing gibbous","zunehmender Mond"],["úplněk","full Moon","Vollmond"],["ubývá po úplňku","waning gibbous","abnehmender Mond"],["poslední čtvrť","last quarter","letztes Viertel"],["ubývá","waning crescent","abnehmende Sichel"]];var Nt=Math.PI/180,Id=17.25,Ld=23.5;var Et=(e,t)=>(e%t+t)%t,Vt=(e)=>Math.sin(e*Nt),da=(e)=>Math.cos(e*Nt),si=(e,t,n,i=0)=>(Date.UTC(2000,t-1,n)+(Date.UTC(e,t-1,n)-Date.UTC(2000,t-1,n))-Date.UTC(2000,0,1))/86400000+i/24,ua=(e)=>new Date(Date.UTC(2000,0,1)+Math.floor(e)*86400000),Rl=(e,t)=>[Et(Math.atan2(Vt(e)*da(23.5)-Math.tan(t*Nt)*Vt(23.5),da(e))/Nt,360),Math.asin(Vt(t)*da(23.5)+da(t)*Vt(23.5)*Vt(e))/Nt];function Ks(e){let t=Math.floor(e),n=(e-t)*24,i=t-0.5+(n-1.15)/24,s=357.528+0.9856003*i,r=280.46+0.9856474*i+1.915*Vt(s)+0.02*Vt(2*s),a=218.316+13.176396*i,o=134.963+13.064993*i,l=297.85+12.190749*i,h=93.272+13.22935*i,c=a+6.289*Vt(o)+1.274*Vt(2*l-o)+0.658*Vt(2*l)+0.214*Vt(2*o)-0.186*Vt(s),d=5.128*Vt(h),[u,m]=Rl(r,0),[v,y]=Rl(c,d),f=15*(n-12),p=u+f,A=ua(e),w=A.getUTCFullYear(),S=w%4===0&&(w%100!==0||w%400===0);return{t:n,H:f,theta:Et(p,360),dec:m,Hm:Et(p-v,360),decm:y,phase:Et(c-r,360),pair:Et(c-r,720),L:Et(r,360),week:A.getUTCDay(),day:Math.round((Date.UTC(w,A.getUTCMonth(),A.getUTCDate())-Date.UTC(w,0,1))/86400000)-(S&&A.getUTCMonth()>1?1:0)}}function Ud(e){let t=(e-Date.UTC(2000,0,1))/86400000+0.04791666666666667,n=t-0.04791666666666667-0.5,i=357.528+0.9856003*n,s=280.46+0.9856474*n,r=s+1.915*Vt(i)+0.02*Vt(2*i);return t+(Et(s-Rl(r,0)[0]+180,360)-180)/360}var Nd=3.0508474576271185,Cl=(e)=>Et(e+180,360)-180;function Fd(e){let t=Ks(e),n=Cl(t.H-t.Hm),i=-180-t.theta+t.H;return{E0:n,R0:i,at:(r)=>{let a=r-0.5-0.04791666666666667,o=n+12.203389830508474*(r-e),l=o+Nd*Math.round(Cl(297.85+12.190749*a-o)/Nd),h=1.9666666666666666*(l-n),c=-180-(280.46+0.9856474*a),d=h+12*Math.round(-Cl(c-i+0.0410958904109589*h)/0.4931506849315068);return{E:l,k30:d,k6:-9.833333333333334*(l-n),R:i-0.0410958904109589*d}}}}var ms={d:["Tvar podle dochovaného kusu v muzeu.","Shape after the surviving piece in the museum.","Form nach dem erhaltenen Stück im Museum."],k:["Dochovaný kus, model podle fotografie muzea. Boky a záda doplnil generativní model.","A surviving piece, modelled after the museum’s photograph. A generative model added the sides and the back.","Erhaltenes Stück, nach der Fotografie des Museums modelliert. Seiten und Rücken ergänzte ein generatives Modell."],o:["Tvar odečtený z fotografie z roku 1863.","Shape read from the photograph of 1863.","Form nach der Fotografie von 1863."],a:["Tvar odečtený ze starých vyobrazení.","Shape read from old pictures.","Form nach alten Abbildungen."],h:["Podoba je domněnka.","Its look is conjecture.","Das Aussehen ist eine Vermutung."],s:["Kdo tu stál, je doložené. Podobu vytvořil generativní model.","Who stood here is documented. The look was created by a generative model.","Wer hier stand, ist belegt. Das Aussehen schuf ein generatives Modell."],p:["Postavu dokládají vyobrazení. Podobu vytvořil generativní model.","The figure is known from pictures. The look was created by a generative model.","Die Figur ist durch Abbildungen belegt. Das Aussehen schuf ein generatives Modell."],m:["Námět je doložený. Provedení vytvořil generativní model.","The subject is documented. The execution is by a generative model.","Das Thema ist belegt. Die Ausführung schuf ein generatives Modell."],n:["Dnešní doplněk, bez opory v pramenech.","A present-day addition without support in the sources.","Heutige Ergänzung ohne Grundlage in den Quellen."],t:["Stav z 60. let 19. století podle fotografií. Jak tato část vypadala v době tohoto orloje, není ověřené.","The state of the 1860s after photographs. How this part looked in the time of this clock is not certain.","Zustand der 1860er Jahre nach Fotografien. Wie dieser Teil zur Zeit dieser Uhr aussah, ist nicht gesichert."]};var Pl=[[/^sd_dno/,"podlaha"],[/^sd_rad_cifernik/,"veznihodiny"],[/^sd_rad_(vezicka|zvonicka|helma|krajka|ochoz|okno_veze|chrlic)/,"vez"],[/^sd_rad_(kram|napis|pilir|bok_kramu|okenice|poprsen|terasa|orel)/,"kram"],[/^sd_rad_(okno|okenka|sklo|vikyr)/,"okno"],[/^sd_rad_(tasky|hreben|uzlabi|vetrak|bedneni|podbiti|zlab)/,"strecha"],[/^sd_rad_/,"radnice"],[/^sd_(stit|svitek|fronton|jehlan|podstavec_|koule_|vaza|krytina_f|lem_stitu|lista_stitu|pas_stitu|pata_stitu|oval_stitu|rimsa_frontonu|telo_rimsy_stitu)/,"stitu"],[/^sd_/,"portal"]],Vx=[[/^mriz_/,"mriz"],...Pl,[/^ciselnik_ctvrti/,"ctvrti"],[/^ciselnik_hodiny/,"hodiny"],[/^ciselnik_(udery|vteriny)/,"treti"],[/^rucka_hodin/,"r_hodin"],[/^rucka_ctvrti/,"r_ctvrti"],[/^rucka_(uderu|vterin)|^rucka_naboj_1/,"r_treti"],[/^regenti/,"regenti"],[/^kotouc_dne/,"den"],[/^prsten_/,"prsten"],[/^deska_s_mapou/,"mapa"],[/^pole_stred/,"pole"],[/^rete_(kostra|zaplata|pasek|podlozky|nyty_zezadu)/,"kostra"],[/^rete/,"rete"],[/^rucka_slunecni|^slunce_/,"r_slunce"],[/^mesic_koule/,"mkoule"],[/^rucka_mesicni_(kolo|hridel|pouzdro|deska|kryt_kola)/,"prevod"],[/^rucka_mesicni/,"r_mesic"],[/^naboj_rucek/,"naboj"],[/^kalendar_kruh|^kalendar_ruzice/,"kalendar"],[/^kalendar_/,"kalram"],[/^ukazatel/,"ukazatel"],[/^napis_na_soklu|^ram_napisu/,"napis"],[/^sokl/,"sokl"],[/^andel_/,"andel"],[/^kladivko/,"kladivko"],[/^zvonek/,"zvonek"],[/^oblacek/,"oblacek"],[/^portret/,"portret"],[/^rok_/,"rok"],[/^mesic_kryt/,"kryt"],[/^mesic_tvar/,"lunatvar"],[/^mesic_(kotouc|hvezdy|kolo|naboj|osa|otvor)/,"luna"],[/^mesic_/,"mesram"],[/^busta_Augustus/,"augustus"],[/^busta_Caesar/,"caesar"],[/^busta_podstavec/,"baldachyn"],[/^malba_stena_L/,"stena_L"],[/^malba_stena_P/,"stena_P"],[/^malba_zaklenku_L/,"zaklenek_L"],[/^malba_zaklenku_P/,"zaklenek_P"],[/^malba_vrchol/,"vrchol"],[/^malba_luneta/,"luneta"],[/^malba_dole_L/,"dole_L"],[/^malba_dole_P/,"dole_P"],[/^malba_panel|^ram_panelu/,"panel"],[/^malba_pilire|^medailon_pilire/,"pilire"],[/^tabule_verse/,"verse"],[/^napis_inventores/,"inventores"],[/^svaty_vaclav/,"vaclav"],[/^svaty_jiri|^drak/,"jiri"],[/^dva_kralove|^kral_\d/,"kralove"],[/^utek|^josef/,"utek"],[/^madona/,"madona"],[/^muz_s_ruzencem/,"ruzenec"],[/^muz_s_kladivem/,"kladivo"],[/^trubac/,"trubac"],[/^muz_s_provazem|^provaz/,"provaz"],[/^cimbal/,"cimbal"],[/^adam|^eva/,"adam"],[/^strom_s_hadem/,"strom"],[/^stromek_stredni/,"stromek"],[/^zvire_/,"zvirata"],[/^kral_[abc]|^velbloud|^pohunek/,"kralove"],[/^hvezda/,"hvezda"],[/^mestan_strelec/,"strelec"],[/^lancknecht_L|^palice_L/,"lancknecht"],[/^lancknecht_P|^palice_P/,"lancknecht2"],[/^baldachyn|^trasen_baldachyn/,"baldachyn"],[/^sloupek_(toceny|pata|hlavice)/,"toceny"],[/^sloupek_s_koulemi/,"koule"],[/^konzola_[LP]|^rimsa_konzoly/,"konzola"],[/dvirka|dvere/,"dvirka"],[/^(ram_|lista_[LPs]|linka|pole_|spara|koliky|zaves|vypln_vedle)/,"ram"],[/^(galerie|balustrada|kuzelka|hreben|trasen|krajka|spary|police|lista_pod|oblouky_pod|rimsa_pod|tmavy)/,"galerie"],[/^zvonkohra_pozadi|^stredni_vlys/,"zvonkohra"],[/^(patro_|nahore_|vyklenek_|horni_stena|atika|rimsa_horni)/,"patro"],[/^(osteni|rimsa_osteni|lizena)/,"vyklenek"],[/^zadni_stena/,"zadni"],[/^podlaha/,"podlaha"],[/^namesti/,"namesti"]],Vn={ctvrti:["o",["Ciferník čtvrtí","Ručka ho oběhne jednou za hodinu, ukazuje tedy čtvrti a minuty."],["Dial of the quarters","Its hand goes round once an hour and so shows the quarters and minutes."],["Zifferblatt der Viertelstunden","Der Zeiger umläuft es einmal in der Stunde und zeigt so Viertel und Minuten."]],r_ctvrti:["d",["Ručka čtvrtí","Oběhne ciferník za hodinu. Který z dochovaných kusů patřil na který ciferník, je domněnka."],["Quarter hand","It goes round in an hour. Which surviving hand belonged to which dial is conjecture."],["Viertelstundenzeiger","Er umläuft das Zifferblatt in einer Stunde. Welcher erhaltene Zeiger zu welchem Zifferblatt gehörte, ist eine Vermutung."]],hodiny:["o",["Hodinový ciferník","Dělí se na dvanáct hodin, ručka ho oběhne dvakrát za den."],["Hour dial","It is divided into twelve hours; the hand goes round twice a day."],["Stundenzifferblatt","Es ist in zwölf Stunden geteilt, der Zeiger umläuft es zweimal am Tag."]],r_hodin:["d",["Hodinová ručka","Oběhne ciferník za dvanáct hodin. Který z dochovaných kusů patřil na který ciferník, je domněnka."],["Hour hand","It goes round in twelve hours. Which surviving hand belonged to which dial is conjecture."],["Stundenzeiger","Er umläuft das Zifferblatt in zwölf Stunden. Welcher erhaltene Zeiger zu welchem Zifferblatt gehörte, ist eine Vermutung."]],treti1747:["a",["Ciferník počtu úderů","Ukazoval, kolik hodin naposledy odbilo. Číslice jsou rozestavěné nerovnoměrně jako zářezy na počítacím kole."],["Dial of the strokes","It showed how many hours had last been struck. The numerals are spaced unevenly, like the notches of a count wheel."],["Zifferblatt der Schläge","Es zeigte, wie viele Stunden zuletzt geschlagen wurden. Die Ziffern stehen ungleich weit voneinander, wie die Einschnitte einer Schlossscheibe."]],r_treti1747:["h",["Ručka počtu úderů","Hodinu stojí na číslici a s dalším bitím bleskově přeskočí na následující. Skok popisuje text z roku 1746."],["Hand of the strokes","It stands on a numeral for an hour and jumps to the next one in a flash when the clock strikes. The jump is described in a text of 1746."],["Zeiger der Schläge","Er steht eine Stunde auf einer Ziffer und springt beim nächsten Schlagen blitzschnell weiter. Den Sprung beschreibt ein Text von 1746."]],treti1811:["o",["Sekundový ciferník","Zavedl ho Briegel při opravě roku 1810 až 1811 místo ciferníku počtu úderů."],["Seconds dial","Briegel introduced it during the repair of 1810–1811 in place of the dial of the strokes."],["Sekundenzifferblatt","Briegel führte es bei der Reparatur von 1810–1811 anstelle des Zifferblatts der Schläge ein."]],r_treti1811:["o",["Sekundová ručka","Oběhne ciferník za minutu. Nedochovala se, model má jehlu z fotografie."],["Seconds hand","It goes round in a minute. It has not survived; the model has the needle seen on the photograph."],["Sekundenzeiger","Er umläuft das Zifferblatt in einer Minute. Er ist nicht erhalten, das Modell zeigt die Nadel der Fotografie."]],regenti1747:["a",["Vládci dnů a planetních hodin","V okénku stál vládce dne, půlkruh udával, která planeta vládne které hodině. Znamení jsou podle akvarelu z roku 1805, jejich pořadí je domněnka. Ručka doložená není, proto se půlkruh nehýbe."],["Rulers of the days and planetary hours","The window showed the ruler of the day, the half circle which planet ruled which hour. The signs follow a watercolour of 1805, their order is conjecture. No hand is documented, so the half circle does not move."],["Regenten der Tage und Planetenstunden","Im Fenster stand der Tagesregent, der Halbkreis gab an, welcher Planet welche Stunde regiert. Die Zeichen folgen einem Aquarell von 1805, ihre Reihenfolge ist eine Vermutung. Ein Zeiger ist nicht belegt, daher bewegt sich der Halbkreis nicht."]],regenti1811:["o",["Vládci dnů","Zjednodušený ciferník po Briegelově opravě: devět polí se znameními sedmi planet. Jak se na něm četlo, prameny nepíšou, proto stojí. Písmo nápisu je kreslené nově."],["Rulers of the days","The simplified dial after Briegel’s repair: nine fields with the signs of the seven planets. The sources do not say how it was read, so it stands still. The lettering is newly drawn."],["Tagesregenten","Das vereinfachte Zifferblatt nach Briegels Reparatur: neun Felder mit den Zeichen der sieben Planeten. Wie man es las, sagen die Quellen nicht, daher steht es still. Die Schrift ist neu gezeichnet."]],den:["m",["Vládce dne","Kotouč se sedmi obrazy se každý den pootočí o sedminu: v neděli Slunce, pak Měsíc, Mars, Merkur, Jupiter, Venuše a v sobotu Saturn."],["Ruler of the day","The disc with seven pictures turns by one seventh every day: the Sun on Sunday, then the Moon, Mars, Mercury, Jupiter, Venus, and Saturn on Saturday."],["Tagesregent","Die Scheibe mit sieben Bildern dreht sich täglich um ein Siebentel: am Sonntag die Sonne, dann Mond, Mars, Merkur, Jupiter, Venus und am Samstag Saturn."]],prsten:["o",["Prstenec 24 hodin","Konec sluneční ručky na něm ukazuje hodinu dne i noci."],["Ring of 24 hours","The end of the Sun hand shows the hour of day and night on it."],["Ring der 24 Stunden","Das Ende des Sonnenzeigers zeigt darauf die Stunde von Tag und Nacht."]],mapa:["h",["Deska astrolábu s mapou Země","Nehybná deska pod sítí s mapou Země a čarami pro šířku Olomouce. Kotouče astrolábu navrhl roku 1574 Paul Fabricius."],["Plate of the astrolabe with a map of the Earth","The fixed plate under the net, with a map of the Earth and lines for the latitude of Olomouc. The discs of the astrolabe were designed by Paul Fabricius in 1574."],["Astrolabscheibe mit Erdkarte","Die feste Scheibe unter dem Netz mit einer Erdkarte und Linien für die Breite von Olmütz. Die Scheiben des Astrolabiums entwarf Paul Fabricius 1574."]],rete:["d",["Rete, síť hvězd","Ukazuje polohu zvěrokruhu a jasných hvězd nad Olomoucí, otočí se jednou za hvězdný den. Měděná síť z roku 1574 se dochovala."],["Rete, the net of stars","It shows the position of the zodiac and the bright stars over Olomouc and turns once in a sidereal day. The copper net of 1574 has survived."],["Rete, das Sternennetz","Es zeigt die Stellung von Tierkreis und hellen Sternen über Olmütz und dreht sich einmal am Sterntag. Das kupferne Netz von 1574 ist erhalten."]],r_slunce:["d",["Sluneční ručka","Oběhne za den, ukazuje hodinu a polohu Slunce ve zvěrokruhu. Ručka je z černého železa, zlacené je jen Slunce. Jeho poškozená místa jsou doplněná, hloubka reliéfu je odhad."],["Sun hand","It goes round in a day and shows the hour and the place of the Sun in the zodiac. The hand is of black iron, only the Sun is gilded. Its damaged parts are made good, and the depth of the relief is an estimate."],["Sonnenzeiger","Er läuft an einem Tag um und zeigt die Stunde und den Ort der Sonne im Tierkreis. Der Zeiger ist aus schwarzem Eisen, nur die Sonne ist vergoldet. Ihre beschädigten Stellen sind ergänzt, die Tiefe des Reliefs ist geschätzt."]],r_mesic:["d",["Měsíční ručka","Ukazuje polohu Měsíce, za Sluncem se denně opozdí asi o 50 minut. Je z černého železa, původní povrch ramene neznáme."],["Moon hand","It shows the place of the Moon and falls behind the Sun by some 50 minutes a day. It is of black iron; the original surface of the arm is not known."],["Mondzeiger","Er zeigt den Ort des Mondes und bleibt täglich etwa 50 Minuten hinter der Sonne zurück. Er ist aus schwarzem Eisen, die ursprüngliche Oberfläche des Arms kennen wir nicht."]],mkoule:["d",["Měsíční koule","Ukazuje fázi: o úplňku je vpředu zlacená polovina s tváří, o novu černá s hvězdami. Otáčí se kolem ručky, jednou od novu k novu. Hůř dochovaná polovina tváře je doplněná souměrně. Hloubka reliéfu je odhad, počet hvězd domněnka."],["Moon ball","It shows the phase: at full Moon the gilded half with the face is in front, at new Moon the black one with stars. It turns about the hand once from new Moon to new Moon. The less well preserved half of the face is completed by symmetry. The depth of the relief is an estimate, the number of stars conjecture."],["Mondkugel","Sie zeigt die Phase: Bei Vollmond steht die vergoldete Hälfte mit dem Gesicht vorn, bei Neumond die schwarze mit Sternen. Sie dreht sich um den Zeiger, einmal von Neumond zu Neumond. Die schlechter erhaltene Hälfte des Gesichts ist symmetrisch ergänzt. Die Tiefe des Reliefs ist geschätzt, die Zahl der Sterne eine Vermutung."]],prevod:["d",["Převod měsíční koule","V pouzdře je kolo se 30 zuby. Odvaluje se po 30 kolíčcích sluneční ručky a hřídelí otáčí koulí. Hloubky dílů jsou domněnka."],["Gear of the Moon ball","In the case is a wheel of 30 teeth. It rolls on the 30 pins of the Sun hand and turns the ball by a shaft. The depths of the parts are conjecture."],["Getriebe der Mondkugel","Im Gehäuse sitzt ein Rad mit 30 Zähnen. Es rollt auf den 30 Stiften des Sonnenzeigers ab und dreht über eine Welle die Kugel. Die Tiefen der Teile sind eine Vermutung."]],kostra:["d",["Kostra rete","Železná obruč s rameny drží čtyři díly sítě pohromadě. Zepředu prosvítá jen u středu a ve dvou okénkách zvířetníku."],["Frame of the rete","An iron hoop with arms holds the four parts of the net together. From the front it shows only near the centre and in two openings of the zodiac."],["Gerüst der Rete","Ein Eisenreif mit Armen hält die vier Teile des Netzes zusammen. Von vorn sieht man ihn nur nahe der Mitte und in zwei Öffnungen des Tierkreises."]],naboj:["h",["Osa ručiček","Na trubce sedí síť hvězd, na ose uvnitř se otáčejí ručky Slunce a Měsíce."],["Axis of the hands","The net of stars sits on a tube; the hands of the Sun and the Moon turn on the axis inside."],["Achse der Zeiger","Auf einem Rohr sitzt das Sternennetz, auf der Achse darin drehen sich Sonnen- und Mondzeiger."]],pole1747:["a",["Střední pole","Malovaná deska kolem astrolábu."],["Central field","The painted board around the astrolabe."],["Mittelfeld","Die bemalte Tafel um das Astrolabium."]],pole1811:["a",["Střední pole s větry","Malovaná deska kolem astrolábu, v rozích čtyři větry. Jejich hlavy vytvořil generativní model podle dobových map."],["Central field with the winds","The painted board around the astrolabe with four winds in the corners. Their heads were made by a generative model after maps of the period."],["Mittelfeld mit den Winden","Die bemalte Tafel um das Astrolabium mit vier Winden in den Ecken. Ihre Köpfe schuf ein generatives Modell nach Karten der Zeit."]],kalendar:["d",["Kalendářní kotouč","Dřevěný kotouč se dny, svátky a stoletou tabulkou od roku 1746 se otočí jednou za rok. Den ukazuje okřídlená postava vlevo."],["Calendar disc","The wooden disc with days, feasts and a hundred-year table from 1746 turns once a year. The winged figure on the left points to the day."],["Kalenderscheibe","Die Holzscheibe mit Tagen, Festen und einer hundertjährigen Tafel ab 1746 dreht sich einmal im Jahr. Den Tag zeigt die geflügelte Figur links."]],kalram:["o",["Rám kalendáře","Pevná deska a obruč kolem otočného kotouče."],["Frame of the calendar","The fixed board and hoop around the turning disc."],["Rahmen des Kalenders","Feste Tafel und Reif um die drehbare Scheibe."]],ukazatel:["p",["Ukazatel kalendáře","Okřídlená postava ukazuje na kotouči dnešní den. Popis z roku 1746 ji nazývá andělem, kresba z roku 1832 má dvě tváře jako Janus."],["Calendar pointer","The winged figure points to the day on the disc. The description of 1746 calls it an angel; a drawing of 1832 gives it two faces, like Janus."],["Kalenderweiser","Die geflügelte Figur zeigt auf der Scheibe den Tag. Die Beschreibung von 1746 nennt sie einen Engel, eine Zeichnung von 1832 gibt ihr zwei Gesichter wie Janus."]],napis:["h",["Nápis na soklu","Znění je z pramenů, písmo a rozvržení jsou kreslené nově."],["Inscription on the plinth","The wording comes from the sources; the lettering and layout are newly drawn."],["Inschrift am Sockel","Der Wortlaut stammt aus den Quellen, Schrift und Aufteilung sind neu gezeichnet."]],mriz:["o",["Mříž před výklenkem","Svislé tyče s hroty a jedním příčníkem. Jestli byla v této době stejná, nevíme."],["Railing in front of the niche","Upright bars with spear points and one cross rail. Whether it was the same at this time is not known."],["Gitter vor der Nische","Senkrechte Stäbe mit Spitzen und einer Querstange. Ob es damals gleich aussah, wissen wir nicht."]],sokl:["o",["Sokl","Nese kalendář a celou dřevěnou stěnu orloje."],["Plinth","It carries the calendar and the whole wooden front of the clock."],["Sockel","Er trägt den Kalender und die ganze hölzerne Schauwand."]],andel:["k",["Anděl zvonkohry","Jeden ze šestnácti řezaných andělů. Když hrála zvonkohra, zvedali kladívka a zdálo se, že hrají oni. Táhlo k paži je v modelu, pohyb ne. Místo na líci je u většiny andělů domněnka."],["Angel of the carillon","One of sixteen carved angels. While the carillon played they moved their mallets and seemed to be the players. The model has the pull of the arm but not the movement. For most angels the place on the front is conjecture."],["Engel des Glockenspiels","Einer von sechzehn geschnitzten Engeln. Spielte das Glockenspiel, bewegten sie ihre Hämmer und schienen selbst zu spielen. Der Zug am Arm ist im Modell, die Bewegung nicht. Bei den meisten Engeln ist der Platz eine Vermutung."]],kladivko:["k",["Kladívko anděla","Železné kladívko, kterým anděl naoko bil na zvonek."],["The angel’s mallet","The iron mallet with which the angel made as if to strike the bell."],["Hammer des Engels","Der eiserne Hammer, mit dem der Engel zum Schein auf die Glocke schlug."]],zvonek1747:["o",["Zvonek u anděla","Podle popisů jen dřevěná miska. Melodii hrálo šestnáct skutečných zvonků, které byly schované za stěnou."],["Bell beside an angel","According to the descriptions only a wooden bowl. The melody was played by sixteen real bells hidden behind the wall."],["Glocke beim Engel","Nach den Beschreibungen nur eine hölzerne Schale. Die Melodie spielten sechzehn echte Glocken, die hinter der Wand verborgen waren."]],zvonek1811:["o",["Zvonek u anděla","Podle popisů jen dřevěná miska. Melodii hrály skutečné zvonky schované za stěnou, při Briegelově opravě jich přibylo jedenáct nových."],["Bell beside an angel","According to the descriptions only a wooden bowl. The melody was played by real bells hidden behind the wall; eleven new ones came with Briegel’s repair."],["Glocke beim Engel","Nach den Beschreibungen nur eine hölzerne Schale. Die Melodie spielten echte Glocken hinter der Wand, bei Briegels Reparatur kamen elf neue hinzu."]],oblacek:["k",["Obláček","Řezaný oblak, který patřil k andělům zvonkohry. Jeho místo na líci je domněnka."],["Small cloud","A carved cloud belonging to the angels of the carillon. Its place on the front is conjecture."],["Wölkchen","Eine geschnitzte Wolke, die zu den Engeln des Glockenspiels gehörte. Ihr Platz ist eine Vermutung."]],zvonkohra:["o",["Pole zvonkohry","Stěna, před kterou visí andělé se zvonky."],["Field of the carillon","The wall before which the angels and their bells hang."],["Feld des Glockenspiels","Die Wand, vor der die Engel mit ihren Glocken hängen."]],vaclav:["s",["Svatý Václav","Podle popisu z roku 1746 otáčel hlavou s každým kyvem kyvadla. Převod popsaný není, proto v modelu stojí."],["Saint Wenceslas","According to the description of 1746 he turned his head with every swing of the pendulum. The linkage is not described, so he stands still in the model."],["Heiliger Wenzel","Nach der Beschreibung von 1746 drehte er den Kopf mit jedem Schwung des Pendels. Die Übertragung ist nicht beschrieben, daher steht er im Modell still."]],jiri:["s",["Svatý Jiří s drakem","Zápas svatého Jiří s drakem stál nad svatým Václavem. Z barokního kusu známe jen námět a barvy, tvar je volně převzatý z řezby Bernharda Hoetgera z roku 1898."],["Saint George and the dragon","The fight of Saint George with the dragon stood above Saint Wenceslas. Of the Baroque piece only the subject and the colours are known; the shape is freely adapted from a carving by Bernhard Hoetger of 1898."],["Heiliger Georg mit dem Drachen","Der Kampf des heiligen Georg mit dem Drachen stand über dem heiligen Wenzel. Vom barocken Stück kennen wir nur Thema und Farben, die Form ist frei nach einer Schnitzerei von Bernhard Hoetger aus dem Jahr 1898."]],kralove1747:["s",["Tři králové","Skupina vyjížděla, když hrály varhany. Jak byla poháněná, prameny nepíšou, proto v modelu stojí."],["The Three Kings","The group came out while the organ played. The sources do not say how it was driven, so it stands still in the model."],["Die Heiligen Drei Könige","Die Gruppe erschien, während die Orgel spielte. Wie sie angetrieben wurde, sagen die Quellen nicht, daher steht sie im Modell still."]],utek:["s",["Útěk do Egypta","Marie na oslu a Josef, skupina nad Třemi králi. Vyjížděla, když hrály varhany."],["Flight into Egypt","Mary on the donkey and Joseph, the group above the Three Kings. It came out while the organ played."],["Flucht nach Ägypten","Maria auf dem Esel und Josef, die Gruppe über den Drei Königen. Sie erschien, während die Orgel spielte."]],madona1747:["p",["Trůnící Madona","Je jen na akvarelu z roku 1805, popis z roku 1746 ji nejmenuje."],["Enthroned Madonna","She appears only on the watercolour of 1805; the description of 1746 does not name her."],["Thronende Madonna","Sie ist nur auf dem Aquarell von 1805 zu sehen, die Beschreibung von 1746 nennt sie nicht."]],ruzenec:["s",["Muž s růžencem","Na dvanácti zrnech odpočítával hodiny a zvedal ukazovák."],["Man with a rosary","He counted the hours on twelve beads and raised his forefinger."],["Mann mit dem Rosenkranz","Er zählte die Stunden an zwölf Perlen und hob den Zeigefinger."]],kladivo:["s",["Muž s kladivem","Odbíjel hodiny."],["Man with a hammer","He struck the hours."],["Mann mit dem Hammer","Er schlug die Stunden."]],provaz:["s",["Muž s provazem","Zvonil na hodinový zvonek."],["Man with a rope","He rang the hour bell."],["Mann mit dem Seil","Er läutete die Stundenglocke."]],trubac:["s",["Trubač","Podle popisu troubil melodii."],["Trumpeter","According to the description he blew a tune."],["Trompeter","Nach der Beschreibung blies er eine Melodie."]],cimbal:["o",["Cimbál","Zvonek, na který bily horní figury."],["Bell","The bell struck by the upper figures."],["Glocke","Die Glocke, die von den oberen Figuren angeschlagen wurde."]],adam:["s",["Adam a Eva","Nové figury z roku 1811, stály pod rajským stromem. Oděv z listí je volba modelu."],["Adam and Eve","New figures of 1811 standing under the tree of Paradise. The clothing of leaves is a choice of the model."],["Adam und Eva","Neue Figuren von 1811 unter dem Paradiesbaum. Die Kleidung aus Laub ist eine Wahl des Modells."]],strom:["o",["Rajský strom s hadem","Podle zprávy z roku 1813 se had na stromě ovíjel s každou sekundou. Jak to stroj dělal, nevíme, proto se v modelu nehýbe."],["Tree of Paradise with the snake","According to a report of 1813 the snake wound round the tree with every second. We do not know how the movement did it, so it stays still in the model."],["Paradiesbaum mit der Schlange","Nach einem Bericht von 1813 wand sich die Schlange mit jeder Sekunde um den Baum. Wie das Werk das tat, wissen wir nicht, daher ruht sie im Modell."]],stromek:["o",["Stromek","Zeleň v prostřední nice, je vidět na fotografii."],["Small tree","Greenery in the middle niche, seen on the photograph."],["Bäumchen","Grün in der mittleren Nische, auf der Fotografie zu sehen."]],zvirata:["s",["Zvířata v ráji","Zpráva z roku 1813 jmenuje mimo jiné slona, lva, jelena a jednorožce."],["Animals in Paradise","The report of 1813 names an elephant, a lion, a stag and a unicorn, among others."],["Tiere im Paradies","Der Bericht von 1813 nennt unter anderem Elefant, Löwe, Hirsch und Einhorn."]],kralove1811:["s",["Tři králové s průvodem","Přicházeli se poklonit dítěti. Kolik postav průvod měl a kudy šel, prameny nepíšou, proto v modelu stojí."],["The Three Kings and their train","They came to worship the Child. The sources do not say how many figures there were or where they passed, so they stand still in the model."],["Die Heiligen Drei Könige mit Gefolge","Sie kamen, um das Kind anzubeten. Wie viele Figuren es waren und wo sie gingen, sagen die Quellen nicht, daher stehen sie im Modell still."]],madona1811:["p",["Madona s dítětem","Sedící žena s dítětem je na fotografii z roku 1863. Že jde o Madonu, je výklad."],["Madonna and Child","A seated woman with a child is on the photograph of 1863. That she is the Madonna is an interpretation."],["Madonna mit Kind","Eine sitzende Frau mit Kind ist auf der Fotografie von 1863 zu sehen. Dass es die Madonna ist, ist eine Deutung."]],hvezda:["h",["Hvězda","Hvězda nad průvodem Tří králů."],["Star","The star above the train of the Three Kings."],["Stern","Der Stern über dem Zug der Heiligen Drei Könige."]],strelec:["s",["Olomoucký měšťan","Podle zprávy z roku 1813 pochodovali nahoře ozbrojení měšťané. Místo i pohyb jsou domněnka, proto v modelu stojí."],["A burgher of Olomouc","According to the report of 1813 armed burghers marched at the top. The place and the movement are conjecture, so he stands still in the model."],["Olmützer Bürger","Nach dem Bericht von 1813 marschierten oben bewaffnete Bürger. Platz und Bewegung sind eine Vermutung, daher steht er im Modell still."]],lancknecht:["k",["Lancknecht","Figurka, která odbíjela čas na cimbál nad sebou. Kladivo v ruce je domněnka."],["Lansquenet","A figure that struck the time on the bell above. The hammer in his hand is conjecture."],["Landsknecht","Eine Figur, die die Zeit an der Glocke darüber schlug. Der Hammer in der Hand ist eine Vermutung."]],lancknecht2:["h",["Druhý lancknecht","Na fotografii z roku 1863 stojí dva, dochoval se jeden. Tento je jeho zrcadlová kopie."],["Second lansquenet","There are two on the photograph of 1863, one has survived. This is its mirror copy."],["Zweiter Landsknecht","Auf der Fotografie von 1863 stehen zwei, erhalten ist einer. Dieser ist seine gespiegelte Kopie."]],portret1747:["m",["Marie Terezie","Portrét panovnice, za které se orloj roku 1746 přestavěl."],["Maria Theresa","Portrait of the sovereign under whom the clock was rebuilt in 1746."],["Maria Theresia","Bildnis der Herrscherin, unter der die Uhr 1746 umgebaut wurde."]],portret1811:["m",["Císař František I.","Portrét nahradil roku 1811 Marii Terezii."],["Emperor Francis I","In 1811 this portrait replaced that of Maria Theresa."],["Kaiser Franz I.","Das Bildnis ersetzte 1811 jenes Maria Theresias."]],rok:["d",["Letopočet 1746","Rok tereziánské přestavby."],["The year 1746","The year of the rebuilding under Maria Theresa."],["Jahreszahl 1746","Das Jahr des Umbaus unter Maria Theresia."]],luna:["d",["Měsíční okno","Za krytem se otáčí kotouč se dvěma tvářemi Měsíce a ukazuje jeho fázi. Celou otočku udělá za dvě lunace. Kotouč i jeho kolo o 235 zubech se dochovaly."],["Moon window","Behind the cover a disc with two faces of the Moon turns and shows its phase. A full turn takes two lunations. The disc and its wheel of 235 teeth have survived."],["Mondfenster","Hinter der Blende dreht sich eine Scheibe mit zwei Mondgesichtern und zeigt die Phase. Eine volle Umdrehung dauert zwei Mondumläufe. Die Scheibe und ihr Rad mit 235 Zähnen sind erhalten."]],lunatvar:["d",["Tvář Měsíce","Kotouč nese dvě různé tváře, v okně se střídají po jedné lunaci. Rysy jsou odměřené na fotografiích rubu. Že líc vypadal stejně a která tvář byla v daný den vidět, je domněnka."],["Face of the Moon","The disc carries two different faces, which take turns in the window from one lunation to the next. The features are measured on photographs of the back. That the front looked the same, and which face was seen on a given day, is conjecture."],["Mondgesicht","Die Scheibe trägt zwei verschiedene Gesichter, die sich im Fenster von einem Mondumlauf zum nächsten abwechseln. Die Züge sind auf Fotografien der Rückseite gemessen. Dass die Vorderseite gleich aussah und welches Gesicht an einem bestimmten Tag zu sehen war, ist eine Vermutung."]],kryt:["m",["Kryt měsíčního okna s Lunou","Oblouky krytu zakrývají přibývající a ubývající Měsíc. Kryt se nedochoval, tvar je podle akvarelu z roku 1805, kresby z roku 1832 a fotografie z roku 1863. Olejomalba podle Handkeho je dohad: dřevěné části orloje roku 1746 přemaloval olejem, Lunu ale nejmenuje. Na předlohách je Luna polonahá a kotouče za ní jsou světlé a leží o něco níž. Látka přes prsa, tmavá barva kotoučů a jejich poloha jsou domněnka."],["Cover of the Moon window with Luna","The curves of the cover hide the waxing and waning Moon. The cover has not survived; its shape follows a watercolour of 1805, a drawing of 1832 and a photograph of 1863. The oil painting after Handke is a guess: in 1746 he repainted the wooden parts of the clock in oil, but he does not mention Luna. In the originals Luna is half-naked, and the discs behind her are light and sit slightly lower. The cloth across her breast, the dark colour of the discs and their position are conjecture."],["Blende des Mondfensters mit Luna","Die Bögen der Blende verdecken den zu- und abnehmenden Mond. Die Blende ist nicht erhalten, ihre Form folgt einem Aquarell von 1805, einer Zeichnung von 1832 und einer Fotografie von 1863. Das Ölbild nach Handke ist eine Annahme: Er übermalte 1746 die hölzernen Teile der Uhr mit Öl, nennt Luna aber nicht. In den Vorlagen ist Luna halb nackt, die Scheiben hinter ihr sind hell und liegen etwas tiefer. Das Tuch über der Brust, die dunkle Farbe der Scheiben und ihre Lage sind Vermutung."]],mesram:["o",["Rám měsíčního okna","Oblouk s ostěním kolem kotouče Měsíce."],["Frame of the Moon window","The arch and reveal around the disc of the Moon."],["Rahmen des Mondfensters","Bogen und Laibung um die Mondscheibe."]],augustus:["k",["Císař Augustus","Busta na levém baldachýnu. Špička nosu je v modelu doplněná, dnes je uražená."],["Emperor Augustus","The bust on the left canopy. The tip of the nose, now broken off, is restored in the model."],["Kaiser Augustus","Die Büste auf dem linken Baldachin. Die heute abgeschlagene Nasenspitze ist im Modell ergänzt."]],caesar:["k",["Julius Caesar","Busta na pravém baldachýnu."],["Julius Caesar","The bust on the right canopy."],["Julius Caesar","Die Büste auf dem rechten Baldachin."]],stena_L:["m",["Levá stěna: Svobodná umění","Shora Gramatika, Aritmetika, Mechanika a Astronomie. Malby Jana Kryštofa Handkeho z roku 1746 se nedochovaly, model vychází z jeho barevných skic. Děti u Mechaniky mají proti skice kolem boků látku."],["Left wall: the Liberal Arts","From the top Grammar, Arithmetic, Mechanics and Astronomy. Jan Kryštof Handke’s paintings of 1746 have not survived; the model follows his coloured sketches. Unlike in the sketch, the children beside Mechanics wear loincloths."],["Linke Wand: die Freien Künste","Von oben Grammatik, Arithmetik, Mechanik und Astronomie. Jan Kryštof Handkes Malereien von 1746 sind nicht erhalten, das Modell folgt seinen farbigen Skizzen. Anders als in der Skizze tragen die Kinder bei der Mechanik ein Tuch um die Hüften."]],stena_P:["m",["Pravá stěna: Svobodná umění","Shora Dialektika, Hudba, Geometrie a Píle. Malby Jana Kryštofa Handkeho z roku 1746 se nedochovaly, model vychází z jeho barevných skic. Děti u Hudby mají proti skice kolem boků látku."],["Right wall: the Liberal Arts","From the top Dialectic, Music, Geometry and Diligence. Jan Kryštof Handke’s paintings of 1746 have not survived; the model follows his coloured sketches. Unlike in the sketch, the children beside Music wear loincloths."],["Rechte Wand: die Freien Künste","Von oben Dialektik, Musik, Geometrie und Fleiß. Jan Kryštof Handkes Malereien von 1746 sind nicht erhalten, das Modell folgt seinen farbigen Skizzen. Anders als in der Skizze tragen die Kinder bei der Musik ein Tuch um die Hüften."]],zaklenek_L:["m",["Matematik","Malba v náběhu klenby podle Handkeho skici. Místo je domněnka."],["Mathematician","Painting at the springing of the vault after Handke’s sketch. The place is conjecture."],["Mathematiker","Malerei am Gewölbeansatz nach Handkes Skizze. Der Platz ist eine Vermutung."]],zaklenek_P:["m",["Astronom","Malba v náběhu klenby podle Handkeho skici. Místo je domněnka."],["Astronomer","Painting at the springing of the vault after Handke’s sketch. The place is conjecture."],["Astronom","Malerei am Gewölbeansatz nach Handkes Skizze. Der Platz ist eine Vermutung."]],vrchol:["m",["Vrchol klenby","Apollo, Múza a Pegas."],["Crown of the vault","Apollo, a Muse and Pegasus."],["Gewölbescheitel","Apollo, eine Muse und Pegasus."]],luneta:["m",["Lunetová malba","Hvězdáři nad měsíčním oknem."],["Painting in the lunette","Astronomers above the Moon window."],["Lünettenbild","Sternkundige über dem Mondfenster."]],dole_L1747:["m",["Malíř","Postava vlevo dole vedle kalendáře."],["Painter","The figure at the lower left beside the calendar."],["Maler","Die Figur links unten neben dem Kalender."]],dole_L1811:["m",["Johann Martin Briegel","Hodinář, který orloj v letech 1810 až 1811 opravil. Skutečnou tvář neznáme."],["Johann Martin Briegel","The clockmaker who repaired the clock in 1810–1811. His real face is unknown."],["Johann Martin Briegel","Der Uhrmacher, der die Uhr 1810–1811 reparierte. Sein wirkliches Gesicht kennen wir nicht."]],dole_P:["m",["Hodinář Hans Pohl","V 70. letech 16. století postavil nový stroj orloje. Skutečnou tvář neznáme."],["The clockmaker Hans Pohl","He built a new movement for the clock in the 1570s. His real face is unknown."],["Der Uhrmacher Hans Pohl","Er baute in den 1570er Jahren ein neues Uhrwerk. Sein wirkliches Gesicht kennen wir nicht."]],panel:["m",["Malba za balustrádou","Polopostavy v panelu za kuželkami."],["Painting behind the balustrade","Half-length figures in the panel behind the balusters."],["Malerei hinter der Balustrade","Halbfiguren im Feld hinter den Balustern."]],pilire:["a",["Malba na pilíři","Malované pilíře a medailony po stranách výklenku."],["Painting on the pillar","Painted pillars and medallions at the sides of the niche."],["Malerei am Pfeiler","Bemalte Pfeiler und Medaillons an den Seiten der Nische."]],verse:["a",["Tabule s verši","Nápisová tabule ze stavu po Briegelově opravě. Písmo je kreslené nově."],["Board with verses","An inscription board from the time after Briegel’s repair. The lettering is newly drawn."],["Tafel mit Versen","Eine Schrifttafel aus der Zeit nach Briegels Reparatur. Die Schrift ist neu gezeichnet."]],inventores:["a",["Strabo a Ptolemaios","Latinský nápis je uvádí jako vynálezce astronomie."],["Strabo and Ptolemy","The Latin inscription calls them the inventors of astronomy."],["Strabo und Ptolemäus","Die lateinische Inschrift nennt sie die Erfinder der Astronomie."]],baldachyn:["o",["Baldachýn","Mušlový baldachýn nad horními figurami, nahoře stojí busta."],["Canopy","The shell canopy above the upper figures, with a bust on top."],["Baldachin","Muschelbaldachin über den oberen Figuren, darauf eine Büste."]],toceny:["o",["Točený sloupek","Po stranách ciferníkového patra."],["Twisted column","At the sides of the dial storey."],["Gedrehte Säule","An den Seiten des Zifferblattgeschosses."]],koule:["o",["Sloupek s koulemi","Pilířek mezi poli s řadami bílých koulí."],["Post with balls","A small post between the fields with rows of white balls."],["Pfosten mit Kugeln","Kleiner Pfeiler zwischen den Feldern mit Reihen weißer Kugeln."]],konzola:["o",["Konzola","Řezaná konzola vedle kalendáře nese ciferníkové patro."],["Bracket","The carved bracket beside the calendar carries the dial storey."],["Konsole","Die geschnitzte Konsole neben dem Kalender trägt das Zifferblattgeschoss."]],dvirka:["o",["Dvířka v galerii","Jak se otevírala a co se za nimi dělo, prameny nepíšou, proto jsou v modelu zavřená."],["Doors in the gallery","The sources do not say how they opened or what happened behind them, so they stay closed in the model."],["Türchen in der Galerie","Wie sie sich öffneten und was dahinter geschah, sagen die Quellen nicht, daher bleiben sie im Modell geschlossen."]],ram:["o",["Rám ciferníkového patra","Pevný střed a dvě křídla na závěsech, za kterými byl přístup ke stroji."],["Frame of the dial storey","A fixed centre and two hinged wings that gave access to the movement."],["Rahmen des Zifferblattgeschosses","Feste Mitte und zwei Flügel an Scharnieren, die den Zugang zum Uhrwerk öffneten."]],galerie:["o",["Galerie","Vyklenutý balkon s vyřezávaným lemem, na kterém stály figury."],["Gallery","A curved balcony with a carved edge on which the figures stood."],["Galerie","Geschwungener Balkon mit geschnitztem Rand, auf dem die Figuren standen."]],patro:["o",["Stěna figurálního patra","Dřevěná stěna s nikami pro figury."],["Wall of the figure storey","The wooden wall with niches for the figures."],["Wand des Figurengeschosses","Die hölzerne Wand mit Nischen für die Figuren."]],portal:["t",["Portál výklenku","Pilíře, oblouk a římsa kolem výklenku."],["Portal of the niche","The piers, arch and cornice around the niche."],["Portal der Nische","Pfeiler, Bogen und Gesims um die Nische."]],stitu:["t",["Štít portálu","Zděný štít s oválem nad výklenkem."],["Gable of the portal","The masonry gable with an oval above the niche."],["Giebel des Portals","Der gemauerte Giebel mit einem Oval über der Nische."]],vez:["t",["Radniční věž a zvonička","Věž stojí vlevo od výklenku, vížka na bloku za štítem."],["Town hall tower and bell turret","The tower stands to the left of the niche, the turret on the block behind the gable."],["Rathausturm und Glockentürmchen","Der Turm steht links von der Nische, das Türmchen auf dem Block hinter dem Giebel."]],veznihodiny:["t",["Věžní hodiny","Ciferník na radniční věži, k orloji nepatří."],["Tower clock","A dial on the town hall tower; it does not belong to the astronomical clock."],["Turmuhr","Ein Zifferblatt am Rathausturm, es gehört nicht zur Kunstuhr."]],kram:["t",["Krámky","Řada obchodů s terasou před přízemím radnice. Vývěsky a zboží jsou jen kulisa."],["Shops","A row of shops with a terrace in front of the ground floor of the town hall. Signs and goods are only a backdrop."],["Läden","Eine Reihe von Läden mit Terrasse vor dem Erdgeschoss des Rathauses. Schilder und Waren sind nur Kulisse."]],okno:["t",["Okno radnice","Nad krámky jsou dvě řady oken."],["Window of the town hall","Above the shops are two rows of windows."],["Fenster des Rathauses","Über den Läden liegen zwei Fensterreihen."]],strecha:["t",["Střecha radnice","Za štítem portálu je nízká, výš začíná blok s vlastním štítem."],["Roof of the town hall","Behind the gable of the portal it is low; higher up begins a block with a gable of its own."],["Dach des Rathauses","Hinter dem Giebel des Portals ist es niedrig, darüber beginnt ein Block mit eigenem Giebel."]],vyklenek:["o",["Výklenek orloje","Výklenek ve zdi radnice pochází nejpozději z poloviny 15. století. Stály v něm všechny podoby orloje."],["The niche of the clock","The niche in the town hall wall dates from the middle of the 15th century at the latest. Every version of the clock stood in it."],["Die Nische der Uhr","Die Nische in der Rathausmauer stammt spätestens aus der Mitte des 15. Jahrhunderts. In ihr standen alle Fassungen der Uhr."]],zadni:["h",["Zadní stěna výklenku","Zeď, za kterou stály stroje."],["Back wall of the niche","The wall behind which the movements stood."],["Rückwand der Nische","Die Wand, hinter der die Uhrwerke standen."]],podlaha:["o",["Podlaha výklenku","Dlažba a stupeň před soklem."],["Floor of the niche","The paving and the step before the plinth."],["Boden der Nische","Pflaster und Stufe vor dem Sockel."]],radnice:["t",["Radnice","Severní průčelí do náměstí."],["Town hall","The north front facing the square."],["Rathaus","Die Nordfront zum Platz."]],namesti:["n",["Náměstí","Dlažba před radnicí je jen kulisa."],["The square","The paving in front of the town hall is only a backdrop."],["Der Platz","Das Pflaster vor dem Rathaus ist nur Kulisse."]]};var qs={d:ms.d,k:ms.k,h:ms.h,t:ms.t,n:ms.n,p:["Že tu tato část byla, víme z popisu ze 17. století. Podoba je domněnka.","A description of the 17th century says that this part was here. Its look is conjecture.","Dass dieser Teil hier war, sagt eine Beschreibung des 17. Jahrhunderts. Das Aussehen ist eine Vermutung."],r:["Popis ze 17. století ji zmiňuje. Tvar je z kreseb s letopočtem 1661, které nejspíš zachycují podobu orloje před rokem 1729, barva je domněnka.","Mentioned in the description of the 17th century. The shape comes from the drawings dated 1661, which probably show the clock as it was before 1729; the colour is conjecture.","In der Beschreibung des 17. Jahrhunderts erwähnt. Die Form stammt aus den Zeichnungen mit der Jahreszahl 1661, die wahrscheinlich das Aussehen der Uhr vor 1729 zeigen, die Farbe ist eine Vermutung."],c:["Je jen na kresbách s letopočtem 1661, popis ji nezmiňuje. Barva je domněnka.","It appears only on the drawings dated 1661; the description does not mention it. The colour is conjecture.","Nur auf den Zeichnungen mit der Jahreszahl 1661 zu sehen, die Beschreibung erwähnt es nicht. Die Farbe ist eine Vermutung."],o:["Desku zmiňuje popis ze 17. století, velikost je podle fotografie z roku 1863.","The dial is mentioned in the description of the 17th century; its size follows a photograph of 1863.","Das Zifferblatt nennt die Beschreibung des 17. Jahrhunderts, die Größe folgt einer Fotografie von 1863."],g:["Kdo tu stál, víme z popisu ze 17. století. Podobu vytvořil generativní model a je to domněnka.","The description of the 17th century says who stood here. The look was created by a generative model and is conjecture.","Wer hier stand, sagt die Beschreibung des 17. Jahrhunderts. Das Aussehen schuf ein generatives Modell und ist eine Vermutung."],m:["Námět známe z popisu ze 17. století, podobu ne. Obrys je jen zástupný.","The subject is known from the description of the 17th century, the look is not. The outline is only a stand-in.","Das Thema kennen wir aus der Beschreibung des 17. Jahrhunderts, das Aussehen nicht. Der Umriss ist nur ein Platzhalter."],u:["Bílošedá znamená, že podobu neznáme. Tvar je jen přibližný a nic nedokládá.","Greyish white means that the look is unknown. The shape is only approximate and proves nothing.","Grauweiß bedeutet, dass das Aussehen unbekannt ist. Die Form ist nur ungefähr und belegt nichts."],w:["Bílošedá znamená, že podobu neznáme. Hrubý tvar je převzatý z podob, které známe až z let 1729 až 1863. Že byl stejný i roku 1575, je domněnka.","Greyish white means that the look is unknown. The rough shape is taken from the states known only from 1729 to 1863. That it was the same in 1575 is conjecture.","Grauweiß bedeutet, dass das Aussehen unbekannt ist. Die grobe Form ist von den Zuständen übernommen, die wir erst aus den Jahren 1729 bis 1863 kennen. Dass sie 1575 dieselbe war, ist eine Vermutung."],v:["Celkový tvar poprvé dokládá Kniebandlův pohled z roku 1729, pro 17. století je odvozený. Míry jsou podle fotografie z roku 1863, barva je domněnka.","The overall shape is first documented by Kniebandl’s view of 1729; for the 17th century it is an inference. The dimensions follow a photograph of 1863, the colour is conjecture.","Die Gesamtform belegt erstmals Kniebandls Ansicht von 1729, für das 17. Jahrhundert ist sie abgeleitet. Die Maße folgen einer Fotografie von 1863, die Farbe ist eine Vermutung."],f:["Doložený je až na Kniebandlově kresbě z roku 1729, popis ze 17. století o něm mlčí. Barva je domněnka.","It is documented only on Kniebandl’s drawing of 1729; the description of the 17th century does not mention it. The colour is conjecture.","Er ist erst auf Kniebandls Zeichnung von 1729 belegt, die Beschreibung des 17. Jahrhunderts erwähnt ihn nicht. Die Farbe ist eine Vermutung."],b:["Doloženo až na Kniebandlových pohledech z let 1729 a 1732. Jak to bylo v roce 1662, nevíme. Barvu neznáme.","Documented only on Kniebandl’s views of 1729 and 1732. How it was in 1662 is not known. Nor is the colour.","Erst auf Kniebandls Ansichten von 1729 und 1732 belegt. Wie es 1662 war, wissen wir nicht. Die Farbe kennen wir nicht."],a:["Místo a šířku známe z plánu z roku 1829, průčelí z Kniebandlovy kresby. Barvu neznáme.","Place and width are known from a plan of 1829, the front from Kniebandl’s drawing. The colour is not known.","Ort und Breite kennen wir aus einem Plan von 1829, die Vorderseite aus Kniebandls Zeichnung. Die Farbe kennen wir nicht."],j:["Počet a léta stavby uvádí literatura, vzhled je podle Kniebandlovy kresby z roku 1729. Barvu neznáme.","The number and the years come from the literature, the look follows Kniebandl’s drawing of 1729. The colour is not known.","Zahl und Baujahre nennt die Literatur, das Aussehen folgt Kniebandls Zeichnung von 1729. Die Farbe kennen wir nicht."],x:["Rozměry jsou podle fotografií z 60. let 19. století. Jak přesně to vypadalo v letech 1662 až 1729, nevíme. Barvu neznáme.","The dimensions follow photographs of the 1860s. Exactly what it looked like from 1662 to 1729 is not known. Nor is the colour.","Die Maße folgen Fotografien der 1860er Jahre. Wie es von 1662 bis 1729 genau aussah, wissen wir nicht. Die Farbe kennen wir nicht."],s:["Mapu i kruhy požadovala smlouva z roku 1573. Obrysy mapy jsou návrh Davida Knespla z roku 2019.","The contract of 1573 asked for both the map and the circles. The outlines of the map are a design by David Knespl of 2019.","Karte und Kreise verlangte der Vertrag von 1573. Die Umrisse der Karte sind ein Entwurf von David Knespl aus dem Jahr 2019."],l:["Že tu byla mapa, víme z popisu ze 17. století. Obrysy jsou návrh Davida Knespla z roku 2019.","The description of the 17th century says that there was a map. Its outlines are a design by David Knespl of 2019.","Dass hier eine Karte war, sagt die Beschreibung des 17. Jahrhunderts. Die Umrisse sind ein Entwurf von David Knespl aus dem Jahr 2019."],i:["Dochovaný kus v muzeu. Kde na orloji byl, nevíme, místo je domněnka.","A surviving piece in the museum. Where on the clock it was is not known; its place is conjecture.","Ein erhaltenes Stück im Museum. Wo es an der Uhr saß, wissen wir nicht, der Platz ist eine Vermutung."]},Dl=new Set(["zadni","radnice","namesti","podlaha","portal","stitu","vez","vezramy","okno","oknoerkeru","strecha","stenabok","klenbasd","stena","vrch","zada","figpatro","cispatro","vrsek","bosaz","kramstrecha"]),__=[[/^sirka_(deska|napis)/,"sirka"],[/^sirka_(rucka|srpek|naboj)/,"r_sirka"],[/^stroj_sirka_(uhlove|tahlo|hridel_cevkoveho)/,"tahlo"],[/^stroj_sirka_(kolo|pastorek|hridel_(odberu|mezi|rucky))/,"kola_sirka"],[/^sd_bok_v/,"stenabok"],[/^sd_klenba/,"klenbasd"],[/^sd_rad_poprsen/,"vez"],[/^sd_rad_vikyr/,"vikyr"],[/^sd_rad_komin/,"komin"],[/^sd_rad_sklo[._]018$/,"oknoerkeru"],...Pl,[/^r29_arkyr/,"erker"],[/^r29_kramy_strecha/,"kramstrecha"],[/^r29_kram/,"kram"],[/^r29_okenko/,"okenkorad"],[/^r29_okno/,"okno"],[/^r29_pas/,"pas"],[/^r29_bosaz/,"bosaz"],[/^r29_stit/,"stitu"],[/^r29_vikyr/,"vikyr"],[/^r29_komin/,"komin"],[/^r29_vez_(cifernik|cislice)_0/,"veznihodiny"],[/^r29_vez_(cifernik|cislice)/,"vezbok"],[/^r29_vez/,"vezramy"],[/^r29_zed/,"radnice"],[/^(k29_)?mriz/,"mriz"],[/^k29_mesic/,"mesic"],[/^k29_hvezdy/,"hvezdy"],[/^krajina_kopce/,"kopce"],[/^deska_s_mapou/,"mapa"],[/^prsten_/,"prsten"],[/^rete_(kostra|zaplata|pasek|podlozky|nyty_zezadu)/,"kostra"],[/^rete/,"rete"],[/^rucka_slunecni|^slunce_/,"r_slunce"],[/^mesic_koule/,"mkoule"],[/^rucka_mesicni_(kolo|hridel|pouzdro|deska|kryt_kola)/,"prevod"],[/^rucka_mesicni/,"r_mesic"],[/^naboj_rucek/,"naboj"],[/^ciselnik_ctvrti/,"ctvrti"],[/^ciselnik_hodiny/,"hodiny"],[/^ciselnik_goticke/,"goticke"],[/^ciselnik_planety/,"planety"],[/^okenko/,"okenko"],[/^rucka_ctvrti|^rucka_CH945/,"r_ctvrti"],[/^rucka_hodin|^rucka_CH946/,"r_hodin"],[/^rucka_gotickeho/,"r_goticke"],[/^kalendar_(deska|ruzice)/,"kalendar"],[/^kalendar_obruba/,"kalram"],[/^andel_/,"andel"],[/^telo_noha/,"noha"],[/^telo_konzola/,"konzola"],[/^telo_pole_kalendare/,"polekal"],[/^zvonkohra_figura/,"figzvon"],[/^telo_zvonkohra|^telo_police|^police_/,"police"],[/^zvonek_/,"zvonek"],[/^portret|^telo_podobizna/,"portret"],[/^krajina/,"krajina"],[/^letopocet|^medailon/,"letopocet"],[/^pocitajici_muz/,"pocitajici"],[/^zvonik/,"zvonik"],[/^zvon_/,"zvon"],[/^trubac/,"trubac"],[/^muz_s_provazem|^provaz/,"provaz"],[/^sv_jiri/,"jiri"],[/^stojici_figura/,"stojici"],[/^marie/,"marie"],[/^kral_/,"kralove"],[/^baldachyn_stredni/,"baldstred"],[/^telo_vzpera/,"vzpera"],[/^baldachyn/,"baldachyn"],[/^kytka/,"kytka"],[/^pyramida/,"pyramida"],[/^striska/,"striska"],[/^arkyr|^telo_(galerie|nahore)/,"arkyr"],[/^dvirka/,"dvirka"],[/^vyklenek_/,"vyklenky"],[/^stitek/,"stitek"],[/^balustrada|^telo_balustrada/,"balustrada"],[/^listovi/,"listovi"],[/^pole_/,"pole"],[/^telo_(ram_rimsa|rimsa|vrch_rimsa)/,"rimsa"],[/^ram_|^telo_(ram|patro_sloupek|vypln)/,"ram"],[/^telo_vrch/,"vrch"],[/^telo_patro/,"stena"],[/^telo_kraj_/,"kraj"],[/^hmota_kraj_/,"kraj75"],[/^malba_orel/,"orel"],[/^malba_klenba/,"klenba"],[/^malba_luneta/,"luneta"],[/^malba_stena/,"umeni"],[/^malba_malir/,"malir"],[/^malba_muz_s_tab/,"tabulka"],[/^malba_pilir/,"pilire"],[/^malba_musle/,"musle"],[/^zadni_stena/,"zadni"],[/^hmota_deska_rucky_CH945|^hmota_naboj_CH945/,"deska945"],[/^hmota_deska_rucky_CH946|^hmota_naboj_CH946/,"deska946"],[/^hmota_spodni_deska/,"spodni"],[/^hmota_zada/,"zada"],[/^hmota_(noha|konzola|pole_kalendare)/,"podnoz"],[/^hmota_(ram|pole)/,"cispatro"],[/^hmota_(strecha|kupole|oblouk|vrch|vzpera|balustrada|rimsa)/,"vrsek"],[/^hmota_(patro|galerie|nahore|police|zvonkohra|podobizna|vypln)/,"figpatro"],[/^namesti/,"namesti"]],ln={sirka:["",["Číselník šířky Měsíce – spekulace","Spekulace: číselník se nedochoval a žádný pramen ho nezmiňuje. Převod navrhl David Knespl (2019), místo určil roku 2027. Předpokládá číselník malovaný na dřevěné desce se stupnicí po celých stupních, barvy a nápisy jsou náš návrh. Nahoře je severní šířka (LATI: SEPTENTRIO:), dole jižní (LATI: MERIDIO:), obě slova jsou ze sítě. ECLIPTICA značí nulu. Stupnice jde od 0 do 5, u ekliptiky je hustší, protože se tam šířka mění rychleji."],["Dial of the Moon’s latitude – speculation","Speculation: the dial does not survive and no source mentions it. David Knespl designed the train (2019) and chose the place in 2027. He assumes a dial painted on a wooden board with a scale in whole degrees; the colours and lettering are our design. Northern latitude (LATI: SEPTENTRIO:) is above, southern (LATI: MERIDIO:) below; both words come from the rete. ECLIPTICA marks zero. The scale runs from 0 to 5; its degrees lie closer together near the ecliptic, where the latitude changes faster."],["Zifferblatt der Mondbreite – Spekulation","Spekulation: Das Zifferblatt ist nicht erhalten, und keine Quelle erwähnt es. Das Getriebe entwarf David Knespl (2019), den Platz bestimmte er 2027. Er nimmt ein auf eine Holztafel gemaltes Zifferblatt mit einer Skala in ganzen Graden an; Farben und Inschriften sind unser Entwurf. Oben steht die nördliche Breite (LATI: SEPTENTRIO:), unten die südliche (LATI: MERIDIO:), beide Wörter stammen von der Rete. ECLIPTICA bezeichnet die Null. Die Skala reicht von 0 bis 5; an der Ekliptik liegen die Grade dichter, weil sich die Breite dort schneller ändert."]],r_sirka:["",["Ručka šířky Měsíce – spekulace","Spekulace: ručka se nedochovala a žádný pramen ji nezmiňuje. Převod navrhl David Knespl (2019), místo určil roku 2027. Otočila by se jednou za 27,2 dne, od uzlu zpět k témuž uzlu. Další ručku pro uzly proto nepotřebuje. Hrot ukazuje šířku, zlacený srpek je protiváha."],["Hand of the Moon’s latitude – speculation","Speculation: the hand does not survive and no source mentions it. David Knespl proposed the train (2019) and chose the place in 2027. It would turn once in 27.2 days, from a node back to the same node, so no further hand for the nodes is needed. The tip shows the latitude, the gilded crescent is the counterweight."],["Zeiger der Mondbreite – Spekulation","Spekulation: Der Zeiger ist nicht erhalten, und keine Quelle erwähnt ihn. Die Übersetzung schlug David Knespl vor (2019), den Platz bestimmte er 2027. Er würde sich einmal in 27,2 Tagen drehen, von einem Knoten zurück zum selben Knoten. Ein weiterer Zeiger für die Knoten ist daher nicht nötig. Die Spitze zeigt die Breite, die vergoldete Mondsichel ist das Gegengewicht."]],tahlo:["",["Táhlo k ukazateli šířky – spekulace","Spekulace: táhlo ani jeho kola se nedochovaly a žádný pramen je nezmiňuje. Navrhl je David Knespl (2019). Dva páry stejných kol do pravého úhlu by přenesly pohyb od cévkového kola doprava. Vzorem je úhlový převod z muzea, o kterém nevíme, kam patřil."],["Shaft to the latitude indicator – speculation","Speculation: neither the shaft nor its wheels survive and no source mentions them. They were proposed by David Knespl (2019). Two pairs of equal wheels at a right angle would carry the motion from the lantern wheel to the right. The pattern is a right-angle drive in the museum; where that one belonged is not known."],["Welle zur Breitenanzeige – Spekulation","Spekulation: Weder die Welle noch ihre Räder sind erhalten, und keine Quelle erwähnt sie. David Knespl schlug sie vor (2019). Zwei Paare gleicher Räder im rechten Winkel würden die Bewegung vom Hohltrieb nach rechts übertragen. Vorbild ist ein Winkelgetriebe im Museum, dessen Herkunft wir nicht kennen."]],kola_sirka:["",["Kola ukazatele šířky – spekulace","Spekulace: kola se nedochovala a žádný pramen je nezmiňuje. Převod navrhl David Knespl (2019). Pastorek s 5 cévkami by poháněl kolo se 114 zuby, pastorek s 31 cévkami kolo se 74 zuby a ručkou. Velikost a uložení kol jsme zvolili."],["Wheels of the latitude indicator – speculation","Speculation: the wheels do not survive and no source mentions them. David Knespl proposed the train (2019). A pinion of 5 pins would drive a wheel of 114 teeth, a pinion of 31 pins a wheel of 74 teeth with the hand. The size and the mounting of the wheels are our choice."],["Räder der Breitenanzeige – Spekulation","Spekulation: Die Räder sind nicht erhalten, und keine Quelle erwähnt sie. Die Übersetzung schlug David Knespl vor (2019). Ein Trieb mit 5 Stäben würde ein Rad mit 114 Zähnen antreiben, ein Trieb mit 31 Stäben das Rad mit 74 Zähnen und dem Zeiger. Größe und Lagerung der Räder haben wir gewählt."]],prsten1662:["o",["Kruh 24 hodin","Konec sluneční ručky na něm ukazuje hodinu. Dvakrát dvanáct číslic mají kresby i Kniebandlův pohled z roku 1732, dvanáctka nahoře je poledne."],["Circle of 24 hours","The end of the Sun hand shows the hour on it. The twice twelve numerals are on the drawings and on Kniebandl’s view of 1732; the twelve at the top is noon."],["Kreis der 24 Stunden","Das Ende des Sonnenzeigers zeigt darauf die Stunde. Zweimal zwölf Ziffern haben die Zeichnungen und Kniebandls Ansicht von 1732, die Zwölf oben ist Mittag."]],prsten1575:["u",["Kruh kolem astrolábu","Smlouva z roku 1573 o hodinovém kruhu ani o číslicích nemluví, proto je hladký."],["Ring around the astrolabe","The contract of 1573 mentions neither a ring of hours nor numerals, so it is left smooth."],["Ring um das Astrolabium","Der Vertrag von 1573 erwähnt weder einen Stundenring noch Ziffern, daher ist er glatt."]],mapa1662:["l",["Deska s mapou Země","Pevná deska pod sítí hvězd. Zlacené kruhy a čáry platí pro šířku Olomouce, jih je nahoře."],["Plate with a map of the Earth","The fixed plate under the net of stars. The gilt circles and lines are drawn for the latitude of Olomouc; south is at the top."],["Scheibe mit der Erdkarte","Die feste Scheibe unter dem Sternennetz. Die vergoldeten Kreise und Linien gelten für die Breite von Olmütz, Süden ist oben."]],mapa1575:["s",["Deska s mapou Země","Pevná deska pod sítí hvězd. Měla mít mapu „až za obratník Kozoroha“, její skutečný rozsah je ale sporný. Které kruhy na ní byly, smlouva neříká."],["Plate with a map of the Earth","The fixed plate under the net of stars. Its map was to reach beyond the Tropic of Capricorn, but how far it really went is disputed. The contract does not say which circles it had."],["Scheibe mit der Erdkarte","Die feste Scheibe unter dem Sternennetz. Ihre Karte sollte über den Wendekreis des Steinbocks hinausreichen, wie weit sie wirklich ging, ist umstritten. Welche Kreise sie trug, sagt der Vertrag nicht."]],rete:["d",["Rete, síť hvězd","Měděná síť z let 1573–1575 nese zvěrokruh a jasné hvězdy. Za rok se otočí o jednou víckrát než Slunce."],["Rete, the net of stars","The copper net of 1573–1575 carries the zodiac and the bright stars. In a year it makes one turn more than the Sun."],["Rete, das Sternennetz","Das Kupfernetz von 1573–1575 trägt den Tierkreis und helle Sterne. Im Jahr macht es eine Umdrehung mehr als die Sonne."]],kostra:Vn.kostra,r_slunce:["d",["Sluneční ručka","Oběhne za den, ukazuje hodinu a polohu Slunce ve zvěrokruhu. Ručka je z černého železa, zlacené je jen Slunce. Jeho poškozená místa jsou doplněná, hloubka reliéfu je odhad."],["Sun hand","It goes round in a day and shows the hour and the place of the Sun in the zodiac. The hand is of black iron, only the Sun is gilded. Its damaged parts are made good, and the depth of the relief is an estimate."],["Sonnenzeiger","Er läuft an einem Tag um und zeigt die Stunde und den Ort der Sonne im Tierkreis. Der Zeiger ist aus schwarzem Eisen, nur die Sonne ist vergoldet. Ihre beschädigten Stellen sind ergänzt, die Tiefe des Reliefs ist geschätzt."]],r_mesic:["d",["Měsíční ručka","Ukazuje polohu Měsíce. Za 59 dní oběhne sedmapadesátkrát, od novu k novu jí to trvá 29 a půl dne. Je z černého železa, původní povrch ramene neznáme."],["Moon hand","It shows the place of the Moon. In 59 days it goes round 57 times, so it takes 29 and a half days from new Moon to new Moon. It is of black iron; the original surface of the arm is not known."],["Mondzeiger","Er zeigt den Ort des Mondes. In 59 Tagen läuft er 57 Mal um, von Neumond zu Neumond braucht er also 29 und einen halben Tag. Er ist aus schwarzem Eisen, die ursprüngliche Oberfläche des Arms kennen wir nicht."]],mkoule:["d",["Měsíční koule","Ukazuje fázi: o úplňku je vpředu zlacená polovina, o novu černá. Hůř dochovaná polovina tváře je doplněná souměrně. Hloubka reliéfu je odhad, počet hvězd domněnka."],["Moon ball","It shows the phase: at full Moon the gilded half is in front, at new Moon the black one. The less well preserved half of the face is completed by symmetry. The depth of the relief is an estimate, the number of stars conjecture."],["Mondkugel","Sie zeigt die Phase: Bei Vollmond steht die vergoldete Hälfte vorn, bei Neumond die schwarze. Die schlechter erhaltene Hälfte des Gesichts ist symmetrisch ergänzt. Die Tiefe des Reliefs ist geschätzt, die Zahl der Sterne eine Vermutung."]],prevod:Vn.prevod,naboj:Vn.naboj,ctvrti:["o",["Deska čtvrtí","Podle popisu ukazovala čtvrthodiny. Číslice I až IIII jsou domněnka."],["Dial of the quarters","According to the description it showed the quarters of the hour. The numerals I to IIII are conjecture."],["Zifferblatt der Viertel","Nach der Beschreibung zeigte es die Viertelstunden. Die Ziffern I bis IIII sind eine Vermutung."]],hodiny:["o",["Deska hodin","Podle popisu ukazovala římskými číslicemi hodiny do dvanácti. Výšku popis neuvádí, vedle hlavní desky ji kreslí Kniebandl."],["Hour dial","According to the description it showed the hours up to twelve in Roman numerals. The description does not give its height; Kniebandl draws it beside the main dial."],["Stundenzifferblatt","Nach der Beschreibung zeigte es mit römischen Ziffern die Stunden bis zwölf. Die Höhe nennt die Beschreibung nicht, Kniebandl zeichnet es neben dem Hauptzifferblatt."]],goticke:["o",["Deska s gotickými číslicemi","Popis mluví jen o „starých gotických číslicích“. K čemu sloužila, neříká. Dvanáct číslic a jejich nestejné rozestupy jsou domněnka."],["Dial with Gothic numerals","The description speaks only of “old Gothic numerals” and does not say what the dial was for. The twelve numerals and their uneven spacing are conjecture."],["Zifferblatt mit gotischen Ziffern","Die Beschreibung spricht nur von „alten gotischen Ziffern“ und sagt nicht, wozu es diente. Die zwölf Ziffern und ihre ungleichen Abstände sind eine Vermutung."]],planety:["o",["Půlkruh se znameními a planetami","Znamení a planety na půlkruhu uvádí popis, jejich pořadí je domněnka. Kniebandl tu kreslí jen oblouky. Jak se na něm četlo, nevíme, proto stojí."],["Half circle with signs and planets","The description names the signs and planets on the half circle; their order is conjecture. Kniebandl draws only arcs here. How it was read is not known, so it stands still."],["Halbkreis mit Zeichen und Planeten","Zeichen und Planeten auf dem Halbkreis nennt die Beschreibung, ihre Reihenfolge ist eine Vermutung. Kniebandl zeichnet hier nur Bögen. Wie man ihn las, wissen wir nicht, daher steht er still."]],okenko:["p",["Políčko míjejícího času","Podle popisu tu byl ve zlaceném políčku namalovaný míjející čas. Postavu v modelu zastupuje obrys."],["Field of passing time","According to the description, passing time was painted here in a small gilt field. In the model an outline stands for the figure."],["Feld der vergehenden Zeit","Nach der Beschreibung war hier in einem vergoldeten Feldchen die vergehende Zeit gemalt. Im Modell steht ein Umriss für die Gestalt."]],r_ctvrti1662:["d",["Ručka na desce čtvrtí","V modelu oběhne za hodinu. Že patřila právě sem, je domněnka, dochovala se samostatně."],["Hand on the dial of the quarters","In the model it goes round in an hour. That it belonged here is conjecture; it survives on its own."],["Zeiger auf dem Zifferblatt der Viertel","Im Modell läuft er in einer Stunde um. Dass er hierher gehörte, ist eine Vermutung, er ist einzeln erhalten."]],r_hodin1662:["d",["Ručka na desce hodin","V modelu oběhne za dvanáct hodin. Že patřila právě sem, je domněnka, dochovala se samostatně."],["Hand on the hour dial","In the model it goes round in twelve hours. That it belonged here is conjecture; it survives on its own."],["Zeiger auf dem Stundenzifferblatt","Im Modell läuft er in zwölf Stunden um. Dass er hierher gehörte, ist eine Vermutung, er ist einzeln erhalten."]],r_ctvrti1575:["i",["Ručka ze 16. století","Na jaké desce byla a co ukazovala, nevíme, proto v modelu stojí."],["A hand of the 16th century","Which dial it was on and what it showed is not known, so it stands still in the model."],["Ein Zeiger des 16. Jahrhunderts","Auf welchem Zifferblatt er saß und was er zeigte, wissen wir nicht, daher steht er im Modell still."]],r_goticke:["h",["Ručka gotické desky","Tvar je podle dochované ručky v muzeu. Že patřila sem, je domněnka, proto stojí."],["Hand of the Gothic dial","The shape follows a surviving hand in the museum. That it belonged here is conjecture, so it stands still."],["Zeiger des gotischen Zifferblatts","Die Form folgt einem erhaltenen Zeiger im Museum. Dass er hierher gehörte, ist eine Vermutung, daher steht er still."]],kalendar:["p",["Kalendář","Popis uvádí dokola dvanáct měsíců a číslicemi týdny, dny, hodiny, čtvrti a minuty. Rozdělení do pruhů je domněnka. V modelu se deska otočí jednou za rok."],["Calendar","The description names the twelve months in a circle and, in numerals, the weeks, days, hours, quarters and minutes. Their arrangement in rings is conjecture. In the model the plate turns once a year."],["Kalender","Die Beschreibung nennt im Kreis die zwölf Monate und in Ziffern Wochen, Tage, Stunden, Viertel und Minuten. Die Einteilung in Ringe ist eine Vermutung. Im Modell dreht sich die Tafel einmal im Jahr."]],kalram:["h",["Obruba kalendáře","Pevný zlacený kruh kolem otočné desky."],["Rim of the calendar","The fixed gilt ring around the turning plate."],["Einfassung des Kalenders","Der feste vergoldete Reif um die drehbare Tafel."]],andel:["p",["Anděl s ukazovátkem","Řezaný anděl stál vedle kalendáře a ukazoval na něj. Na které straně, popis neříká. Schválně nemá tvář ani podrobnosti."],["Angel with a pointer","A carved angel stood beside the calendar and pointed to it. The description does not say on which side. It is left without a face or details on purpose."],["Engel mit dem Zeigestab","Ein geschnitzter Engel stand neben dem Kalender und wies darauf. Auf welcher Seite, sagt die Beschreibung nicht. Er ist absichtlich ohne Gesicht und Einzelheiten."]],noha:["v",["Noha orloje","Na kresbách ji zakrývá mříž nebo na nich chybí, model ji má podle fotografie z roku 1863."],["Foot of the clock","On the drawings the railing hides it or it is missing; the model takes it from a photograph of 1863."],["Fuß der Uhr","Auf den Zeichnungen verdeckt ihn das Gitter oder er fehlt, das Modell übernimmt ihn von einer Fotografie aus dem Jahr 1863."]],konzola:["v",["Volutová konzola","Nese postranní pole. Zřetelnější je na Kniebandlově pohledu z roku 1732."],["Scrolled console","It carries the side field. It is clearer on Kniebandl’s view of 1732."],["Volutenkonsole","Sie trägt das Seitenfeld. Deutlicher ist sie auf Kniebandls Ansicht von 1732."]],polekal:["v",["Pole kalendáře","Stěna za kalendářem mezi oběma konzolami."],["Field of the calendar","The panel behind the calendar between the two consoles."],["Kalenderfeld","Die Wand hinter dem Kalender zwischen den beiden Konsolen."]],mriz1575:["w",["Mříž před výklenkem","Jestli tu v té době nějaká stála, nevíme."],["Railing in front of the niche","Whether one stood here at that time is not known."],["Gitter vor der Nische","Ob damals hier eines stand, wissen wir nicht."]],mriz:["b",["Mříž před výklenkem","Výška asi 2,15 metru a zhruba čtyřicet tyčí jsou odečtené z kresby. Popis ze 17. století o ní nemluví."],["Railing in front of the niche","The height of about 2.15 metres and the forty or so bars are read off the drawing. The description of the 17th century does not mention it."],["Gitter vor der Nische","Die Höhe von etwa 2,15 Metern und die rund vierzig Stäbe sind aus der Zeichnung abgelesen. Die Beschreibung des 17. Jahrhunderts erwähnt es nicht."]],figzvon:["p",["Figura zvonkohry","Popis uvádí dvanáct figur se zvonkohrou, stejný počet ve třech řadách kreslí Kniebandl. Kdo byly, nevíme, proto jsou schválně bez podoby."],["Figure of the carillon","The description gives twelve figures with a carillon, and Kniebandl draws the same number in three rows. Who they were is not known, so they are left without features on purpose."],["Figur des Glockenspiels","Die Beschreibung nennt zwölf Figuren mit Glockenspiel, dieselbe Zahl zeichnet Kniebandl in drei Reihen. Wer sie waren, wissen wir nicht, daher sind sie absichtlich ohne Gesichtszüge."]],police:["v",["Police zvonkohry","Na třech policích stojí dvanáct figur."],["Shelves of the carillon","Twelve figures stand on three shelves."],["Borde des Glockenspiels","Auf drei Borden stehen zwölf Figuren."]],zvonek:["p",["Zvonek s kladívkem","Patří k figuře zvonkohry. V modelu stojí, jak se figury hýbaly, nevíme."],["Bell with its hammer","It belongs to a figure of the carillon. It stands still in the model, because how the figures moved is not known."],["Glöckchen mit Hammer","Es gehört zu einer Figur des Glockenspiels. Im Modell steht es still, weil wir nicht wissen, wie sich die Figuren bewegten."]],portret:["m",["Podobizna Leopolda I.","Popis ho nazývá císařem, zvolen byl roku 1658."],["Portrait of Leopold I","The description calls him emperor; he was elected in 1658."],["Bildnis Leopolds I.","Die Beschreibung nennt ihn Kaiser, gewählt wurde er 1658."]],krajina:["m",["Malovaná krajina","Podle popisu byla nahoře pod prostředním baldachýnem. Tady je její nebe a rám."],["Painted landscape","According to the description it was at the top under the middle canopy. This is its sky and frame."],["Gemalte Landschaft","Nach der Beschreibung war sie oben unter dem mittleren Baldachin. Hier sind ihr Himmel und ihr Rahmen."]],kopce:["h",["Kopce malované krajiny","Krajinu uvádí popis, dva hrby na tomto místě kreslí Kniebandl. Že šlo o totéž, je domněnka."],["Hills of the painted landscape","The description mentions a landscape, and Kniebandl draws two humps in this place. That they were one and the same is conjecture."],["Hügel der gemalten Landschaft","Eine Landschaft nennt die Beschreibung, zwei Höcker an dieser Stelle zeichnet Kniebandl. Dass es dasselbe war, ist eine Vermutung."]],mesic:["f",["Kotouč Měsíce","Vychází za kopcem. Čteme ho jako ukazatel fází. Jak se pohyboval, kresba neukazuje, proto stojí."],["Disc of the Moon","It rises behind the hill. We read it as a phase indicator. The drawing does not show how it moved, so it stands still."],["Mondscheibe","Sie geht hinter dem Hügel auf. Wir lesen sie als Phasenanzeige. Wie sie sich bewegte, zeigt die Zeichnung nicht, daher steht sie still."]],hvezdy:["b",["Hvězdy kolem Měsíce","Kniebandl jich kreslí deset."],["Stars around the Moon","Kniebandl draws ten of them."],["Sterne um den Mond","Kniebandl zeichnet zehn."]],letopocet:["c",["Letopočet 16–61","Rok opravy ve dvou medailonech."],["The year 16–61","The year of the repair in two medallions."],["Die Jahreszahl 16–61","Das Jahr der Reparatur in zwei Medaillons."]],pocitajici:["g",["Počítající muž","V jedné ruce měl kuličky a pohyboval ústy, jako by počítal. V modelu stojí."],["The counting man","He held balls in one hand and moved his mouth as if counting. In the model he stands still."],["Der zählende Mann","Er hielt Kugeln in einer Hand und bewegte den Mund, als zählte er. Im Modell steht er still."]],zvonik1662:["k",["Zvoník","Podle popisu hýbal zvony. Že je to právě dochovaný lancknecht, je domněnka."],["The bell-ringer","According to the description he moved the bells. That he is the surviving landsknecht is conjecture."],["Der Glöckner","Nach der Beschreibung bewegte er die Glocken. Dass er der erhaltene Landsknecht ist, ist eine Vermutung."]],zvonik1575:["k",["Zvoník","Řezaný lancknecht ze třetí čtvrtiny 16. století. Kde na orloji stál, nevíme, místo je domněnka."],["The bell-ringer","A carved landsknecht of the third quarter of the 16th century. Where on the clock he stood is not known; his place is conjecture."],["Der Glöckner","Ein geschnitzter Landsknecht aus dem dritten Viertel des 16. Jahrhunderts. Wo er an der Uhr stand, wissen wir nicht, der Platz ist eine Vermutung."]],zvon:["r",["Zvon mezi dvěma muži","Popis mluví o zvonech, kterými figura hýbala."],["Bell between the two men","The description speaks of bells moved by the figure."],["Glocke zwischen den zwei Männern","Die Beschreibung spricht von Glocken, die die Figur bewegte."]],trubac:["g",["Trubač","Představoval vytrubování hodin. V modelu stojí."],["Trumpeter","He stood for the blowing of the hours. In the model he stands still."],["Trompeter","Er stellte das Ausblasen der Stunden dar. Im Modell steht er still."]],provaz:["g",["Muž s provazem","Podle popisu zvonil provazem. V modelu stojí."],["Man with a cord","According to the description he rang by a cord. In the model he stands still."],["Mann mit der Schnur","Nach der Beschreibung läutete er mit einer Schnur. Im Modell steht er still."]],jiri:["g",["Svatý Jiří s drakem","Popis tu jmenuje svatého Jiří a „takzvanou saň čili draka“."],["Saint George and the dragon","The description names Saint George here and “the so-called lindworm or dragon”."],["Heiliger Georg mit dem Drachen","Die Beschreibung nennt hier den heiligen Georg und den „sogenannten Lindwurm oder Drachen“."]],stojici:["g",["Stojící figura","Koho představovala, popis neříká. Svatý Václav v modelu je domněnka podle pozdějšího orloje."],["Standing figure","The description does not say whom it represented. Saint Wenceslas in the model is conjecture after the later clock."],["Stehende Figur","Wen sie darstellte, sagt die Beschreibung nicht. Der heilige Wenzel im Modell ist eine Vermutung nach der späteren Uhr."]],marie:["g",["Marie s dítětem","Popis mluví o ženě, ke které vycházejí tři mudrci. Že je to Marie, z toho plyne."],["Mary with the Child","The description speaks of a woman to whom the three Wise Men come out. That she is Mary follows from this."],["Maria mit dem Kind","Die Beschreibung spricht von einer Frau, zu der die drei Weisen herauskommen. Dass es Maria ist, folgt daraus."]],kralove:["g",["Tři králové","Vycházeli k Marii. Jak je stroj poháněl, nevíme, proto v modelu stojí."],["The Three Kings","They came out to Mary. How the clock drove them is not known, so they stand still in the model."],["Die Heiligen Drei Könige","Sie kamen zu Maria heraus. Wie die Uhr sie antrieb, wissen wir nicht, daher stehen sie im Modell still."]],baldstred:["r",["Prostřední baldachýn","Prostřední ze tří „baldachýnů čili kupolí“, pod ním je krajina a podobizna císaře."],["The middle canopy","The middle one of the three “canopies or domes”; under it are the landscape and the portrait of the emperor."],["Der mittlere Baldachin","Der mittlere der drei „Baldachine oder Kuppeln“, darunter Landschaft und Kaiserbildnis."]],baldachyn:["r",["Postranní baldachýn","Pod oběma postranními stály po dvou figury, které odměřovaly a ohlašovaly čas."],["Side canopy","Under each of the two stood a pair of figures that told and announced the time."],["Seitlicher Baldachin","Unter jedem der beiden stand ein Paar Figuren, das die Zeit zählte und verkündete."]],vzpera:["v",["Podpěra baldachýnu","Drží baldachýn nad horní galerií."],["Support of the canopy","It holds the canopy above the upper gallery."],["Stütze des Baldachins","Sie hält den Baldachin über der oberen Galerie."]],kytka:["r",["Zlacený chochol","Řezané chocholy z listů stály na baldachýnech i na čtyřech pyramidách."],["Gilt tuft of leaves","Carved tufts of leaves stood on the canopies and on the four pyramids."],["Vergoldeter Blätterschopf","Geschnitzte Blätterschöpfe standen auf den Baldachinen und auf den vier Pyramiden."]],pyramida:["r",["Pyramida","Jedna ze čtyř mezi baldachýny."],["Pyramid","One of the four between the canopies."],["Pyramide","Eine der vier zwischen den Baldachinen."]],striska:["c",["Nižší stříška","Kryje prostřední galerii i niku pod ní. Že je to druhá, nižší kupole z popisu, je domněnka."],["Lower roof","It covers the middle gallery and the niche below it. That it is the second, lower cupola of the description is conjecture."],["Niedrigeres Dach","Es deckt die mittlere Galerie und die Nische darunter. Dass es die zweite, niedrigere Kuppel der Beschreibung ist, ist eine Vermutung."]],arkyr:["v",["Galerie s figurami","Popis mluví o podstavcích se zlacenými ozdobami, tři patra nad sebou kreslí Kniebandl. Krajka je podle kreseb s letopočtem 1661."],["Gallery with the figures","The description speaks of pedestals with gilt ornament, and Kniebandl draws three tiers one above the other. The edging follows the drawings dated 1661."],["Galerie mit den Figuren","Die Beschreibung spricht von Postamenten mit vergoldeten Zieraten, drei Reihen übereinander zeichnet Kniebandl. Der Saum folgt den Zeichnungen mit der Jahreszahl 1661."]],dvirka:["c",["Dvířka","Pravými mohli vycházet králové. V modelu se neotvírají."],["Small door","The kings may have come out through those on the right. They do not open in the model."],["Türchen","Durch die rechten könnten die Könige herausgekommen sein. Im Modell öffnen sie sich nicht."]],vyklenky:["c",["Výklenek za figurami","Oblouk za stojící figurou a za Marií."],["Recess behind the figures","The arch behind the standing figure and behind Mary."],["Nische hinter den Figuren","Der Bogen hinter der stehenden Figur und hinter Maria."]],stitek:["c",["Štítek nad zvonkohrou","Nízký trojúhelník mezi zvonkohrou a podobiznou."],["Small gable over the carillon","A low triangle between the carillon and the portrait."],["Kleiner Giebel über dem Glockenspiel","Ein niedriges Dreieck zwischen Glockenspiel und Bildnis."]],balustrada:["c",["Balustráda","Na kresbách za ní stojí diváci, v modelu chybějí."],["Balustrade","On the drawings spectators stand behind it; the model leaves them out."],["Balustrade","Auf den Zeichnungen stehen dahinter Zuschauer, im Modell fehlen sie."]],listovi:["p",["Zlacené a stříbřené listoví","Řezané ozdoby v rozích polí. Tvar listů je domněnka."],["Gilt and silvered foliage","Carved ornament in the corners of the fields. The shape of the leaves is conjecture."],["Vergoldetes und versilbertes Laubwerk","Geschnitzter Schmuck in den Ecken der Felder. Die Form der Blätter ist eine Vermutung."]],pole:["h",["Pole kolem desek","Barva i malovaný ornament jsou domněnka."],["Field around the dials","The colour and the painted ornament are conjecture."],["Feld um die Zifferblätter","Farbe und gemaltes Ornament sind eine Vermutung."]],ram:["v",["Dřevěný rám","Dělí líc na střední pole a dvě postranní."],["Timber frame","It divides the front into a middle field and two side ones."],["Holzrahmen","Er teilt die Schauseite in ein Mittelfeld und zwei Seitenfelder."]],rimsa:["v",["Římsa","Odděluje patra dřevěné stěny."],["Cornice","It separates the storeys of the wooden front."],["Gesims","Es trennt die Geschosse der Schauwand."]],stena:["v",["Stěna figurálních pater","Jsou v ní niky figur. Kniebandl má figuru v každém otvoru, model jen ty, které uvádí popis."],["Wall of the figure tiers","It holds the niches of the figures. Kniebandl puts a figure in every opening, the model only those named in the description."],["Wand der Figurenreihen","In ihr sitzen die Nischen der Figuren. Kniebandl setzt in jede Öffnung eine Figur, das Modell nur die, die die Beschreibung nennt."]],kraj:["h",["Krajní sloupek a pilířek","Na fotografii z roku 1863 sahá dřevo až ke zdi. Že kraje orloje vypadaly stejně už v této době, je naše domněnka. Barvy neznáme."],["Edge column and pilaster","On a photograph of 1863 the woodwork reaches the wall. That the edges of the clock already looked the same at this time is our conjecture. The colours are unknown."],["Randsäule und Pfeiler","Auf einer Fotografie von 1863 reicht das Holzwerk bis an die Mauer. Dass die Ränder der Uhr schon in dieser Zeit so aussahen, ist unsere Vermutung. Die Farben kennen wir nicht."]],vrch:["v",["Stěna za baldachýny","Uzavírá líc nahoře pod klenbou. Pole po stranách zůstala prázdná, prameny o nich mlčí."],["Wall behind the canopies","It closes the front at the top under the vault. The fields at the sides are left empty; the sources say nothing of them."],["Wand hinter den Baldachinen","Sie schließt die Schauseite oben unter dem Gewölbe. Die seitlichen Felder bleiben leer, die Quellen schweigen darüber."]],orel:["p",["Dvojitý černý orel","Byl namalovaný zvenku nad klenbou. Velikost je domněnka."],["Black double eagle","It was painted outside above the vault. Its size is conjecture."],["Schwarzer Doppeladler","Er war außen über dem Gewölbe gemalt. Die Größe ist eine Vermutung."]],klenba:["m",["Malba v klenbě","Uprostřed štít s bílo-červenou orlicí, po stranách dva andělé se štíty s římskými hlavami, níže po jednom filozofovi."],["Painting in the vault","In the middle a shield with a white and red eagle, at the sides two angels holding shields with Roman heads, lower down a philosopher on each side."],["Malerei im Gewölbe","In der Mitte ein Schild mit weiß-rotem Adler, seitlich zwei Engel mit Schilden und römischen Köpfen, tiefer auf jeder Seite ein Philosoph."]],luneta:["m",["Ptolemaios a Cicero","Podle popisu se na zadní zdi zabývali matematikou."],["Ptolemy and Cicero","According to the description they were busy with mathematics on the back wall."],["Ptolemäus und Cicero","Nach der Beschreibung beschäftigten sie sich an der Rückwand mit der Mathematik."]],umeni:["m",["Svobodná umění","Na každé straně byla čtyři pole, dohromady sedm svobodných umění."],["The liberal arts","There were four fields on each side with the seven liberal arts in all."],["Die freien Künste","Auf jeder Seite waren vier Felder, zusammen die sieben freien Künste."]],malir:["m",["Malovaný malíř","Podle popisu byl dole na zdi."],["A painted painter","According to the description he was low on the wall."],["Ein gemalter Maler","Nach der Beschreibung war er unten an der Wand."]],tabulka:["m",["Muž s tabulkou","Namalovaný byl naproti malíři a držel tabulku plnou písma."],["Man with a tablet","He was painted opposite the painter and held a tablet full of writing."],["Mann mit der Tafel","Er war gegenüber dem Maler gemalt und hielt eine Tafel voll Schrift."]],pilire:["m",["Malovaná pole na vnější zdi","Po obou stranách výklenku byla čtyři pole. Co na nich bylo, popis neříká."],["Painted fields on the outer wall","There were four fields on either side of the niche. The description does not say what they showed."],["Gemalte Felder an der Außenmauer","Beiderseits der Nische waren vier Felder. Was sie zeigten, sagt die Beschreibung nicht."]],musle:["m",["Malovaná mušle s figurou","Nad poli byly dvě půlkruhové niky se stojícími figurami. Koho představovaly, popis neříká."],["Painted shell with a figure","Above the fields were two half-round niches with standing figures. The description does not say whom they represented."],["Gemalte Muschel mit Figur","Über den Feldern waren zwei halbrunde Nischen mit stehenden Figuren. Wen sie darstellten, sagt die Beschreibung nicht."]],deska945:["u",["Hladká deska pod ručkou","Dochovaná ručka musela mít svou desku. Místo, velikost i číslice neznáme."],["Smooth plate under the hand","The surviving hand must have had a dial. Its place, size and numerals are not known."],["Glatte Scheibe unter dem Zeiger","Der erhaltene Zeiger muss ein Zifferblatt gehabt haben. Platz, Größe und Ziffern kennen wir nicht."]],spodni:["u",["Spodní deska","Smlouva z roku 1573 mluví o obnově staré nejspodnější desky. Co na ní bylo, neříká, jeden z badatelů v ní vidí kalendář."],["The lowest plate","The contract of 1573 speaks of renewing the old lowest plate. It does not say what was on it; one scholar takes it for a calendar."],["Die unterste Scheibe","Der Vertrag von 1573 spricht von der Erneuerung der alten untersten Scheibe. Was sie zeigte, sagt er nicht, ein Forscher hält sie für einen Kalender."]],figpatro:["w",["Patra nad astrolábem","Figury a zvony tu nejspíš byly, kolik a jaké, nevíme."],["Tiers above the astrolabe","There were probably figures and bells here; how many and which is not known."],["Geschosse über dem Astrolabium","Hier gab es wahrscheinlich Figuren und Glocken, wie viele und welche, wissen wir nicht."]],vrsek:["w",["Horní část se stříškami","Jak orloj nahoře končil, nevíme. Ozdoby proto chybějí."],["Upper part with the small roofs","How the clock ended at the top is not known, so the ornament is left out."],["Oberer Teil mit den kleinen Dächern","Wie die Uhr oben endete, wissen wir nicht. Der Schmuck fehlt daher."]],kraj75:["u",["Kraj u zdi","Jak orloj na krajích vypadal, nevíme. Že dřevo sahalo až ke zdi, přejímáme z fotografie z roku 1863, pro rok 1575 je to domněnka."],["Edge by the wall","What the edges of the clock looked like is not known. That the woodwork reached the wall is taken from a photograph of 1863; for 1575 it is conjecture."],["Rand an der Mauer","Wie die Uhr an den Rändern aussah, wissen wir nicht. Dass das Holzwerk bis an die Mauer reichte, übernehmen wir aus einer Fotografie von 1863; für 1575 ist es eine Vermutung."]],podnoz:["w",["Noha, konzoly a dolní pole","Spodek orloje pod astrolábem."],["Foot, consoles and lower field","The lower part of the clock under the astrolabe."],["Fuß, Konsolen und unteres Feld","Der untere Teil der Uhr unter dem Astrolabium."]],cispatro:["w",["Stěna s deskami","Pole kolem astrolábu s dřevěným rámem."],["Wall with the dials","The field around the astrolabe with its timber frame."],["Wand mit den Scheiben","Das Feld um das Astrolabium mit dem Holzrahmen."]],zada:["w",["Hmota za orlojem","Vyplňuje místo mezi lícem a zdí."],["Body behind the clock","It fills the space between the front and the wall."],["Körper hinter der Uhr","Er füllt den Raum zwischen Schauseite und Wand."]],portal1662:["x",["Portál výklenku","Pilíře, oblouk a římsa."],["Portal of the niche","The piers, arch and cornice."],["Portal der Nische","Pfeiler, Bogen und Gesims."]],stitu:["b",["Štít nad orlojem","Uprostřed má pole a nahoře koule. Jeho hmota je podle fotografie z roku 1863."],["Gable over the clock","It has a panel in the middle and balls on top. Its body follows a photograph of 1863."],["Giebel über der Uhr","Er hat in der Mitte ein Feld und oben Kugeln. Sein Körper folgt einer Fotografie von 1863."]],erker:["a",["Arkýř radní síně","Doložený je už k roku 1540, zbořili ho roku 1838. Konzoly pod ním a stříška jsou domněnka."],["Oriel of the council chamber","It is documented as early as 1540 and was pulled down in 1838. The brackets below it and its small roof are conjecture."],["Erker der Ratsstube","Er ist schon für 1540 belegt und wurde 1838 abgetragen. Die Konsolen darunter und das kleine Dach sind Vermutungen."]],kram:["j",["Krám","Jeden ze sedmnácti z let 1718–1724, v roce 1662 tu ještě nestál. Hloubka a rovné čelo řady jsou domněnka."],["Shop","One of the seventeen of 1718–1724; it was not yet here in 1662. The depth and the straight front of the row are conjecture."],["Laden","Einer der siebzehn aus den Jahren 1718–1724, 1662 stand er noch nicht hier. Die Tiefe und die gerade Front der Reihe sind Vermutungen."]],kramstrecha:["j",["Střecha krámů","Její sklon je domněnka."],["Roof of the shops","Its slope is conjecture."],["Dach der Läden","Seine Neigung ist eine Vermutung."]],okno1662:["x",["Okno radnice","Počet os a dvě patra oken souhlasí s Kniebandlovými pohledy."],["Window of the town hall","The number of bays and the two storeys of windows agree with Kniebandl’s views."],["Fenster des Rathauses","Die Zahl der Achsen und die zwei Fenstergeschosse stimmen mit Kniebandls Ansichten überein."]],okenkorad:["b",["Okénko v přízemí","Počet a pořadí souhlasí s kresbou, výška je podle fotografií."],["Small window of the ground floor","The number and order agree with the drawing; the height follows photographs."],["Kleines Fenster im Erdgeschoss","Zahl und Reihenfolge stimmen mit der Zeichnung überein, die Höhe folgt Fotografien."]],pas:["b",["Pás omítky kolem oken","O kolik vystupoval ze zdi, je domněnka."],["Band of plaster around the windows","How far it stood out from the wall is conjecture."],["Putzstreifen um die Fenster","Wie weit er aus der Wand vortrat, ist eine Vermutung."]],bosaz:["b",["Kvádrování přízemí","Vodorovné rýhy v omítce."],["Rustication of the ground floor","Horizontal grooves in the plaster."],["Quaderung des Erdgeschosses","Waagerechte Fugen im Putz."]],vikyr1662:["b",["Vikýř","Kniebandl kreslí čtyři vpravo od věže a jeden vlevo. Tvar je podle fotografie z roku 1863."],["Dormer","Kniebandl draws four to the right of the tower and one to the left. The shape follows a photograph of 1863."],["Gaube","Kniebandl zeichnet rechts vom Turm vier und links eine. Die Form folgt einer Fotografie von 1863."]],komin1662:["b",["Komín","Kniebandl kreslí dva na střeše vpravo od věže. Ostatní jsou podle fotografií z 19. století."],["Chimney","Kniebandl draws two on the roof to the right of the tower. The others follow photographs of the 19th century."],["Schornstein","Kniebandl zeichnet zwei auf dem Dach rechts vom Turm. Die übrigen folgen Fotografien des 19. Jahrhunderts."]],vezramy:["b",["Omítka věže","Rámy, kvádrování a římsy. O kolik vystupovaly ze zdi, je domněnka."],["Plaster of the tower","Frames, rustication and cornices. How far they stood out from the wall is conjecture."],["Putz des Turms","Rahmen, Quaderung und Gesimse. Wie weit sie aus der Wand vortraten, ist eine Vermutung."]],veznihodiny1662:["b",["Věžní hodiny","Ciferník s dvanácti číslicemi, k orloji nepatří."],["Tower clock","A dial with twelve numerals; it does not belong to the astronomical clock."],["Turmuhr","Ein Zifferblatt mit zwölf Ziffern, es gehört nicht zur Kunstuhr."]],vezbok:["h",["Další ciferník věže","Kniebandl kreslí jen přední. Že byl i na této straně, je domněnka."],["Another dial of the tower","Kniebandl draws only the front one. That there was one on this side too is conjecture."],["Weiteres Zifferblatt des Turms","Kniebandl zeichnet nur das vordere. Dass es auch auf dieser Seite eines gab, ist eine Vermutung."]],strecha1662:["x",["Střecha radnice","Tvar souhlasí s Kniebandlovými pohledy, tašky jsou podle fotografií."],["Roof of the town hall","The shape agrees with Kniebandl’s views; the tiles follow photographs."],["Dach des Rathauses","Die Form stimmt mit Kniebandls Ansichten überein, die Ziegel folgen Fotografien."]],radnice1662:["x",["Radnice","Severní průčelí do náměstí."],["Town hall","The north front facing the square."],["Rathaus","Die Nordfront zum Platz."]],zadni:Vn.zadni,zadni1575:["u",...Vn.zadni.slice(1)],podlaha:["t",...Vn.podlaha.slice(1)],stenabok:["t",["Boční stěna výklenku","Výklenek ve zdi radnice pochází nejpozději z poloviny 15. století. Stály v něm všechny podoby orloje."],["Side wall of the niche","The niche in the town hall wall dates from the middle of the 15th century at the latest. Every version of the clock stood in it."],["Seitenwand der Nische","Die Nische in der Rathausmauer stammt spätestens aus der Mitte des 15. Jahrhunderts. In ihr standen alle Fassungen der Uhr."]],klenbasd:["t",["Klenba výklenku","Lomený oblouk nad orlojem."],["Vault of the niche","The pointed arch above the clock."],["Gewölbe der Nische","Der Spitzbogen über der Uhr."]],portal1575:["t",["Portál výklenku","Pilíře, oblouk a římsa. Štít a mladší ozdoby jsou vynechané, římsa a stříška nad obloukem pro tuto dobu doložené nejsou."],["Portal of the niche","The piers, arch and cornice. The gable and the later ornament are left out; the cornice and the small roof above the arch are not documented for this time."],["Portal der Nische","Pfeiler, Bogen und Gesims. Giebel und jüngerer Schmuck fehlen, Gesims und Dächlein über dem Bogen sind für diese Zeit nicht belegt."]],vez1662:["x",["Radniční věž a zvonička","Věž zvýšili v letech 1606–1607."],["Town hall tower and bell turret","The tower was raised in 1606–1607."],["Rathausturm und Glockentürmchen","Der Turm wurde 1606–1607 erhöht."]],vez1575:["t",["Radniční věž a zvonička","V roce 1575 byla věž nižší, zvýšili ji až v letech 1606–1607. Její tehdejší podobu neznáme."],["Town hall tower and bell turret","In 1575 the tower was lower; it was raised only in 1606–1607. What it looked like then is not known."],["Rathausturm und Glockentürmchen","Im Jahr 1575 war der Turm niedriger, erhöht wurde er erst 1606–1607. Wie er damals aussah, wissen wir nicht."]],okno1575:["t",["Okno radnice","Dvě řady oken jsou až mladší."],["Window of the town hall","The two rows of windows are later."],["Fenster des Rathauses","Die zwei Fensterreihen sind jünger."]],strecha1575:["t",["Střecha radnice","Podle fotografií z 19. století."],["Roof of the town hall","After photographs of the 19th century."],["Dach des Rathauses","Nach Fotografien des 19. Jahrhunderts."]],vikyr1575:["t",["Vikýř","Podle fotografií z 19. století."],["Dormer","After photographs of the 19th century."],["Gaube","Nach Fotografien des 19. Jahrhunderts."]],komin1575:["t",["Komín","Podle fotografií z 19. století."],["Chimney","After photographs of the 19th century."],["Schornstein","Nach Fotografien des 19. Jahrhunderts."]],radnice1575:Vn.radnice,namesti:Vn.namesti};ln.deska946=ln.deska945;ln.r_hodin1575=ln.r_ctvrti1575;ln.oknoerkeru=ln.erker;ln.oknoerkeru1575=ln.okno1575;var fa=(e)=>(__.find(([t])=>t.test(e))||[])[1],zl=(e,t)=>ln[e+t]||ln[e];var ri={...Pd,title:["Orloj 16. a 17. století v olomoucké radnici","The clock of the 16th and 17th centuries, Olomouc town hall","Die Uhr des 16. und 17. Jahrhunderts am Olmützer Rathaus"],name1575:["Fabriciův a Pohlův orloj, 1575","The clock of Fabricius and Pohl, 1575","Die Uhr von Fabricius und Pohl, 1575"],name1662:["Orloj po švédské okupaci, 1662–1729","The clock after the Swedish occupation, 1662–1729","Die Uhr nach der Schwedenzeit, 1662–1729"],label1662:["1662–1729","1662–1729","1662–1729"],moves1:["Síť hvězd, ručky Slunce a Měsíce a měsíční koule jdou podle počtu zubů dochovaných kol, ne podle výpočtu oblohy. Zvěrokruh se proto od oblohy odchyluje nejvýš o 4,5° a měsíční ručka o 17°. Aby se nerozešly natrvalo, posune model občas měsíční kolo nebo síť o jeden zub.","The net of stars, the hands of the Sun and the Moon and the Moon ball follow the tooth counts of the surviving wheels, not a computed sky. The zodiac therefore strays from the sky by up to 4.5° and the Moon hand by up to 17°. To keep them from drifting apart for good, the model now and then moves the Moon wheel or the net on by one tooth.","Sternennetz, Sonnen- und Mondzeiger und die Mondkugel folgen den Zähnezahlen der erhaltenen Räder, nicht einem berechneten Himmel. Der Tierkreis weicht daher um höchstens 4,5° vom Himmel ab, der Mondzeiger um 17°. Damit sie nicht auf Dauer auseinanderlaufen, versetzt das Modell das Mondrad oder das Netz gelegentlich um einen Zahn."],moves21575:["Zvoník a dvě malé ručky stojí. Kde na orloji byly a co ručky ukazovaly, nevíme.","The bell-ringer and the two small hands stand still. Where on the clock they were and what the hands showed is not known.","Der Glöckner und die zwei kleinen Zeiger stehen still. Wo sie an der Uhr saßen und was die Zeiger zeigten, wissen wir nicht."],moves21662:["Kalendář se v modelu otočí jednou za rok. Že dvě ručky vlevo ukazovaly právě čtvrti a hodiny, je domněnka. Figury, zvonky, měsíční kotouč nahoře, půlkruh s planetami a ručka gotické desky stojí: popis píše, že se některé figury hýbaly, ale ne jak, a kresba pohyb neukazuje.","In the model the calendar turns once a year. That the two hands on the left showed the quarters and the hours is conjecture. The figures, the bells, the Moon disc at the top, the half circle with the planets and the hand of the Gothic dial stand still: the description says that some of the figures moved, but not how, and the drawing does not show movement.","Der Kalender dreht sich im Modell einmal im Jahr. Dass die zwei Zeiger links Viertel und Stunden zeigten, ist eine Vermutung. Figuren, Glöckchen, die Mondscheibe oben, der Halbkreis mit den Planeten und der Zeiger des gotischen Zifferblatts stehen still: Die Beschreibung sagt, dass sich einige Figuren bewegten, aber nicht wie, und die Zeichnung zeigt keine Bewegung."],author1575:["© 2026–2027 David Knespl. Obrysy mapy Země: David Knespl, 2019. Prameny: Vlastivědné muzeum v Olomouci (dochované kusy), smlouva z 6. července 1573 v přepisu Günthera Oestmanna.","© 2026–2027 David Knespl. Outlines of the map of the Earth: David Knespl, 2019. Sources: Regional Museum in Olomouc (surviving pieces), the contract of 6 July 1573 in the transcription by Günther Oestmann.","© 2026–2027 David Knespl. Umrisse der Erdkarte: David Knespl, 2019. Quellen: Heimatkundliches Museum in Olmütz (erhaltene Stücke), der Vertrag vom 6. Juli 1573 in der Transkription von Günther Oestmann."],author1662:["© 2026–2027 David Knespl. Obrysy mapy Země: David Knespl, 2019. Prameny: nedatovaný německý popis orloje ze 17. století a dvě kresby s letopočtem 1661 (Archiv města Olomouce), pohledy na olomouckou radnici od Matyáše Kniebandla z let 1729 a 1732 (druhý ve Státním okresním archivu Olomouc), Vlastivědné muzeum v Olomouci (dochované kusy).","© 2026–2027 David Knespl. Outlines of the map of the Earth: David Knespl, 2019. Sources: an undated German description of the clock from the 17th century and two drawings dated 1661 (Olomouc City Archives), views of the Olomouc town hall by Matyáš Kniebandl of 1729 and 1732 (the latter in the State District Archives in Olomouc), Regional Museum in Olomouc (surviving pieces).","© 2026–2027 David Knespl. Umrisse der Erdkarte: David Knespl, 2019. Quellen: eine undatierte deutsche Beschreibung der Uhr aus dem 17. Jahrhundert und zwei Zeichnungen mit der Jahreszahl 1661 (Archiv der Stadt Olmütz), Ansichten des Olmützer Rathauses von Matyáš Kniebandl aus den Jahren 1729 und 1732 (die zweite im Staatlichen Bezirksarchiv Olmütz), Heimatkundliches Museum in Olmütz (erhaltene Stücke)."],lib:["Prostor vykresluje knihovna three.js (licence MIT).","The scene is drawn by the three.js library (MIT licence).","Den Raum zeichnet die Bibliothek three.js (MIT-Lizenz)."],hP:["přepne podobu 1575 a 1662–1729","switches between 1575 and 1662–1729","wechselt zwischen 1575 und 1662–1729"]},Il={celek:{b:["Celek","Whole","Ganzes"],h1575:["Co se dochovalo z orloje roku 1575","What survives of the clock of 1575","Was von der Uhr von 1575 erhalten ist"],h1662:["Orloj mezi lety 1662 a 1729","The clock between 1662 and 1729","Die Uhr zwischen 1662 und 1729"],t1575:["V barvě jsou dochované části, mapa pod sítí hvězd a vpravo dole ukazatel šířky Měsíce, který je spekulace. Bílošedé znamená, že podobu neznáme. Hrubý tvar je převzatý z podob, které známe až z let 1729 až 1863; že orloj roku 1575 vypadal stejně, je domněnka. Astroláb navrhl Paul Fabricius, stroj obnovil Hans Pohl.","In colour are the surviving parts, the map under the net of stars and, at the lower right, the indicator of the Moon’s latitude, which is speculation. Greyish white means that the look is unknown. The rough shape is taken from the states known only from 1729 to 1863; that the clock looked the same in 1575 is conjecture. Paul Fabricius designed the astrolabe, Hans Pohl renewed the movement.","In Farbe sind die erhaltenen Teile, die Karte unter dem Sternennetz und unten rechts die Anzeige der Mondbreite, die Spekulation ist. Grauweiß heißt, dass wir das Aussehen nicht kennen. Die grobe Form ist von den Zuständen übernommen, die wir erst aus den Jahren 1729 bis 1863 kennen; dass die Uhr 1575 ebenso aussah, ist eine Vermutung. Das Astrolabium entwarf Paul Fabricius, das Werk erneuerte Hans Pohl."],t1662:["Co na orloji bylo a kde, říká německý popis ze 17. století. Celkový tvar poprvé ukazuje pohled Matyáše Kniebandla z roku 1729, pro starší dobu je odvozený. Baldachýny a ozdoby jsou podle dvou kreseb s letopočtem 1661. Barvy jsou domněnka a malby naznačují jen obrysy.","A German description of the 17th century says what was on the clock and where. The overall shape first appears on Matyáš Kniebandl’s view of 1729; for the time before that it is an inference. The canopies and ornament follow two drawings dated 1661. The colours are conjecture, and the paintings are only outlined.","Was an der Uhr war und wo, sagt eine deutsche Beschreibung des 17. Jahrhunderts. Die Gesamtform zeigt erstmals die Ansicht von Matyáš Kniebandl aus dem Jahr 1729, für die Zeit davor ist sie abgeleitet. Baldachine und Schmuck folgen zwei Zeichnungen mit der Jahreszahl 1661. Die Farben sind eine Vermutung, die Malereien nur Umrisse."]},astrolab:{b:["Astroláb","Astrolabe","Astrolabium"],h:["Astroláb","The astrolabe","Das Astrolabium"],more1575:{to:["../1575/sit/","../1575/sit/en/","../1575/sit/de/"],t:["Fabriciova síť hvězd zblízka","Fabricius’s net of stars in detail","Das Sternennetz des Fabricius im Detail"]},t1575:["Měděná síť hvězd, ručky, Slunce i Měsíc se dochovaly. Mapu Země pod sítí požadovala smlouva z roku 1573, její obrysy jsou ale návrh Davida Knespla. Kruh kolem je hladký, protože o hodinách smlouva nemluví.","The copper net of stars, the hands, the Sun and the Moon survive. The contract of 1573 asked for a map of the Earth under the net, but its outlines are a design by David Knespl. The ring around is smooth, because the contract says nothing of hours.","Das kupferne Sternennetz, die Zeiger, Sonne und Mond sind erhalten. Eine Erdkarte unter dem Netz verlangte der Vertrag von 1573, ihre Umrisse sind aber ein Entwurf von David Knespl. Der Ring ist glatt, weil der Vertrag keine Stunden nennt."],t1662:["Ručka ukazuje na zlaceném kruhu 24 hodin, pod sítí je mapa Země. Obojí uvádí popis, obrysy mapy jsou ale návrh Davida Knespla. Dvakrát dvanáct číslic je i na Kniebandlově pohledu z roku 1732. Měsíční ručka nese kouli, která ukazuje fázi.","The hand shows 24 hours on a gilt circle, and under the net is a map of the Earth. Both are in the description, but the outlines of the map are a design by David Knespl. Two sets of twelve numerals also appear on Kniebandl’s view of 1732. The Moon hand carries a ball that shows the phase.","Der Zeiger zeigt auf einem vergoldeten Kreis 24 Stunden, unter dem Netz liegt eine Erdkarte. Beides nennt die Beschreibung, die Umrisse der Karte sind aber ein Entwurf von David Knespl. Zweimal zwölf Ziffern hat auch Kniebandls Ansicht von 1732. Der Mondzeiger trägt eine Kugel, die die Phase zeigt."],act:"aDay"},sirka:{only:"1575",long:!0,b:["Šířka Měsíce","Moon’s latitude","Mondbreite"],h:["Ukazatel šířky Měsíce – spekulace","Indicator of the Moon’s latitude – speculation","Anzeige der Mondbreite – Spekulation"],t:["Ukazatel je spekulace: nedochoval se a žádný pramen ho nezmiňuje. Převod navrhl David Knespl (2019), místo určil roku 2027. Ručka by ukazovala, o kolik stupňů je Měsíc nad ekliptikou nebo pod ní: nahoře severní šířku, dole jižní. Nula vlevo a vpravo patří uzlům, kde Měsíc ekliptiku protíná. Jedna otočka trvá 27,2 dne. Předpokládáme číselník malovaný na dřevěné desce se stupnicí po celých stupních, barvy, nápisy a ručku jsme navrhli.","The indicator is speculation: nothing of it survives and no source mentions it. David Knespl proposed the train (2019) and chose the place in 2027. The hand would show how many degrees the Moon stands above or below the ecliptic: northern latitude in the upper half, southern in the lower. The zeros at the left and right are the nodes, where the Moon crosses the ecliptic. One turn takes 27.2 days. We assume a dial painted on a wooden board with a scale in whole degrees; the colours, lettering and hand are our design.","Die Anzeige ist Spekulation: Nichts davon ist erhalten, und keine Quelle erwähnt sie. Die Übersetzung schlug David Knespl vor (2019), den Platz bestimmte er 2027. Der Zeiger würde angeben, um wie viele Grad der Mond über oder unter der Ekliptik steht: oben nördliche, unten südliche Breite. Die Nullen links und rechts sind die Knoten, in denen der Mond die Ekliptik kreuzt. Ein Umlauf dauert 27,2 Tage. Wir nehmen ein auf eine Holztafel gemaltes Zifferblatt mit einer Skala in ganzen Graden an; Farben, Inschriften und Zeiger sind unser Entwurf."],act:"aMoon"},dily:{only:"1575",b:["Zvoník a ručky","Bell-ringer and hands","Glöckner und Zeiger"],h:["Díly, u kterých neznáme místo","Pieces whose place is not known","Stücke, deren Platz unbekannt ist"],t:["Zvoník a dvě malé ručky jsou ze 16. století a dochovaly se. Kde na orloji byly, nevíme. V modelu stojí tam, kam je klademe v pozdější podobě, a na hladkých deskách bez číslic.","The bell-ringer and the two small hands date from the 16th century and survive. Where on the clock they were is not known. In the model they stand where we put them in the later state, on smooth plates without numerals.","Der Glöckner und die zwei kleinen Zeiger stammen aus dem 16. Jahrhundert und sind erhalten. Wo sie an der Uhr saßen, wissen wir nicht. Im Modell stehen sie dort, wo wir sie im späteren Zustand ansetzen, auf glatten Scheiben ohne Ziffern."]},vlevo:{only:"1662",b:["Čtvrti a hodiny","Quarters and hours","Viertel und Stunden"],h:["Levé desky","The left dials","Die linken Zifferblätter"],t:["Nahoře čtvrti, dole hodiny s římskými číslicemi do dvanácti. Tak je uvádí popis, výšku ale neříká. Vedle hlavní desky je kreslí Kniebandl. Obě ručky se dochovaly, že patřily právě sem, je domněnka.","Quarters above, hours below with Roman numerals up to twelve. So says the description, but it does not give the height. Kniebandl draws them beside the main dial. Both hands survive; that they belonged here is conjecture.","Oben die Viertel, unten die Stunden mit römischen Ziffern bis zwölf. So steht es in der Beschreibung, die Höhe nennt sie aber nicht. Kniebandl zeichnet sie neben dem Hauptzifferblatt. Beide Zeiger sind erhalten; dass sie hierher gehörten, ist eine Vermutung."],act:"aHour"},vpravo:{only:"1662",b:["Planety a gotické číslice","Planets and Gothic numerals","Planeten und gotische Ziffern"],h:["Pravé desky","The right dials","Die rechten Zifferblätter"],t:["Nahoře půlkruh se znameními a planetami a zlacené políčko s míjejícím časem, dole deska se „starými gotickými číslicemi“. K čemu sloužily, popis neříká, proto stojí. Kniebandl kreslí nahoře jen soustředné oblouky. Pořadí planet i rozestupy číslic jsou domněnka.","Above, a half circle with signs and planets and a gilt field with passing time; below, a dial with “old Gothic numerals”. The description does not say what they were for, so they stand still. Kniebandl draws only concentric arcs at the top. The order of the planets and the spacing of the numerals are conjecture.","Oben ein Halbkreis mit Zeichen und Planeten und ein vergoldetes Feldchen mit der vergehenden Zeit, unten ein Zifferblatt mit „alten gotischen Ziffern“. Wozu sie dienten, sagt die Beschreibung nicht, daher stehen sie still. Kniebandl zeichnet oben nur konzentrische Bögen. Reihenfolge der Planeten und Abstände der Ziffern sind Vermutungen."]},kalendar:{only:"1662",b:["Kalendář a noha","Calendar and foot","Kalender und Fuß"],h:["Kalendář, anděl a dvě malované postavy","The calendar, the angel and two painted figures","Der Kalender, der Engel und zwei gemalte Gestalten"],t:["Na kalendáři bylo dokola dvanáct měsíců a v číslicích týdny, dny, hodiny, čtvrti a minuty. Vedle stál řezaný anděl s ukazovátkem, na zdi byl malovaný malíř a naproti muž s tabulkou plnou písma. Uvádí je popis, na Kniebandlových pohledech rozeznat nejdou. Dělení kalendáře a strana anděla jsou domněnka.","The calendar had the twelve months in a circle and, in numerals, the weeks, days, hours, quarters and minutes. Beside it stood a carved angel with a pointer; on the wall were painted a painter and, opposite him, a man with a tablet full of writing. They are in the description but cannot be made out on Kniebandl’s views. The rings of the calendar and the side of the angel are conjecture.","Der Kalender zeigte im Kreis die zwölf Monate und in Ziffern Wochen, Tage, Stunden, Viertel und Minuten. Daneben stand ein geschnitzter Engel mit einem Zeigestab, an der Wand waren ein Maler und gegenüber ein Mann mit einer Tafel voll Schrift gemalt. Die Beschreibung nennt sie, auf Kniebandls Ansichten sind sie nicht zu erkennen. Die Einteilung des Kalenders und die Seite des Engels sind Vermutungen."],act:"aMonth"},mriz:{b:["Mříž","Railing","Gitter"],h:["Mříž před výklenkem","The railing in front of the niche","Das Gitter vor der Nische"],t:["Mříž je na obou Kniebandlových pohledech, z let 1729 a 1732. Popis ze 17. století o ní nemluví. Výška asi 2,15 metru a zhruba čtyřicet tyčí jsou odečtené z kresby. Nohu za mříží kresby neukazují, model ji má podle fotografie z roku 1863.","The railing is on both of Kniebandl’s views, of 1729 and 1732. The 17th-century description does not mention it. Its height of about 2.15 metres and its forty or so bars are read off the drawing. The drawings do not show the foot behind it; the model takes it from a photograph of 1863.","Das Gitter ist auf beiden Ansichten Kniebandls von 1729 und 1732. Die Beschreibung des 17. Jahrhunderts erwähnt es nicht. Die Höhe von etwa 2,15 Metern und die rund vierzig Stäbe sind aus der Zeichnung abgelesen. Den Fuß dahinter zeigen die Zeichnungen nicht, das Modell übernimmt ihn von einer Fotografie aus dem Jahr 1863."],t1575:["Jestli roku 1575 nějaká mříž před výklenkem stála, nevíme. Poprvé je doložená na pohledu z roku 1729 a odtud má i tvar. Tady je to jen domněnka, proto je bílošedá.","Whether there was a railing in front of the niche in 1575 is not known. It is first documented on a view of 1729, and its shape comes from there. Here it is only conjecture, which is why it is greyish white.","Ob 1575 ein Gitter vor der Nische stand, wissen wir nicht. Zuerst belegt ist es auf einer Ansicht von 1729, von dort stammt auch die Form. Hier ist es nur eine Vermutung und deshalb grauweiß."],act:"aGrille"},zvonkohra:{only:"1662",b:["Zvonkohra a císař","Carillon and emperor","Glockenspiel und Kaiser"],h:["Zvonkohra a podobizna císaře","The carillon and the emperor’s portrait","Glockenspiel und Bildnis des Kaisers"],t:["Dvanáct figur se zvonkohrou uvádí popis a stejný počet ve třech řadách kreslí Kniebandl. Kdo byly a jak vypadaly, nevíme, proto jsou bez podoby. Nad nimi byla podobizna císaře Leopolda I. Na kresbě z roku 1729 je na jejím místě poprsí z profilu, koho představuje, nevíme.","The description mentions twelve figures with a carillon, and Kniebandl draws the same number in three rows. Who they were and what they looked like is not known, so they have no features. Above them was the portrait of Emperor Leopold I. In the drawing of 1729 a bust in profile takes its place; whom it represents is not known.","Zwölf Figuren mit Glockenspiel nennt die Beschreibung, und dieselbe Zahl zeichnet Kniebandl in drei Reihen. Wer sie waren und wie sie aussahen, wissen wir nicht, daher haben sie keine Gesichtszüge. Darüber war das Bildnis Kaiser Leopolds I. Auf der Zeichnung von 1729 steht an seiner Stelle ein Brustbild im Profil; wen es darstellt, wissen wir nicht."]},mesic:{only:"1662",b:["Fáze Měsíce","Moon phases","Mondphasen"],h:["Měsíc nad malovanou krajinou","The Moon above a painted landscape","Der Mond über einer gemalten Landschaft"],t:["Na kresbě z roku 1729 tu za dvěma hrby vychází kotouč a kolem je deset hvězd. Čteme to jako ukazatel fází Měsíce. Popis ze 17. století o něm nemluví, uvádí tu jen malovanou krajinu. V modelu jsou hrby její kopce, toto spojení je domněnka.","In the drawing of 1729 a disc rises here behind two humps, with ten stars around it. We read it as a Moon phase indicator. The 17th-century description does not mention one, only a painted landscape in this place. In the model the humps are its hills; joining the two is conjecture.","Auf der Zeichnung von 1729 geht hier hinter zwei Höckern eine Scheibe auf, umgeben von zehn Sternen. Wir lesen das als Mondphasenanzeige. Die Beschreibung des 17. Jahrhunderts erwähnt keine, sie nennt an dieser Stelle nur eine gemalte Landschaft. Im Modell sind die Höcker deren Hügel; diese Verbindung ist eine Vermutung."]},figury:{only:"1662",b:["Patra figur","Tiers of figures","Figurenreihen"],h:["Dvě patra, nebo tři?","Two tiers or three?","Zwei Reihen oder drei?"],t:["Popis uvádí po stranách dvě patra figur pod kupolemi, Kniebandl kreslí tři. Podle modelu kryla druhá, nižší kupole prostřední galerii i niky pod ní, je to ale domněnka. Kniebandl má figuru v každém otvoru. Stojí tu jen ty, které uvádí popis, ostatní místa jsou prázdná.","The description has two tiers of figures under cupolas at the sides, Kniebandl draws three. In the model the second, lower cupola covers both the middle gallery and the niches below it, but that is conjecture. Kniebandl puts a figure in every opening. Only those named in the description stand here; the other places are empty.","Die Beschreibung nennt an den Seiten zwei Figurenreihen unter Kuppeln, Kniebandl zeichnet drei. Im Modell deckt die zweite, niedrigere Kuppel sowohl die mittlere Galerie als auch die Nischen darunter, das ist aber eine Vermutung. Kniebandl setzt in jede Öffnung eine Figur. Hier stehen nur die, die die Beschreibung nennt, die übrigen Plätze sind leer."]},levo:{only:"1662",b:["Figury vlevo","Figures on the left","Figuren links"],h:["Počítající muž, zvoník a svatý Jiří","The counting man, the bell-ringer and Saint George","Der Zählende, der Glöckner und der heilige Georg"],t:["Nahoře muž, který s kuličkami v ruce počítal hodiny, a zvoník. Pod nimi svatý Jiří s drakem a ještě jedna stojící figura, jejíž jméno popis neuvádí. Že stáli nad sebou, je domněnka podle pozdější podoby. Dochoval se jen zvoník, ostatní vytvořil generativní model.","Above, a man who counted the hours with balls in his hand, and the bell-ringer. Below them, Saint George with the dragon and one more standing figure that the description does not name. That one stood above the other is conjecture after the later state. Only the bell-ringer survives; the others were created by a generative model.","Oben ein Mann, der mit Kugeln in der Hand die Stunden zählte, und der Glöckner. Darunter der heilige Georg mit dem Drachen und eine weitere stehende Figur, die die Beschreibung nicht nennt. Dass sie übereinander standen, ist eine Vermutung nach dem späteren Zustand. Erhalten ist nur der Glöckner, die übrigen schuf ein generatives Modell."]},figvpravo:{only:"1662",b:["Figury vpravo","Figures on the right","Figuren rechts"],h:["Trubač, muž s provazem a Tři králové","The trumpeter, the man with a cord and the Three Kings","Der Trompeter, der Mann mit der Schnur und die Drei Könige"],t:["Nahoře trubač, který vytruboval hodiny, a muž, který zvonil provazem. Dole žena, k níž vycházeli tři mudrci, tedy Marie a Tři králové. Kdo tu stál, je z popisu, podobu vytvořil generativní model.","Above, a trumpeter who blew the hours and a man who rang by a cord. Below, a woman to whom three Wise Men came out, that is Mary and the Three Kings. Who stood here comes from the description; the look was created by a generative model.","Oben ein Trompeter, der die Stunden ausblies, und ein Mann, der mit einer Schnur läutete. Unten eine Frau, zu der drei Weise herauskamen, also Maria und die Drei Könige. Wer hier stand, sagt die Beschreibung, das Aussehen schuf ein generatives Modell."]},horni:{only:"1662",b:["Baldachýny","Canopies","Baldachine"],h:["Tři baldachýny a čtyři pyramidy","Three canopies and four pyramids","Drei Baldachine und vier Pyramiden"],t:["Baldachýny, pyramidy i zlacené chocholy uvádí popis, tvar mají podle kreseb. Balustrádu a letopočet 16–⁠61 mají jen kresby. Diváky, kteří na nich stojí za balustrádou, model vynechává.","The canopies, the pyramids and the gilt tufts are in the description; their shape follows the drawings. The balustrade and the year 16–⁠61 appear only on the drawings. The spectators who stand there behind the balustrade are left out.","Baldachine, Pyramiden und vergoldete Schöpfe nennt die Beschreibung, ihre Form folgt den Zeichnungen. Balustrade und Jahreszahl 16–⁠61 gibt es nur auf den Zeichnungen. Die Zuschauer, die dort hinter der Balustrade stehen, lässt das Modell weg."]},malby:{only:"1662",b:["Boční stěny","Side walls","Seitenwände"],h:["Sedm svobodných umění","The seven liberal arts","Die sieben freien Künste"],t:["Na každé straně byla čtyři pole, dohromady sedm svobodných umění. Jak malby vypadaly, nevíme, všechny postavy proto mají stejný zástupný obrys.","There were four fields on each side with the seven liberal arts in all. What the paintings looked like is not known, so all the figures share one stand-in outline.","Auf jeder Seite waren vier Felder, zusammen die sieben freien Künste. Wie die Malereien aussahen, wissen wir nicht, daher haben alle Gestalten denselben Umriss als Platzhalter."],act:"aWall"},klenba:{only:"1662",b:["Klenba","Vault","Gewölbe"],h:["Klenba a zadní zeď","The vault and the back wall","Gewölbe und Rückwand"],t:["V klenbě byl štít s bílo-červenou orlicí, dva andělé se štíty s římskými hlavami a dva filozofové. Na zadní zdi se Ptolemaios s Ciceronem zabývali matematikou. Malby naznačují jen obrysy s popisky.","In the vault were a shield with a white and red eagle, two angels holding shields with Roman heads, and two philosophers. On the back wall Ptolemy and Cicero were busy with mathematics. The paintings are only outlines with captions.","Im Gewölbe waren ein Schild mit weiß-rotem Adler, zwei Engel mit Schilden und römischen Köpfen und zwei Philosophen. An der Rückwand beschäftigten sich Ptolemäus und Cicero mit der Mathematik. Die Malereien sind nur Umrisse mit Beschriftung."]},zed:{only:"1662",b:["Vnější zeď","Outer wall","Außenmauer"],h:["Malby na vnější zdi","The paintings on the outer wall","Die Malereien an der Außenmauer"],t:["Po stranách výklenku byla čtyři malovaná pole a nad nimi dvě mušle se stojícími figurami, nad klenbou dvojitý černý orel. Co bylo v polích a koho figury představovaly, popis neříká.","Beside the niche were four painted fields and above them two shells with standing figures; over the vault was a black double eagle. The description does not say what was in the fields or whom the figures represented.","Neben der Nische waren vier gemalte Felder, darüber zwei Muscheln mit stehenden Figuren und über dem Gewölbe ein schwarzer Doppeladler. Was in den Feldern war und wen die Figuren darstellten, sagt die Beschreibung nicht."]},radnice:{view1575:[[3.8,11.3,0],[49,26.6],[-0.22,-0.09,1]],b:["Radnice","Town hall","Rathaus"],h1575:["Radnice kolem výklenku","The town hall around the niche","Das Rathaus um die Nische"],h1662:["Radnice na Kniebandlových pohledech","The town hall on Kniebandl’s views","Das Rathaus auf Kniebandls Ansichten"],t1575:["Radnice je celá bílošedá, protože její podobu v roce 1575 neznáme. Tvary jsou z 19. století. Jisté je, že věž byla nižší: zvýšili ji až v letech 1606–1607.","The whole town hall is greyish white, because what it looked like in 1575 is not known. The shapes are those of the 19th century. What is certain is that the tower was lower: it was raised only in 1606–1607.","Das ganze Rathaus ist grauweiß, weil wir sein Aussehen von 1575 nicht kennen. Die Formen stammen aus dem 19. Jahrhundert. Sicher ist, dass der Turm niedriger war: Erhöht wurde er erst 1606–1607."],t1662:["Rozměry radnice jsou podle fotografií z 60. let 19. století. Věž zvýšili v letech 1606–1607. Štít nad orlojem, pásy kolem oken, ciferník věže a vikýře jsou podle Kniebandla doložené až roku 1729. Jak vypadaly v roce 1662, nevíme. Barvy neznáme.","The dimensions of the town hall follow photographs of the 1860s. The tower was raised in 1606–1607. The gable over the clock, the bands around the windows, the tower dial and the dormers follow Kniebandl and are documented only from 1729. How they looked in 1662 is not known, nor are the colours.","Die Maße des Rathauses folgen Fotografien der 1860er Jahre. Der Turm wurde 1606–1607 erhöht. Der Giebel über der Uhr, die Streifen um die Fenster, das Zifferblatt am Turm und die Gauben folgen Kniebandl und sind erst ab 1729 belegt. Wie sie 1662 aussahen, wissen wir nicht, auch die Farben nicht."]},arkyr:{only:"1662",b:["Arkýř a krámy","Oriel and shops","Erker und Läden"],h:["Arkýř radní síně a krámy","The council chamber oriel and the shops","Der Erker der Ratsstube und die Läden"],t:["Arkýř radní síně je doložený už k roku 1540 a zbořili ho roku 1838. Místo a šířku známe z plánu z roku 1829, průčelí z Kniebandlovy kresby. Sedmnáct krámů je mladších, z let 1718–1724. V roce 1662 tu tedy ještě nestály, u radnice ale byly starší boudy.","The oriel of the council chamber is documented as early as 1540 and was pulled down in 1838. Its place and width are known from a plan of 1829, its front from Kniebandl’s drawing. The seventeen shops are later, of 1718–1724. In 1662 they were not yet here, though older booths stood by the town hall.","Der Erker der Ratsstube ist schon für 1540 belegt und wurde 1838 abgetragen. Ort und Breite kennen wir aus einem Plan von 1829, die Vorderseite aus Kniebandls Zeichnung. Die siebzehn Läden sind jünger, aus den Jahren 1718–1724. 1662 standen sie also noch nicht, am Rathaus gab es aber ältere Buden."]}};var Ul=[1575,2100],Bd=null,pa=[0,5.08],Nl={slunce:pa,luna:pa,rete:pa,kalendar:[0,2.74],ctvrt:[-1.87,5.69],hodina:[-1.87,4.555],mriz:[0,0],1575:{sirka:[1.87,4.545],napis_cs:[0,0],napis_en:[0,0],napis_de:[0,0]},1662:{}},Hd=Ud,Ll=si(1662,9,28,10.25),y_=Fd(Ll),b_=(e)=>({...y_.at(e),cevkove:720*(e-Ll),pohon:-8640*(e-Ll)}),Gd=(e)=>{let t=e-Wd;return{sirka:180-(99.98632+13.229018492176387*(e-0.5-Id/360+2451545-2296327)),mezi:31.57894736842105*t,odber:-720*t,tahlo:-720*t,vyvod:720*t}},Wd=si(1575,9,28,10.25),x_={napis_cs:0,napis_en:0,napis_de:0};function vs(e,t){let n=Ks(t),i=b_(t),s=90-n.H,r=Et(-180-i.R,360);return{s:{t:n.t,day:n.day,phase:Et(i.E,360),L:Et(Math.atan2(Math.sin(r*Nt)/Math.cos(Ld*Nt),Math.cos(r*Nt))/Nt,360),sky:n},works:i,a:{slunce:s,luna:s+i.E,koule:-i.E,rete:s+i.R,kalendar:n.day*360/365,hodina:90-30*n.t,ctvrt:90-360*Et(n.t,1),k30:i.k30,k6:i.k6,cevkove:i.cevkove,pohon:i.pohon,mriz:0,...Gd(t),...x_}}}var Od=(e)=>{let t=si(e,9,28,10.25),n=Ks(t);return{...vs(String(e),t).a,luna:90-n.Hm,koule:n.Hm-n.H,rete:-90-n.theta,k30:0,k6:0,cevkove:0,pohon:0,...Gd(Wd)}},gs={1575:{...Od(1575),mriz:0},1662:{...Od(1662),mriz:0}};for(let e in gs){let t=gs[e].luna*Nt;Nl[e].koule=[...pa,"luna",-0.034,[Math.cos(t),Math.sin(t),0]]}var w_=new Set(["figzvon","zvonek","kralove","listovi","radnice","pyramida","kytka","pole","dvirka","kram","okenkorad","pas","vikyr","komin"]),M_=new Set(["baldachyn","arkyr","striska","balustrada","vyklenky","konzola","vzpera","bosaz","kramstrecha","stena","pilire","musle","stenabok","letopocet","kraj"]),Vd=(e)=>{let t=fa(e),n=e.match(/_([LP])(_|$)/)?.[1]??"",i=e.match(/_(\d+)(_|$)/)?.[1]??"";return!t?e:t==="pyramida"?`${t}|${e.includes("vnejsi")?"a":"b"}${n}`:t==="figzvon"||t==="zvonek"||t==="kralove"?t+"|"+i:w_.has(t)?t+"|"+e:M_.has(t)?t+"|"+n:t},Fl={celek:[[0,7.1,0],[6.4,14.6],[-0.1,-0.02,1]],astrolab:[[0,5.08,0],[2.4,2.4],[0.1,-0.06,1]],sirka:[[1.87,4.48,0],[1.5,1.5],[-0.12,-0.04,1]],dily:[[-1.53,6.4,0],[2.6,5.6],[0.12,-0.04,1]],vlevo:[[-1.87,5.1,0],[1.5,2.6],[0.16,-0.05,1]],vpravo:[[1.87,5.1,0],[1.5,2.6],[-0.16,-0.05,1]],kalendar:[[0,2.25,0],[5.7,3.9],[-0.08,0.03,1]],mriz:[[0,1.5,1.4],[6.6,3.6],[0.3,0.06,1]],zvonkohra:[[0,7.95,0],[2.3,4],[0.1,-0.12,1]],mesic:[[0,10.65,0],[2.6,3.4],[-0.06,-0.16,1]],figury:[[0,8.35,0],[5.7,4.4],[-0.1,-0.12,1]],levo:[[-1.75,7.75,0],[2.1,3.5],[0.14,-0.14,1]],figvpravo:[[1.75,7.75,0],[2.1,3.5],[-0.14,-0.14,1]],horni:[[0,10.4,0],[5.8,3.6],[-0.05,-0.2,1]],malby:[[-2.88,5.4,0.65],[3.2,9.8],[0.82,-0.08,0.74]],klenba:[[0,12,0.5],[6.2,4.2],[0.04,-0.95,1]],zed:[[0,7.4,1.5],[8.4,14.6],[0.12,-0.04,1]],radnice:[[3.8,17.6,0],[49,40],[-0.22,-0.05,1]],arkyr:[[-10.4,6.4,1.5],[14.5,13.5],[-0.12,0.04,1]]},jd=[-2.88,2.88],Xd=["sunin",(e)=>e.say(Dd[Math.floor(e.s.L/30)%12])],Zd=["age",(e)=>e.nr(e.s.phase/360*29.5)+{cs:" dne",en:" days",de:" Tage"}[e.lang]],Kd=["rMoon",(e)=>e.say(zd[Math.floor(Et(e.s.phase+22.5,360)/45)])],Ol=[Xd,Zd,Kd],Bl=[["rHour",(e)=>e.hm],Xd,Zd,Kd,["rDay",(e)=>e.day({day:"numeric",month:"long"}),"1662"]];var S_=async(e)=>new Uint8Array(await new Response(e.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer());async function Ys(e){let t=await fetch(e);if(!t.ok)throw Error(e+" "+t.status);let n=await S_(t),i=new DataView(n.buffer).getUint32(0,!0);return[JSON.parse(new TextDecoder().decode(n.subarray(4,4+i))),n.subarray(4+i)]}function ga(e,t,n){let i=0;for(let s of e){let r=3*s.t,a=s.v,o=new Uint32Array(r),l=new Float32Array(3*a),h=new Int8Array(4*a),c=(u,m=0)=>{let v=0;for(let y=0;y<a;y++)v=v+(t[i+y]|t[i+a+y]<<8)&65535,u(y,v+m);i+=2*a};for(let u=0,m=0;u<r;u++){let v=t[i+u]|t[i+r+u]<<8|t[i+2*r+u]<<16;if(o[u]=m-v,!v)m++}i+=3*r,c((u,m)=>l[3*u]=s.lo[0]+m*s.st),c((u,m)=>l[3*u+2]=-(s.lo[1]+m*s.st)),c((u,m)=>l[3*u+1]=s.lo[2]+m*s.st);for(let u=0,m=0,v=0;u<a;u++){m=m+t[i+u]&255,v=v+t[i+a+u]&255;let y=m/127-1,f=v/127-1,p=1-Math.abs(y)-Math.abs(f);if(p<0){let w=y;y=(1-Math.abs(f))*(w<0?-1:1),f=(1-Math.abs(w))*(f<0?-1:1)}let A=127/Math.hypot(y,f,p);h[4*u]=Math.round(y*A),h[4*u+1]=Math.round(p*A),h[4*u+2]=Math.round(-f*A)}i+=2*a;let d=null;if(s.uv)d=new Float32Array(2*a),c((u,m)=>d[2*u]=(m+s.uv[0])/8192),c((u,m)=>d[2*u+1]=(m+s.uv[1])/8192);n.push({I:o,P:l,N:h,U:d,v:a})}return i}var T_={1747:0.25,1811:0.4,1898:0.05,1926:0.1,1575:0.22,1662:0.22,1832:0.22,"1866-prokes":0.22},E_={1747:!0,1811:!0,1575:!0,1662:!0,1832:!0,"1866-prokes":!0},ma=(e)=>{let t=new qe(e);return`vec3(${[t.r,t.g,t.b].map((n)=>n.toFixed(4))})`},Qt={nater:(e)=>({tone:[-0.1,0.08],mid:0.035,flow:0.09+0.14*e,fc:"#4b4236",dust:0.22+0.3*e,dc:"#948a78",bare:[0.885-0.115*e,0.8],bc:"#a28b6d",dirt:0.34+0.3*e,rough:[0.4,0.56,0.25]}),malba:(e)=>({tone:[-0.1,0.08],mid:0.035,flow:0.08+0.12*e,fc:"#4b4236",dust:0.22+0.3*e,dc:"#948a78",bare:[0.91-0.115*e,0.14],bc:"#a28b6d",dirt:0.34+0.3*e,rough:[0.62,0.78,0.25]}),freska:(e)=>({tone:[-0.1,0.07],mid:0.05,flow:0.07+0.12*e,fc:"#6f6452",dust:0.1,dc:"#d9d3c3",bare:[0.88-0.11*e,0.2],bc:"#cfc6b1",dirt:0.45,rough:[0.88,0.94,0]}),omitka:(e)=>({tone:[-0.13,0.08],mid:0.05,flow:0.09+0.12*e,fc:"#7d7260",dust:0.45,dc:"#7d7668",bare:[0.84-0.05*e,0.5],bc:"#a99a80",dirt:0.45,rough:[0.87,0.93,0]}),zlato:(e)=>({tone:[-0.12,0.1],mid:0.02,flow:0,fc:"#000000",dust:0.2,dc:"#857a66",bare:[0.86-0.08*e,0.55],bc:"#7a3b22",dirt:0.55,rough:[0.24,0.42,0.2]}),zelezo:(e)=>({tone:[-0.12,0.1],mid:0.05,flow:0,fc:"#000000",dust:0.2,dc:"#857a66",bare:[0.74-0.03*e,0.6],bc:"#6d4630",dirt:0.55,rough:[0.55,0.74,0.1]}),zlato_hladke:(e)=>({...Qt.zlato(e),bare:[2,0]}),cerne:()=>({tone:[-0.15,0.2],mid:0.05,flow:0,fc:"#000000",dust:0.12,dc:"#857a66",bare:[2,0],bc:"#000000",dirt:0.4,rough:[0.34,0.48,0.1]}),socha:(e)=>({tone:[-0.03,0.03],mid:0.05,flow:0,fc:"#000000",dust:0.1+0.22*e,dc:"#948a78",bare:[0.9-0.08*e,0.5],bc:"#b0a188",dirt:0.4+0.25*e,rough:null}),tma:()=>({tone:[0,0],mid:0,flow:0,fc:"#000000",dust:0,dc:"#000000",bare:[2,0],bc:"#000000",dirt:0,rough:[0.95,0.95,0]}),sklo:()=>({tone:[0,0],mid:0,flow:0,fc:"#000000",dust:0,dc:"#000000",bare:[2,0],bc:"#000000",dirt:0,rough:[0.08,0.08,0]})};Qt.nezname=()=>({...Qt.tma(),rough:[0.85,0.85,0]});Qt.ciste=Qt.nezname;Qt.tabule=()=>({...Qt.sklo(),rough:[0.02,0.02,0]});var Hl=0.08,A_=0.22;Qt.dlazba=Qt.omitka;Qt.zed=(e)=>({...Qt.omitka(e),tone:[-0.07,0.05],mid:0.03,dust:0.14});Qt.taska=(e)=>({...Qt.omitka(e),tone:[-0.22,0.16],dust:0.08});var kt=(e)=>Number(e).toFixed(4),k_=`{
#define VIEW(x) texture(prevod, clamp((log2(max(x, 1e-5)) + 8.) / 14., 0., 1.) * RANGE + HALF).rgb
vec3 m = ${kt(Hl*A_)} * gl_FragColor.rgb, a = VIEW(vec3(.02)), b = VIEW(vec3(.3)), c = VIEW(m + ${kt(1-Hl)} * .02), d = VIEW(m + ${kt(1-Hl)} * .3); float k = clamp(dot((d - c) / (b - a), vec3(1. / 3.)), 0., 1.); gl_FragColor = vec4(max(c - k * a, 0.), 1. - k); }`;function R_(e,t,n,i,s){let r=Qt[t](T_[n]),a=E_[n]&&r.bare[1]>0;return e.onBeforeCompile=(o)=>{Object.assign(o.uniforms,i),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 svetlo; uniform float jas; uniform vec3 modra; varying vec3 vSky, vAt, vUp;`).replace("#include <color_vertex>",`#include <color_vertex>
#ifdef USE_COLOR_ALPHA
vColor.rgb *= vColor.rgb;
#endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ float l = svetlo.x * svetlo.x * jas, r = .5 + svetlo.y * 255. / 31., b = clamp((modra.x * r + modra.y) * r + modra.z, .2, 2.4); vSky = l * vec3(r, (1. - .2126 * r - .0722 * b) / .7152, b); } vAt = position; vUp = normal;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D sum; uniform highp sampler3D prevod; varying vec3 vSky, vAt, vUp; float dust = 0., grain = .5, bare = 0.;`).replace("#include <color_fragment>",`#include <color_fragment>
{ vec3 n = abs(vUp), dx = dFdx(vAt), dy = dFdy(vAt); vec2 p, a, b; if (n.z >= n.x && n.z >= n.y) { p = vAt.xy; a = dx.xy; b = dy.xy; } else if (n.x >= n.y) { p = vAt.zy + 3.7; a = dx.zy; b = dy.zy; } else { p = vAt.xz + 7.1; a = dx.xz; b = dy.xz; }
#define AT(k) textureGrad(sum, p * (k), a * (k), b * (k))
vec3 big = AT(vec2(.21)).rgb; grain = AT(vec2(1.12)).g; vec3 c = diffuseColor.rgb; float t = mix(${kt(r.tone[0])}, ${kt(r.tone[1])}, smoothstep(.30, .72, big.r));
c *= 1. + t + ${kt(r.mid)} * (2. * smoothstep(.3, .7, grain) - 1.); c = max(mix(vec3(dot(c, vec3(.2126, .7152, .0722))), c, 1. + .6 * t), 0.);
${a?`bare = ${kt(r.bare[1])} * smoothstep(0., .022, AT(vec2(5.75)).b * .62 + AT(vec2(.39)).b * .55 - ${kt(r.bare[0])}); c = mix(c, ${ma(r.bc)}, bare);`:""}
${r.flow?`if (n.y < .6) { float r = AT(vec2(.875, .069)).g; c *= mix(vec3(1.), ${ma(r.fc)}, ${kt(r.flow)} * smoothstep(.52, .78, r)); }`:""}
c *= mix(vec3(1.), ${ma("#2f281f")}, ${kt(r.dirt)} * .8 * (1. - smoothstep(.0, .12, vSky.g)));
dust = smoothstep(.45, .95, vUp.y); c = mix(c, ${ma(r.dc)}, dust * ${kt(r.dust)}); diffuseColor.rgb = c; }`).replace("#include <roughnessmap_fragment>",r.rough?`float roughnessFactor = min(1., mix(${kt(r.rough[0])}, ${kt(r.rough[1])}, smoothstep(.3, .7, grain)) + ${kt(r.rough[2])} * dust + .3 * bare);`:`#include <roughnessmap_fragment>
roughnessFactor = min(1., roughnessFactor + .15 * dust);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor *= 1. - bare;`+(s?`
#ifdef USE_MAP
metalnessFactor *= clamp((dot(texture2D(map, vMapUv).rgb, vec3(.2126, .7152, .0722)) - .05) / .2, 0., 1.);
#endif`:"")).replace("#include <lights_fragment_maps>",`#if defined(USE_ENVMAP) && defined(RE_IndirectSpecular)
radiance += getIBLRadiance(geometryViewDir, geometryNormal, material.roughness);
#endif`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= vSky; reflectedLight.indirectSpecular *= mix(.06, 1., clamp(vSky.g * 2.6, 0., 1.));").replace("#include <tonemapping_fragment>",t==="tabule"?k_.replaceAll("RANGE",kt((i.prevod.value.image.width-1)/i.prevod.value.image.width)).replaceAll("HALF",kt(0.5/i.prevod.value.image.width)):"gl_FragColor.rgb = texture(prevod, clamp((log2(max(gl_FragColor.rgb, 1e-5)) + 8.) / 14., 0., 1.) * RANGE + HALF).rgb;".replace("RANGE",kt((i.prevod.value.image.width-1)/i.prevod.value.image.width)).replace("HALF",kt(0.5/i.prevod.value.image.width))).replace("#include <colorspace_fragment>","")},e.customProgramCacheKey=()=>t+n+(s?"r":"")+(e.map?"m":""),e}function va(e,t,n){let i=e**3,s=new Uint8Array(4*i).fill(255);for(let a=0;a<3;a++,n+=i)for(let o=0,l=0;o<i;o++)s[4*o+a]=l=l+t[n+o]&255;let r=new Ns(s,e,e,e);return r.format=on,r.minFilter=r.magFilter=Cn,r.unpackAlignment=1,r.needsUpdate=!0,r}function _a(e){let t=new Float32Array(32768);for(let i=0;i<64;i++)for(let s=0;s<128;s++)t.set([...e[128*i+(s+32)%128],1],4*(128*i+s));let n=new Kr(t,128,64,on,Pn);return n.mapping=Ji,n.magFilter=n.minFilter=Cn,n.needsUpdate=!0,n}function C_(e,t,n,i){let s=new Map,r=new Ws;return(a,o=!0)=>{if(!s.has(a))s.set(a,new Promise((l)=>r.load(`${e}${a}.webp?v=${t}`,(h)=>{if(n&&!/^(kalendar|hlavni|sum|orloj)/.test(a)&&h.image.width>600){let d=document.createElement("canvas");d.width=h.image.width>>1,d.height=h.image.height>>1,d.getContext("2d").drawImage(h.image,0,0,d.width,d.height),h.image=d}if(o)h.colorSpace=Is;h.anisotropy=8,i(),l(h)},null,()=>l(null))));return s.get(a)}}function qd({base:e,version:t,pictures:n,small:i,redraw:s,axes:r,who:a=(o)=>o}){let o=(d)=>`${e}${d}?v=${t}`,l=C_(e+"obr/",n,i,s),h=null,c=null;return async(d)=>{let u=l("sum",!1).then((b)=>(b.wrapS=b.wrapT=$i,b.needsUpdate=!0,b)),[[m,v],[y,f],p]=await Promise.all([h||=Ys(o("spolecne.bin")),Ys(o(d+".bin")),u]),A=[],w=ga(m.g,v,A),S=ga(y.g,f,A),P={sum:{value:p},prevod:{value:c||=va(m.cube,v,w)},jas:{value:y.light},modra:{value:new D(...y.warm)}},k=new fn,C={},I=new Map;for(let[b,_,E,L,W,B,X]of y.rows){let V=A[b],Q=new Uint8Array(2*V.v);for(let z=0;z<2;z++,S+=V.v)for(let J=0,ie=0;J<V.v;J++)Q[2*J+z]=ie=ie+f[S+J]&255;let G=[X,E,L,B].join("|");if(!I.has(G))I.set(G,[]);I.get(G).push({s:V,L:Q,col:W,name:y.names[_]})}for(let[b,_]of I){let[E,L,W,B]=b.split("|"),X=_.reduce((de,M)=>de+M.s.v,0),V=_.reduce((de,M)=>de+M.s.I.length,0),Q=new Float32Array(3*X),G=new Int8Array(4*X),z=new Uint8Array(4*X),J=new Uint8Array(2*X),ie=W||L==="dlazba"?new Float32Array(2*X):null,fe=new Uint32Array(V),_e=[],we=0,H=0;for(let de of _){if(Q.set(de.s.P,3*we),G.set(de.s.N,4*we),J.set(de.L,2*we),ie)if(de.s.U)ie.set(de.s.U,2*we);else for(let me=0;me<de.s.v;me++)ie[2*(we+me)]=de.s.P[3*me]/2,ie[2*(we+me)+1]=de.s.P[3*me+2]/2;let M=[...de.col.map((me)=>Math.round(255*Math.sqrt(me))),255];for(let me=0;me<de.s.v;me++)z.set(M,4*(we+me));for(let me=0;me<de.s.I.length;me++)fe[H+me]=de.s.I[me]+we;_e.push([H,de.s.I.length,a(de.name)]),we+=de.s.v,H+=de.s.I.length}let N=new Yt;if(N.setAttribute("position",new nt(Q,3)),N.setAttribute("normal",new nt(G,4,!0)),N.setAttribute("svetlo",new nt(J,2,!0)),ie)N.setAttribute("uv",new nt(ie,2));N.setIndex(new nt(fe,1));let K=R_(new os({metalness:+B,roughness:1,side:L==="socha"?ei:It}),L,d,P,W==="rete"),se=L==="dlazba"?"dlazba_namesti":W;if(L==="tabule")Object.assign(K,{transparent:!0,depthWrite:!1,blending:Ar,blendSrc:kr,blendDst:Rr});if(se){if(K.color.setRGB(..._[0].col),l(se).then((de)=>{if(!de)return;if(L==="dlazba")de.wrapS=de.wrapT=$i;K.map=de,K.color.set(16777215),K.needsUpdate=!0,s()}),L==="socha")K.roughness=0.55,l(se+"_kov",!1).then((de)=>{if(!de)return;K.metalnessMap=K.roughnessMap=de,K.metalness=K.roughness=1,K.needsUpdate=!0,s()})}else N.setAttribute("color",new nt(z,4,!0)),K.vertexColors=!0;let ce=new wt(N,K);ce.userData.parts=ha(_e,Q,fe);let ae=(de)=>{if(!de)return k;if(!C[de]){let M=C[de]=new fn,[me,ve,Ce,Se=0,Ve]=r[d]?.[de]||r[de];M.matrixAutoUpdate=!1,M.userData={x:me,y:ve,z:Se,axis:Ve&&new D(...Ve)},ae(Ce).add(M)}return C[de]};ae(E).add(ce)}return{root:k,turn:C,mirror:_a(y.okoli),tri:A.reduce((b,_)=>b+_.I.length/3,0)}}}var P_={d:["Dochované kolo v muzeu. Že pracovalo právě v této podobě orloje, je úsudek.","A surviving wheel in the museum. That it worked in this very version of the clock is an inference.","Ein erhaltenes Rad im Museum. Dass es gerade in dieser Fassung der Uhr lief, ist ein Schluss."],h:["Nedochovalo se. Tvar a místo jsou domněnka.","It has not survived. Its shape and place are conjecture.","Nicht erhalten. Form und Lage sind eine Vermutung."],m:["Dochovaný díl v muzeu. Kde na orloji byl, je domněnka.","A surviving part in the museum. Where on the clock it was is conjecture.","Ein erhaltenes Teil im Museum. Wo es an der Uhr saß, ist eine Vermutung."]},D_=[[/^stroj_CH935_kal/,"kolokal"],[/^stroj_CH935_ramena/,"ramena"],[/^stroj_CH937/,"k73"],[/^stroj_CH938/,"k118"],[/^stroj_CH939_kolo_114/,"k114"],[/^stroj_CH939_(kolo_30|pastorek_3)_/,"k30"],[/^stroj_CH939_pastorek_6/,"k6"],[/^stroj_CH940/,"cevky"],[/^stroj_pastorek_pohonu/,"pohon"],[/^stroj_(hridel|trubka)/,"hridel"],[/^stroj_CH948_(klavesy)/,"klavesy"],[/^stroj_CH948/,"valec"]],Gl={cevky:["d",["Cévkové kolo","Otočí se dvakrát za den. Jeho 57 cévek pohání zároveň kolo Slunce i kolo Měsíce."],["Lantern wheel","It turns twice a day. Its 57 pins drive the wheel of the Sun and the wheel of the Moon at the same time."],["Hohltrieb","Es dreht sich zweimal am Tag. Seine 57 Stäbe treiben zugleich das Sonnenrad und das Mondrad."]],k114:["d",["Kolo Slunce se 114 zuby","Otočí se jednou za den a nese sluneční ručku i drobná kola, která vedou síť hvězd."],["Sun wheel of 114 teeth","It turns once a day and carries the Sun hand and the small wheels that lead the net of stars."],["Sonnenrad mit 114 Zähnen","Es dreht sich einmal am Tag und trägt den Sonnenzeiger und die kleinen Räder, die das Sternennetz führen."]],k118:["d",["Kolo Měsíce se 118 zuby","Má o čtyři zuby víc než kolo Slunce, proto se za ním opožďuje a za 29 a půl dne o celou otáčku. Menší věnec s 59 zuby pohání síť hvězd."],["Moon wheel of 118 teeth","It has four teeth more than the Sun wheel and so falls behind it, by a whole turn in 29 and a half days. The smaller rim of 59 teeth drives the net of stars."],["Mondrad mit 118 Zähnen","Es hat vier Zähne mehr als das Sonnenrad und bleibt daher hinter ihm zurück, in 29 und einem halben Tag um eine ganze Umdrehung. Der kleinere Kranz mit 59 Zähnen treibt das Sternennetz."]],k6:["d",["Pastorek se 6 zuby","Odvaluje se po 59 zubech kola Měsíce a otáčí kolem se 30 zuby."],["Pinion of 6","It rolls over the 59 teeth of the Moon wheel and turns the wheel of 30."],["Trieb mit 6 Zähnen","Es rollt über die 59 Zähne des Mondrads und dreht das Rad mit 30 Zähnen."]],k30:["d",["Kolo se 30 zuby a pastorek se 3","Obíhá s kolem Slunce. Pastorek posouvá kolo sítě hvězd, za rok o celou otáčku."],["Wheel of 30 with a pinion of 3","It goes round with the Sun wheel. The pinion moves the wheel of the net of stars on, by a whole turn in a year."],["Rad mit 30 Zähnen und Trieb mit 3","Es läuft mit dem Sonnenrad um. Das Trieb schiebt das Rad des Sternennetzes weiter, im Jahr um eine ganze Umdrehung."]],k73:["d",["Kolo sítě hvězd se 73 zuby","Nese síť hvězd. Za 365 dní se otočí 366krát, o jednou víc než Slunce."],["Wheel of the net of stars, 73 teeth","It carries the net of stars. In 365 days it turns 366 times, once more than the Sun."],["Rad des Sternennetzes mit 73 Zähnen","Es trägt das Sternennetz. In 365 Tagen dreht es sich 366 Mal, einmal mehr als die Sonne."]],pohon:["h",["Hnací pastorek se 6 zuby","Otočí se jednou za hodinu a pohání kolo se 72 zuby na hřídeli cévkového kola. Počet zubů je dopočtený, hlavní stroj neznáme."],["Driving pinion of 6","It turns once an hour and drives the wheel of 72 on the arbor of the lantern wheel. Its tooth count is calculated; the main movement is not known."],["Antriebstrieb mit 6 Zähnen","Es dreht sich einmal in der Stunde und treibt das Rad mit 72 Zähnen auf der Welle des Hohltriebs. Die Zähnezahl ist berechnet, das Hauptwerk kennen wir nicht."]],hridel:["h",["Hřídele a trubky","Drží kola na místě. V podobě 1575 jsou proto bílošedé."],["Arbors and tubes","They hold the wheels in place. In the state of 1575 they are therefore greyish white."],["Wellen und Rohre","Sie halten die Räder an ihrem Platz. Im Zustand 1575 sind sie daher grauweiß."]],kolokal:["m",["Kalendářní kolo s 365 zuby","Průměr má 141 cm, za rok se otočí jednou. Jak bylo poháněné, nevíme."],["Calendar wheel of 365 teeth","It is 141 cm across and turns once a year. How it was driven is not known."],["Kalenderrad mit 365 Zähnen","Es misst 141 cm und dreht sich einmal im Jahr. Wie es angetrieben wurde, wissen wir nicht."]],ramena:["h",["Ramena kalendářního kola","Spojují věnec se středem."],["Arms of the calendar wheel","They join the rim to the centre."],["Arme des Kalenderrads","Sie verbinden den Kranz mit der Mitte."]],valec:["m",["Hrací válec zvonkohry","Kolíky v něm zvedaly páky zvonků. Rozmístění kolíků v modelu je jen ukázka. Pohon neznáme, proto válec stojí."],["Playing drum of the carillon","Its pins lifted the levers of the bells. The arrangement of the pins in the model is only an example. The drive is not known, so the drum stands still."],["Spielwalze des Glockenspiels","Ihre Stifte hoben die Hebel der Glocken. Die Anordnung der Stifte im Modell ist nur ein Beispiel. Den Antrieb kennen wir nicht, daher steht die Walze still."]],klavesy:["h",["Páky zvonkohry","Zvedaly je kolíky válce. Vedení ke zvonkům v modelu není."],["Levers of the carillon","The pins of the drum lifted them. The wires to the bells are not in the model."],["Hebel des Glockenspiels","Die Stifte der Walze hoben sie. Die Züge zu den Glocken fehlen im Modell."]]},Je={kind:"kola",side:{mid:Math.PI,turn:1.45,far:13,ground:0.25,box:[[-1.73,1.6,-1.8],[1.67,7.6,0.3]]},who:(e)=>"stroj/"+((D_.find(([n])=>n.test(e))||[])[1]||"="+(fa(e)||e)),wide:new Set,helpOf:(e,t)=>{let n=e.slice(6);if(n[0]!=="=")return Gl[n]&&[Gl[n],P_[Gl[n][0]]];let i=ln[(n=n.slice(1))+t]||ln[n];return i&&[i,qs[i[0]]]},around:(e)=>/^sirka_/.test(e)?"predek75":/^stroj_sirka_/.test(e)?"sirka":/^stroj_CH948/.test(e)?"valec":/^stroj_(hridel|trubka|pastorek)/.test(e)?"hridele":/^stroj_/.test(e)?"":"predek",shown:(e,t,n)=>e==="predek"?t==="alone":e==="predek75"?t==="alone"&&n==="1575":e==="sirka"?n==="1575":e!=="valec"||n==="1662",unknown:(e,t)=>e==="hridele"&&t==="1575",pale:"#a5a298",carried:{k30:"slunce",k6:"slunce",koule:"luna"},rest:"1662",stops:{stroj:{room:"through",view:[[-0.03,4.75,-0.5],[3.4,6.6],[0,0,1]],b:["Kola za lícem","Wheels","Räder"],h:["Kola za lícem","The wheels behind the front","Die Räder hinter der Schauseite"],act:"aDay",t1575:["Líc je tu průhledný. Kola astrolábu ze 15. až 17. století se dochovala, jejich uložení a pohon jsou domněnka. Za spodní desku je zasazené kalendářní kolo s 365 zuby, jeho místo neznáme. Měděná kola a táhlo k pravému dolnímu číselníku jsou spekulace.","Here you see through the front. The wheels of the astrolabe, of the 15th to 17th centuries, survive; their mounting and drive are conjecture. The calendar wheel of 365 teeth is set behind the lowest plate, its real place is not known. The copper-coloured wheels and the shaft to the lower right dial are speculation.","Hier ist die Schauseite durchsichtig. Die Räder des Astrolabiums aus dem 15. bis 17. Jahrhundert sind erhalten, ihre Lagerung und der Antrieb sind Vermutungen. Hinter der untersten Scheibe sitzt das Kalenderrad mit 365 Zähnen, sein wirklicher Platz ist unbekannt. Die kupferfarbenen Räder und die Welle zum unteren rechten Zifferblatt sind Spekulation."],t1662:["Líc je tu průhledný. Kola astrolábu, kalendářní kolo s 365 zuby i hrací válec zvonkohry se dochovaly, jejich uložení a pohon jsou domněnka. Že pracovala právě v této podobě orloje, je úsudek.","Here you see through the front. The wheels of the astrolabe, the calendar wheel of 365 teeth and the drum of the carillon survive; their mounting and drive are conjecture. That they worked in this very version of the clock is an inference.","Hier ist die Schauseite durchsichtig. Die Räder des Astrolabiums, das Kalenderrad mit 365 Zähnen und die Walze des Glockenspiels sind erhalten, ihre Lagerung und der Antrieb sind Vermutungen. Dass sie gerade in dieser Fassung der Uhr liefen, ist ein Schluss."]},zezadu:{room:"alone",view:[[-0.08,4.95,-0.4],[2.6,2.5],[-1.4,0.5,-3]],tall:[[-0.03,4.05,-0.4],[2.6,4.3]],b:["Kola zezadu","Wheels from behind","Räder von hinten"],h:["Astroláb zezadu","The astrolabe from behind","Das Astrolabium von hinten"],act:"aDay",t:["Cévkové kolo pohání zároveň kolo Slunce se 114 zuby a kolo Měsíce se 118 zuby. Rozdíl čtyř zubů dává 29 a půl dne od novu k novu. Drobná kola na slunečním kole posunou síť hvězd za rok o jednu otáčku. Hlavní stroj, rám a zdi neznáme, proto chybějí.","The lantern wheel drives the Sun wheel of 114 teeth and the Moon wheel of 118 at once. The four teeth of difference give 29 and a half days from new Moon to new Moon. Small wheels on the Sun wheel move the net of stars on by one turn a year. The main movement, the frame and the walls are not known and are left out.","Der Hohltrieb treibt zugleich das Sonnenrad mit 114 und das Mondrad mit 118 Zähnen. Der Unterschied von vier Zähnen ergibt 29 und einen halben Tag von Neumond zu Neumond. Kleine Räder am Sonnenrad schieben das Sternennetz im Jahr um eine Umdrehung weiter. Hauptwerk, Gestell und Wände kennen wir nicht, sie fehlen."]},sirka_kola:{only:"1575",long:!0,room:"alone",view:[[0.72,4.6,-0.4],[3.4,1.9],[-0.9,0.6,-3]],b:["Kola šířky","Latitude wheels","Räder der Breite"],h:["Kola ukazatele šířky – spekulace","Wheels of the latitude indicator – speculation","Räder der Breitenanzeige – Spekulation"],act:"aDay",t:["Měděná kola a táhlo jsou spekulace: nedochovaly se a žádný pramen je nezmiňuje. Převod navrhl David Knespl (2019). Pohyb by odebíral z dochovaného cévkového kola, které se otočí dvakrát za den. Táhlo by ho převedlo za pravý číselník a kola 5 : 114 a 31 : 74 zpomalila na jednu otočku za 27,2 dne. Stáčení uzlů už je v této době zahrnuté.","The copper-coloured wheels and the shaft are speculation: nothing of them survives and no source mentions them. David Knespl proposed the train (2019). It would take the motion from the surviving lantern wheel, which turns twice a day. The shaft would carry it behind the right-hand dial, where wheels of 5 : 114 and 31 : 74 would slow it to one turn in 27.2 days. The turning of the nodes is already contained in this period.","Die kupferfarbenen Räder und die Welle sind Spekulation: Nichts davon ist erhalten, und keine Quelle erwähnt sie. Die Übersetzung schlug David Knespl vor (2019). Sie würde die Bewegung vom erhaltenen Hohltrieb abnehmen, der sich zweimal am Tag dreht. Die Welle brächte sie hinter das rechte Zifferblatt, wo Räder mit 5 : 114 und 31 : 74 sie auf einen Umlauf in 27,2 Tagen verlangsamten. Die Drehung der Knoten ist in dieser Zeit schon enthalten."]}},about1575:["Rezavě hnědá kola za lícem jsou dochovaná, literatura je řadí do 15. až 17. století. Hřídele a pohon jsou domněnka, proto jsou bílošedé. Měděná kola a táhlo ukazatele šířky Měsíce jsou spekulace.","The rust-brown wheels behind the front survive; the literature dates them to the 15th to 17th centuries. The arbors and the drive are conjecture and therefore greyish white. The copper-coloured wheels and the shaft of the Moon’s latitude indicator are speculation.","Die rostbraunen Räder hinter der Schauseite sind erhalten, die Literatur datiert sie in das 15. bis 17. Jahrhundert. Wellen und Antrieb sind Vermutungen und daher grauweiß. Die kupferfarbenen Räder und die Welle der Mondbreitenanzeige sind Spekulation."],about1662:["Kola astrolábu, kalendářní kolo a hrací válec jsou dochované. Že pracovaly právě v této podobě orloje, je úsudek. Místo kalendářního kola a válce, hřídele a pohon jsou domněnka. Hlavní a bicí stroj neznáme, v modelu proto nejsou.","The wheels of the astrolabe, the calendar wheel and the playing drum survive. That they worked in this very version of the clock is an inference. The place of the calendar wheel and the drum, the arbors and the drive are conjecture. The main and striking movements are not known and so are not in the model.","Die Räder des Astrolabiums, das Kalenderrad und die Spielwalze sind erhalten. Dass sie gerade in dieser Fassung der Uhr liefen, ist ein Schluss. Der Platz von Kalenderrad und Walze, die Wellen und der Antrieb sind Vermutungen. Haupt- und Schlagwerk kennen wir nicht, sie fehlen daher im Modell."],stands1575:null,stands1662:["Stojí i hrací válec zvonkohry, jeho pohon neznáme.","The playing drum of the carillon stands still as well, because its drive is not known.","Auch die Spielwalze steht still, weil ihr Antrieb unbekannt ist."]};var Yd=(e)=>Number(e).toFixed(4);function z_(e,t,n){return e.onBeforeCompile=(i)=>{if(Object.assign(i.uniforms,t),n)i.uniforms.podle={value:n.light},i.uniforms.stred={value:n.lit};i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSky; ${n?"uniform vec3 podle[16], stred;":"attribute vec3 svetlo; uniform float jas, zpredu;"}`).replace("#include <color_vertex>",`#include <color_vertex>
#ifdef USE_COLOR_ALPHA
vColor.rgb *= vColor.rgb;
#endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(n?"{ vec3 n = normalize(mat3(modelMatrix) * normal), p = (modelMatrix * vec4(position, 1.)).xyz - stred; vSky = max(podle[0] + podle[1] * n.x + podle[2] * n.y + podle[3] * n.z + podle[4] * n.x * n.y + podle[5] * n.y * n.z + podle[6] * n.x * n.z + podle[7] * (n.x * n.x - n.z * n.z) + podle[8] * (3. * n.y * n.y - 1.) + podle[9] * p.x + podle[10] * p.y + podle[11] * p.z + podle[12] * p.x * p.x + podle[13] * p.z * p.z + podle[14] * p.z * n.z + podle[15] * p.x * n.x, vec3(.002)); }":"{ float l = svetlo.x * svetlo.x * jas, r = svetlo.y * 255. / 31.5, b = svetlo.z * 255. / 31.5; vSky = l * vec3(r, (1. - .2126 * r - .0722 * b) / .7152, b) + zpredu * (.35 + .65 * max(normal.z, 0.)); }"));let s=t.prevod.value.image.width;i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform highp sampler3D prevod; varying vec3 vSky;`).replace("#include <lights_fragment_maps>",`#if defined(USE_ENVMAP) && defined(RE_IndirectSpecular)
radiance += getIBLRadiance(geometryViewDir, geometryNormal, material.roughness);
#endif`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= vSky; reflectedLight.indirectSpecular *= mix(.06, 1., clamp(vSky.g * 1.8, 0., 1.));").replace("#include <tonemapping_fragment>",`gl_FragColor.rgb = texture(prevod, clamp((log2(max(gl_FragColor.rgb, 1e-5)) + 8.) / 14., 0., 1.) * ${Yd((s-1)/s)} + ${Yd(0.5/s)}).rgb;`).replace("#include <colorspace_fragment>","")},e.customProgramCacheKey=()=>n?"toci":"stoji",e}var Jd=(e,t,n,i)=>i.map(([,,,,s],r)=>{if(s)return null;let a=new Uint8Array(3*n[r]);for(let o=0;o<3;o++,t+=n[r])for(let l=0,h=0;l<n[r];l++)a[3*l+o]=h=h+e[t+l]&255;return a});async function Wl(e,t,n,i=()=>!1){let[s,r]=await Ys(e),a=[],o=ga(s.g,r,a),l={prevod:{value:va(s.cube,r,o)},jas:{value:s.light},zpredu:{value:0}};o+=3*s.cube**3;let h=(I)=>{let b=i(I);return b===!0?"okoli":b||""},c=new fn,d={},u=new Map,m=[],v=[],y=a.map((I)=>I.v),f=s.rows,p=Jd(r,o,y,f),A=[];f.forEach(([I,b,_,E,L,W,B="",X=1],V)=>{let Q=a[V],G={s:Q,col:b,other:W||b,two:!!W,name:s.names[I],g:V,L:p[V]},z=[L,_,E,B,X,h(G.name)].join("|");if(!u.has(z))u.set(z,[]);u.get(z).push(G)});for(let I in s.turn){let b=d[I]=new fn,_=s.turn[I];b.matrixAutoUpdate=!1,b.userData={at:new D(..._.at),axis:new D(..._.axis),lit:new D(..._.lit||_.at),light:Array.from({length:16},(E,L)=>new D(..._.light.slice(3*L,3*L+3)))},c.add(b)}for(let[I,b]of u){let[_,E,L,W,B,X]=I.split("|"),V=b.reduce((ae,de)=>ae+de.s.v,0),Q=b.reduce((ae,de)=>ae+de.s.I.length,0),G=new Float32Array(3*V),z=new Int8Array(4*V),J=new Uint8Array(4*V),ie=new Uint8Array(4*V),fe=_?null:new Uint8Array(3*V),_e=W?new Float32Array(2*V):null,we=new Uint32Array(Q),H=[],N=0,K=0;for(let ae of b){if(G.set(ae.s.P,3*N),z.set(ae.s.N,4*N),fe)fe.set(ae.L,3*N);if(_e)_e.set(ae.s.U,2*N);for(let[de,M]of[[J,ae.col],[ie,ae.other]]){let me=[...M.map((ve)=>Math.round(255*Math.sqrt(ve))),255];for(let ve=0;ve<ae.s.v;ve++)de.set(me,4*(N+ve))}for(let de=0;de<ae.s.I.length;de++)we[K+de]=ae.s.I[de]+N;H.push([K,ae.s.I.length,t(ae.name)]),N+=ae.s.v,K+=ae.s.I.length}let se=new Yt;if(se.setAttribute("position",new nt(G,3)),se.setAttribute("normal",new nt(z,4,!0)),_e)se.setAttribute("uv",new nt(_e,2));else se.setAttribute("color",new nt(J,4,!0));if(fe)se.setAttribute("svetlo",new nt(fe,3,!0));se.setIndex(new nt(we,1));let ce=new wt(se,z_(new os({metalness:+L,roughness:+E,side:It,vertexColors:!W}),l,_&&d[_].userData));if(ce.userData.parts=ha(H,G,we),ce.userData.layer=X,!_)A.push([ce,b.map((ae)=>ae.g)]);if((_?d[_]:c).add(ce),W)ce.material.color.setRGB(...b[0].col),n(W,_e.some((ae)=>ae>1.02)).then((ae)=>{if(ae)ce.material.map=ae,ce.userData.gain=+B,ce.material.color.setScalar(+B*(ce.userData.dim||1)),ce.material.needsUpdate=!0});else if(b.some((ae)=>ae.two))m.push([ce,new nt(ie,4,!0),se.attributes.color,+L]);if(W&&b[0].two)v.push([ce,b[0].other[1]/b[0].col[1]])}p.length=0;let w=(I,b)=>{if(b)for(let[_,E]of v){let L=I?E:1;_.material.color.multiplyScalar(L/(_.userData.dim||1)),_.userData.dim=L}for(let[_,E,L,W]of m)_.geometry.setAttribute("color",I?E:L),_.material.metalness=I?0:W},S={cube:l.prevod.value,top:s.light},P={};async function k(I){let[b,_]=await Ys(I),E=Jd(_,3*b.cube**3,y,f);P.cube=va(b.cube,_,0),P.top=b.light;for(let[L,W]of A){let B=new Uint8Array(3*L.geometry.attributes.position.count),X=0;for(let V of W)B.set(E[V],X),X+=E[V].length;L.userData.lights=[L.geometry.attributes.svetlo,new nt(B,3,!0)]}for(let L in d){let W=d[L].userData;W.lights=[W.light.map((B)=>B.clone()),W.light.map((B,X)=>new D(...b.turn[L].light.slice(3*X,3*X+3)))]}return _a(b.okoli)}return{root:c,turn:d,colours:w,more:k,shine:(I)=>{let b=I?P:S;l.prevod.value=b.cube,l.jas.value=b.top;for(let[_]of A)_.geometry.setAttribute("svetlo",_.userData.lights[I]);for(let _ in d)d[_].userData.light.forEach((E,L)=>E.copy(d[_].userData.lights[I][L]))},front:(I)=>{l.zpredu.value=I},mirror:_a(s.okoli),tri:a.reduce((I,b)=>I+b.I.length/3,0)}}var{states:$s,base:au,version:I_,room:L_,pictures:U_,about:N_,later:F_}=window.LIC,Le=(e)=>document.querySelector(e),Tn=(e)=>[...document.querySelectorAll(e)],ou=(e,t,n)=>Math.min(n,Math.max(t,e)),Qs={cs:0,en:1,de:2},Vl={cs:"cs-CZ",en:"en-GB",de:"de-DE"},lu=Math.min(screen.width,screen.height)<700,mt="cs",et=document.documentElement.dataset.state,er=(e)=>mt==="cs"?e.replace(/(^|[\s(„])([kosuvzaiKOSUVZAI]) /g,"$1$2 "):e,jt=(e)=>er(e[Qs[mt]]),Xt=(e,...t)=>jt(ri[e+et]||ri[e]).replace(/\{(\d)\}/g,(n,i)=>t[i]),Kt={...Il,...Je?.stops},O_=(e,t=1)=>e.toFixed(t).replace(".",mt==="en"?".":","),Ft=new bl({antialias:!0,alpha:!0});Ft.setPixelRatio(Math.min(devicePixelRatio,lu?1.75:2));Ft.toneMapping=Mn;Le("#scena").prepend(Ft.domElement);var gn=new Hs,ht=new Gt(30,1,0.1,260),ct=new Ml(ht,Ft.domElement);ct.enableDamping=!0;ct.dampingFactor=0.12;ct.minDistance=0.35;ct.maxDistance=90;ct.minAzimuthAngle=-1.2;ct.maxAzimuthAngle=1.2;ct.minPolarAngle=0.5;ct.maxPolarAngle=2.7;var hu=new Zs(Ft);gn.add(new Qr(16777215,Math.PI));var B_=si(Ul[0],1,1),H_=si(Ul[1]+1,1,1)-0.000001,Ei=wd({lang:()=>mt,id:()=>et,day:si,date:ua,low:B_,high:H_,now:()=>Hd(Date.now()),moved:(e,t)=>{if(jn=e,du(),t)Ea(!0)},step:(e)=>eh(e),keys:ri.hP?[["P",ri.hP,()=>Ma($s[($s.indexOf(et)+1)%$s.length])]]:[]}),Jl=Td({lang:()=>mt,id:()=>et}),jn=Ei.D,Pt=!0,ai=vs(et,jn),G_=qd({base:au,version:I_,pictures:U_,small:lu,axes:Nl,redraw:()=>Pt=!0,who:Vd}),Ot={},vn=yd({ren:Ft,cam:ht,orb:ct,roots:[],tip:Le("#nazev"),wide:(e)=>Dl.has(e.split("|")[0])||!!Je?.wide.has(e),redraw:()=>Pt=!0,text:(e)=>{let t=Je&&e.startsWith("stroj/")&&Je.helpOf(e,et);if(t)return[...t[0][1+Qs[mt]],t[1]?jt(t[1]):""].map(er);let n=zl(e.split("|")[0],et);return n&&[...n[1+Qs[mt]],n[0]?jt(qs[n[0]]):""].map(er)}});Tn(".ikona, #predchozi, #dalsi, #jazyk button").forEach(vn.button);var W_=new D(0,0,1),ba=new ot;function cu(){if(!_t||!Je.rest)return;let e=gs[Je.rest],t=(n)=>{let{at:i,axis:s}=_t.turn[n].userData;return new ot().makeTranslation(i).multiply(ba.makeRotationAxis(s,(s.z<0?-1:1)*Et(ai.a[n]-e[n],360)*Nt)).multiply(ba.makeTranslation(-i.x,-i.y,-i.z))};for(let n in _t.turn){let i=_t.turn[n],s=Je.carried[n];if(i.matrix.copy(t(n)),s)i.matrix.premultiply(t(s));i.matrixWorldNeedsUpdate=!0}Pt=!0}function du(){ai=vs(et,jn);let e=Ot[et];if(Zt)cu();if(!e)return;for(let t in e.turn){let n=e.turn[t],i=Et(ai.a[t]-gs[et][t],360),s=ai.shift?.[t]||0;if(n.userData.w===i&&n.userData.far===s)continue;n.userData.w=i,n.userData.far=s;let{x:r,y:a,z:o,axis:l}=n.userData,h=gs[et][t]*Nt;n.matrix.makeTranslation(r,a,o).multiply(ba.makeRotationAxis(l||W_,i*Nt)).multiply(ba.makeTranslation(s*Math.cos(h)-r,s*Math.sin(h)-a,-o)),n.matrixWorldNeedsUpdate=!0,Pt=!0}}var ya=0;async function Ma(e){et=e,ya++;let t=ya;if(vn.hide(),vu(),!$l(en))ys("celek");if(document.documentElement.dataset.state=e,history.replaceState(null,"",`../${e}/${location.search}${location.hash}`),ai=vs(e,jn),rr(),Ei.state(),Jl.state(),!Ot[e]){let n=Le("#nacitam");n.hidden=!1,n.textContent=Xt("loading");try{Ot[e]=await G_(e)}catch(i){if(console.error(i),t===ya)n.textContent=Xt("failed");return}if(Ot[e].root.visible=!1,gn.add(Ot[e].root),!gn.environment)gn.environment=hu.fromEquirectangular(Ot[e].mirror).texture;Ot[e].mirror.dispose()}if(t!==ya)return;Le("#nacitam").hidden=!0,_s(),Sa(),du(),Ea(!0)}var _t=null,$d=null,tr=!1,jl=!1,Zt,Xl="celek";function Sa(){let e=Zt,t=e?_t?.root:Ot[et]?.root;for(let i in Ot)Ot[i].root.visible=i===et&&e!=="alone";if(_t){if(_t.root.visible=!!e,e)V_(e),cu()}let n=e==="alone"?Je.side:{mid:0,turn:1.2,far:90};if(ct.minAzimuthAngle=n.mid-n.turn,ct.maxAzimuthAngle=n.mid+n.turn,ct.maxDistance=n.far,Je?.colours)Le("#podle").hidden=!e;if(t)vn.roots([t]),Le("#nacitam").hidden=!!Ot[et]||e==="alone";if(Pt=!0,e&&!_t)j_();mu()}function V_(e){if(Je.shown)_t.root.traverse((t)=>{let n=t.userData,i=n.layer;if(!i)return;t.visible=Je.shown(i,e,et);let s=Je.unknown(i,et),r=t.geometry;if(s===!!n.own)return;if(s){let a=r.attributes.color,o=new qe(Je.pale).toArray().map((l)=>Math.round(255*Math.sqrt(l)));n.own=[a,t.material.metalness,t.material.roughness],r.setAttribute("color",n.pale||=new nt(a.array.map((l,h)=>o[h%4]??255),4,!0)),t.material.metalness=0,t.material.roughness=0.85}else r.setAttribute("color",n.own[0]),[,t.material.metalness,t.material.roughness]=n.own,n.own=null})}async function j_(){let e=Le("#nacitam");jl=!1,e.hidden=!1,e.textContent=Xt("loading");try{let t=await($d||=Wl(`${au}stroj.bin?v=${L_}`,Je.who,async()=>null,Je.around));if(!_t){if(_t=t,t.light=hu.fromEquirectangular(t.mirror).texture,t.mirror.dispose(),Je.at){let n=new D(...Je.at);t.root.position.copy(n);for(let i in t.turn)t.turn[i].userData.lit.add(n)}if(tr)t.colours(!0);gn.add(t.root)}if(Sa(),Zt==="alone"&&!Kt[en].room)gu()}catch(t){if(console.error(t),$d=null,jl=!0,Zt)e.textContent=Xt("failed");mu()}}var uu=new Hs,fu=new wt(new _i(2,2),new pn({vertexShader:"void main() { gl_Position = vec4(position.xy, .99999, 1.); }",fragmentShader:"void main() { gl_FragColor = vec4(vec3(.93, .92, .89) * .62, .62); }",transparent:!0,premultipliedAlpha:!0,depthWrite:!1,depthFunc:qi,toneMapped:!1}));fu.frustumCulled=!1;uu.add(fu);function X_(){let e=Zt,t=Ot[et];if(!e||!_t)return Ft.render(gn,ht);let n=gn.environment,i=_t.root,s=e==="through";if(s)i.visible=!1,Ft.render(gn,ht),Ft.autoClear=!1,Ft.render(uu,ht),Ft.clearDepth(),t.root.visible=!1,i.visible=!0,_t.front(0.6);if(gn.environment=_t.light,Ft.render(gn,ht),gn.environment=n,s)_t.front(0),Ft.autoClear=!0,t.root.visible=!0}var Zl={lic:void 0,oba:"through",stroj:"alone"},Qd=(e)=>Object.keys(Kt).find((t)=>Kt[t].room===e),Kl=Je&&{oba:Qd("through"),stroj:Qd("alone")},pu=Je&&kd({lang:()=>mt,kind:Je.kind,put:Z_});function mu(){let e=jl&&!!Zt;pu?.light(e?Zt==="alone"?"":"lic":Object.keys(Zl).find((t)=>Zl[t]===Zt),e)}function Z_(e){let t=Zl[e],n=t==="alone"?Je.side:{mid:0,turn:1.2},i=Kt[en].room;if(!(Math.abs(Et(ct.getAzimuthalAngle()-n.mid+Math.PI,2*Math.PI)-Math.PI)<=n.turn&&!Object.values(Kl).includes(en)&&(t||!i)&&(t==="alone"||Zt!=="alone"||ht.position.z>1)))return ys(t?Kl[e]:$l(Xl)?Xl:"celek");if(Zt=t,vn.hide(),Sa(),_s(),Ta(),t==="alone"&&_t)gu()}var gu=()=>{if(kl([_t.root],ht)<Cd)ys(Kl.stroj)},$l=(e)=>!Kt[e].only||Kt[e].only===et,oi=[],en="celek",Rt=null,nr=-1,Ai=!1,ql=!1,xa=!0,K_=()=>{for(let[e,t,n]of[["mriz",Ai,"aGrille"],["sklo",!xa,"aGlass"]]){let i=Le("#"+e);if(i)i.textContent=Xt(i.dataset.t=t?n+"Back":n),i.disabled=Zt==="alone"}},_s=()=>{let{mriz:e,sklo:t}=Ot[et]?.turn||{};if(e)e.visible=!Ai;if(t)t.visible=xa;for(let n in Qs){let i=Ot[et]?.turn["napis_"+n];if(i)i.visible=n===mt}K_(),Pt=!0},Ql=(e)=>e.width<800||ki.on?0:Math.min(Le("#nahore").getBoundingClientRect().right-e.left,0.45*e.width);function sr(e,t){let{tall:n}=Kt[e],i=En(Kt[e],"view"),s=Le("#scena").getBoundingClientRect(),r=Math.tan(ht.fov/2*Nt),a=(s.width-Ql(s))/s.height,o=s.width<800&&!ki.on,l=o?0.25:0,[h,[c,d],u]=i||Fl[e];if(n&&c/a>1.1*d/(1-l))[h,[c,d]]=n;let m=new D(...h),v=new D(...u).normalize();if(e==="malby")m.x=jd[nr<0?0:1],v.x*=-nr;ki.framed(m.toArray(),c,d);let y=Math.max(d/(1-l),c/a)/(2*r)*1.05;m.y+=y*r*l;let f=m.clone().addScaledVector(v,y),p=t||matchMedia("(prefers-reduced-motion: reduce)").matches;if(Rt=p?null:{a:ht.position.clone(),b:f,ta:ct.target.clone(),tb:m,u:0},p)ht.position.copy(f),ct.target.copy(m),ct.update();Pt=!0}var En=(e,t)=>e[t+et]||e[t];function Ta(){let e=Kt[en],t=oi.indexOf(en),n=Le("#zast-akce"),i=En(e,"act");Le("#zast-poradi").textContent=Xt("nth",t+1,oi.length),Le("#zast-nazev").textContent=jt(En(e,"h")),Le("#zast-text").textContent=jt(En(e,"t")),Le("#zast-text").scrollTop=0,Le("#zastavka").toggleAttribute("data-dlouha",!!e.long);let s=En(e,"more");if(s){let o=document.createElement("a");o.className="vic",o.href=s.to[Qs[mt]],o.textContent=jt(s.t),Le("#zast-text").append(" ",o)}if(n.hidden=!i,i)n.textContent=Xt(Ai&&i==="aGrille"?i+"Back":i);for(let o of Tn("#zastavky button"))o.setAttribute("aria-pressed",o.dataset.view===en),o.textContent=jt(En(Kt[o.dataset.view],"b"));Le("#stav").textContent=e.note?jt(e.note):Xt("note"),Le("#predchozi").disabled=!t,Le("#dalsi").disabled=t===oi.length-1;let r=Le(`#zastavky [data-view=${en}]`),a=Le("#zastavky");a.scrollTo({left:r.offsetLeft-(a.clientWidth-r.offsetWidth)/2})}var ys=(e,t)=>{let n=Kt[e].room,i=n==="alone"!==(Zt==="alone");if(vn.hide(),en=e,Zt=n,!n)Xl=e;if(nr=-1,e==="mriz")ql=!1;Ai=ql||!!Kt[e].clear,_s(),Sa(),sr(e,t||i),Ta()},eh=(e)=>ys(oi[ou(oi.indexOf(en)+e,0,oi.length-1)]);function vu(){oi=Object.keys(Kt).filter($l),Le("#zastavky").replaceChildren(...oi.map((e)=>{let t=document.createElement("button");return t.dataset.view=e,t.onclick=()=>ys(e),t}))}Le("#predchozi").onclick=()=>eh(-1);Le("#dalsi").onclick=()=>eh(1);var{go:th,play:nh,speeds:ih}=Ei,Js=(e)=>()=>{ih(e),nh(!0)},eu=(e)=>{th(e),ih(1),nh(!0)},_u={aHour:Js(60),aDay:Js(1440),aWheels:Js(8640),aMoon:Js(86400),aPlanets:Js(2592000),aStrike:()=>eu((Math.floor(jn*24+0.0011111111111111111)+1)/24-0.00003472222222222222),aMidnight:()=>eu(Math.floor(jn+0.000046296296296296294)+1-0.00003472222222222222),aMonth:()=>th(jn+30),aWall:()=>{nr=-nr,sr("malby")},aGrille:()=>{Ai=ql=!Ai,vn.hide(),_s(),Ta()}};Le("#zast-akce").onclick=()=>_u[En(Kt[en],"act")]?.();Le("#mriz").onclick=_u.aGrille;if(!ri.aGlass)Le("#sklo").remove();else Le("#sklo").onclick=()=>{xa=!xa,vn.hide(),_s()};if(!Je?.colours)Le("#podle").remove();else Tn("#barvy button").forEach((e,t)=>e.onclick=()=>{tr=!!t,_t?.colours(tr),Pt=!0,rr()});var tu=0,Yl=([,,e])=>!e||e===et;function Ea(e){let t=performance.now();if(!e&&t-tu<120)return;tu=t;let n=ai.s,i=ua(jn),s=Math.floor(n.t*3600+0.001),r=(c)=>String(c).padStart(2,"0"),a=(c,d)=>{let u=Le(c);if(u.textContent!==d)u.textContent=d},o=(c)=>i.toLocaleDateString(Vl[mt],{...c,timeZone:"UTC"}),l=`${Math.floor(s/3600)}:${r(Math.floor(s/60)%60)}`,h={now:ai,s:n,state:et,lang:mt,say:jt,nr:O_,day:o,hm:l};for(let[c,d]of[[Ol,"h"],[Bl,"r"]])c.filter(Yl).forEach(([,u],m)=>a(`#${d}-${m}`,u(h)))}var nu=(e,t)=>{let n=document.createElement("dt"),i=document.createElement("dd");return n.textContent=Xt(e),i.id=t,[n,i]};for(let e of $s){let t=document.createElement("button");t.dataset.state=e,t.textContent=ri["label"+e]?.[0]||e,t.onclick=()=>e!==et&&Ma(e),Le("#stavy").append(t)}Le("#stavy").hidden=$s.length<2;function rr(){document.documentElement.lang=mt,document.title=Xt("name")+" – "+Xt("over"),Le("#jmeno").textContent=Xt("name"),Le("#zverejneni").textContent=er(N_[et][mt])+(Je?" "+jt(En(Je,"about")):"");for(let n of Tn("[data-t]"))n.textContent=Xt(n.dataset.t);if(Je&&En(Je,"stands"))Le("[data-t=moves2]").textContent+=" "+jt(En(Je,"stands"));for(let n of Tn("[data-l]"))n.setAttribute("aria-label",Xt(n.dataset.l));if(Je?.credits)Le("[data-t=author]").textContent+=" "+jt(Je.credits);if(Je?.colours){let n=Je.colours,i=Le("#legenda");Le("#barvy-nadpis").textContent=jt(n.h),Tn("#barvy button").forEach((s,r)=>{s.textContent=jt(n.b[r]),s.setAttribute("aria-pressed",!!r===tr)}),i.hidden=!tr,i.replaceChildren(...n.list.map(([s,r])=>{let a=document.createElement("li"),o=document.createElement("i");return o.style.background=s,a.append(o,jt(r)),a}))}Le("#zpet").href="../"+(mt==="cs"?"":mt+"/")+"#v"+et;for(let n of Tn("#jazyk button"))n.setAttribute("aria-pressed",n.lang===mt);for(let n of Tn("#stavy button"))n.setAttribute("aria-pressed",n.dataset.state===et);Le("#hud").replaceChildren(...Ol.filter(Yl).map(([n],i)=>{let s=document.createElement("div");return s.append(...nu(n,"h-"+i)),s})),Le("#cisla").replaceChildren(...Bl.filter(Yl).flatMap(([n],i)=>nu(n,"r-"+i)));let e=Le("#pozdeji"),t=e.querySelector("img");if(e.hidden=et!==Bd,!e.hidden){if(t.alt=Xt("later"),e.querySelector("figcaption").textContent=er(F_[mt]),!t.src)t.src=t.dataset.src}Ei.words(),Jl.words(),pu?.words(),ki.words(),Ta(),Ea(!0),_s(),El(Le("#jmeno"))}var wa=Le("#panel-btn"),iu=Tn("[data-tab]");wa.onclick=()=>{let e=document.body.classList.toggle("bez-panelu");wa.setAttribute("aria-expanded",!e)};Le("#lab-zavrit").onclick=()=>{wa.click(),wa.focus()};iu.forEach((e)=>e.onclick=()=>{for(let t of iu)t.setAttribute("aria-selected",t===e);for(let t of Tn("[data-panel]"))t.hidden=t.dataset.panel!==e.dataset.tab});Le("#vzhled").onclick=()=>{let e=document.documentElement.dataset.vzhled==="tmavy"?"svetly":"tmavy";document.documentElement.dataset.vzhled=e;try{localStorage.vzhled=e}catch{}};Le("#napoveda-btn").onclick=()=>Le("#napoveda").showModal();var ki=Ed({lang:()=>mt,cam:ht,orb:ct,help:vn,size:()=>sh(),covered:(e)=>[Ql(e),e.width<800?0.25:0],whole:Fl.celek||En(Kt.celek,"view"),again:()=>sr(en,!0),hold:()=>{if(Rt)ht.position.copy(Rt.b),ct.target.copy(Rt.tb),Rt=null;let e=ir;return()=>{ir=e}}}),yu=()=>{let e=location.hash.slice(1);try{if(!Vl[e])e=localStorage.jazyk}catch{}return Vl[e]?e:"cs"};Tn("#jazyk button").forEach((e)=>e.onclick=()=>{vn.hide(),mt=e.lang,rr(),history.replaceState(null,"",mt==="cs"?location.pathname+location.search:"#"+mt);try{localStorage.jazyk=mt}catch{}});addEventListener("hashchange",()=>{vn.hide(),mt=yu(),rr()});var ir=!0;function sh(){let e=Le("#scena").getBoundingClientRect();if(!e.width||!e.height)return;El(Le("#jmeno")),Ft.setSize(e.width,e.height),ht.aspect=e.width/e.height;let t=Ql(e);if(t)ht.setViewOffset(e.width,e.height,-t/2,0,e.width,e.height);else ht.clearViewOffset();if(ht.updateProjectionMatrix(),ki.on)ki.fit();else if(ir)sr(en,!0);Pt=!0}Rd();mt=yu();vu();rr();new ResizeObserver(sh).observe(Le("#scena"));sh();ct.addEventListener("start",()=>{ir=!1,Rt=null});Ma(et);var su=performance.now(),q_=new Dn(new D(-14,0.3,-1),new D(24,26,4)),Y_=Je&&new Dn(...Je.side.box.map((e)=>new D(...e))),ru=new D;Ft.setAnimationLoop((e)=>{let t=Math.min(1,(e-su)/1000),n=Zt==="alone",i=n?Y_:q_,s=n?Je.side.ground:0.25;if(su=e,Ei.tick(t),Rt){ir=!1,vn.hide(),Rt.u=Math.min(1,Rt.u+t/0.7);let r=Rt.u*Rt.u*(3-2*Rt.u);if(ht.position.lerpVectors(Rt.a,Rt.b,r),ct.target.lerpVectors(Rt.ta,Rt.tb,r),Rt.u===1)Rt=null;Pt=!0}else if(!i.containsPoint(ct.target))ru.copy(ct.target),i.clampPoint(ct.target,ct.target),ht.position.add(ct.target).sub(ru),Pt=!0;if(ct.update())Pt=!0;if(ht.position.y<s)ht.position.y=s,Pt=!0;{let r=ou(ht.position.distanceTo(ct.target)*0.05,0.03,1);if(Math.abs(r-ht.near)>0.1*ht.near)ht.near=r,ht.updateProjectionMatrix(),Pt=!0}if(Pt&&(n?_t:Ot[et]))X_(),Pt=!1;if(Ei.run)Ea()});window.__lic={time:Ei,music:Jl,help:vn,bare:ki,M:Ot,get open(){return Ai},get at(){return en},get mode(){return Zt||""},reach:()=>_t?kl([_t.root],ht):0,get room(){return _t},ren:Ft,cam:ht,orb:ct,sc:gn,view:ys,look:sr,go:th,play:nh,speeds:ih,change:Ma,angles:vs,get D(){return jn},get state(){return et},get now(){return ai},draw:()=>{Pt=!0}};
